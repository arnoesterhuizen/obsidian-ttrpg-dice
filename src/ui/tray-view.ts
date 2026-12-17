// The dice tray: an ItemView in the right sidebar.
//
// Requirement IDs: TRY-01 (typed formulas incl. kh kl dh dl, Enter or the Roll
// button rolls, a Clear button, the example list on focus, the input clears
// only after a successful typed roll, an invalid formula shows an inline
// error, an unfinished one shows none), TRY-03 (a click on a log entry fills
// the input), TRY-04
// and RES-04 (step lines and history; TRY-02 saves it, see data-store.ts), RES-01 and Q23,
// Q32 option A (a click fills the input WITHOUT revealing the view, changing
// the sidebar or taking keyboard focus), REC-05, REC-09, REC-12 (a partial fill
// puts the formula in the input and does not roll), INT-03 (keyboard).
//
// Pending-formula model (S5): the plugin holds `pending`. A loaded view
// subscribes and updates its input directly. A view that is not open reads
// `pending` once in `onOpen`, which also covers a deferred leaf (no view
// object exists until it is loaded). Nothing on the click path calls
// `getRightLeaf`, `ensureSideLeaf`, `revealLeaf`, `setViewState`,
// `loadIfDeferred` or `focus()`. Focus moves only in `focusInput`, which the
// "Open dice tray" command calls (RES-01 forbids it on a formula click only).
//
// UNVERIFIED on a device: that a hidden leaf stays unrevealed and unfocused
// (S47-4 to S47-6, S47-15).

import { ButtonComponent, ItemView, type WorkspaceLeaf } from "obsidian";
import { rollTyped, type ActivateDeps } from "../interaction/activate";
import { ExampleSuggest } from "./example-suggest";
import { renderHistory } from "./tray-render";

export const TRAY_VIEW_TYPE = "ttrpg-dice-tray";

export class TrayView extends ItemView {
	private inputEl: HTMLInputElement | null = null;
	private clearEl: HTMLButtonElement | null = null;
	private errorEl: HTMLElement | null = null;
	private historyEl: HTMLElement | null = null;

	constructor(
		leaf: WorkspaceLeaf,
		private readonly deps: ActivateDeps,
	) {
		super(leaf);
	}

	override getViewType(): string {
		return TRAY_VIEW_TYPE;
	}

	override getDisplayText(): string {
		return "Dice tray";
	}

	override getIcon(): string {
		return "dices";
	}

	override async onOpen(): Promise<void> {
		const doc = this.contentEl.ownerDocument;
		this.contentEl.empty();
		this.contentEl.addClass("ttrpg-tray");

		const input = doc.createElement("input");
		input.type = "text";
		input.className = "ttrpg-tray-input";
		input.placeholder = "Formula, for example 2d20kh+5";
		input.spellcheck = false;
		input.autocapitalize = "off";
		input.setAttribute("enterkeyhint", "go");
		input.setAttribute("aria-label", "Dice formula");
		const row = doc.createElement("div");
		row.className = "ttrpg-tray-input-row";
		row.appendChild(input);
		// Obsidian's own button component, as in its search box (B2). The Clear
		// button comes first in the DOM so that Tab reaches it before Roll.
		const clear = new ButtonComponent(row)
			.setIcon("x")
			.setTooltip("Clear")
			.setClass("clickable-icon")
			.setClass("ttrpg-tray-clear")
			.onClick(() => this.clearInput());
		clear.buttonEl.setAttribute("aria-label", "Clear");
		clear.buttonEl.hidden = true;
		const roll = new ButtonComponent(row)
			.setIcon("dices")
			.setTooltip("Roll")
			.setClass("clickable-icon")
			.setClass("ttrpg-tray-roll")
			.onClick(() => this.rollInput());
		roll.buttonEl.setAttribute("aria-label", "Roll");
		const error = doc.createElement("div");
		error.className = "ttrpg-tray-error";
		error.setAttribute("role", "alert");
		const history = doc.createElement("div");
		history.className = "ttrpg-tray-history";
		this.contentEl.append(row, error, history);
		this.inputEl = input;
		this.clearEl = clear.buttonEl;
		this.errorEl = error;
		this.historyEl = history;

		this.registerDomEvent(input, "keydown", (evt) => {
			// Do not roll while an input method is composing text.
			if (evt.key === "Enter" && !evt.isComposing) this.rollInput();
		});
		this.registerDomEvent(input, "input", () => this.updateClear());

		// The native example list (B3). It opens on focus of this input only.
		const suggest = new ExampleSuggest(this.app, input);
		this.register(() => suggest.close());

		// Pull: a formula left while this view was closed or deferred (no focus).
		const waiting = this.deps.pending.take();
		if (waiting !== null) input.value = waiting;
		this.updateClear();

		// Push: a formula left while this view is loaded (no reveal, no focus).
		this.register(
			this.deps.pending.subscribe((formula) => {
				this.setInputValue(formula);
				this.deps.pending.clear();
			}),
		);
		this.register(this.deps.events.subscribe(() => this.renderHistoryList()));
		this.renderHistoryList();
		return Promise.resolve();
	}

	override async onClose(): Promise<void> {
		this.inputEl = null;
		this.clearEl = null;
		this.errorEl = null;
		this.historyEl = null;
		return Promise.resolve();
	}

	/** Set the input text. Never focuses it. */
	setInputValue(formula: string): void {
		if (this.inputEl) this.inputEl.value = formula;
		this.updateClear();
		this.showError("");
	}

	/** Show the Clear button only while the input holds text (B2). */
	private updateClear(): void {
		if (this.clearEl) this.clearEl.hidden = (this.inputEl?.value ?? "") === "";
	}

	/** Empty the input and roll nothing (B2). An explicit action, so it takes focus. */
	private clearInput(): void {
		this.setInputValue("");
		this.inputEl?.focus();
	}

	/** Move focus to the input. Only the open command calls this. */
	focusInput(): void {
		this.inputEl?.focus();
	}

	private showError(message: string): void {
		if (this.errorEl) this.errorEl.textContent = message;
	}

	private rollInput(): void {
		const input = this.inputEl;
		if (!input) return;
		const formula = input.value.trim();
		if (formula === "") {
			this.showError("");
			return;
		}
		const outcome = rollTyped(formula, this.deps);
		// An unfinished formula (`partial`) shows no error (TRY-01).
		this.showError(outcome.kind === "error" ? outcome.message : "");
		// Clear the input only after a successful typed roll (B5, O2).
		if (outcome.kind === "rolled") this.setInputValue("");
	}

	private renderHistoryList(): void {
		if (!this.historyEl) return;
		renderHistory(this.contentEl.ownerDocument, this.historyEl, this.deps.history.list(), 50, (formula) =>
			this.setInputValue(formula),
		);
	}
}
