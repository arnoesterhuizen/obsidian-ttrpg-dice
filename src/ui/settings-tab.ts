// Settings tab, declared with Obsidian's declarative settings API (1.13.0+).
//
// Requirement IDs: RES-07 (notification duration, Q36 mobile behaviour).

import { App, PluginSettingTab, SettingDefinitionItem } from "obsidian";
import type TtrpgDicePlugin from "../main";
import {
	isMobileBehaviour,
	MOBILE_BEHAVIOUR_OPTIONS,
	parseNotificationSeconds,
} from "../settings";

export class TtrpgDiceSettingTab extends PluginSettingTab {
	private plugin: TtrpgDicePlugin;

	constructor(app: App, plugin: TtrpgDicePlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	override getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: "Notification duration",
				desc: "Seconds a result notice stays visible. Set 0 to keep it until you click it.",
				aliases: ["notice", "toast", "timeout"],
				control: {
					type: "number",
					key: "notificationSeconds",
					min: 0,
					step: 1,
					validate: (value: number) =>
						parseNotificationSeconds(value) === null ? "Enter 0 or more seconds." : undefined,
				},
			},
			{
				name: "Mobile notification behaviour",
				desc: "On a phone or tablet, choose whether a new roll hides the older notices.",
				aliases: ["mobile", "tablet", "pile"],
				control: {
					type: "dropdown",
					key: "mobileNotificationBehaviour",
					options: MOBILE_BEHAVIOUR_OPTIONS,
				},
			},
		];
	}

	override getControlValue(key: string): unknown {
		switch (key) {
			case "notificationSeconds":
				return this.plugin.settings.notificationSeconds;
			case "mobileNotificationBehaviour":
				return this.plugin.settings.mobileNotificationBehaviour;
			default:
				return undefined;
		}
	}

	override async setControlValue(key: string, value: unknown): Promise<void> {
		const settings = this.plugin.settings;
		if (key === "notificationSeconds") {
			const seconds = parseNotificationSeconds(value);
			if (seconds === null) return;
			settings.notificationSeconds = seconds;
		} else if (key === "mobileNotificationBehaviour") {
			if (!isMobileBehaviour(value)) return;
			settings.mobileNotificationBehaviour = value;
		} else {
			return;
		}
		await this.plugin.saveSettings();
	}
}
