// Result notices.
//
// Requirement IDs: RES-01 (the result is shown at once), RES-03 (total and
// outcome only), RES-07 (duration from the setting, 0 persists until clicked;
// desktop stacks as Obsidian does), Q36 (mobile: option c hides older notices
// so the newest is in front, option a keeps Obsidian's pile), REC-07 (a failing
// hide never breaks the next notice).
//
// UNVERIFIED on a device: the mobile pile and `hide()` on a closed notice
// (S47-12, S47-13). `hide()` is wrapped so a throw is recorded, not raised.

import { Notice, Platform } from "obsidian";
import type { EventLog } from "../diagnostics/event-log";
import type { MobileNotificationBehaviour } from "../settings";

/** The part of a notice the plugin uses; lets tests pass a stand-in. */
export interface NoticeHandle {
	hide(): void;
}

const MAX_TRACKED = 20;

export type NoticeFactory = (message: string, durationMs: number) => NoticeHandle;

/** Seconds to milliseconds. 0 stays 0 (persist until clicked, RES-07). */
export function durationMs(seconds: number): number {
	if (!Number.isFinite(seconds) || seconds <= 0) return 0;
	return Math.round(seconds * 1000);
}

/**
 * Q36: whether older notices are hidden before a new one shows. Only on
 * mobile and only for option c; desktop always stacks.
 */
export function shouldHideOlder(isMobile: boolean, behaviour: MobileNotificationBehaviour): boolean {
	return isMobile && behaviour === "newest-in-front";
}

export interface NotifierDeps {
	getSeconds: () => number;
	getBehaviour: () => MobileNotificationBehaviour;
	isMobile: () => boolean;
	create: NoticeFactory;
	log: EventLog;
}

/** Keeps handles of notices still showing so option c can hide them. */
export class Notifier {
	private showing: NoticeHandle[] = [];

	constructor(private readonly deps: NotifierDeps) {}

	/** Show a notice. The duration is read now: it cannot change after creation. */
	show(message: string, durationOverrideMs?: number): void {
		try {
			if (shouldHideOlder(this.deps.isMobile(), this.deps.getBehaviour())) this.hideAll();
			const ms = durationOverrideMs ?? durationMs(this.deps.getSeconds());
			const handle = this.deps.create(message, ms);
			this.showing.push(handle);
			// A timed notice leaves on its own and `hide()` on it is harmless, so
			// keep only the newest handles instead of tracking timers.
			if (this.showing.length > MAX_TRACKED) this.showing.splice(0, this.showing.length - MAX_TRACKED);
		} catch (caught) {
			this.deps.log.pushError("plugin", message, caught);
		}
	}

	/** Number of handles still tracked (for tests and diagnostics). */
	get trackedCount(): number {
		return this.showing.length;
	}

	private hideAll(): void {
		const older = this.showing;
		this.showing = [];
		for (const handle of older) {
			try {
				handle.hide();
			} catch (caught) {
				this.deps.log.pushError("plugin", "hide notice", caught);
			}
		}
	}
}

/** The real notice factory. */
export const createNotice: NoticeFactory = (message, ms) => new Notice(message, ms);

export function platformIsMobile(): boolean {
	return Platform.isMobile;
}
