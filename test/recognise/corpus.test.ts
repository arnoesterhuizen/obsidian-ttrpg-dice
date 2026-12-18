// Corpus acceptance suite (spike S8 corpus, 128 cases) against the shared
// recogniser. Requirement IDs: PE-05, PE-07, REC-01 to REC-05, REC-08 to
// REC-12, TBL-01.
//
// A case passes when the recognised spans, their kinds and their tray strings
// equal the corpus exactly. A case that differs must be listed in
// test/fixtures/known-deviations.json with every extra span, its rule and the
// requirement behind it. The suite fails if an unlisted case differs, if a
// listed case no longer differs (stale entry), or if a listed deviation's
// exact output changes. Neither the corpus nor the requirements are bent.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import { analyse, loadCorpus, type CorpusCase, type Hit } from "../helpers/corpus";

interface Extra {
	text: string;
	start: number;
	rule: string;
	kind: string;
	tray: string;
	requirement: string;
}

interface Deviation {
	id: string;
	corpusInferred: boolean;
	contradiction: boolean;
	reason: string;
	extras: Extra[];
}

const here = dirname(fileURLToPath(import.meta.url));
const cases = loadCorpus();
const deviations = (
	JSON.parse(readFileSync(join(here, "..", "fixtures", "known-deviations.json"), "utf8")) as {
		deviations: Deviation[];
	}
).deviations;
const deviationById = new Map(deviations.map((d) => [d.id, d]));

/** Split the hits into those that match the corpus (in order) and the extras. */
function split(c: CorpusCase, hits: Hit[]): { matched: boolean; extras: Hit[] } {
	const extras: Hit[] = [];
	let cursor = 0;
	let matched = true;
	for (let e = 0; e < c.expectedSpans.length; e += 1) {
		while (cursor < hits.length) {
			const h = hits[cursor];
			if (h && h.text === c.expectedSpans[e] && h.kind === c.spanKinds[e] && h.tray === c.expectedTrays[e]) break;
			if (h) extras.push(h);
			cursor += 1;
		}
		if (cursor >= hits.length) {
			matched = false;
			break;
		}
		cursor += 1;
	}
	for (; cursor < hits.length; cursor += 1) {
		const h = hits[cursor];
		if (h) extras.push(h);
	}
	return { matched, extras };
}

describe("corpus fixture", () => {
	it("holds the 128 cases of the corpus (118 of the spike plus 10 added on 2026-12-18)", () => {
		expect(cases).toHaveLength(128);
		expect(new Set(cases.map((c) => c.id)).size).toBe(128);
	});

	it("is byte-identical to spikes/corpus.json while the spike folder exists", () => {
		const spike = join(here, "..", "..", "spikes", "corpus.json");
		if (!existsSync(spike)) return;
		const a = readFileSync(spike);
		const b = readFileSync(join(here, "..", "fixtures", "corpus.json"));
		expect(Buffer.compare(a, b)).toBe(0);
	});

	it("keeps spans, trays and span kinds parallel and drawn from the text", () => {
		for (const c of cases) {
			expect(c.expectedTrays, c.id).toHaveLength(c.expectedSpans.length);
			expect(c.spanKinds, c.id).toHaveLength(c.expectedSpans.length);
			for (const span of c.expectedSpans) expect(c.text.includes(span), `${c.id} ${span}`).toBe(true);
			for (const bad of c.mustNotClick) expect(c.text.includes(bad), `${c.id} ${bad}`).toBe(true);
		}
	});
});

describe("recogniser against the corpus", () => {
	const strict = cases.filter((c) => !deviationById.has(c.id));

	it("passes every case that is not a listed deviation exactly", () => {
		for (const c of strict) {
			const hits = analyse(c.text);
			expect(
				hits.map((h) => ({ text: h.text, kind: h.kind, tray: h.tray })),
				c.id,
			).toEqual(c.expectedSpans.map((text, i) => ({ text, kind: c.spanKinds[i], tray: c.expectedTrays[i] })));
		}
	});

	it("lists only real deviations, with every extra pinned (no stale entry)", () => {
		for (const d of deviations) {
			const c = cases.find((x) => x.id === d.id);
			expect(c, `${d.id} is a corpus id`).toBeDefined();
			if (!c) continue;
			const { matched, extras } = split(c, analyse(c.text));
			expect(matched, `${d.id}: every corpus span is found with its kind and tray`).toBe(true);
			expect(extras.length, `${d.id}: still deviates from the corpus`).toBeGreaterThan(0);
			expect(
				extras.map((h) => ({ text: h.text, start: h.start, rule: h.rule, kind: h.kind, tray: h.tray })),
				d.id,
			).toEqual(
				d.extras.map((x) => ({ text: x.text, start: x.start, rule: x.rule, kind: x.kind, tray: x.tray })),
			);
			expect(d.reason.length, d.id).toBeGreaterThan(20);
			for (const extra of d.extras) expect(extra.requirement, d.id).toMatch(/^(PE|REC|RES|TBL|INT|TRY|ENV)-\d\d$/);
		}
	});

	it("records the deviation counts", () => {
		expect(cases.length - deviations.length).toBe(105);
		expect(deviations).toHaveLength(23);
		// c029, c085 and c093 were contradictions; resolved in revision 14 (corpus spec corrected).
		expect(deviations.filter((d) => d.contradiction).map((d) => d.id)).toEqual([]);
	});

	it("never clicks a mustNotClick string (all 128 cases, deviations included)", () => {
		for (const c of cases) {
			const hits = analyse(c.text);
			for (const bad of c.mustNotClick) {
				for (let at = c.text.indexOf(bad); at !== -1; at = c.text.indexOf(bad, at + 1)) {
					const range = { start: at, end: at + bad.length };
					const clash = hits.find((h) => h.start < range.end && range.start < h.end);
					expect(clash?.text, `${c.id} must not click ${bad}`).toBeUndefined();
				}
			}
		}
	});

	it("gives no span for a no-roll case unless it is a listed deviation", () => {
		for (const c of cases.filter((x) => x.kind === "no-roll" && !deviationById.has(x.id))) {
			expect(analyse(c.text), c.id).toEqual([]);
		}
	});
});

describe("corpus trays against the evaluator (S3 link)", () => {
	it("every roll tray evaluates and every partial-fill tray is incomplete, then completes with a digit", () => {
		for (const c of cases) {
			for (const hit of analyse(c.text)) {
				const status = evaluate(hit.tray).status;
				expect(status, `${c.id} ${hit.tray}`).toBe(hit.kind === "partial-fill" ? "incomplete" : "ok");
				if (hit.kind === "partial-fill") {
					expect(evaluate(`${hit.tray}5`).status, `${c.id} ${hit.tray}5`).toBe("ok");
				}
			}
		}
	});
});
