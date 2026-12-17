// The plugin-owned vertical notice stack (B12, RES-01, RES-07, Q36 revised).
// happy-dom proves the DOM and timer behaviour. Touch, layering and the
// look on a tablet are UNVERIFIED and covered by the manual test guide.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NoticeStack } from "../../src/notify/notice-stack";

function notices(doc: Document): string[] {
	return Array.from(doc.querySelectorAll(".ttrpg-notice-stack .ttrpg-notice")).map((el) => el.textContent ?? "");
}

describe("NoticeStack", () => {
	let stack: NoticeStack;

	beforeEach(() => {
		vi.useFakeTimers();
		stack = new NoticeStack(document);
	});

	afterEach(() => {
		stack.detach();
		vi.useRealTimers();
	});

	it("shows three rapid notices at the same time, oldest first, none hidden", () => {
		stack.show("4", 5000);
		stack.show("7", 5000);
		stack.show("12", 5000);
		expect(notices(document)).toEqual(["4", "7", "12"]);
		expect(document.querySelectorAll(".ttrpg-notice-stack")).toHaveLength(1);
	});

	it("dismisses a notice on tap and leaves the others", () => {
		stack.show("4", 0);
		stack.show("7", 0);
		stack.show("12", 0);
		const second = document.querySelectorAll<HTMLElement>(".ttrpg-notice")[1];
		second?.click();
		expect(notices(document)).toEqual(["4", "12"]);
	});

	it("removes a timed notice after its duration and keeps the newer ones", () => {
		stack.show("4", 1000);
		vi.advanceTimersByTime(500);
		stack.show("7", 1000);
		vi.advanceTimersByTime(600);
		expect(notices(document)).toEqual(["7"]);
		vi.advanceTimersByTime(500);
		expect(notices(document)).toEqual([]);
	});

	it("keeps a duration 0 notice until it is tapped (RES-07)", () => {
		stack.show("4", 0);
		vi.advanceTimersByTime(10 * 60 * 1000);
		expect(notices(document)).toEqual(["4"]);
		document.querySelector<HTMLElement>(".ttrpg-notice")?.click();
		expect(notices(document)).toEqual([]);
	});

	it("hide() removes the notice and is harmless a second time (REC-07)", () => {
		const handle = stack.show("4", 0);
		handle.hide();
		expect(() => handle.hide()).not.toThrow();
		expect(notices(document)).toEqual([]);
	});

	it("a timer firing after a tap does nothing", () => {
		stack.show("4", 1000);
		document.querySelector<HTMLElement>(".ttrpg-notice")?.click();
		expect(() => vi.advanceTimersByTime(2000)).not.toThrow();
		expect(notices(document)).toEqual([]);
	});

	it("shows the message as text, never as markup", () => {
		stack.show("<b>4</b>", 0);
		expect(document.querySelector(".ttrpg-notice b")).toBeNull();
		expect(notices(document)).toEqual(["<b>4</b>"]);
	});

	it("has no cap: twelve notices all show (Q15a)", () => {
		for (let i = 0; i < 12; i++) stack.show(String(i), 0);
		expect(notices(document)).toHaveLength(12);
	});

	it("removes the container on unload", () => {
		stack.show("4", 1000);
		stack.detach();
		expect(document.querySelector(".ttrpg-notice-stack")).toBeNull();
		expect(() => vi.advanceTimersByTime(2000)).not.toThrow();
	});
});
