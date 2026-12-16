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
