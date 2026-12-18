// DOM builders for the tray's step lines and history entries.
//
// Requirement IDs: RES-04 (as many lines as necessary; the first 5 dice then
// `...`; a dropped die struck through), Q29 option b (the dice-listed line is
// a toggle that shows every die), TRY-04 (history entry), INT-03 (the toggle is
// keyboard reachable: `tabindex`, `role="button"`, `aria-expanded`), RES-03
// (the result line carries the outcome word through `rollMessage`).
//
// Builders take a `Document` and use no Obsidian API, so happy-dom can test
// them.

import type { DieView, TraceLine, TracePart } from "../core/types";
import { rollMessage } from "../notify/messages";
import type { HistoryEntry } from "../roll/history";

type DicePart = Extract<TracePart, { type: "dice" }>;

function dieNode(doc: Document, die: DieView): Node {
	if (!die.dropped) return doc.createTextNode(String(die.value));
	const struck = doc.createElement("s");
	struck.className = "ttrpg-tray-dropped";
	struck.textContent = String(die.value);
	return struck;
}

function appendDice(doc: Document, parent: HTMLElement, part: DicePart, expanded: boolean): void {
	const shown = expanded ? part.dice : part.shown;
	const overflow = expanded ? false : part.overflow;
	if (part.bracketed) parent.appendChild(doc.createTextNode("["));
	shown.forEach((die, index) => {
		if (index > 0) parent.appendChild(doc.createTextNode(","));
		parent.appendChild(dieNode(doc, die));
	});
	if (overflow) parent.appendChild(doc.createTextNode(",..."));
	if (part.bracketed) parent.appendChild(doc.createTextNode("]"));
}

function fillParts(doc: Document, el: HTMLElement, parts: TracePart[], expanded: boolean): void {
	el.textContent = "";
	for (const part of parts) {
		if (part.type === "text") el.appendChild(doc.createTextNode(part.text));
		else appendDice(doc, el, part, expanded);
	}
}

function hasOverflow(line: TraceLine): boolean {
	return line.parts.some((part) => part.type === "dice" && part.overflow);
}

/**
 * One step line. A dice line that was cut at 5 dice becomes a toggle (Q29 b).
 * The toggle state lives on the element and is lost on a re-render, which is
 * fine: the list is rebuilt only when a new roll arrives.
 */
export function renderTraceLine(doc: Document, line: TraceLine): HTMLElement {
	const el = doc.createElement("div");
	el.className = `ttrpg-tray-line ttrpg-tray-line-${line.kind}`;
	fillParts(doc, el, line.parts, false);
	if (line.kind === "dice" && hasOverflow(line)) {
		let expanded = false;
		el.classList.add("ttrpg-tray-expandable");
		el.setAttribute("role", "button");
		el.setAttribute("tabindex", "0");
		el.setAttribute("aria-expanded", "false");
		const toggle = (): void => {
			expanded = !expanded;
			el.setAttribute("aria-expanded", String(expanded));
			fillParts(doc, el, line.parts, expanded);
		};
		el.addEventListener("click", (evt) => {
			// The entry refills the input on a click (TRY-03). This line only expands.
			evt.stopPropagation();
			toggle();
		});
		el.addEventListener("keydown", (evt) => {
			if (evt.isComposing) return;
			if (evt.key === "Enter" || evt.key === " ") {
				evt.preventDefault();
				toggle();
			}
		});
	}
	return el;
}

/**
 * One history entry: the formula, the notice text, then the step lines. The
 * formula step line is skipped, because the head already shows the formula
 * (RES-04, B1). The saved lines keep it, so no saved shape changes.
 *
 * With `onUse`, a click anywhere on the entry calls it with the formula
 * (TRY-03, B4). The head is the keyboard control: Enter or Space on it does
 * the same. A step line that expands stops its own click from reaching the
 * entry.
 */
export function renderEntry(doc: Document, entry: HistoryEntry, onUse?: (formula: string) => void): HTMLElement {
	const item = doc.createElement("div");
	item.className = "search-result ttrpg-tray-entry";
	const head = doc.createElement("div");
	head.className = "ttrpg-tray-entry-head";
	if (onUse) {
		item.classList.add("ttrpg-tray-entry-use");
		head.setAttribute("role", "button");
		head.setAttribute("tabindex", "0");
		head.setAttribute("aria-label", `Put formula ${entry.formula} in the input`);
		item.addEventListener("click", () => onUse(entry.formula));
		head.addEventListener("keydown", (evt) => {
			if (evt.isComposing) return;
			if (evt.key === "Enter" || evt.key === " ") {
				evt.preventDefault();
				onUse(entry.formula);
			}
		});
	}
	const formula = doc.createElement("span");
	formula.className = "ttrpg-tray-entry-formula";
	formula.textContent = entry.formula;
	const result = doc.createElement("span");
	result.className = "ttrpg-tray-entry-result";
	result.textContent = rollMessage(entry.result);
	head.append(formula, result);
	item.appendChild(head);
	for (const line of entry.result.lines) {
		if (line.kind === "formula") continue;
		item.appendChild(renderTraceLine(doc, line));
	}
	return item;
}

/** The history list, newest first, at most `limit` entries. */
export function renderHistory(
	doc: Document,
	container: HTMLElement,
	entries: readonly HistoryEntry[],
	limit = 50,
	onUse?: (formula: string) => void,
): void {
	container.textContent = "";
	for (const entry of entries.slice(0, limit)) container.appendChild(renderEntry(doc, entry, onUse));
}
