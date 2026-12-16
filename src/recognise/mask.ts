// Exclusions that can be decided from text alone (PE-05, REC-11) and interval
// helpers.
//
// Requirement IDs: PE-05 (block ids, `^` dice shapes, frontmatter), REC-11
// (code-like contexts are blocked; implementation defaults [I] of 10.2: math,
// `%%` comments and bare URLs are blocked like code), PE-04.
//
// Pure module: no Obsidian, DOM or CodeMirror imports.

import type { Interval } from "./types";

/** Replaces blocked characters; never part of a formula or a cue. */
export const BOUNDARY = "\uFFFC";

export function overlaps(a: Interval, b: Interval): boolean {
	return a.start < b.end && b.start < a.end;
}

export function overlapsAny(range: Interval, others: Interval[]): boolean {
	return others.some((other) => overlaps(range, other));
}

/** Sort and merge touching or overlapping intervals. */
export function mergeIntervals(intervals: Interval[]): Interval[] {
	const sorted = intervals
		.filter((interval) => interval.end > interval.start)
		.map((interval) => ({ ...interval }))
		.sort((a, b) => a.start - b.start || a.end - b.end);
	const merged: Interval[] = [];
	for (const interval of sorted) {
		const last = merged[merged.length - 1];
		if (last && interval.start <= last.end) {
			last.end = Math.max(last.end, interval.end);
		} else {
			merged.push(interval);
		}
	}
	return merged;
}

/** Replace every blocked character with the boundary sentinel. */
export function applyBlocked(text: string, blocked: Interval[]): string {
	if (blocked.length === 0) return text;
	const chars = text.split("");
	for (const interval of blocked) {
		for (let i = Math.max(0, interval.start); i < Math.min(chars.length, interval.end); i += 1) {
			chars[i] = BOUNDARY;
		}
	}
	return chars.join("");
}

const BARE_URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>[\]]+/gi;
// Obsidian math: `$` then a non-space, a closing `$` after a non-space and not
// followed by a digit, so `$5 and $10` is not math.
const INLINE_MATH_RE = /\$(?![\s$])(?:[^$\n]*[^\s$])?\$(?!\d)/g;
const BLOCK_MATH_RE = /\$\$[\s\S]+?\$\$/g;
const COMMENT_RE = /%%[\s\S]*?%%/g;
// PE-05: a formula shape that starts with `^` (`^6d7`) is a block id.
const CARET_DICE_RE = /\^\d*d\d+\b/gi;
// PE-05: a block id at the end of a line, after whitespace.
const BLOCK_ID_END_RE = /(?:^|\s)(\^[A-Za-z0-9-]+)\s*$/;

function collect(re: RegExp, text: string, out: Interval[], trim?: (match: string) => number): void {
	re.lastIndex = 0;
	for (let m = re.exec(text); m !== null; m = re.exec(text)) {
		const length = trim ? trim(m[0]) : m[0].length;
		out.push({ start: m.index, end: m.index + length });
		if (m[0].length === 0) re.lastIndex += 1;
	}
}

/** Blocked ranges decided from the text alone. */
export function textBlockedIntervals(text: string): Interval[] {
	const out: Interval[] = [];
	collect(BARE_URL_RE, text, out, (url) => url.replace(/[.,;:!?'")\]]+$/, "").length);
	collect(BLOCK_MATH_RE, text, out);
	collect(INLINE_MATH_RE, text, out);
	collect(COMMENT_RE, text, out);
	collect(CARET_DICE_RE, text, out);
	const id = BLOCK_ID_END_RE.exec(text);
	if (id?.[1]) {
		const start = id.index + id[0].indexOf(id[1]);
		out.push({ start, end: start + id[1].length });
	}
	return mergeIntervals(out);
}

/**
 * Frontmatter helper (PE-05). Given the lines of a note, returns the index of
 * the first line after the frontmatter block, or 0 when there is none. A
 * frontmatter block opens with `---` on the first line and closes with `---`
 * or `...`.
 */
export function frontmatterEnd(lines: string[]): number {
	if ((lines[0] ?? "").trim() !== "---") return 0;
	for (let i = 1; i < lines.length; i += 1) {
		const line = (lines[i] ?? "").trim();
		if (line === "---" || line === "...") return i + 1;
	}
	return 0;
}
