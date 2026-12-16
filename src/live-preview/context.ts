// Shared pieces of the Live Preview path: dependencies, the view registry and
// the mode test.
//
// Requirement IDs: ENV-01 (Live Preview only; Source mode stays plain), PE-02.

import type { EditorState } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import { editorInfoField, editorLivePreviewField } from "obsidian";
import type { LiveCounts } from "../diagnostics/counts";
import type { EventLog } from "../diagnostics/event-log";
import type { SeenTally } from "../diagnostics/seen";
import type { ActivateFn } from "../reading/click";

export interface LivePreviewDeps {
	isEnabled: () => boolean;
	activate: ActivateFn;
	log: EventLog;
	counts: LiveCounts;
	registry: ViewRegistry;
	/** PROTOTYPE-ONLY: the cumulative tally of marks drawn per section. */
	seen?: SeenTally;
	/** PROTOTYPE-ONLY: whether an editor is on screen; the default is `isEditorVisible`. Tests inject it. */
	isVisible?: (view: EditorView) => boolean;
}

/**
 * True when the editor has a box on screen. Obsidian keeps the source editor
 * of a note behind its Reading view; a hidden element has no client rects.
 * UNVERIFIED: that Obsidian hides it this way (T27 found a hidden source-view
 * editor in the DOM; how it is hidden was not read).
 */
export function isEditorVisible(view: EditorView): boolean {
	return view.dom.isConnected && view.dom.getClientRects().length > 0;
}

/** The path of the note an editor state belongs to, or null (PROTOTYPE-ONLY). */
export function notePathOf(state: EditorState): string | null {
	return state.field(editorInfoField, false)?.file?.path ?? null;
}

/** The live editor views, so a command can find the one it was run in. */
export class ViewRegistry {
	private readonly views = new Set<EditorView>();

	add(view: EditorView): void {
		this.views.add(view);
	}

	remove(view: EditorView): void {
		this.views.delete(view);
	}

	/** The view inside `container`, preferring the focused one. */
	find(container: HTMLElement | null): EditorView | null {
		const inside = [...this.views].filter((view) => !container || container.contains(view.dom));
		return inside.find((view) => view.hasFocus) ?? inside[0] ?? null;
	}
}

/** True only in Live Preview. `false` as the second argument avoids a throw where the field is absent. */
export function isLivePreview(state: EditorState): boolean {
	return state.field(editorLivePreviewField, false) === true;
}
