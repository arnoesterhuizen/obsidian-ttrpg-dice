// A tiny emitter so an open tray hears about rolls made elsewhere (a click in
// a note). In memory only.
//
// Requirement IDs: RES-01 (every roll reaches the tray history), TRY-04.
//
// Pure module: no Obsidian or DOM imports.

import type { HistoryEntry } from "./history";

export type RolledListener = (entry: HistoryEntry) => void;

export class RollEvents {
	private readonly listeners = new Set<RolledListener>();

	emit(entry: HistoryEntry): void {
		for (const listener of [...this.listeners]) {
			try {
				listener(entry);
			} catch {
				// One failing listener must not stop the others (REC-07).
			}
		}
	}

	/** Returns the unsubscribe function. */
	subscribe(listener: RolledListener): () => void {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
}
