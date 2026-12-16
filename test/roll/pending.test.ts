// Pending formula (RES-01, Q23, Q32 option A, TRY-01 defaults).
import { describe, expect, it } from "vitest";
import { PendingFormula } from "../../src/roll/pending";

describe("PendingFormula", () => {
	it("holds the last formula when nothing is listening (a closed or deferred tray)", () => {
		const pending = new PendingFormula();
		pending.set("1d20>=8+");
		pending.set("1d100<=10*");
		expect(pending.take()).toBe("1d100<=10*");
		expect(pending.take()).toBeNull();
	});

	it("updates a listening tray without the tray having to be opened", () => {
		const pending = new PendingFormula();
		const seen: string[] = [];
		const stop = pending.subscribe((formula) => seen.push(formula));
		pending.set("1d20+4+");
		stop();
		pending.set("1d20+5+");
		expect(seen).toEqual(["1d20+4+"]);
	});

	it("does not wipe typed text when the tray reads or clears it", () => {
		const pending = new PendingFormula();
		const seen: string[] = [];
		pending.subscribe((formula) => seen.push(formula));
		pending.take();
		pending.clear();
		expect(seen).toEqual([]);
	});

	it("keeps a failing listener from stopping the others", () => {
		const pending = new PendingFormula();
		const seen: string[] = [];
		pending.subscribe(() => {
			throw new Error("bad listener");
		});
		pending.subscribe((formula) => seen.push(formula));
		pending.set("1d20>=8+");
		expect(seen).toEqual(["1d20>=8+"]);
	});
});
