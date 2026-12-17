// Contexts of the Live Preview syntax tree that must never be clickable.
//
// Requirement IDs: REC-11 (code, links), PE-05 (frontmatter), PE-01, ENV-01.
// The source-text rules of the recogniser (`mask.ts`, `source-line.ts`) are the
// primary gate; the tree adds what text alone cannot see: fenced and indented
// code, math blocks and frontmatter lines.
//
// UNVERIFIED (S2-T8, risk R4): the token names below come from other plugins'
// sources, not from Obsidian documentation. Obsidian joins token classes with
// `_` (for example `formatting_formatting-code_inline-code`). Check the real
// names in a device run; the product has no diagnostics view that lists them.
//
// The test is exact or prefix on a whole token, never a substring, because
// HyperMD appends user text to the name of a hashtag node, so a tag such as
// `#inline-code` would pass a substring test (S2 Q3).

import type { Interval } from "../recognise/types";

/** The part of a syntax node this module needs. */
export interface TreeNode {
	name: string;
	from: number;
	to: number;
}

const CODE_TOKENS = ["inline-code", "formatting-code", "hmd-indented-code"];
const CODE_PREFIXES = ["hmd-codeblock", "hypermd-codeblock"];
const FRONTMATTER_TOKENS = ["hmd-frontmatter"];
const MATH_PREFIXES = ["math", "hypermd-math"];
const LINK_TOKENS = [
	"hmd-internal-link",
	"formatting-link",
	"link-alias",
	"hmd-external-link",
	"url",
	"string_url",
];

function tokensOf(name: string): string[] {
	return name.split(/[_\s]+/).filter((token) => token.length > 0);
}

function hasToken(tokens: string[], list: string[]): boolean {
	return tokens.some((token) => list.includes(token.toLowerCase()));
}

function hasPrefix(tokens: string[], prefixes: string[]): boolean {
	return tokens.some((token) => prefixes.some((prefix) => token.toLowerCase().startsWith(prefix)));
}

/** Whether a node name marks text that must not be clickable. */
export function isExcludedNodeName(name: string): boolean {
	const tokens = tokensOf(name);
	// A hashtag node carries user text in its name; read none of it.
	if (tokens.some((token) => token.toLowerCase().startsWith("hashtag"))) return false;
	const isCode = hasToken(tokens, CODE_TOKENS) || hasPrefix(tokens, CODE_PREFIXES);
	if (isCode) return true;
	if (hasToken(tokens, FRONTMATTER_TOKENS)) return true;
	if (hasPrefix(tokens, MATH_PREFIXES)) return true;
	if (hasToken(tokens, LINK_TOKENS)) return true;
	// `comment` is also used inside code blocks, so it only counts on its own.
	if (hasToken(tokens, ["comment"])) return true;
	return false;
}

/** Excluded intervals (document positions) from a list of nodes. */
export function excludedIntervals(nodes: Iterable<TreeNode>): Interval[] {
	const out: Interval[] = [];
	for (const node of nodes) {
		if (node.to > node.from && isExcludedNodeName(node.name)) out.push({ start: node.from, end: node.to });
	}
	return out;
}
