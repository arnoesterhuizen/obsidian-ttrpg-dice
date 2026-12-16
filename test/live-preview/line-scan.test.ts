// Live Preview line scanning and tree exclusions (ENV-01, REC-11, PE-05, TBL-01,
// PE-01 by construction: marks only, positions only).
import { describe, expect, it } from "vitest";
import { EditorState } from "@codemirror/state";
import { markAt, scanLine } from "../../src/live-preview/line-scan";
import { frontmatterLastLine, markAtPosition, marksForLine, marksForRanges } from "../../src/live-preview/state-scan";
import { excludedIntervals, isExcludedNodeName } from "../../src/live-preview/tree-exclusions";

function texts(line: string, from = 0, excluded: Array<{ start: number; end: number }> = []): string[] {
	return scanLine(line, from, excluded).map((m) => line.slice(m.from - from, m.to - from));
}

describe("scanLine", () => {
	it("returns document positions and never reads a line with no digit", () => {
		const marks = scanLine("Deals 2d6 damage", 100);
		expect(marks).toHaveLength(1);
		expect(marks[0]).toMatchObject({ from: 106, to: 109 });
		expect(scanLine("No numbers here", 0)).toEqual([]);
	});

	it("reads link text as a cue but never marks it (REC-11)", () => {
		expect(texts("> : [[ability/Dexterity|Dexterity]] +5, [[ability/Wisdom|Wisdom]] +6")).toEqual(["+5", "+6"]);
	});

	it("ignores a wikilink target with a block id (PE-05)", () => {
		expect(texts("See [[Goblins#^5d1|the goblins]] for 2d6")).toEqual(["2d6"]);
	});

	it("excludes inline code", () => {
		expect(texts("`1d6` and 2d8")).toEqual(["2d8"]);
	});

	it("ignores emphasis markers and quote prefixes (PE-07)", () => {
		expect(texts("> ***Club*** Melee Weapon Attack: +4 to hit, reach 5 ft. Hit: 4 (1d4 + 2)").some((t) => t.includes("1d4 + 2"))).toBe(true);
	});

	it("splits a table row into cells and rolls several formulas per cell (Q30, Q33)", () => {
		expect(texts("| 1d6 or 2d8 | 3d4 |")).toEqual(["1d6", "2d8", "3d4"]);
		expect(texts("| 1d6 + | 3 |")).toEqual(["1d6"]);
	});

	it("uses the row label for Save and Mod rows (Q21)", () => {
		expect(texts("> | Save | +6 | +3 |")).toEqual(["+6", "+3"]);
		expect(texts("> | Other | +6 | +3 |")).toEqual([]);
	});

	it("drops a block id and a caret dice shape (PE-05)", () => {
		expect(texts("Some text ^6d7")).toEqual([]);
	});

	it("blocks characters inside syntax-tree exclusions", () => {
		const line = "Roll 2d6 now 3d8";
		expect(texts(line, 10, [{ start: 15, end: 18 }])).toEqual(["3d8"]);
	});

	it("never throws on odd input (PE-04)", () => {
		expect(() => scanLine("[[ unclosed 2d6 `tick", 0)).not.toThrow();
		expect(texts("\u0000 2d6 \uD800")).toEqual(["2d6"]);
	});
});

describe("state scan (frontmatter and lines of an editor state)", () => {
	const doc = ["---", 'id: "0d7"', 'bonus_weapon: "+1"', "---", "Deals 2d6 damage", "```", "3d8", "```"].join("\n");

	it("finds the last frontmatter line by text, without the syntax tree (PE-05)", () => {
		const state = EditorState.create({ doc });
		expect(frontmatterLastLine(state.doc)).toBe(4);
		expect(frontmatterLastLine(EditorState.create({ doc: "no frontmatter 1d6" }).doc)).toBe(0);
	});

	it("gives no marks inside the frontmatter and marks after it", () => {
		const state = EditorState.create({ doc });
		const last = frontmatterLastLine(state.doc);
		expect(marksForLine(state, 2, last)).toEqual([]);
		expect(marksForLine(state, 3, last)).toEqual([]);
		const marks = marksForLine(state, 5, last);
		expect(marks.map((m) => state.doc.sliceString(m.from, m.to))).toEqual(["2d6"]);
	});

	it("finds the mark under a position and none elsewhere", () => {
		const state = EditorState.create({ doc });
		const pos = doc.indexOf("2d6") + 1;
		expect(markAtPosition(state, pos)?.span.tray).toBe("2d6");
		expect(markAtPosition(state, doc.indexOf("Deals"))).toBeNull();
		expect(markAtPosition(state, 9999)).toBeNull();
	});
});

describe("markAt", () => {
	it("finds the mark under a position, end inclusive", () => {
		const marks = scanLine("Roll 2d6 now", 0);
		expect(markAt(marks, 5)?.span.tray).toBe("2d6");
		expect(markAt(marks, 8)?.span.tray).toBe("2d6");
		expect(markAt(marks, 2)).toBeNull();
	});
});

describe("tree exclusions", () => {
	it("excludes code, frontmatter, math, link and url tokens", () => {
		for (const name of [
			"formatting_formatting-code_inline-code",
			"inline-code",
			"HyperMD-codeblock_HyperMD-codeblock-bg",
			"hmd-codeblock",
			"hmd-indented-code",
			"hmd-frontmatter",
			"math_math-block",
			"HyperMD-math",
			"hmd-internal-link",
			"formatting-link_formatting-link-start",
			"link-alias",
			"hmd-external-link",
			"url",
			"comment",
		]) {
			expect(isExcludedNodeName(name), name).toBe(true);
		}
	});

	it("does not exclude headings, emphasis, plain text or a hashtag with a code-like name", () => {
		for (const name of ["header_header-2", "strong", "em", "quote", "list-1", "hashtag_hashtag-begin_tag_inline-code"]) {
			expect(isExcludedNodeName(name), name).toBe(false);
		}
	});

	it("reports the intervals of excluded nodes only", () => {
		expect(
			excludedIntervals([
				{ name: "inline-code", from: 3, to: 8 },
				{ name: "strong", from: 0, to: 20 },
				{ name: "hmd-frontmatter", from: 5, to: 5 },
			]),
		).toEqual([{ start: 3, end: 8 }]);
	});
});

describe("marksForRanges (REC-07)", () => {
	it("skips a line that throws and still marks later lines", () => {
		const state = EditorState.create({ doc: "Deals 1d6\nBoom 2d6\nDeals 3d8" });
		const errors: number[] = [];
		const scan: typeof marksForLine = (s, n, last, tok) => {
			if (n === 2) throw new Error("bad line");
			return marksForLine(s, n, last, tok);
		};
		const marks = marksForRanges(state, [{ from: 0, to: state.doc.length }], 0, undefined, (n) => errors.push(n), scan);
		expect(errors).toEqual([2]);
		expect(marks.map((m) => state.doc.sliceString(m.from, m.to))).toEqual(["1d6", "3d8"]);
	});
});
