// The Live Preview extension (ENV-01, PE-02). Marks are built in Live Preview
// and only there; the plugin has no recognition switch.
import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { afterEach, describe, expect, it } from "vitest";
import { editorLivePreviewField } from "obsidian";
import { ViewRegistry, type LivePreviewDeps } from "../../src/live-preview/context";
import { createLivePreviewExtension } from "../../src/live-preview/extension";

const NOTE = ["## Section 1. A", "Deals 2d6 and 1d8.", "## Section 2. B", "Deals 3d4."].join("\n");

const views: EditorView[] = [];

afterEach(() => {
	for (const view of views.splice(0)) view.destroy();
});

function setup(livePreview: boolean): { view: EditorView; registry: ViewRegistry } {
	const registry = new ViewRegistry();
	const deps: LivePreviewDeps = { activate: () => undefined, registry };
	const state = EditorState.create({
		doc: NOTE,
		extensions: [editorLivePreviewField.init(() => livePreview), createLivePreviewExtension(deps)],
	});
	const view = new EditorView({ state, parent: document.body });
	views.push(view);
	return { view, registry };
}

/** The number of mark elements the editor drew. */
function marks(view: EditorView): number {
	return view.dom.querySelectorAll(".ttrpg-roll-lp").length;
}

describe("Live Preview extension", () => {
	it("draws a mark for every formula in Live Preview, with no setting to turn it off", () => {
		const { view } = setup(true);
		expect(marks(view)).toBe(3);
	});

	it("puts only the class on a mark, with no data attributes (the click uses the position)", () => {
		const { view } = setup(true);
		const mark = view.dom.querySelector(".ttrpg-roll-lp");
		expect(mark).not.toBeNull();
		expect(mark?.getAttributeNames().filter((name) => name.startsWith("data-ttrpg"))).toEqual([]);
	});

	it("draws no marks outside Live Preview (Source mode stays plain)", () => {
		const { view } = setup(false);
		expect(marks(view)).toBe(0);
	});

	it("registers the view and removes it on destroy", () => {
		const { view, registry } = setup(true);
		expect(registry.find(null)).toBe(view);
		views.splice(views.indexOf(view), 1);
		view.destroy();
		expect(registry.find(null)).toBeNull();
	});
});
