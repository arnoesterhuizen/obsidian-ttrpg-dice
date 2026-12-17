import { describe, expect, it, vi } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import type { EvalOk } from "../../src/core/types";
import { RollHistory, type HistoryEntry } from "../../src/roll/history";
import { faces } from "../helpers/rng";

function ok(): EvalOk {
	const result = evaluate("1d20", { rng: faces(20, 5) });
	if (result.status !== "ok") throw new Error("fixture");
	return result;
}

function stored(id: number): HistoryEntry {
	return { id, formula: "1d20", result: ok(), at: id };
}

describe("RollHistory", () => {
	it("keeps newest first and at most 200 entries", () => {
		const history = new RollHistory();
		for (let i = 0; i < 205; i += 1) history.add(`1d${i + 2}`, ok());
		expect(history.list()).toHaveLength(200);
		expect(history.list()[0]?.id).toBe(205);
	});

	it("restores stored entries and continues the ids after the highest one", () => {
		const history = new RollHistory();
		history.restore([stored(7), stored(4)]);
		expect(history.list().map((e) => e.id)).toEqual([7, 4]);
		expect(history.add("1d20", ok()).id).toBe(8);
		expect(history.list().map((e) => e.id)).toEqual([8, 7, 4]);
	});

	it("cuts restored entries to its own limit", () => {
		const history = new RollHistory(2);
		history.restore([stored(3), stored(2), stored(1)]);
		expect(history.list().map((e) => e.id)).toEqual([3, 2]);
	});

	it("tells a listener about an add and a clear, and stops after unsubscribe", () => {
		const history = new RollHistory();
		const listener = vi.fn();
		const off = history.onChange(listener);
		history.add("1d20", ok());
		history.clear();
		expect(listener).toHaveBeenCalledTimes(2);
		off();
		history.add("1d20", ok());
		expect(listener).toHaveBeenCalledTimes(2);
	});

	it("does not tell a listener about a restore", () => {
		const history = new RollHistory();
		const listener = vi.fn();
		history.onChange(listener);
		history.restore([stored(1)]);
		expect(listener).not.toHaveBeenCalled();
	});

	it("a throwing listener does not break the roll (REC-07)", () => {
		const history = new RollHistory();
		history.onChange(() => {
			throw new Error("boom");
		});
		expect(() => history.add("1d20", ok())).not.toThrow();
		expect(history.list()).toHaveLength(1);
	});
});
