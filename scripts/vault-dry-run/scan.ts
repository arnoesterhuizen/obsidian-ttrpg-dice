// Read-only vault dry run (milestone M4). Dev tool: not part of the plugin
// bundle, not imported by `src/`.
//
// Requirement IDs: PE-08 (find false positives and misses before release),
// REC-01 to REC-12 and TBL-01 (the real recogniser runs, nothing is
// re-implemented), REC-07 (a failing line never stops the scan).
//
// The scan reads every `.md` file under a vault folder and runs the line
// scanner of Live Preview (`scanLine`: source-line adapter plus `recognise`) on
// each line outside frontmatter and fenced code. It never writes into the
// vault: `writeOutputs` refuses an output folder inside the scanned folder.

import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";
import { evaluate } from "../../src/core/evaluate";
import { scanLine } from "../../src/live-preview/line-scan";
import { frontmatterEnd, textBlockedIntervals } from "../../src/recognise/mask";
import { readSourceLine, toSourceRange } from "../../src/recognise/source-line";
import type { Interval } from "../../src/recognise/types";

export interface Sample {
	path: string;
	line: number;
	column: number;
	text: string;
	rule: string;
	kind: string;
	tray: string;
	/** The source line around the span, trimmed. */
	context: string;
}

export interface ShapeCount {
	shape: string;
	count: number;
	sample: Sample;
}

export interface RuleStats {
	spans: number;
	notes: number;
	samples: Sample[];
	shapes: ShapeCount[];
}

export interface KindStats {
	spans: number;
	notes: number;
}

export interface EvalFailure {
	tray: string;
	expected: string;
	status: string;
	code: string;
	message: string;
	count: number;
	example: Sample;
}

export interface MissSample {
	path: string;
	line: number;
	column: number;
	text: string;
	pattern: string;
	inBlocked: boolean;
	context: string;
}

export interface MissGroup {
	pattern: string;
	inBlocked: boolean;
	hits: number;
	notes: number;
	shapes: { shape: string; count: number; sample: MissSample }[];
	samples: MissSample[];
}

export interface NoteTiming {
	path: string;
	ms: number;
	bytes: number;
	lines: number;
	spans: number;
}

export interface ScanResult {
	vault: string;
	notesScanned: number;
	notesWithSpans: number;
	skippedDotFolders: number;
	totalSpans: number;
	rules: Record<string, RuleStats>;
	kinds: Record<string, KindStats>;
	folders: Record<string, { notes: number; spans: number }>;
	evaluation: {
		distinctTrays: number;
		failures: EvalFailure[];
		failureSpans: number;
	};
	misses: MissGroup[];
	performance: {
		notes: number;
		totalMs: number;
		msPerNote: number;
		p50Ms: number;
		p95Ms: number;
		p99Ms: number;
		slowest: NoteTiming[];
		mostSpans: NoteTiming[];
		largest: NoteTiming[];
	};
	/** Every span, for `spans.jsonl`. Not part of `summary.json`. */
	allSpans: Sample[];
	/** Every miss, for `misses.jsonl`. Not part of `summary.json`. */
	allMisses: MissSample[];
}

export interface ScanOptions {
	/** Samples kept per rule and per miss group. Default 12. */
	sampleLimit?: number;
	/** Shapes kept per rule and per miss group. Default 40. */
	shapeLimit?: number;
}

const DEFAULT_SAMPLES = 12;
const DEFAULT_SHAPES = 40;
const TOP_NOTES = 20;
const CONTEXT_RADIUS = 50;

/** The independent patterns used to find dice-like text, whatever the recogniser did. */
const BROAD_PATTERNS: { name: string; re: RegExp }[] = [
	// REC-01: a count-less die needs a lowercase d, as in the recogniser (B21).
	{ name: "dice", re: /(?<![A-Za-z0-9_])(?:\d+[dD]|d)\d+(?:[kdKD][hlHL]\d*)?(?![A-Za-z0-9_])/g },
	{ name: "signed", re: /(?<![A-Za-z0-9_)\]])[+\-\u2212\u2013]\d+(?![A-Za-z0-9_])/g },
	{ name: "dc", re: /\bDC\s*\d+/gi },
	{ name: "percent", re: /\b\d+\s*(?:percent|%)\s+(?:\w+\s+)?(?:chance|likely)/gi },
	{ name: "recharge", re: /\bRecharge\s+\d/gi },
];

function isInside(child: string, parent: string): boolean {
	const rel = relative(parent, child);
	return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
}

/** Resolve a path through symbolic links where it exists. */
function real(path: string): string {
	try {
		return realpathSync(path);
	} catch {
		return resolve(path);
	}
}

function shapeOf(text: string): string {
	return text.replace(/\d+/g, "N");
}

function contextOf(line: string, start: number, end: number): string {
	const from = Math.max(0, start - CONTEXT_RADIUS);
	const to = Math.min(line.length, end + CONTEXT_RADIUS);
	return `${from > 0 ? "..." : ""}${line.slice(from, to).trim()}${to < line.length ? "..." : ""}`;
}

/** A small deterministic generator, so a rerun gives the same samples. */
function seeded(seed: number): () => number {
	let state = seed >>> 0;
	return () => {
		state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
		return state / 4294967296;
	};
}

/** Reservoir sampling with a fixed seed. */
class Reservoir<T> {
	readonly items: T[] = [];
	private seen = 0;
	private readonly next: () => number;
	constructor(
		private readonly limit: number,
		seed: number,
	) {
		this.next = seeded(seed);
	}
	add(item: T): void {
		this.seen += 1;
		if (this.items.length < this.limit) {
			this.items.push(item);
			return;
		}
		const slot = Math.floor(this.next() * this.seen);
		if (slot < this.limit) this.items[slot] = item;
	}
}

function seedOf(name: string): number {
	return createHash("sha1").update(name).digest().readUInt32BE(0);
}

class Counter<S> {
	private readonly map = new Map<string, { count: number; sample: S }>();
	add(key: string, sample: S): void {
		const entry = this.map.get(key);
		if (entry) entry.count += 1;
		else this.map.set(key, { count: 1, sample });
	}
	top(limit: number): { shape: string; count: number; sample: S }[] {
		return [...this.map.entries()]
			.map(([shape, v]) => ({ shape, count: v.count, sample: v.sample }))
			.sort((a, b) => b.count - a.count || a.shape.localeCompare(b.shape))
			.slice(0, limit);
	}
}

/** All `.md` files under a folder, as paths relative to it with forward slashes. Dot folders are skipped. */
function listNotes(root: string): { files: string[]; skippedDotFolders: number } {
	const files: string[] = [];
	let skipped = 0;
	const walk = (dir: string): void => {
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			if (entry.isDirectory()) {
				if (entry.name.startsWith(".")) {
					skipped += 1;
					continue;
				}
				walk(join(dir, entry.name));
			} else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
				files.push(relative(root, join(dir, entry.name)).split("\\").join("/"));
			}
		}
	};
	walk(root);
	return { files: files.sort(), skippedDotFolders: skipped };
}

/** Which lines of a note are prose: not frontmatter and not inside a fenced code block. */
function proseLines(lines: string[]): boolean[] {
	const prose = new Array<boolean>(lines.length).fill(true);
	const fmEnd = frontmatterEnd(lines);
	for (let i = 0; i < fmEnd; i += 1) prose[i] = false;
	let fence: { char: string; length: number } | null = null;
	for (let i = fmEnd; i < lines.length; i += 1) {
		const line = lines[i] ?? "";
		const match = /^ {0,3}(?:>\s*)*(`{3,}|~{3,})/.exec(line);
		if (fence) {
			prose[i] = false;
			const close = /^ {0,3}(?:>\s*)*(`{3,}|~{3,})\s*$/.exec(line);
			if (close?.[1] && close[1].charAt(0) === fence.char && close[1].length >= fence.length) fence = null;
		} else if (match?.[1]) {
			prose[i] = false;
			fence = { char: match[1].charAt(0), length: match[1].length };
		}
	}
	return prose;
}

/** Source ranges of a line where the reader blocks clicking (code, link text, URLs, math, comments). */
function blockedSourceRanges(line: string): Interval[] {
	const out: Interval[] = [];
	// A link target is never part of the reader text (PE-05), so all of a link is blocked.
	for (const re of [/!?\[\[[^\]\n]*\]\]/g, /!?\[[^\]\n]*\]\([^)\n]*\)/g]) {
		for (const m of line.matchAll(re)) out.push({ start: m.index, end: m.index + m[0].length });
	}
	try {
		for (const cell of readSourceLine(line)) {
			// Code and tags are one sentinel character in reader text, so the source range
			// runs from the first source column to the column of the next reader character.
			for (const range of cell.blocked) {
				const start = cell.offsets[range.start];
				const end = cell.offsets[range.end];
				if (start !== undefined && end !== undefined && end > start) out.push({ start, end });
			}
			for (const range of textBlockedIntervals(cell.text)) {
				const source = toSourceRange(cell, range.start, range.end);
				if (source.end > source.start) out.push(source);
			}
		}
	} catch {
		// REC-07: a line that cannot be read has no blocked ranges.
	}
	return out;
}

function percentile(sorted: number[], p: number): number {
	if (sorted.length === 0) return 0;
	return sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))] ?? 0;
}

interface RuleAcc {
	spans: number;
	notes: Set<string>;
	samples: Reservoir<Sample>;
	shapes: Counter<Sample>;
}

interface MissAcc {
	hits: number;
	notes: Set<string>;
	samples: Reservoir<MissSample>;
	shapes: Counter<MissSample>;
}

export function scanVault(vaultPath: string, options: ScanOptions = {}): ScanResult {
	const sampleLimit = options.sampleLimit ?? DEFAULT_SAMPLES;
	const shapeLimit = options.shapeLimit ?? DEFAULT_SHAPES;
	let isDir: boolean;
	try {
		isDir = statSync(vaultPath).isDirectory();
	} catch {
		isDir = false;
	}
	if (!isDir) throw new Error(`The vault path is not a folder: ${vaultPath}`);

	const { files, skippedDotFolders } = listNotes(vaultPath);
	const rules = new Map<string, RuleAcc>();
	const kinds = new Map<string, { spans: number; notes: Set<string> }>();
	const folders = new Map<string, { notes: number; spans: number }>();
	const misses = new Map<string, MissAcc>();
	const trays = new Map<string, { kind: string; count: number; sample: Sample }>();
	const allSpans: Sample[] = [];
	const allMisses: MissSample[] = [];
	const timings: NoteTiming[] = [];
	let notesWithSpans = 0;

	for (const path of files) {
		let text: string;
		try {
			text = readFileSync(join(vaultPath, path), "utf8");
		} catch {
			continue;
		}
		const folder = path.includes("/") ? (path.split("/")[0] ?? "") : "(root)";
		const folderStats = folders.get(folder) ?? { notes: 0, spans: 0 };
		folderStats.notes += 1;
		folders.set(folder, folderStats);

		const lines = text.split(/\r?\n/);
		const prose = proseLines(lines);
		let noteSpans = 0;
		const started = performance.now();
		for (let i = 0; i < lines.length; i += 1) {
			if (!prose[i]) continue;
			const line = lines[i] ?? "";
			if (!/\d/.test(line)) continue;
			const marks = scanLine(line, 0);
			for (const mark of marks) {
				const sample: Sample = {
					path,
					line: i + 1,
					column: mark.from + 1,
					text: line.slice(mark.from, mark.to),
					rule: mark.span.rule,
					kind: mark.span.kind,
					tray: mark.span.tray,
					context: contextOf(line, mark.from, mark.to),
				};
				noteSpans += 1;
				allSpans.push(sample);
				let acc = rules.get(sample.rule);
				if (!acc) {
					acc = {
						spans: 0,
						notes: new Set(),
						samples: new Reservoir(sampleLimit, seedOf(sample.rule)),
						shapes: new Counter(),
					};
					rules.set(sample.rule, acc);
				}
				acc.spans += 1;
				acc.notes.add(path);
				acc.samples.add(sample);
				acc.shapes.add(shapeOf(sample.text), sample);
				const kindAcc = kinds.get(sample.kind) ?? { spans: 0, notes: new Set<string>() };
				kindAcc.spans += 1;
				kindAcc.notes.add(path);
				kinds.set(sample.kind, kindAcc);
				const tray = trays.get(sample.tray);
				if (tray) tray.count += 1;
				else trays.set(sample.tray, { kind: sample.kind, count: 1, sample });
			}
			scanMisses(line, i + 1, path, marks, misses, allMisses, sampleLimit);
		}
		const ms = performance.now() - started;
		timings.push({ path, ms, bytes: Buffer.byteLength(text, "utf8"), lines: lines.length, spans: noteSpans });
		if (noteSpans > 0) notesWithSpans += 1;
		folderStats.spans += noteSpans;
	}

	// Evaluation of each distinct tray with the real evaluator.
	const failures: EvalFailure[] = [];
	let failureSpans = 0;
	for (const [tray, info] of trays) {
		const expected = info.kind === "partial-fill" ? "incomplete" : "ok";
		let status = "error";
		let code = "";
		let message = "";
		try {
			const result = evaluate(tray);
			status = result.status;
			if (result.status !== "ok") {
				code = result.error.code;
				message = result.error.message;
			}
		} catch (error) {
			code = "threw";
			message = error instanceof Error ? error.message : String(error);
		}
		if (status !== expected) {
			failures.push({ tray, expected, status, code, message, count: info.count, example: info.sample });
			failureSpans += info.count;
		}
	}
	failures.sort((a, b) => b.count - a.count || a.tray.localeCompare(b.tray));

	const totalSpans = allSpans.length;
	const msSorted = timings.map((t) => t.ms).sort((a, b) => a - b);
	const totalMs = msSorted.reduce((sum, v) => sum + v, 0);
	const top = (key: "ms" | "spans" | "bytes"): NoteTiming[] =>
		[...timings].sort((a, b) => b[key] - a[key] || a.path.localeCompare(b.path)).slice(0, TOP_NOTES);

	return {
		vault: vaultPath,
		notesScanned: timings.length,
		notesWithSpans,
		skippedDotFolders,
		totalSpans,
		rules: Object.fromEntries(
			[...rules.entries()]
				.sort((a, b) => b[1].spans - a[1].spans)
				.map(([rule, acc]) => [
					rule,
					{
						spans: acc.spans,
						notes: acc.notes.size,
						samples: acc.samples.items,
						shapes: acc.shapes.top(shapeLimit),
					},
				]),
		),
		kinds: Object.fromEntries([...kinds.entries()].map(([k, v]) => [k, { spans: v.spans, notes: v.notes.size }])),
		folders: Object.fromEntries([...folders.entries()].sort((a, b) => b[1].spans - a[1].spans)),
		evaluation: { distinctTrays: trays.size, failures, failureSpans },
		misses: [...misses.entries()]
			.map(([key, acc]) => {
				const [pattern, blocked] = key.split("|");
				return {
					pattern: pattern ?? "",
					inBlocked: blocked === "blocked",
					hits: acc.hits,
					notes: acc.notes.size,
					shapes: acc.shapes.top(shapeLimit),
					samples: acc.samples.items,
				};
			})
			.sort((a, b) => a.pattern.localeCompare(b.pattern) || Number(a.inBlocked) - Number(b.inBlocked)),
		performance: {
			notes: timings.length,
			totalMs,
			msPerNote: timings.length === 0 ? 0 : totalMs / timings.length,
			p50Ms: percentile(msSorted, 0.5),
			p95Ms: percentile(msSorted, 0.95),
			p99Ms: percentile(msSorted, 0.99),
			slowest: top("ms"),
			mostSpans: top("spans"),
			largest: top("bytes"),
		},
		allSpans,
		allMisses,
	};
}

function scanMisses(
	line: string,
	lineNumber: number,
	path: string,
	marks: { from: number; to: number }[],
	misses: Map<string, MissAcc>,
	allMisses: MissSample[],
	sampleLimit: number,
): void {
	let blocked: Interval[] | null = null;
	for (const { name, re } of BROAD_PATTERNS) {
		re.lastIndex = 0;
		for (let m = re.exec(line); m !== null; m = re.exec(line)) {
			const start = m.index;
			const end = start + m[0].length;
			if (m[0].length === 0) re.lastIndex += 1;
			if (marks.some((mark) => mark.from < end && start < mark.to)) continue;
			blocked ??= blockedSourceRanges(line);
			const inBlocked = blocked.some((range) => range.start < end && start < range.end);
			const sample: MissSample = {
				path,
				line: lineNumber,
				column: start + 1,
				text: m[0],
				pattern: name,
				inBlocked,
				context: contextOf(line, start, end),
			};
			allMisses.push(sample);
			const key = `${name}|${inBlocked ? "blocked" : "open"}`;
			let acc = misses.get(key);
			if (!acc) {
				acc = { hits: 0, notes: new Set(), samples: new Reservoir(sampleLimit, seedOf(key)), shapes: new Counter() };
				misses.set(key, acc);
			}
			acc.hits += 1;
			acc.notes.add(path);
			acc.samples.add(sample);
			acc.shapes.add(shapeOf(m[0]), sample);
		}
	}
}

function table(headers: string[], rows: (string | number)[][]): string {
	const head = `| ${headers.join(" | ")} |\n|${headers.map(() => "---").join("|")}|`;
	return [head, ...rows.map((r) => `| ${r.map((c) => String(c).replace(/\|/g, "\\|")).join(" | ")} |`)].join("\n");
}

function fmt(n: number): string {
	return n.toLocaleString("en-US");
}

/** The Markdown summary written next to `summary.json`. */
export function renderSummary(result: ScanResult): string {
	const out: string[] = [];
	out.push("# Vault dry run summary", "");
	out.push(`Vault: \`${result.vault}\``, "");
	out.push(
		`Notes scanned: ${fmt(result.notesScanned)} (${fmt(result.notesWithSpans)} with at least one span). Spans: ${fmt(result.totalSpans)}. Dot folders skipped: ${result.skippedDotFolders}.`,
		"",
	);
	out.push("## Spans per rule", "");
	out.push(
		table(
			["Rule", "Spans", "Notes"],
			Object.entries(result.rules).map(([rule, s]) => [rule, fmt(s.spans), fmt(s.notes)]),
		),
		"",
	);
	out.push("## Spans per kind", "");
	out.push(table(["Kind", "Spans", "Notes"], Object.entries(result.kinds).map(([k, s]) => [k, fmt(s.spans), fmt(s.notes)])), "");
	out.push("## Evaluation", "");
	out.push(`Distinct trays: ${fmt(result.evaluation.distinctTrays)}. Failures: ${result.evaluation.failures.length} trays, ${fmt(result.evaluation.failureSpans)} spans.`, "");
	if (result.evaluation.failures.length > 0) {
		out.push(
			table(
				["Tray", "Expected", "Got", "Code", "Spans", "Example"],
				result.evaluation.failures.slice(0, 40).map((f) => [f.tray, f.expected, f.status, f.code, f.count, `${f.example.path}:${f.example.line}`]),
			),
			"",
		);
	}
	out.push("## Dice-like text without a span", "");
	out.push(
		table(
			["Pattern", "In blocked text", "Hits", "Notes"],
			result.misses.map((m) => [m.pattern, m.inBlocked ? "yes" : "no", fmt(m.hits), fmt(m.notes)]),
		),
		"",
	);
	const p = result.performance;
	out.push("## Performance", "");
	out.push(
		`Scan time ${p.totalMs.toFixed(0)} ms in total, ${p.msPerNote.toFixed(3)} ms per note (median ${p.p50Ms.toFixed(3)}, 95th percentile ${p.p95Ms.toFixed(3)}, 99th ${p.p99Ms.toFixed(3)}).`,
		"",
	);
	out.push(
		table(
			["Slowest note", "ms", "Bytes", "Lines", "Spans"],
			p.slowest.slice(0, 10).map((t) => [t.path, t.ms.toFixed(1), fmt(t.bytes), fmt(t.lines), fmt(t.spans)]),
		),
		"",
	);
	out.push(
		table(
			["Most spans", "Spans", "Bytes", "ms"],
			p.mostSpans.slice(0, 10).map((t) => [t.path, fmt(t.spans), fmt(t.bytes), t.ms.toFixed(1)]),
		),
		"",
	);
	return out.join("\n");
}

/**
 * Write `summary.json`, `summary.md`, `spans.jsonl` and `misses.jsonl`. Refuses
 * an output folder that is the scanned folder or inside it.
 */
export function writeOutputs(result: ScanResult, outDir: string, vaultPath: string): void {
	const vault = real(vaultPath);
	const target = real(outDir);
	if (isInside(target, vault) || isInside(resolve(outDir), resolve(vaultPath))) {
		throw new Error(`Refusing to write inside the scanned folder: ${outDir} is inside ${vaultPath}`);
	}
	mkdirSync(outDir, { recursive: true });
	const { allSpans, allMisses, ...summary } = result;
	writeFileSync(join(outDir, "summary.json"), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
	writeFileSync(join(outDir, "summary.md"), `${renderSummary(result)}\n`, "utf8");
	writeFileSync(join(outDir, "spans.jsonl"), allSpans.map((s) => JSON.stringify(s)).join("\n") + "\n", "utf8");
	writeFileSync(join(outDir, "misses.jsonl"), allMisses.map((s) => JSON.stringify(s)).join("\n") + "\n", "utf8");
}
