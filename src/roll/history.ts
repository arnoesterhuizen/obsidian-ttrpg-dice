// Session history of rolls (RES-01, TRY-02, TRY-04). The list lives in memory.
// `data-store.ts` saves and restores it through Obsidian's `data.json`.
// A partial fill adds no entry (REC-05, REC-09, REC-12).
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

export const HISTORY_LIMIT = 200;

export type HistoryListener = () => void;

export class RollHistory {
	private items: HistoryEntry[] = [];
	private nextId = 1;
	private readonly listeners = new Set<HistoryListener>();

	constructor(
		private readonly limit: number = HISTORY_LIMIT,
		private readonly now: () => number = () => Date.now(),
	) {}

	add(formula: string, result: EvalOk): HistoryEntry {
		const entry: HistoryEntry = { id: this.nextId, formula, result, at: this.now() };
		this.nextId += 1;
		this.items.unshift(entry);
		if (this.items.length > this.limit) this.items.length = this.limit;
		this.notify();
		return entry;
	}

	/** Newest first. */
	list(): readonly HistoryEntry[] {
		return this.items;
	}

	clear(): void {
		this.items = [];
		this.notify();
	}

	/**
	 * Replace the list with saved entries, newest first (TRY-02). Cuts the list
	 * to the limit and continues the ids after the highest saved id. Does not
	 * notify: a restore is not a change to save.
	 */
	restore(entries: readonly HistoryEntry[]): void {
		this.items = entries.slice(0, this.limit);
		this.nextId = this.items.reduce((max, entry) => Math.max(max, entry.id), 0) + 1;
	}

	/** Call `listener` after every add and clear. Returns the unsubscribe function. */
	onChange(listener: HistoryListener): () => void {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}

	private notify(): void {
		for (const listener of [...this.listeners]) {
			try {
				listener();
			} catch {
				// A failing listener must not break a roll (REC-07).
			}
		}
	}
}
