// Activation: roll, partial fill, pending formula (RES-01, REC-05, REC-09,
// REC-12, Q23, Q32 A, TRY-01, PE-02, REC-07).
import { describe, expect, it } from "vitest";
import { EventLog } from "../../src/diagnostics/event-log";
import { activateSpan, rollTyped, type ActivateDeps } from "../../src/interaction/activate";
import { RollEvents } from "../../src/roll/events";
import { RollHistory } from "../../src/roll/history";
import { PendingFormula } from "../../src/roll/pending";
import { faces } from "../helpers/rng";

function make(enabled = true, rng?: () => number): { deps: ActivateDeps; notices: string[]; announced: string[] } {
	const notices: string[] = [];
	const announced: string[] = [];
	const deps: ActivateDeps = {
		isEnabled: () => enabled,
		history: new RollHistory(),
		pending: new PendingFormula(),
		events: new RollEvents(),
		log: new EventLog(),
		notify: (m) => notices.push(m),
		announce: (m) => announced.push(m),
		rng,
	};
	return { deps, notices, announced };
}

describe("activateSpan: a roll", () => {
	it("shows the total, announces it, records history and logs it", () => {
		const { deps, notices, announced } = make(true, faces(20, 14));
		const seen: string[] = [];
		deps.events.subscribe((entry) => seen.push(entry.formula));
		const outcome = activateSpan({ kind: "roll", tray: "1d20+4" }, "reading", deps);
		expect(outcome?.kind).toBe("rolled");
		expect(notices).toEqual(["18"]);
		expect(announced).toEqual(["18"]);
		expect(deps.history.list()).toHaveLength(1);
		expect(seen).toEqual(["1d20+4"]);
		expect(deps.pending.peek()).toBeNull();
		expect(deps.log.list()[0]).toMatchObject({ kind: "roll", path: "reading", formula: "1d20+4", result: "18" });
	});

	it("shows the outcome word for a check", () => {
		const { deps, notices } = make(true, faces(20, 4));
		activateSpan({ kind: "roll", tray: "1d20>=8" }, "live-preview", deps);
		expect(notices).toEqual(["4 - failed"]);
	});
});

describe("activateSpan: a partial fill (Q23, Q32 option A)", () => {
	it("fills the pending formula, shows only the waiting notice, rolls nothing, adds no history", () => {
		const { deps, notices } = make();
		const outcome = activateSpan({ kind: "partial-fill", tray: "1d100<=10*" }, "reading", deps);
		expect(outcome).toEqual({ kind: "partial", tray: "1d100<=10*" });
		expect(deps.pending.peek()).toBe("1d100<=10*");
		expect(notices).toEqual(["Formula waiting in the tray"]);
		expect(deps.history.list()).toHaveLength(0);
	});

	it("tells an open tray at once through the pending listener", () => {
		const { deps } = make();
		const received: string[] = [];
		deps.pending.subscribe((formula) => received.push(formula));
		activateSpan({ kind: "partial-fill", tray: "1d20+4+" }, "reading", deps);
		activateSpan({ kind: "partial-fill", tray: "1d20>=15+" }, "reading", deps);
		expect(received).toEqual(["1d20+4+", "1d20>=15+"]);
		expect(deps.pending.peek()).toBe("1d20>=15+");
	});

	it("keeps the formula for a tray that opens later", () => {
		const { deps } = make();
		activateSpan({ kind: "partial-fill", tray: "1d20>=8+" }, "reading", deps);
		expect(deps.pending.take()).toBe("1d20>=8+");
		expect(deps.pending.take()).toBeNull();
	});
});

describe("activateSpan: inert and failing", () => {
	it("does nothing while recognition is off (PE-02)", () => {
		const { deps, notices } = make(false);
		expect(activateSpan({ kind: "roll", tray: "2d6" }, "reading", deps)).toBeNull();
		expect(notices).toEqual([]);
		expect(deps.history.list()).toHaveLength(0);
	});

	it("logs an error and shows no notice for a formula that cannot be rolled (REC-07)", () => {
		const { deps, notices } = make();
		const outcome = activateSpan({ kind: "roll", tray: "1d0" }, "reading", deps);
		expect(outcome?.kind).toBe("error");
		expect(notices).toEqual([]);
		expect(deps.log.list()[0]?.kind).toBe("error");
	});

	it("survives a throwing notice function", () => {
		const { deps } = make(true, faces(6, 3));
		deps.notify = () => {
			throw new Error("notice failed");
		};
		expect(activateSpan({ kind: "roll", tray: "1d6" }, "reading", deps)).toBeNull();
		expect(deps.log.list().some((e) => e.kind === "error" && e.error === "notice failed")).toBe(true);
	});
});

describe("rollTyped (TRY-01)", () => {
	it("rolls keep and drop formulas", () => {
		const { deps, notices } = make(true, faces(20, 7, 15));
		const outcome = rollTyped("2d20kh+5", deps);
		expect(outcome.kind).toBe("rolled");
		expect(notices).toEqual(["20"]);
	});

	it("treats an unfinished formula as partial: no error, no history, no notice", () => {
		const { deps, notices } = make();
		expect(rollTyped("1d20+8+", deps).kind).toBe("partial");
		expect(notices).toEqual([]);
		expect(deps.history.list()).toHaveLength(0);
	});

	it("reports an invalid formula as an error", () => {
		const { deps } = make();
		const outcome = rollTyped("1d20 banana", deps);
		expect(outcome.kind).toBe("error");
	});

	it("still rolls typed formulas while recognition is off", () => {
		const { deps } = make(false, faces(6, 2));
		expect(rollTyped("1d6", deps).kind).toBe("rolled");
	});
});
