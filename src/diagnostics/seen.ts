// The cumulative "seen" tally: the distinct spans drawn per note, section and
// path since the plugin loaded (or since the last reset).
//
// Requirement IDs: ENV-01 (span parity between Reading mode and Live Preview
// per section), REC-07. PROTOTYPE-ONLY: a test aid for the manual tests in
// docs/spike-testing.md. It reads what the draw paths already produced; it
// never changes the DOM or the document and never touches the recogniser or
// the evaluator.
//
// Why it exists: Reading mode does not keep sections far from the viewport in
// the DOM (UNVERIFIED in Obsidian; see the report of this change), so the live
// snapshot cannot show a whole long note. This tally is written when a section
// is drawn and so survives the section leaving the DOM.
//
// Why it keeps identities and not a count: Obsidian calls the post-processor
// once per block, so a section is drawn as several elements. A per-element
// maximum measures the largest block (T76, 2026-12-16). Each span is recorded
// once under a stable identity, and a redraw adds nothing.
//
// Identity (per path, so the same text in two paths is two entries):
// - Live Preview mark: the document offset of the mark.
// - Reading span: the block's source lines (`lineStart-lineEnd` from
//   `getSectionInfo`), the span's tray text and visible text, and which
//   occurrence of that pair it is in the element (so `1d4` twice in one block
//   is two spans). When `getSectionInfo` gives nothing, the block part is the
//   section label instead, so equal spans in different blocks of one section
//   are then counted once (an undercount; UNVERIFIED whether Obsidian ever
//   does this).
// An edit that moves lines changes the identities: reset the tally before a
// pass and do not edit the note during it.
//
// Pure module: no Obsidian imports.

import {
	createSectionLocator,
	NO_SECTION,
	readingSpans,
	type DocLike,
	type SpanPath,
} from "./snapshot";

/** Counts per path for one section. */
export type SeenRow = Partial<Record<SpanPath, number>>;

/** `{ [notePath]: { [sectionName]: { reading?, "post-processor-cell"?, "live-preview"? } } }` */
export type SeenMap = Record<string, Record<string, SeenRow>>;

export interface SeenTotals {
	/** Sections seen for the note. */
	sections: number;
	/** The sum over sections of the distinct spans (see `spansOfRow`). */
	spans: number;
}

/** Per-path sums over the sections of one note; the names match `PathCounts`. */
export interface SeenPathTotals {
	reading: number;
	tableCell: number;
	livePreview: number;
}

export interface SeenFields {
	seen: SeenMap;
	seenTotals: SeenTotals;
}

/** The part of Obsidian's section info that the lookup reads. */
export interface SectionInfoSource {
	/** The whole source text of the note (UNVERIFIED in Obsidian; the typings say "the text of the section"). */
	text: string;
	/** The 0-based line where the block starts. */
	lineStart: number;
	/** The 0-based line where the block ends. */
	lineEnd?: number;
}

/** The source lines of one drawn Reading block, from `getSectionInfo`. */
export interface ReadingBlock {
	lineStart: number;
	lineEnd: number;
}

type IdRow = Map<SpanPath, Set<string>>;

/** The distinct spans of one section: Reading and cell spans never overlap, and a mark is the same span as a Reading or cell span of the other view. */
function spansOfRow(row: SeenRow): number {
	const cells = row["post-processor-cell"] ?? 0;
	return Math.max((row.reading ?? 0) + cells, (row["live-preview"] ?? 0) + cells);
}

export class SeenTally {
	private readonly notes = new Map<string, Map<string, IdRow>>();

	/** Record one span by its identity. The same identity under the same note, section and path is recorded once. */
	add(notePath: string, section: string, path: SpanPath, id: string): void {
		let sections = this.notes.get(notePath);
		if (!sections) {
			sections = new Map();
			this.notes.set(notePath, sections);
		}
		let row = sections.get(section);
		if (!row) {
			row = new Map();
			sections.set(section, row);
		}
		let ids = row.get(path);
		if (!ids) {
			ids = new Set();
			row.set(path, ids);
		}
		ids.add(id);
	}

	reset(): void {
		this.notes.clear();
	}

	private static counts(row: IdRow): SeenRow {
		return Object.fromEntries([...row].map(([path, ids]) => [path, ids.size]));
	}

	/** JSON-ready copy of the distinct counts, in the order the sections were first seen. */
	toJSON(): SeenMap {
		return Object.fromEntries(
			[...this.notes].map(([note, sections]) => [
				note,
				Object.fromEntries([...sections].map(([section, row]) => [section, SeenTally.counts(row)])),
			]),
		);
	}

	totals(notePath: string | null): SeenTotals {
		const sections = notePath === null ? undefined : this.notes.get(notePath);
		if (!sections) return { sections: 0, spans: 0 };
		let spans = 0;
		for (const row of sections.values()) spans += spansOfRow(SeenTally.counts(row));
		return { sections: sections.size, spans };
	}

	pathTotals(notePath: string | null): SeenPathTotals {
		const out: SeenPathTotals = { reading: 0, tableCell: 0, livePreview: 0 };
		const sections = notePath === null ? undefined : this.notes.get(notePath);
		if (!sections) return out;
		for (const row of sections.values()) {
			out.reading += row.get("reading")?.size ?? 0;
			out.tableCell += row.get("post-processor-cell")?.size ?? 0;
			out.livePreview += row.get("live-preview")?.size ?? 0;
		}
		return out;
	}
}

/** The two accessor fields for the active note (`null` when none is active). */
export function seenFields(tally: SeenTally, activeNotePath: string | null): SeenFields {
	return { seen: tally.toJSON(), seenTotals: tally.totals(activeNotePath) };
}

/** A `DocLike` over plain source text, so the snapshot's section lookup can be reused. */
function docFromText(text: string): DocLike & { startOf(line: number): number } {
	const lines = text.split("\n");
	const starts: number[] = [];
	let from = 0;
	for (const line of lines) {
		starts.push(from);
		from += line.length + 1;
	}
	return {
		lines: lines.length,
		line: (n) => ({ from: starts[n - 1] ?? 0, text: lines[n - 1] ?? "" }),
		lineAt: (pos) => {
			let number = 1;
			for (let i = 0; i < starts.length; i += 1) {
				if ((starts[i] ?? 0) <= pos) number = i + 1;
				else break;
			}
			return { number };
		},
		startOf: (line) => starts[line] ?? 0,
	};
}

/**
 * A lookup from Obsidian's section info to the section label, using the same
 * `createSectionLocator` as the Live Preview snapshot. The last source text is
 * kept, so a note drawn section by section is read once.
 */
export function createSectionFromInfo(): (info: SectionInfoSource) => string {
	let lastText: string | null = null;
	let doc: ReturnType<typeof docFromText> | null = null;
	let locate: ((pos: number) => string) | null = null;
	return (info) => {
		if (doc === null || locate === null || lastText !== info.text) {
			doc = docFromText(info.text);
			locate = createSectionLocator(doc);
			lastText = info.text;
		}
		return locate(doc.startOf(info.lineStart));
	};
}

/**
 * Record what one drawn Reading mode element holds, each span once by its
 * identity (see the top of this file). The section of a span is the nearest
 * `h2` before it inside the element; a span with none takes `fallbackSection`
 * (the section named by the element's start line), or `(no section)` when
 * that is unknown. `block` is the element's source lines, or null when
 * `getSectionInfo` gave none.
 */
export function recordReadingElement(
	tally: SeenTally,
	notePath: string,
	el: ParentNode,
	fallbackSection: string | null,
	block: ReadingBlock | null = null,
): void {
	const occurrences = new Map<string, number>();
	for (const span of readingSpans(el)) {
		const section = span.section === NO_SECTION && fallbackSection !== null ? fallbackSection : span.section;
		const where = block ? `${block.lineStart}-${block.lineEnd}` : `~${section}`;
		const same = `${where}|${span.tray}|${span.text}`;
		const occurrence = occurrences.get(same) ?? 0;
		occurrences.set(same, occurrence + 1);
		tally.add(notePath, section, span.path, `${same}|${occurrence}`);
	}
}

/** Record the marks of one Live Preview build, per section, each by its document offset. */
export function recordLiveMarks(
	tally: SeenTally,
	notePath: string,
	sectionOf: (pos: number) => string,
	marks: ReadonlyArray<{ from: number }>,
): void {
	for (const mark of marks) tally.add(notePath, sectionOf(mark.from), "live-preview", String(mark.from));
}
