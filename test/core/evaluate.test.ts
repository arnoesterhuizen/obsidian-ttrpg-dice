// Evaluator tests (REC-08, REC-01, TRY-01, RES-03, RES-04, REC-07).
// Ported from the S3 spike and changed for revision 12 and 13 decisions:
// the period is a decimal point only, and results round half up (Q40).
import { describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import { renderExpanded, renderParts } from "../../src/core/trace";
import type { EvalFail, EvalOk, EvalResult } from "../../src/core/types";
import { faces, seeded } from "../helpers/rng";

function ok(result: EvalResult): EvalOk {
	if (result.status !== "ok") {
		throw new Error(`Expected ok, got ${result.status}: ${result.error.code} ${result.error.message}`);
	}
	return result;
}

function failure(result: EvalResult): EvalFail {
	if (result.status === "ok") throw new Error("Expected a failure");
	return result;
}

function lines(result: EvalOk): string[] {
	return result.lines.map((line) => renderParts(line.parts));
}

describe("results for the decided formulas", () => {
	it("1d20+5", () => {
		const r = ok(evaluate("1d20+5", { rng: faces(20, 14) }));
		expect(r.total).toBe(19);
		expect(lines(r)).toEqual(["1d20+5", "14+5", "19"]);
		expect(r.outcome).toBeNull();
	});

	it("15d12 + 75 gives the four tray lines and keeps all 15 dice", () => {
		const rolled = [7, 3, 12, 5, 9, 6, 6, 6, 6, 6, 6, 6, 6, 6, 8];
		const r = ok(evaluate("15d12 + 75", { rng: faces(12, ...rolled) }));
		expect(lines(r)).toEqual(["15d12 + 75", "[7,3,12,5,9,...]+75", "98+75", "173"]);
		expect(r.total).toBe(173);
		const dicePart = r.lines[1]?.parts[0];
		expect(dicePart?.type).toBe("dice");
		if (dicePart?.type === "dice") {
			expect(dicePart.dice).toHaveLength(15);
			expect(dicePart.shown).toHaveLength(5);
			expect(dicePart.overflow).toBe(true);
		}
		expect(renderExpanded(r.lines[1]?.parts ?? [])).toBe("[7,3,12,5,9,6,6,6,6,6,6,6,6,6,8]+75");
	});

	it("2d20kh+5 flags the dropped die", () => {
		const r = ok(evaluate("2d20kh+5", { rng: faces(20, 7, 14) }));
		expect(lines(r)).toEqual(["2d20kh+5", "[~~7~~,14]+5", "14+5", "19"]);
		expect(r.groups[0]?.dice).toEqual([
			{ value: 7, dropped: true },
			{ value: 14, dropped: false },
		]);
	});

	it("4d6dl drops the lowest die", () => {
		const r = ok(evaluate("4d6dl", { rng: faces(6, 3, 5, 2, 6) }));
		expect(r.total).toBe(14);
		expect(lines(r)).toEqual(["4d6dl", "[3,5,~~2~~,6]", "14"]);
	});

	it("(1d6 + 1) × 10 translates the multiplication sign at roll time", () => {
		const r = ok(evaluate("(1d6 + 1) \u00D7 10", { rng: faces(6, 3) }));
		expect(r.normalised).toBe("(1d6 + 1) * 10");
		expect(r.total).toBe(40);
		expect(lines(r)).toEqual(["(1d6 + 1) \u00D7 10", "(3+1)*10", "4*10", "40"]);
	});

	it("8d8 * 1,000", () => {
		const r = ok(evaluate("8d8 * 1,000", { rng: faces(8, 4, 4, 4, 4, 4, 4, 4, 4) }));
		expect(r.total).toBe(32000);
		expect(lines(r)).toEqual(["8d8 * 1,000", "[4,4,4,4,4,...]*1000", "32*1000", "32000"]);
	});

	it("keep and drop variants", () => {
		const roll = (formula: string) => ok(evaluate(formula, { rng: faces(6, 4, 1, 6, 3) }));
		expect(roll("4d6kh").total).toBe(6);
		expect(roll("4d6kh2").total).toBe(10);
		expect(roll("4d6kl").total).toBe(1);
		expect(roll("4d6kl2").total).toBe(4);
		expect(roll("4d6dh").total).toBe(8);
		expect(roll("4d6dh2").total).toBe(4);
		expect(roll("4d6dl").total).toBe(13);
		expect(roll("4d6dl2").total).toBe(10);
		expect(roll("4d6kh9").total).toBe(14);
	});

	it("operator precedence and associativity", () => {
		expect(ok(evaluate("2+3*4")).total).toBe(14);
		expect(ok(evaluate("10-2-3")).total).toBe(5);
		expect(ok(evaluate("8/2/2")).total).toBe(2);
		expect(ok(evaluate("(2+3)*4")).total).toBe(20);
		expect(ok(evaluate("-1d4", { rng: faces(4, 3) })).total).toBe(-3);
	});
});

describe("thousands separators (REC-08)", () => {
	const eight = () => faces(8, 4, 4, 4, 4, 4, 4, 4, 4);
	it.each([
		["comma", "8d8 * 1,000"],
		["none", "8d8 * 1000"],
		["thin space U+2009", "8d8 \u00D7 1\u2009000"],
		["narrow no-break space U+202F", "8d8 * 1\u202F000"],
		["no-break space U+00A0", "8d8 * 1\u00A0000"],
		["apostrophe", "8d8 * 1'000"],
		["right single quotation mark", "8d8 * 1\u2019000"],
		["plain space after an operator (Q28)", "8d8 * 1 000"],
	])("%s", (_name, formula) => {
		expect(ok(evaluate(formula, { rng: eight() })).total).toBe(32000);
	});

	it("reads a two-group number", () => {
		expect(ok(evaluate("1d1 * 1,000,000")).total).toBe(1_000_000);
	});

	it("never reads a plain space after a dice term as a separator (Q28)", () => {
		const r = failure(evaluate("1d6 100"));
		expect(r.status).toBe("error");
		expect(r.error.code).toBe("unexpected-token");
	});

	it("reads a plain space only after an operator", () => {
		expect(failure(evaluate("10 000 + 1d6")).status).toBe("error");
		expect(ok(evaluate("1d1 + 10 000")).total).toBe(10_001);
	});

	it("does not read a plain space at the start or after a parenthesis as ten thousand (decision 3)", () => {
		expect(failure(evaluate("10 000 + 1d6")).status).toBe("error");
		expect(failure(evaluate("(10 000 + 1d6)")).status).toBe("error");
		expect(failure(evaluate("(10 000+1d1)")).status).toBe("error");
	});

	it("reads a thin space at the start of a formula as a separator", () => {
		expect(ok(evaluate("10\u2009000 + 1d1")).total).toBe(10_001);
	});

	it("applies Q28 literally: after any operator yes", () => {
		expect(ok(evaluate("1d1+5 100")).total).toBe(5101);
	});

	it("does not accept a separator that is not followed by exactly three digits", () => {
		expect(failure(evaluate("8d8 * 1,00")).status).toBe("error");
		expect(failure(evaluate("8d8 * 1,0000")).status).toBe("error");
		expect(failure(evaluate("1d6,2d6")).status).toBe("error");
	});

	it("does not read a separator inside a face count", () => {
		expect(failure(evaluate("1,000d6")).status).toBe("error");
	});

	it("does not read 4'6 as a number", () => {
		expect(failure(evaluate("4'6")).status).toBe("error");
	});
});

describe("decimals: the period is a decimal point only (REC-08, decision 2)", () => {
	it("1.000 is one, not one thousand", () => {
		expect(ok(evaluate("1.000")).total).toBe(1);
		expect(ok(evaluate("8d8 * 1.000", { rng: faces(8, 4, 4, 4, 4, 4, 4, 4, 4) })).total).toBe(32);
	});

	it("1d6 * 0.5 evaluates", () => {
		const r = ok(evaluate("1d6 * 0.5", { rng: faces(6, 5) }));
		expect(lines(r)).toEqual(["1d6 * 0.5", "5*0.5", "3"]);
		expect(r.total).toBe(3);
	});

	it("2.5 + 1d4", () => {
		expect(ok(evaluate("2.5 + 1d4", { rng: faces(4, 2) })).total).toBe(5);
	});

	it("a grouped number may carry a decimal part", () => {
		expect(ok(evaluate("1,000.5")).total).toBe(1001);
	});

	it("a period that is not between two digits stays an error", () => {
		for (const formula of ["1d6.5", "2d6.", ".5", "5.", "1d6 * .5"]) {
			expect(evaluate(formula).status, formula).toBe("error");
		}
	});
});

describe("a division rounds down, other fractions round half up (REC-08, RES-03, RES-04, Q40, Q44)", () => {
	it("rounds a division down: 7 / 2 = 3.5 gives 3", () => {
		const r = ok(evaluate("(1d8+3)/2", { rng: faces(8, 4) }));
		expect(r.total).toBe(3);
		expect(lines(r)).toEqual(["(1d8+3)/2", "(4+3)/2", "7/2", "3"]);
	});

	it("(8d8 + 16) \u00F7 2 with dice summing to 41 shows 57/2 and 28 (RES-04, Q44)", () => {
		const r = ok(evaluate("(8d8 + 16) \u00F7 2", { rng: faces(8, 4, 1, 8, 3, 7, 5, 6, 7) }));
		expect(r.total).toBe(28);
		expect(lines(r)).toEqual([
			"(8d8 + 16) \u00F7 2",
			"([4,1,8,3,7,...]+16)/2",
			"(41+16)/2",
			"57/2",
			"28",
		]);
	});

	it("rounds the 24.5 example down: dice summing to 33 give 24", () => {
		const r = ok(evaluate("(8d8 + 16) \u00F7 2", { rng: faces(8, 4, 4, 4, 4, 4, 4, 4, 5) }));
		expect(r.total).toBe(24);
		expect(lines(r)[lines(r).length - 1]).toBe("24");
	});

	it.each([
		["7/2", 3],
		["5/2", 2],
		["(0-7)/2", -4],
		["0-5/2", -2],
		["0-7/2", -3],
		["1/4", 0],
		["3/4", 0],
		["10/2", 5],
		["8/2/2", 2],
		["9/2/2", 2],
		["(9/2)*2", 8],
	])("%s gives %d", (formula, expected) => {
		expect(ok(evaluate(formula)).total).toBe(expected);
	});

	it("rounds a negative quotient toward minus infinity: -7 / 2 gives -4", () => {
		const r = ok(evaluate("(1d1-8)/2", { rng: faces(1, 1) }));
		expect(r.total).toBe(-4);
	});

	it("keeps half up for a fraction that is not a division: 5 * 0.5 gives 3", () => {
		expect(ok(evaluate("5*0.5")).total).toBe(3);
		expect(ok(evaluate("2.5+0")).total).toBe(3);
	});

	it("rounds a division down inside a group before the next operation", () => {
		const r = ok(evaluate("(1d8+3)/2+(1d8+3)/2", { rng: faces(8, 4, 4) }));
		expect(r.total).toBe(6);
	});

	it("compares the rounded-down left side: (1d8+3)/2>=4 rolled 4 fails", () => {
		const r = ok(evaluate("(1d8+3)/2>=4", { rng: faces(8, 4) }));
		expect(r.outcome).toEqual({ op: ">=", rolled: 3, target: 4, succeeded: false, word: "failed" });
		expect(r.total).toBe(3);
		expect(lines(r)).toEqual(["(1d8+3)/2>=4", "(4+3)/2>=4", "7/2>=4", "3>=4"]);
	});

	it("rounds the target side down too", () => {
		const r = ok(evaluate("1d6>=7/2", { rng: faces(6, 3) }));
		expect(r.outcome).toEqual({ op: ">=", rolled: 3, target: 3, succeeded: true, word: "succeeded" });
		expect(lines(r)).toEqual(["1d6>=7/2", "3>=7/2", "3>=3"]);
	});

	it("a left side of 0.5 from a division rounds down to 0 before comparing", () => {
		const r = ok(evaluate("1d1/2>=1", { rng: faces(1, 1) }));
		expect(r.outcome?.rolled).toBe(0);
		expect(r.outcome?.succeeded).toBe(false);
	});

	it("keeps the division line unrounded and rounds the result", () => {
		const r = ok(evaluate("1d1/2", { rng: faces(1, 1) }));
		expect(lines(r)).toEqual(["1d1/2", "1/2", "0"]);
		expect(r.total).toBe(0);
	});
});

describe("reduction lines in the trace (RES-04)", () => {
	it("shows each reduced group until one operation remains: (1d6 + 1) * 10", () => {
		const r = ok(evaluate("(1d6 + 1) * 10", { rng: faces(6, 3) }));
		expect(lines(r)).toEqual(["(1d6 + 1) * 10", "(3+1)*10", "4*10", "40"]);
	});

	it("reduces one nesting level per line: ((1d6+1)*2)+3", () => {
		const r = ok(evaluate("((1d6+1)*2)+3", { rng: faces(6, 3) }));
		expect(lines(r)).toEqual(["((1d6+1)*2)+3", "((3+1)*2)+3", "(4*2)+3", "8+3", "11"]);
	});

	it("reduces sibling groups in the same line: (1d4+1)*(1d4+2)", () => {
		const r = ok(evaluate("(1d4+1)*(1d4+2)", { rng: faces(4, 2, 3) }));
		expect(lines(r)).toEqual(["(1d4+1)*(1d4+2)", "(2+1)*(3+2)", "3*5", "15"]);
	});

	it("adds no reduction line without a group", () => {
		const r = ok(evaluate("1d20+5", { rng: faces(20, 14) }));
		expect(lines(r)).toEqual(["1d20+5", "14+5", "19"]);
	});

	it("keeps a negative reduced value readable", () => {
		const r = ok(evaluate("5-(1d1-8)", { rng: faces(1, 1) }));
		expect(lines(r)).toEqual(["5-(1d1-8)", "5-(1-8)", "5-(-7)", "12"]);
	});

	it("ends with the result and keeps its kind when the last reduction equals it", () => {
		const r = ok(evaluate("(1d6+1)", { rng: faces(6, 3) }));
		expect(lines(r)).toEqual(["(1d6+1)", "(3+1)", "4"]);
		expect(r.lines[r.lines.length - 1]?.kind).toBe("result");
	});

	it("caps a deeply nested formula at 4 reduction lines and still ends with the result", () => {
		const r = ok(evaluate("((((((1d1+1)+1)+1)+1)+1)+1)", { rng: faces(1, 1) }));
		expect(lines(r)).toEqual([
			"((((((1d1+1)+1)+1)+1)+1)+1)",
			"((((((1+1)+1)+1)+1)+1)+1)",
			"(((((2+1)+1)+1)+1)+1)",
			"((((3+1)+1)+1)+1)",
			"(((4+1)+1)+1)",
			"7",
		]);
		expect(r.total).toBe(7);
	});

	it("keeps the line count small for a long formula", () => {
		const long = Array.from({ length: 30 }, () => "(1d1+1)").join("+");
		const r = ok(evaluate(long, { rng: faces(1, ...Array<number>(30).fill(1)) }));
		expect(r.lines.length).toBeLessThanOrEqual(7);
		expect(r.total).toBe(60);
	});
});

describe("sign look-alikes (REC-08)", () => {
	it.each([
		["U+2212 minus sign", "1d4\u22121"],
		["U+2013 en dash", "1d4\u20131"],
		["U+2012 figure dash", "1d4\u20121"],
		["U+2010 hyphen", "1d4\u20101"],
		["U+2011 non-breaking hyphen", "1d4\u20111"],
		["U+FE63 small hyphen-minus", "1d4\uFE631"],
		["U+FF0D fullwidth hyphen-minus", "1d4\uFF0D1"],
		["ASCII", "1d4-1"],
	])("%s", (_name, formula) => {
		const r = ok(evaluate(formula, { rng: faces(4, 3) }));
		expect(r.normalised).toBe("1d4-1");
		expect(r.total).toBe(2);
	});

	it("accepts plus look-alikes", () => {
		expect(ok(evaluate("1d4\uFF0B1", { rng: faces(4, 3) })).total).toBe(4);
		expect(ok(evaluate("1d4\uFE621", { rng: faces(4, 3) })).total).toBe(4);
	});

	it("leaves the em dash out of the set", () => {
		expect(failure(evaluate("1d4\u20141", { rng: faces(4, 3) })).status).toBe("error");
	});

	it("translates the division sign", () => {
		const r = ok(evaluate("(8d8 + 16) \u00F7 2", { rng: faces(8, 1, 1, 1, 1, 1, 1, 1, 1) }));
		expect(r.normalised).toBe("(8d8 + 16) / 2");
		expect(r.total).toBe(12);
	});

	it("does not treat the letter x as a multiplication sign", () => {
		expect(failure(evaluate("1d6x2", { rng: faces(6, 3) })).status).toBe("error");
	});
});

describe("comparison outcome (Q31, RES-03)", () => {
	it("1d6>=5 rolled 4 fails", () => {
		const r = ok(evaluate("1d6>=5", { rng: faces(6, 4) }));
		expect(lines(r)).toEqual(["1d6>=5", "4>=5"]);
		expect(r.total).toBe(4);
		expect(r.outcome).toEqual({ op: ">=", rolled: 4, target: 5, succeeded: false, word: "failed" });
	});

	it("1d6>=5 rolled 5 succeeds", () => {
		const r = ok(evaluate("1d6>=5", { rng: faces(6, 5) }));
		expect(r.outcome?.word).toBe("succeeded");
		expect(lines(r)).toEqual(["1d6>=5", "5>=5"]);
	});

	it("1d100<=10 rolled 4 succeeds and 14 fails", () => {
		const low = ok(evaluate("1d100<=10", { rng: faces(100, 4) }));
		expect(low.outcome).toEqual({ op: "<=", rolled: 4, target: 10, succeeded: true, word: "succeeded" });
		expect(lines(low)).toEqual(["1d100<=10", "4<=10"]);
		const high = ok(evaluate("1d100<=10", { rng: faces(100, 14) }));
		expect(high.outcome?.word).toBe("failed");
	});

	it("1d20>=15 (DC)", () => {
		expect(ok(evaluate("1d20>=15", { rng: faces(20, 12) })).outcome?.word).toBe("failed");
		expect(ok(evaluate("1d20>=15", { rng: faces(20, 17) })).outcome?.word).toBe("succeeded");
		expect(ok(evaluate("1d20>=15", { rng: faces(20, 15) })).outcome?.word).toBe("succeeded");
	});

	it("a modifier on the left shows its steps", () => {
		const r = ok(evaluate("1d20+5>=15", { rng: faces(20, 9) }));
		expect(lines(r)).toEqual(["1d20+5>=15", "9+5>=15", "14>=15"]);
		expect(r.outcome?.word).toBe("failed");
	});

	it("has no outcome without a comparison", () => {
		expect(ok(evaluate("1d6", { rng: faces(6, 2) })).outcome).toBeNull();
	});

	it("supports only >= and <=", () => {
		for (const formula of ["1d20>14", "1d20 < 5", "1d20 = 5", "1d20 >5"]) {
			const r = failure(evaluate(formula));
			expect(r.error.code, formula).toBe("unsupported-operator");
		}
	});
});

describe("SPIKE-EVAL: partial formulas and precedence", () => {
	const partial = ["1d20>=8+", "1d100<=10*", "1d20+8+"];

	it.each(partial)("%s is incomplete, not an error", (formula) => {
		const r = evaluate(formula);
		expect(r.status).toBe("incomplete");
		expect(failure(r).error.code).toBe("incomplete");
	});

	it("other unfinished input is incomplete too", () => {
		for (const formula of ["1d20>=", "(1d6+", "1d20+(", "2d", "", "   ", "1d20+8+ "]) {
			expect(evaluate(formula).status, formula).toBe("incomplete");
		}
	});

	it("1d20>=8+5 is 1d20>=(8+5): the comparison is last", () => {
		const fail = ok(evaluate("1d20>=8+5", { rng: faces(20, 12) }));
		expect(fail.outcome).toEqual({ op: ">=", rolled: 12, target: 13, succeeded: false, word: "failed" });
		expect(lines(fail)).toEqual(["1d20>=8+5", "12>=8+5", "12>=13"]);
		const pass = ok(evaluate("1d20>=8+5", { rng: faces(20, 13) }));
		expect(pass.outcome?.succeeded).toBe(true);
	});

	it("1d100<=10*2 is 1d100<=(10*2): a 20 percent chance", () => {
		const r = ok(evaluate("1d100<=10*2", { rng: faces(100, 20) }));
		expect(r.outcome).toEqual({ op: "<=", rolled: 20, target: 20, succeeded: true, word: "succeeded" });
		let successes = 0;
		for (let face = 1; face <= 100; face += 1) {
			if (ok(evaluate("1d100<=10*2", { rng: faces(100, face) })).outcome?.succeeded) successes += 1;
		}
		expect(successes).toBe(20);
	});

	it("1d20+8+3 is a plain sum", () => {
		const r = ok(evaluate("1d20+8+3", { rng: faces(20, 10) }));
		expect(r.total).toBe(21);
		expect(r.outcome).toBeNull();
	});

	it("DC with a typed bonus: 1d20>=8+5 succeeds on 13 or more (hand count 8 faces)", () => {
		let successes = 0;
		for (let face = 1; face <= 20; face += 1) {
			if (ok(evaluate("1d20>=8+5", { rng: faces(20, face) })).outcome?.succeeded) successes += 1;
		}
		expect(successes).toBe(8);
	});

	it("allows only one comparison, and only at the top level", () => {
		expect(failure(evaluate("1d20>=5>=3")).error.code).toBe("unexpected-token");
		expect(failure(evaluate("(1d20>=5)+1")).error.code).toBe("unexpected-token");
	});
});

describe("edge cases", () => {
	it("0d6 is zero with no dice", () => {
		const r = ok(evaluate("0d6"));
		expect(r.total).toBe(0);
		expect(r.groups[0]?.dice).toEqual([]);
		expect(lines(r)).toEqual(["0d6", "[]", "0"]);
	});

	it("0d6+3", () => {
		expect(ok(evaluate("0d6+3")).total).toBe(3);
	});

	it("1d0 is invalid", () => {
		expect(failure(evaluate("1d0")).error.code).toBe("invalid-dice");
		expect(failure(evaluate("0d0")).error.code).toBe("invalid-dice");
	});

	it("1000d1000 rolls and keeps all dice", () => {
		const r = ok(evaluate("1000d1000", { rng: seeded(42) }));
		const group = r.groups[0];
		expect(group?.dice).toHaveLength(1000);
		expect(r.total).toBe(group?.dice.reduce((s, d) => s + d.value, 0));
		expect(r.total).toBeGreaterThanOrEqual(1000);
		expect(r.total).toBeLessThanOrEqual(1_000_000);
		const dicePart = r.lines[1]?.parts[0];
		expect(dicePart?.type === "dice" && dicePart.shown.length).toBe(5);
		expect(lines(r)[1]).toMatch(/^\[\d+,\d+,\d+,\d+,\d+,\.\.\.\]$/);
	});

	it("shows all dice when there are 5 or fewer, and `...` from 6", () => {
		expect(lines(ok(evaluate("5d6", { rng: faces(6, 1, 2, 3, 4, 5) })))[1]).toBe("[1,2,3,4,5]");
		expect(lines(ok(evaluate("6d6", { rng: faces(6, 1, 2, 3, 4, 5, 6) })))[1]).toBe("[1,2,3,4,5,...]");
	});

	it("rejects an excessive dice count with an error object", () => {
		const r = failure(evaluate("100000d6"));
		expect(r.status).toBe("error");
		expect(r.error.code).toBe("too-many-dice");
	});

	it("a dropped die outside the first five is not shown but is retained", () => {
		const r = ok(evaluate("7d6dl", { rng: faces(6, 4, 4, 4, 4, 4, 4, 1) }));
		expect(lines(r)[1]).toBe("[4,4,4,4,4,...]");
		expect(renderExpanded(r.lines[1]?.parts ?? [])).toBe("[4,4,4,4,4,4,~~1~~]");
	});

	it("division by zero is an error object", () => {
		expect(failure(evaluate("1d6/0")).error.code).toBe("division-by-zero");
		expect(failure(evaluate("1d6/(1-1)")).error.code).toBe("division-by-zero");
	});

	it("whitespace and case", () => {
		expect(ok(evaluate("  1d20  +  5  ", { rng: faces(20, 14) })).total).toBe(19);
		expect(ok(evaluate("\t1d20\u00A0+\u20095", { rng: faces(20, 14) })).total).toBe(19);
		expect(ok(evaluate("1D20", { rng: faces(20, 14) })).total).toBe(14);
		expect(ok(evaluate("2D20KH+5", { rng: faces(20, 7, 14) })).total).toBe(19);
		expect(ok(evaluate("D6", { rng: faces(6, 4) })).total).toBe(4);
		expect(ok(evaluate("d6 + d6", { rng: faces(6, 4, 3) })).total).toBe(7);
	});

	it("does not allow whitespace inside a dice term", () => {
		expect(failure(evaluate("1 d20")).status).toBe("error");
		expect(failure(evaluate("1d 20")).status).toBe("error");
	});

	it("keeps the formula line as typed (trimmed)", () => {
		expect(ok(evaluate("  1D20 + 5 ", { rng: faces(20, 1) })).lines[0]).toEqual({
			kind: "formula",
			parts: [{ type: "text", text: "1D20 + 5" }],
		});
	});

	it("accepts a formula with no dice (the recogniser, not the evaluator, requires one)", () => {
		const r = ok(evaluate("5+3"));
		expect(lines(r)).toEqual(["5+3", "8"]);
	});
});

describe("invalid input never throws (REC-07)", () => {
	const invalid = [
		"abc",
		"1d20 $",
		"1d20 >5",
		"1d20 < 5",
		"1d20 = 5",
		")",
		"1d20)",
		"()",
		"1d20 1d20",
		"5 ft. \u00D7 7 ft.",
		"2 \u00D7 your proficiency",
		"d",
		"dd6",
		"1d6.5",
		"99999999999999999999",
		"1d99999999999999999999",
		"*5",
	];
	it.each(invalid)("%j", (formula) => {
		const r = evaluate(formula);
		expect(r.status === "error" || r.status === "incomplete").toBe(true);
		expect("error" in r && typeof r.error.message === "string").toBe(true);
	});

	it("one bad formula does not affect the next", () => {
		expect(evaluate("garbage").status).toBe("error");
		expect(ok(evaluate("1d6", { rng: faces(6, 3) })).total).toBe(3);
	});
});

describe("seeded randomness", () => {
	it("is deterministic per seed", () => {
		const a = ok(evaluate("15d12 + 75", { rng: seeded(7) }));
		const b = ok(evaluate("15d12 + 75", { rng: seeded(7) }));
		const c = ok(evaluate("15d12 + 75", { rng: seeded(8) }));
		expect(a.total).toBe(b.total);
		expect(a.groups[0]?.dice).toEqual(b.groups[0]?.dice);
		expect(a.groups[0]?.dice).not.toEqual(c.groups[0]?.dice);
	});

	it("keeps every die within range", () => {
		const r = ok(evaluate("1000d6", { rng: seeded(1) }));
		for (const die of r.groups[0]?.dice ?? []) {
			expect(die.value).toBeGreaterThanOrEqual(1);
			expect(die.value).toBeLessThanOrEqual(6);
		}
	});
});
