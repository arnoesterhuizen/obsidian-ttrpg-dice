// The cumulative "seen" tally (ENV-01, REC-07). Prototype-only test aid: the
// live DOM only holds the sections near the viewport, so the console accessor
// also reports the highest span count seen per section since plugin load.
import { EditorState } from "@codemirror/state";
import { describe, expect, it } from "vitest";
import { EventLog } from "../../src/diagnostics/event-log";
import { buildDiagnosticsText, type DiagnosticsData } from "../../src/diagnostics/report";
import {
	createSectionFromInfo,
	recordLiveMarks,
	SeenTally,
	seenFields,
	type SectionInfoSource,
} from "../../src/diagnostics/seen";
import { createSectionLocator, readingSpans, countBySection } from "../../src/diagnostics/snapshot";
import { scanLine } from "../../src/live-preview/line-scan";
import { processElement, type ReadingContext, type ReadingDeps } from "../../src/reading/post-processor";
import { createIdGenerator } from "../../src/reading/wrap";
import { domFrom } from "../helpers/dom";

describe("SeenTally", () => {
	it("records each span once by its identity (a repeat adds nothing)", () => {
		const tally = new SeenTally();
		tally.add("a.md", "Section 1", "reading", "x");
		tally.add("a.md", "Section 1", "reading", "x");
		tally.add("a.md", "Section 1", "reading", "y");
		tally.add("a.md", "Section 1", "post-processor-cell", "x");
		expect(tally.toJSON()).toEqual({ "a.md": { "Section 1": { reading: 2, "post-processor-cell": 1 } } });
	});

	it("sums distinct spans from several blocks of one section", () => {
		const tally = new SeenTally();
		for (const id of ["1-1|0", "2-2|0", "2-2|1", "5-9|0"]) tally.add("a.md", "Section 1", "reading", id);
		expect(tally.toJSON()).toEqual({ "a.md": { "Section 1": { reading: 4 } } });
	});

	it("keys by note path so notes do not mix", () => {
		const tally = new SeenTally();
		tally.add("a.md", "Section 1", "reading", "x");
		for (const id of ["x", "y", "z"]) tally.add("b.md", "Section 1", "reading", id);
		expect(tally.toJSON()).toEqual({ "a.md": { "Section 1": { reading: 1 } }, "b.md": { "Section 1": { reading: 3 } } });
		expect(tally.totals("a.md")).toEqual({ sections: 1, spans: 1 });
		expect(tally.totals("b.md")).toEqual({ sections: 1, spans: 3 });
	});

	it("totals: Reading spans and table cells add up; a Live Preview pass counts its marks plus the cells; the larger view wins", () => {
		const tally = new SeenTally();
		const many = (section: string, path: "reading" | "post-processor-cell" | "live-preview", n: number): void => {
			for (let i = 0; i < n; i += 1) tally.add("a.md", section, path, `${path}${i}`);
		};
		many("Section 1", "reading", 14);
		many("Section 2", "reading", 2);
		many("Section 2", "post-processor-cell", 6);
		many("Section 3", "live-preview", 2);
		many("Section 3", "post-processor-cell", 6);
		many("Section 4", "reading", 4);
		many("Section 4", "live-preview", 4);
		expect(tally.totals("a.md")).toEqual({ sections: 4, spans: 14 + 8 + 8 + 4 });
	});

	it("reports empty totals for an unknown or missing note", () => {
		const tally = new SeenTally();
		expect(tally.totals("none.md")).toEqual({ sections: 0, spans: 0 });
		expect(tally.totals(null)).toEqual({ sections: 0, spans: 0 });
	});

	it("sums the distinct spans per path for the active note", () => {
		const tally = new SeenTally();
		for (let i = 0; i < 14; i += 1) tally.add("a.md", "Section 1", "reading", `r${i}`);
		for (let i = 0; i < 6; i += 1) tally.add("a.md", "Section 2", "reading", `r${i}`);
		for (let i = 0; i < 2; i += 1) tally.add("a.md", "Section 2", "post-processor-cell", `c${i}`);
		for (let i = 0; i < 5; i += 1) tally.add("a.md", "Section 3", "live-preview", `l${i}`);
		expect(tally.pathTotals("a.md")).toEqual({ reading: 20, tableCell: 2, livePreview: 5 });
		expect(tally.pathTotals(null)).toEqual({ reading: 0, tableCell: 0, livePreview: 0 });
	});

	it("reset clears every note", () => {
		const tally = new SeenTally();
		tally.add("a.md", "Section 1", "reading", "x");
		tally.reset();
		expect(tally.toJSON()).toEqual({});
		expect(tally.totals("a.md")).toEqual({ sections: 0, spans: 0 });
	});
});

describe("seenFields", () => {
	it("returns JSON-safe seen and the active note totals", () => {
		const tally = new SeenTally();
		for (const id of ["a", "b", "c"]) tally.add("a.md", "Section 1", "reading", id);
		for (const id of ["a", "b"]) tally.add("b.md", "Section 7", "live-preview", id);
		const fields = seenFields(tally, "a.md");
		expect(JSON.parse(JSON.stringify(fields))).toEqual(fields);
		expect(Object.keys(fields)).toEqual(["seen", "seenTotals"]);
		expect(fields.seenTotals).toEqual({ sections: 1, spans: 3 });
		expect(fields.seen["b.md"]).toEqual({ "Section 7": { "live-preview": 2 } });
	});
});

const SOURCE = [
	"---",
	"title: t",
	"---",
	"## Section 1. First",
	"Deals 2d6 and 1d8.",
	"## Section 2. Second",
	"Deals 3d4.",
	"## Section 3. Third",
	"| Save | +6 |",
	"## Section 4. Fourth",
	"Deals 1d10 + 2 and 2d8.",
].join("\n");

/** What Obsidian passes the post-processor: the source path and the section lookup. */
function ctxFor(
	sourcePath: string,
	lineStartOf: Map<HTMLElement, number | { start: number; end: number }>,
	text = SOURCE,
): ReadingContext {
	return {
		sourcePath,
		getSectionInfo: (el): SectionInfoSource | null => {
			const lines = lineStartOf.get(el);
			if (lines === undefined) return null;
			return typeof lines === "number" ? { text, lineStart: lines, lineEnd: lines } : { text, lineStart: lines.start, lineEnd: lines.end };
		},
	};
}

function deps(seen: SeenTally): ReadingDeps {
	return { isEnabled: () => true, log: new EventLog(), nextId: createIdGenerator(), seen };
}

describe("Reading mode: sections drawn one at a time", () => {
	/** Sections as Obsidian renders them: one element per block, with its starting source line. */
	const blocks: Array<{ html: string; line: number }> = [
		{ html: "<h2>Section 1. First</h2>", line: 3 },
		{ html: "<p>Deals 2d6 and 1d8.</p>", line: 4 },
		{ html: "<h2>Section 2. Second</h2>", line: 5 },
		{ html: "<p>Deals 3d4.</p>", line: 6 },
		{ html: "<h2>Section 3. Third</h2>", line: 7 },
		{ html: "<table><tbody><tr><td>Save</td><td>+6</td></tr></tbody></table>", line: 8 },
		{ html: "<h2>Section 4. Fourth</h2>", line: 9 },
		{ html: "<p>Deals 1d10 + 2 and 2d8.</p>", line: 10 },
	];

	function drawAll(seen: SeenTally, live: HTMLElement, sourcePath = "note.md"): HTMLElement[] {
		const lineStartOf = new Map<HTMLElement, number>();
		const els = blocks.map((block) => {
			const el = domFrom(block.html);
			lineStartOf.set(el, block.line);
			return el;
		});
		const ctx = ctxFor(sourcePath, lineStartOf);
		// Draw one block at a time and drop the blocks that scrolled out of the DOM.
		els.forEach((el, index) => {
			live.appendChild(el);
			processElement(el, deps(seen), ctx);
			const old = els[index - 2];
			if (old) old.remove();
		});
		return els;
	}

	it("tallies every section drawn even after earlier sections left the DOM", () => {
		const seen = new SeenTally();
		const live = document.createElement("div");
		drawAll(seen, live);
		expect(seen.toJSON()).toEqual({
			"note.md": {
				"Section 1": { reading: 2 },
				"Section 2": { reading: 1 },
				"Section 3": { "post-processor-cell": 1 },
				"Section 4": { reading: 2 },
			},
		});
		expect(seen.totals("note.md")).toEqual({ sections: 4, spans: 6 });
	});

	it("leaves the live-DOM fields reflecting only what is in the DOM", () => {
		const seen = new SeenTally();
		const live = document.createElement("div");
		drawAll(seen, live);
		// Only the last two blocks remain (the heading and the paragraph of Section 4).
		const inDom = readingSpans(live);
		expect(countBySection(inDom)).toEqual({ "Section 4": 2 });
		expect(inDom).toHaveLength(2);
		expect(Object.keys(seen.toJSON()["note.md"] ?? {})).toHaveLength(4);
	});

	it("does not sum when a section is drawn again", () => {
		const seen = new SeenTally();
		const el = domFrom("<p>Deals 2d6 and 1d8.</p>");
		const ctx = ctxFor("note.md", new Map([[el, 4]]));
		processElement(el, deps(seen), ctx);
		processElement(el, deps(seen), ctx);
		expect(seen.toJSON()).toEqual({ "note.md": { "Section 1": { reading: 2 } } });
	});

	it("adds up the blocks of one section (T76: the largest block was not the section total)", () => {
		const seen = new SeenTally();
		const text = ["## Section 1. First", "Deals 2d6 and 1d8.", "", "Deals 3d4.", "", "- Deals 1d4", "- Deals 1d4"].join("\n");
		const blocks: Array<[string, { start: number; end: number }]> = [
			["<p>Deals 2d6 and 1d8.</p>", { start: 1, end: 1 }],
			["<p>Deals 3d4.</p>", { start: 3, end: 3 }],
			["<ul><li>Deals 1d4</li><li>Deals 1d4</li></ul>", { start: 5, end: 6 }],
		];
		for (const [html, lines] of blocks) {
			const el = domFrom(html);
			processElement(el, deps(seen), ctxFor("note.md", new Map([[el, lines]]), text));
		}
		expect(seen.toJSON()).toEqual({ "note.md": { "Section 1": { reading: 5 } } });
		expect(seen.totals("note.md")).toEqual({ sections: 1, spans: 5 });
	});

	it("does not double count a block drawn twice, nor two spans with the same text in one block", () => {
		const seen = new SeenTally();
		const text = ["## Section 1. First", "Deals 1d4 and 1d4."].join("\n");
		const info = new Map<HTMLElement, { start: number; end: number }>();
		const first = domFrom("<p>Deals 1d4 and 1d4.</p>");
		info.set(first, { start: 1, end: 1 });
		processElement(first, deps(seen), ctxFor("note.md", info, text));
		// Obsidian draws the same block again as a new element (a re-render).
		const again = domFrom("<p>Deals 1d4 and 1d4.</p>");
		info.set(again, { start: 1, end: 1 });
		processElement(again, deps(seen), ctxFor("note.md", info, text));
		processElement(first, deps(seen), ctxFor("note.md", info, text));
		expect(seen.toJSON()).toEqual({ "note.md": { "Section 1": { reading: 2 } } });
	});

	it("counts the cells of one table once however often it is drawn, equal cells included", () => {
		const seen = new SeenTally();
		const text = ["## Section 1. First", "| A | B |", "| 1d4 | 1d4 |"].join("\n");
		const html = "<table><tbody><tr><td>A</td><td>B</td></tr><tr><td>Hit 1d4</td><td>Hit 1d4</td></tr></tbody></table>";
		for (let draw = 0; draw < 3; draw += 1) {
			const el = domFrom(html);
			processElement(el, deps(seen), ctxFor("note.md", new Map([[el, { start: 1, end: 2 }]]), text));
		}
		expect(seen.toJSON()).toEqual({ "note.md": { "Section 1": { "post-processor-cell": 2 } } });
	});

	it("without section info a redraw is still not double counted", () => {
		const seen = new SeenTally();
		for (let draw = 0; draw < 2; draw += 1) {
			const el = domFrom("<p>Deals 2d6 and 1d8.</p>");
			processElement(el, deps(seen), ctxFor("note.md", new Map()));
		}
		expect(seen.toJSON()).toEqual({ "note.md": { "(no section)": { reading: 2 } } });
	});

	it("keeps the spans already counted when a later draw has fewer spans in the DOM", () => {
		const seen = new SeenTally();
		const el = domFrom("<p>Deals 2d6 and 1d8.</p>");
		const ctx = ctxFor("note.md", new Map([[el, 4]]));
		processElement(el, deps(seen), ctx);
		el.querySelector(".ttrpg-roll")?.remove();
		processElement(el, deps(seen), ctx);
		expect(seen.toJSON()["note.md"]?.["Section 1"]?.reading).toBe(2);
	});

	it("keys by the source path of each note", () => {
		const seen = new SeenTally();
		const live = document.createElement("div");
		drawAll(seen, live, "one.md");
		drawAll(seen, live, "two.md");
		expect(Object.keys(seen.toJSON())).toEqual(["one.md", "two.md"]);
		expect(seen.totals("one.md")).toEqual({ sections: 4, spans: 6 });
	});

	it("uses the heading in the same element when it is there, whatever the line lookup says", () => {
		const seen = new SeenTally();
		const el = domFrom("<h2>Section 9. Own</h2><p>Deals 2d6.</p>");
		processElement(el, deps(seen), ctxFor("note.md", new Map([[el, 4]])));
		expect(seen.toJSON()).toEqual({ "note.md": { "Section 9": { reading: 1 } } });
	});

	it("records under (no section) when the section cannot be determined", () => {
		const seen = new SeenTally();
		const el = domFrom("<p>Deals 2d6.</p>");
		// getSectionInfo returns null: the heading is in another fragment and nothing says where this one is.
		processElement(el, deps(seen), ctxFor("note.md", new Map()));
		expect(seen.toJSON()).toEqual({ "note.md": { "(no section)": { reading: 1 } } });
	});

	it("records under (no section) before the first heading", () => {
		const seen = new SeenTally();
		const el = domFrom("<p>Deals 2d6.</p>");
		processElement(el, deps(seen), ctxFor("note.md", new Map([[el, 1]])));
		expect(seen.toJSON()).toEqual({ "note.md": { "(no section)": { reading: 1 } } });
	});

	it("records nothing without a context, without a tally, or while recognition is off", () => {
		const seen = new SeenTally();
		const a = domFrom("<p>Deals 2d6.</p>");
		processElement(a, deps(seen));
		const b = domFrom("<p>Deals 2d6.</p>");
		processElement(b, { isEnabled: () => true, log: new EventLog(), nextId: createIdGenerator() }, ctxFor("n.md", new Map([[b, 4]])));
		const c = domFrom("<p>Deals 2d6.</p>");
		processElement(c, { ...deps(seen), isEnabled: () => false }, ctxFor("n.md", new Map([[c, 4]])));
		expect(seen.toJSON()).toEqual({});
	});

	it("never lets a failing section lookup break recognition", () => {
		const seen = new SeenTally();
		const el = domFrom("<p>Deals 2d6.</p>");
		const ctx: ReadingContext = {
			sourcePath: "note.md",
			getSectionInfo: () => {
				throw new Error("no info");
			},
		};
		expect(processElement(el, deps(seen), ctx)).toBe(1);
		expect(seen.toJSON()).toEqual({ "note.md": { "(no section)": { reading: 1 } } });
	});
});

describe("createSectionFromInfo", () => {
	it("maps a start line (0-based) to the section label used by the snapshot", () => {
		const sectionAt = createSectionFromInfo();
		expect(sectionAt({ text: SOURCE, lineStart: 1 })).toBe("(no section)");
		expect(sectionAt({ text: SOURCE, lineStart: 3 })).toBe("Section 1");
		expect(sectionAt({ text: SOURCE, lineStart: 6 })).toBe("Section 2");
		expect(sectionAt({ text: SOURCE, lineStart: 10 })).toBe("Section 4");
	});
});

describe("Live Preview: marks per visible range", () => {
	const text = ["## Section 1. A", "Deals 2d6 and 1d8.", "## Section 2. B", "Deals 3d4."].join("\n");
	const doc = EditorState.create({ doc: text }).doc;

	function marksOf(fromLine: number, toLine: number): Array<{ from: number }> {
		const out: Array<{ from: number }> = [];
		for (let n = fromLine; n <= toLine; n += 1) {
			const line = doc.line(n);
			out.push(...scanLine(line.text, line.from, []));
		}
		return out;
	}

	it("tallies marks per section under live-preview, each mark once by its offset, per note", () => {
		const seen = new SeenTally();
		const sectionOf = createSectionLocator(doc);
		recordLiveMarks(seen, "a.md", sectionOf, marksOf(1, 2));
		recordLiveMarks(seen, "a.md", sectionOf, marksOf(3, 4));
		recordLiveMarks(seen, "a.md", sectionOf, marksOf(2, 2));
		recordLiveMarks(seen, "b.md", sectionOf, marksOf(4, 4));
		expect(seen.toJSON()).toEqual({
			"a.md": { "Section 1": { "live-preview": 2 }, "Section 2": { "live-preview": 1 } },
			"b.md": { "Section 2": { "live-preview": 1 } },
		});
	});

	it("records nothing for no marks", () => {
		const seen = new SeenTally();
		recordLiveMarks(seen, "a.md", createSectionLocator(doc), []);
		expect(seen.toJSON()).toEqual({});
	});
});

describe("diagnostics text", () => {
	const data: DiagnosticsData = {
		pluginVersion: "0.0.1",
		obsidianApiVersion: "1.16.1",
		platform: { mobile: false, tablet: false, desktopApp: true },
		mode: "reading",
		counts: { reading: 2, tableCell: 1, livePreview: 0 },
		events: [],
		tokenNames: [],
		settings: { enableRecognition: true, notificationSeconds: 5, mobileNotificationBehaviour: "newest-in-front" },
	};

	it("adds the seen summary only when present, and leaves the other lines alone", () => {
		const without = buildDiagnosticsText(data);
		const withSeen = buildDiagnosticsText({ ...data, seen: { reading: 20, tableCell: 2, livePreview: 5 } });
		expect(without).not.toContain("Seen since plugin load");
		expect(withSeen).toContain("Seen since plugin load (active note, highest per section)");
		expect(withSeen).toContain("  Reading mode: 20");
		expect(withSeen).toContain("  Table cells (post-processor): 2");
		expect(withSeen).toContain("  Live Preview marks: 5");
		for (const line of without.split("\n")) expect(withSeen).toContain(line);
	});
});
