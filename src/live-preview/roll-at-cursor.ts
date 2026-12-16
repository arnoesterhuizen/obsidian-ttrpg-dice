// The editor command "Roll formula at cursor".
//
// Requirement IDs: INT-03 and Q38 option (a) (in Live Preview editable lines
// Enter and Space cannot activate a formula, so a command with a stable id,
// which the user can bind to a hotkey, rolls the formula under the caret),
// RES-01 (no tray focus), INT-02 (the document and caret are not changed),
// PE-02 (inert while recognition is off).
//
// Available only in Live Preview. With no formula at the caret nothing
// happens and nothing changes. The editor view is found through the registry
// of the extension, not through Obsidian's undocumented `editor.cm`.
//
// Command id: `roll-formula-at-cursor`. Never rename it after release.

import { MarkdownView, type Editor, type MarkdownFileInfo } from "obsidian";
import { isLivePreview, type LivePreviewDeps } from "./context";
import { markAtPosition } from "./state-scan";

export const ROLL_AT_CURSOR_ID = "roll-formula-at-cursor";

function container(ctx: MarkdownView | MarkdownFileInfo): HTMLElement | null {
	return ctx instanceof MarkdownView ? ctx.containerEl : null;
}

/** `editorCheckCallback` body. Returns whether the command is available (and ran, when not checking). */
export function rollAtCursor(
	checking: boolean,
	_editor: Editor,
	ctx: MarkdownView | MarkdownFileInfo,
	deps: LivePreviewDeps,
	onToken: (name: string) => void,
): boolean {
	if (!deps.isEnabled()) return false;
	const view = deps.registry.find(container(ctx));
	if (!view || !isLivePreview(view.state)) return false;
	const mark = markAtPosition(view.state, view.state.selection.main.head, onToken);
	if (!mark) return false;
	if (!checking) {
		try {
			deps.activate({ kind: mark.span.kind, tray: mark.span.tray }, "command");
		} catch (caught) {
			deps.log.pushError("command", mark.span.tray, caught);
		}
	}
	return true;
}
