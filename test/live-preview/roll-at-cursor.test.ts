// The command "Roll formula at cursor" (INT-03, Q38 a). It is available only
// when the caret is inside a formula in Live Preview. It rolls once and never
// changes the document or the caret (INT-02).
import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { afterEach, describe, expect, it } from "vitest";
import { MarkdownView, editorLivePreviewField, type Editor, type WorkspaceLeaf } from "obsidian";
import { ViewRegistry, type LivePreviewDeps } from "../../src/live-preview/context";
import { createLivePreviewExtension } from "../../src/live-preview/extension";
import { ROLL_AT_CURSOR_ID, rollAtCursor } from "../../src/live-preview/roll-at-cursor";
import type { RollRequest } from "../../src/roll/roll-service";

const NOTE = "Deals 2d6 fire damage.";
/** Inside `2d6` (starts at 6). */
const INSIDE = 7;
/** Inside the word `Deals`. */
const OUTSIDE = 2;

const views: EditorView[] = [];

afterEach(() => {
	for (const view of views.splice(0)) view.destroy();
});

function setup(caret: number, livePreview = true) {
	const calls: RollRequest[] = [];
	const registry = new ViewRegistry();
	const deps: LivePreviewDeps = { activate: (request) => calls.push(request), registry };
	const state = EditorState.create({
		doc: NOTE,
		selection: { anchor: caret },
		extensions: [editorLivePreviewField.init(() => livePreview), createLivePreviewExtension(deps)],
	});
	const view = new EditorView({ state, parent: document.body });
	views.push(view);
	const ctx = Object.assign(new MarkdownView({} as WorkspaceLeaf), { containerEl: document.body });
	return { view, deps, calls, ctx };
}

const editor = {} as Editor;

describe("rollAtCursor", () => {
	it("has a stable command id", () => {
		expect(ROLL_AT_CURSOR_ID).toBe("roll-formula-at-cursor");
	});

	it("is available and does not roll while the palette only checks", () => {
		const { deps, calls, ctx } = setup(INSIDE);
		expect(rollAtCursor(true, editor, ctx, deps)).toBe(true);
		expect(calls).toHaveLength(0);
	});

	it("rolls the formula under the caret once when it runs", () => {
		const { deps, calls, ctx } = setup(INSIDE);
		expect(rollAtCursor(false, editor, ctx, deps)).toBe(true);
		expect(calls).toHaveLength(1);
		expect(calls[0]?.tray).toBe("2d6");
	});

	it("is not available when the caret is outside a formula, and rolls nothing", () => {
		const { deps, calls, ctx } = setup(OUTSIDE);
		expect(rollAtCursor(true, editor, ctx, deps)).toBe(false);
		expect(rollAtCursor(false, editor, ctx, deps)).toBe(false);
		expect(calls).toHaveLength(0);
	});

	it("is not available outside Live Preview", () => {
		const { deps, calls, ctx } = setup(INSIDE, false);
		expect(rollAtCursor(false, editor, ctx, deps)).toBe(false);
		expect(calls).toHaveLength(0);
	});

	it("leaves the document and the caret unchanged", () => {
		const { view, deps, ctx } = setup(INSIDE);
		rollAtCursor(false, editor, ctx, deps);
		expect(view.state.doc.toString()).toBe(NOTE);
		expect(view.state.selection.main.head).toBe(INSIDE);
	});

	it("is not available for a view that is not in the registry", () => {
		const { deps, ctx, view } = setup(INSIDE);
		views.splice(views.indexOf(view), 1);
		view.destroy();
		expect(rollAtCursor(false, editor, ctx, deps)).toBe(false);
	});
});
