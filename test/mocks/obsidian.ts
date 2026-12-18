import { StateField } from "@codemirror/state";

/**
 * Minimal stand-in for the `obsidian` package, which ships typings only and has
 * no runtime entry. Aliased in vitest.config.ts. Extend as tests need it.
 */
type Cleanup = () => unknown;

/**
 * The part of `Plugin` that `onload` uses. It records every registration so a
 * test can run the plugin's own handlers, and runs the cleanups on `unload`.
 */
export class Plugin {
	app: {
		workspace: {
			on: (name: string, callback: (...args: unknown[]) => unknown) => { name: string };
			iterateAllLeaves: (callback: (leaf: unknown) => unknown) => void;
		};
	} = {
		workspace: {
			on: (name) => ({ name }),
			iterateAllLeaves: () => undefined,
		},
	};
	cleanups: Cleanup[] = [];
	postProcessors: Array<(el: HTMLElement) => unknown> = [];
	editorExtensions: unknown[] = [];
	views = new Map<string, (leaf: unknown) => unknown>();
	commands: Array<{ id: string }> = [];
	settingTabs: unknown[] = [];

	loadData(): Promise<unknown> {
		return Promise.resolve(null);
	}
	saveData(_data: unknown): Promise<void> {
		return Promise.resolve();
	}
	register(cleanup: Cleanup): void {
		this.cleanups.push(cleanup);
	}
	registerDomEvent(target: EventTarget, type: string, callback: (evt: Event) => unknown): void {
		target.addEventListener(type, callback);
		this.cleanups.push(() => target.removeEventListener(type, callback));
	}
	registerEvent(_ref: unknown): void {}
	registerView(type: string, factory: (leaf: unknown) => unknown): void {
		this.views.set(type, factory);
	}
	addCommand(command: { id: string }): void {
		this.commands.push(command);
	}
	registerMarkdownPostProcessor(processor: (el: HTMLElement) => unknown): void {
		this.postProcessors.push(processor);
	}
	registerEditorExtension(extension: unknown): void {
		this.editorExtensions.push(extension);
	}
	addSettingTab(tab: unknown): void {
		this.settingTabs.push(tab);
	}
	unload(): void {
		for (const cleanup of this.cleanups.splice(0).reverse()) cleanup();
	}
}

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
	app: unknown = {};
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

/**
 * Search box stand-in, as Obsidian builds it: a `search-input-container` div
 * holding the input and a `search-input-clear-button` div. A click on the
 * clear button empties the input, calls the change callback and focuses the
 * input. Whether the button is drawn inside the box, and hidden for an empty
 * input, is Obsidian's CSS (`:placeholder-shown`): happy-dom cannot show that.
 */
export class SearchComponent {
	static instances: SearchComponent[] = [];
	containerEl: HTMLDivElement;
	inputEl: HTMLInputElement;
	clearButtonEl: HTMLDivElement;
	private changeCallback: ((value: string) => unknown) | null = null;

	constructor(parent: HTMLElement) {
		const doc = parent.ownerDocument;
		this.containerEl = doc.createElement("div");
		this.containerEl.className = "search-input-container";
		this.inputEl = doc.createElement("input");
		this.inputEl.type = "search";
		this.clearButtonEl = doc.createElement("div");
		this.clearButtonEl.className = "search-input-clear-button";
		this.clearButtonEl.setAttribute("aria-label", "Clear search");
		this.containerEl.append(this.inputEl, this.clearButtonEl);
		parent.appendChild(this.containerEl);
		this.inputEl.addEventListener("input", () => this.onChanged());
		this.clearButtonEl.addEventListener("click", () => {
			this.setValue("");
			this.inputEl.focus();
		});
		SearchComponent.instances.push(this);
	}

	setPlaceholder(placeholder: string): this {
		this.inputEl.placeholder = placeholder;
		return this;
	}

	setValue(value: string): this {
		this.inputEl.value = value;
		this.onChanged();
		return this;
	}

	getValue(): string {
		return this.inputEl.value;
	}

	onChange(callback: (value: string) => unknown): this {
		this.changeCallback = callback;
		return this;
	}

	onChanged(): void {
		this.changeCallback?.(this.inputEl.value);
	}
}

/** Icon stand-in: records the icon id on the element, draws nothing. */
export function setIcon(parent: HTMLElement, iconId: string): void {
	parent.setAttribute("data-icon", iconId);
}

/**
 * Button stand-in. The real component creates a `<button>` in the container.
 * It records the icon, class and tooltip as attributes the tests can read.
 */
export class ButtonComponent {
	buttonEl: HTMLButtonElement;

	constructor(containerEl: HTMLElement) {
		this.buttonEl = containerEl.ownerDocument.createElement("button");
		this.buttonEl.type = "button";
		containerEl.appendChild(this.buttonEl);
	}

	setIcon(icon: string): this {
		setIcon(this.buttonEl, icon);
		return this;
	}

	setClass(cls: string): this {
		this.buttonEl.classList.add(cls);
		return this;
	}

	setTooltip(tooltip: string): this {
		this.buttonEl.setAttribute("data-tooltip", tooltip);
		return this;
	}

	setButtonText(text: string): this {
		this.buttonEl.textContent = text;
		return this;
	}

	onClick(callback: (evt: MouseEvent) => unknown): this {
		this.buttonEl.addEventListener("click", (evt) => {
			callback(evt);
		});
		return this;
	}
}

/**
 * Native input suggest stand-in. The real one opens a popover on focus and on
 * input and calls `getSuggestions`. The mock opens nothing. It records every
 * instance so a test can find the suggest that a view attached to its input.
 */
export abstract class AbstractInputSuggest<T> {
	static instances: Array<AbstractInputSuggest<unknown>> = [];
	limit = 100;
	closed = 0;

	constructor(
		public app: unknown,
		public textInputEl: HTMLInputElement | HTMLDivElement,
	) {
		AbstractInputSuggest.instances.push(this);
	}

	setValue(value: string): void {
		(this.textInputEl as HTMLInputElement).value = value;
	}

	getValue(): string {
		return (this.textInputEl as HTMLInputElement).value;
	}

	close(): void {
		this.closed += 1;
	}

	protected abstract getSuggestions(query: string): T[] | Promise<T[]>;
	abstract renderSuggestion(value: T, el: HTMLElement): void;
	abstract selectSuggestion(value: T, evt: MouseEvent | KeyboardEvent): void;
}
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
