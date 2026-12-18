// Tests of the read-only vault dry-run scan tool (milestone M4).
// Requirement IDs: PE-08 (false-positive preference, the tool reports both
// directions), REC-01 to REC-12 (the tool runs the real recogniser).
//
// The tool must count spans, report samples with path and line, and never
// write into the scanned folder.
import { createHash } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import { scanVault, writeOutputs } from "../../scripts/vault-dry-run/scan";

const here = dirname(fileURLToPath(import.meta.url));
const fixture = join(here, "..", "fixtures", "vault-dry-run");
const scratch: string[] = [];

function tempDir(): string {
	const dir = mkdtempSync(join(tmpdir(), "dry-run-test-"));
	scratch.push(dir);
	return dir;
}

afterEach(() => {
	for (const dir of scratch.splice(0)) rmSync(dir, { recursive: true, force: true });
});

/** A fingerprint of every file and folder under a path: relative path, size, mtime, content hash. */
function fingerprint(root: string): string[] {
	const out: string[] = [];
	const walk = (dir: string): void => {
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			const full = join(dir, entry.name);
			const stat = statSync(full);
			const hash = entry.isFile() ? createHash("sha1").update(readFileSync(full)).digest("hex") : "dir";
			out.push(`${relative(root, full)}|${stat.size}|${stat.mtimeMs}|${hash}`);
			if (entry.isDirectory()) walk(full);
		}
	};
	walk(root);
	return out.sort();
}

describe("scanVault counts", () => {
	it("scans the markdown notes and skips dot folders and other file types", () => {
		const result = scanVault(fixture);
		expect(result.notesScanned).toBe(4);
		expect(result.skippedDotFolders).toBeGreaterThanOrEqual(1);
	});

	it("counts spans and notes per rule", () => {
		const result = scanVault(fixture);
		const dc = result.rules["dc"];
		expect(dc?.spans).toBe(3);
		expect(dc?.notes).toBe(2);
		const formula = result.rules["formula"];
		expect(formula?.spans).toBeGreaterThanOrEqual(2);
		expect(result.kinds["roll"]?.spans).toBeGreaterThan(0);
		expect(result.totalSpans).toBe(Object.values(result.rules).reduce((sum, r) => sum + r.spans, 0));
	});

	it("skips frontmatter and fenced code", () => {
		const result = scanVault(fixture);
		const all = Object.values(result.rules).flatMap((r) => r.samples.map((s) => s.text));
		expect(all).not.toContain("9d9");
		expect(all).not.toContain("DC 99");
	});

	it("reports samples with path, line, column, text and context", () => {
		const result = scanVault(fixture);
		const sample = result.rules["dc"]?.samples.find((s) => s.text === "DC 15");
		expect(sample).toBeDefined();
		expect(sample?.path).toBe("creature/Test Beast.md");
		expect(sample?.line).toBe(8);
		expect(sample?.context).toContain("DC 15");
		expect(sample?.tray).toBe("1d20>=15");
	});

	it("limits the samples per rule", () => {
		const result = scanVault(fixture, { sampleLimit: 1 });
		expect(result.rules["dc"]?.samples).toHaveLength(1);
		expect(result.rules["dc"]?.spans).toBe(3);
	});
});

describe("scanVault evaluation, misses and timing", () => {
	it("evaluates each distinct tray and lists failures", () => {
		const result = scanVault(fixture);
		expect(result.evaluation.distinctTrays).toBeGreaterThan(0);
		expect(Array.isArray(result.evaluation.failures)).toBe(true);
	});

	it("reports a dice-like text that has no span as a miss", () => {
		const result = scanVault(fixture);
		const missed = result.misses.flatMap((m) => m.samples.map((s) => s.text));
		expect(missed.join(" ")).toContain("+3");
	});

	it("marks a miss inside inline code or link text as blocked, and an open miss as not blocked", () => {
		const result = scanVault(fixture);
		const blocked = result.misses.filter((m) => m.inBlocked && m.pattern === "dice").flatMap((m) => m.samples.map((s) => s.text));
		expect(blocked).toEqual(expect.arrayContaining(["1d6", "2d4", "3d9"]));
		const open = result.misses.filter((m) => !m.inBlocked).flatMap((m) => m.samples.map((s) => s.text));
		expect(open).toContain("+3");
		expect(open).not.toContain("1d6");
	});

	it("times every note", () => {
		const result = scanVault(fixture);
		expect(result.performance.notes).toBe(4);
		expect(result.performance.slowest.length).toBeGreaterThan(0);
		expect(result.performance.slowest[0]?.path).toBeTypeOf("string");
	});
});

describe("read-only guarantee", () => {
	it("leaves the scanned folder byte-for-byte unchanged, also when it writes output elsewhere", () => {
		const before = fingerprint(fixture);
		const out = tempDir();
		const result = scanVault(fixture);
		writeOutputs(result, out, fixture);
		expect(fingerprint(fixture)).toEqual(before);
		expect(readdirSync(out)).toEqual(expect.arrayContaining(["summary.json", "summary.md", "spans.jsonl"]));
	});

	it("refuses an output folder inside the scanned folder and writes nothing there", () => {
		const before = fingerprint(fixture);
		const result = scanVault(fixture);
		expect(() => writeOutputs(result, join(fixture, "out"), fixture)).toThrow(/inside the scanned folder/);
		expect(() => writeOutputs(result, fixture, fixture)).toThrow(/inside the scanned folder/);
		expect(fingerprint(fixture)).toEqual(before);
	});

	it("throws for a vault path that is not a folder", () => {
		expect(() => scanVault(join(fixture, "does-not-exist"))).toThrow(/not a folder/);
	});
});
