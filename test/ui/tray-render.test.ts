// Tray step lines and history (RES-04, Q29, TRY-04, INT-03).
import { describe, expect, it } from "vitest";
import { evaluate } from "../../src/core/evaluate";
import type { EvalOk } from "../../src/core/types";
import { RollHistory } from "../../src/roll/history";
import { renderEntry, renderHistory, renderTraceLine } from "../../src/ui/tray-render";
import { faces, scripted } from "../helpers/rng";

function ok(formula: string, rng: () => number): EvalOk {
	const result = evaluate(formula, { rng });
	if (result.status !== "ok") throw new Error(`not ok: ${formula}`);
	return result;
}

function fifteenD12(): EvalOk {
	return ok("15d12 + 75", faces(12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3));
}

describe("renderTraceLine", () => {
	it("builds the four lines for 15d12 + 75 with five values then an ellipsis", () => {
		const result = fifteenD12();
		const lines = result.lines.map((line) => renderTraceLine(document, line));
		expect(lines).toHaveLength(4);
		expect(lines.map((l) => l.className.split(" ")[1])).toEqual([
			"ttrpg-tray-line-formula",
			"ttrpg-tray-line-dice",
			"ttrpg-tray-line-sum",
			"ttrpg-tray-line-result",
		]);
		expect(lines[1]?.textContent).toBe("[1,2,3,4,5,...]+75");
		expect(lines[0]?.textContent).toBe("15d12 + 75");
	});

	it("shows a struck-through element for a dropped die", () => {
		const result = ok("2d20kh+5", faces(20, 7, 15));
		const diceLine = result.lines.find((l) => l.kind === "dice");
		expect(diceLine).toBeDefined();
		const el = renderTraceLine(document, diceLine!);
		const struck = el.querySelectorAll("s");
		expect(struck).toHaveLength(1);
		expect(struck[0]?.textContent).toBe("7");
		expect(el.textContent).toBe("[7,15]+5");
	});

	it("expands to every die on click and with Enter, and sets aria-expanded", () => {
		const result = fifteenD12();
		const diceLine = result.lines.find((l) => l.kind === "dice")!;
		const el = renderTraceLine(document, diceLine);
		expect(el.getAttribute("role")).toBe("button");
		expect(el.getAttribute("tabindex")).toBe("0");
		expect(el.getAttribute("aria-expanded")).toBe("false");
		el.click();
		expect(el.getAttribute("aria-expanded")).toBe("true");
		expect(el.textContent).toBe("[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3]+75");
		el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
		expect(el.getAttribute("aria-expanded")).toBe("false");
		expect(el.textContent).toBe("[1,2,3,4,5,...]+75");
	});

	it("is not a toggle when nothing was cut", () => {
		const result = ok("2d6+1", faces(6, 2, 3));
		const diceLine = result.lines.find((l) => l.kind === "dice")!;
		const el = renderTraceLine(document, diceLine);
		expect(el.hasAttribute("role")).toBe(false);
		expect(el.hasAttribute("tabindex")).toBe(false);
	});
});

describe("history", () => {
	it("renders newest first with the notice text and every step line", () => {
		const history = new RollHistory();
		const first = ok("1d20>=8", faces(20, 4));
		const second = ok("1d6", scripted([{ face: 5, sides: 6 }]));
		history.add(first.formula, first);
		history.add(second.formula, second);
		const container = document.createElement("div");
		renderHistory(document, container, history.list());
		const entries = container.querySelectorAll(".ttrpg-tray-entry");
		expect(entries).toHaveLength(2);
		expect(entries[0]?.querySelector(".ttrpg-tray-entry-formula")?.textContent).toBe("1d6");
		expect(entries[1]?.querySelector(".ttrpg-tray-entry-result")?.textContent).toBe("4 - failed");
		const stepLines = first.lines.filter((line) => line.kind !== "formula").length;
		expect(renderEntry(document, history.list()[1]!).querySelectorAll(".ttrpg-tray-line").length).toBe(stepLines);
	});

	it("skips the formula step line, because the head shows the formula (B1)", () => {
		const history = new RollHistory();
		const result = ok("1d20+5", faces(20, 7));
		expect(result.lines.some((line) => line.kind === "formula")).toBe(true);
		const entry = history.add(result.formula, result);
		const el = renderEntry(document, entry);
		expect(el.querySelector(".ttrpg-tray-line-formula")).toBeNull();
		expect(el.querySelectorAll(".ttrpg-tray-entry-formula")).toHaveLength(1);
		expect(el.querySelector(".ttrpg-tray-line-result")?.textContent).toBe("12");
	});

	it("draws an entry with Obsidian's search-result class next to the plugin class", () => {
		const history = new RollHistory();
		const result = ok("1d20+5", faces(20, 7));
		const el = renderEntry(document, history.add(result.formula, result));
		expect(el.classList.contains("search-result")).toBe(true);
		expect(el.classList.contains("ttrpg-tray-entry")).toBe(true);
	});

	it("is not interactive without a use callback", () => {
		const history = new RollHistory();
		const result = ok("1d6", faces(6, 3));
		const el = renderEntry(document, history.add(result.formula, result));
		expect(el.querySelector(".ttrpg-tray-entry-head")?.hasAttribute("role")).toBe(false);
	});

	it("calls the use callback with the formula on a click and on Enter or Space", () => {
		const history = new RollHistory();
		const result = ok("1d6", faces(6, 3));
		const used: string[] = [];
		const el = renderEntry(document, history.add(result.formula, result), (formula) => used.push(formula));
		el.click();
		const head = el.querySelector<HTMLElement>(".ttrpg-tray-entry-head")!;
		head.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
		head.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
		head.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true, cancelable: true }));
		expect(used).toEqual(["1d6", "1d6", "1d6"]);
		expect(head.getAttribute("aria-label")).toBe("Put formula 1d6 in the input");
	});

	it("limits the rendered entries", () => {
		const history = new RollHistory();
		const result = ok("1d6", faces(6, 3));
		for (let i = 0; i < 5; i += 1) history.add("1d6", result);
		const container = document.createElement("div");
		renderHistory(document, container, history.list(), 3);
		expect(container.querySelectorAll(".ttrpg-tray-entry")).toHaveLength(3);
	});
});
