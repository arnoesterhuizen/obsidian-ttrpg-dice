// Test support: seeded and scripted random sources. Not shipped in main.js.
import type { Rng } from "../../src/core/types";

/** mulberry32: small, fast, deterministic. */
export function seeded(seed: number): Rng {
	let state = seed >>> 0;
	return () => {
		state = (state + 0x6d2b79f5) >>> 0;
		let t = state;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * A source that yields chosen die faces in order. `sides` must match the die
 * being rolled; the value is mapped to the centre of the face's interval.
 */
export function scripted(faces: Array<{ face: number; sides: number }>): Rng {
	let index = 0;
	return () => {
		const next = faces[index];
		index += 1;
		if (!next) throw new Error("Scripted random source ran out of faces");
		return (next.face - 1 + 0.5) / next.sides;
	};
}

/** Scripted faces for dice that all have the same number of sides. */
export function faces(sides: number, ...values: number[]): Rng {
	return scripted(values.map((face) => ({ face, sides })));
}
