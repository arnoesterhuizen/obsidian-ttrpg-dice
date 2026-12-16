// Scan one editor line with the shared recogniser and map spans to document
// positions.
//
// Requirement IDs: ENV-01 (the same recogniser as Reading mode, through the
// source-line adapter), REC-11 and PE-05 (blocked ranges from the text rules
// and from the syntax tree), TBL-01 with Q30 and Q33 (a pipe line is split into
// cells), PE-07 (prefixes pass through), REC-07 (never throws).
//
// Pure module: no Obsidian, DOM or CodeMirror imports.

import { recognise } from "../recognise";
import { mergeIntervals } from "../recognise/mask";
import { readSourceLine, toSourceRange, type ReaderCell } from "../recognise/source-line";
import type { Interval, Span } from "../recognise/types";

/** A recognised span in document coordinates. */
export interface LineMark {
	from: number;
	to: number;
	span: Span;
}

/**
 * Reader characters whose source position lies in an excluded document
 * interval become blocked (cue only, never clickable).
 */
export function blockedFromExcluded(cell: ReaderCell, lineFrom: number, excluded: Interval[]): Interval[] {
	if (excluded.length === 0) return [];
	const blocked: Interval[] = [];
	for (let k = 0; k < cell.text.length; k += 1) {
		const column = cell.offsets[k];
		if (column === undefined) continue;
		const pos = lineFrom + column;
		if (excluded.some((range) => pos >= range.start && pos < range.end)) {
			blocked.push({ start: k, end: k + 1 });
		}
	}
	return mergeIntervals(blocked);
}

/**
 * Marks of one line. `excluded` is in document positions (tree contexts). A
 * line with no digit is skipped without reading it.
 */
export function scanLine(lineText: string, lineFrom: number, excluded: Interval[] = []): LineMark[] {
	if (!/\d/.test(lineText)) return [];
	const marks: LineMark[] = [];
	try {
		for (const cell of readSourceLine(lineText)) {
			let spans: Span[];
			try {
				const blocked = mergeIntervals([...cell.blocked, ...blockedFromExcluded(cell, lineFrom, excluded)]);
				spans = recognise(cell.text, { blocked, rowLabel: cell.rowLabel });
			} catch {
				continue;
			}
			for (const span of spans) {
				const range = toSourceRange(cell, span.start, span.end);
				if (range.end > range.start) {
					marks.push({ from: lineFrom + range.start, to: lineFrom + range.end, span });
				}
			}
		}
	} catch {
		return [];
	}
	return marks.sort((a, b) => a.from - b.from);
}

/** The mark that contains a position (end inclusive), or null. */
export function markAt(marks: readonly LineMark[], pos: number): LineMark | null {
	return marks.find((mark) => pos >= mark.from && pos <= mark.to) ?? null;
}
