// Live Preview editor extension: mark decorations for recognised formulas.
//
// Requirement IDs: ENV-01 (Live Preview only; Source mode stays plain), PE-01
// and INT-02 (marks only: no widget replacement and no document change, so
// selecting and editing work as before), REC-11, PE-05 (exclusions), REC-07
// (an error is isolated silently and the view keeps working).
//
// Visible ranges only, per line, with a digit pre-filter. Rebuild on document
// change, viewport change, syntax-tree change or mode flip; never on selection
// change (S2 Q2).
//
// UNVERIFIED: that the tree comparison fires after an async parse in
// Obsidian, and whether a mode toggle rebuilds or reuses the plugin (S2-T2).

import { syntaxTree } from "@codemirror/language";
import { RangeSetBuilder, type Extension } from "@codemirror/state";
import { Decoration, EditorView, ViewPlugin, type DecorationSet, type ViewUpdate } from "@codemirror/view";
import { createLivePreviewClick } from "./click";
import { isLivePreview, type LivePreviewDeps } from "./context";
import { markDecoration } from "./mark-decoration";
import { frontmatterLastLine, marksForRanges } from "./state-scan";

/** The marks are always built, visible or not: Live Preview must show them the moment the view switches. */
function build(view: EditorView): DecorationSet {
	if (!isLivePreview(view.state)) return Decoration.none;
	const builder = new RangeSetBuilder<Decoration>();
	const state = view.state;
	try {
		// Per-line isolation: one bad line never drops the others (REC-07).
		const marks = marksForRanges(state, view.visibleRanges, frontmatterLastLine(state.doc));
		for (const mark of marks) builder.add(mark.from, mark.to, markDecoration(mark));
	} catch {
		// REC-07: no marks for this build; the editor keeps working.
	}
	return builder.finish();
}

/** The extension to pass to `registerEditorExtension`. */
export function createLivePreviewExtension(deps: LivePreviewDeps): Extension {
	const plugin = ViewPlugin.fromClass(
		class {
			decorations: DecorationSet;

			constructor(private readonly view: EditorView) {
				deps.registry.add(view);
				this.decorations = build(view);
			}

			update(update: ViewUpdate): void {
				const modeChanged = isLivePreview(update.startState) !== isLivePreview(update.state);
				if (
					update.docChanged ||
					update.viewportChanged ||
					modeChanged ||
					syntaxTree(update.startState) !== syntaxTree(update.state)
				) {
					this.decorations = build(update.view);
				}
			}

			destroy(): void {
				deps.registry.remove(this.view);
			}
		},
		{ decorations: (value) => value.decorations },
	);
	return [plugin, createLivePreviewClick(deps)];
}
