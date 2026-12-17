import { StateField } from "@codemirror/state";

/**
 * Minimal stand-in for the `obsidian` package, which ships typings only and has
 * no runtime entry. Aliased in vitest.config.ts. Extend as tests need it.
 */
export class Plugin {}

export class PluginSettingTab {
	refreshDomState(): void {}
}

/** Notice stand-in that records what was shown and hidden. */
export class Notice {
	static shown: Notice[] = [];
	hidden = false;

	constructor(
		public message: string | DocumentFragment,
		public duration?: number,
	) {
		Notice.shown.push(this);
	}

	hide(): void {
		this.hidden = true;
	}

	setMessage(message: string | DocumentFragment): this {
		this.message = message;
		return this;
	}
}

export const Platform = {
	isMobile: false,
	isTablet: false,
	isDesktopApp: true,
};

export const apiVersion = "test";

/** View stand-in: a content element, DOM event wiring and recorded cleanups. */
export class ItemView {
	contentEl: HTMLElement = document.createElement("div");
	cleanups: Array<() => void> = [];

	constructor(public leaf?: unknown) {}

	registerDomEvent(el: EventTarget, type: string, callback: (evt: Event) => void): void {
		el.addEventListener(type, callback);
	}

	register(cleanup: () => void): void {
		this.cleanups.push(cleanup);
	}

	/** Run the recorded cleanups, as Obsidian does when a view unloads. */
	unload(): void {
		for (const cleanup of this.cleanups.splice(0)) cleanup();
	}
}
export class Modal {}
export class MarkdownView {}

/**
 * Real CodeMirror fields, as Obsidian provides them. A test sets the value
 * with `field.init(() => value)` when it builds an `EditorState`; without it
 * the state has the default (not Live Preview, no file).
 */
export const editorLivePreviewField = StateField.define<boolean>({
	create: () => false,
	update: (value) => value,
});
export const editorInfoField = StateField.define<{ file: { path: string } | null } | null>({
	create: () => null,
	update: (value) => value,
});
