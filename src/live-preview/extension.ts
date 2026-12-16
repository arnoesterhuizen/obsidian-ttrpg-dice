// Live Preview editor extension: mark decorations for recognised formulas.
//
// Requirement IDs: ENV-01 (Live Preview only; Source mode stays plain), PE-01
// and INT-02 (marks only: no widget replacement and no document change, so
// selecting and editing work as before), REC-11, PE-05 (exclusions), REC-07
// (an error is recorded and the view keeps working), PE-02 (no marks while
// recognition is off).
//
// Visible ranges only, per line, with a digit pre-filter. Rebuild on document
// change, viewport change, syntax-tree change, mode flip or a settings flip;
// never on selection change (S2 Q2).
//
// UNVERIFIED: that the tree comparison fires after an async parse in
// Obsidian, and whether a mode toggle rebuilds or reuses the plugin (S2-T2).

import { syntaxTree } from "@codemirror/language";
import { RangeSetBuilder, type EditorState, type Extension } from "@codemirror/state";
import { Decoration, EditorView, ViewPlugin, type DecorationSet, type ViewUpdate } from "@codemirror/view";
import { recordLiveMarks } from "../diagnostics/seen";
import { createSectionLocator } from "../diagnostics/snapshot";
import { createLivePreviewClick } from "./click";
import { isEditorVisible, isLivePreview, notePathOf, type LivePreviewDeps } from "./context";
import type { LineMark } from "./line-scan";
import { markDecoration } from "./mark-decoration";
import { frontmatterLastLine, marksForRanges } from "./state-scan";

/** PROTOTYPE-ONLY: tally the marks of this build per section; never affects the marks. */
function recordSeen(state: EditorState, deps: LivePreviewDeps, marks: readonly LineMark[]): void {
	if (!deps.seen || marks.length === 0) return;
	try {
		const notePath = notePathOf(state);
		if (notePath !== null) recordLiveMarks(deps.seen, notePath, createSectionLocator(state.doc), marks);
	} catch {
		// A test aid must not break the editor.
	}
}

/** Whether the tally may count this editor's marks: only an editor on screen (PROTOTYPE-ONLY). */
function visibleForTally(view: EditorView, deps: LivePreviewDeps): boolean {
	try {
		return (deps.isVisible ?? isEditorVisible)(view);
	} catch {
		return false;
	}
}

interface Built {
	decorations: DecorationSet;
	/** The marks of this build, for the tally. */
	marks: readonly LineMark[];
	/** True once the tally holds these marks. */
	tallied: boolean;
}

/**
 * The marks are always built, visible or not: Live Preview must show them the
 * moment the view switches, and a hidden editor may get no update then. Only
 * the tally waits for the editor to be on screen.
 */
function build(view: EditorView, deps: LivePreviewDeps, onToken: (name: string) => void): Built {
	if (!deps.isEnabled() || !isLivePreview(view.state)) {
		deps.counts.set(0);
		return { decorations: Decoration.none, marks: [], tallied: true };
	}
	const builder = new RangeSetBuilder<Decoration>();
	const state = view.state;
	let count = 0;
	let marks: LineMark[] = [];
	try {
		// Per-line isolation: one bad line never drops the others (REC-07).
		marks = marksForRanges(state, view.visibleRanges, frontmatterLastLine(state.doc), onToken, (line, caught) =>
			deps.log.pushError("live-preview", `marks for line ${line}`, caught),
		);
		for (const mark of marks) {
			builder.add(mark.from, mark.to, markDecoration(mark));
			count += 1;
		}
	} catch (caught) {
		deps.log.pushError("live-preview", "build marks", caught);
	}
	deps.counts.set(count);
	const tallied = marks.length === 0 || visibleForTally(view, deps);
	if (tallied) recordSeen(state, deps, marks);
	return { decorations: builder.finish(), marks, tallied };
}

/** Tally the marks of the last build once the editor is on screen (an editor built while hidden). */
function tallyWhenShown(built: Built, view: EditorView, deps: LivePreviewDeps): Built {
	if (built.tallied || !visibleForTally(view, deps)) return built;
	recordSeen(view.state, deps, built.marks);
	return { ...built, tallied: true };
}

/** The extension to pass to `registerEditorExtension`. */
export function createLivePreviewExtension(deps: LivePreviewDeps, onToken: (name: string) => void): Extension {
	const plugin = ViewPlugin.fromClass(
		class {
			decorations: DecorationSet;
			private built: Built;
			private enabled: boolean;

			constructor(private readonly view: EditorView) {
				deps.registry.add(view);
				this.enabled = deps.isEnabled();
				this.built = build(view, deps, onToken);
				this.decorations = this.built.decorations;
			}

			update(update: ViewUpdate): void {
				const enabled = deps.isEnabled();
				const modeChanged = isLivePreview(update.startState) !== isLivePreview(update.state);
				if (
					update.docChanged ||
					update.viewportChanged ||
					modeChanged ||
					enabled !== this.enabled ||
					syntaxTree(update.startState) !== syntaxTree(update.state)
				) {
					this.enabled = enabled;
					this.built = build(update.view, deps, onToken);
					this.decorations = this.built.decorations;
				} else {
					this.built = tallyWhenShown(this.built, update.view, deps);
				}
			}

			destroy(): void {
				deps.registry.remove(this.view);
			}
		},
		{ decorations: (value) => value.decorations },
	);
	return [plugin, createLivePreviewClick(deps, onToken)];
}
