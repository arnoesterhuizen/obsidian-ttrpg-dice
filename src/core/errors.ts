// Internal carrier for an evaluator error (REC-07). Parsing and rolling raise
// it so deep recursion can stop at once; `parseFormula` and `evaluate` catch
// it and return a result object, so nothing ever escapes to the caller.
//
// Pure module: no Obsidian or DOM imports.

import type { EvalError } from "./types";

export class FormulaError extends Error {
	readonly detail: EvalError;

	constructor(detail: EvalError) {
		super(detail.message);
		this.name = "FormulaError";
		this.detail = detail;
	}
}
