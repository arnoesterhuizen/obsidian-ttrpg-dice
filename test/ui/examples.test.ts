// The example list, ordered by die size and count (TRY-01, backlog B3; the
// user decision of 2026-12-17 supersedes the progressive order of O3).
import { describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import { EXAMPLES, matchExamples } from "../../src/ui/examples";
import { ExampleSuggest } from "../../src/ui/example-suggest";

// The approved list: formula, hint and the range of the total (inclusive).
const EXPECTED: ReadonlyArray<readonly [string, string, number, number]> = [
	["d20", "Roll one twenty-sided die (the 1 is optional)", 1, 20],
	["1d2", "Flip a coin", 1, 2],
	["1d3", "Roll a three-sided die", 1, 3],
	["1d4", "Roll a four-sided die", 1, 4],
	["1d4+1", "Add a bonus to the roll", 2, 5],
	["1d6", "Roll a six-sided die", 1, 6],
	["1d8", "Roll an eight-sided die", 1, 8],
	["1d10", "Roll a ten-sided die", 1, 10],
	["1d12", "Roll a twelve-sided die", 1, 12],
	["1d20", "Roll a twenty-sided die", 1, 20],
	["1d20+5", "Attack roll or ability check with a bonus", 6, 25],
	["1d20>=15", "Check the roll against a target", 1, 20],
	["1d100", "Roll percentile dice", 1, 100],
	["2d6", "Roll two dice and add them", 2, 12],
	["2d6\u00d710", "Multiply the total (treasure)", 20, 120],
	["2d6*10", "Multiply with * (easier to type)", 20, 120],
	["2d20kh", "Advantage: keep the highest die", 1, 20],
	["2d20kl", "Disadvantage: keep the lowest die", 1, 20],
	["3d6", "Roll three dice and add them", 3, 18],
	["4d6dh", "Drop the highest die", 3, 18],
	["4d6dl", "Ability score: drop the lowest die", 3, 18],
	["8d8+16", "Creature hit points", 24, 80],
];

describe("EXAMPLES", () => {
	it("holds the 22 approved examples, in order, each with its hint", () => {
		expect(EXAMPLES).toHaveLength(22);
		expect(EXAMPLES.map((example) => [example.formula, example.hint])).toEqual(
			EXPECTED.map(([formula, hint]) => [formula, hint]),
		);
	});

	it("starts with d20 and ends with 8d8+16", () => {
		expect(EXAMPLES[0]!.formula).toBe("d20");
		expect(EXAMPLES.at(-1)!.formula).toBe("8d8+16");
	});

	it("writes every hint in sentence case with no trailing full stop", () => {
		for (const { hint } of EXAMPLES) {
			expect(hint).toMatch(/^[A-Z]/);
			expect(hint.endsWith(".")).toBe(false);
		}
	});

	it.each(EXPECTED)("%s evaluates to a total in range (%s)", (formula, _hint, min, max) => {
		for (let roll = 0; roll < 200; roll += 1) {
			const result = evaluate(formula);
			if (result.status !== "ok") throw new Error(`${formula} gave ${result.status}`);
			expect(result.total).toBeGreaterThanOrEqual(min);
			expect(result.total).toBeLessThanOrEqual(max);
		}
	});

	it("gives 2d6\u00d710 as a multiple of ten", () => {
		for (let roll = 0; roll < 50; roll += 1) {
			const result = evaluate("2d6\u00d710");
			if (result.status !== "ok") throw new Error("2d6\u00d710 did not evaluate");
			expect(result.total % 10).toBe(0);
		}
	});

	it("puts 2d6*10 directly after 2d6\u00d710", () => {
		const formulas = EXAMPLES.map((example) => example.formula);
		expect(formulas.indexOf("2d6*10")).toBe(formulas.indexOf("2d6\u00d710") + 1);
	});

	it("gives 2d6*10 a multiple of ten from 20 to 120", () => {
		for (let roll = 0; roll < 50; roll += 1) {
			const result = evaluate("2d6*10");
			if (result.status !== "ok") throw new Error("2d6*10 did not evaluate");
			expect(result.total % 10).toBe(0);
			expect(result.total).toBeGreaterThanOrEqual(20);
			expect(result.total).toBeLessThanOrEqual(120);
		}
	});

	it("gives 1d20>=15 a succeeded or failed outcome against 15", () => {
		for (let roll = 0; roll < 50; roll += 1) {
			const result = evaluate("1d20>=15");
			if (result.status !== "ok") throw new Error("1d20>=15 did not evaluate");
			expect(result.outcome).not.toBeNull();
			expect(result.outcome!.target).toBe(15);
			expect(["succeeded", "failed"]).toContain(result.outcome!.word);
			expect(result.outcome!.succeeded).toBe(result.outcome!.rolled >= 15);
		}
	});

	it("has no duplicate formula and a hint for each", () => {
		const formulas = EXAMPLES.map((example) => example.formula);
		expect(new Set(formulas).size).toBe(formulas.length);
		for (const example of EXAMPLES) expect(example.hint.length).toBeGreaterThan(0);
	});

	it.each(EXAMPLES.map((example) => example.formula))("the evaluator accepts %s", (formula) => {
		const result = evaluate(formula);
		expect(result.status).toBe("ok");
	});

	it("uses only >= and <= as comparisons", () => {
		for (const { formula } of EXAMPLES) {
			const comparisons = formula.match(/[<>=!]+/g) ?? [];
			for (const op of comparisons) expect([">=", "<="]).toContain(op);
		}
	});

});

describe("matchExamples", () => {
	it("returns every example, in order, for an empty or blank query", () => {
		expect(matchExamples("")).toEqual([...EXAMPLES]);
		expect(matchExamples("   ")).toEqual([...EXAMPLES]);
	});

	it("keeps the examples that contain the typed text, ignoring case", () => {
		const found = matchExamples("2D20").map((example) => example.formula);
		expect(found).toEqual(["2d20kh", "2d20kl"]);
	});

	it("keeps the list order when it filters", () => {
		const found = matchExamples("d20").map((example) => example.formula);
		expect(found).toEqual(["d20", "1d20", "1d20+5", "1d20>=15", "2d20kh", "2d20kl"]);
	});

	it("matches kh to 2d20kh only", () => {
		expect(matchExamples("kh").map((example) => example.formula)).toEqual(["2d20kh"]);
	});

	it("keeps the same rows for the formula queries kh, d20 and 2d6", () => {
		// No hint contains these texts, so the hint search adds no row.
		expect(matchExamples("kh").map((e) => e.formula)).toEqual(["2d20kh"]);
		expect(matchExamples("d20").map((e) => e.formula)).toEqual([
			"d20", "1d20", "1d20+5", "1d20>=15", "2d20kh", "2d20kl",
		]);
		expect(matchExamples("2d6").map((e) => e.formula)).toEqual(["2d6", "2d6\u00d710", "2d6*10"]);
	});

	it("searches the hint text: advantage gives 2d20kh then 2d20kl", () => {
		// The hint of 2d20kl, "Disadvantage: ...", contains "advantage".
		expect(matchExamples("advantage").map((e) => e.formula)).toEqual(["2d20kh", "2d20kl"]);
	});

	it("matches disadvantage to 2d20kl only", () => {
		expect(matchExamples("disadvantage").map((e) => e.formula)).toEqual(["2d20kl"]);
	});

	it("matches coin to 1d2 and hit points to 8d8+16", () => {
		expect(matchExamples("coin").map((e) => e.formula)).toEqual(["1d2"]);
		expect(matchExamples("hit points").map((e) => e.formula)).toEqual(["8d8+16"]);
	});

	it("matches a hint ignoring case", () => {
		expect(matchExamples("ADVANTAGE")).toEqual(matchExamples("advantage"));
		expect(matchExamples("Hit Points").map((e) => e.formula)).toEqual(["8d8+16"]);
	});

	it("shows formula and hint matches together in list order, without ranking", () => {
		expect(matchExamples("lowest").map((e) => e.formula)).toEqual(["2d20kl", "4d6dl"]);
	});

	it("returns nothing when no example fits", () => {
		expect(matchExamples("zzz")).toEqual([]);
	});
});

describe("ExampleSuggest", () => {
	function make(): { input: HTMLInputElement; suggest: ExampleSuggest } {
		const input = document.createElement("input");
		document.body.appendChild(input);
		return { input, suggest: new ExampleSuggest({} as never, input) };
	}

	it("offers every example for an empty input", async () => {
		const { suggest } = make();
		const found = await (suggest as unknown as { getSuggestions(q: string): unknown }).getSuggestions("");
		expect(found).toEqual([...EXAMPLES]);
	});

	it("selecting an example puts its formula in the input and tells the input", () => {
		const { input, suggest } = make();
		let inputs = 0;
		input.addEventListener("input", () => (inputs += 1));
		suggest.selectSuggestion(EXAMPLES[2]!);
		expect(input.value).toBe(EXAMPLES[2]!.formula);
		expect(inputs).toBe(1);
	});

	it("renders the formula and its hint", () => {
		const { suggest } = make();
		const el = document.createElement("div");
		suggest.renderSuggestion(EXAMPLES[0]!, el);
		expect(el.textContent).toContain(EXAMPLES[0]!.formula);
		expect(el.textContent).toContain(EXAMPLES[0]!.hint);
	});
});
