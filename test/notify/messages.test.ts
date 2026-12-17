// Notice text (RES-03, Q31) and notice behaviour (RES-01, RES-07, Q36 revised).
import { beforeEach, describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import type { EvalOk } from "../../src/core/types";
import { LiveRegion } from "../../src/notify/live-region";
import { rollMessage, WAITING_MESSAGE } from "../../src/notify/messages";
import { durationMs, Notifier, type NoticeHandle } from "../../src/notify/notices";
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

class FakeNotice implements NoticeHandle {
	hidden = false;
	constructor(
		readonly message: string,
		readonly ms: number,
	) {}
	hide(): void {
		this.hidden = true;
	}
}

describe("Notifier (B12)", () => {
	let native: FakeNotice[];
	let stacked: FakeNotice[];
	beforeEach(() => {
		native = [];
		stacked = [];
	});

	function notifier(mobile: boolean, seconds = 5): Notifier {
		return new Notifier({
			getSeconds: () => seconds,
			isMobile: () => mobile,
			createNative: (message, ms) => {
				const notice = new FakeNotice(message, ms);
				native.push(notice);
				return notice;
			},
			createStacked: (message, ms) => {
				const notice = new FakeNotice(message, ms);
				stacked.push(notice);
				return notice;
			},
		});
	}

	it("uses Obsidian's notice on desktop and never hides an older one (Q15b)", () => {
		const n = notifier(false);
		n.show("4");
		n.show("7");
		n.show("12");
		expect(native.map((s) => s.message)).toEqual(["4", "7", "12"]);
		expect(native.map((s) => s.hidden)).toEqual([false, false, false]);
		expect(stacked).toHaveLength(0);
	});

	it("uses the plugin stack on mobile and never hides an older notice (RES-01)", () => {
		const n = notifier(true);
		n.show("4");
		n.show("7");
		n.show("12");
		expect(stacked.map((s) => s.message)).toEqual(["4", "7", "12"]);
		expect(stacked.map((s) => s.hidden)).toEqual([false, false, false]);
		expect(native).toHaveLength(0);
	});

	it("passes the duration from the setting, and 0 to persist", () => {
		notifier(false, 8).show("4");
		notifier(true, 0).show("5");
		expect(native[0]?.ms).toBe(8000);
		expect(stacked[0]?.ms).toBe(0);
	});

	it("isolates a failing factory silently (REC-07)", () => {
		const bad = new Notifier({
			getSeconds: () => 5,
			isMobile: () => true,
			createNative: () => {
				throw new Error("no");
			},
			createStacked: () => {
				throw new Error("no");
			},
		});
		expect(() => bad.show("4")).not.toThrow();
	});

	it("honours a duration override", () => {
		notifier(false).show("note", 1500);
		notifier(true).show("note", 2500);
		expect(native[0]?.ms).toBe(1500);
		expect(stacked[0]?.ms).toBe(2500);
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
