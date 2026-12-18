// The example list for the tray input (TRY-01, backlog B3).
//
// The list is ordered by die size and count, not from simple to complex (user
// decision of 2026-12-17, which supersedes the progressive order of decision
// O3). The native filter makes a sorted list easy to scan. Every formula must
// be accepted by the evaluator: a unit test checks each one. The only
// comparisons are `>=` and `<=` (the TRY-01 limitation). The `×` of `2d6×10`
// is U+00D7. The evaluator reads it as `*` (REC-08). `2d6*10` follows it
// because `×` is hard to type (user decision of 2026-12-17).
//
// Pure module: no Obsidian or DOM imports.

export interface Example {
	formula: string;
	/** A short sentence-case description of what the formula does. */
	hint: string;
}

export const EXAMPLES: readonly Example[] = [
	{ formula: "d20", hint: "Roll one twenty-sided die (the 1 is optional)" },
	{ formula: "1d2", hint: "Flip a coin" },
	{ formula: "1d3", hint: "Roll a three-sided die" },
	{ formula: "1d4", hint: "Roll a four-sided die" },
	{ formula: "1d4+1", hint: "Add a bonus to the roll" },
	{ formula: "1d6", hint: "Roll a six-sided die" },
	{ formula: "1d8", hint: "Roll an eight-sided die" },
	{ formula: "1d10", hint: "Roll a ten-sided die" },
	{ formula: "1d12", hint: "Roll a twelve-sided die" },
	{ formula: "1d20", hint: "Roll a twenty-sided die" },
	{ formula: "1d20+5", hint: "Attack roll or ability check with a bonus" },
	{ formula: "1d20>=15", hint: "Check the roll against a target" },
	{ formula: "1d100", hint: "Roll percentile dice" },
	{ formula: "2d6", hint: "Roll two dice and add them" },
	{ formula: "2d6\u00d710", hint: "Multiply the total (treasure)" },
	{ formula: "2d6*10", hint: "Multiply with * (easier to type)" },
	{ formula: "2d20kh", hint: "Advantage: keep the highest die" },
	{ formula: "2d20kl", hint: "Disadvantage: keep the lowest die" },
	{ formula: "3d6", hint: "Roll three dice and add them" },
	{ formula: "4d6dh", hint: "Drop the highest die" },
	{ formula: "4d6dl", hint: "Ability score: drop the lowest die" },
	{ formula: "8d8+16", hint: "Creature hit points" },
];

/**
 * The examples to offer for the text in the input. Blank text gives every
 * example in order. Other text keeps the examples whose formula or hint
 * contains it, ignoring case (user decision of 2026-12-17). The rows stay in
 * list order: a formula match does not rank above a hint match.
 */
export function matchExamples(query: string): Example[] {
	const needle = query.trim().toLowerCase();
	if (needle === "") return [...EXAMPLES];
	return EXAMPLES.filter(
		(example) =>
			example.formula.toLowerCase().includes(needle) ||
			example.hint.toLowerCase().includes(needle),
	);
}
