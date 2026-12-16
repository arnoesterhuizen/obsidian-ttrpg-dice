// normaliseFormula (REC-08): signs and operators are translated at roll time.
import { describe, expect, it } from "vitest";
import { normaliseFormula } from "../../src/core/normalise";
import { roundHalfUp } from "../../src/core/round";

describe("normaliseFormula", () => {
	it("translates the multiplication and division signs", () => {
		expect(normaliseFormula("2d6 \u00D7 10")).toBe("2d6 * 10");
		expect(normaliseFormula("(8d8 + 16) \u00F7 2")).toBe("(8d8 + 16) / 2");
	});

	it("translates every minus look-alike and plus look-alike", () => {
		for (const sign of ["\u2212", "\u2013", "\u2012", "\u2010", "\u2011", "\uFE63", "\uFF0D"]) {
			expect(normaliseFormula(`1d4${sign}1`)).toBe("1d4-1");
		}
		for (const sign of ["\uFF0B", "\uFE62"]) {
			expect(normaliseFormula(`1d4${sign}1`)).toBe("1d4+1");
		}
	});

	it("leaves the em dash, the horizontal bar and the letter x alone", () => {
		expect(normaliseFormula("1d4\u20141")).toBe("1d4\u20141");
		expect(normaliseFormula("1d4\u20151")).toBe("1d4\u20151");
		expect(normaliseFormula("1d6x2")).toBe("1d6x2");
	});
});

describe("roundHalfUp (Q40)", () => {
	it.each([
		[3.5, 4],
		[2.5, 3],
		[-2.5, -2],
		[-3.5, -3],
		[3.4, 3],
		[-3.4, -3],
		[0.5, 1],
		[-0.5, 0],
		[0, 0],
	])("%d gives %d", (input, expected) => {
		expect(roundHalfUp(input) + 0).toBe(expected + 0);
	});
});
