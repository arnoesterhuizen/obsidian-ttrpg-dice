// Plugin lifecycle only. Feature logic lives in `features.ts` and the modules
// it wires. Requirement IDs: RES-07, PE-02 (settings load and save).

import { Plugin } from "obsidian";
import { registerFeatures, type Features } from "./features";
import { mergeSettings, type TtrpgDiceSettings } from "./settings";
import { TtrpgDiceSettingTab } from "./ui/settings-tab";

export default class TtrpgDicePlugin extends Plugin {
	override settings!: TtrpgDiceSettings;
	private features: Features | null = null;

	override async onload(): Promise<void> {
		this.settings = mergeSettings(await this.loadData());
		this.addSettingTab(new TtrpgDiceSettingTab(this.app, this));
		this.features = registerFeatures(this);
	}

	async saveSettings(changedKey?: string): Promise<void> {
		await this.saveData(this.settings);
		this.features?.onSettingsChanged(changedKey);
	}
}
