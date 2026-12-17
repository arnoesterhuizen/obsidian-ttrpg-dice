// The dice tray: an ItemView in the right sidebar.
//
// Requirement IDs: TRY-01 (typed formulas incl. kh kl dh dl, Enter rolls, an
// invalid formula shows an inline error, an unfinished one shows none), TRY-04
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

import { ItemView, type WorkspaceLeaf } from "obsidian";
import { rollTyped, type ActivateDeps } from "../interaction/activate";
import { renderHistory } from "./tray-render";

export const TRAY_VIEW_TYPE = "ttrpg-dice-tray";

export class TrayView extends ItemView {
	private inputEl: HTMLInputElement | null = null;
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
		const error = doc.createElement("div");
		error.className = "ttrpg-tray-error";
		error.setAttribute("role", "alert");
		const history = doc.createElement("div");
		history.className = "ttrpg-tray-history";
		this.contentEl.append(input, error, history);
		this.inputEl = input;
		this.errorEl = error;
		this.historyEl = history;

		this.registerDomEvent(input, "keydown", (evt) => {
			// Do not roll while an input method is composing text.
			if (evt.key === "Enter" && !evt.isComposing) this.rollInput();
		});

		// Pull: a formula left while this view was closed or deferred (no focus).
		const waiting = this.deps.pending.take();
		if (waiting !== null) input.value = waiting;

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
		this.errorEl = null;
		this.historyEl = null;
		return Promise.resolve();
	}

	/** Set the input text. Never focuses it. */
	setInputValue(formula: string): void {
		if (this.inputEl) this.inputEl.value = formula;
		this.showError("");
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
	}

	private renderHistoryList(): void {
		if (!this.historyEl) return;
		renderHistory(this.contentEl.ownerDocument, this.historyEl, this.deps.history.list());
	}
}
