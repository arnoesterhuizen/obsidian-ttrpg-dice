// Recognised-span counts per path for the active note.
//
// Requirement IDs: ENV-01 (parity between Reading mode and Live Preview can
// be compared by count), REC-07. PROTOTYPE-ONLY: a test aid (task 7).
//
// The DOM paths are counted from the elements in the active view. The Live
// Preview count is the number of marks the last rebuild produced; the plugin
// keeps it here because a mark is a decoration, not an element, until drawn.
//
// Pure module: no Obsidian imports; the DOM counting takes an element.

export interface PathCounts {
	/** Spans in the Reading mode DOM (not in a table cell). */
	reading: number;
	/** Spans in table cells reached through the post-processor. */
	tableCell: number;
	/** Marks the Live Preview extension added in the last rebuild. */
	livePreview: number;
}

/** The marker attribute on every wrapped element (reading/wrap.ts). */
export const SPAN_SELECTOR = "[data-ttrpg-roll]";

const MAX_TOKEN_NAMES = 100;

/**
 * Last Live Preview mark count, written by the extension, and the syntax-tree
 * node names it has seen (S2-T8, risk R4: the names are unverified).
 */
export class LiveCounts {
	private value = 0;
	private readonly tokens = new Set<string>();

	set(count: number): void {
		this.value = count;
	}

	get(): number {
		return this.value;
	}

	noteToken(name: string): void {
		if (this.tokens.size < MAX_TOKEN_NAMES) this.tokens.add(name);
	}

	tokenNames(): string[] {
		return [...this.tokens].sort();
	}
}

/**
 * Count spans under a root. A multi-piece span (a formula crossing elements)
 * counts once, by its shared id.
 */
export function countDomSpans(root: ParentNode): { reading: number; tableCell: number } {
	const reading = new Set<string>();
	const tableCell = new Set<string>();
	root.querySelectorAll<HTMLElement>(SPAN_SELECTOR).forEach((el) => {
		const id = el.dataset["ttrpgRoll"] ?? "";
		const inCell = el.closest("td, th") !== null;
		(inCell ? tableCell : reading).add(id);
	});
	return { reading: reading.size, tableCell: tableCell.size };
}
