// Settings tab, declared with Obsidian's declarative settings API (1.13.0+).
//
// Requirement IDs: RES-07 (notification duration).

import { App, PluginSettingTab, SettingDefinitionItem } from "obsidian";
import type TtrpgDicePlugin from "../main";
import { parseNotificationSeconds } from "../settings";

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
		];
	}

	override getControlValue(key: string): unknown {
		return key === "notificationSeconds" ? this.plugin.settings.notificationSeconds : undefined;
	}

	override async setControlValue(key: string, value: unknown): Promise<void> {
		if (key !== "notificationSeconds") return;
		const seconds = parseNotificationSeconds(value);
		if (seconds === null) return;
		this.plugin.settings.notificationSeconds = seconds;
		await this.plugin.saveSettings();
	}
}
