// The spike snapshot and the console accessor (ENV-01, REC-07). Prototype-only
// test aids: see docs/spike-testing.md, Part 2.4 and Part 4.6.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { EditorState } from "@codemirror/state";
import { describe, expect, it } from "vitest";
import { ACCESSOR_NAME, installAccessor } from "../../src/diagnostics/console-accessor";
import { formatTime, type DiagnosticsData } from "../../src/diagnostics/report";
import {
	buildSnapshot,
	countByPath,
	countBySection,
	createSectionLocator,
	livePreviewSpans,
	readingSpans,
	sectionLabel,
	type SpanRecord,
	type SpikeSnapshot,
} from "../../src/diagnostics/snapshot";
import { EventLog } from "../../src/diagnostics/event-log";
import { recordLiveMarks, SeenTally, seenFields, type SectionInfoSource } from "../../src/diagnostics/seen";
import { scanLine } from "../../src/live-preview/line-scan";
import { markDecoration } from "../../src/live-preview/mark-decoration";
import { processElement, type ReadingContext, type ReadingDeps } from "../../src/reading/post-processor";
import { createIdGenerator } from "../../src/reading/wrap";
import { domFrom } from "../helpers/dom";

const here = dirname(fileURLToPath(import.meta.url));

describe("sectionLabel", () => {
	it("keeps `Section N` and trims any other heading", () => {
		expect(sectionLabel("Section 13. Heading, callout title (no corpus case). Test in: Reading mode")).toBe("Section 13");
		expect(sectionLabel("  section   4 x")).toBe("Section 4");
		expect(sectionLabel("  Other heading ")).toBe("Other heading");
		expect(sectionLabel("   ")).toBe("(no section)");
	});
});

describe("readingSpans", () => {
	it("lists spans with kind, tray, text, section and path; a split formula is one span", () => {
		const root = domFrom(
			[
				"<h2>Section 1. Attack lines</h2>",
				'<p><span class="ttrpg-roll" data-ttrpg-roll="r1" data-ttrpg-kind="roll" data-ttrpg-tray="1d20+4">+4</span></p>',
				"<h2>Section 2. Saves</h2>",
				'<p><span data-ttrpg-roll="r2" data-ttrpg-kind="roll" data-ttrpg-tray="2d6 + 3">2d6</span><em><span data-ttrpg-roll="r2" data-ttrpg-kind="roll" data-ttrpg-tray="2d6 + 3"> + 3</span></em></p>',
				'<table><tbody><tr><td><span data-ttrpg-roll="r3" data-ttrpg-kind="partial-fill" data-ttrpg-tray="1d20>=8+">DC 8</span></td></tr></tbody></table>',
				"<h4>Not a section 1d4</h4>",
			].join(""),
		);
		expect(readingSpans(root)).toEqual([
			{ path: "reading", kind: "roll", tray: "1d20+4", text: "+4", section: "Section 1", offset: null },
			{ path: "reading", kind: "roll", tray: "2d6 + 3", text: "2d6 + 3", section: "Section 2", offset: null },
			{ path: "post-processor-cell", kind: "partial-fill", tray: "1d20>=8+", text: "DC 8", section: "Section 2", offset: null },
		]);
	});

	it("uses the no-section label before the first heading", () => {
		const root = domFrom('<p><span data-ttrpg-roll="r1" data-ttrpg-kind="roll" data-ttrpg-tray="1d4">1d4</span></p>');
		expect(readingSpans(root)[0]?.section).toBe("(no section)");
	});
});

describe("livePreviewSpans", () => {
	it("joins the pieces of one mark and keeps widget spans apart", () => {
		const root = domFrom(
			[
				'<div class="cm-line"><span class="ttrpg-roll ttrpg-roll-lp" data-ttrpg-kind="roll" data-ttrpg-tray="2d6 + 3" data-ttrpg-pos="10">2d6</span>',
				'<span class="ttrpg-roll ttrpg-roll-lp" data-ttrpg-kind="roll" data-ttrpg-tray="2d6 + 3" data-ttrpg-pos="10"> + 3</span></div>',
				'<div class="cm-embed-block"><table><tbody><tr><td><span class="ttrpg-roll" data-ttrpg-roll="r9" data-ttrpg-kind="roll" data-ttrpg-tray="1d20+4">+4</span></td></tr></tbody></table></div>',
			].join(""),
		);
		const spans = livePreviewSpans(root, (el) => ({ offset: el.textContent === "+4" ? 99 : 10, section: "Section 13" }));
		expect(spans).toEqual([
			{ path: "live-preview", kind: "roll", tray: "2d6 + 3", text: "2d6 + 3", section: "Section 13", offset: 10 },
			{ path: "post-processor-cell", kind: "roll", tray: "1d20+4", text: "+4", section: "Section 13", offset: 99 },
		]);
	});

	it("keeps a span when the editor cannot locate it", () => {
		const root = domFrom('<span class="ttrpg-roll ttrpg-roll-lp" data-ttrpg-kind="roll" data-ttrpg-tray="1d4" data-ttrpg-pos="3">1d4</span>');
		const spans = livePreviewSpans(root, () => {
			throw new RangeError("outside");
		});
		expect(spans).toEqual([{ path: "live-preview", kind: "roll", tray: "1d4", text: "1d4", section: "(no section)", offset: null }]);
	});
});

describe("createSectionLocator", () => {
	const text = ["# Title", "intro", "## Section 1. First", "a", "b", "### Sub", "## Section 2. Second", "c"].join("\n");
	const doc = EditorState.create({ doc: text }).doc;

	it("returns the nearest `##` heading at or above the offset", () => {
		const sectionOf = createSectionLocator(doc);
		expect(sectionOf(0)).toBe("(no section)");
		expect(sectionOf(text.indexOf("intro"))).toBe("(no section)");
		expect(sectionOf(text.indexOf("## Section 1"))).toBe("Section 1");
		expect(sectionOf(text.indexOf("### Sub"))).toBe("Section 1");
		expect(sectionOf(text.indexOf("c", text.indexOf("Second")))).toBe("Section 2");
	});
});

describe("counts and snapshot", () => {
	const spans: SpanRecord[] = [
		{ path: "reading", kind: "roll", tray: "a", text: "a", section: "Section 1", offset: null },
		{ path: "post-processor-cell", kind: "roll", tray: "b", text: "b", section: "Section 1", offset: null },
		{ path: "reading", kind: "roll", tray: "c", text: "c", section: "Section 2", offset: null },
	];
	const data: DiagnosticsData = {
		pluginVersion: "0.0.1",
		obsidianApiVersion: "1.16.1",
		platform: { mobile: false, tablet: false, desktopApp: true },
		mode: "reading",
		counts: { reading: 2, tableCell: 1, livePreview: 0 },
		events: [{ time: Date.UTC(2026, 11, 14, 17, 19, 42, 367), kind: "roll", path: "command", formula: "2d6 + 3", result: "9", error: "" }],
		tokenNames: [],
		settings: { enableRecognition: true, notificationSeconds: 5, mobileNotificationBehaviour: "newest-in-front" },
	};

	it("counts spans per section and per path, in document order", () => {
		expect(countBySection(spans)).toEqual({ "Section 1": 2, "Section 2": 1 });
		expect(Object.keys(countBySection(spans))).toEqual(["Section 1", "Section 2"]);
		expect(countByPath(spans)).toEqual({
			"Section 1": { reading: 1, "post-processor-cell": 1 },
			"Section 2": { reading: 1 },
		});
	});

	it("builds JSON-safe data with the event times as clock strings", () => {
		const snapshot = buildSnapshot(data, spans, formatTime);
		expect(snapshot.mode).toBe("reading");
		expect(snapshot.events[0]).toEqual({
			clock: "17:19:42.367",
			kind: "roll",
			path: "command",
			formula: "2d6 + 3",
			result: "9",
			error: "",
		});
		expect(JSON.parse(JSON.stringify(snapshot))).toEqual(snapshot);
		expect(JSON.stringify(snapshot.sectionCounts)).toBe('{"Section 1":2,"Section 2":1}');
	});
});

describe("installAccessor", () => {
	it("adds the function under its name and removes only its own", () => {
		const host: Record<string, unknown> = {};
		const read = (): number => 1;
		const remove = installAccessor(host, read);
		expect(ACCESSOR_NAME).toBe("ttrpgDiagnostics");
		expect((host["ttrpgDiagnostics"] as () => number)()).toBe(1);
		host["ttrpgDiagnostics"] = (): number => 2;
		remove();
		expect(host["ttrpgDiagnostics"]).toBeDefined();
		const other = installAccessor(host, read);
		other();
		expect(host["ttrpgDiagnostics"]).toBeUndefined();
	});
});

describe("markDecoration", () => {
	it("carries the class and the test-aid attributes, and never the Reading-mode id", () => {
		const [mark] = scanLine("Hit for 2d6 + 3 damage", 100);
		expect(mark).toBeDefined();
		if (!mark) return;
		const spec = markDecoration(mark).spec as { class: string; attributes: Record<string, string> };
		expect(spec.class).toBe("ttrpg-roll ttrpg-roll-lp");
		expect(spec.attributes).toEqual({
			"data-ttrpg-kind": "roll",
			"data-ttrpg-tray": "2d6 + 3",
			"data-ttrpg-pos": String(mark.from),
		});
		expect(Object.keys(spec.attributes)).not.toContain("data-ttrpg-roll");
	});

	// Not tested here: drawing the decoration in a real EditorView. happy-dom
	// does not draw CodeMirror decorations (a probe with a plain mark found no
	// element), so the drawn attributes and `posAtDOM` are checked by reading
	// @codemirror/view (docs/spike-testing.md, Part 2.4) and by T77 to T79 (T76 is retired).
});

/** Per-section span counts the note's `Expect` lines promise: the entries "`text` rolls|fills `tray`". */
function expectedBySection(note: string): Record<string, number> {
	const out: Record<string, number> = {};
	let section = "";
	for (const line of note.split(/\r?\n/)) {
		const heading = /^## (Section \d+)/.exec(line);
		if (heading?.[1]) {
			section = heading[1];
			out[section] = 0;
		} else if (section !== "" && /^- Expect/.test(line)) {
			out[section] = (out[section] ?? 0) + (line.match(/`[^`]+` (?:rolls|fills) `/g)?.length ?? 0);
		}
	}
	return out;
}

/** Per-section mark counts from the source-line recogniser (no syntax tree), skipping the frontmatter and fenced code. */
function scannedBySection(note: string): Record<string, number> {
	const out: Record<string, number> = {};
	let section = "";
	let inFence = false;
	let inFrontmatter = false;
	const lines = note.split(/\r?\n/);
	lines.forEach((line, index) => {
		if (index === 0 && line.trim() === "---") inFrontmatter = true;
		else if (inFrontmatter) {
			if (line.trim() === "---") inFrontmatter = false;
			return;
		}
		if (line.startsWith("```")) {
			inFence = !inFence;
			return;
		}
		const heading = /^## (Section \d+)/.exec(line);
		if (heading?.[1]) {
			section = heading[1];
			out[section] = 0;
			return;
		}
		// An `Expect` or `Note` line holds formulas in code spans on purpose: not clickable.
		if (inFence || section === "" || /^- (Expect|Note)/.test(line)) return;
		out[section] = (out[section] ?? 0) + scanLine(line, 0).length;
	});
	return out;
}

/** Every span the source-line recogniser finds in the note, as snapshot records (path `live-preview`, in document order). */
function noteSpans(note: string, path: SpanRecord["path"]): SpanRecord[] {
	const out: SpanRecord[] = [];
	let section = "(no section)";
	let inFence = false;
	let inFrontmatter = false;
	let offset = 0;
	note.split(/\r?\n/).forEach((line, index) => {
		const lineFrom = offset;
		offset += line.length + 1;
		if (index === 0 && line.trim() === "---") inFrontmatter = true;
		else if (inFrontmatter) {
			if (line.trim() === "---") inFrontmatter = false;
			return;
		}
		if (line.startsWith("```")) {
			inFence = !inFence;
			return;
		}
		const heading = /^## (Section \d+)/.exec(line);
		if (heading?.[1]) {
			section = heading[1];
			return;
		}
		if (inFence || /^- (Expect|Note)/.test(line)) return;
		for (const mark of scanLine(line, lineFrom)) {
			out.push({
				path,
				kind: mark.span.kind,
				tray: mark.span.tray,
				text: line.slice(mark.from - lineFrom, mark.to - lineFrom),
				section,
				offset: mark.from,
			});
		}
	});
	return out;
}

/** One top-level block of the note, as Obsidian hands it to the post-processor: its 0-based lines and the spans in it. */
interface NoteBlock {
	start: number;
	end: number;
	/** Spans outside a table row. */
	plain: number;
	/** Spans on a table row (also inside a callout). */
	cell: number;
	/** The lines holding spans, for the Live Preview marks. */
	lines: number[];
}

/**
 * Cut the note into the top-level blocks Obsidian renders: a paragraph, a
 * list, a quote or callout (all its `>` lines, table rows included), a table.
 * Blank lines, headings, the frontmatter and fenced code end a block.
 */
function noteBlocks(note: string): NoteBlock[] {
	const blocks: NoteBlock[] = [];
	let current: (NoteBlock & { kind: string }) | null = null;
	let inFence = false;
	let inFrontmatter = false;
	const close = (): void => {
		if (current && (current.plain > 0 || current.cell > 0)) blocks.push(current);
		current = null;
	};
	note.split(/\r?\n/).forEach((line, index) => {
		if (index === 0 && line.trim() === "---") inFrontmatter = true;
		else if (inFrontmatter) {
			if (line.trim() === "---") inFrontmatter = false;
			return;
		}
		if (line.startsWith("```")) {
			inFence = !inFence;
			close();
			return;
		}
		if (inFence || line.trim() === "") {
			close();
			return;
		}
		if (/^#{1,6}\s/.test(line)) {
			// A heading is a block of its own (Section 13 has a clickable one).
			close();
			const n = scanLine(line, 0).length;
			if (n > 0) blocks.push({ start: index, end: index, plain: n, cell: 0, lines: [index] });
			return;
		}
		const inner = line.replace(/^(?:>\s*)+/, "");
		const kind = line.startsWith(">") ? "quote" : inner.startsWith("|") ? "table" : "text";
		if (current && current.kind !== kind && (kind === "table" || current.kind === "table" || kind === "quote" || current.kind === "quote")) close();
		current ??= { kind, start: index, end: index, plain: 0, cell: 0, lines: [] };
		current.end = index;
		// An `Expect` or `Note` line holds formulas in code spans on purpose: not clickable.
		const n = /^- (Expect|Note)/.test(line) ? 0 : scanLine(line, 0).length;
		if (n === 0) return;
		if (inner.startsWith("|")) current.cell += n;
		else current.plain += n;
		current.lines.push(index);
	});
	close();
	return blocks;
}

/** The DOM Reading mode gives the post-processor for one block: paragraphs, and a table for the cells. */
function blockElement(plain: number, cell: number): HTMLElement {
	const paragraphs = Array.from({ length: plain }, (_, i) => `<p>Deals ${(i % 5) + 1}d6.</p>`).join("");
	const rows = Array.from({ length: cell }, (_, i) => `<tr><td>Hit ${(i % 5) + 1}d8</td></tr>`).join("");
	return domFrom(`<div>${paragraphs}${cell > 0 ? `<table><tbody>${rows}</tbody></table>` : ""}</div>`);
}

/**
 * Draw the note as Obsidian does, through the real post-processor and tally.
 *
 * Reading: one `processElement` call per top-level block, with the block's
 * source lines from `getSectionInfo`. Every third block is drawn again (once
 * as the same element, once as a new element, as after a re-render) and every
 * second block leaves the DOM after it is drawn.
 *
 * Live Preview: a block with a table row (a table, or the callout of Section 17)
 * is a rendered widget, so the post-processor draws it (T37; whether Obsidian
 * draws it so is UNVERIFIED, T77). The other blocks are editor marks at their
 * document offsets, built twice for every third block (overlapping viewports).
 */
function drawNote(note: string, mode: "reading" | "live preview", tally = new SeenTally()): SeenTally {
	const text = note.replace(/\r\n/g, "\n");
	const infoOf = new Map<HTMLElement, { start: number; end: number }>();
	const ctx: ReadingContext = {
		sourcePath: "note.md",
		getSectionInfo: (el): SectionInfoSource | null => {
			const lines = infoOf.get(el);
			return lines ? { text, lineStart: lines.start, lineEnd: lines.end } : null;
		},
	};
	const deps: ReadingDeps = { isEnabled: () => true, log: new EventLog(), nextId: createIdGenerator(), seen: tally };
	const live = document.createElement("div");
	const doc = EditorState.create({ doc: text }).doc;
	const sectionOf = createSectionLocator(doc);
	noteBlocks(text).forEach((block, index) => {
		const asMarks = mode === "live preview" && block.cell === 0;
		if (asMarks) {
			const marks = block.lines.flatMap((n) => {
				const line = doc.line(n + 1);
				return scanLine(line.text, line.from, []);
			});
			recordLiveMarks(tally, "note.md", sectionOf, marks);
			if (index % 3 === 0) recordLiveMarks(tally, "note.md", sectionOf, marks);
			return;
		}
		const draw = (): HTMLElement => {
			const el = blockElement(block.plain, block.cell);
			infoOf.set(el, { start: block.start, end: block.end });
			live.appendChild(el);
			processElement(el, deps, ctx);
			return el;
		};
		const el = draw();
		if (index % 3 === 0) {
			processElement(el, deps, ctx);
			draw().remove();
		}
		if (index % 2 === 1) el.remove();
	});
	return tally;
}

/** The accessor as `features.ts` builds it: a fresh snapshot with the tally fields, plus `resetSeen`. */
function accessorFor(tally: SeenTally, snapshot: SpikeSnapshot): (() => unknown) & { resetSeen: () => void } {
	return Object.assign(() => ({ ...snapshot, ...seenFields(tally, "note.md") }), { resetSeen: (): void => tally.reset() });
}

/** Run a snippet as the console would; `setTimeout` fires at once and `console.log` is captured. */
function runConsole(snippet: string, accessor: unknown): { value: unknown; logged: string[] } {
	const logged: string[] = [];
	const value = runInNewContext(snippet, {
		ttrpgDiagnostics: accessor,
		setTimeout: (fn: () => void) => {
			fn();
			return 1;
		},
		console: { log: (line: string) => logged.push(line) },
	}) as unknown;
	return { value, logged };
}

/** Run a console snippet from the protocol against a snapshot, as the console would. */
function runSnippet(snippet: string, snapshot: unknown): unknown {
	return runInNewContext(snippet, { ttrpgDiagnostics: () => snapshot }) as unknown;
}

describe("the console snippets of docs/spike-testing.md (Part 4.6)", () => {
	const note = readFileSync(join(here, "..", "..", "docs", "spike-test-note.md"), "utf8");
	const protocol = readFileSync(join(here, "..", "..", "docs", "spike-testing.md"), "utf8");
	const base: DiagnosticsData = {
		pluginVersion: "0.0.1",
		obsidianApiVersion: "1.16.1",
		platform: { mobile: false, tablet: false, desktopApp: true },
		mode: "reading",
		counts: { reading: 0, tableCell: 0, livePreview: 0 },
		events: [],
		tokenNames: [],
		settings: { enableRecognition: true, notificationSeconds: 5, mobileNotificationBehaviour: "newest-in-front" },
	};
	const reading = buildSnapshot(base, noteSpans(note, "reading"), formatTime);
	const part46 = protocol.slice(protocol.indexOf("### 4.6 Console inventory"), protocol.indexOf("### 4.7 Hash check"));

	const liveSnapshot = buildSnapshot({ ...base, mode: "live preview" }, noteSpans(note, "live-preview"), formatTime);

	/** The block of one test: from its `#### Tnn:` heading to the next heading. */
	function blockOf(id: string): string {
		const start = part46.indexOf(`\n#### ${id}:`);
		if (start < 0) return "";
		const rest = part46.slice(start + 1);
		const end = rest.slice(1).search(/\n#{1,4} /);
		return end < 0 ? rest : rest.slice(0, end + 1);
	}
	/** The part of a block from the bold label `from` to the first of the labels in `to`. */
	function between(block: string, from: string, to: string[]): string {
		const a = block.indexOf(`**${from}**`);
		if (a < 0) return "";
		const ends = to.map((label) => block.indexOf(`**${label}**`, a + 1)).filter((i) => i >= 0);
		return block.slice(a, ends.length > 0 ? Math.min(...ends) : block.length);
	}
	const stepsOf = (id: string): string => between(blockOf(id), "Steps", ["Expected"]);
	const expectedOf = (id: string): string => between(blockOf(id), "Expected", ["Notes", "If it fails"]);
	/** The contents of the fenced code blocks of a text, with the list indentation removed. */
	function fences(text: string): string[] {
		return [...text.matchAll(/^( *)```[a-z]*\n([\s\S]*?)\n\1```/gm)].map((m) => {
			const indent = m[1] ?? "";
			return (m[2] ?? "").split("\n").map((l) => (l.startsWith(indent) ? l.slice(indent.length) : l)).join("\n");
		});
	}
	/** One numbered item of the Expected list of a test, with its nested lines. */
	function expectedItem(id: string, n: number): string {
		const out: string[] = [];
		let inItem = false;
		for (const line of expectedOf(id).split("\n")) {
			const start = /^(?:- Step )?(\d+)(?:\. |: )/.exec(line);
			if (start) inItem = Number(start[1]) === n;
			if (inItem) out.push(line);
		}
		return out.join("\n");
	}
	/** The first inline code span of an Expected item: the literal the console must print. */
	const literalOf = (id: string, n: number): string => /`([^`]+)`/.exec(expectedItem(id, n))?.[1] ?? "";
	/** The fenced snippets that call the accessor, in the Steps of one test. */
	function snippetsOf(id: string): string[] {
		return fences(stepsOf(id)).filter((snippet) => snippet.includes("ttrpgDiagnostics"));
	}

	it("Part 4.6 holds exactly 6 accessor snippets (T77: 3, T78: 3); retired T76 has none", () => {
		// T77 steps 5 to 10 (Sections 16 and 17) were retired on 2026-12-17 by the user:
		// T32, T37 and T78 cover the plain table and the callout.
		expect([snippetsOf("T76").length, snippetsOf("T77").length, snippetsOf("T78").length]).toEqual([0, 3, 3]);
	});

	it("no snippet names a field that the accessor, a snapshot or a span lacks", () => {
		const accessor = accessorFor(drawNote(note, "reading"), reading);
		const fields = new Set([...Object.keys(accessor() as object), ...Object.keys(accessor)]);
		const spanFields = new Set(Object.keys(reading.spans[0] ?? {}));
		expect(spanFields.size).toBe(6);
		for (const snippet of [...snippetsOf("T77"), ...snippetsOf("T78")]) {
			for (const m of snippet.matchAll(/ttrpgDiagnostics(?:\(\))?\.(\w+)/g)) expect(fields, `${m[1]} in ${snippet}`).toContain(m[1]);
			for (const m of snippet.matchAll(/\bd\.(\w+)/g)) expect(fields, `${m[1]} in ${snippet}`).toContain(m[1]);
			for (const m of snippet.matchAll(/\bs\.(\w+)/g)) expect(spanFields, `${m[1]} in ${snippet}`).toContain(m[1]);
		}
	});

	it("every snippet of T77 and T78 runs and prints a string, a number or undefined", () => {
		for (const id of ["T77", "T78"]) {
			for (const snippet of snippetsOf(id)) {
				const accessor = accessorFor(drawNote(note, "live preview"), liveSnapshot);
				const { value } = runConsole(snippet, accessor);
				expect(["string", "number", "undefined"], snippet).toContain(typeof value);
			}
		}
	});

	it("T77 reads the live fields only (mode, spans, sectionPaths), never the tally, and Part 2.4 marks the tally unreliable", () => {
		for (const snippet of snippetsOf("T77")) {
			expect(snippet, snippet).not.toMatch(/seen|resetSeen/);
			expect(snippet, snippet).toMatch(/\.(mode|spans|sectionPaths)\b/);
		}
		expect(protocol).toContain("**UNRELIABLE: do not use `seen`, `seenTotals` or `resetSeen`; no test may depend on them.**");
	});

	it("T77: the live snippets print what the protocol says in Live Preview with the caret outside", () => {
		// Caret outside every table and callout. Section 2 is editor marks. Section 16 is a
		// rendered table (every cell is a table-cell span). Section 17 is the rendered callout:
		// its first two spans (`6d6`, the `+2` after `Initiative`) are text lines (Reading path),
		// the other twelve are table cells. Only this split is assumed here, not proved (T37, T78).
		const seenInSection: Record<string, number> = {};
		const spans = noteSpans(note, "live-preview").map((s): SpanRecord => {
			const index = (seenInSection[s.section] = (seenInSection[s.section] ?? -1) + 1);
			if (s.section === "Section 16") return { ...s, path: "post-processor-cell", offset: null };
			if (s.section === "Section 17") return { ...s, path: index < 2 ? "reading" : "post-processor-cell", offset: null };
			return s;
		});
		const outside = buildSnapshot({ ...base, mode: "live preview" }, spans, formatTime);
		const snippets = snippetsOf("T77");
		expect(snippets.map((s) => /Section (\d+)/.exec(s)?.[1] ?? "-")).toEqual(["-", "2", "2"]);

		// What the console prints: a string with a double quotation mark inside is shown in single quotes.
		const printed = (snippet: string): string => {
			const value = String(runSnippet(snippet, outside));
			return value.includes('"') ? `'${value}'` : `"${value}"`;
		};
		const textsOf = (section: string): string => spans.filter((s) => s.section === section).map((s) => s.text).join(",");

		// Expected items 1, 3 and 4 belong to the three snippets, in order.
		const expectedItems = [1, 3, 4];
		snippets.forEach((snippet, i) => expect(printed(snippet), snippet).toBe(literalOf("T77", expectedItems[i] ?? 0)));
		expect(literalOf("T77", 1)).toBe('"live preview"');
		expect(literalOf("T77", 3)).toBe(`'{"live-preview":7}'`);
		expect(literalOf("T77", 4)).toBe(`"${textsOf("Section 2")}"`);
		expect(textsOf("Section 2")).toBe("+5,+6,+7,+11,+8,+5,+10");
		// The snippets that print mode, and the counts the protocol quotes, agree with the note.
		expect(runSnippet(snippets[0] ?? "", outside)).toBe("live preview");
		expect(spans.filter((s) => s.section === "Section 17")).toHaveLength(14);
		expect(spans.filter((s) => s.section === "Section 16")).toHaveLength(12);
	});

	it("T78: the Section 17 snippets print what the protocol says when every span is a Live Preview mark", () => {
		const live = buildSnapshot({ ...base, mode: "live preview" }, noteSpans(note, "live-preview"), formatTime);
		const trays = 'ttrpgDiagnostics().spans.filter(s => s.section === "Section 17" && s.text === "+4").map(s => s.tray).join(",")';
		expect(snippetsOf("T78")).toContain(trays);
		expect(expectedItem("T78", 2)).toContain('"1d20+4,1d20+4,1d20+4"');
		expect(runSnippet(trays, live)).toBe("1d20+4,1d20+4,1d20+4");

		// The delayed snippet of steps 3 and 4: run it as the console would (the timer
		// fires at once here) and compare the logged line with the line in the Expected list.
		const delayed = snippetsOf("T78").find((s) => /^setTimeout\(\(\) => \{ const d = ttrpgDiagnostics\(\);/.test(s)) ?? "";
		expect(delayed).not.toBe("");
		const runDelayed = (snapshot: unknown): string[] => {
			const logged: string[] = [];
			runInNewContext(delayed, {
				ttrpgDiagnostics: () => snapshot,
				setTimeout: (fn: () => void) => {
					fn();
					return 1;
				},
				console: { log: (line: string) => logged.push(line) },
			});
			return logged;
		};
		const insideLine = '{"live-preview":14} / 1d20+4,1d20+4,1d20+4 / 6d6,+2,+4,+1,+4,+3,+2,+3,+2,+0,+1,+1,+2,+4';
		const outsideLine = '{"reading":2,"post-processor-cell":12} / 1d20+4,1d20+4,1d20+4 / ';
		expect(fences(expectedItem("T78", 3))).toContain(insideLine);
		expect(fences(expectedItem("T78", 4))).toContain(outsideLine);
		expect(runDelayed(live)).toEqual([insideLine]);
		// Caret outside: Section 17 is the rendered callout, so the plain `+4` cells come from the table-cell path.
		// The first two spans of Section 17 (`6d6`, the `+2` after `Initiative`) are text lines (Reading
		// path); the other twelve are the table cells. Only the path split is assumed here, not proved.
		const section17 = noteSpans(note, "live-preview")
			.filter((s) => s.section === "Section 17")
			.map((s, i): SpanRecord => ({ ...s, path: i < 2 ? "reading" : "post-processor-cell", offset: null }));
		const outside = buildSnapshot({ ...base, mode: "live preview" }, section17, formatTime);
		expect(runDelayed(outside)).toEqual([outsideLine]);
		expect(runSnippet('JSON.stringify(ttrpgDiagnostics().sectionPaths["Section 17"])', live)).toBe('{"live-preview":14}');
		expect(runSnippet('JSON.stringify(ttrpgDiagnostics().sectionPaths["Section 18"])', live)).toBe('{"live-preview":20}');
		expect(runSnippet('JSON.stringify(ttrpgDiagnostics().sectionPaths["Section 13"])', live)).toBe('{"live-preview":7}');
		expect(runSnippet('JSON.stringify(ttrpgDiagnostics().sectionPaths["Section 14"])', live)).toBe('{"live-preview":1}');
	});

	it("T79: the mode and source snippets print strings and numbers", () => {
		const source = buildSnapshot({ ...base, mode: "source" }, [], formatTime);
		expect(runSnippet("ttrpgDiagnostics().mode", source)).toBe("source");
		expect(runSnippet("ttrpgDiagnostics().spans.length", source)).toBe(0);
		expect(runSnippet("ttrpgDiagnostics().mode", buildSnapshot({ ...base, mode: "none" }, [], formatTime))).toBe("none");
	});
});

describe("the tally of the test note drawn block by block, as Obsidian draws it", () => {
	const note = readFileSync(join(here, "..", "..", "docs", "spike-test-note.md"), "utf8");
	const expected = expectedBySection(note);
	const sum = (row: Record<string, number> | undefined): number => Object.values(row ?? {}).reduce((a, b) => a + b, 0);

	it("cuts the sections into several blocks, so the largest block is not the section total (the T76 defect)", () => {
		const text = note.replace(/\r\n/g, "\n");
		const sectionOf = createSectionLocator(EditorState.create({ doc: text }).doc);
		const lineFrom = (n: number): number => text.split("\n").slice(0, n).reduce((from, line) => from + line.length + 1, 0);
		const largest: Record<string, number> = {};
		for (const block of noteBlocks(text)) {
			const section = sectionOf(lineFrom(block.start));
			largest[section] = Math.max(largest[section] ?? 0, block.plain + block.cell);
		}
		for (const name of ["Section 9", "Section 10", "Section 15", "Section 3", "Section 5"]) {
			expect(largest[name], name).toBeLessThan(expected[name] ?? 0);
		}
	});

	it("tallies each section exactly: the expected per-section maxima, 192 in all, and no live-preview key", () => {
		const tally = drawNote(note, "reading");
		const seen = tally.toJSON()["note.md"] ?? {};
		expect(Object.keys(seen)).toHaveLength(18);
		for (const [name, max] of Object.entries(expected)) expect(sum(seen[name]), name).toBe(max);
		expect(tally.totals("note.md")).toEqual({ sections: 18, spans: 192 });
		expect(JSON.stringify(seen)).not.toContain("live-preview");
		expect(Object.keys(seen)).not.toContain("(no section)");
	});

	it("does not double count blocks drawn again: a whole second pass changes nothing", () => {
		const tally = drawNote(note, "reading");
		const once = JSON.stringify(tally.toJSON());
		drawNote(note, "reading", tally);
		expect(JSON.stringify(tally.toJSON())).toBe(once);
		expect(tally.totals("note.md").spans).toBe(192);
	});

	it("a Live Preview pass tallies the same 192, with Reading entries only for the Section 17 widget", () => {
		const tally = drawNote(note, "live preview");
		const seen = tally.toJSON()["note.md"] ?? {};
		for (const [name, max] of Object.entries(expected)) expect(sum(seen[name]), name).toBe(max);
		expect(tally.totals("note.md")).toEqual({ sections: 18, spans: 192 });
		const withReading = Object.keys(seen).filter((name) => (seen[name] as Record<string, number>)["reading"] !== undefined);
		expect(withReading).toEqual(["Section 17"]);
	});
});

describe("the test note and the per-section counts the protocol quotes", () => {
	const note = readFileSync(join(here, "..", "..", "docs", "spike-test-note.md"), "utf8");

	it("the recogniser finds as many spans per section as the Expect lines promise", () => {
		expect(scannedBySection(note)).toEqual(expectedBySection(note));
	});

	it("the Expect lines promise this many fills and this many spans in all (Part 4.6)", () => {
		const fills = note
			.split(/\r?\n/)
			.filter((line) => /^- Expect/.test(line))
			.reduce((sum, line) => sum + (line.match(/`[^`]+` fills `/g)?.length ?? 0), 0);
		const total = Object.values(expectedBySection(note)).reduce((sum, n) => sum + n, 0);
		expect({ fills, total }).toEqual({ fills: 20, total: 192 });
	});

	it("the per-section counts the protocol quotes (Part 4.6) are these", () => {
		expect(expectedBySection(note)).toEqual({
			"Section 1": 14,
			"Section 2": 7,
			"Section 3": 8,
			"Section 4": 2,
			"Section 5": 11,
			"Section 6": 10,
			"Section 7": 13,
			"Section 8": 8,
			"Section 9": 23,
			"Section 10": 13,
			"Section 11": 6,
			"Section 12": 1,
			"Section 13": 7,
			"Section 14": 1,
			"Section 15": 22,
			"Section 16": 12,
			"Section 17": 14,
			"Section 18": 20,
		});
	});
});
