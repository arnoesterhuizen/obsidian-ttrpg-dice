// Markdown-source adapter (REC-11, PE-05, PE-07, TBL-01, Q30, Q33, Q21).
import { describe, expect, it } from "vitest";
import { BOUNDARY } from "../../src/recognise/mask";
import { isTableRow, readSourceLine, toSourceRange } from "../../src/recognise/source-line";

describe("readSourceLine, non-table lines", () => {
	it("reads wikilink display text, blocked for clicking, target dropped", () => {
		const [cell] = readSourceLine("> : [[ability/Dexterity|Dexterity]] +5, [[ability/Wisdom|Wisdom]] +6");
		expect(cell?.text).toBe("> : Dexterity +5, Wisdom +6");
		const blocked = (cell?.blocked ?? []).map((b) => cell?.text.slice(b.start, b.end));
		expect(blocked).toEqual(["Dexterity", "Wisdom"]);
	});

	it("never reads a wikilink target such as #^5d1", () => {
		const [cell] = readSourceLine("see [[book/Appendix#^5d1\\|Goblins]] here");
		expect(cell?.text).toBe("see Goblins here");
	});

	it("reads a link with no alias as its target without the heading", () => {
		const [cell] = readSourceLine("[[item/Longsword]] and [[book/Ch 1#Heading]]");
		expect(cell?.text).toBe("item/Longsword and book/Ch 1");
	});

	it("reads markdown link text and drops the url", () => {
		const [cell] = readSourceLine("a [+1 sword](https://example.com/1d6) here");
		expect(cell?.text).toBe("a +1 sword here");
		expect(cell?.blocked).toHaveLength(1);
	});

	it("replaces a code span with one blocked boundary sentinel", () => {
		const [cell] = readSourceLine("+6 to hit, `dice:3d10` piercing");
		expect(cell?.text).toBe(`+6 to hit, ${BOUNDARY} piercing`);
		expect(cell?.blocked).toEqual([{ start: 11, end: 12 }]);
	});

	it("handles a double-backtick code span and an unmatched backtick", () => {
		expect(readSourceLine("a ``x ` 1d6`` b")[0]?.text).toBe(`a ${BOUNDARY} b`);
		expect(readSourceLine("a ` 1d6 b")[0]?.text).toBe("a ` 1d6 b");
	});

	it("replaces raw html tags and leaves comparison operators alone", () => {
		expect(readSourceLine("x <b>2d6</b> y")[0]?.text).toBe(`x ${BOUNDARY}2d6${BOUNDARY} y`);
		expect(readSourceLine("1d20<=5")[0]?.text).toBe("1d20<=5");
	});

	it("passes blockquote, list and emphasis characters through (PE-07)", () => {
		expect(readSourceLine("> - **DC 15** Wisdom")[0]?.text).toBe("> - **DC 15** Wisdom");
	});

	it("does not throw on unmatched or truncated markup (PE-04)", () => {
		for (const line of ["[[b", "Area of Effect|Cone]] of", "[x](", "![[", "`", "<", "\\|", ""]) {
			expect(() => readSourceLine(line), line).not.toThrow();
		}
	});

	it("is not a table row", () => {
		expect(isTableRow("> : 20 (+10)")).toBe(false);
		expect(readSourceLine("> : 20 (+10)")[0]?.rowLabel).toBeNull();
	});
});

describe("readSourceLine, table rows", () => {
	it("splits a row into cells on unescaped pipes", () => {
		const cells = readSourceLine("| Eladrin | 4'6\" | 90 lb. | +2d12 | \u00D7(1d4) lb. |");
		expect(cells.map((c) => c.text.trim())).toEqual(["Eladrin", "4'6\"", "90 lb.", "+2d12", "\u00D7(1d4) lb."]);
	});

	it("keeps an escaped pipe inside a wikilink and reads the display text", () => {
		const cells = readSourceLine("| [[creature/Bandit\\|Bandit]] \u00D74 | 1/8 |");
		expect(cells.map((c) => c.text.trim())).toEqual(["Bandit \u00D74", "1/8"]);
	});

	it("handles a blockquote prefix and gives the first cell as the row label", () => {
		const cells = readSourceLine("> | Save | +2 | +0 |");
		expect(cells.map((c) => c.text.trim())).toEqual(["Save", "+2", "+0"]);
		expect(cells.every((c) => c.rowLabel === "Save")).toBe(true);
	});

	it("drops a trailing block id", () => {
		const cells = readSourceLine("| a | 1d6 | ^row1");
		expect(cells.map((c) => c.text.trim())).toEqual(["a", "1d6"]);
	});

	it("maps reader offsets back to source columns", () => {
		const line = "| [[x\\|Dexterity]] +5 | 2d6 |";
		const [first, second] = readSourceLine(line);
		expect(first).toBeDefined();
		const at = first?.text.indexOf("+5") ?? -1;
		const range = first ? toSourceRange(first, at, at + 2) : { start: 0, end: 0 };
		expect(line.slice(range.start, range.end)).toBe("+5");
		const die = second?.text.indexOf("2d6") ?? -1;
		const dieRange = second ? toSourceRange(second, die, die + 3) : { start: 0, end: 0 };
		expect(line.slice(dieRange.start, dieRange.end)).toBe("2d6");
	});

	it("maps a displayed link alias to the alias in the source", () => {
		const line = "[[a|Perception]] +11";
		const [cell] = readSourceLine(line);
		const range = cell ? toSourceRange(cell, 0, 10) : { start: 0, end: 0 };
		expect(line.slice(range.start, range.end)).toBe("Perception");
	});
});
