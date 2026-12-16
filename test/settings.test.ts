import { describe, expect, it, vi } from "vitest";
import type { App } from "obsidian";
import type TtrpgDicePlugin from "../src/main";
import {
	DEFAULT_SETTINGS,
	mergeSettings,
	MOBILE_BEHAVIOUR_OPTIONS,
	parseNotificationSeconds,
	type TtrpgDiceSettings,
} from "../src/settings";
import { TtrpgDiceSettingTab } from "../src/ui/settings-tab";

describe("DEFAULT_SETTINGS", () => {
	it("keeps notifications for five seconds by default", () => {
		expect(DEFAULT_SETTINGS.notificationSeconds).toBe(5);
	});

	it("defaults the mobile behaviour to option c and recognition to on (RES-07, PE-02)", () => {
		expect(DEFAULT_SETTINGS.mobileNotificationBehaviour).toBe("newest-in-front");
		expect(DEFAULT_SETTINGS.enableRecognition).toBe(true);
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
		expect(
			mergeSettings({ notificationSeconds: -4, mobileNotificationBehaviour: "x", enableRecognition: "yes" }),
		).toEqual(DEFAULT_SETTINGS);
	});
});

function tab(): { tab: TtrpgDiceSettingTab; settings: TtrpgDiceSettings; save: ReturnType<typeof vi.fn> } {
	const settings: TtrpgDiceSettings = { ...DEFAULT_SETTINGS };
	const save = vi.fn(() => Promise.resolve());
	const plugin = { settings, saveSettings: save } as unknown as TtrpgDicePlugin;
	return { tab: new TtrpgDiceSettingTab({} as App, plugin), settings, save };
}

describe("TtrpgDiceSettingTab", () => {
	it("declares the three controls with sentence case names", () => {
		const { tab: t } = tab();
		const items = t.getSettingDefinitions() as Array<{ name: string; control: { type: string; key: string; options?: unknown } }>;
		expect(items.map((i) => [i.name, i.control.type, i.control.key])).toEqual([
			["Enable formula recognition", "toggle", "enableRecognition"],
			["Notification duration", "number", "notificationSeconds"],
			["Mobile notification behaviour", "dropdown", "mobileNotificationBehaviour"],
		]);
		expect(items[2]?.control.options).toEqual(MOBILE_BEHAVIOUR_OPTIONS);
	});

	it("reads all three keys", () => {
		const { tab: t } = tab();
		expect(t.getControlValue("notificationSeconds")).toBe(5);
		expect(t.getControlValue("mobileNotificationBehaviour")).toBe("newest-in-front");
		expect(t.getControlValue("enableRecognition")).toBe(true);
		expect(t.getControlValue("other")).toBeUndefined();
	});

	it("saves valid values and passes the changed key", async () => {
		const { tab: t, settings, save } = tab();
		await t.setControlValue("notificationSeconds", 0);
		await t.setControlValue("mobileNotificationBehaviour", "obsidian-default");
		await t.setControlValue("enableRecognition", false);
		expect(settings).toEqual({
			notificationSeconds: 0,
			mobileNotificationBehaviour: "obsidian-default",
			enableRecognition: false,
		});
		expect(save.mock.calls).toEqual([["notificationSeconds"], ["mobileNotificationBehaviour"], ["enableRecognition"]]);
	});

	it("rejects a negative or non-numeric duration, an unknown dropdown key and a non-boolean toggle", async () => {
		const { tab: t, settings, save } = tab();
		await t.setControlValue("notificationSeconds", -2);
		await t.setControlValue("notificationSeconds", "3");
		await t.setControlValue("mobileNotificationBehaviour", "newest");
		await t.setControlValue("enableRecognition", "off");
		await t.setControlValue("unknown", 1);
		expect(settings).toEqual(DEFAULT_SETTINGS);
		expect(save).not.toHaveBeenCalled();
	});
});
