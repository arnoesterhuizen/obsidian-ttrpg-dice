// The plugin-owned vertical notice stack, used on a tablet and a phone.
//
// Requirement IDs: B12 and RES-01 (every notice is visible, none hides
// another), RES-07 (duration 0 stays until tapped; a tap dismisses), Q42 (the
// stack may cover the sidebar toggle button), Q15a (no cap), REC-07 (a late
// timer or a second hide is harmless).
//
// Obsidian's own mobile notices form a pile that hides newer notices, so on
// mobile the plugin draws its own column instead. UNVERIFIED on a device:
// touch, layering against the sidebar drawer and keyboard, and the look under
// a theme. See docs/how-to/test-notice-stack-on-tablet.md.
//
// The text is set with `textContent`, never as markup. The container is
// removed on `detach`, which the plugin calls on unload.

import type { NoticeHandle } from "./notices";

export const NOTICE_STACK_CLASS = "ttrpg-notice-stack";
export const NOTICE_CLASS = "ttrpg-notice";

export class NoticeStack {
	private container: HTMLElement | null = null;
	private readonly timers = new Set<number>();

	constructor(private readonly doc: Document) {}

	/** Add a notice under the older ones. Duration 0 keeps it until tapped. */
	show(message: string, durationMs: number): NoticeHandle {
		const container = this.ensureContainer();
		const el = this.doc.createElement("div");
		el.className = NOTICE_CLASS;
		el.textContent = message;

		let timer: number | null = null;
		const hide = (): void => {
			if (timer !== null) {
				this.win().clearTimeout(timer);
				this.timers.delete(timer);
				timer = null;
			}
			el.remove();
		};
		el.addEventListener("click", hide);
		container.appendChild(el);

		if (durationMs > 0) {
			timer = this.win().setTimeout(hide, durationMs);
			this.timers.add(timer);
		}
		return { hide };
	}

	/** Remove the container and cancel every timer (unload). */
	detach(): void {
		for (const timer of this.timers) this.win().clearTimeout(timer);
		this.timers.clear();
		this.container?.remove();
		this.container = null;
	}

	private ensureContainer(): HTMLElement {
		if (this.container?.isConnected) return this.container;
		const el = this.doc.createElement("div");
		el.className = NOTICE_STACK_CLASS;
		this.doc.body.appendChild(el);
		this.container = el;
		return el;
	}

	private win(): Window {
		return this.doc.defaultView ?? window;
	}
}
