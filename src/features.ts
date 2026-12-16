// Wire every feature to the plugin. Called once from `onload`.
//
// Requirement IDs: ENV-01 (both recognition paths), PE-02 (the master toggle),
// RES-01, INT-01, INT-03 (activation, commands, live region), TRY-01 (tray
// view and command), RES-07 (notices), REC-07 (diagnostics).
//
// Everything that needs cleanup goes through a `register*` helper or
// `plugin.register`, so unload is safe. Command ids are stable: `open-dice-tray`,
// `roll-formula-at-cursor`, `show-spike-diagnostics`.

import { MarkdownView, Platform } from "obsidian";
import type TtrpgDicePlugin from "./main";
import { collectDiagnostics, collectSnapshot } from "./diagnostics/collect";
import { installAccessor } from "./diagnostics/console-accessor";
import { LiveCounts } from "./diagnostics/counts";
import { EventLog } from "./diagnostics/event-log";
import { buildDiagnosticsText } from "./diagnostics/report";
import { SeenTally } from "./diagnostics/seen";
import { activateSpan, type ActivateDeps } from "./interaction/activate";
import { createLivePreviewExtension } from "./live-preview/extension";
import { ViewRegistry, type LivePreviewDeps } from "./live-preview/context";
import { ROLL_AT_CURSOR_ID, rollAtCursor } from "./live-preview/roll-at-cursor";
import { LiveRegion } from "./notify/live-region";
import { createNotice, Notifier } from "./notify/notices";
import { handleClick, handleKeydown, type ActivateFn } from "./reading/click";
import { createPostProcessor, POST_PROCESSOR_ORDER } from "./reading/post-processor";
import { createIdGenerator, unwrapAll } from "./reading/wrap";
import { RollEvents } from "./roll/events";
import { RollHistory } from "./roll/history";
import { PendingFormula } from "./roll/pending";
import { DIAGNOSTICS_COMMAND_ID, DiagnosticsModal } from "./ui/diagnostics-modal";
import { OPEN_TRAY_ID, openTray } from "./ui/open-tray";
import { TRAY_VIEW_TYPE, TrayView } from "./ui/tray-view";

export interface Features {
	/** Called after a setting was saved. */
	onSettingsChanged(key?: string): void;
}

export function registerFeatures(plugin: TtrpgDicePlugin): Features {
	const { app } = plugin;
	const log = new EventLog();
	const counts = new LiveCounts();
	// PROTOTYPE-ONLY: spans drawn per note and section since this load.
	const seen = new SeenTally();
	const liveRegion = new LiveRegion();
	const notifier = new Notifier({
		getSeconds: () => plugin.settings.notificationSeconds,
		getBehaviour: () => plugin.settings.mobileNotificationBehaviour,
		isMobile: () => Platform.isMobile,
		create: createNotice,
		log,
	});
	const isEnabled = (): boolean => plugin.settings.enableRecognition;

	const deps: ActivateDeps = {
		isEnabled,
		history: new RollHistory(),
		pending: new PendingFormula(),
		events: new RollEvents(),
		log,
		notify: (message) => notifier.show(message),
		announce: (message) => liveRegion.announce(message),
	};
	const activate: ActivateFn = (request, path) => {
		activateSpan(request, path, deps);
	};

	// Live region (INT-03): owned by the plugin, removed on unload.
	liveRegion.attach(activeDocument);
	plugin.register(() => liveRegion.detach());

	// Tray (TRY-01). The click path never touches the view (RES-01, Q23).
	plugin.registerView(TRAY_VIEW_TYPE, (leaf) => new TrayView(leaf, deps));
	plugin.addCommand({
		id: OPEN_TRAY_ID,
		name: "Open dice tray",
		callback: () => {
			void openTray(app);
		},
	});

	// Reading mode and Live Preview table cells (ENV-01, TBL-01).
	plugin.registerMarkdownPostProcessor(
		createPostProcessor({ isEnabled, log, nextId: createIdGenerator(), seen }),
		POST_PROCESSOR_ORDER,
	);
	const listen = (doc: Document): void => {
		plugin.registerDomEvent(doc, "click", (evt) => {
			if (isEnabled()) handleClick(evt, activate);
		});
		plugin.registerDomEvent(doc, "keydown", (evt) => {
			if (isEnabled()) handleKeydown(evt, activate);
		});
	};
	listen(activeDocument);
	plugin.registerEvent(app.workspace.on("window-open", (_win, win) => listen(win.document)));

	// Live Preview editor lines (ENV-01, INT-01 Q39 a).
	const lpDeps: LivePreviewDeps = { isEnabled, activate, log, counts, registry: new ViewRegistry(), seen };
	const onToken = (name: string): void => counts.noteToken(name);
	plugin.registerEditorExtension(createLivePreviewExtension(lpDeps, onToken));
	plugin.addCommand({
		id: ROLL_AT_CURSOR_ID,
		name: "Roll formula at cursor",
		editorCheckCallback: (checking, editor, ctx) => rollAtCursor(checking, editor, ctx, lpDeps, onToken),
	});

	// Diagnostics (REC-07). PROTOTYPE-ONLY.
	plugin.addCommand({
		id: DIAGNOSTICS_COMMAND_ID,
		name: "Show spike diagnostics",
		callback: () => {
			new DiagnosticsModal(app, () =>
				buildDiagnosticsText(
					collectDiagnostics({ app, version: plugin.manifest.version, settings: plugin.settings, log, counts, seen }),
				),
			).open();
		},
	});

	// Console accessor `ttrpgDiagnostics()` (docs/spike-testing.md, Part 2.4).
	// PROTOTYPE-ONLY. One per window, so a pop-out window has it too.
	// `ttrpgDiagnostics.resetSeen()` clears the cumulative tally for a clean pass.
	const readSnapshot = Object.assign(
		(): unknown =>
			collectSnapshot({
				app,
				version: plugin.manifest.version,
				settings: plugin.settings,
				log,
				counts,
				registry: lpDeps.registry,
				seen,
			}),
		{ resetSeen: (): void => seen.reset() },
	);
	const removers: Array<() => void> = [installAccessor(activeWindow, readSnapshot)];
	plugin.registerEvent(
		app.workspace.on("window-open", (_win, win) => {
			removers.push(installAccessor(win, readSnapshot));
		}),
	);
	plugin.register(() => {
		for (const remove of removers) remove();
	});

	// Leave plain text behind on unload (PE-02).
	// Pop-out windows have their own body, so every Markdown leaf is unwrapped
	// as well (review finding 4).
	plugin.register(() => {
		unwrapAll(activeDocument.body);
		app.workspace.iterateAllLeaves((leaf) => {
			if (leaf.view instanceof MarkdownView) unwrapAll(leaf.view.containerEl);
		});
	});

	return {
		onSettingsChanged(key) {
			if (key === undefined) return;
			log.push({ kind: "settings", path: "plugin", formula: key, result: String(plugin.settings[key as keyof typeof plugin.settings]) });
			if (key !== "enableRecognition") return;
			if (!plugin.settings.enableRecognition) {
				// Off means inert: remove the spans from every open view.
				app.workspace.iterateAllLeaves((leaf) => {
					if (leaf.view instanceof MarkdownView) unwrapAll(leaf.view.containerEl);
				});
			}
			// Live Preview marks follow on the next update; turning recognition
			// on again needs the note to be reopened (UNVERIFIED, S47-3).
			app.workspace.updateOptions();
		},
	};
}
