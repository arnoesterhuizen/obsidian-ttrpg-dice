import { describe, expect, it, vi } from "vitest";
import type { App } from "obsidian";
import type TtrpgDicePlugin from "../src/main";
import {
	DEFAULT_SETTINGS,
	mergeSettings,
	parseNotificationSeconds,
	type TtrpgDiceSettings,
} from "../src/settings";
import { TtrpgDiceSettingTab } from "../src/ui/settings-tab";

describe("DEFAULT_SETTINGS", () => {
	it("keeps notifications for five seconds by default", () => {
		expect(DEFAULT_SETTINGS.notificationSeconds).toBe(5);
	});

	it("holds only the duration: no recognition switch (PE-02), no mobile behaviour (Q43)", () => {
		expect(Object.keys(DEFAULT_SETTINGS)).toEqual(["notificationSeconds"]);
	});
});

describe("parseNotificationSeconds", () => {
	it("accepts zero and positive numbers and rejects the rest (RES-07)", () => {
		expect(parseNotificationSeconds(0)).toBe(0);
		expect(parseNotificationSeconds(7.5)).toBe(7.5);
		expect(parseNotificationSeconds(-1)).toBeNull();
		expect(parseNotificationSeconds(Number.NaN)).toBeNull();
		expect(parseNotificationSeconds("5")).toBeNull();
		expect(parseNotificationSeconds(Infinity)).toBeNull();
	});
});

describe("mergeSettings", () => {
	it("fills missing keys from the defaults (old data.json)", () => {
		expect(mergeSettings({ notificationSeconds: 9 })).toEqual({ ...DEFAULT_SETTINGS, notificationSeconds: 9 });
		expect(mergeSettings(null)).toEqual(DEFAULT_SETTINGS);
	});

	it("drops values of the wrong type", () => {
		expect(mergeSettings({ notificationSeconds: -4 })).toEqual(DEFAULT_SETTINGS);
	});

	it("ignores a stored enableRecognition from an older data.json (recognition stays on)", () => {
		expect(mergeSettings({ notificationSeconds: 9, enableRecognition: false })).toEqual({
			...DEFAULT_SETTINGS,
			notificationSeconds: 9,
		});
	});
});

function tab(): { tab: TtrpgDiceSettingTab; settings: TtrpgDiceSettings; save: ReturnType<typeof vi.fn> } {
	const settings: TtrpgDiceSettings = { ...DEFAULT_SETTINGS };
	const save = vi.fn(() => Promise.resolve());
	const plugin = { settings, saveSettings: save } as unknown as TtrpgDicePlugin;
	return { tab: new TtrpgDiceSettingTab({} as App, plugin), settings, save };
}

describe("TtrpgDiceSettingTab", () => {
	it("declares one control with a sentence case name, no recognition toggle and no mobile dropdown (Q43)", () => {
		const { tab: t } = tab();
		const items = t.getSettingDefinitions() as Array<{ name: string; control: { type: string; key: string } }>;
		expect(items.map((i) => [i.name, i.control.type, i.control.key])).toEqual([
			["Notification duration", "number", "notificationSeconds"],
		]);
	});

	it("reads the one key and nothing else", () => {
		const { tab: t } = tab();
		expect(t.getControlValue("notificationSeconds")).toBe(5);
		expect(t.getControlValue("enableRecognition")).toBeUndefined();
		expect(t.getControlValue("other")).toBeUndefined();
	});

	it("saves valid values", async () => {
		const { tab: t, settings, save } = tab();
		await t.setControlValue("notificationSeconds", 0);
		expect(settings).toEqual({ notificationSeconds: 0 });
		expect(save).toHaveBeenCalledTimes(1);
	});

	it("rejects a negative or non-numeric duration and an unknown or removed key", async () => {
		const { tab: t, settings, save } = tab();
		await t.setControlValue("notificationSeconds", -2);
		await t.setControlValue("notificationSeconds", "3");
		await t.setControlValue("enableRecognition", false);
		await t.setControlValue("unknown", 1);
		expect(settings).toEqual(DEFAULT_SETTINGS);
		expect(save).not.toHaveBeenCalled();
	});
});
