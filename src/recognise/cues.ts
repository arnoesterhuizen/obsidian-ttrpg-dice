// Cue rules: spans whose meaning comes from the printed words around a number.
//
// Requirement IDs: REC-02 (attack, ability, skill, initiative and Save/Mod
// bonuses), REC-13 (`attack bonus is +N`, `modifier of +N`), REC-04 (recharge), REC-05 (percent chance, cumulative partial
// fill), REC-09 (DC check, `DC N plus` partial fill), REC-12 (`+N bonus` and
// `-N penalty` partial fill), REC-08 (sign look-alikes), PE-07 (words and number shapes
// only, emphasis characters `*` and `_` ignored between a cue and its number),
// PE-08 (the simple rule wins; false positives are accepted).
//
// Every rule matches case-insensitively on whole words, English only (Q17).
// The rules read the full text, link display text included (REC-11: link text
// is readable as a cue). Dropping spans that fall in blocked ranges is done by
// the caller.
//
// Priority order, used by `recognise` to resolve overlaps (a span never
// overlaps another; the earlier group wins; formula runs fill the gaps last):
//   1. percent chance / cumulative percent chance   (REC-05)
//   2. recharge                                     (REC-04)
//   3. DC and DC plus                               (REC-09)
//   4. `+N bonus`, `-N penalty` partial fill and
//      `+N to hit`                                  (REC-12, REC-02)
//   5. Attack:, `attack bonus is +N` and `modifier of +N`
//      (REC-13), ability or skill name, `N (+N)`,
//      Save and Mod rows                            (REC-02)
//   6. formula runs                                 (REC-01, REC-03, REC-10)
//
// Pure module: no Obsidian, DOM or CodeMirror imports.

import type { RuleId, Span, SpanKind } from "./types";

export interface Candidate extends Span {
	/** Lower wins. */
	priority: number;
}

const SIGN = "[+\\-\\u2212\\u2013\\u2012\\u2010\\u2011\\uFE63\\uFF0D\\uFF0B\\uFE62]";
const DASH = "[-\\u2010\\u2011\\u2012\\u2013\\u2212]";
const LETTER_OR_DIGIT_RE = /[\p{L}\p{N}]/u;

const ABILITIES = ["Strength", "Dexterity", "Constitution", "Intelligence", "Wisdom", "Charisma"];
const SKILLS = [
	"Acrobatics",
	"Animal\\s+Handling",
	"Arcana",
	"Athletics",
	"Deception",
	"History",
	"Insight",
	"Intimidation",
	"Investigation",
	"Medicine",
	"Nature",
	"Perception",
	"Performance",
	"Persuasion",
	"Religion",
	"Sleight\\s+of\\s+Hand",
	"Stealth",
	"Survival",
];

/** `+` or `-` for any sign in the REC-08 look-alike set. */
function asciiSign(sign: string): "+" | "-" {
	return /[+\uFF0B\uFE62]/.test(sign) ? "+" : "-";
}

function isLetterOrDigit(ch: string): boolean {
	return ch !== "" && LETTER_OR_DIGIT_RE.test(ch);
}

/**
 * A signed number starts at `start` and ends at `end` (exclusive). It is not a
 * sign when it directly follows a letter or digit, and it is not a number
 * when a dice letter, a decimal part or a thousands group follows
 * (REC-08: `5-6`, `2d12`).
 */
function isSignedNumber(text: string, start: number, end: number, checkPrevious = true): boolean {
	if (checkPrevious && isLetterOrDigit(text.charAt(start - 1))) return false;
	const rest = text.slice(end, end + 5);
	if (/^\d/.test(rest)) return false;
	if (/^\.\d/.test(rest)) return false;
	if (/^d\d/i.test(rest)) return false;
	if (/^,\d{3}(?!\d)/.test(rest)) return false;
	return true;
}

/** The previous non-space character is a digit or a closing bracket: the sign is an operator. */
function followsOperand(text: string, start: number): boolean {
	let i = start - 1;
	while (i >= 0 && /\s/.test(text.charAt(i))) i -= 1;
	const prev = i >= 0 ? text.charAt(i) : "";
	return /[\d)]/.test(prev);
}

function make(
	rule: RuleId,
	priority: number,
	kind: SpanKind,
	range: { start: number; end: number },
	cue: { start: number; end: number },
	tray: string,
): Candidate {
	return {
		start: range.start,
		end: range.end,
		cueStart: cue.start,
		cueEnd: cue.end,
		kind,
		rule,
		tray,
		priority,
	};
}

function* matches(re: RegExp, text: string): Generator<RegExpExecArray> {
	const global = new RegExp(re.source, re.flags.includes("g") ? re.flags : `${re.flags}g`);
	for (let m = global.exec(text); m !== null; m = global.exec(text)) {
		yield m;
		if (m[0].length === 0) global.lastIndex += 1;
	}
}

function bonusTray(sign: string, digits: string): string {
	return `1d20${asciiSign(sign)}${digits}`;
}

// REC-05 -------------------------------------------------------------------

function percentRule(text: string): Candidate[] {
	const out: Candidate[] = [];
	const re = /(\d+)\s*(?:percent\b|%)(\s+cumulative)?\s+(chance|likely)\b/gi;
	for (const m of matches(re, text)) {
		const start = m.index;
		const prev = text.charAt(start - 1);
		if (isLetterOrDigit(prev) || prev === ".") continue;
		const between = m[2] !== undefined;
		if (between && m[3]?.toLowerCase() !== "chance") continue;
		const digits = m[1] ?? "";
		const end = start + m[0].length;
		// The whole word `cumulative` directly before the number (not `noncumulative`).
		const before = /(^|[^\p{L}])cumulative\s+$/iu.exec(text.slice(0, start));
		const cumulativeBefore = !between && before !== null;
		const cueStart = before && cumulativeBefore ? before.index + (before[1]?.length ?? 0) : start;
		if (between || cumulativeBefore) {
			out.push(make("percent-cumulative", 1, "partial-fill", { start, end }, { start: cueStart, end }, `1d100<=${digits}*`));
		} else {
			out.push(make("percent-chance", 1, "roll", { start, end }, { start, end }, `1d100<=${digits}`));
		}
	}
	return out;
}

// REC-04 -------------------------------------------------------------------

function rechargeRule(text: string): Candidate[] {
	const out: Candidate[] = [];
	const re = new RegExp(`\\brecharge\\s+(?:([2-5])\\s*${DASH}\\s*6|(6))(?!\\d)`, "gi");
	for (const m of matches(re, text)) {
		const n = m[1] ?? m[2] ?? "";
		const range = { start: m.index, end: m.index + m[0].length };
		out.push(make("recharge", 2, "roll", range, range, `1d6>=${n}`));
	}
	return out;
}

// REC-09 -------------------------------------------------------------------

function dcRule(text: string): Candidate[] {
	const out: Candidate[] = [];
	for (const m of matches(/\bDC\s+(\d+)(?!\d)/gi, text)) {
		const range = { start: m.index, end: m.index + m[0].length };
		const rest = text.slice(range.end);
		const plus = /^\s+plus\b/i.test(rest) || /^\s\+\s/.test(rest);
		const n = m[1] ?? "";
		out.push(
			plus
				? make("dc-plus", 3, "partial-fill", range, range, `1d20>=${n}+`)
				: make("dc", 3, "roll", range, range, `1d20>=${n}`),
		);
	}
	return out;
}

// REC-12 and REC-02 `+N to hit` ---------------------------------------------

function bonusRules(text: string): Candidate[] {
	const out: Candidate[] = [];
	// `+N to hit` and `+N bonus to hit` roll at once; the number alone is clickable.
	const toHit = new RegExp(`(${SIGN})(\\d+)(?:\\s+bonus)?\\s+to\\s+hit\\b`, "gi");
	for (const m of matches(toHit, text)) {
		const start = m.index;
		const signedEnd = start + (m[1]?.length ?? 0) + (m[2]?.length ?? 0);
		if (!isSignedNumber(text, start, signedEnd) || followsOperand(text, start)) continue;
		out.push(
			make(
				"to-hit",
				4,
				"roll",
				{ start, end: signedEnd },
				{ start, end: start + m[0].length },
				bonusTray(m[1] ?? "+", m[2] ?? ""),
			),
		);
	}
	// Every other `+N bonus` is a partial fill (Q35, option C). `-N penalty` is the
	// same kind of click (revision 14, decided with corpus case c029): the tray gets
	// `1d20-N+`. `penalty` never rolls at once, even before `to hit`.
	const bonus = new RegExp(`(${SIGN})(\\d+)\\s+(bonus|penalty)\\b`, "gi");
	for (const m of matches(bonus, text)) {
		const start = m.index;
		const end = start + m[0].length;
		const signedEnd = start + (m[1]?.length ?? 0) + (m[2]?.length ?? 0);
		if (!isSignedNumber(text, start, signedEnd) || followsOperand(text, start)) continue;
		const isPenalty = m[3]?.toLowerCase() === "penalty";
		if (!isPenalty && /^\s+to\s+hit\b/i.test(text.slice(end))) continue;
		const sign = asciiSign(m[1] ?? "+");
		out.push(
			make(isPenalty ? "penalty" : "bonus", 4, "partial-fill", { start, end }, { start, end }, `1d20${sign}${m[2] ?? ""}+`),
		);
	}
	return out;
}

// REC-02 -------------------------------------------------------------------

function attackRule(text: string): Candidate[] {
	const out: Candidate[] = [];
	const re = new RegExp(`\\battack[*_]*:[*_\\s]*(${SIGN})(\\d+)`, "gi");
	for (const m of matches(re, text)) {
		const length = (m[1]?.length ?? 0) + (m[2]?.length ?? 0);
		const end = m.index + m[0].length;
		const start = end - length;
		if (!isSignedNumber(text, start, end)) continue;
		out.push(make("attack", 5, "roll", { start, end }, { start: m.index, end }, bonusTray(m[1] ?? "+", m[2] ?? "")));
	}
	return out;
}

/**
 * REC-13: `attack bonus is +N`, `attack bonus of +N`, `modifier is +N` and
 * `modifier of +N`. Only the signed number is clickable. Emphasis characters
 * between the words and the number are ignored (PE-07).
 */
function bonusPhraseRule(text: string): Candidate[] {
	const out: Candidate[] = [];
	const re = new RegExp(`\\b(?:attack[*_]*\\s+bonus|modifier)[*_]*\\s+(?:is|of)[*_]*\\s+[*_]*(${SIGN})(\\d+)`, "gi");
	for (const m of matches(re, text)) {
		const length = (m[1]?.length ?? 0) + (m[2]?.length ?? 0);
		const end = m.index + m[0].length;
		const start = end - length;
		if (!isSignedNumber(text, start, end)) continue;
		out.push(make("bonus-phrase", 5, "roll", { start, end }, { start: m.index, end }, bonusTray(m[1] ?? "+", m[2] ?? "")));
	}
	return out;
}

function abilitySkillRule(text: string): Candidate[] {
	const out: Candidate[] = [];
	const names = [...ABILITIES, ...SKILLS].join("|");
	const re = new RegExp(`(${names})[*_]*\\s*(${SIGN})(\\d+)`, "gi");
	for (const m of matches(re, text)) {
		if (isLetterOrDigit(text.charAt(m.index - 1))) continue;
		const length = (m[2]?.length ?? 0) + (m[3]?.length ?? 0);
		const end = m.index + m[0].length;
		const start = end - length;
		// The cue word sits directly before the number, so the previous-character test is skipped.
		if (!isSignedNumber(text, start, end, false)) continue;
		out.push(make("ability-skill", 5, "roll", { start, end }, { start: m.index, end }, bonusTray(m[2] ?? "+", m[3] ?? "")));
	}
	return out;
}

/** The shape `\d+ \([+-]\d+\)` (Q34): only the signed number inside is clickable. */
function initiativeShapeRule(text: string): Candidate[] {
	const out: Candidate[] = [];
	const re = new RegExp(`(\\d+)\\s?\\(\\s?(${SIGN})(\\d+)\\s?\\)`, "g");
	for (const m of matches(re, text)) {
		const prev = text.charAt(m.index - 1);
		if (isLetterOrDigit(prev) || prev === "." || prev === ",") continue;
		const signedLength = (m[2]?.length ?? 0) + (m[3]?.length ?? 0);
		const close = m.index + m[0].length - 1;
		let end = close;
		while (end > m.index && /\s/.test(text.charAt(end - 1))) end -= 1;
		const start = end - signedLength;
		out.push(make("initiative-shape", 5, "roll", { start, end }, { start: m.index, end: close + 1 }, bonusTray(m[2] ?? "+", m[3] ?? "")));
	}
	return out;
}

/** A cell of a row whose first cell reads `Save` or `Mod` (Q21, option A). */
function saveModRowRule(text: string, rowLabel: string | null | undefined): Candidate[] {
	if (!rowLabel) return [];
	const label = rowLabel.replace(/[*_]/g, "").trim().toLowerCase();
	if (label !== "save" && label !== "mod") return [];
	const m = new RegExp(`^(\\s*[*_]*)(${SIGN})(\\d+)[*_]*\\s*$`).exec(text);
	if (!m) return [];
	const start = m[1]?.length ?? 0;
	const end = start + (m[2]?.length ?? 0) + (m[3]?.length ?? 0);
	return [make("save-mod-row", 5, "roll", { start, end }, { start, end }, bonusTray(m[2] ?? "+", m[3] ?? ""))];
}

// Entry ---------------------------------------------------------------------

type Rule = (text: string, rowLabel: string | null | undefined) => Candidate[];

const RULES: Rule[] = [
	percentRule,
	rechargeRule,
	dcRule,
	bonusRules,
	attackRule,
	bonusPhraseRule,
	abilitySkillRule,
	initiativeShapeRule,
	saveModRowRule,
];

/**
 * All cue candidates. One `try/catch` per rule (REC-07): a failing rule drops
 * only its own candidates.
 */
export function findCueCandidates(text: string, rowLabel: string | null | undefined): Candidate[] {
	const all: Candidate[] = [];
	for (const rule of RULES) {
		try {
			all.push(...rule(text, rowLabel));
		} catch {
			// REC-07: one failing rule never takes the others down.
		}
	}
	return all;
}
