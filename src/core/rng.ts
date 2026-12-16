// Injected random source (TRY-01). Tests pass a scripted or seeded source
// (see test/helpers/rng.ts); the plugin uses the default.
//
// Pure module: no Obsidian or DOM imports.

import type { Rng } from "./types";

/** Uniform in [0, 1). */
export const defaultRng: Rng = () => Math.random();
