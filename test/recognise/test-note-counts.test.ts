// The recogniser finds the spans that docs/spike-test-note.md promises, per
// section (REC-01 to REC-07, ENV-01). Moved from the spike diagnostics tests so
// the guard outlives the diagnostics module.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { scanLine } from "../../src/live-preview/line-scan";

const here = dirname(fileURLToPath(import.meta.url));

/** Per-section span counts the note's `Expect` lines promise: the entries "`text` rolls|fills `tray`". */
function expectedBySection(note: string): Record<string, number> {
	const out: Record<string, number> = {};
	let section = "";
	for (const line of note.split(/\r?\n/)) {
		const heading = /^## (Section \d+)/.exec(line);
		if (heading?.[1]) {
			section = heading[1];
			out[section] = 0;
		} else if (section !== "" && /^- Expect/.test(line)) {
			out[section] = (out[section] ?? 0) + (line.match(/`[^`]+` (?:rolls|fills) `/g)?.length ?? 0);
		}
	}
	return out;
}

/** Per-section mark counts from the source-line recogniser (no syntax tree), skipping the frontmatter and fenced code. */
function scannedBySection(note: string): Record<string, number> {
	const out: Record<string, number> = {};
	let section = "";
	let inFence = false;
	let inFrontmatter = false;
	const lines = note.split(/\r?\n/);
	lines.forEach((line, index) => {
		if (index === 0 && line.trim() === "---") inFrontmatter = true;
		else if (inFrontmatter) {
			if (line.trim() === "---") inFrontmatter = false;
			return;
		}
		if (line.startsWith("```")) {
			inFence = !inFence;
			return;
		}
		const heading = /^## (Section \d+)/.exec(line);
		if (heading?.[1]) {
			section = heading[1];
			out[section] = 0;
			return;
		}
		// An `Expect` or `Note` line holds formulas in code spans on purpose: not clickable.
		if (inFence || section === "" || /^- (Expect|Note)/.test(line)) return;
		out[section] = (out[section] ?? 0) + scanLine(line, 0).length;
	});
	return out;
}

describe("the test note and the per-section counts the protocol quotes", () => {
	const note = readFileSync(join(here, "..", "..", "docs", "spike-test-note.md"), "utf8");

	it("the recogniser finds as many spans per section as the Expect lines promise", () => {
		expect(scannedBySection(note)).toEqual(expectedBySection(note));
	});

	it("the Expect lines promise this many fills and this many spans in all (Part 4.6)", () => {
		const fills = note
			.split(/\r?\n/)
			.filter((line) => /^- Expect/.test(line))
			.reduce((sum, line) => sum + (line.match(/`[^`]+` fills `/g)?.length ?? 0), 0);
		const total = Object.values(expectedBySection(note)).reduce((sum, n) => sum + n, 0);
		expect({ fills, total }).toEqual({ fills: 20, total: 192 });
	});

	it("the per-section counts the protocol quotes (Part 4.6) are these", () => {
		expect(expectedBySection(note)).toEqual({
			"Section 1": 14,
			"Section 2": 7,
			"Section 3": 8,
			"Section 4": 2,
			"Section 5": 11,
			"Section 6": 10,
			"Section 7": 13,
			"Section 8": 8,
			"Section 9": 23,
			"Section 10": 13,
			"Section 11": 6,
			"Section 12": 1,
			"Section 13": 7,
			"Section 14": 1,
			"Section 15": 22,
			"Section 16": 12,
			"Section 17": 14,
			"Section 18": 20,
		});
	});
});
