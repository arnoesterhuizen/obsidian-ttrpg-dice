// The pending formula (RES-01, TRY-01 defaults [I]): the text a partial-fill
// click leaves for the tray input.
//
// - In memory only; never written to `data.json`.
// - Last click wins: `set` overwrites the previous value.
// - The tray reads it with `take`, which clears it, so a formula is used once.
// - Listeners (open tray views) are told about every `set`, so a click puts
//   the text in an open tray without opening it or taking focus (Q23, Q32).
//   `take` and `clear` do not notify: they must not wipe what the user typed.
//
// Pure module: no Obsidian or DOM imports.

export type PendingListener = (formula: string) => void;

export class PendingFormula {
	private value: string | null = null;
	private readonly listeners = new Set<PendingListener>();

	set(formula: string): void {
		this.value = formula;
		for (const listener of [...this.listeners]) {
			try {
				listener(formula);
			} catch {
				// One failing listener must not stop the others (REC-07).
			}
		}
	}

	peek(): string | null {
		return this.value;
	}

	/** Read and clear. */
	take(): string | null {
		const value = this.value;
		this.value = null;
		return value;
	}

	clear(): void {
		this.value = null;
	}

	/** Returns the unsubscribe function. */
	subscribe(listener: PendingListener): () => void {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
}
