// Reading mode post-processor (ENV-01, PE-01, PE-02, PE-04, REC-07, REC-11,
// TBL-01, Q30, Q33, RES-05, INT-03).
import { describe, expect, it } from "vitest";
import { EventLog } from "../../src/diagnostics/event-log";
import { processElement, type ReadingDeps } from "../../src/reading/post-processor";
import { createIdGenerator } from "../../src/reading/wrap";
import { domFrom } from "../helpers/dom";

const make = domFrom;

function deps(overrides: Partial<ReadingDeps> = {}): ReadingDeps {
	return { isEnabled: () => true, log: new EventLog(), nextId: createIdGenerator(), ...overrides };
}

/** The visible text of every wrapped group, one entry per match id. */
function groups(el: HTMLElement): string[] {
	const byId = new Map<string, string>();
	el.querySelectorAll<HTMLElement>("[data-ttrpg-roll]").forEach((s) => {
		const id = s.getAttribute("data-ttrpg-roll") ?? "";
		byId.set(id, (byId.get(id) ?? "") + (s.textContent ?? ""));
	});
	return [...byId.values()];
}

function run(html: string, d: ReadingDeps = deps()): { el: HTMLElement; before: string } {
	const el = make(html);
	const before = el.textContent ?? "";
	processElement(el, d);
	return { el, before };
}

describe("processElement: text is never changed (PE-01)", () => {
	const cases = [
		"<p><em>Melee Weapon Attack</em>: +2 to hit, reach 5 ft.</p>",
		'<p><a href="#">Dexterity</a> +5, <a href="#">Wisdom</a> +6</p>',
		"<p><strong>1d6</strong> + 3 damage</p>",
		"<table><tbody><tr><td>Mod</td><td>+6</td></tr><tr><td>Save</td><td>+6</td></tr></tbody></table>",
		"<h2>Fireball 8d6</h2>",
		"<p>a<code>1d6</code>b 2d8<br>3d4</p>",
	];
	it.each(cases)("textContent is identical before and after: %s", (html) => {
		const { el, before } = run(html);
		expect(el.textContent).toBe(before);
	});
});

describe("processElement: recognition in the DOM", () => {
	it("wraps a formula and gives it button semantics without an aria-label", () => {
		const { el } = run("<p>Deals 2d6 damage.</p>");
		const span = el.querySelector<HTMLElement>("span.ttrpg-roll");
		expect(span?.textContent).toBe("2d6");
		expect(span?.getAttribute("role")).toBe("button");
		expect(span?.getAttribute("tabindex")).toBe("0");
		expect(span?.hasAttribute("aria-label")).toBe(false);
		expect(span?.getAttribute("data-ttrpg-kind")).toBe("roll");
		expect(span?.getAttribute("data-ttrpg-tray")).toBe("2d6");
	});

	it("reads a cue across elements and wraps only the number", () => {
		const { el } = run("<p><em>Melee Weapon Attack</em>: +2 to hit, reach 5 ft.</p>");
		expect(groups(el)).toHaveLength(1);
		expect(groups(el)[0]).toMatch(/^\+2/);
		expect(el.querySelector("em")?.textContent).toBe("Melee Weapon Attack");
	});

	it("uses link text as a cue but never wraps inside a link", () => {
		const { el } = run('<p><a href="#">Dexterity</a> +5, <a href="#">Wisdom</a> +6</p>');
		expect(groups(el)).toEqual(["+5", "+6"]);
		expect(el.querySelectorAll("a [data-ttrpg-roll]")).toHaveLength(0);
	});

	it("does not roll a formula that is link text", () => {
		const { el } = run('<p>See <a href="#">1d6 table</a></p>');
		expect(groups(el)).toEqual([]);
	});

	it("excludes inline code", () => {
		const { el } = run("<p><code>1d6</code> and 2d8</p>");
		expect(groups(el)).toEqual(["2d8"]);
	});

	it("recognises headings and callout text", () => {
		const { el } = run(
			'<h2>Fireball 8d6</h2><div class="callout"><div class="callout-title"><div class="callout-title-inner">DC 15 save</div></div><div class="callout-content"><p>Take 2d6 damage</p></div></div>',
		);
		expect(groups(el)).toEqual(["8d6", "DC 15", "2d6"]);
	});

	it("splits a formula that crosses elements into pieces with one id and a label on the first", () => {
		const { el } = run("<p><strong>1d6</strong> + 3 damage</p>");
		const pieces = el.querySelectorAll<HTMLElement>("[data-ttrpg-roll]");
		expect(pieces.length).toBeGreaterThan(1);
		const ids = new Set([...pieces].map((p) => p.getAttribute("data-ttrpg-roll")));
		expect(ids.size).toBe(1);
		expect(pieces[0]?.getAttribute("role")).toBe("button");
		expect(pieces[0]?.getAttribute("aria-label")).toBe("1d6 + 3");
		expect(pieces[1]?.hasAttribute("tabindex")).toBe(false);
		expect(groups(el)).toEqual(["1d6 + 3"]);
	});
});

describe("processElement: tables (TBL-01, Q30, Q33)", () => {
	it("allows several formulas in one cell", () => {
		const { el } = run("<table><tbody><tr><td>1d6 or 2d8</td></tr></tbody></table>");
		expect(groups(el)).toEqual(["1d6", "2d8"]);
	});

	it("never joins a formula across two cells", () => {
		const { el } = run("<table><tbody><tr><td>1d6 +</td><td>3</td></tr></tbody></table>");
		expect(groups(el)).toEqual(["1d6"]);
	});

	it("rolls the signed numbers of Save and Mod rows through the row label (Q21)", () => {
		const { el } = run(
			"<table><tbody><tr><td>Mod</td><td>+6</td><td>+3</td></tr><tr><td>Save</td><td>+6</td></tr><tr><td>Other</td><td>+9</td></tr></tbody></table>",
		);
		expect(groups(el)).toEqual(["+6", "+3", "+6"]);
	});
});

describe("processElement: idempotence and inertness", () => {
	it("a second pass adds nothing and leaves the same HTML (RES-05)", () => {
		const el = make("<p>Deals 2d6 + 3 damage, DC 15, and <strong>1d4</strong> + 1.</p>");
		const d = deps();
		const first = processElement(el, d);
		const html = el.innerHTML;
		const second = processElement(el, d);
		expect(first).toBeGreaterThan(0);
		expect(second).toBe(0);
		expect(el.innerHTML).toBe(html);
	});

	it("does nothing while recognition is off (PE-02)", () => {
		const el = make("<p>Deals 2d6 damage.</p>");
		expect(processElement(el, deps({ isEnabled: () => false }))).toBe(0);
		expect(el.querySelector(".ttrpg-roll")).toBeNull();
	});

	it("skips blocks with no digit", () => {
		const el = make("<p>No numbers here.</p>");
		expect(processElement(el, deps())).toBe(0);
	});
});

describe("processElement: one bad formula never breaks the others (REC-07)", () => {
	it("records the error and still wraps the later matches", () => {
		const log = new EventLog();
		let calls = 0;
		const nextId = (): string => {
			calls += 1;
			// Matches are wrapped last to first, so the first call is the last match.
			if (calls === 1) throw new Error("boom");
			return `r${calls}`;
		};
		const { el } = run("<p>1d4 then 2d6 then 3d8</p>", { isEnabled: () => true, log, nextId });
		expect(groups(el)).toEqual(["1d4", "2d6"]);
		expect(log.list()).toHaveLength(1);
		expect(log.list()[0]).toMatchObject({ kind: "error", path: "reading", formula: "3d8", error: "boom" });
	});
});
