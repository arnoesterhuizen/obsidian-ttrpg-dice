// Plugin lifecycle only. Feature logic lives in `features.ts` and the modules
// it wires. Requirement IDs: RES-07 (settings load and save), TRY-02 (the roll
// history is loaded at start and saved on a roll and on unload).

import { Plugin } from "obsidian";
import { DataStore } from "./data-store";
import { registerFeatures } from "./features";
import { RollHistory } from "./roll/history";
import type { TtrpgDiceSettings } from "./settings";
import { TtrpgDiceSettingTab } from "./ui/settings-tab";

export default class TtrpgDicePlugin extends Plugin {
	override settings!: TtrpgDiceSettings;
	private store!: DataStore;

	override async onload(): Promise<void> {
		const history = new RollHistory();
		this.store = new DataStore(
			{ load: () => this.loadData() as Promise<unknown>, save: (data) => this.saveData(data) },
			history,
		);
		this.settings = this.store.settings;
		await this.store.load();
		// Unload: write a pending roll at once, then stop the timer.
		this.register(() => {
			void this.store.flush().then(() => this.store.dispose());
		});
		this.addSettingTab(new TtrpgDiceSettingTab(this.app, this));
		registerFeatures(this, history);
	}

	async saveSettings(): Promise<void> {
		await this.store.saveSettings();
	}
}
