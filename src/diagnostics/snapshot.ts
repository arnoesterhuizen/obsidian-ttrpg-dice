// The spike snapshot: the recognised spans of the active note as plain data.
//
// Requirement IDs: ENV-01 (span parity between Reading mode and Live Preview
// can be compared per note section), REC-07. PROTOTYPE-ONLY: a test aid for
// the manual tests in docs/spike-testing.md (Part 2.4 and Part 4.6). It reads
// the DOM and the editor document; it never changes either, and it does not
// touch the recogniser or the evaluator.
//
// Pure module: no Obsidian imports. The DOM is read from an element, and the
// Live Preview position lookup is injected, so tests can run without the app.

import type { DiagnosticEvent } from "./event-log";
import type { DiagnosticsData } from "./report";

/** Where a span came from. */
export type SpanPath = "reading" | "post-processor-cell" | "live-preview";

export interface SpanRecord {
	path: SpanPath;
	/** `roll` or `partial-fill`. */
	kind: string;
	/** The text the tray would receive. */
	tray: string;
	/** The visible text of the span (all pieces joined). */
	text: string;
	/** `Section 13` and so on: the nearest `##` heading above the span. */
	section: string;
	/** Live Preview only: the document offset of the span; otherwise null. */
	offset: number | null;
}

export interface SnapshotEvent {
	/** `HH:MM:SS.mmm` (UTC, as in the diagnostics text). */
	clock: string;
	kind: string;
	path: string;
	formula: string;
	result: string;
	error: string;
}

export interface SpikeSnapshot {
	pluginVersion: string;
	obsidianApiVersion: string;
	/** `reading`, `live preview`, `source` or `none`. */
	mode: string;
	settings: DiagnosticsData["settings"];
	/** The same three numbers as the diagnostics text. */
	counts: DiagnosticsData["counts"];
	spans: SpanRecord[];
	/** Spans per section, in document order. */
	sectionCounts: Record<string, number>;
	/** Spans per section and path. */
	sectionPaths: Record<string, Partial<Record<SpanPath, number>>>;
	/** Oldest first, at most 20. */
	events: SnapshotEvent[];
}

/** Section label used when a span has no `##` heading above it. */
export const NO_SECTION = "(no section)";

/** `Section 13. Heading, ...` becomes `Section 13`; any other heading is trimmed. */
export function sectionLabel(heading: string): string {
	const match = /^\s*Section\s+(\d+)/i.exec(heading);
	if (match?.[1]) return `Section ${match[1]}`;
	const trimmed = heading.trim();
	return trimmed === "" ? NO_SECTION : trimmed;
}

const MARK_SELECTOR = ".ttrpg-roll-lp";
const WRAPPED_SELECTOR = "[data-ttrpg-roll]";

function pathOfWrapped(el: Element): SpanPath {
	return el.closest("td, th") !== null ? "post-processor-cell" : "reading";
}

/**
 * The spans of a Reading mode DOM. A formula split over several elements is
 * one record (its pieces share `data-ttrpg-roll`). The section is the last
 * `h2` seen before the span, in document order.
 */
export function readingSpans(root: ParentNode): SpanRecord[] {
	const records: SpanRecord[] = [];
	const byId = new Map<string, SpanRecord>();
	let section = NO_SECTION;
	root.querySelectorAll<HTMLElement>(`h2, ${WRAPPED_SELECTOR}`).forEach((el) => {
		if (el.tagName === "H2") {
			section = sectionLabel(el.textContent ?? "");
			return;
		}
		const id = el.dataset["ttrpgRoll"] ?? "";
		const existing = byId.get(id);
		if (existing) {
			existing.text += el.textContent ?? "";
			return;
		}
		const record: SpanRecord = {
			path: pathOfWrapped(el),
			kind: el.dataset["ttrpgKind"] ?? "",
			tray: el.dataset["ttrpgTray"] ?? "",
			text: el.textContent ?? "",
			section,
			offset: null,
		};
		byId.set(id, record);
		records.push(record);
	});
	return records;
}

export interface Located {
	offset: number;
	section: string;
}

/**
 * The spans drawn in a Live Preview editor DOM: the marks (`.ttrpg-roll-lp`,
 * one record per `data-ttrpg-pos`) and the Reading-mode spans inside a widget
 * such as a rendered table (`data-ttrpg-roll`). `locate` maps an element to a
 * document offset and section, or null when the editor cannot say.
 */
export function livePreviewSpans(root: ParentNode, locate: (el: Element) => Located | null): SpanRecord[] {
	const records: SpanRecord[] = [];
	const byKey = new Map<string, SpanRecord>();
	root.querySelectorAll<HTMLElement>(`${MARK_SELECTOR}, ${WRAPPED_SELECTOR}`).forEach((el) => {
		const isMark = el.classList.contains("ttrpg-roll-lp") && el.dataset["ttrpgRoll"] === undefined;
		const key = isMark ? `m${el.dataset["ttrpgPos"] ?? ""}` : `w${el.dataset["ttrpgRoll"] ?? ""}`;
		const existing = byKey.get(key);
		if (existing) {
			existing.text += el.textContent ?? "";
			return;
		}
		let located: Located | null;
		try {
			located = locate(el);
		} catch {
			located = null;
		}
		const record: SpanRecord = {
			path: isMark ? "live-preview" : pathOfWrapped(el),
			kind: el.dataset["ttrpgKind"] ?? "",
			tray: el.dataset["ttrpgTray"] ?? "",
			text: el.textContent ?? "",
			section: located?.section ?? NO_SECTION,
			offset: located?.offset ?? null,
		};
		byKey.set(key, record);
		records.push(record);
	});
	return records;
}

/** The minimal part of a CodeMirror `Text` that the section lookup reads. */
export interface DocLike {
	lines: number;
	line(n: number): { from: number; text: string };
	lineAt(pos: number): { number: number };
}

/**
 * A lookup from a document offset to the section label of the nearest `##`
 * heading at or above it. Reads the document once, on first use.
 */
export function createSectionLocator(doc: DocLike): (pos: number) => string {
	let headings: Array<{ line: number; label: string }> | null = null;
	const load = (): Array<{ line: number; label: string }> => {
		const found: Array<{ line: number; label: string }> = [];
		for (let n = 1; n <= doc.lines; n += 1) {
			const match = /^##\s+(.*)$/.exec(doc.line(n).text);
			if (match) found.push({ line: n, label: sectionLabel(match[1] ?? "") });
		}
		return found;
	};
	return (pos) => {
		headings ??= load();
		const lineNumber = doc.lineAt(pos).number;
		let label = NO_SECTION;
		for (const heading of headings) {
			if (heading.line > lineNumber) break;
			label = heading.label;
		}
		return label;
	};
}

export function countBySection(spans: readonly SpanRecord[]): Record<string, number> {
	const out: Record<string, number> = {};
	for (const span of spans) out[span.section] = (out[span.section] ?? 0) + 1;
	return out;
}

export function countByPath(spans: readonly SpanRecord[]): Record<string, Partial<Record<SpanPath, number>>> {
	const out: Record<string, Partial<Record<SpanPath, number>>> = {};
	for (const span of spans) {
		const row = out[span.section] ?? {};
		row[span.path] = (row[span.path] ?? 0) + 1;
		out[span.section] = row;
	}
	return out;
}

function snapshotEvent(event: DiagnosticEvent, clock: (time: number) => string): SnapshotEvent {
	return {
		clock: clock(event.time),
		kind: event.kind,
		path: event.path,
		formula: event.formula,
		result: event.result,
		error: event.error,
	};
}

/** Assemble the snapshot from the diagnostics data and the span list. */
export function buildSnapshot(
	data: DiagnosticsData,
	spans: SpanRecord[],
	clock: (time: number) => string,
): SpikeSnapshot {
	return {
		pluginVersion: data.pluginVersion,
		obsidianApiVersion: data.obsidianApiVersion,
		mode: data.mode,
		settings: data.settings,
		counts: data.counts,
		spans,
		sectionCounts: countBySection(spans),
		sectionPaths: countByPath(spans),
		events: data.events.map((event) => snapshotEvent(event, clock)),
	};
}
