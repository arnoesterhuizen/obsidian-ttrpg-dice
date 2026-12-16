// Ring buffer of the last recognition and evaluation events.
//
// Requirement IDs: REC-07 (a caught error is recorded here instead of being
// thrown or written to the console, so one bad formula never breaks the
// others), ENV-01 (the path of each event is recorded). PROTOTYPE-ONLY: a
// test aid named in the spike brief (task 7), no product requirement ID.
//
// Pure module: no Obsidian or DOM imports.

export type EventKind = "roll" | "partial" | "error" | "recognise" | "mode" | "settings" | "tokens";

/** Where an event came from. */
export type EventPath = "reading" | "live-preview" | "post-processor-cell" | "command" | "tray" | "plugin";

export interface DiagnosticEvent {
	/** Milliseconds since the epoch. */
	time: number;
	kind: EventKind;
	path: EventPath;
	/** The formula or tray text, when there is one. */
	formula: string;
	/** The result text, when there is one. */
	result: string;
	/** The error message, when there is one. */
	error: string;
}

export type EventInput = Partial<Omit<DiagnosticEvent, "time" | "kind" | "path">> &
	Pick<DiagnosticEvent, "kind" | "path">;

export const EVENT_LIMIT = 20;

export class EventLog {
	private items: DiagnosticEvent[] = [];

	constructor(
		private readonly limit: number = EVENT_LIMIT,
		private readonly now: () => number = () => Date.now(),
	) {}

	push(input: EventInput): void {
		this.items.push({
			time: this.now(),
			kind: input.kind,
			path: input.path,
			formula: input.formula ?? "",
			result: input.result ?? "",
			error: input.error ?? "",
		});
		if (this.items.length > this.limit) this.items.splice(0, this.items.length - this.limit);
	}

	/** Record a caught error. Accepts anything that was thrown. */
	pushError(path: EventPath, formula: string, caught: unknown): void {
		const error = caught instanceof Error ? caught.message : String(caught);
		this.push({ kind: "error", path, formula, error });
	}

	/** Oldest first. */
	list(): readonly DiagnosticEvent[] {
		return this.items;
	}

	clear(): void {
		this.items = [];
	}
}
