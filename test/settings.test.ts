import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS } from "../src/settings";

describe("DEFAULT_SETTINGS", () => {
	it("keeps notifications for five seconds by default", () => {
		expect(DEFAULT_SETTINGS.notificationSeconds).toBe(5);
	});
});
