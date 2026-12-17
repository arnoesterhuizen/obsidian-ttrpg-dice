// The progressive example list (TRY-01, backlog B3, decision O3).
import { describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import { EXAMPLES, matchExamples } from "../../src/ui/examples";
import { ExampleSuggest } from "../../src/ui/example-suggest";

describe("EXAMPLES", () => {
	it("starts with d20 then 2d20 and ends with the comparison", () => {
		const formulas = EXAMPLES.map((example) => example.formula);
		expect(formulas.slice(0, 2)).toEqual(["d20", "2d20"]);
		expect(formulas.at(-1)).toBe("1d20>=15");
		for (const named of ["2d6+3", "4d6dl", "2d20kh"]) expect(formulas).toContain(named);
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
		expect(found).toContain("2d20");
		expect(found).toContain("2d20kh");
		expect(found).not.toContain("d20");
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
