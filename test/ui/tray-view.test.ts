// The tray view (TRY-01, RES-01, Q23, Q32 a). Obsidian's `ItemView` is a mock
// with a content element. These tests cannot show that Obsidian opens the
// sidebar or that a hidden leaf stays hidden: that needs the app.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import type { WorkspaceLeaf } from "obsidian";
import { AbstractInputSuggest } from "../mocks/obsidian";
import { ExampleSuggest } from "../../src/ui/example-suggest";
import type { ActivateDeps } from "../../src/interaction/activate";
import { RollEvents } from "../../src/roll/events";
import { RollHistory } from "../../src/roll/history";
import { PendingFormula } from "../../src/roll/pending";
import { TrayView } from "../../src/ui/tray-view";

// Obsidian adds these two helpers to every element. happy-dom has no such methods.
beforeAll(() => {
	Object.assign(HTMLElement.prototype, {
		empty(this: HTMLElement): void {
			this.textContent = "";
		},
		addClass(this: HTMLElement, name: string): void {
			this.classList.add(name);
		},
	});
});

const open: TrayView[] = [];

afterEach(() => {
	for (const view of open.splice(0)) {
		(view as unknown as { unload(): void }).unload();
		view.contentEl.remove();
	}
});

function make(): { deps: ActivateDeps; notices: string[] } {
	const notices: string[] = [];
	const deps: ActivateDeps = {
		history: new RollHistory(),
		pending: new PendingFormula(),
		events: new RollEvents(),
		notify: (message) => notices.push(message),
		announce: () => undefined,
	};
	return { deps, notices };
}

async function openView(deps: ActivateDeps): Promise<TrayView> {
	const view = new TrayView({} as WorkspaceLeaf, deps);
	document.body.appendChild(view.contentEl);
	await view.onOpen();
	open.push(view);
	return view;
}

function input(view: TrayView): HTMLInputElement {
	return view.contentEl.querySelector<HTMLInputElement>(".ttrpg-tray-input")!;
}

function error(view: TrayView): string {
	return view.contentEl.querySelector(".ttrpg-tray-error")!.textContent ?? "";
}

function entries(view: TrayView): number {
	return view.contentEl.querySelectorAll(".ttrpg-tray-entry").length;
}

function press(el: HTMLElement, key: string): void {
	el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
}

describe("TrayView typed formulas (TRY-01)", () => {
	it("Enter rolls the typed formula and shows one entry", async () => {
		const { deps } = make();
		const view = await openView(deps);
		input(view).value = "1d1+5";
		press(input(view), "Enter");
		expect(deps.history.list()).toHaveLength(1);
		expect(entries(view)).toBe(1);
		expect(view.contentEl.querySelector(".ttrpg-tray-entry-result")?.textContent).toBe("6");
		expect(error(view)).toBe("");
	});

	it("another key does not roll", async () => {
		const { deps } = make();
		const view = await openView(deps);
		input(view).value = "1d1+5";
		press(input(view), "a");
		expect(deps.history.list()).toHaveLength(0);
	});

	it("an invalid formula shows an error and adds no entry", async () => {
		const { deps } = make();
		const view = await openView(deps);
		input(view).value = "1d20 banana";
		press(input(view), "Enter");
		expect(error(view)).not.toBe("");
		expect(entries(view)).toBe(0);
	});

	it("an unfinished formula shows no error, adds no entry and keeps the text", async () => {
		const { deps } = make();
		const view = await openView(deps);
		input(view).value = "1d20+8+";
		press(input(view), "Enter");
		expect(error(view)).toBe("");
		expect(entries(view)).toBe(0);
		expect(input(view).value).toBe("1d20+8+");
	});

	it("an empty input rolls nothing", async () => {
		const { deps } = make();
		const view = await openView(deps);
		press(input(view), "Enter");
		expect(deps.history.list()).toHaveLength(0);
		expect(error(view)).toBe("");
	});

	it("shows a dropped die struck through", async () => {
		const { deps } = make();
		const view = await openView(deps);
		input(view).value = "2d1kh1";
		press(input(view), "Enter");
		expect(view.contentEl.querySelectorAll(".ttrpg-tray-dropped")).toHaveLength(1);
	});
});

function rollButton(view: TrayView): HTMLButtonElement {
	return view.contentEl.querySelector<HTMLButtonElement>(".ttrpg-tray-roll")!;
}

function clearButton(view: TrayView): HTMLButtonElement {
	return view.contentEl.querySelector<HTMLButtonElement>(".ttrpg-tray-clear")!;
}

function type(view: TrayView, text: string): void {
	input(view).value = text;
	input(view).dispatchEvent(new Event("input", { bubbles: true }));
}

describe("TrayView example list (TRY-01, B3)", () => {
	it("attaches the native input suggest to the input", async () => {
		const { deps } = make();
		AbstractInputSuggest.instances.length = 0;
		const view = await openView(deps);
		const attached = AbstractInputSuggest.instances.filter((s) => s.textInputEl === input(view));
		expect(attached).toHaveLength(1);
		expect(attached[0]).toBeInstanceOf(ExampleSuggest);
	});

	it("a formula from a note click does not focus the input", async () => {
		const { deps } = make();
		const view = await openView(deps);
		deps.pending.set("1d20+8+");
		expect(document.activeElement).not.toBe(input(view));
	});
});

describe("TrayView Roll and Clear buttons (TRY-01, B2)", () => {
	it("has a Roll button with an accessible name and an icon", async () => {
		const { deps } = make();
		const view = await openView(deps);
		expect(rollButton(view).getAttribute("aria-label")).toBe("Roll");
		expect(rollButton(view).getAttribute("data-icon")).not.toBeNull();
	});

	it("Roll rolls the typed formula once and adds one entry", async () => {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "1d1+5");
		rollButton(view).click();
		expect(deps.history.list()).toHaveLength(1);
		expect(entries(view)).toBe(1);
	});

	it("Roll with an empty input rolls nothing", async () => {
		const { deps } = make();
		const view = await openView(deps);
		rollButton(view).click();
		expect(deps.history.list()).toHaveLength(0);
	});

	it("shows no Clear button for an empty input and shows it once text is typed", async () => {
		const { deps } = make();
		const view = await openView(deps);
		expect(clearButton(view).hidden).toBe(true);
		type(view, "2");
		expect(clearButton(view).hidden).toBe(false);
		expect(clearButton(view).getAttribute("aria-label")).toBe("Clear");
		type(view, "");
		expect(clearButton(view).hidden).toBe(true);
	});

	it("shows the Clear button for a formula put in by a note click", async () => {
		const { deps } = make();
		const view = await openView(deps);
		deps.pending.set("1d20+8+");
		expect(clearButton(view).hidden).toBe(false);
	});

	it("shows the Clear button for a formula waiting when the view opens", async () => {
		const { deps } = make();
		deps.pending.set("2d6+");
		const view = await openView(deps);
		expect(clearButton(view).hidden).toBe(false);
	});

	it("Clear empties the input, hides itself, clears the error and rolls nothing", async () => {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "1d20 banana");
		press(input(view), "Enter");
		expect(error(view)).not.toBe("");
		clearButton(view).click();
		expect(input(view).value).toBe("");
		expect(clearButton(view).hidden).toBe(true);
		expect(error(view)).toBe("");
		expect(deps.history.list()).toHaveLength(0);
	});
});

describe("TrayView clears the input only after a successful typed roll (B5, O2)", () => {
	it("empties the input and hides Clear after a successful roll", async () => {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "2d6+3");
		press(input(view), "Enter");
		expect(deps.history.list()).toHaveLength(1);
		expect(input(view).value).toBe("");
		expect(clearButton(view).hidden).toBe(true);
	});

	it("empties the input after a successful roll with the Roll button", async () => {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "2d6+3");
		rollButton(view).click();
		expect(input(view).value).toBe("");
	});

	it("keeps the input after an unfinished formula", async () => {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "2d6+");
		press(input(view), "Enter");
		expect(input(view).value).toBe("2d6+");
		expect(clearButton(view).hidden).toBe(false);
		expect(deps.history.list()).toHaveLength(0);
	});

	it("keeps the input after an error and shows the error", async () => {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "1d20>14");
		rollButton(view).click();
		expect(input(view).value).toBe("1d20>14");
		expect(error(view)).not.toBe("");
		expect(deps.history.list()).toHaveLength(0);
	});
});

describe("TrayView log entry click (TRY-03, B4)", () => {
	async function withEntry(): Promise<{ view: TrayView; deps: ActivateDeps }> {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "1d1+5");
		press(input(view), "Enter");
		return { view, deps };
	}

	function entry(view: TrayView): HTMLElement {
		return view.contentEl.querySelector<HTMLElement>(".ttrpg-tray-entry")!;
	}

	it("a click on the entry fills the input with its formula and rolls nothing", async () => {
		const { view, deps } = await withEntry();
		type(view, "something else");
		entry(view).click();
		expect(input(view).value).toBe("1d1+5");
		expect(deps.history.list()).toHaveLength(1);
		expect(clearButton(view).hidden).toBe(false);
		expect(error(view)).toBe("");
	});

	it("a click on the result part of the entry fills the input too", async () => {
		const { view } = await withEntry();
		view.contentEl.querySelector<HTMLElement>(".ttrpg-tray-entry-result")!.click();
		expect(input(view).value).toBe("1d1+5");
	});

	it("Enter on the entry head fills the input", async () => {
		const { view } = await withEntry();
		const head = view.contentEl.querySelector<HTMLElement>(".ttrpg-tray-entry-head")!;
		expect(head.getAttribute("role")).toBe("button");
		expect(head.getAttribute("tabindex")).toBe("0");
		press(head, "Enter");
		expect(input(view).value).toBe("1d1+5");
	});

	it("does not move focus to the input", async () => {
		const { view } = await withEntry();
		entry(view).click();
		expect(document.activeElement).not.toBe(input(view));
	});

	it("a formula put back from the log and then rolled counts as a typed roll", async () => {
		const { view, deps } = await withEntry();
		entry(view).click();
		press(input(view), "Enter");
		expect(deps.history.list()).toHaveLength(2);
		expect(input(view).value).toBe("");
	});

	it("a click on the expandable dice line expands it and does not refill", async () => {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "15d1");
		press(input(view), "Enter");
		type(view, "keep me");
		const toggle = view.contentEl.querySelector<HTMLElement>(".ttrpg-tray-expandable")!;
		expect(toggle).not.toBeNull();
		toggle.click();
		expect(toggle.getAttribute("aria-expanded")).toBe("true");
		expect(input(view).value).toBe("keep me");
	});
});

describe("TrayView entry has no repeated formula line (RES-04, B1)", () => {
	it("shows the formula once, in the head, and no formula step line", async () => {
		const { deps } = make();
		const view = await openView(deps);
		type(view, "1d1+5");
		press(input(view), "Enter");
		expect(view.contentEl.querySelectorAll(".ttrpg-tray-entry-formula")).toHaveLength(1);
		expect(view.contentEl.querySelector(".ttrpg-tray-line-formula")).toBeNull();
		expect(view.contentEl.querySelector(".ttrpg-tray-line-result")).not.toBeNull();
	});
});

describe("TrayView history and the waiting formula (RES-01, Q23, Q32 a)", () => {
	it("shows entries newest first, with the older entry directly below", async () => {
		const { deps } = make();
		const view = await openView(deps);
		input(view).value = "1d1+1";
		press(input(view), "Enter");
		input(view).value = "1d1+2";
		press(input(view), "Enter");
		const formulas = [...view.contentEl.querySelectorAll(".ttrpg-tray-entry-formula")].map((el) => el.textContent);
		expect(formulas).toEqual(["1d1+2", "1d1+1"]);
	});

	it("shows entries that exist when the view opens", async () => {
		const { deps } = make();
		const first = await openView(deps);
		input(first).value = "1d1+3";
		press(input(first), "Enter");
		const second = await openView(deps);
		expect(entries(second)).toBe(1);
	});

	it("puts a formula left while the view was closed into the input, once", async () => {
		const { deps } = make();
		deps.pending.set("1d20+8+");
		const view = await openView(deps);
		expect(input(view).value).toBe("1d20+8+");
		expect(deps.pending.peek()).toBeNull();
	});

	it("puts a formula left while the view is open into the input without focus", async () => {
		const { deps } = make();
		const view = await openView(deps);
		deps.pending.set("2d6+");
		expect(input(view).value).toBe("2d6+");
		expect(document.activeElement).not.toBe(input(view));
		expect(deps.pending.peek()).toBeNull();
	});

	it("focusInput is the only call that moves focus to the input", async () => {
		const { deps } = make();
		const view = await openView(deps);
		expect(document.activeElement).not.toBe(input(view));
		view.focusInput();
		expect(document.activeElement).toBe(input(view));
	});
});
