// Result notices.
//
// Requirement IDs: RES-01 (the result is shown at once), RES-03 (total and
// outcome only), RES-07 (duration from the setting, 0 persists until clicked),
// Q36 as revised on 2026-12-17 (every platform uses Obsidian's own notice; the
// mobile pile is accepted, B12 withdrawn), REC-07 (a failing notice never breaks
// the roll).
//
// A throw is isolated silently: no error record (O5).

import { Notice, Platform } from "obsidian";

/** The part of a notice the plugin uses; lets tests pass a stand-in. */
export interface NoticeHandle {
	hide(): void;
}

export type NoticeFactory = (message: string, durationMs: number) => NoticeHandle;

/** Seconds to milliseconds. 0 stays 0 (persist until clicked, RES-07). */
export function durationMs(seconds: number): number {
	if (!Number.isFinite(seconds) || seconds <= 0) return 0;
	return Math.round(seconds * 1000);
}

export interface NotifierDeps {
	getSeconds: () => number;
	/** Obsidian's notice, used on every platform. */
	create: NoticeFactory;
}

export class Notifier {
	constructor(private readonly deps: NotifierDeps) {}

	/** Show a notice. The duration is read now: it cannot change after creation. */
	show(message: string, durationOverrideMs?: number): void {
		try {
			const ms = durationOverrideMs ?? durationMs(this.deps.getSeconds());
			this.deps.create(message, ms);
		} catch {
			// REC-07: a notice that cannot be shown is dropped. The roll stands.
		}
	}
}

/** Obsidian's own notice. */
export const createNotice: NoticeFactory = (message, ms) => new Notice(message, ms);

export function platformIsMobile(): boolean {
	return Platform.isMobile;
}
