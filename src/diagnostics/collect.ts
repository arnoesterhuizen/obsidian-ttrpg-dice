// Gather the data for the diagnostics report from the running app.
//
// Requirement IDs: ENV-01 (counts per path and mode), REC-07. PROTOTYPE-ONLY:
// a test aid named in the spike brief (task 7).

import { apiVersion, MarkdownView, Platform, type App } from "obsidian";
import type { TtrpgDiceSettings } from "../settings";
import type { ViewRegistry } from "../live-preview/context";
import { countDomSpans, type LiveCounts } from "./counts";
import type { EventLog } from "./event-log";
import { formatTime, modeName, type DiagnosticsData } from "./report";
import { seenFields, type SeenFields, type SeenTally } from "./seen";
import {
	buildSnapshot,
	createSectionLocator,
	livePreviewSpans,
	readingSpans,
	type SpanRecord,
	type SpikeSnapshot,
} from "./snapshot";

export interface CollectDeps {
	app: App;
	version: string;
	settings: TtrpgDiceSettings;
	log: EventLog;
	counts: LiveCounts;
	/** PROTOTYPE-ONLY: the cumulative tally; adds a summary to the diagnostics text. */
	seen?: SeenTally;
}

export interface SnapshotDeps extends CollectDeps {
	registry: ViewRegistry;
	seen: SeenTally;
}

/** The path of the note in the active Markdown view, or null. */
function activeNotePath(app: App): string | null {
	return app.workspace.getActiveViewOfType(MarkdownView)?.file?.path ?? null;
}

/**
 * The recognised spans of the active note, by mode. Source mode has none.
 * Reading mode is read from the preview DOM; Live Preview from the editor DOM
 * (marks and widget spans), with offsets and sections from the document.
 */
function collectSpans(deps: SnapshotDeps, mode: string): SpanRecord[] {
	const view = deps.app.workspace.getActiveViewOfType(MarkdownView);
	if (!view) return [];
	if (mode === "reading") return readingSpans(view.previewMode.containerEl);
	if (mode !== "live preview") return [];
	const editorView = deps.registry.find(view.containerEl);
	if (!editorView) return [];
	const sectionOf = createSectionLocator(editorView.state.doc);
	return livePreviewSpans(editorView.dom, (el) => {
		const offset = editorView.posAtDOM(el);
		return { offset, section: sectionOf(offset) };
	});
}

/** The JSON-ready snapshot behind `window.ttrpgDiagnostics()` (prototype-only). */
export function collectSnapshot(deps: SnapshotDeps): SpikeSnapshot & SeenFields {
	const data = collectDiagnostics(deps);
	return {
		...buildSnapshot(data, collectSpans(deps, data.mode), formatTime),
		...seenFields(deps.seen, activeNotePath(deps.app)),
	};
}

export function collectDiagnostics(deps: CollectDeps): DiagnosticsData {
	const view = deps.app.workspace.getActiveViewOfType(MarkdownView);
	const dom = view ? countDomSpans(view.containerEl) : { reading: 0, tableCell: 0 };
	const mode = view ? modeName(view.getMode(), view.getState()["source"] === true) : "none";
	return {
		pluginVersion: deps.version,
		obsidianApiVersion: apiVersion,
		platform: { mobile: Platform.isMobile, tablet: Platform.isTablet, desktopApp: Platform.isDesktopApp },
		mode,
		counts: { reading: dom.reading, tableCell: dom.tableCell, livePreview: deps.counts.get() },
		...(deps.seen ? { seen: deps.seen.pathTotals(activeNotePath(deps.app)) } : {}),
		events: deps.log.list(),
		tokenNames: deps.counts.tokenNames(),
		settings: {
			enableRecognition: deps.settings.enableRecognition,
			notificationSeconds: deps.settings.notificationSeconds,
			mobileNotificationBehaviour: deps.settings.mobileNotificationBehaviour,
		},
	};
}
