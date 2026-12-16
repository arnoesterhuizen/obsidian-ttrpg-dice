// Diagnostics: ring buffer, report text, counts (REC-07, ENV-01).
import { describe, expect, it } from "vitest";
import { countDomSpans, LiveCounts } from "../../src/diagnostics/counts";
import { EventLog } from "../../src/diagnostics/event-log";
import { buildDiagnosticsText, modeName, type DiagnosticsData } from "../../src/diagnostics/report";
import { domFrom } from "../helpers/dom";

describe("EventLog", () => {
	it("keeps only the last 20 events, oldest first", () => {
		const log = new EventLog();
		for (let i = 1; i <= 25; i += 1) log.push({ kind: "roll", path: "reading", formula: `1d${i}` });
		const list = log.list();
		expect(list).toHaveLength(20);
		expect(list[0]?.formula).toBe("1d6");
		expect(list[19]?.formula).toBe("1d25");
	});

	it("records a thrown value as an error event", () => {
		const log = new EventLog(20, () => 1000);
		log.pushError("live-preview", "2d6", new Error("boom"));
		log.pushError("reading", "3d6", "plain string");
		expect(log.list()[0]).toEqual({
			time: 1000,
			kind: "error",
			path: "live-preview",
			formula: "2d6",
			result: "",
			error: "boom",
		});
		expect(log.list()[1]?.error).toBe("plain string");
	});
});

describe("modeName", () => {
	it("maps the view mode and source flag", () => {
		expect(modeName("preview", false)).toBe("reading");
		expect(modeName("source", true)).toBe("source");
		expect(modeName("source", false)).toBe("live preview");
		expect(modeName(null, false)).toBe("none");
	});
});

describe("buildDiagnosticsText", () => {
	const data: DiagnosticsData = {
		pluginVersion: "0.0.1",
		obsidianApiVersion: "1.16.1",
		platform: { mobile: true, tablet: true, desktopApp: false },
		mode: "live preview",
		counts: { reading: 0, tableCell: 3, livePreview: 7 },
		events: [{ time: 0, kind: "roll", path: "live-preview", formula: "2d6", result: "7", error: "" }],
		tokenNames: ["inline-code", "hmd-codeblock"],
		settings: { enableRecognition: true, notificationSeconds: 5, mobileNotificationBehaviour: "newest-in-front" },
	};

	it("lists version, platform, mode, counts, events, tokens and test IDs", () => {
		const text = buildDiagnosticsText(data);
		expect(text).toContain("Plugin version: 0.0.1");
		expect(text).toContain("Platform: mobile, tablet");
		expect(text).toContain("Mode of the active note: live preview");
		expect(text).toContain("Reading mode: 0");
		expect(text).toContain("Table cells (post-processor): 3");
		expect(text).toContain("Live Preview marks (last rebuild): 7");
		expect(text).toContain("roll [live-preview] | formula: 2d6 | result: 7");
		expect(text).toContain("inline-code, hmd-codeblock");
		expect(text).toContain("docs/spike-testing.md");
		expect(text).toContain("T01 to T79");
	});

	it("says none when there are no events or tokens", () => {
		const text = buildDiagnosticsText({ ...data, events: [], tokenNames: [] });
		expect(text).toContain("Last 0 events");
		expect(text.match(/ {2}none/g)).toHaveLength(2);
	});
});

describe("countDomSpans", () => {
	it("counts a multi-piece span once and separates table cells", () => {
		const root = domFrom(
			'<p><span data-ttrpg-roll="r1">1d6</span><span data-ttrpg-roll="r1"> + 3</span></p><table><tbody><tr><td><span data-ttrpg-roll="r2">2d8</span></td></tr></tbody></table>',
		);
		expect(countDomSpans(root)).toEqual({ reading: 1, tableCell: 1 });
	});
});

describe("LiveCounts", () => {
	it("keeps the last mark count and the distinct token names, capped", () => {
		const counts = new LiveCounts();
		counts.set(4);
		counts.noteToken("b");
		counts.noteToken("a");
		counts.noteToken("a");
		for (let i = 0; i < 200; i += 1) counts.noteToken(`t${i}`);
		expect(counts.get()).toBe(4);
		expect(counts.tokenNames()).toHaveLength(100);
		expect(counts.tokenNames()[0]).toBe("a");
	});
});
