// Types of the shared recogniser.
//
// Requirement IDs: REC-01 to REC-05, REC-08 to REC-12, TBL-01, PE-05, PE-07,
// PE-08, REC-11 (clickable range versus cue range).
//
// Pure module: no Obsidian, DOM or CodeMirror imports.

/** A half-open range `[start, end)` of UTF-16 offsets. */
export interface Interval {
	start: number;
	end: number;
}

/**
 * `roll` rolls at once. `partial-fill` puts an unfinished formula in the tray
 * and does not roll (REC-05 cumulative, REC-09 `DC N plus`, REC-12 `+N bonus`,
 * REC-14 a formula followed by `+` or `plus` and a word).
 */
export type SpanKind = "roll" | "partial-fill";

/** Which rule produced a span. Used by tests. */
export type RuleId =
	| "formula"
	| "attack"
	| "to-hit"
	| "ability-skill"
	| "initiative-shape"
	| "save-mod-row"
	| "recharge"
	| "percent-chance"
	| "percent-cumulative"
	| "dc"
	| "dc-plus"
	| "bonus"
	| "penalty"
	| "bonus-phrase"
	| "word-operand";

export interface Span {
	/** The clickable range, offsets into the text given to `recognise`. */
	start: number;
	end: number;
	/** The wider range the rule matched on (`cumulative 20 percent chance`). */
	cueStart: number;
	cueEnd: number;
	kind: SpanKind;
	rule: RuleId;
	/** The text for the tray: a printed formula, or a built one (`1d20+4`). */
	tray: string;
}

export interface RecogniseOptions {
	/**
	 * Ranges that must never be clickable (link text, code, other excluded
	 * contexts, REC-11). Their text may still be read as a cue word. A span
	 * whose clickable range overlaps one is dropped.
	 */
	blocked?: Interval[];
	/**
	 * The text of the first cell of the table row this text sits in, or null
	 * outside a table. A `Save` or `Mod` label makes every signed number cell
	 * roll (REC-02, Q21).
	 */
	rowLabel?: string | null;
}
