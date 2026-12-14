import { App, PluginSettingTab, SettingDefinitionItem } from "obsidian";
import type TtrpgDicePlugin from "../main";

/** Settings tab, declared with Obsidian's declarative settings API (1.13.0+). */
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
				},
			},
		];
	}

	override getControlValue(key: string): unknown {
		if (key === "notificationSeconds") {
			return this.plugin.settings.notificationSeconds;
		}
		return undefined;
	}

	override async setControlValue(key: string, value: unknown): Promise<void> {
		if (key === "notificationSeconds" && typeof value === "number") {
			this.plugin.settings.notificationSeconds = Math.max(0, value);
			await this.plugin.saveSettings();
		}
	}
}
