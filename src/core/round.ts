// Round half up (REC-08, RES-03, RES-04; user decision Q40).
//
// Add one half and take the floor: 3.5 gives 4, 2.5 gives 3, -2.5 gives -2,
// -3.5 gives -3 (not away from zero). Applied to the displayed total, the
// notification total and both sides of a comparison; never to the intermediate
// tray lines.
//
// Pure module: no Obsidian or DOM imports.

export function roundHalfUp(value: number): number {
	return Math.floor(value + 0.5);
}

/**
 * Division rounds down (REC-08, RES-03, RES-04; user decision of 2026-12-17,
 * as the D&D rules halve a value): a quotient that is not a whole number goes
 * to the next lower whole number. The floor is toward minus infinity, so 7/2
 * gives 3 and -7/2 gives -4. The quotient is trimmed to 12 significant digits
 * first, so 0.3/0.1 (2.9999999999999996 in binary) gives 3, not 2.
 */
export function divideRoundDown(a: number, b: number): number {
	return Math.floor(Number((a / b).toPrecision(12)));
}
