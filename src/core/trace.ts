// Step trace (RES-03, RES-04) as data, plus a plain-text renderer for tests.
//
// Requirement IDs: RES-04 (as many lines as necessary and no more; first 5
// dice then `...`; dropped dice struck through), RES-03 (outcome in the
// result line), REC-08 and Q40 (the result line shows rounded values; the
// formula, dice and sum lines stay unrounded), TRY-01 (kh kl dh dl dropped
// dice), Q29 (the full dice list is kept for tap-to-expand).
//
// Pure module: no Obsidian or DOM imports.

import { roundHalfUp } from "./round";
import type {
	CompareOp,
	DiceGroupView,
	DieView,
	TraceLine,
	TraceLineKind,
	TracePart,
} from "./types";

export type Rolled =
	| { type: "num"; value: number }
	| { type: "dice"; value: number; group: DiceGroupView }
	| { type: "unary"; value: number; op: "+" | "-"; operand: Rolled }
	| { type: "bin"; value: number; op: "+" | "-" | "*" | "/"; left: Rolled; right: Rolled }
	| { type: "paren"; value: number; inner: Rolled };

export interface RolledCompare {
	op: CompareOp;
	left: Rolled;
	right: Rolled;
}

type Mode = "dice" | "sum";

function diceParts(dice: DieView[], maxShown: number): TracePart {
	const shown = dice.slice(0, maxShown);
	return {
		type: "dice",
		dice,
		shown,
		overflow: dice.length > shown.length,
		bracketed: dice.length !== 1 || dice.some((die) => die.dropped),
	};
}

function build(node: Rolled, mode: Mode, maxShown: number): TracePart[] {
	switch (node.type) {
		case "num":
			return [{ type: "text", text: String(node.value) }];
		case "dice":
			return mode === "dice"
				? [diceParts(node.group.dice, maxShown)]
				: [{ type: "text", text: String(node.group.total) }];
		case "unary":
			return [{ type: "text", text: node.op }, ...build(node.operand, mode, maxShown)];
		case "bin":
			return [
				...build(node.left, mode, maxShown),
				{ type: "text", text: node.op },
				...build(node.right, mode, maxShown),
			];
		case "paren":
			return [
				{ type: "text", text: "(" },
				...build(node.inner, mode, maxShown),
				{ type: "text", text: ")" },
			];
	}
}

function merge(parts: TracePart[]): TracePart[] {
	const out: TracePart[] = [];
	for (const part of parts) {
		const last = out[out.length - 1];
		if (part.type === "text" && last?.type === "text") {
			out[out.length - 1] = { type: "text", text: last.text + part.text };
		} else {
			out.push(part);
		}
	}
	return out;
}

// PROTOTYPE-ONLY: a plain-text renderer used by the tests. The tray view
// (phase B) renders the parts as DOM; strike-through and expand are data.
export function renderParts(parts: TracePart[]): string {
	return parts
		.map((part) => {
			if (part.type === "text") return part.text;
			const cell = (die: DieView): string => (die.dropped ? `~~${die.value}~~` : String(die.value));
			if (!part.bracketed) return part.dice.map(cell).join(",");
			return `[${part.shown.map(cell).join(",")}${part.overflow ? ",..." : ""}]`;
		})
		.join("");
}

// PROTOTYPE-ONLY: plain-text rendering of the full list (Q29), for the tests.
export function renderExpanded(parts: TracePart[]): string {
	return renderParts(
		parts.map((part) =>
			part.type === "dice" ? { ...part, shown: part.dice, overflow: false } : part,
		),
	);
}

export interface TraceInput {
	formula: string;
	root: Rolled | RolledCompare;
	/** The rounded total (Q40). */
	total: number;
	maxShown: number;
}

function isCompare(root: Rolled | RolledCompare): root is RolledCompare {
	return "left" in root && "op" in root && !("type" in root);
}

/**
 * Lines: formula, dice listed, dice summed, result. A line that renders the
 * same as the one before it is dropped, so `1d20+5` gives three lines and
 * `1d6>=5` gives two (`1d6>=5`, `4>=5`). The result line shows rounded
 * values, both sides of a comparison included (Q40).
 */
export function buildTrace(input: TraceInput): TraceLine[] {
	const { root, maxShown } = input;
	const withMode = (mode: Mode): TracePart[] =>
		isCompare(root)
			? merge([
					...build(root.left, mode, maxShown),
					{ type: "text", text: root.op },
					...build(root.right, mode, maxShown),
				])
			: merge(build(root, mode, maxShown));
	const result: TracePart[] = isCompare(root)
		? [{ type: "text", text: `${roundHalfUp(root.left.value)}${root.op}${roundHalfUp(root.right.value)}` }]
		: [{ type: "text", text: String(input.total) }];
	const candidates: Array<{ kind: TraceLineKind; parts: TracePart[] }> = [
		{ kind: "formula", parts: [{ type: "text", text: input.formula }] },
		{ kind: "dice", parts: withMode("dice") },
		{ kind: "sum", parts: withMode("sum") },
		{ kind: "result", parts: result },
	];
	const lines: TraceLine[] = [];
	let previous = "";
	for (const line of candidates) {
		const text = renderParts(line.parts);
		if (text === previous) continue;
		lines.push(line);
		previous = text;
	}
	return lines;
}
