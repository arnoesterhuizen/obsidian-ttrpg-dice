// Command ids. Stable after release. Never rename them.
//
// Requirement IDs: TRY-01 (open the tray), INT-03 (roll the formula at the caret).

export const COMMAND_IDS = {
	openTray: "open-dice-tray",
	rollAtCursor: "roll-formula-at-cursor",
} as const;
