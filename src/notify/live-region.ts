// The plugin's own aria-live region.
//
// Requirement IDs: INT-03 (the result is announced to assistive technology;
// Obsidian's Notice sets no role or aria-live, S4/S7). UNVERIFIED (S47-11):
// whether a screen reader announces this region is a device test.
//
// The element is visually hidden by CSS, not `display: none`, which would hide
// it from assistive technology. It is not part of any note.

export const LIVE_REGION_CLASS = "ttrpg-live-region";

export class LiveRegion {
	private el: HTMLElement | null = null;
	private tick = false;

	/** Create the element in the given document. Returns it for cleanup. */
	attach(doc: Document): HTMLElement {
		const el = doc.createElement("div");
		el.className = LIVE_REGION_CLASS;
		el.setAttribute("role", "status");
		el.setAttribute("aria-live", "polite");
		el.setAttribute("aria-atomic", "true");
		doc.body.appendChild(el);
		this.el = el;
		return el;
	}

	detach(): void {
		this.el?.remove();
		this.el = null;
	}

	/**
	 * Announce a message. An identical message in a row would not change the
	 * text, so a trailing zero-width marker alternates to force a change.
	 */
	announce(message: string): void {
		if (!this.el) return;
		this.tick = !this.tick;
		this.el.textContent = this.tick ? message : `${message}\u200B`;
	}
}
