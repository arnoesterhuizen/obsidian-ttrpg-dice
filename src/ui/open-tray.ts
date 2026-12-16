// The "Open dice tray" command body.
//
// Requirement IDs: TRY-01 (the tray is opened by the user), RES-01 and Q23
// (revealing and focusing belong to this command only; a formula click never
// reaches this file).
//
// Command id: `open-dice-tray`. Never rename it after release.

import type { App } from "obsidian";
import { TRAY_VIEW_TYPE, TrayView } from "./tray-view";

export const OPEN_TRAY_ID = "open-dice-tray";

export async function openTray(app: App): Promise<void> {
	const { workspace } = app;
	let leaf = workspace.getLeavesOfType(TRAY_VIEW_TYPE)[0] ?? null;
	if (!leaf) {
		leaf = workspace.getRightLeaf(false);
		if (!leaf) return;
		await leaf.setViewState({ type: TRAY_VIEW_TYPE, active: true });
	}
	await workspace.revealLeaf(leaf);
	if (leaf.view instanceof TrayView) leaf.view.focusInput();
}
