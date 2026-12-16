// Evaluator types: syntax tree, trace data and results.
//
// Requirement IDs: REC-08 (operators, rounding), TRY-01 (typed formulas, kh kl
// dh dl), RES-03 (outcome words), RES-04 (step lines), REC-07 (never throws).
//
// Pure module: no Obsidian, DOM or CodeMirror imports.

export type KeepDropOp = "kh" | "kl" | "dh" | "dl";
export type CompareOp = ">=" | "<=";
export type BinaryOp = "+" | "-" | "*" | "/";

// Syntax tree --------------------------------------------------------------

export interface NumNode {
	type: "num";
	value: number;
	text: string;
}

export interface DiceNode {
	type: "dice";
	count: number;
	sides: number;
	keepDrop: { op: KeepDropOp; n: number } | null;
	text: string;
}

export interface UnaryNode {
	type: "unary";
	op: "+" | "-";
	operand: ExprNode;
}

export interface BinaryNode {
	type: "bin";
	op: BinaryOp;
	left: ExprNode;
	right: ExprNode;
}

export interface ParenNode {
	type: "paren";
	inner: ExprNode;
}

export type ExprNode = NumNode | DiceNode | UnaryNode | BinaryNode | ParenNode;

export interface CompareNode {
	type: "cmp";
	op: CompareOp;
	left: ExprNode;
	right: ExprNode;
}

export type RootNode = ExprNode | CompareNode;

// Trace data ---------------------------------------------------------------

/** One rolled die. A dropped die stays in the list and is flagged (strike-through). */
export interface DieView {
	value: number;
	dropped: boolean;
}

/** A dice term as rolled. The full list is retained (tap to expand, Q29). */
export interface DiceGroupView {
	notation: string;
	count: number;
	sides: number;
	keepDrop: { op: KeepDropOp; n: number } | null;
	dice: DieView[];
	/** Sum of the kept dice only. */
	total: number;
}

export type TracePart =
	| { type: "text"; text: string }
	| {
			type: "dice";
			/** Every die, in roll order, with dropped dice flagged. */
			dice: DieView[];
			/** The first dice to display (at most `maxShownDice`). */
			shown: DieView[];
			/** True when `dice` holds more than `shown`: render `...` after them. */
			overflow: boolean;
			/** False for a lone kept die, which renders bare (`14+5`). */
			bracketed: boolean;
	  };

/**
 * formula: the text as typed; dice: dice listed; sum: dice replaced by their
 * sums; result: every operand reduced to a value (the rounded total, or `L>=R`
 * with both sides rounded).
 */
export type TraceLineKind = "formula" | "dice" | "sum" | "result";

export interface TraceLine {
	kind: TraceLineKind;
	parts: TracePart[];
}

export interface Outcome {
	op: CompareOp;
	/** Left-hand value, rounded half up: the number that was rolled. */
	rolled: number;
	/** Right-hand value, rounded half up: the target. */
	target: number;
	succeeded: boolean;
	word: "succeeded" | "failed";
}

// Results ------------------------------------------------------------------

export type ErrorCode =
	| "empty"
	| "incomplete"
	| "unexpected-character"
	| "unexpected-token"
	| "unsupported-operator"
	| "invalid-dice"
	| "too-many-dice"
	| "division-by-zero";

export interface EvalError {
	code: ErrorCode;
	message: string;
	/** Offset into `normalised`. */
	position: number;
}

export interface EvalOk {
	status: "ok";
	/** The input, trimmed. */
	formula: string;
	/** After x/division-sign/sign look-alike translation. */
	normalised: string;
	/** Rounded half up (Q40). */
	total: number;
	lines: TraceLine[];
	groups: DiceGroupView[];
	/** Null unless the formula holds a comparison. */
	outcome: Outcome | null;
}

export interface EvalFail {
	/** `incomplete` is an unfinished formula (a partial fill), not an error. */
	status: "incomplete" | "error";
	formula: string;
	normalised: string;
	error: EvalError;
}

export type EvalResult = EvalOk | EvalFail;

export type Rng = () => number;

export interface EvalOptions {
	rng?: Rng;
	/** Guard against runaway counts. */
	maxDice?: number;
	/** Dice shown before the overflow indicator (RES-04: 5). */
	maxShownDice?: number;
}
