// First run: the plugin starts with no `data.json` (or with data of a wrong
// shape), and a click on a recognised formula in Reading mode still rolls,
// shows a notice and records a history entry (RES-01, TRY-02, RES-07).
//
// The test runs the real `onload` against the `Plugin` stand-in in
// test/mocks/obsidian.ts, then runs the plugin's own post-processor and click
// listener on the test document.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
// The stand-in, imported by path so its test-only `shown` list is typed.
import { Notice } from "./mocks/obsidian";
import TtrpgDicePlugin from "../src/main";
import { domFrom } from "./helpers/dom";

/** The stand-in plugin surface that the test reads. */
interface Harness {
	postProcessors: Array<(el: HTMLElement) => unknown>;
	unload(): void;
	loadData(): Promise<unknown>;
	saveData(data: unknown): Promise<void>;
}

const saved: unknown[] = [];
let plugin: (TtrpgDicePlugin & Harness) | null = null;

beforeEach(() => {
	vi.useFakeTimers();
	(globalThis as { activeDocument?: Document }).activeDocument = document;
	Notice.shown = [];
	saved.length = 0;
});

afterEach(() => {
	plugin?.unload();
	plugin = null;
	document.body.replaceChildren();
	vi.useRealTimers();
});

async function start(data: () => Promise<unknown>): Promise<TtrpgDicePlugin & Harness> {
	const Ctor = TtrpgDicePlugin as unknown as new () => TtrpgDicePlugin & Harness;
	const p = new Ctor();
	p.loadData = data;
	p.saveData = (value: unknown) => {
		saved.push(JSON.parse(JSON.stringify(value)) as unknown);
		return Promise.resolve();
	};
	plugin = p;
	await p.onload();
	return p;
}

/** Render a note paragraph the way Reading mode would and run the plugin's post-processors. */
function render(p: Harness, html: string): HTMLElement {
	const el = domFrom(html);
	document.body.appendChild(el);
	for (const processor of p.postProcessors) processor(el);
	return el;
}

function clickFormula(el: HTMLElement): void {
	const span = el.querySelector<HTMLElement>("[data-ttrpg-roll]");
	expect(span, "the formula is wrapped").not.toBeNull();
	span?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
}

function lastSavedHistory(): Array<{ formula: string }> {
	const doc = saved[saved.length - 1] as { history?: Array<{ formula: string }> } | undefined;
	return doc?.history ?? [];
}

const FIRST_RUN_SHAPES: Array<[string, () => Promise<unknown>]> = [
	["loadData returns null (no data.json)", () => Promise.resolve(null)],
	["loadData returns undefined", () => Promise.resolve(undefined)],
	["loadData returns an empty object", () => Promise.resolve({})],
	["the history key is not a list", () => Promise.resolve({ history: { formula: "1d20" } })],
	["the history key is a list of wrong entries", () => Promise.resolve({ history: [1, "x", null] })],
	["loadData rejects", () => Promise.reject(new Error("disk"))],
];

describe("turned on from Settings: a click in the main window rolls", () => {
	// Obsidian 1.16.1 opens Settings in its own window and sets
	// `activeDocument` to that window's document while it is open. The user
	// turns the plugin on there, so `onload` runs with `activeDocument` not the
	// main window's document.
	it.each(FIRST_RUN_SHAPES)("%s", async (_name, data) => {
		(globalThis as { activeDocument?: Document }).activeDocument =
			document.implementation.createHTMLDocument("Settings");
		const p = await start(data);
		const el = render(p, "<p>+9 to hit</p>");
		clickFormula(el);

		expect(Notice.shown).toHaveLength(1);
		await vi.runAllTimersAsync();
		expect(lastSavedHistory().map((entry) => entry.formula)).toEqual(["1d20+9"]);
	});

	it("puts the live region in the main window", async () => {
		(globalThis as { activeDocument?: Document }).activeDocument =
			document.implementation.createHTMLDocument("Settings");
		await start(() => Promise.resolve(null));
		expect(document.querySelectorAll(".ttrpg-live-region")).toHaveLength(1);
	});

	it("leaves plain text in the main window when turned off from Settings", async () => {
		const p = await start(() => Promise.resolve(null));
		const el = render(p, "<p>+9 to hit</p>");
		(globalThis as { activeDocument?: Document }).activeDocument =
			document.implementation.createHTMLDocument("Settings");
		p.unload();
		plugin = null;
		expect(el.querySelectorAll(".ttrpg-roll")).toHaveLength(0);
		expect(el.textContent).toBe("+9 to hit");
	});

	it("stops rolling after unload", async () => {
		const p = await start(() => Promise.resolve(null));
		p.unload();
		plugin = null;
		// The stand-in keeps the processor, so a span still renders; only the
		// document listener is gone.
		const el = render(p, "<p>+9 to hit</p>");
		clickFormula(el);
		expect(Notice.shown).toHaveLength(0);
	});
});

describe("first run: a click on a formula rolls", () => {
	it.each(FIRST_RUN_SHAPES)("%s", async (_name, data) => {
		const p = await start(data);
		const el = render(p, "<p>+9 to hit</p>");
		clickFormula(el);

		// A notice shows one number from 10 to 29.
		expect(Notice.shown).toHaveLength(1);
		const total = Number(Notice.shown[0]?.message);
		expect(total).toBeGreaterThanOrEqual(10);
		expect(total).toBeLessThanOrEqual(29);

		// The roll is in the history, and the history is saved.
		await vi.runAllTimersAsync();
		expect(lastSavedHistory().map((entry) => entry.formula)).toEqual(["1d20+9"]);
	});
});
