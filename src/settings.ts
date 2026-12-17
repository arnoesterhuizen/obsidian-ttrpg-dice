// Plugin settings.
//
// Requirement IDs: RES-07 (notification duration).
// Recognition has no setting: Obsidian's own plugin switch turns it off (PE-02).
//
// Pure module: no Obsidian imports.

export interface TtrpgDiceSettings {
	/** Seconds a result notice stays visible. 0 keeps it until clicked (RES-07). */
	notificationSeconds: number;
}

export const DEFAULT_SETTINGS: TtrpgDiceSettings = {
	notificationSeconds: 5,
};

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
	return merged;
}
