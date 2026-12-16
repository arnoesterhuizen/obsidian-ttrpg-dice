// Formula run scanner (REC-01, REC-03, REC-08, REC-10 cases a to l, TBL-01).
import { describe, expect, it } from "vitest";
import { scanFormulaRuns } from "../../src/recognise/formula-run";
import { BOUNDARY } from "../../src/recognise/mask";

function runs(text: string): string[] {
	return scanFormulaRuns(text).map((r) => text.slice(r.start, r.end));
}

describe("REC-10 cases", () => {
	it("a: (1d6 + 1) x 10 gp clicks the formula and leaves gp outside", () => {
		expect(runs("| Common | (1d6 + 1) \u00D7 10 gp |")).toEqual(["(1d6 + 1) \u00D7 10"]);
	});

	it("a2: a thin-space separator stays inside the number", () => {
		expect(runs("(1d4 + 1) \u00D7 10\u2009000 gp")).toEqual(["(1d4 + 1) \u00D7 10\u2009000"]);
	});

	it("b: a leading number with a unit and its operator are outside", () => {
		expect(runs("90 lb. + 2d12 \u00D7 (1d4) lb.")).toEqual(["2d12 \u00D7 (1d4)"]);
	});

	it("b: split across cells, each cell reads on its own", () => {
		expect(runs(" +2d12 ")).toEqual(["2d12"]);
		expect(runs("\u00D7(1d4) lb.")).toEqual(["1d4"]);
		expect(runs(" 90 lb. ")).toEqual([]);
	});

	it("c: 1d10 x 10 hours", () => {
		expect(runs("Effects (lasts 1d10 \u00D7 10 hours)")).toEqual(["1d10 \u00D7 10"]);
	});

	it("d: the printed average and the parentheses are outside", () => {
		expect(runs("135 (15d12 + 75)")).toEqual(["15d12 + 75"]);
		expect(runs("> : 172 (15d12 + 75)")).toEqual(["15d12 + 75"]);
	});

	it("e: no dice term, no roll", () => {
		expect(runs("A 5 ft. \u00D7 7 ft. carpet")).toEqual([]);
		expect(runs("equal to 2 \u00D7 your proficiency bonus")).toEqual([]);
	});

	it("f: several separate formulas in one cell", () => {
		expect(runs("1d6 visiting dignitaries (nobles) and 2d4 guards")).toEqual(["1d6", "2d4"]);
		expect(runs("reduce visibility to 1d6 feet for 1d4 hours")).toEqual(["1d6", "1d4"]);
		expect(runs("Roll 1d6. On a 1, you regain 2d10 Hit Points; on a 2, 2d10")).toEqual(["1d6", "2d10", "2d10"]);
		expect(runs("d6;d8")).toEqual(["d6", "d8"]);
	});

	it("g: 3d6 x 10 feet", () => {
		expect(runs("flung 3d6 \u00D7 10 feet through the air")).toEqual(["3d6 \u00D7 10"]);
	});

	it("h: a number with a unit that starts the run is outside with its operator", () => {
		expect(runs("10 gp + 2d6")).toEqual(["2d6"]);
	});

	it("i: a plain space after a dice term is not a separator (Q28)", () => {
		expect(runs("1d6 100 gp gems")).toEqual(["1d6"]);
		expect(runs("3d6 500 gp gems")).toEqual(["3d6"]);
	});

	it("i: a plain space after an operator is a separator (Q28)", () => {
		expect(runs("4d6 \u00D7 1 000 gp")).toEqual(["4d6 \u00D7 1 000"]);
	});

	it("j: a comma separator, and a comma that is a boundary", () => {
		expect(runs("4d6 \u00D7 1,000 gp")).toEqual(["4d6 \u00D7 1,000"]);
		expect(runs("1d6,2d6")).toEqual(["1d6", "2d6"]);
		expect(runs("1d6,100")).toEqual(["1d6"]);
		expect(runs("2d6, 1d4")).toEqual(["2d6", "1d4"]);
	});

	it("k: outer parentheses are outside, inner groups stay", () => {
		expect(runs("26 ((8d8 + 16) \u00F7 2)")).toEqual(["(8d8 + 16) \u00F7 2"]);
	});

	it("l: a dangling operator and the words after it are outside", () => {
		expect(runs("Hit: 1d10 + 3 + the spell's level Slashing damage")).toEqual(["1d10 + 3"]);
		expect(runs("| d100 + | Result |")).toEqual(["d100"]);
	});
});

describe("REC-08 numbers", () => {
	it.each([
		["thin space", "8d8 \u00D7 1\u2009000 gp"],
		["narrow no-break space", "8d8 \u00D7 1\u202F000 gp"],
		["no-break space", "8d8 \u00D7 1\u00A0000 gp"],
		["apostrophe", "8d8 \u00D7 1'000 gp"],
		["right single quotation mark", "8d8 \u00D7 1\u2019000 gp"],
		["none", "8d8 \u00D7 1000 gp"],
	])("%s", (_name, text) => {
		expect(runs(text)).toHaveLength(1);
		expect(runs(text)[0]?.startsWith("8d8")).toBe(true);
		expect(runs(text)[0]?.endsWith("000")).toBe(true);
	});

	it("a plain space at the start of a run is not a separator (decision 3)", () => {
		// `10` and `000` stay separate numbers, so the run starts at `000`.
		// REC-08 and REC-10 are silent on what is clickable here; the vault has
		// 0 such uses. Pinned so a change is deliberate.
		expect(runs("10 000 + 1d6")).toEqual(["000 + 1d6"]);
		expect(runs("(10 000 + 1d6)")).toEqual(["000 + 1d6"]);
	});

	it("a period is a decimal point only", () => {
		expect(runs("1d6 * 0.5")).toEqual(["1d6 * 0.5"]);
		expect(runs("deals 2d6.")).toEqual(["2d6"]);
		expect(runs("8d8 \u00D7 1.000")).toEqual(["8d8 \u00D7 1.000"]);
	});

	it("sign look-alikes join operands", () => {
		expect(runs("1d4\u22121 drow")).toEqual(["1d4\u22121"]);
		expect(runs("1d6\u20131 Bullywug")).toEqual(["1d6\u20131"]);
		expect(runs("1d4\u20131d6")).toEqual(["1d4\u20131d6"]);
		expect(runs("1d4-1")).toEqual(["1d4-1"]);
	});

	it("the em dash is not an operator", () => {
		expect(runs("1d4\u20141")).toEqual(["1d4"]);
	});

	it("ranges and fractions never roll", () => {
		for (const text of ["5\u20136", "01\u201350", "97-00", "120/480", "1/8", "Wager \u00F7 7", "Speed \u00F7 10", "4'6\"", "10,000 XP", "7:1"]) {
			expect(runs(text), text).toEqual([]);
		}
	});

	it("two runs separated by anything but an operator are two formulas", () => {
		expect(runs("2d8 or 2d12")).toEqual(["2d8", "2d12"]);
		expect(runs("1d6 + 2 or 2d8")).toEqual(["1d6 + 2", "2d8"]);
	});

	it("a number directly before a group is separate (rule 5)", () => {
		expect(runs("4 (1d4 + 2) bludgeoning")).toEqual(["1d4 + 2"]);
		expect(runs("7 (2d6) Poison")).toEqual(["2d6"]);
	});

	it("a dice letter inside a word is not a dice term", () => {
		expect(runs("add6 and wood2d6 and d6x")).toEqual([]);
	});

	it("a boundary sentinel (link text, code) ends a run", () => {
		expect(runs(`1d6 + ${BOUNDARY}`)).toEqual(["1d6"]);
		expect(runs(`${BOUNDARY} + 1d6`)).toEqual(["1d6"]);
	});

	it("a hard line break ends a run", () => {
		expect(runs("1d6 +\n2")).toEqual(["1d6"]);
	});

	it("table cells: header dice", () => {
		expect(runs(" d6 ")).toEqual(["d6"]);
		expect(runs(" Wyrmling d100 ")).toEqual(["d100"]);
		expect(runs(" Cursed Item Chance (1d100) ")).toEqual(["1d100"]);
		expect(runs(" d100 + Days ")).toEqual(["d100"]);
	});
});
