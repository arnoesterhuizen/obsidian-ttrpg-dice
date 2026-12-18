// The shared recogniser: text in, spans with offsets out.
//
// Requirement IDs: REC-01 to REC-05, REC-08 to REC-14, TBL-01, PE-05, PE-07,
// PE-08, REC-07 (one failing rule never drops the others; `recognise` never
// throws), ENV-01 (the same function serves Reading mode and Live Preview).
//
// How a text is read:
//  1. Blocked ranges are the caller's (`options.blocked`: link text, code) plus
//     the ranges decided from the text alone (`mask.ts`: URLs, math, `%%`
//     comments, block ids, `^` dice shapes).
//  2. Cue rules (`cues.ts`) read the full text, link text included. A cue span
//     whose clickable range overlaps a blocked range is dropped (REC-11).
//  3. Formula runs (`formula-run.ts`) read the text with blocked characters
//     replaced by a boundary sentinel, so a link or code never joins a run.
//  4. Overlaps: spans are accepted in the priority order documented in
//     `cues.ts`; a span that overlaps an accepted one is dropped; formula runs
//     come last and fill the gaps. The result is sorted by position.
//
// Pure module: no Obsidian, DOM or CodeMirror imports.

import { findCueCandidates, type Candidate } from "./cues";
import { scanFormulaRuns } from "./formula-run";
import { applyBlocked, mergeIntervals, overlaps, overlapsAny, textBlockedIntervals } from "./mask";
import type { Interval, RecogniseOptions, Span } from "./types";

export type { Interval, RecogniseOptions, RuleId, Span, SpanKind } from "./types";

const FORMULA_PRIORITY = 6;

// REC-14: after a formula, optional spaces, then `+` or the whole word `plus`,
// then at least one space, then a word (a token that starts with a letter).
// Emphasis characters and `[[` before the letter are skipped (PE-07). The word
// is not compared with a list. A number, a parenthesis or the end of the text
// after the sign is not a word operand.
const WORD_OPERAND_RE = /^[^\S\r\n]*(?:\+|plus\b)[^\S\r\n]+(?:[*_]|\[\[)*\p{L}/iu;
const SPACE_AROUND_SIGN_RE = /[^\S\r\n]*([+\-*/()\u00D7\u00F7\u2212\u2013\u2012\u2010\u2011\uFE63\uFF0D\uFF0B\uFE62])[^\S\r\n]*/g;

/** The tray text of a formula that a word operand follows: no spaces around signs, then `+`. */
function wordOperandTray(text: string, run: Interval): string | null {
	if (!WORD_OPERAND_RE.test(text.slice(run.end))) return null;
	return `${text.slice(run.start, run.end).replace(SPACE_AROUND_SIGN_RE, "$1")}+`;
}

function formulaCandidates(text: string, blocked: Interval[]): Candidate[] {
	return scanFormulaRuns(applyBlocked(text, blocked)).map((run) => {
		const fill = wordOperandTray(text, run);
		return {
			start: run.start,
			end: run.end,
			cueStart: run.start,
			cueEnd: run.end,
			kind: fill === null ? ("roll" as const) : ("partial-fill" as const),
			rule: fill === null ? ("formula" as const) : ("word-operand" as const),
			tray: fill ?? text.slice(run.start, run.end),
			priority: FORMULA_PRIORITY,
		};
	});
}

function toSpan(c: Candidate): Span {
	return {
		start: c.start,
		end: c.end,
		cueStart: c.cueStart,
		cueEnd: c.cueEnd,
		kind: c.kind,
		rule: c.rule,
		tray: c.tray,
	};
}

export function recognise(text: string, options: RecogniseOptions = {}): Span[] {
	try {
		const blocked = mergeIntervals([...(options.blocked ?? []), ...textBlockedIntervals(text)]);
		const candidates: Candidate[] = [];
		candidates.push(...findCueCandidates(text, options.rowLabel));
		try {
			candidates.push(...formulaCandidates(text, blocked));
		} catch {
			// REC-07: the formula scan failing must not drop the cue spans.
		}
		const usable = candidates
			.filter((c) => c.end > c.start && !overlapsAny(c, blocked))
			.sort((a, b) => a.priority - b.priority || a.start - b.start || b.end - a.end);
		const accepted: Candidate[] = [];
		for (const candidate of usable) {
			if (accepted.some((other) => overlaps(candidate, other))) continue;
			accepted.push(candidate);
		}
		return accepted.sort((a, b) => a.start - b.start).map(toSpan);
	} catch {
		// REC-07 / PE-04: failure is plain text, never an error.
		return [];
	}
}
