// Formula run scanner: finds the clickable dice formulas in a text.
//
// Requirement IDs: REC-01 (dice expressions, the case of `d`), REC-03 (`135 (15d12 + 75)`,
// only the formula is clickable), REC-08 (thousands separators, decimals,
// sign look-alikes as operators), REC-10 (formula boundaries, cases a to l),
// TBL-01 (header and body cells, several formulas per cell), PE-08 (where the
// requirements are silent, prefer the reading that rolls).
//
// Rule implemented (REC-10, restated):
//  - An operand is a dice term, a number, or a parenthesised chain.
//  - A run is the longest chain of operands joined by `+ - * / x division`
//    signs (and the sign look-alikes) that holds at least one dice term.
//  - Units are never scanned as words: anything that is not an operand or an
//    operator ends the run. So `10 gp + 2d6` gives `2d6`, `1d10 x 10 hours`
//    gives `1d10 x 10`, `5 ft. x 7 ft.` and `2 x your proficiency` give
//    nothing (no dice term).
//  - An operator with no operand after it is outside the run (`1d10 + 3 +
//    the spell's level` gives `1d10 + 3`); one with no operand before it is
//    outside too (`+2d12` gives `2d12`).
//  - A number and a parenthesised group with no operator between are
//    separate; parentheses that wrap the whole run are outside it.
//  - A plain space is a thousands separator only in a number directly after
//    an operator (Q28); other separators work anywhere; the period is a
//    decimal point only.
//  - The scanner reads text in which blocked characters are already replaced
//    by the boundary sentinel, so a link or code never joins a run.
//
// Pure module: no Obsidian, DOM or CodeMirror imports.

import type { Interval } from "./types";

const OPERATORS = new Set([
	"+",
	"-",
	"*",
	"/",
	"\u00D7",
	"\u00F7",
	"\u2212",
	"\u2013",
	"\u2012",
	"\u2010",
	"\u2011",
	"\uFE63",
	"\uFF0D",
	"\uFF0B",
	"\uFE62",
]);

// The period is deliberately absent: it is a decimal point only.
const SEPARATORS = ",\\u2009\\u202F\\u00A0'\\u2019";
const GROUPED_RE = new RegExp(`\\d{1,3}(?:[${SEPARATORS}]\\d{3})+(?!\\d)`, "y");
const GROUPED_PLAIN_SPACE_RE = new RegExp(`\\d{1,3}(?:[${SEPARATORS} ]\\d{3})+(?!\\d)`, "y");
const INT_RE = /\d+/y;
const DECIMAL_TAIL_RE = /\.\d+/y;
// REC-01 (B21, option ii): a dice term with a count (`2d6`, `2D6`) is read with
// `d` or `D`. A dice term with no count (`d20`) needs a lowercase `d`, so an
// adventure area key such as `D13` or the term `D20 Test` is not a die.
const DICE_RE = /(?:\d+[dD]|d)\d+/y;
const WORD_CHAR_RE = /[\p{L}\p{N}_]/u;
const HORIZONTAL_SPACE_RE = /[^\S\r\n]/;

interface Operand {
	end: number;
	dice: boolean;
}

function isWordChar(ch: string): boolean {
	return ch !== "" && WORD_CHAR_RE.test(ch);
}

function skipSpace(text: string, i: number): number {
	let j = i;
	while (j < text.length && HORIZONTAL_SPACE_RE.test(text.charAt(j))) j += 1;
	return j;
}

function matchAt(re: RegExp, text: string, i: number): RegExpExecArray | null {
	re.lastIndex = i;
	return re.exec(text);
}

function parseDice(text: string, i: number): Operand | null {
	if (i > 0 && isWordChar(text.charAt(i - 1))) return null;
	const m = matchAt(DICE_RE, text, i);
	if (!m) return null;
	const end = i + m[0].length;
	if (isWordChar(text.charAt(end))) return null;
	return { end, dice: true };
}

function parseNumber(text: string, i: number, afterOperator: boolean): Operand | null {
	const prev = i > 0 ? text.charAt(i - 1) : "";
	if (isWordChar(prev) || prev === ".") return null;
	if (!/\d/.test(text.charAt(i))) return null;
	const whole = matchAt(afterOperator ? GROUPED_PLAIN_SPACE_RE : GROUPED_RE, text, i) ?? matchAt(INT_RE, text, i);
	if (!whole) return null;
	let end = i + whole[0].length;
	const tail = matchAt(DECIMAL_TAIL_RE, text, end);
	if (tail) end += tail[0].length;
	return { end, dice: false };
}

function parseGroup(text: string, i: number): Operand | null {
	if (text.charAt(i) !== "(") return null;
	const inner = parseChain(text, skipSpace(text, i + 1));
	if (!inner) return null;
	const close = skipSpace(text, inner.end);
	if (text.charAt(close) !== ")") return null;
	return { end: close + 1, dice: inner.dice };
}

function parseOperand(text: string, i: number, afterOperator: boolean): Operand | null {
	if (i >= text.length) return null;
	return parseGroup(text, i) ?? parseDice(text, i) ?? parseNumber(text, i, afterOperator);
}

function parseChain(text: string, i: number): Operand | null {
	const first = parseOperand(text, i, false);
	if (!first) return null;
	let end = first.end;
	let dice = first.dice;
	for (;;) {
		const op = skipSpace(text, end);
		if (!OPERATORS.has(text.charAt(op))) break;
		const next = parseOperand(text, skipSpace(text, op + 1), true);
		if (!next) break;
		end = next.end;
		dice = dice || next.dice;
	}
	return { end, dice };
}

/** Index of the parenthesis that closes the one at `open`, or -1. */
function matchingClose(text: string, open: number): number {
	let depth = 0;
	for (let i = open; i < text.length; i += 1) {
		const ch = text.charAt(i);
		if (ch === "(") depth += 1;
		else if (ch === ")") {
			depth -= 1;
			if (depth === 0) return i;
		}
	}
	return -1;
}

/** Parentheses that wrap the whole run are outside the clickable text (REC-10 rule 5). */
function stripWrapping(text: string, start: number, end: number): Interval {
	let s = start;
	let e = end;
	while (e - s >= 2 && text.charAt(s) === "(" && matchingClose(text, s) === e - 1) {
		s = skipSpace(text, s + 1);
		e -= 1;
		while (e > s && HORIZONTAL_SPACE_RE.test(text.charAt(e - 1))) e -= 1;
	}
	return { start: s, end: e };
}

/**
 * Scan `masked` (blocked characters already replaced by the boundary
 * sentinel) for formula runs. Returns the clickable ranges in text order.
 */
export function scanFormulaRuns(masked: string): Interval[] {
	const runs: Interval[] = [];
	let i = 0;
	while (i < masked.length) {
		const ch = masked.charAt(i);
		if (/[\dDd(]/.test(ch)) {
			const chain = parseChain(masked, i);
			if (chain) {
				if (chain.dice) runs.push(stripWrapping(masked, i, chain.end));
				i = chain.end;
				continue;
			}
		}
		i += 1;
	}
	return runs;
}
