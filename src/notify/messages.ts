// Notice and live-region message text.
//
// Requirement IDs: RES-03 (total only, or `total - failed|succeeded` for a
// check; hyphen, no formula, no target; Q31 wording), REC-05, REC-09, REC-12
// (the short notice for a partial fill, Q23).
//
// Pure module: no Obsidian or DOM imports.

import type { EvalOk } from "../core/types";

/** The roll notice: `7`, or `4 - failed` / `7 - succeeded` for a check. */
export function rollMessage(result: EvalOk): string {
	const { outcome } = result;
	if (outcome) return `${outcome.rolled} - ${outcome.word}`;
	return String(result.total);
}

/** The only notice a partial fill shows (Q23 option b, wording [I]). */
export const WAITING_MESSAGE = "Formula waiting in the tray";
