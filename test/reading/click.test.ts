// Delegated click and keyboard activation (INT-01, INT-03, RES-01).
import { afterEach, describe, expect, it } from "vitest";
import { EventLog } from "../../src/diagnostics/event-log";
import { handleClick, handleKeydown } from "../../src/reading/click";
import { processElement } from "../../src/reading/post-processor";
import { createIdGenerator } from "../../src/reading/wrap";
import { domFrom } from "../helpers/dom";
import type { RollRequest } from "../../src/roll/roll-service";

function setup(html: string): { el: HTMLElement; calls: Array<{ request: RollRequest; path: string }> } {
	const el = domFrom(html);
	document.body.appendChild(el);
	processElement(el, { isEnabled: () => true, log: new EventLog(), nextId: createIdGenerator() });
	return { el, calls: [] };
}

afterEach(() => {
	document.body.innerHTML = "";
	window.getSelection()?.removeAllRanges();
});

function press(target: Element, key: string): KeyboardEvent {
	const evt = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
	target.dispatchEvent(evt);
	return evt;
}

describe("handleClick", () => {
	it("activates the span under the click", () => {
		const { el, calls } = setup("<p>Deals 2d6 damage.</p>");
		const span = el.querySelector(".ttrpg-roll") as HTMLElement;
		span.addEventListener("click", (evt) => {
			handleClick(evt, (request, path) => calls.push({ request, path }));
		});
		span.click();
		expect(calls).toEqual([{ request: { kind: "roll", tray: "2d6" }, path: "reading" }]);
	});

	it("reports table cells as their own path", () => {
		const { el, calls } = setup("<table><tbody><tr><td>2d6</td></tr></tbody></table>");
		const span = el.querySelector(".ttrpg-roll") as HTMLElement;
		span.addEventListener("click", (evt) => {
			handleClick(evt, (request, path) => calls.push({ request, path }));
		});
		span.click();
		expect(calls[0]?.path).toBe("post-processor-cell");
	});

	it("does not roll when text is selected", () => {
		const { el, calls } = setup("<p>Deals 2d6 damage.</p>");
		const span = el.querySelector(".ttrpg-roll") as HTMLElement;
		const range = document.createRange();
		range.selectNodeContents(el.querySelector("p") as HTMLElement);
		window.getSelection()?.removeAllRanges();
		window.getSelection()?.addRange(range);
		span.addEventListener("click", (evt) => {
			handleClick(evt, (request, path) => calls.push({ request, path }));
		});
		span.click();
		expect(calls).toEqual([]);
	});

	it("passes a partial fill through unchanged", () => {
		const { el, calls } = setup("<p>a successful DC 15 plus your modifier</p>");
		const span = el.querySelector(".ttrpg-roll") as HTMLElement;
		span.addEventListener("click", (evt) => {
			handleClick(evt, (request, path) => calls.push({ request, path }));
		});
		span.click();
		expect(calls[0]?.request.kind).toBe("partial-fill");
	});
});

describe("delegation", () => {
	it("a click on text inside a wrapped span reaches one document listener (no listener per span)", () => {
		const { el, calls } = setup("<p>Deals <strong>2d6</strong> + 3 damage.</p>");
		const listener = (evt: Event): void => {
			handleClick(evt, (request, path) => calls.push({ request, path }));
		};
		document.addEventListener("click", listener);
		try {
			(el.querySelector("strong .ttrpg-roll") as HTMLElement).click();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.request.tray).toBe("2d6 + 3");
			(el.querySelector("p") as HTMLElement).click();
			expect(calls).toHaveLength(1);
		} finally {
			document.removeEventListener("click", listener);
		}
	});
});

describe("handleKeydown", () => {
	it("rolls on Enter and Space and prevents the default", () => {
		const { el, calls } = setup("<p>Deals 2d6 damage.</p>");
		const span = el.querySelector(".ttrpg-roll") as HTMLElement;
		span.addEventListener("keydown", (evt) => {
			handleKeydown(evt, (request, path) => calls.push({ request, path }));
		});
		expect(press(span, "Enter").defaultPrevented).toBe(true);
		expect(press(span, " ").defaultPrevented).toBe(true);
		expect(press(span, "a").defaultPrevented).toBe(false);
		expect(calls).toHaveLength(2);
	});
});
