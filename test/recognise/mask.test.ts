// PE-05 and REC-11 text exclusions, interval helpers, and their effect on recognise().
import { describe, expect, it } from "vitest";
import { recognise } from "../../src/recognise";
import { applyBlocked, BOUNDARY, frontmatterEnd, mergeIntervals, textBlockedIntervals } from "../../src/recognise/mask";

function blockedText(text: string): string[] {
	return textBlockedIntervals(text).map((i) => text.slice(i.start, i.end));
}

describe("textBlockedIntervals", () => {
	it("blocks a block id at the end of a line", () => {
		expect(blockedText("The room is empty. ^6d7")).toEqual(["^6d7"]);
		expect(blockedText("A paragraph ^abc-12")).toEqual(["^abc-12"]);
	});

	it("blocks a ^NdN shape anywhere", () => {
		expect(blockedText("see #^5d1 and more")).toEqual(["^5d1"]);
	});

	it("blocks bare URLs, math and comments", () => {
		expect(blockedText("go to https://example.com/1d10 now")).toEqual(["https://example.com/1d10"]);
		expect(blockedText("then $x^2 + 1d6$ ok")).toEqual(["$x^2 + 1d6$"]);
		expect(blockedText("a %% 2d6 note %% b")).toEqual(["%% 2d6 note %%"]);
	});

	it("does not read money as math", () => {
		expect(blockedText("costs $5 and $10 each")).toEqual([]);
	});
});

describe("frontmatterEnd", () => {
	it("returns the first line after the block", () => {
		expect(frontmatterEnd(["---", "id: 0d7", "bonus_weapon: \"+1\"", "---", "body"])).toBe(4);
	});

	it("returns 0 without frontmatter or with an unclosed block", () => {
		expect(frontmatterEnd(["body", "---"])).toBe(0);
		expect(frontmatterEnd(["---", "id: 1"])).toBe(0);
		expect(frontmatterEnd([])).toBe(0);
	});
});

describe("interval helpers", () => {
	it("merges touching and overlapping intervals", () => {
		expect(
			mergeIntervals([
				{ start: 5, end: 8 },
				{ start: 0, end: 2 },
				{ start: 2, end: 3 },
				{ start: 7, end: 9 },
			]),
		).toEqual([
			{ start: 0, end: 3 },
			{ start: 5, end: 9 },
		]);
	});

	it("replaces blocked characters with the sentinel", () => {
		expect(applyBlocked("abcdef", [{ start: 1, end: 3 }])).toBe(`a${BOUNDARY}${BOUNDARY}def`);
	});
});

describe("recognise applies the exclusions", () => {
	it("never reads a block id or ^ shape as a formula (PE-05)", () => {
		expect(recognise("The room is empty. ^6d7")).toEqual([]);
		expect(recognise("| Goblins | #^5d1 |")).toEqual([]);
	});

	it("never reads a URL as a formula", () => {
		expect(recognise("see https://example.com/1d10")).toEqual([]);
	});

	it("still reads a formula next to a block id", () => {
		const text = "Deals 2d6 damage. ^abc";
		expect(recognise(text).map((s) => text.slice(s.start, s.end))).toEqual(["2d6"]);
	});
});
