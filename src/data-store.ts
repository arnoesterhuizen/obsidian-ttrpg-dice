// The plugin's one `data.json`: settings and roll history together.
//
// Requirement IDs: TRY-02 (the history survives a restart), RES-07 (settings),
// REC-07 (a bad or failed save never throws).
//
// `saveData` writes the whole document, so every save builds the whole
// document from the live settings and the live history. A settings save keeps
// the history and a history save keeps the settings. The document has no
// version field: `decodeHistory` checks the shape of each entry, and a shape
// that does not fit starts an empty history. Add a version when the saved
// shape first changes.
//
// Writes: a roll starts a short timer, so a burst of rolls makes one write.
// `flush` writes at once, and the plugin calls it on unload. Loading writes
// nothing.
//
// Obsidian Sync can collide on `data.json`. That is UNVERIFIED and nothing
// here handles it.
//
// Pure module: no Obsidian imports. `main.ts` passes `loadData` and `saveData`.

import { decodeHistory, encodeHistory } from "./roll/history-codec";
import type { RollHistory } from "./roll/history";
import { DEFAULT_SETTINGS, mergeSettings, type TtrpgDiceSettings } from "./settings";

/** The part of `Plugin` that this store uses. */
export interface DataStorage {
	load(): Promise<unknown>;
	save(data: unknown): Promise<void>;
}

export const HISTORY_KEY = "history";
/** Milliseconds to wait after a roll before the write. */
export const SAVE_DELAY_MS = 1000;

export class DataStore {
	/** The one settings object. Load and the settings tab change it in place. */
	readonly settings: TtrpgDiceSettings = { ...DEFAULT_SETTINGS };

	private timer: number | null = null;
	private dirty = false;
	private queue: Promise<void> = Promise.resolve();
	private readonly unsubscribe: () => void;

	constructor(
		private readonly storage: DataStorage,
		private readonly history: RollHistory,
		private readonly delayMs: number = SAVE_DELAY_MS,
	) {
		this.unsubscribe = history.onChange(() => this.schedule());
	}

	/** Read `data.json`. Missing, old, corrupt or unreadable data gives the defaults and an empty history. */
	async load(): Promise<void> {
		let raw: unknown;
		try {
			raw = await this.storage.load();
		} catch {
			raw = null;
		}
		Object.assign(this.settings, mergeSettings(raw));
		const stored = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>)[HISTORY_KEY] : undefined;
		this.history.restore(decodeHistory(stored));
	}

	/** Write settings and history now. Rejects if the write fails. */
	saveSettings(): Promise<void> {
		this.cancelTimer();
		this.dirty = false;
		return this.write();
	}

	/** Write a pending history change now. Never rejects. */
	async flush(): Promise<void> {
		this.cancelTimer();
		if (this.dirty) {
			this.dirty = false;
			try {
				await this.write();
			} catch {
				// Keep the change for the next write. No record, no console (REC-07).
				this.dirty = true;
			}
		}
		await this.queue.catch(() => undefined);
	}

	/** Stop listening and cancel the timer. Does not write: call `flush` first. */
	dispose(): void {
		this.unsubscribe();
		this.cancelTimer();
	}

	private schedule(): void {
		this.dirty = true;
		this.cancelTimer();
		this.timer = window.setTimeout(() => {
			this.timer = null;
			void this.flush();
		}, this.delayMs);
	}

	private cancelTimer(): void {
		if (this.timer === null) return;
		window.clearTimeout(this.timer);
		this.timer = null;
	}

	/** Writes run one after another. Each builds the document when it runs. */
	private write(): Promise<void> {
		const run = this.queue
			.catch(() => undefined)
			.then(() => this.storage.save({ ...this.settings, [HISTORY_KEY]: encodeHistory(this.history.list()) }));
		this.queue = run;
		return run;
	}
}
