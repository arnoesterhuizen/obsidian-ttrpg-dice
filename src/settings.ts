// Plugin settings.
//
// Requirement IDs: RES-07 (notification duration; Q36 mobile behaviour).
// Recognition has no setting: Obsidian's own plugin switch turns it off (PE-02).
//
// Pure module: no Obsidian imports.

/**
 * RES-07, Q36. `newest-in-front` (option c): on mobile, hide older notices
 * when a new roll arrives. `obsidian-default` (option a): accept Obsidian's
 * own pile.
 */
export type MobileNotificationBehaviour = "newest-in-front" | "obsidian-default";

export interface TtrpgDiceSettings {
	/** Seconds a result notice stays visible. 0 keeps it until clicked (RES-07). */
	notificationSeconds: number;
	/** RES-07, Q36. */
	mobileNotificationBehaviour: MobileNotificationBehaviour;
}

export const DEFAULT_SETTINGS: TtrpgDiceSettings = {
	notificationSeconds: 5,
	mobileNotificationBehaviour: "newest-in-front",
};

export const MOBILE_BEHAVIOUR_OPTIONS: Record<MobileNotificationBehaviour, string> = {
	"newest-in-front": "Show the newest notice in front",
	"obsidian-default": "Obsidian default",
};

export function isMobileBehaviour(value: unknown): value is MobileNotificationBehaviour {
	return value === "newest-in-front" || value === "obsidian-default";
}

/**
 * RES-07: a negative duration is persistent inside Obsidian (S4), so the
 * setting rejects it. Returns null for anything that is not a finite number
 * of zero or more.
 */
export function parseNotificationSeconds(value: unknown): number | null {
	if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return null;
	return value;
}

/** Merge stored data over the defaults, dropping values of the wrong type. */
export function mergeSettings(stored: unknown): TtrpgDiceSettings {
	const merged: TtrpgDiceSettings = { ...DEFAULT_SETTINGS };
	if (typeof stored !== "object" || stored === null) return merged;
	const data = stored as Record<string, unknown>;
	const seconds = parseNotificationSeconds(data["notificationSeconds"]);
	if (seconds !== null) merged.notificationSeconds = seconds;
	if (isMobileBehaviour(data["mobileNotificationBehaviour"])) {
		merged.mobileNotificationBehaviour = data["mobileNotificationBehaviour"];
	}
	return merged;
}
