// Read the editor state: syntax-tree exclusions, frontmatter, marks per line.
//
// Requirement IDs: ENV-01, REC-11, PE-05 (frontmatter), PE-01, REC-07.
//
// UNVERIFIED (S2-T8): token names; see tree-exclusions.ts. Every node name
// seen is reported to `onTokenName` so the diagnostics modal can list them.

import { syntaxTree } from "@codemirror/language";
import type { EditorState, Text } from "@codemirror/state";
import { frontmatterEnd } from "../recognise/mask";
import type { Interval } from "../recognise/types";
import { markAt, scanLine, type LineMark } from "./line-scan";
import { excludedIntervals, type TreeNode } from "./tree-exclusions";

export type TokenSink = (name: string) => void;

/** How many top lines are read to find the end of a frontmatter block. */
const FRONTMATTER_SCAN_LINES = 400;

/**
 * Number of the last frontmatter line (1-based), or 0 when the note has none.
 * A text rule (PE-05), independent of the syntax tree.
 */
export function frontmatterLastLine(doc: Text): number {
	if (doc.lines < 2 || doc.line(1).text.trim() !== "---") return 0;
	const count = Math.min(doc.lines, FRONTMATTER_SCAN_LINES);
	const lines: string[] = [];
	for (let n = 1; n <= count; n += 1) lines.push(doc.line(n).text);
	return frontmatterEnd(lines);
}

/** Tree contexts in `[from, to)` that must not be clickable. */
export function treeExclusions(state: EditorState, from: number, to: number, onToken?: TokenSink): Interval[] {
	const nodes: TreeNode[] = [];
	syntaxTree(state).iterate({
		from,
		to,
		enter: (node) => {
			nodes.push({ name: node.name, from: node.from, to: node.to });
			onToken?.(node.name);
		},
	});
	return excludedIntervals(nodes);
}

/** Marks of one line, or none inside the frontmatter block. */
export function marksForLine(
	state: EditorState,
	lineNumber: number,
	frontmatterLast: number,
	onToken?: TokenSink,
): LineMark[] {
	const line = state.doc.line(lineNumber);
	if (lineNumber <= frontmatterLast) return [];
	if (!/\d/.test(line.text)) return [];
	const excluded = treeExclusions(state, line.from, line.to, onToken);
	return scanLine(line.text, line.from, excluded);
}

/**
 * Marks for every line in the given ranges, in document order. One line that
 * throws is reported to `onError` and skipped; later lines are still marked
 * (REC-07). `scan` is injectable for tests.
 */
export function marksForRanges(
	state: EditorState,
	ranges: ReadonlyArray<{ from: number; to: number }>,
	frontmatterLast: number,
	onToken: TokenSink | undefined,
	onError: (lineNumber: number, caught: unknown) => void,
	scan: typeof marksForLine = marksForLine,
): LineMark[] {
	const out: LineMark[] = [];
	let lastLine = 0;
	for (const range of ranges) {
		let pos = range.from;
		while (pos <= range.to && pos <= state.doc.length) {
			const line = state.doc.lineAt(pos);
			if (line.number > lastLine) {
				lastLine = line.number;
				try {
					out.push(...scan(state, line.number, frontmatterLast, onToken));
				} catch (caught) {
					onError(line.number, caught);
				}
			}
			pos = line.to + 1;
		}
	}
	return out;
}

/** The mark under a document position, or null (click and command). */
export function markAtPosition(state: EditorState, pos: number, onToken?: TokenSink): LineMark | null {
	if (pos < 0 || pos > state.doc.length) return null;
	const line = state.doc.lineAt(pos);
	return markAt(marksForLine(state, line.number, frontmatterLastLine(state.doc), onToken), pos);
}
