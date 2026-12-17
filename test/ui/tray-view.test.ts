// The tray view (TRY-01, RES-01, Q23, Q32 a). Obsidian's `ItemView` is a mock
// with a content element. These tests cannot show that Obsidian opens the
// sidebar or that a hidden leaf stays hidden: that needs the app.
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import type { WorkspaceLeaf } from "obsidian";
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
