import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { evaluate } from "../src/core/evaluate";
import type { EvalOk } from "../src/core/types";
import { DataStore, type DataStorage } from "../src/data-store";
import { RollHistory } from "../src/roll/history";
import { DEFAULT_SETTINGS } from "../src/settings";
import { faces } from "./helpers/rng";

function ok(formula = "1d20", value = 5): EvalOk {
	const result = evaluate(formula, { rng: faces(20, value) });
	if (result.status !== "ok") throw new Error("fixture");
	return result;
}

/** A fake of loadData and saveData: one JSON document, replaced whole on save. */
class FakeStorage implements DataStorage {
	json: string | null;
	saves = 0;
	failNext = false;
	constructor(initial?: unknown) {
		this.json = initial === undefined ? null : JSON.stringify(initial);
	}
	load(): Promise<unknown> {
		return Promise.resolve(this.json === null ? null : (JSON.parse(this.json) as unknown));
	}
	save(data: unknown): Promise<void> {
		if (this.failNext) {
			this.failNext = false;
			return Promise.reject(new Error("disk"));
		}
		this.saves += 1;
		this.json = JSON.stringify(data);
		return Promise.resolve();
	}
	get data(): Record<string, unknown> {
		return JSON.parse(this.json ?? "null") as Record<string, unknown>;
	}
}

function make(initial?: unknown): { storage: FakeStorage; history: RollHistory; store: DataStore } {
	const storage = new FakeStorage(initial);
	const history = new RollHistory();
	const store = new DataStore(storage, history);
	return { storage, history, store };
}

beforeEach(() => {
	vi.useFakeTimers();
});
afterEach(() => {
	vi.useRealTimers();
});

describe("load", () => {
	it("first run with null data gives defaults and an empty history, and writes nothing", async () => {
		const { storage, history, store } = make();
		await store.load();
		expect(store.settings).toEqual(DEFAULT_SETTINGS);
		expect(history.list()).toEqual([]);
		expect(storage.saves).toBe(0);
	});

	it("an old data.json without a history key keeps its settings and starts empty", async () => {
		const { history, store } = make({ notificationSeconds: 9 });
		await store.load();
		expect(store.settings.notificationSeconds).toBe(9);
		expect(history.list()).toEqual([]);
	});

	it.each([
		["a string", "junk"],
		["an object", { a: 1 }],
		["a number", 3],
		["junk entries", [1, null, {}]],
	])("corrupt history (%s) starts empty without throwing", async (_n, bad) => {
		const { history, store } = make({ notificationSeconds: 3, history: bad });
		await expect(store.load()).resolves.toBeUndefined();
		expect(history.list()).toEqual([]);
		expect(store.settings.notificationSeconds).toBe(3);
	});

	it("a loadData that rejects starts with defaults and an empty history", async () => {
		const storage: DataStorage = {
			load: () => Promise.reject(new Error("read")),
			save: () => Promise.resolve(),
		};
		const history = new RollHistory();
		const store = new DataStore(storage, history);
		await expect(store.load()).resolves.toBeUndefined();
		expect(store.settings).toEqual(DEFAULT_SETTINGS);
	});

	it("does not tell the saver about the restore: no write after load", async () => {
		const first = make();
		await first.store.load();
		first.history.add("1d20", ok());
		await first.store.flush();
		const second = make(first.storage.data);
		await second.store.load();
		await vi.advanceTimersByTimeAsync(5_000);
		expect(second.storage.saves).toBe(0);
	});
});

describe("save and restart (TRY-02)", () => {
	it("a roll survives a restart, newest first, with the same formula and notice text", async () => {
		const run1 = make();
		await run1.store.load();
		run1.history.add("1d20+5", ok("1d20+5", 9));
		run1.history.add("1d20", ok("1d20", 17));
		await run1.store.flush();

		const run2 = make(run1.storage.data);
		await run2.store.load();
		expect(run2.history.list().map((e) => [e.formula, e.result.total])).toEqual([
			["1d20", 17],
			["1d20+5", 14],
		]);
		expect(run2.history.add("1d20", ok()).id).toBe(3);
	});

	it("keeps at most 200 entries through a restart", async () => {
		const run1 = make();
		await run1.store.load();
		for (let i = 0; i < 205; i += 1) run1.history.add("1d20", ok());
		await run1.store.flush();
		expect((run1.storage.data["history"] as unknown[]).length).toBe(200);
		const run2 = make(run1.storage.data);
		await run2.store.load();
		expect(run2.history.list()).toHaveLength(200);
		expect(run2.history.list()[0]?.id).toBe(205);
	});

	it("a clear is saved too", async () => {
		const { storage, history, store } = make();
		await store.load();
		history.add("1d20", ok());
		await store.flush();
		history.clear();
		await store.flush();
		expect(storage.data["history"]).toEqual([]);
	});
});

describe("merge, not overwrite", () => {
	it("a history save keeps the settings in the same document", async () => {
		const { storage, history, store } = make({ notificationSeconds: 9 });
		await store.load();
		history.add("1d20", ok());
		await store.flush();
		expect(storage.data["notificationSeconds"]).toBe(9);
		expect((storage.data["history"] as unknown[]).length).toBe(1);
	});

	it("a settings save keeps the history in the same document", async () => {
		const { storage, history, store } = make();
		await store.load();
		history.add("1d20", ok());
		await store.flush();
		store.settings.notificationSeconds = 12;
		await store.saveSettings();
		expect(storage.data["notificationSeconds"]).toBe(12);
		expect((storage.data["history"] as unknown[]).length).toBe(1);
	});

	it("a settings save with an unsaved roll in the debounce window writes that roll too", async () => {
		const { storage, history, store } = make();
		await store.load();
		history.add("1d20", ok());
		await store.saveSettings();
		expect((storage.data["history"] as unknown[]).length).toBe(1);
		await vi.advanceTimersByTimeAsync(5_000);
		expect(storage.saves).toBe(1);
	});
});

describe("write timing", () => {
	it("does not write on load or on a settings read, and waits after a roll", async () => {
		const { storage, history, store } = make();
		await store.load();
		history.add("1d20", ok());
		expect(storage.saves).toBe(0);
		await vi.advanceTimersByTimeAsync(5_000);
		expect(storage.saves).toBe(1);
	});

	it("turns a burst of rolls into one write", async () => {
		const { storage, history, store } = make();
		await store.load();
		for (let i = 0; i < 10; i += 1) {
			history.add("1d20", ok());
			await vi.advanceTimersByTimeAsync(100);
		}
		expect(storage.saves).toBe(0);
		await vi.advanceTimersByTimeAsync(5_000);
		expect(storage.saves).toBe(1);
		expect((storage.data["history"] as unknown[]).length).toBe(10);
	});

	it("flush on unload writes a pending roll at once and cancels the timer", async () => {
		const { storage, history, store } = make();
		await store.load();
		history.add("1d20", ok());
		await store.flush();
		expect(storage.saves).toBe(1);
		await vi.advanceTimersByTimeAsync(5_000);
		expect(storage.saves).toBe(1);
	});

	it("flush with nothing pending writes nothing", async () => {
		const { storage, store } = make();
		await store.load();
		await store.flush();
		expect(storage.saves).toBe(0);
	});

	it("a roll after dispose does not schedule a write", async () => {
		const { storage, history, store } = make();
		await store.load();
		await store.flush();
		store.dispose();
		history.add("1d20", ok());
		await vi.advanceTimersByTimeAsync(5_000);
		expect(storage.saves).toBe(0);
	});

	it("a failed write never throws and the next roll retries with everything", async () => {
		const { storage, history, store } = make();
		await store.load();
		history.add("1d20", ok());
		storage.failNext = true;
		await expect(store.flush()).resolves.toBeUndefined();
		expect(storage.saves).toBe(0);
		history.add("1d20", ok());
		await store.flush();
		expect((storage.data["history"] as unknown[]).length).toBe(2);
	});
});
