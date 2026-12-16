// The Live Preview extension and the cumulative tally (ENV-01, REC-07).
// PROTOTYPE-ONLY test aid. The T76 run of 2026-12-16 counted `live-preview`
// marks in Sections 1 and 2 during a Reading pass: the editor Obsidian keeps
// behind the Reading view ran the extension. The tally must skip an editor
// that is not visible, and an editor that is not in Live Preview.
import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { afterEach, describe, expect, it } from "vitest";
import { editorInfoField, editorLivePreviewField, type MarkdownFileInfo } from "obsidian";
import { LiveCounts } from "../../src/diagnostics/counts";
import { EventLog } from "../../src/diagnostics/event-log";
import { SeenTally } from "../../src/diagnostics/seen";
import { isEditorVisible, ViewRegistry, type LivePreviewDeps } from "../../src/live-preview/context";
import { createLivePreviewExtension } from "../../src/live-preview/extension";

const NOTE = ["## Section 1. A", "Deals 2d6 and 1d8.", "## Section 2. B", "Deals 3d4."].join("\n");

const views: EditorView[] = [];

afterEach(() => {
	for (const view of views.splice(0)) view.destroy();
});

interface Setup {
	seen: SeenTally;
	counts: LiveCounts;
	visible: { value: boolean };
	view: EditorView;
}

function setup(options: { livePreview: boolean; visible: boolean; path?: string | null }): Setup {
	const seen = new SeenTally();
	const counts = new LiveCounts();
	const visible = { value: options.visible };
	const deps: LivePreviewDeps = {
		isEnabled: () => true,
		activate: () => undefined,
		log: new EventLog(),
		counts,
		registry: new ViewRegistry(),
		seen,
		isVisible: () => visible.value,
	};
	const path = options.path === undefined ? "note.md" : options.path;
	const state = EditorState.create({
		doc: NOTE,
		extensions: [
			editorLivePreviewField.init(() => options.livePreview),
			// The mock field holds only what the extension reads: `file.path`.
			editorInfoField.init(() => (path === null ? { file: null } : { file: { path } }) as unknown as MarkdownFileInfo),
			createLivePreviewExtension(deps, () => undefined),
		],
	});
	const view = new EditorView({ state, parent: document.body });
	views.push(view);
	return { seen, counts, visible, view };
}

describe("isEditorVisible", () => {
	// happy-dom has no layout, so the browser's answers are modelled: a hidden
	// (`display: none`) or detached element has no client rects.
	const viewWith = (isConnected: boolean, rects: number): EditorView =>
		({ dom: { isConnected, getClientRects: () => new Array<unknown>(rects) } }) as unknown as EditorView;

	it("is true only for a connected element that has a box", () => {
		expect(isEditorVisible(viewWith(true, 1))).toBe(true);
		expect(isEditorVisible(viewWith(true, 0))).toBe(false);
		expect(isEditorVisible(viewWith(false, 1))).toBe(false);
	});
});

describe("Live Preview tally and visibility", () => {
	it("records the marks of a visible Live Preview editor, once each", () => {
		const { seen, counts, view } = setup({ livePreview: true, visible: true });
		// Guard: the editor really built marks here, or the other tests prove nothing.
		expect(counts.get()).toBe(3);
		expect(seen.toJSON()).toEqual({ "note.md": { "Section 1": { "live-preview": 2 }, "Section 2": { "live-preview": 1 } } });
		// A second build of the same document adds nothing (a no-op change rebuilds).
		view.dispatch({ changes: { from: view.state.doc.length, insert: " " } });
		expect(seen.totals("note.md")).toEqual({ sections: 2, spans: 3 });
	});

	it("records nothing for an editor that is not visible (the editor behind the Reading view)", () => {
		const { seen } = setup({ livePreview: true, visible: false });
		expect(seen.toJSON()).toEqual({});
	});

	it("records nothing in Source mode, visible or not", () => {
		const { seen, counts } = setup({ livePreview: false, visible: true });
		expect(counts.get()).toBe(0);
		expect(seen.toJSON()).toEqual({});
	});

	it("records the marks when a hidden editor becomes visible, and does not double count them", () => {
		const { seen, visible, view } = setup({ livePreview: true, visible: false });
		expect(seen.toJSON()).toEqual({});
		visible.value = true;
		// Any update after it was shown (the editor reports one when its element gets a size).
		view.dispatch({ selection: { anchor: 1 } });
		expect(seen.totals("note.md")).toEqual({ sections: 2, spans: 3 });
		view.dispatch({ selection: { anchor: 2 } });
		expect(seen.totals("note.md")).toEqual({ sections: 2, spans: 3 });
	});

	it("does not record an editor with no note path", () => {
		const { seen } = setup({ livePreview: true, visible: true, path: null });
		expect(seen.toJSON()).toEqual({});
	});
});
