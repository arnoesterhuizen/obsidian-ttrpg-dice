// Click and keyboard activation of wrapped spans in the rendered DOM.
//
// Requirement IDs: INT-01 (a click on the text rolls; a drag that selects text
// does not; a link is never rolled), INT-03 (Enter or Space on a focused span
// rolls like a click; Reading mode and table widgets, Q38 option a), RES-01
// (activation never focuses the tray: this file calls no focus()), PE-02.
//
// One delegated listener per document, not one per span. Live Preview marks
// carry no `data-ttrpg-roll`, so this handler never sees them (they have their
// own observer in `live-preview/click.ts`). `event.type` and `closest` are
// used, never `instanceof MouseEvent`, for pop-out windows (S2 Q1).

import type { EventPath } from "../diagnostics/event-log";
import type { RollRequest } from "../roll/roll-service";

export type ActivateFn = (request: RollRequest, path: EventPath) => void;

const SPAN_SELECTOR = "[data-ttrpg-roll]";

function asElement(target: EventTarget | null): Element | null {
	const node = target as Node | null;
	if (!node || typeof node.nodeType !== "number") return null;
	return node.nodeType === 1 ? (node as Element) : node.parentElement;
}

/** The wrapped span that contains the event target, or null. */
export function findSpan(target: EventTarget | null): HTMLElement | null {
	const el = asElement(target);
	if (!el) return null;
	// A span can never sit inside a link, but guard anyway: a link is never rolled.
	if (el.closest("a")) return null;
	return el.closest<HTMLElement>(SPAN_SELECTOR);
}

/** Read the roll request off a span's data attributes. */
export function requestFromSpan(el: HTMLElement): RollRequest | null {
	const kind = el.getAttribute("data-ttrpg-kind");
	const tray = el.getAttribute("data-ttrpg-tray");
	if (!tray || (kind !== "roll" && kind !== "partial-fill")) return null;
	return { kind, tray };
}

export function pathOf(el: HTMLElement): EventPath {
	return el.closest("td, th") ? "post-processor-cell" : "reading";
}

function selectionIsRange(el: HTMLElement): boolean {
	const win = el.ownerDocument.defaultView;
	const selection = win?.getSelection();
	return !!selection && !selection.isCollapsed;
}

/** `click` handler. Returns true when the click was handled. */
export function handleClick(evt: Event, activate: ActivateFn): boolean {
	if (evt.type !== "click") return false;
	const span = findSpan(evt.target);
	if (!span) return false;
	// INT-01: releasing a drag-selection on a formula does not roll.
	if (selectionIsRange(span)) return false;
	const request = requestFromSpan(span);
	if (!request) return false;
	activate(request, pathOf(span));
	return true;
}

/** `keydown` handler: Enter or Space on a focused span. */
export function handleKeydown(evt: Event, activate: ActivateFn): boolean {
	if (evt.type !== "keydown") return false;
	const key = evt as KeyboardEvent;
	if (key.key !== "Enter" && key.key !== " ") return false;
	if (key.isComposing || key.defaultPrevented) return false;
	const span = findSpan(evt.target);
	if (!span || span.getAttribute("role") !== "button") return false;
	const request = requestFromSpan(span);
	if (!request) return false;
	// Space would scroll the page; Enter would follow nothing but stay quiet.
	key.preventDefault();
	activate(request, pathOf(span));
	return true;
}
