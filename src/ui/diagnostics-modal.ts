// The "Show spike diagnostics" modal.
//
// Requirement IDs: REC-07 (errors are shown here, not in the console; an error
// while building the report is shown as text), ENV-01 (counts per path).
// PROTOTYPE-ONLY: a test aid named in the spike brief (task 7).
//
// Command id: `show-spike-diagnostics`.

import { App, Modal, Notice } from "obsidian";

export const DIAGNOSTICS_COMMAND_ID = "show-spike-diagnostics";

export class DiagnosticsModal extends Modal {
	private text = "";
	private statusEl: HTMLElement | null = null;

	constructor(
		app: App,
		/** Builds the report text. May throw; the modal shows the error. */
		private readonly buildText: () => string,
	) {
		super(app);
	}

	override onOpen(): void {
		const { contentEl } = this;
		contentEl.empty();
		this.setTitle("TTRPG Dice diagnostics");
		try {
			this.text = this.buildText();
		} catch (caught) {
			this.text = `The report could not be built: ${caught instanceof Error ? caught.message : String(caught)}`;
		}
		const pre = contentEl.createEl("pre", { cls: "ttrpg-diagnostics-text" });
		pre.setText(this.text);
		const row = contentEl.createDiv({ cls: "ttrpg-diagnostics-actions" });
		const copy = row.createEl("button", { text: "Copy diagnostics", cls: "mod-cta" });
		this.statusEl = row.createSpan({ cls: "ttrpg-diagnostics-status" });
		this.statusEl.setAttribute("role", "status");
		// The button is removed with the modal, so no cleanup is needed.
		copy.addEventListener("click", () => {
			void this.copy();
		});
	}

	override onClose(): void {
		this.contentEl.empty();
	}

	private async copy(): Promise<void> {
		try {
			await activeWindow.navigator.clipboard.writeText(this.text);
			this.statusEl?.setText("Copied");
			new Notice("Diagnostics copied", 2000);
		} catch (caught) {
			// A failure is shown here, never swallowed (task 7).
			this.statusEl?.setText(`Copy failed: ${caught instanceof Error ? caught.message : String(caught)}`);
		}
	}
}
