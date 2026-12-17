// Shared pieces of the Live Preview path: dependencies, the view registry and
// the mode test.
//
// Requirement IDs: ENV-01 (Live Preview only; Source mode stays plain).

import type { EditorState } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import { editorLivePreviewField } from "obsidian";
import type { ActivateFn } from "../reading/click";

export interface LivePreviewDeps {
	activate: ActivateFn;
	registry: ViewRegistry;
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
