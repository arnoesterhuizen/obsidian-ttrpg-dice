export interface TtrpgDiceSettings {
	/** Seconds a result notice stays visible. 0 keeps it until clicked (RES-07). */
	notificationSeconds: number;
}

export const DEFAULT_SETTINGS: TtrpgDiceSettings = {
	notificationSeconds: 5,
};
