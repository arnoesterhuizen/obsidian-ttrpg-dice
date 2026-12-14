import { Plugin } from "obsidian";
import { DEFAULT_SETTINGS, type TtrpgDiceSettings } from "./settings";
import { TtrpgDiceSettingTab } from "./ui/settings-tab";

export default class TtrpgDicePlugin extends Plugin {
	override settings!: TtrpgDiceSettings;

	override async onload(): Promise<void> {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<TtrpgDiceSettings> | null
		);
		this.addSettingTab(new TtrpgDiceSettingTab(this.app, this));
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}
