// In-memory session history of rolls (RES-01, TRY-04). Nothing is persisted:
// history persistence is out of scope, and the history never enters
// `data.json`. A partial fill adds no entry (REC-05, REC-09, REC-12).
//
// Pure module: no Obsidian or DOM imports.

import type { EvalOk } from "../core/types";

export interface HistoryEntry {
	id: number;
	/** The formula as rolled (the tray text). */
	formula: string;
	result: EvalOk;
	/** Milliseconds since the epoch, from the injected clock. */
	at: number;
}

const DEFAULT_LIMIT = 200;

export class RollHistory {
	private items: HistoryEntry[] = [];
	private nextId = 1;

	constructor(
		private readonly limit: number = DEFAULT_LIMIT,
		private readonly now: () => number = () => Date.now(),
	) {}

	add(formula: string, result: EvalOk): HistoryEntry {
		const entry: HistoryEntry = { id: this.nextId, formula, result, at: this.now() };
		this.nextId += 1;
		this.items.unshift(entry);
		if (this.items.length > this.limit) this.items.length = this.limit;
		return entry;
	}

	/** Newest first. */
	list(): readonly HistoryEntry[] {
		return this.items;
	}

	clear(): void {
		this.items = [];
	}
}
