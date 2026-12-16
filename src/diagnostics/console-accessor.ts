// The console accessor `ttrpgDiagnostics()`.
//
// Requirement IDs: REC-07, ENV-01. PROTOTYPE-ONLY: a test aid for the manual
// tests in docs/spike-testing.md (Part 2.4). It returns plain data, so a
// tester can read counts and attributes in the DevTools console without
// parsing the diagnostics text. It writes no log line and uses no console API.
//
// The function is added to a window object and removed again on unload.

/** The name of the global function. */
export const ACCESSOR_NAME = "ttrpgDiagnostics";

/**
 * Add the accessor to a window. Returns a function that removes it, and only
 * if it is still the one this call added.
 */
export function installAccessor(host: object, read: () => unknown): () => void {
	const target = host as Record<string, unknown>;
	target[ACCESSOR_NAME] = read;
	return () => {
		if (target[ACCESSOR_NAME] === read) delete target[ACCESSOR_NAME];
	};
}
