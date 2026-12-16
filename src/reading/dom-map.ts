// Flatten the text blocks of a rendered element into strings with a
// node-and-offset map.
//
// Requirement IDs: REC-11 (link text is readable as a cue but never
// clickable; code and similar contexts are opaque), ENV-01 (the same
// recogniser reads Reading mode and Live Preview), TBL-01 with Q30 and Q33 (a
// table cell is its own block, so a formula never spans cells), REC-02 and
// Q21 (the first cell of the row is the row label), PE-02, PE-04 (the DOM is
// only read here, never changed), PE-07 (a blockquote prefix is not in the
// DOM, so formatting independence needs no code).
//
// Design source: spike S1 sections 3.1 to 3.5 (observations only; the code is
// our own). UNVERIFIED in a running Obsidian: the exact markup of statblock
// tables and callouts.

import { BOUNDARY } from "../recognise/mask";
import type { Interval } from "../recognise/types";

/** One text node of a block and where it sits in the flattened string. */
export interface Segment {
	node: Text;
	/** Offset of the node's first character in `BlockMap.text`. */
	start: number;
	length: number;
	/** False for link text: readable, never clickable (REC-11). */
	clickable: boolean;
}

export interface BlockMap {
	/** The block element the text belongs to. */
	block: HTMLElement;
	/** The flattened text. Opaque content and line breaks are one BOUNDARY each. */
	text: string;
	segments: Segment[];
	/** Ranges of `text` that must never be clickable (link text). */
	blocked: Interval[];
	/** First-cell text of the table row, or null outside a table. */
	rowLabel: string | null;
}

/** Marks a block as read. A re-render empties the element, which removes it. */
export const SCANNED_ATTR = "data-ttrpg-scanned";

const BLOCK_TAGS = new Set([
	"ADDRESS", "ARTICLE", "ASIDE", "BLOCKQUOTE", "BODY", "CAPTION", "DD", "DETAILS", "DIV", "DL", "DT",
	"FIELDSET", "FIGCAPTION", "FIGURE", "FOOTER", "FORM", "H1", "H2", "H3", "H4", "H5", "H6", "HEADER",
	"HR", "LI", "MAIN", "NAV", "OL", "P", "SECTION", "SUMMARY", "TABLE", "TBODY", "TD", "TFOOT", "TH",
	"THEAD", "TR", "UL",
]);

const OPAQUE_TAGS = new Set([
	"CODE", "KBD", "PRE", "SVG", "IMG", "MJX-CONTAINER", "SUP", "SUB", "INPUT", "BUTTON", "SCRIPT",
	"STYLE", "TEXTAREA", "SELECT", "VIDEO", "AUDIO", "CANVAS", "IFRAME", "MATH",
]);

const OPAQUE_CLASSES = [
	"math",
	"internal-embed",
	"collapse-indicator",
	"list-bullet",
	"copy-code-button",
	"ttrpg-roll",
	"metadata-container",
	"frontmatter",
	"callout-icon",
];

function isOpaque(el: Element): boolean {
	if (OPAQUE_TAGS.has(el.tagName.toUpperCase())) return true;
	for (const cls of OPAQUE_CLASSES) if (el.classList.contains(cls)) return true;
	// Output of code-block processors (Dataview and similar): not note prose.
	for (const cls of Array.from(el.classList)) if (cls.startsWith("block-language-")) return true;
	return false;
}

function isBlock(el: Element): boolean {
	return BLOCK_TAGS.has(el.tagName.toUpperCase());
}

function isLink(el: Element): boolean {
	return el.tagName.toUpperCase() === "A";
}

function rowLabelOf(block: HTMLElement): string | null {
	const row = block.closest("tr");
	const first = row?.firstElementChild;
	if (!first) return null;
	return (first.textContent ?? "").replace(/[*_]/g, "").trim();
}

class Builder {
	text = "";
	segments: Segment[] = [];
	blocked: Interval[] = [];

	constructor(readonly block: HTMLElement) {}

	addText(node: Text, clickable: boolean): void {
		const value = node.nodeValue ?? "";
		if (value.length === 0) return;
		const start = this.text.length;
		// A literal line break inside a text node is a hard boundary (S1 3.2).
		// It is replaced by the same-length sentinel so offsets stay exact.
		this.text += value.replace(/[\r\n]/g, BOUNDARY);
		this.segments.push({ node, start, length: value.length, clickable });
		if (!clickable) this.blocked.push({ start, end: start + value.length });
	}

	addBoundary(): void {
		this.text += BOUNDARY;
	}

	get isEmpty(): boolean {
		return this.segments.length === 0;
	}
}

/**
 * Read every text block under `root` (the element given to the
 * post-processor). Blocks already marked as scanned are skipped.
 */
export function collectBlockMaps(root: HTMLElement): BlockMap[] {
	const maps: BlockMap[] = [];

	const finish = (builder: Builder): void => {
		if (builder.isEmpty) return;
		maps.push({
			block: builder.block,
			text: builder.text,
			segments: builder.segments,
			blocked: builder.blocked,
			rowLabel: rowLabelOf(builder.block),
		});
	};

	const visitBlock = (block: HTMLElement): void => {
		const scanned = block.hasAttribute(SCANNED_ATTR);
		let builder = new Builder(block);

		const flush = (): void => {
			if (!scanned) finish(builder);
			builder = new Builder(block);
		};

		const walkInline = (parent: Node, clickable: boolean): void => {
			for (const child of Array.from(parent.childNodes)) {
				if (child.nodeType === 3) {
					builder.addText(child as Text, clickable);
					continue;
				}
				if (child.nodeType !== 1) continue;
				const el = child as HTMLElement;
				if (el.tagName.toUpperCase() === "BR") {
					builder.addBoundary();
				} else if (isOpaque(el)) {
					builder.addBoundary();
				} else if (isBlock(el)) {
					flush();
					visitBlock(el);
				} else if (isLink(el)) {
					walkInline(el, false);
				} else {
					walkInline(el, clickable);
				}
			}
		};

		walkInline(block, true);
		flush();
		if (!scanned) block.setAttribute(SCANNED_ATTR, "1");
	};

	visitBlock(root);
	return maps;
}
