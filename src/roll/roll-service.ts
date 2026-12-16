// Roll service: a recognised span or a typed formula in, an outcome out.
//
// Requirement IDs: RES-01 (a click rolls and records), RES-02 (the note is
// never touched), TRY-01 (typed formulas), TRY-04 (history), RES-03 (the
// outcome words come from the evaluator), REC-05, REC-09, REC-12 (a partial
// fill adds no history and does not roll), REC-07 (never throws).
//
// Pure module: no Obsidian or DOM imports. Showing the result (notice, tray,
// live region) is the caller's job (phase B).

import { evaluate } from "../core/evaluate";
import type { EvalFail, EvalOk, Rng } from "../core/types";
import type { RollHistory, HistoryEntry } from "./history";

export type RollOutcome =
	| { kind: "rolled"; result: EvalOk; entry: HistoryEntry }
	/** An unfinished formula for the tray input. Nothing was rolled or recorded. */
	| { kind: "partial"; tray: string }
	| { kind: "error"; formula: string; message: string };

export interface RollRequest {
	kind: "roll" | "partial-fill";
	tray: string;
}

export interface RollDeps {
	history: RollHistory;
	rng?: Rng;
	maxShownDice?: number;
}

function describe(failure: EvalFail): string {
	return failure.error.message;
}

/** Roll a typed formula. An unfinished formula is `partial`, not an error. */
export function rollFormula(formula: string, deps: RollDeps): RollOutcome {
	try {
		const result = evaluate(formula, { rng: deps.rng, maxShownDice: deps.maxShownDice });
		if (result.status === "ok") {
			return { kind: "rolled", result, entry: deps.history.add(result.formula, result) };
		}
		if (result.status === "incomplete") return { kind: "partial", tray: formula };
		return { kind: "error", formula, message: describe(result) };
	} catch {
		// REC-07: a bug in one roll must not break the next.
		return { kind: "error", formula, message: "The formula could not be rolled" };
	}
}

/** Roll a recognised span. A partial fill goes to the tray and is not rolled. */
export function rollSpan(span: RollRequest, deps: RollDeps): RollOutcome {
	if (span.kind === "partial-fill") return { kind: "partial", tray: span.tray };
	return rollFormula(span.tray, deps);
}
