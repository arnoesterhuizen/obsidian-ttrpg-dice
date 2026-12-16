// Tokeniser and recursive-descent parser for typed and recognised formulas.
//
// Requirement IDs: REC-01 (dice expressions), REC-08 (separators, decimals,
// normalised operators), TRY-01 (kh kl dh dl, typed formulas), REC-05, REC-09,
// REC-12 (unfinished text is `incomplete`, not an error), REC-07 (never throws).
//
// Precedence, lowest to highest:
//   comparison (>= <=, at most one, top level only)
//   + -
//   * /
//   unary + -
//   number, dice term, parenthesised sum
//
// The comparison sits at the lowest level, so `1d20>=8+5` is `1d20>=(8+5)`.
//
// Numbers: digit groups joined by a separator (comma, thin space, U+202F,
// U+00A0, apostrophe, U+2019; plain space only directly after an operator,
// Q28), optionally followed by a period and digits (a decimal). A period is a
// decimal point only, never a separator (revision 12, decision 2).
//
// Pure module: no Obsidian or DOM imports.

import { FormulaError } from "./errors";
import type {
	BinaryOp,
	CompareOp,
	DiceNode,
	ErrorCode,
	EvalError,
	ExprNode,
	KeepDropOp,
	NumNode,
	RootNode,
} from "./types";

type Token =
	| { kind: "num"; node: NumNode; pos: number }
	| { kind: "dice"; node: DiceNode; pos: number }
	| { kind: "op"; op: BinaryOp | CompareOp; pos: number }
	| { kind: "lparen" | "rparen"; pos: number }
	| { kind: "eof"; pos: number }
	| { kind: "error"; error: EvalError; pos: number };

export type ParseResult =
	| { ok: true; root: RootNode }
	| { ok: false; error: EvalError };

export interface ParseOptions {
	maxDice: number;
}

// `1d20`, `d6`, `2d20kh`, `2d20kh1`, `4d6dl`. Case-insensitive.
const DICE_RE = /(\d*)d(\d+)(?:(kh|kl|dh|dl)(\d*))?/iy;
// A dangling `2d` at the end of the input is unfinished, not wrong.
const DANGLING_DICE_RE = /\d*d\s*$/iy;
const INT_RE = /\d+/y;
// The period is deliberately absent: it is a decimal point only.
const SEPARATORS = ",\\u2009\\u202F\\u00A0'\\u2019";
// A digit group, then groups of exactly three digits, then no further digit.
const GROUPED_RE = new RegExp(`\\d{1,3}(?:[${SEPARATORS}]\\d{3})+(?!\\d)`, "y");
// Q28: a plain space separates thousands only in a number after an operator.
const GROUPED_PLAIN_SPACE_RE = new RegExp(
	`\\d{1,3}(?:[${SEPARATORS} ]\\d{3})+(?!\\d)`,
	"y",
);
// A decimal part needs a digit on both sides of the period.
const DECIMAL_TAIL_RE = /\.\d+/y;
const SEPARATOR_CHARS = new RegExp(`[${SEPARATORS} ]`, "g");

function fail(code: ErrorCode, message: string, position: number): EvalError {
	return { code, message, position };
}

function matchAt(re: RegExp, text: string, pos: number): RegExpExecArray | null {
	re.lastIndex = pos;
	return re.exec(text);
}

function tokenise(text: string, options: ParseOptions): Token[] {
	const tokens: Token[] = [];
	let pos = 0;
	const push = (token: Token): void => {
		tokens.push(token);
	};
	while (pos < text.length) {
		const ch = text.charAt(pos);
		if (/\s/.test(ch)) {
			pos += 1;
			continue;
		}
		const start = pos;
		const dice = matchAt(DICE_RE, text, pos);
		if (dice) {
			const count = dice[1] ? Number(dice[1]) : 1;
			const sides = Number(dice[2]);
			if (!Number.isSafeInteger(sides) || sides < 1) {
				push({
					kind: "error",
					pos: start,
					error: fail("invalid-dice", `A die needs at least 1 side: ${dice[0]}`, start),
				});
				return tokens;
			}
			if (!Number.isSafeInteger(count) || count > options.maxDice) {
				push({
					kind: "error",
					pos: start,
					error: fail("too-many-dice", `More than ${options.maxDice} dice: ${dice[0]}`, start),
				});
				return tokens;
			}
			const op = dice[3]?.toLowerCase() as KeepDropOp | undefined;
			const keepDrop = op ? { op, n: dice[4] ? Number(dice[4]) : 1 } : null;
			push({
				kind: "dice",
				pos: start,
				node: { type: "dice", count, sides, keepDrop, text: dice[0] },
			});
			pos += dice[0].length;
			continue;
		}
		if (/\d/.test(ch)) {
			const last = tokens[tokens.length - 1];
			const afterOperator = last !== undefined && last.kind === "op";
			const grouped = matchAt(afterOperator ? GROUPED_PLAIN_SPACE_RE : GROUPED_RE, text, pos);
			const whole = grouped ?? matchAt(INT_RE, text, pos);
			if (!whole) {
				pos += 1;
				continue;
			}
			const tail = matchAt(DECIMAL_TAIL_RE, text, pos + whole[0].length);
			const literal = whole[0] + (tail ? tail[0] : "");
			const value = Number(literal.replace(SEPARATOR_CHARS, ""));
			if (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER) {
				push({
					kind: "error",
					pos: start,
					error: fail("unexpected-token", `Number too large: ${literal}`, start),
				});
				return tokens;
			}
			push({ kind: "num", pos: start, node: { type: "num", value, text: literal } });
			pos += literal.length;
			continue;
		}
		if (matchAt(DANGLING_DICE_RE, text, pos)) {
			push({
				kind: "error",
				pos: start,
				error: fail("incomplete", "The dice term is unfinished", text.length),
			});
			return tokens;
		}
		const two = text.slice(pos, pos + 2);
		if (two === ">=" || two === "<=") {
			push({ kind: "op", op: two, pos });
			pos += 2;
			continue;
		}
		if ("+-*/".includes(ch)) {
			push({ kind: "op", op: ch as BinaryOp, pos });
			pos += 1;
			continue;
		}
		if (ch === "(") {
			push({ kind: "lparen", pos });
			pos += 1;
			continue;
		}
		if (ch === ")") {
			push({ kind: "rparen", pos });
			pos += 1;
			continue;
		}
		if (ch === ">" || ch === "<" || ch === "=") {
			push({
				kind: "error",
				pos,
				error: fail("unsupported-operator", `Only >= and <= are supported, not ${ch}`, pos),
			});
			return tokens;
		}
		push({
			kind: "error",
			pos,
			error: fail("unexpected-character", `Unexpected character: ${ch}`, pos),
		});
		return tokens;
	}
	push({ kind: "eof", pos: text.length });
	return tokens;
}

class Parser {
	private index = 0;

	constructor(
		private readonly tokens: Token[],
		private readonly length: number,
	) {}

	private peek(): Token {
		const token = this.tokens[this.index] ?? { kind: "eof", pos: this.length };
		if (token.kind === "error") throw new FormulaError(token.error);
		return token;
	}

	private next(): Token {
		const token = this.peek();
		this.index += 1;
		return token;
	}

	parseRoot(): RootNode {
		const left = this.parseSum();
		const token = this.peek();
		let root: RootNode = left;
		if (token.kind === "op" && (token.op === ">=" || token.op === "<=")) {
			this.next();
			const right = this.parseSum();
			root = { type: "cmp", op: token.op, left, right };
		}
		const rest = this.peek();
		if (rest.kind !== "eof") {
			throw new FormulaError(fail("unexpected-token", "Unexpected input after the formula", rest.pos));
		}
		return root;
	}

	private parseSum(): ExprNode {
		let left = this.parseProduct();
		for (;;) {
			const token = this.peek();
			if (token.kind === "op" && (token.op === "+" || token.op === "-")) {
				this.next();
				left = { type: "bin", op: token.op, left, right: this.parseProduct() };
			} else {
				return left;
			}
		}
	}

	private parseProduct(): ExprNode {
		let left = this.parseUnary();
		for (;;) {
			const token = this.peek();
			if (token.kind === "op" && (token.op === "*" || token.op === "/")) {
				this.next();
				left = { type: "bin", op: token.op, left, right: this.parseUnary() };
			} else {
				return left;
			}
		}
	}

	private parseUnary(): ExprNode {
		const token = this.peek();
		if (token.kind === "op" && (token.op === "+" || token.op === "-")) {
			this.next();
			return { type: "unary", op: token.op, operand: this.parseUnary() };
		}
		return this.parsePrimary();
	}

	private parsePrimary(): ExprNode {
		const token = this.next();
		switch (token.kind) {
			case "num":
			case "dice":
				return token.node;
			case "lparen": {
				const inner = this.parseSum();
				const close = this.next();
				if (close.kind === "rparen") return { type: "paren", inner };
				if (close.kind === "eof") {
					throw new FormulaError(fail("incomplete", "A parenthesis is still open", close.pos));
				}
				throw new FormulaError(fail("unexpected-token", "Expected a closing parenthesis", close.pos));
			}
			case "eof":
				throw new FormulaError(fail("incomplete", "The formula ends where a value is expected", token.pos));
			default:
				throw new FormulaError(
					fail("unexpected-token", "Expected a number, dice term or parenthesis", token.pos),
				);
		}
	}
}

export function parseFormula(normalised: string, options: ParseOptions): ParseResult {
	if (normalised.trim() === "") {
		return { ok: false, error: fail("empty", "The formula is empty", 0) };
	}
	try {
		const tokens = tokenise(normalised, options);
		return { ok: true, root: new Parser(tokens, normalised.length).parseRoot() };
	} catch (caught) {
		if (caught instanceof FormulaError) return { ok: false, error: caught.detail };
		throw caught;
	}
}
