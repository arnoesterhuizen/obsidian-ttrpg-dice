// Encode and decode saved roll history (TRY-02).
//
// The saved entry holds only what the tray shows: the formula, the total, the
// outcome and the step lines, plus the id and the time. It holds no normalised
// text and no dice groups, because the tray never shows them. Decoding checks
// every field and drops an entry that does not fit. It never throws.
//
// Pure module: no Obsidian or DOM imports.

import type { DieView, EvalOk, Outcome, TraceLine, TraceLineKind, TracePart } from "../core/types";
import { HISTORY_LIMIT, type HistoryEntry } from "./history";

/** One saved entry. */
export interface StoredEntry {
	id: number;
	formula: string;
	at: number;
	total: number;
	outcome: Outcome | null;
	lines: TraceLine[];
}

type Json = Record<string, unknown>;

const LINE_KINDS: readonly TraceLineKind[] = ["formula", "dice", "sum", "result"];

function isRecord(value: unknown): value is Json {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
	return typeof value === "number" && Number.isFinite(value);
}

function isDie(value: unknown): value is DieView {
	return isRecord(value) && isFiniteNumber(value["value"]) && typeof value["dropped"] === "boolean";
}

function isDiceList(value: unknown): value is DieView[] {
	return Array.isArray(value) && value.every(isDie);
}

function isPart(value: unknown): value is TracePart {
	if (!isRecord(value)) return false;
	if (value["type"] === "text") return typeof value["text"] === "string";
	return (
		value["type"] === "dice" &&
		isDiceList(value["dice"]) &&
		isDiceList(value["shown"]) &&
		typeof value["overflow"] === "boolean" &&
		typeof value["bracketed"] === "boolean"
	);
}

function isLine(value: unknown): value is TraceLine {
	return (
		isRecord(value) &&
		LINE_KINDS.includes(value["kind"] as TraceLineKind) &&
		Array.isArray(value["parts"]) &&
		value["parts"].every(isPart)
	);
}

function isOutcome(value: unknown): value is Outcome {
	return (
		isRecord(value) &&
		(value["op"] === ">=" || value["op"] === "<=") &&
		isFiniteNumber(value["rolled"]) &&
		isFiniteNumber(value["target"]) &&
		typeof value["succeeded"] === "boolean" &&
		(value["word"] === "succeeded" || value["word"] === "failed")
	);
}

function decodeEntry(value: unknown): HistoryEntry | null {
	if (!isRecord(value)) return null;
	const { id, formula, at, total, outcome, lines } = value;
	if (typeof id !== "number" || !Number.isSafeInteger(id) || id < 0) return null;
	if (typeof formula !== "string" || !isFiniteNumber(at) || !isFiniteNumber(total)) return null;
	if (outcome !== null && !isOutcome(outcome)) return null;
	if (!Array.isArray(lines) || !lines.every(isLine)) return null;
	const result: EvalOk = {
		status: "ok",
		formula,
		normalised: formula,
		total,
		lines,
		groups: [],
		outcome,
	};
	return { id, formula, result, at };
}

/** The JSON-safe form of the history, newest first. */
export function encodeHistory(entries: readonly HistoryEntry[]): StoredEntry[] {
	return entries.map((entry) => ({
		id: entry.id,
		formula: entry.formula,
		at: entry.at,
		total: entry.result.total,
		outcome: entry.result.outcome,
		lines: entry.result.lines,
	}));
}

/**
 * Read the saved `history` value. Anything that is not a list gives an empty
 * history. An entry that does not fit is dropped. At most `limit` entries are
 * kept, newest first as saved.
 */
export function decodeHistory(stored: unknown, limit: number = HISTORY_LIMIT): HistoryEntry[] {
	try {
		if (!Array.isArray(stored)) return [];
		const entries: HistoryEntry[] = [];
		for (const item of stored) {
			if (entries.length >= limit) break;
			const entry = decodeEntry(item);
			if (entry) entries.push(entry);
		}
		return entries;
	} catch {
		return [];
	}
}
