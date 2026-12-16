// Roll service, history and pending formula (RES-01, TRY-01, TRY-04, REC-05,
// REC-09, REC-12, REC-07).
import { describe, expect, it } from "vitest";
import { RollHistory } from "../../src/roll/history";
import { PendingFormula } from "../../src/roll/pending";
import { rollFormula, rollSpan } from "../../src/roll/roll-service";
import { faces } from "../helpers/rng";

describe("rollSpan", () => {
	it("rolls a roll span and records it", () => {
		const history = new RollHistory();
		const outcome = rollSpan({ kind: "roll", tray: "1d20+4" }, { history, rng: faces(20, 14) });
		expect(outcome.kind).toBe("rolled");
		if (outcome.kind === "rolled") {
			expect(outcome.result.total).toBe(18);
			expect(outcome.entry.formula).toBe("1d20+4");
		}
		expect(history.list()).toHaveLength(1);
	});

	it("a partial fill does not roll and adds no history", () => {
		const history = new RollHistory();
		for (const tray of ["1d20>=8+", "1d100<=10*", "1d20+8+"]) {
			expect(rollSpan({ kind: "partial-fill", tray }, { history })).toEqual({ kind: "partial", tray });
		}
		expect(history.list()).toHaveLength(0);
	});

	it("rolls a printed formula with the multiplication sign", () => {
		const history = new RollHistory();
		const outcome = rollSpan({ kind: "roll", tray: "(1d6 + 1) \u00D7 10" }, { history, rng: faces(6, 3) });
		expect(outcome.kind === "rolled" && outcome.result.total).toBe(40);
	});

	it("reports a check outcome through the result", () => {
		const outcome = rollSpan({ kind: "roll", tray: "1d6>=5" }, { history: new RollHistory(), rng: faces(6, 4) });
		expect(outcome.kind === "rolled" && outcome.result.outcome?.word).toBe("failed");
	});
});

describe("rollFormula (typed)", () => {
	it("an unfinished typed formula is partial, not an error, and is not recorded", () => {
		const history = new RollHistory();
		expect(rollFormula("1d20>=8+", { history })).toEqual({ kind: "partial", tray: "1d20>=8+" });
		expect(history.list()).toHaveLength(0);
	});

	it("an invalid typed formula is an error with a message, never a throw", () => {
		const history = new RollHistory();
		const outcome = rollFormula("1d20 > 5", { history });
		expect(outcome.kind).toBe("error");
		expect(history.list()).toHaveLength(0);
		expect(rollFormula("garbage", { history }).kind).toBe("error");
	});

	it("a failing random source is an error outcome and the next roll still works", () => {
		const history = new RollHistory();
		const broken = rollFormula("1d6", {
			history,
			rng: () => {
				throw new Error("rng failed");
			},
		});
		expect(broken.kind).toBe("error");
		expect(rollFormula("1d6", { history, rng: faces(6, 2) }).kind).toBe("rolled");
	});

	it("accepts kh and dl in a typed formula", () => {
		const outcome = rollFormula("2d20kh+5", { history: new RollHistory(), rng: faces(20, 7, 14) });
		expect(outcome.kind === "rolled" && outcome.result.total).toBe(19);
	});
});

describe("RollHistory", () => {
	it("keeps newest first, in memory, with an injected clock and a limit", () => {
		let clock = 0;
		const history = new RollHistory(2, () => (clock += 1));
		const a = rollFormula("1d6", { history, rng: faces(6, 1) });
		const b = rollFormula("1d6", { history, rng: faces(6, 2) });
		const c = rollFormula("1d6", { history, rng: faces(6, 3) });
		expect([a, b, c].every((o) => o.kind === "rolled")).toBe(true);
		expect(history.list().map((e) => e.result.total)).toEqual([3, 2]);
		expect(history.list().map((e) => e.at)).toEqual([3, 2]);
		history.clear();
		expect(history.list()).toHaveLength(0);
	});
});

describe("PendingFormula", () => {
	it("last click wins, take reads and clears", () => {
		const pending = new PendingFormula();
		expect(pending.take()).toBeNull();
		pending.set("1d20>=8+");
		pending.set("1d20+8+");
		expect(pending.peek()).toBe("1d20+8+");
		expect(pending.take()).toBe("1d20+8+");
		expect(pending.take()).toBeNull();
	});

	it("tells open listeners about a set, and only a set", () => {
		const pending = new PendingFormula();
		const seen: string[] = [];
		const stop = pending.subscribe((f) => seen.push(f));
		pending.set("a");
		pending.take();
		pending.clear();
		pending.set("b");
		stop();
		pending.set("c");
		expect(seen).toEqual(["a", "b"]);
	});

	it("a failing listener does not stop the others", () => {
		const pending = new PendingFormula();
		const seen: string[] = [];
		pending.subscribe(() => {
			throw new Error("listener failed");
		});
		pending.subscribe((f) => seen.push(f));
		expect(() => pending.set("x")).not.toThrow();
		expect(seen).toEqual(["x"]);
	});
});
