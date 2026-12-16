// Wrap recognised spans in the rendered DOM without changing any text.
//
// Requirement IDs: PE-01 (the note and the visible text stay as they are),
// PE-04 (a failure leaves plain text), REC-07 (one try/catch per match, so one
// bad formula never hides the others), REC-11 (a match that touches link text
// or an opaque element is dropped), INT-03 (`tabindex` and `role="button"`;
// no `aria-label` unless the text is split over several elements, then the
// label is exactly the visible text), ENV-02 and Q37 (the span is only the
// text: no padding, no overlay), PE-02 (`unwrapAll` leaves plain text again).
//
// A match is wrapped by splitting text nodes and moving the middle node into a
// `span`. `Range.surroundContents` and `extractContents` are never used: they
// clone elements or throw when a range partly selects one (S1 3.3). A match
// that crosses elements becomes one span per text-node piece, all sharing a
// `data-ttrpg-roll` id; only the first piece is focusable.

import type { Span } from "../recognise/types";
import type { BlockMap, Segment } from "./dom-map";
import { SCANNED_ATTR } from "./dom-map";

export const SPAN_CLASS = "ttrpg-roll";

export interface WrapDeps {
	/** A unique id for one match. */
	nextId: () => string;
	/** Called with the tray text and the error when one match fails. */
	onError: (formula: string, caught: unknown) => void;
}

/** A counter-backed id generator. */
export function createIdGenerator(prefix = "r"): () => string {
	let counter = 0;
	return () => {
		counter += 1;
		return `${prefix}${counter}`;
	};
}

interface Piece {
	segment: Segment;
	from: number;
	to: number;
}

/**
 * The pieces of a clickable range, or null when any character of the range is
 * not clickable text of a segment (a boundary, an opaque element, link text).
 */
function piecesFor(segments: Segment[], start: number, end: number): Piece[] | null {
	const pieces: Piece[] = [];
	let covered = 0;
	for (const segment of segments) {
		const segEnd = segment.start + segment.length;
		if (segEnd <= start || segment.start >= end) continue;
		if (!segment.clickable) return null;
		const from = Math.max(start, segment.start) - segment.start;
		const to = Math.min(end, segEnd) - segment.start;
		pieces.push({ segment, from, to });
		covered += to - from;
	}
	return covered === end - start && pieces.length > 0 ? pieces : null;
}

function wrapOne(map: BlockMap, span: Span, deps: WrapDeps): boolean {
	const pieces = piecesFor(map.segments, span.start, span.end);
	if (!pieces) return false;
	const id = deps.nextId();
	const visible = map.text.slice(span.start, span.end);
	const doc = map.block.ownerDocument;
	const wrappers = pieces.map((_piece, index) => {
		const el = doc.createElement("span");
		el.className = SPAN_CLASS;
		el.setAttribute("data-ttrpg-roll", id);
		el.setAttribute("data-ttrpg-kind", span.kind);
		el.setAttribute("data-ttrpg-tray", span.tray);
		if (index === 0) {
			el.setAttribute("role", "button");
			el.setAttribute("tabindex", "0");
			// The name of a button comes from its content. A group split over
			// several elements would only name its first piece, so name it with
			// the same visible text.
			if (pieces.length > 1) el.setAttribute("aria-label", visible);
		}
		return el;
	});
	// Last piece first, so earlier offsets stay valid.
	for (let i = pieces.length - 1; i >= 0; i -= 1) {
		const piece = pieces[i];
		const wrapper = wrappers[i];
		if (!piece || !wrapper) continue;
		let target = piece.segment.node;
		const parent = target.parentNode;
		if (!parent) continue;
		if (piece.from > 0) target = target.splitText(piece.from);
		if (piece.to - piece.from < target.length) target.splitText(piece.to - piece.from);
		parent.insertBefore(wrapper, target);
		wrapper.appendChild(target);
	}
	return true;
}

/**
 * Wrap the spans of one block. Matches are processed last to first. Returns
 * the number wrapped.
 */
export function wrapSpans(map: BlockMap, spans: Span[], deps: WrapDeps): number {
	let wrapped = 0;
	const ordered = [...spans].sort((a, b) => b.start - a.start);
	for (const span of ordered) {
		try {
			if (wrapOne(map, span, deps)) wrapped += 1;
		} catch (caught) {
			deps.onError(span.tray, caught);
		}
	}
	return wrapped;
}

/** Remove every span and scan marker under `root`; the text stays (PE-02). */
export function unwrapAll(root: ParentNode): void {
	root.querySelectorAll<HTMLElement>(`.${SPAN_CLASS}`).forEach((el) => {
		const parent = el.parentNode;
		if (!parent) return;
		while (el.firstChild) parent.insertBefore(el.firstChild, el);
		parent.removeChild(el);
		parent.normalize();
	});
	root.querySelectorAll<HTMLElement>(`[${SCANNED_ATTR}]`).forEach((el) => {
		el.removeAttribute(SCANNED_ATTR);
	});
}
