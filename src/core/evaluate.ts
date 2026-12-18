// Evaluate a formula against an injected random source.
//
// Requirement IDs: REC-01, REC-08 (normalise at roll time, comparison last,
// round half up on the total and on both comparison sides, Q40; a division
// rounds down where it happens, Q44), TRY-01
// (typed formulas, kh kl dh dl), RES-03 (outcome words), RES-04 (trace),
// REC-05, REC-09, REC-12 (`incomplete` for partial fills), REC-07 (never
// throws on bad input).
//
// Pure module: no Obsidian or DOM imports.

import { FormulaError } from "./errors";
import { normaliseFormula } from "./normalise";
import { parseFormula } from "./parser";
import { defaultRng } from "./rng";
import { roundHalfUp } from "./round";
import { buildTrace, type Rolled, type RolledCompare } from "./trace";
import type {
	DiceGroupView,
	DiceNode,
	DieView,
	EvalError,
	EvalOptions,
	EvalResult,
	ExprNode,
	Outcome,
	Rng,
} from "./types";

const DEFAULT_MAX_DICE = 10_000;
const DEFAULT_MAX_SHOWN = 5;

/** Mark which dice are dropped. Ties keep the earlier die. */
function markDropped(values: number[], keepDrop: DiceNode["keepDrop"]): boolean[] {
	if (!keepDrop) return values.map(() => false);
	const descending = keepDrop.op === "kh" || keepDrop.op === "dh";
	const order = values
		.map((value, index) => ({ value, index }))
		.sort((a, b) => (descending ? b.value - a.value : a.value - b.value) || a.index - b.index);
	const chosen = new Set(order.slice(0, keepDrop.n).map((entry) => entry.index));
	const keeping = keepDrop.op === "kh" || keepDrop.op === "kl";
	return values.map((_, index) => (keeping ? !chosen.has(index) : chosen.has(index)));
}

function rollDice(node: DiceNode, rng: Rng): DiceGroupView {
	const values: number[] = [];
	for (let i = 0; i < node.count; i += 1) {
		values.push(Math.floor(rng() * node.sides) + 1);
	}
	const dropped = markDropped(values, node.keepDrop);
	const dice: DieView[] = values.map((value, index) => ({ value, dropped: dropped[index] ?? false }));
	const total = dice.reduce((sum, die) => (die.dropped ? sum : sum + die.value), 0);
	return { notation: node.text, count: node.count, sides: node.sides, keepDrop: node.keepDrop, dice, total };
}

function rollExpr(node: ExprNode, rng: Rng, groups: DiceGroupView[]): Rolled {
	switch (node.type) {
		case "num":
			return { type: "num", value: node.value };
		case "dice": {
			const group = rollDice(node, rng);
			groups.push(group);
			return { type: "dice", value: group.total, group };
		}
		case "unary": {
			const operand = rollExpr(node.operand, rng, groups);
			return { type: "unary", op: node.op, operand, value: node.op === "-" ? -operand.value : operand.value };
		}
		case "paren": {
			const inner = rollExpr(node.inner, rng, groups);
			return { type: "paren", inner, value: inner.value };
		}
		case "bin": {
			const left = rollExpr(node.left, rng, groups);
			const right = rollExpr(node.right, rng, groups);
			if (node.op === "/" && right.value === 0) {
				const error: EvalError = { code: "division-by-zero", message: "Division by zero", position: 0 };
				throw new FormulaError(error);
			}
			const value = apply(node.op, left.value, right.value);
			return { type: "bin", op: node.op, left, right, value };
		}
	}
}

function apply(op: "+" | "-" | "*" | "/", a: number, b: number): number {
	switch (op) {
		case "+":
			return a + b;
		case "-":
			return a - b;
		case "*":
			return a * b;
		case "/":
			// Q44: a division rounds down (toward minus infinity), as the 5e rules halve a value.
			return Math.floor(a / b);
	}
}

export function evaluate(input: string, options: EvalOptions = {}): EvalResult {
	const rng = options.rng ?? defaultRng;
	const maxShown = options.maxShownDice ?? DEFAULT_MAX_SHOWN;
	const formula = input.trim();
	const normalised = normaliseFormula(formula);
	const parsed = parseFormula(normalised, { maxDice: options.maxDice ?? DEFAULT_MAX_DICE });
	if (!parsed.ok) {
		const unfinished = parsed.error.code === "incomplete" || parsed.error.code === "empty";
		return { status: unfinished ? "incomplete" : "error", formula, normalised, error: parsed.error };
	}
	const groups: DiceGroupView[] = [];
	try {
		const root = parsed.root;
		let rolled: Rolled | RolledCompare;
		let total: number;
		let outcome: Outcome | null = null;
		if (root.type === "cmp") {
			const left = rollExpr(root.left, rng, groups);
			const right = rollExpr(root.right, rng, groups);
			rolled = { op: root.op, left, right };
			// Q40: both sides are rounded before they are compared.
			const rolledValue = roundHalfUp(left.value);
			const target = roundHalfUp(right.value);
			total = rolledValue;
			const succeeded = root.op === ">=" ? rolledValue >= target : rolledValue <= target;
			outcome = {
				op: root.op,
				rolled: rolledValue,
				target,
				succeeded,
				word: succeeded ? "succeeded" : "failed",
			};
		} else {
			rolled = rollExpr(root, rng, groups);
			total = roundHalfUp(rolled.value);
		}
		const lines = buildTrace({ formula, root: rolled, total, maxShown });
		return { status: "ok", formula, normalised, total, lines, groups, outcome };
	} catch (caught) {
		if (caught instanceof FormulaError) {
			return { status: "error", formula, normalised, error: caught.detail };
		}
		throw caught;
	}
}
