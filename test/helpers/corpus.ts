// Test support for the corpus suite: load the corpus and run a case through
// the source-line adapter and the recogniser, in source coordinates.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { recognise } from "../../src/recognise";
import { readSourceLine, toSourceRange } from "../../src/recognise/source-line";
import type { SpanKind } from "../../src/recognise/types";

export interface CorpusCase {
	id: string;
	source: string;
	scope: "line" | "cell" | "excerpt";
	text: string;
	expectedSpans: string[];
	kind: "roll" | "partial-fill" | "no-roll";
	spanKinds: SpanKind[];
	expectedTray: string | null;
	expectedTrays: string[];
	requirement: string;
	relatedRequirements: string[];
	category: string;
	mustNotClick: string[];
	inferred?: boolean;
	inferredWhy?: string;
	constructed?: boolean;
	conflict?: string;
	note?: string;
}

export interface Hit {
	/** The clickable text as it appears in the source line. */
	text: string;
	start: number;
	end: number;
	kind: SpanKind;
	tray: string;
	rule: string;
}

const here = dirname(fileURLToPath(import.meta.url));

export function loadCorpus(): CorpusCase[] {
	const raw = readFileSync(join(here, "..", "fixtures", "corpus.json"), "utf8");
	return (JSON.parse(raw) as { cases: CorpusCase[] }).cases;
}

/** Run the adapter then the recogniser on a case; spans are in source columns. */
export function analyse(text: string): Hit[] {
	const hits: Hit[] = [];
	for (const cell of readSourceLine(text)) {
		for (const span of recognise(cell.text, { blocked: cell.blocked, rowLabel: cell.rowLabel })) {
			const range = toSourceRange(cell, span.start, span.end);
			hits.push({
				text: text.slice(range.start, range.end),
				start: range.start,
				end: range.end,
				kind: span.kind,
				tray: span.tray,
				rule: span.rule,
			});
		}
	}
	return hits.sort((a, b) => a.start - b.start);
}
