// Markdown-source adapter: one raw source line -> reader text per cell.
//
// Requirement IDs: REC-11 (link text readable as a cue but never clickable;
// code is blocked), PE-05 (a wikilink target such as `#^5d1` never reads),
// PE-07 (blockquote and list prefixes pass through as ordinary characters),
// TBL-01 and Q30/Q33 (a table row is split into cells on unescaped pipes;
// each cell is read on its own; a formula never spans cells), REC-02 and Q21
// (the first cell is the row label for `Save` and `Mod`), PE-04 (never
// throws on odd input).
//
// The reader text of a cell is what the recogniser reads. Nothing in the
// source is changed. `offsets` maps every reader character back to its column
// in the source line, which Live Preview needs.
//
// Pure module: no Obsidian, DOM or CodeMirror imports.

import { BOUNDARY, mergeIntervals } from "./mask";
import type { Interval } from "./types";

export interface ReaderCell {
	/** Reader text: link display text, code replaced by one boundary sentinel. */
	text: string;
	/** Ranges of `text` that must never be clickable. */
	blocked: Interval[];
	/** `offsets[k]` is the source column of reader character k; one extra entry at the end. */
	offsets: number[];
	/** The first cell's text for a table row, null outside a table. */
	rowLabel: string | null;
}

const TABLE_ROW_RE = /^\s*(?:>\s*)*\|/;
const MD_LINK_RE = /!?\[([^\]\n]*)\]\(([^)\n]*)\)/y;
const HTML_TAG_RE = /<\/?[A-Za-z][^>\n]*>/y;
const BLOCK_ID_CELL_RE = /^\s*\^[A-Za-z0-9-]+\s*$/;

export function isTableRow(line: string): boolean {
	return TABLE_ROW_RE.test(line);
}

/** Source ranges of the cells of a table row (split on unescaped pipes). */
function cellRanges(line: string): Interval[] {
	const pipes: number[] = [];
	for (let i = 0; i < line.length; i += 1) {
		if (line.charAt(i) !== "|") continue;
		let backslashes = 0;
		for (let j = i - 1; j >= 0 && line.charAt(j) === "\\"; j -= 1) backslashes += 1;
		if (backslashes % 2 === 0) pipes.push(i);
	}
	const ranges: Interval[] = [];
	for (let k = 0; k < pipes.length; k += 1) {
		const start = (pipes[k] ?? 0) + 1;
		const end = pipes[k + 1] ?? line.length;
		if (k === pipes.length - 1) {
			// After the final pipe: a blank tail or a block id is not a cell.
			const tail = line.slice(start, end);
			if (tail.trim() === "" || BLOCK_ID_CELL_RE.test(tail)) continue;
		}
		ranges.push({ start, end });
	}
	return ranges;
}

function convert(line: string, from: number, to: number): Omit<ReaderCell, "rowLabel"> {
	const out: string[] = [];
	const offsets: number[] = [];
	const blocked: Interval[] = [];
	const emit = (ch: string, source: number): void => {
		out.push(ch);
		offsets.push(source);
	};
	const emitBlocked = (chars: string, firstSource: number, perChar: boolean): void => {
		const start = out.length;
		for (let k = 0; k < chars.length; k += 1) emit(chars.charAt(k), perChar ? firstSource + k : firstSource);
		if (out.length > start) blocked.push({ start, end: out.length });
	};

	let i = from;
	while (i < to) {
		const ch = line.charAt(i);

		if (ch === "`") {
			let n = 0;
			while (line.charAt(i + n) === "`") n += 1;
			let close = -1;
			let search = i + n;
			while (search < to) {
				const next = line.indexOf("`", search);
				if (next === -1 || next >= to) break;
				let run = 0;
				while (line.charAt(next + run) === "`") run += 1;
				if (run === n) {
					close = next + run;
					break;
				}
				search = next + run;
			}
			if (close !== -1) {
				emitBlocked(BOUNDARY, i, false);
				i = close;
				continue;
			}
			for (let k = 0; k < n; k += 1) emit("`", i + k);
			i += n;
			continue;
		}

		if (line.startsWith("[[", i) || line.startsWith("![[", i)) {
			const open = line.charAt(i) === "!" ? i + 3 : i + 2;
			const close = line.indexOf("]]", open);
			if (close !== -1 && close + 2 <= to) {
				const inner = line.slice(open, close);
				const pipe = inner.indexOf("|");
				let display: string;
				let displaySource: number;
				if (pipe !== -1) {
					display = inner.slice(pipe + 1);
					displaySource = open + pipe + 1;
				} else {
					const hash = inner.indexOf("#");
					display = hash === -1 ? inner : inner.slice(0, hash);
					displaySource = open;
				}
				emitBlocked(display, displaySource, true);
				i = close + 2;
				continue;
			}
		}

		if (ch === "[" || (ch === "!" && line.charAt(i + 1) === "[")) {
			MD_LINK_RE.lastIndex = i;
			const link = MD_LINK_RE.exec(line);
			if (link && i + link[0].length <= to) {
				const label = link[1] ?? "";
				const labelSource = i + link[0].indexOf("[") + 1;
				emitBlocked(label, labelSource, true);
				i += link[0].length;
				continue;
			}
		}

		if (ch === "<") {
			HTML_TAG_RE.lastIndex = i;
			const tag = HTML_TAG_RE.exec(line);
			if (tag && i + tag[0].length <= to) {
				emitBlocked(BOUNDARY, i, false);
				i += tag[0].length;
				continue;
			}
		}

		if (ch === "\\" && line.charAt(i + 1) === "|" && i + 1 < to) {
			emit("|", i + 1);
			i += 2;
			continue;
		}

		emit(ch, i);
		i += 1;
	}
	offsets.push(to);
	return { text: out.join(""), blocked: mergeIntervals(blocked), offsets };
}

function labelOf(text: string): string {
	return text.replace(/[*_]/g, "").trim();
}

/**
 * Read one source line. A table row gives one cell per pipe-separated cell;
 * any other line gives a single cell.
 */
export function readSourceLine(line: string): ReaderCell[] {
	if (!isTableRow(line)) {
		return [{ ...convert(line, 0, line.length), rowLabel: null }];
	}
	const cells = cellRanges(line).map((range) => convert(line, range.start, range.end));
	const rowLabel = cells[0] ? labelOf(cells[0].text) : null;
	return cells.map((cell) => ({ ...cell, rowLabel }));
}

/** Map a reader-text range back to a source range. */
export function toSourceRange(cell: ReaderCell, start: number, end: number): Interval {
	const first = cell.offsets[start] ?? cell.offsets[cell.offsets.length - 1] ?? 0;
	const last = cell.offsets[end - 1];
	return { start: first, end: last === undefined ? first : last + 1 };
}
