// Spike S8: build spikes/corpus.json from spikes/scripts/corpus-spec.json.
//
// Reads the vault read-only. For each spec entry it locates the line by an
// anchor, copies the exact text, and resolves every expected span to an exact
// substring of that text, so the corpus never holds text that is not in the
// vault. Excerpts only; never the whole file.
//
// Usage: node spikes/scripts/build-corpus.mjs <vault-out-dir>

import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const vault = process.argv[2];
if (!vault) {
	console.error("Usage: node build-corpus.mjs <vault-out-dir>");
	process.exit(2);
}
const spec = JSON.parse(readFileSync(join(here, "corpus-spec.json"), "utf8"));

const fileCache = new Map();
function linesOf(file) {
	let lines = fileCache.get(file);
	if (!lines) {
		lines = readFileSync(join(vault, file), "utf8").split("\n").map((l) => l.replace(/\r$/, ""));
		fileCache.set(file, lines);
	}
	return lines;
}

const LONG = 400;
const problems = [];
const cases = [];

function resolveText(entry, line) {
	if (entry.scope === "cell") {
		const cells = line.split(/(?<!\\)\|/);
		const cell = cells.find((c) => (entry.anchorRe ? new RegExp(entry.anchorRe, "u").test(c) : c.includes(entry.anchor)));
		if (!cell) return null;
		return { text: cell.trim(), scope: "cell" };
	}
	const wantExcerpt = entry.scope === "excerpt" || (entry.scope === undefined && line.length > LONG);
	if (!wantExcerpt) return { text: line, scope: "line" };
	let at;
	if (entry.anchorRe) at = line.search(new RegExp(entry.anchorRe, "u"));
	else at = line.indexOf(entry.anchor);
	const before = entry.before ?? 70;
	const after = entry.after ?? 150;
	const start = Math.max(0, at - before);
	const end = Math.min(line.length, at + (entry.anchor ? entry.anchor.length : 20) + after);
	return { text: line.slice(start, end), scope: start === 0 && end === line.length ? "line" : "excerpt" };
}

function resolveSpan(item, text) {
	if (typeof item === "string") return text.includes(item) ? item : null;
	const m = new RegExp(item.re, "u").exec(text);
	return m ? m[0] : null;
}

spec.forEach((entry, index) => {
	const key = entry.key ?? `spec#${index}`;
	let text;
	let source;
	let scope = "line";
	if (entry.constructed) {
		text = entry.text;
		source = "constructed";
	} else {
		let lines;
		try {
			lines = linesOf(entry.file);
		} catch {
			problems.push(`${key}: cannot read ${entry.file}`);
			return;
		}
		const matches = (line) => (entry.anchorRe ? new RegExp(entry.anchorRe, "u").test(line) : line.includes(entry.anchor));
		let lineNo = -1;
		if (entry.line && lines[entry.line - 1] !== undefined && matches(lines[entry.line - 1])) {
			lineNo = entry.line;
		} else {
			let seen = 0;
			for (let i = 0; i < lines.length; i += 1) {
				if (matches(lines[i])) {
					seen += 1;
					if (seen === (entry.nth ?? 1)) {
						lineNo = i + 1;
						break;
					}
				}
			}
			if (entry.line && lineNo > 0 && lineNo !== entry.line) {
				problems.push(`${key}: note, line moved from ${entry.line} to ${lineNo}`);
			}
		}
		if (lineNo < 0) {
			problems.push(`${key}: anchor not found in ${entry.file}: ${entry.anchor ?? entry.anchorRe}`);
			return;
		}
		const resolved = resolveText(entry, lines[lineNo - 1]);
		if (!resolved) {
			problems.push(`${key}: anchor not found in a cell of ${entry.file}:${lineNo}`);
			return;
		}
		text = resolved.text;
		scope = resolved.scope;
		source = `${entry.file}:${lineNo}`;
	}

	const spans = [];
	for (const item of entry.spans ?? []) {
		const exact = resolveSpan(item, text);
		if (exact === null) {
			problems.push(`${key}: span not in text: ${JSON.stringify(item)}`);
			return;
		}
		spans.push(exact);
	}
	const mustNot = [];
	for (const item of entry.mustNotClick ?? []) {
		const exact = resolveSpan(item, text);
		if (exact === null) {
			problems.push(`${key}: mustNotClick not in text: ${JSON.stringify(item)}`);
			return;
		}
		mustNot.push(exact);
	}
	const trays = (entry.trays ?? []).map((t, i) => (t === "=span" ? spans[i] : t));
	if (trays.length !== spans.length) {
		problems.push(`${key}: ${spans.length} spans but ${trays.length} trays`);
		return;
	}
	const spanKinds = spans.map((_, i) => (entry.spanKinds ? entry.spanKinds[i] : entry.kind));
	const kind = spans.length === 0 ? "no-roll" : spanKinds[0];
	if (entry.kind !== kind && spans.length > 0) {
		problems.push(`${key}: kind ${entry.kind} differs from first span kind ${kind}`);
	}
	const out = {
		id: "",
		source,
		scope,
		text,
		expectedSpans: spans,
		kind,
		spanKinds,
		expectedTray: trays.length > 0 ? trays[0] : null,
		expectedTrays: trays,
		requirement: entry.requirement,
		relatedRequirements: entry.related ?? [],
		category: entry.category,
		mustNotClick: mustNot,
	};
	if (entry.inferred) {
		out.inferred = true;
		out.inferredWhy = entry.inferredWhy ?? "";
	}
	if (entry.constructed) out.constructed = true;
	if (entry.note) out.note = entry.note;
	if (entry.conflict) out.conflict = entry.conflict;
	cases.push(out);
});

cases.forEach((c, i) => {
	c.id = `c${String(i + 1).padStart(3, "0")}`;
});

writeFileSync(
	join(here, "..", "corpus.json"),
	`${JSON.stringify(
		{
			about:
				"Recogniser test corpus (spike S8). Excerpts of real vault lines or cells, copied read-only from fivetools-md/out. expectedSpans are the substrings that must be clickable; mustNotClick are substrings that must stay plain. Entries marked inferred rest on the document's inference, not on a user decision.",
			baseline: "docs/dice-roller-requirements.md revision 11",
			cases,
		},
		null,
		"\t",
	)}\n`,
	"utf8",
);

console.log(`cases written: ${cases.length}`);
for (const p of problems) console.log(`PROBLEM ${p}`);
