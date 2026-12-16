// Click handling in Live Preview editable lines.
//
// Requirement IDs: INT-01 (a click on the text rolls; a drag that selects text
// does not), INT-02 and PE-01 (selecting and editing still work), Q39 option
// (a): roll on `click` and let the editor place the caret. No event
// interception: `domEventObservers` only, never `domEventHandlers`, no
// `preventDefault`, no `stopPropagation` (S2 Q1, Q7).
//
// The click is resolved by document position through the recogniser, never by
// `event.target` alone, because a marked range may be split into several
// elements. The target is used only as a guard that the click landed on a mark
// (so a click in empty space after a formula at the end of a line does not
// roll). `event.type` is used, not `instanceof MouseEvent`, for pop-out
// windows.
//
// UNVERIFIED (S47-17): the soft keyboard may open on every roll on a tablet.

import { EditorView } from "@codemirror/view";
import type { Extension } from "@codemirror/state";
import { markAtPosition } from "./state-scan";
import { isLivePreview, type LivePreviewDeps } from "./context";

export function createLivePreviewClick(deps: LivePreviewDeps, onToken: (name: string) => void): Extension {
	return EditorView.domEventObservers({
		click: (event, view) => {
			if (event.type !== "click") return;
			if (!deps.isEnabled() || !isLivePreview(view.state)) return;
			try {
				// INT-01: a drag-selection that ends on a formula does not roll.
				if (!view.state.selection.main.empty) return;
				const mouse = event as MouseEvent;
				const target = event.target as Element | null;
				if (!target || typeof target.closest !== "function" || !target.closest(".ttrpg-roll")) return;
				// A Reading-mode span inside a table widget is activated by the
				// document listener; do not roll a second time (review finding 2).
				if (target.closest("[data-ttrpg-roll]")) return;
				const pos = view.posAtCoords({ x: mouse.clientX, y: mouse.clientY }, false);
				const mark = markAtPosition(view.state, pos, onToken);
				if (!mark) return;
				deps.activate({ kind: mark.span.kind, tray: mark.span.tray }, "live-preview");
			} catch (caught) {
				deps.log.pushError("live-preview", "click", caught);
			}
		},
	});
}
