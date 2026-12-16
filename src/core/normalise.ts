// Input normalisation at roll time (REC-08). The note text is never changed;
// this only affects what the evaluator reads. It applies to every roll,
// including a formula typed into the tray input (TRY-01).
//
// Pure module: no Obsidian or DOM imports.

const MINUS_LOOKALIKES = /[\u2212\u2013\u2012\u2010\u2011\uFE63\uFF0D]/g;
const PLUS_LOOKALIKES = /[\uFF0B\uFE62]/g;

/**
 * Translate the multiplication sign (U+00D7) to `*`, the division sign
 * (U+00F7) to `/`, and the sign look-alikes to ASCII `+` and `-`.
 * Deliberately excluded (REC-08): em dash U+2014 and horizontal bar U+2015.
 * The letter x is not a multiplication sign.
 */
export function normaliseFormula(input: string): string {
	return input
		.replace(/\u00D7/g, "*")
		.replace(/\u00F7/g, "/")
		.replace(MINUS_LOOKALIKES, "-")
		.replace(PLUS_LOOKALIKES, "+");
}
