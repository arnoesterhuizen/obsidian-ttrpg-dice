// Notice text (RES-03, Q31) and notice behaviour (RES-01, RES-07, Q36).
import { beforeEach, describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import type { EvalOk } from "../../src/core/types";
import { EventLog } from "../../src/diagnostics/event-log";
import { LiveRegion } from "../../src/notify/live-region";
import { rollMessage, WAITING_MESSAGE } from "../../src/notify/messages";
import { durationMs, Notifier, shouldHideOlder, type NoticeHandle } from "../../src/notify/notices";
import { faces } from "../helpers/rng";

function ok(formula: string, rng: () => number): EvalOk {
	const result = evaluate(formula, { rng });
	if (result.status !== "ok") throw new Error(`not ok: ${formula}`);
	return result;
}

describe("rollMessage", () => {
	it("is the total alone for a plain roll", () => {
		expect(rollMessage(ok("1d20+4", faces(20, 14)))).toBe("18");
	});

	it("is `rolled - failed` below the target", () => {
		expect(rollMessage(ok("1d20>=8", faces(20, 4)))).toBe("4 - failed");
	});

	it("is `rolled - succeeded` at or above the target", () => {
		expect(rollMessage(ok("1d20>=8", faces(20, 8)))).toBe("8 - succeeded");
		expect(rollMessage(ok("1d20>=5", faces(20, 7)))).toBe("7 - succeeded");
	});

	it("reads the direction of an at-most check", () => {
		expect(rollMessage(ok("1d100<=20", faces(100, 15)))).toBe("15 - succeeded");
		expect(rollMessage(ok("1d100<=20", faces(100, 55)))).toBe("55 - failed");
	});

	it("never shows the formula or the target", () => {
		const text = rollMessage(ok("1d20>=18", faces(20, 7)));
		expect(text).toBe("7 - failed");
	});

	it("keeps the waiting notice short and in sentence case", () => {
		expect(WAITING_MESSAGE).toBe("Formula waiting in the tray");
	});
});

describe("durationMs (RES-07)", () => {
	it("converts seconds to milliseconds and keeps 0 as persist", () => {
		expect(durationMs(5)).toBe(5000);
		expect(durationMs(0.5)).toBe(500);
		expect(durationMs(0)).toBe(0);
	});

	it("treats a negative or non-numeric value as persist, never as a timer", () => {
		expect(durationMs(-3)).toBe(0);
		expect(durationMs(Number.NaN)).toBe(0);
	});
});

describe("shouldHideOlder (Q36)", () => {
	it("hides only on mobile with option c", () => {
		expect(shouldHideOlder(true, "newest-in-front")).toBe(true);
		expect(shouldHideOlder(true, "obsidian-default")).toBe(false);
		expect(shouldHideOlder(false, "newest-in-front")).toBe(false);
		expect(shouldHideOlder(false, "obsidian-default")).toBe(false);
	});
});

class FakeNotice implements NoticeHandle {
	hidden = false;
	constructor(
		readonly message: string,
		readonly ms: number,
		private readonly throwOnHide = false,
	) {}
	hide(): void {
		if (this.throwOnHide) throw new Error("already closed");
		this.hidden = true;
	}
}

describe("Notifier", () => {
	let shown: FakeNotice[];
	let log: EventLog;
	beforeEach(() => {
		shown = [];
		log = new EventLog();
	});

	function notifier(mobile: boolean, behaviour: "newest-in-front" | "obsidian-default", seconds = 5): Notifier {
		return new Notifier({
			getSeconds: () => seconds,
			getBehaviour: () => behaviour,
			isMobile: () => mobile,
			create: (message, ms) => {
				const notice = new FakeNotice(message, ms);
				shown.push(notice);
				return notice;
			},
			log,
		});
	}

	it("stacks on desktop: nothing is hidden when a new roll arrives", () => {
		const n = notifier(false, "newest-in-front");
		n.show("4");
		n.show("7");
		n.show("12");
		expect(shown.map((s) => s.hidden)).toEqual([false, false, false]);
	});

	it("on mobile with option c hides the older notices so the newest is in front", () => {
		const n = notifier(true, "newest-in-front");
		n.show("4");
		n.show("7");
		expect(shown.map((s) => s.hidden)).toEqual([true, false]);
		n.show("12");
		expect(shown.map((s) => s.hidden)).toEqual([true, true, false]);
	});

	it("on mobile with option a leaves Obsidian's pile alone", () => {
		const n = notifier(true, "obsidian-default");
		n.show("4");
		n.show("7");
		expect(shown.map((s) => s.hidden)).toEqual([false, false]);
	});

	it("passes the duration from the setting, and 0 to persist", () => {
		notifier(false, "newest-in-front", 8).show("4");
		notifier(false, "newest-in-front", 0).show("5");
		expect(shown.map((s) => s.ms)).toEqual([8000, 0]);
	});

	it("records a failing hide and still shows the new notice (REC-07)", () => {
		const bad = new Notifier({
			getSeconds: () => 5,
			getBehaviour: () => "newest-in-front",
			isMobile: () => true,
			create: (message, ms) => {
				const notice = new FakeNotice(message, ms, shown.length === 0);
				shown.push(notice);
				return notice;
			},
			log,
		});
		bad.show("4");
		bad.show("7");
		expect(shown).toHaveLength(2);
		expect(log.list()[0]).toMatchObject({ kind: "error", error: "already closed" });
	});

	it("honours a duration override", () => {
		notifier(false, "obsidian-default", 5).show("note", 1500);
		expect(shown[0]?.ms).toBe(1500);
	});
});

describe("LiveRegion (INT-03)", () => {
	it("is a polite status region that changes text for a repeated message", () => {
		const region = new LiveRegion();
		const el = region.attach(document);
		expect(el.getAttribute("aria-live")).toBe("polite");
		expect(el.getAttribute("role")).toBe("status");
		region.announce("7 - succeeded");
		const first = el.textContent;
		region.announce("7 - succeeded");
		expect(el.textContent).not.toBe(first);
		expect(el.textContent?.replace("\u200B", "")).toBe("7 - succeeded");
		region.detach();
		expect(document.querySelector(".ttrpg-live-region")).toBeNull();
	});
});
