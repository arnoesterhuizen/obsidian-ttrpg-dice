// The example list under the tray input (TRY-01, backlog B3).
//
// This uses Obsidian's own `AbstractInputSuggest`, the native popover that
// the app shows under a text input on focus. The plugin does not draw its own
// list. A click on a note formula never focuses the input (RES-01, Q23), so it
// never opens this list. The list holds examples only, no history.
//
// UNVERIFIED in the app: that the popover opens on focus for an empty input.

import { AbstractInputSuggest, type App } from "obsidian";
import { matchExamples, type Example } from "./examples";

export class ExampleSuggest extends AbstractInputSuggest<Example> {
	constructor(
		app: App,
		private readonly inputEl: HTMLInputElement,
	) {
		super(app, inputEl);
	}

	protected override getSuggestions(query: string): Example[] {
		return matchExamples(query);
	}

	override renderSuggestion(example: Example, el: HTMLElement): void {
		const doc = el.ownerDocument;
		const formula = doc.createElement("span");
		formula.className = "ttrpg-example-formula";
		formula.textContent = example.formula;
		const hint = doc.createElement("span");
		hint.className = "ttrpg-example-hint";
		hint.textContent = example.hint;
		el.append(formula, hint);
	}

	override selectSuggestion(example: Example): void {
		this.setValue(example.formula);
		// `setValue` may not fire an input event. The buttons listen for one.
		this.inputEl.dispatchEvent(new Event("input", { bubbles: true }));
		this.close();
	}
}
