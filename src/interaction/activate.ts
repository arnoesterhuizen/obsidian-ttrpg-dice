// What happens when a formula is activated (click, Enter or Space, command).
//
// Requirement IDs: RES-01 (a click rolls and shows the result at once; the
// roll is recorded; nothing opens, reveals or focuses the tray), RES-02 (the
// note is never touched), RES-03 (notice text), REC-05, REC-09, REC-12 (a
// partial fill goes to the pending formula, rolls nothing, adds no history,
// and shows only the short waiting notice, Q23 and Q32 option A), REC-07
// (never throws; an error is isolated silently, with no record), INT-03 (the
// live region announces the result).
//
// Pure module: callers pass the notice and announce functions, so this file
// has no Obsidian import and can be unit tested.

import { rollMessage, WAITING_MESSAGE } from "../notify/messages";
import type { RollEvents } from "../roll/events";
import type { RollHistory } from "../roll/history";
import type { PendingFormula } from "../roll/pending";
import { rollFormula, rollSpan, type RollOutcome, type RollRequest } from "../roll/roll-service";
import type { Rng } from "../core/types";

export interface ActivateDeps {
	history: RollHistory;
	pending: PendingFormula;
	events: RollEvents;
	/** Show a notice. */
	notify: (message: string) => void;
	/** Announce through the plugin's live region. */
	announce: (message: string) => void;
	rng?: Rng;
}

function record(outcome: RollOutcome, deps: ActivateDeps): void {
	switch (outcome.kind) {
		case "rolled": {
			const message = rollMessage(outcome.result);
			deps.notify(message);
			deps.announce(message);
			deps.events.emit(outcome.entry);
			return;
		}
		case "partial": {
			// Q23, Q32 option A: fill the pending formula only. No tray open, no
			// reveal, no focus, no roll, no history.
			deps.pending.set(outcome.tray);
			deps.notify(WAITING_MESSAGE);
			deps.announce(WAITING_MESSAGE);
			return;
		}
		case "error":
			// REC-07: an unrollable formula shows nothing and leaves no record.
			return;
	}
}

/** Activate a recognised span. Returns the outcome (null when it threw). */
export function activateSpan(request: RollRequest, deps: ActivateDeps): RollOutcome | null {
	try {
		const outcome = rollSpan(request, { history: deps.history, rng: deps.rng });
		record(outcome, deps);
		return outcome;
	} catch {
		return null;
	}
}

/**
 * Roll a formula typed in the tray (TRY-01). An unfinished formula comes back
 * as `partial` and is not recorded: the tray shows no error for it.
 */
export function rollTyped(formula: string, deps: ActivateDeps): RollOutcome {
	try {
		const outcome = rollFormula(formula, { history: deps.history, rng: deps.rng });
		if (outcome.kind === "partial") return outcome;
		record(outcome, deps);
		return outcome;
	} catch {
		return { kind: "error", formula, message: "The formula could not be rolled" };
	}
}
