// The Markdown post-processor: Reading mode, and Live Preview table cells.
//
// Requirement IDs: ENV-01 (the same recogniser as Live Preview), PE-01, PE-02
// (nothing happens while recognition is off), PE-04, REC-07 (an error in one
// block or one match never stops the others and is recorded in the event
// log), TBL-01 (cells are their own blocks; several formulas per cell), RES-05
// (idempotent: a block is read once), INT-01, INT-03 (spans, see wrap.ts).
//
// The processor is synchronous and never returns a promise: a returned
// promise delays Obsidian's render-complete (S1 2.2). It is registered with a
// high sort order so it runs after processors that rebuild the DOM (the
// definition-list plugin).
//
// Digit gate per block, no file-level pre-filter (S8). Successful recognition
// is counted, not logged: a long note would flood the 20-event log. Only
// errors are logged here.

import type { EventLog } from "../diagnostics/event-log";
import {
	createSectionFromInfo,
	recordReadingElement,
	type ReadingBlock,
	type SectionInfoSource,
	type SeenTally,
} from "../diagnostics/seen";
import { recognise } from "../recognise";
import { collectBlockMaps } from "./dom-map";
import { wrapSpans } from "./wrap";

export interface ReadingDeps {
	isEnabled: () => boolean;
	log: EventLog;
	nextId: () => string;
	/** PROTOTYPE-ONLY: the cumulative tally of spans drawn per section. */
	seen?: SeenTally;
}

/** The part of Obsidian's post-processor context that the tally reads. */
export interface ReadingContext {
	sourcePath: string;
	getSectionInfo: (el: HTMLElement) => SectionInfoSource | null;
}

// One lookup per plugin load: it keeps the last source text it parsed.
const sectionFromInfo = createSectionFromInfo();

/** PROTOTYPE-ONLY: record the element's spans; a failure here never affects recognition. */
function recordSeen(el: HTMLElement, tally: SeenTally, ctx: ReadingContext): void {
	try {
		let fallback: string | null = null;
		let block: ReadingBlock | null = null;
		try {
			const info = ctx.getSectionInfo(el);
			if (info) {
				fallback = sectionFromInfo(info);
				block = { lineStart: info.lineStart, lineEnd: info.lineEnd ?? info.lineStart };
			}
		} catch {
			// No section info: the spans are recorded under "(no section)".
		}
		recordReadingElement(tally, ctx.sourcePath, el, fallback, block);
	} catch {
		// A test aid must not break rendering.
	}
}

/** Sort order for `registerMarkdownPostProcessor` (S1 3.1). */
export const POST_PROCESSOR_ORDER = 1000;

/** Read and wrap one rendered element. Returns the number of spans added. */
export function processElement(el: HTMLElement, deps: ReadingDeps, ctx?: ReadingContext): number {
	if (!deps.isEnabled()) return 0;
	let total = 0;
	try {
		for (const map of collectBlockMaps(el)) {
			if (!/\d/.test(map.text)) continue;
			try {
				const spans = recognise(map.text, { blocked: map.blocked, rowLabel: map.rowLabel });
				total += wrapSpans(map, spans, {
					nextId: deps.nextId,
					onError: (formula, caught) => deps.log.pushError("reading", formula, caught),
				});
			} catch (caught) {
				deps.log.pushError("reading", map.text.slice(0, 60), caught);
			}
		}
	} catch (caught) {
		deps.log.pushError("reading", "block walk", caught);
	}
	if (deps.seen && ctx) recordSeen(el, deps.seen, ctx);
	return total;
}

/** The function handed to `registerMarkdownPostProcessor`. */
export function createPostProcessor(deps: ReadingDeps): (el: HTMLElement, ctx: ReadingContext) => void {
	return (el, ctx) => {
		processElement(el, deps, ctx);
	};
}
