import { describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import type { EvalOk } from "../../src/core/types";
import { decodeHistory, encodeHistory } from "../../src/roll/history-codec";
import type { HistoryEntry } from "../../src/roll/history";
import { renderEntry } from "../../src/ui/tray-render";
import { faces } from "../helpers/rng";

function roll(formula: string, ...values: number[]): EvalOk {
	const result = evaluate(formula, { rng: faces(20, ...values) });
	if (result.status !== "ok") throw new Error("fixture formula did not evaluate");
	return result;
}

function entry(id: number, formula: string, ...values: number[]): HistoryEntry {
	return { id, formula, result: roll(formula, ...values), at: 1_000 + id };
}

/** What Obsidian does to the data: JSON text and back. */
function viaJson(value: unknown): unknown {
	return JSON.parse(JSON.stringify(value)) as unknown;
}

describe("history codec round trip (TRY-02)", () => {
	it("restores the same order, formula, time, notice text and step lines", () => {
		const entries = [entry(3, "1d20>=15", 17), entry(2, "2d20kh", 4, 19), entry(1, "1d20+5", 9)];
		const restored = decodeHistory(viaJson(encodeHistory(entries)));
		expect(restored.map((e) => [e.id, e.formula, e.at])).toEqual(entries.map((e) => [e.id, e.formula, e.at]));
		restored.forEach((e, i) => {
			expect(e.result.total).toBe(entries[i]?.result.total);
			expect(e.result.outcome).toEqual(entries[i]?.result.outcome);
			expect(e.result.lines).toEqual(entries[i]?.result.lines);
		});
	});

	it("renders a restored entry like the original entry", () => {
		const original = entry(1, "2d20kh", 4, 19);
		const [restored] = decodeHistory(viaJson(encodeHistory([original])));
		expect(restored).toBeDefined();
		const a = renderEntry(document, original).outerHTML;
		const b = renderEntry(document, restored as HistoryEntry).outerHTML;
		expect(b).toBe(a);
	});

	it("loads an entry saved before B1, with its formula step line, and the tray still shows the formula once (B15)", () => {
		const saved = viaJson(encodeHistory([entry(1, "1d20+5", 9)]));
		const [stored] = saved as Array<{ lines: Array<{ kind: string }> }>;
		// The saved lines keep the formula line: B1 changes only what the tray draws.
		expect(stored?.lines[0]?.kind).toBe("formula");
		const [restored] = decodeHistory(saved);
		expect(restored).toBeDefined();
		const el = renderEntry(document, restored as HistoryEntry);
		expect(el.querySelector(".ttrpg-tray-line-formula")).toBeNull();
		expect(el.querySelectorAll(".ttrpg-tray-entry-formula")).toHaveLength(1);
	});

	it("stores only what the tray shows: no normalised text and no dice groups", () => {
		const [stored] = encodeHistory([entry(1, "2d20kh", 4, 19)]) as unknown as Array<Record<string, unknown>>;
		expect(Object.keys(stored ?? {}).sort()).toEqual(["at", "formula", "id", "lines", "outcome", "total"]);
	});
});

describe("history codec: corrupt or wrong-shaped data starts empty, never throws", () => {
	const bad: Array<[string, unknown]> = [
		["undefined", undefined],
		["null", null],
		["a string", "history"],
		["a number", 7],
		["an object", { 0: {} }],
		["an empty array", []],
		["an array of junk", [1, "x", null, [], {}]],
	];
	it.each(bad)("returns an empty list for %s", (_name, value) => {
		expect(decodeHistory(value)).toEqual([]);
	});

	it("drops an entry with a missing or mistyped field and keeps the valid ones", () => {
		const good = encodeHistory([entry(2, "1d20+5", 9), entry(1, "1d20", 3)]) as unknown as Array<Record<string, unknown>>;
		const broken = [
			{ ...good[0], formula: 5 },
			{ ...good[0], id: "a" },
			{ ...good[0], at: Number.NaN },
			{ ...good[0], total: "7" },
			{ ...good[0], lines: "none" },
			{ ...good[0], lines: [{ kind: "formula", parts: [{ type: "dice" }] }] },
			{ ...good[0], lines: [{ kind: "bogus", parts: [] }] },
			{ ...good[0], outcome: { op: "=", rolled: 1, target: 2, succeeded: true, word: "succeeded" } },
		];
		const restored = decodeHistory([...broken, ...good]);
		expect(restored.map((e) => e.id)).toEqual([2, 1]);
	});

	it("never throws on cyclic or hostile values", () => {
		const cyclic: Record<string, unknown> = {};
		cyclic["self"] = cyclic;
		expect(() => decodeHistory([cyclic])).not.toThrow();
		expect(() => decodeHistory({ get length(): number { throw new Error("boom"); } })).not.toThrow();
	});
});

describe("history codec: the entry limit", () => {
	it("keeps the newest entries when more than the limit are stored", () => {
		const entries = Array.from({ length: 205 }, (_v, i) => entry(205 - i, "1d20", 5));
		const restored = decodeHistory(viaJson(encodeHistory(entries)));
		expect(restored).toHaveLength(200);
		expect(restored[0]?.id).toBe(205);
		expect(restored[199]?.id).toBe(6);
	});

	it("honours a custom limit", () => {
		const entries = [entry(3, "1d20", 5), entry(2, "1d20", 5), entry(1, "1d20", 5)];
		expect(decodeHistory(viaJson(encodeHistory(entries)), 2).map((e) => e.id)).toEqual([3, 2]);
	});
});
