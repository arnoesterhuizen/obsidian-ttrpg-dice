// The Markdown post-processor: Reading mode, and Live Preview table cells.
//
// Requirement IDs: ENV-01 (the same recogniser as Live Preview), PE-01, PE-04,
// REC-07 (an error in one block or one match never stops the others and is
// isolated silently, with no record), TBL-01 (cells are their own blocks;
// several formulas per cell), RES-05 (idempotent: a block is read once),
// INT-01, INT-03 (spans, see wrap.ts).
//
// The processor is synchronous and never returns a promise: a returned
// promise delays Obsidian's render-complete (S1 2.2). It is registered with a
// high sort order so it runs after processors that rebuild the DOM (the
// definition-list plugin).
//
// Digit gate per block, no file-level pre-filter (S8).

import { recognise } from "../recognise";
import { collectBlockMaps } from "./dom-map";
import { wrapSpans } from "./wrap";

export interface ReadingDeps {
	nextId: () => string;
}

/** Sort order for `registerMarkdownPostProcessor` (S1 3.1). */
export const POST_PROCESSOR_ORDER = 1000;

/** Read and wrap one rendered element. Returns the number of spans added. */
export function processElement(el: HTMLElement, deps: ReadingDeps): number {
	let total = 0;
	try {
		for (const map of collectBlockMaps(el)) {
			if (!/\d/.test(map.text)) continue;
			try {
				const spans = recognise(map.text, { blocked: map.blocked, rowLabel: map.rowLabel });
				total += wrapSpans(map, spans, { nextId: deps.nextId });
			} catch {
				// REC-07: this block stays plain text; the next block is still read.
			}
		}
	} catch {
		// REC-07: a failed walk leaves the element as it is.
	}
	return total;
}

/** The function handed to `registerMarkdownPostProcessor`. */
export function createPostProcessor(deps: ReadingDeps): (el: HTMLElement) => void {
	return (el) => {
		processElement(el, deps);
	};
}
