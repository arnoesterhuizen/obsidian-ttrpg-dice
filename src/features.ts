// Wire every feature to the plugin. Called once from `onload`.
//
// Requirement IDs: ENV-01 (both recognition paths), PE-02 (plain text again on
// unload), RES-01, INT-01, INT-03 (activation, commands, live region), TRY-01
// (tray view and command), RES-07 (notices), REC-07 (errors are isolated
// silently; the product keeps no error record and writes no console output).
//
// Everything that needs cleanup goes through a `register*` helper or
// `plugin.register`, so unload is safe. Command ids are stable and live in
// `command-ids.ts`.

import { MarkdownView } from "obsidian";
import { COMMAND_IDS } from "./command-ids";
import type TtrpgDicePlugin from "./main";
import { activateSpan, type ActivateDeps } from "./interaction/activate";
import { createLivePreviewExtension } from "./live-preview/extension";
import { ViewRegistry, type LivePreviewDeps } from "./live-preview/context";
import { rollAtCursor } from "./live-preview/roll-at-cursor";
import { LiveRegion } from "./notify/live-region";
import { createNotice, Notifier } from "./notify/notices";
import { handleClick, handleKeydown, type ActivateFn } from "./reading/click";
import { createPostProcessor, POST_PROCESSOR_ORDER } from "./reading/post-processor";
import { createIdGenerator, unwrapAll } from "./reading/wrap";
import { RollEvents } from "./roll/events";
import { RollHistory } from "./roll/history";
import { PendingFormula } from "./roll/pending";
import { openTray } from "./ui/open-tray";
import { TRAY_VIEW_TYPE, TrayView } from "./ui/tray-view";

export function registerFeatures(plugin: TtrpgDicePlugin, history: RollHistory): void {
	const { app } = plugin;
	const liveRegion = new LiveRegion();
	const notifier = new Notifier({
		getSeconds: () => plugin.settings.notificationSeconds,
		create: createNotice,
	});

	const deps: ActivateDeps = {
		history,
		pending: new PendingFormula(),
		events: new RollEvents(),
		notify: (message) => notifier.show(message),
		announce: (message) => liveRegion.announce(message),
	};
	const activate: ActivateFn = (request) => {
		activateSpan(request, deps);
	};

	// Never use `activeDocument` here. While Settings is open it is the
	// document of the Settings window (Obsidian 1.16 opens Settings in its own
	// window), and the user turns the plugin on from there. A listener on that
	// document never sees a click in a note.
	const mainDocument = window.document;

	// Live region (INT-03): owned by the plugin, removed on unload.
	liveRegion.attach(mainDocument);
	plugin.register(() => liveRegion.detach());

	// Tray (TRY-01). The click path never touches the view (RES-01, Q23).
	plugin.registerView(TRAY_VIEW_TYPE, (leaf) => new TrayView(leaf, deps));
	plugin.addCommand({
		id: COMMAND_IDS.openTray,
		name: "Open dice tray",
		callback: () => {
			void openTray(app);
		},
	});

	// Reading mode and Live Preview table cells (ENV-01, TBL-01).
	plugin.registerMarkdownPostProcessor(createPostProcessor({ nextId: createIdGenerator() }), POST_PROCESSOR_ORDER);
	// One listener pair per window: the main window, every pop-out window that
	// is open now, and every pop-out window opened later.
	const listened = new WeakSet<Document>();
	const listen = (doc: Document): void => {
		if (listened.has(doc)) return;
		listened.add(doc);
		plugin.registerDomEvent(doc, "click", (evt) => {
			handleClick(evt, activate);
		});
		plugin.registerDomEvent(doc, "keydown", (evt) => {
			handleKeydown(evt, activate);
		});
	};
	listen(mainDocument);
	app.workspace.iterateAllLeaves((leaf) => listen(leaf.view.containerEl.ownerDocument));
	plugin.registerEvent(app.workspace.on("window-open", (_win, win) => listen(win.document)));

	// Live Preview editor lines (ENV-01, INT-01 Q39 a).
	const lpDeps: LivePreviewDeps = { activate, registry: new ViewRegistry() };
	plugin.registerEditorExtension(createLivePreviewExtension(lpDeps));
	plugin.addCommand({
		id: COMMAND_IDS.rollAtCursor,
		name: "Roll formula at cursor",
		editorCheckCallback: (checking, editor, ctx) => rollAtCursor(checking, editor, ctx, lpDeps),
	});

	// Leave plain text behind on unload (PE-02).
	// Pop-out windows have their own body, so every Markdown leaf is unwrapped
	// as well (review finding 4).
	plugin.register(() => {
		unwrapAll(mainDocument.body);
		app.workspace.iterateAllLeaves((leaf) => {
			if (leaf.view instanceof MarkdownView) unwrapAll(leaf.view.containerEl);
		});
	});
}
