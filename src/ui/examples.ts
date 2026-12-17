// The progressive example list for the tray input (TRY-01, backlog B3,
// decision O3).
//
// The list starts with the simplest formula and adds one idea at a time, so a
// new user who does not know dice syntax can learn it in order. Every formula
// must be accepted by the evaluator: a unit test checks each one. The only
// comparisons are `>=` and `<=` (the TRY-01 limitation).
//
// Pure module: no Obsidian or DOM imports.

export interface Example {
	formula: string;
	/** A short sentence-case description of what the formula does. */
	hint: string;
}

export const EXAMPLES: readonly Example[] = [
	{ formula: "d20", hint: "Roll one twenty-sided die" },
	{ formula: "2d20", hint: "Roll two dice and add them" },
	{ formula: "d20+5", hint: "Add a bonus" },
	{ formula: "2d6+3", hint: "Roll several dice and add a bonus" },
	{ formula: "4d6dl", hint: "Drop the lowest die" },
	{ formula: "2d20kh", hint: "Keep the highest die (advantage)" },
	{ formula: "1d20>=15", hint: "Check the roll against a target" },
];

/**
 * The examples to offer for the text in the input. Blank text gives every
 * example in order. Other text keeps the examples that contain it, ignoring
 * case.
 */
export function matchExamples(query: string): Example[] {
	const needle = query.trim().toLowerCase();
	if (needle === "") return [...EXAMPLES];
	return EXAMPLES.filter((example) => example.formula.toLowerCase().includes(needle));
}
