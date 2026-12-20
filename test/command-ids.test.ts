// Command ids are stable after release. They live in one module (TRY-01, INT-03).
import { describe, expect, it } from "vitest";
import { COMMAND_IDS } from "../src/command-ids";

describe("COMMAND_IDS", () => {
	it("holds the two released command ids", () => {
		expect(COMMAND_IDS).toEqual({
			openTray: "open-dice-tray",
			rollAtCursor: "roll-formula-at-cursor",
		});
	});
});
