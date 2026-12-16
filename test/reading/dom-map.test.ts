// Reading mode flattening (REC-11, TBL-01, Q30, Q33, ENV-01).
import { describe, expect, it } from "vitest";
import { collectBlockMaps, SCANNED_ATTR } from "../../src/reading/dom-map";
import { BOUNDARY } from "../../src/recognise/mask";
import { domFrom } from "../helpers/dom";

const root = domFrom;

describe("collectBlockMaps", () => {
	it("joins a cue and a number that sit in different text nodes", () => {
		const maps = collectBlockMaps(root("<p><em>Melee Weapon Attack</em>: +2 to hit</p>"));
		expect(maps).toHaveLength(1);
		expect(maps[0]?.text).toBe("Melee Weapon Attack: +2 to hit");
		expect(maps[0]?.segments).toHaveLength(2);
	});

	it("reads link text as a cue but blocks it", () => {
		const maps = collectBlockMaps(root('<p><a href="#">Dexterity</a> +5</p>'));
		expect(maps[0]?.text).toBe("Dexterity +5");
		expect(maps[0]?.blocked).toEqual([{ start: 0, end: 9 }]);
		expect(maps[0]?.segments[0]?.clickable).toBe(false);
	});

	it("turns code, line breaks and literal newlines into one boundary each", () => {
		const maps = collectBlockMaps(root("<p>a<code>1d6</code>b<br>c\nd</p>"));
		expect(maps[0]?.text).toBe(`a${BOUNDARY}b${BOUNDARY}c${BOUNDARY}d`);
	});

	it("makes every table cell its own block with the row label", () => {
		const maps = collectBlockMaps(
			root("<table><tbody><tr><td>Save</td><td>+6</td><td>+3</td></tr></tbody></table>"),
		);
		expect(maps.map((m) => m.text)).toEqual(["Save", "+6", "+3"]);
		expect(maps.map((m) => m.rowLabel)).toEqual(["Save", "Save", "Save"]);
	});

	it("reads headings and callout titles as blocks", () => {
		const maps = collectBlockMaps(
			root(
				'<h2>Fireball 8d6</h2><div class="callout"><div class="callout-title"><div class="callout-title-inner">DC 15</div></div><div class="callout-content"><p>2d6</p></div></div>',
			),
		);
		expect(maps.map((m) => m.text)).toEqual(["Fireball 8d6", "DC 15", "2d6"]);
	});

	it("skips opaque content, frontmatter containers and our own spans", () => {
		const maps = collectBlockMaps(
			root(
				'<div class="metadata-container">1d6</div><p>x<sup>2</sup>y <span class="ttrpg-roll">3d4</span></p><pre>9d9</pre>',
			),
		);
		expect(maps.map((m) => m.text)).toEqual([`x${BOUNDARY}y ${BOUNDARY}`]);
	});

	it("marks blocks as scanned and skips them next time", () => {
		const el = root("<p>2d6</p>");
		expect(collectBlockMaps(el)).toHaveLength(1);
		expect(el.querySelector("p")?.hasAttribute(SCANNED_ATTR)).toBe(true);
		expect(collectBlockMaps(el)).toHaveLength(0);
	});

	it("keeps nested list items as separate blocks", () => {
		const maps = collectBlockMaps(root("<ul><li>1d4<ul><li>2d4</li></ul></li></ul>"));
		expect(maps.map((m) => m.text)).toEqual(["1d4", "2d4"]);
	});
});
