// What happens when a formula is activated (click, Enter or Space, command).
//
// Requirement IDs: RES-01 (a click rolls and shows the result at once; the
// roll is recorded; nothing opens, reveals or focuses the tray), RES-02 (the
// note is never touched), RES-03 (notice text), REC-05, REC-09, REC-12 (a
// partial fill goes to the pending formula, rolls nothing, adds no history,
// and shows only the short waiting notice, Q23 and Q32 option A), PE-02 (no
// effect while recognition is off), REC-07 (never throws; errors go to the
// event log), INT-03 (the live region announces the result).
//
// Pure module: callers pass the notice and announce functions, so this file
// has no Obsidian import and can be unit tested.

import type { EventLog, EventPath } from "../diagnostics/event-log";
import { rollMessage, WAITING_MESSAGE } from "../notify/messages";
import type { RollEvents } from "../roll/events";
import type { RollHistory } from "../roll/history";
import type { PendingFormula } from "../roll/pending";
import { rollFormula, rollSpan, type RollOutcome, type RollRequest } from "../roll/roll-service";
import type { Rng } from "../core/types";

export interface ActivateDeps {
	isEnabled: () => boolean;
	history: RollHistory;
	pending: PendingFormula;
	events: RollEvents;
	log: EventLog;
	/** Show a notice. */
	notify: (message: string) => void;
	/** Announce through the plugin's live region. */
	announce: (message: string) => void;
	rng?: Rng;
}

function record(outcome: RollOutcome, path: EventPath, deps: ActivateDeps): void {
	switch (outcome.kind) {
		case "rolled": {
			const message = rollMessage(outcome.result);
			deps.notify(message);
			deps.announce(message);
			deps.log.push({
				kind: "roll",
				path,
				formula: outcome.entry.formula,
				result: message,
			});
			deps.events.emit(outcome.entry);
			return;
		}
		case "partial": {
			// Q23, Q32 option A: fill the pending formula only. No tray open, no
			// reveal, no focus, no roll, no history.
			deps.pending.set(outcome.tray);
			deps.notify(WAITING_MESSAGE);
			deps.announce(WAITING_MESSAGE);
			deps.log.push({ kind: "partial", path, formula: outcome.tray, result: WAITING_MESSAGE });
			return;
		}
		case "error":
			deps.log.push({ kind: "error", path, formula: outcome.formula, error: outcome.message });
			return;
	}
}

/** Activate a recognised span. Returns the outcome (null when inert). */
export function activateSpan(request: RollRequest, path: EventPath, deps: ActivateDeps): RollOutcome | null {
	if (!deps.isEnabled()) return null;
	try {
		const outcome = rollSpan(request, { history: deps.history, rng: deps.rng });
		record(outcome, path, deps);
		return outcome;
	} catch (caught) {
		deps.log.pushError(path, request.tray, caught);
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
		record(outcome, "tray", deps);
		return outcome;
	} catch (caught) {
		deps.log.pushError("tray", formula, caught);
		return { kind: "error", formula, message: "The formula could not be rolled" };
	}
}
