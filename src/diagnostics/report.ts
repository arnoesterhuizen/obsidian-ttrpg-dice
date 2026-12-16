// The text of the spike diagnostics report.
//
// Requirement IDs: REC-07 (errors from recognition and evaluation are listed,
// not lost), ENV-01 (span counts per path). PROTOTYPE-ONLY: a test aid named
// in the spike brief (task 7).
//
// Pure module: no Obsidian or DOM imports. The test IDs are those of
// the requirements document in docs/, section 10.3.

import type { PathCounts } from "./counts";
import type { DiagnosticEvent } from "./event-log";

export interface DiagnosticsData {
	pluginVersion: string;
	obsidianApiVersion: string;
	platform: { mobile: boolean; tablet: boolean; desktopApp: boolean };
	/** `reading`, `live preview`, `source` or `none` (no note is active). */
	mode: string;
	/** Counts for the active note. */
	counts: PathCounts;
	/** PROTOTYPE-ONLY: highest span count per section since load, summed per path (active note). */
	seen?: PathCounts;
	events: readonly DiagnosticEvent[];
	/** Syntax-tree node names the Live Preview path has seen (S2-T8). */
	tokenNames: readonly string[];
	settings: { enableRecognition: boolean; notificationSeconds: number; mobileNotificationBehaviour: string };
}

/** Where the manual tests are listed (docs/spike-testing.md; its crosswalk maps the old IDs). */
export const MANUAL_TEST_IDS: readonly string[] = [
	"Run the tests in docs/spike-testing.md from top to bottom: T01 to T79",
	"Old IDs (S1-A1, S2-T1, S47-12 and so on) map to T-numbers in its crosswalk table",
];

/** Mode name from `MarkdownView.getMode()` and `getState().source`. */
export function modeName(mode: "source" | "preview" | null, sourceFlag: boolean): string {
	if (mode === null) return "none";
	if (mode === "preview") return "reading";
	return sourceFlag ? "source" : "live preview";
}

export function formatTime(time: number): string {
	return new Date(time).toISOString().slice(11, 23);
}

function formatEvent(event: DiagnosticEvent): string {
	const parts = [`${formatTime(event.time)} ${event.kind} [${event.path}]`];
	if (event.formula) parts.push(`formula: ${event.formula}`);
	if (event.result) parts.push(`result: ${event.result}`);
	if (event.error) parts.push(`error: ${event.error}`);
	return parts.join(" | ");
}

export function buildDiagnosticsText(data: DiagnosticsData): string {
	const { platform, counts, settings } = data;
	const platformName = [
		platform.mobile ? "mobile" : "desktop",
		platform.tablet ? "tablet" : null,
		platform.desktopApp ? "desktop app" : null,
	]
		.filter((part): part is string => part !== null)
		.join(", ");
	const lines: string[] = [
		"TTRPG Dice spike diagnostics",
		`Plugin version: ${data.pluginVersion}`,
		`Obsidian API version: ${data.obsidianApiVersion}`,
		`Platform: ${platformName}`,
		`Mode of the active note: ${data.mode}`,
		`Settings: recognition ${settings.enableRecognition ? "on" : "off"}, notification ${settings.notificationSeconds} s, mobile behaviour ${settings.mobileNotificationBehaviour}`,
		"",
		"Recognised spans in the active note",
		`  Reading mode: ${counts.reading}`,
		`  Table cells (post-processor): ${counts.tableCell}`,
		`  Live Preview marks (last rebuild): ${counts.livePreview}`,
		"",
		...(data.seen
			? [
					"Seen since plugin load (active note, highest per section)",
					`  Reading mode: ${data.seen.reading}`,
					`  Table cells (post-processor): ${data.seen.tableCell}`,
					`  Live Preview marks: ${data.seen.livePreview}`,
					"",
				]
			: []),
		`Last ${data.events.length} events (oldest first)`,
	];
	if (data.events.length === 0) lines.push("  none");
	for (const event of data.events) lines.push(`  ${formatEvent(event)}`);
	lines.push("", `Syntax-tree node names seen (${data.tokenNames.length})`);
	lines.push(data.tokenNames.length === 0 ? "  none" : `  ${data.tokenNames.join(", ")}`);
	lines.push("", "Manual tests you can run");
	for (const entry of MANUAL_TEST_IDS) lines.push(`  ${entry}`);
	return lines.join("\n");
}
