// Command line entry of the read-only vault dry run (milestone M4).
//
//   node scripts/vault-dry-run.mjs <vault-folder> [--out <folder>] [--samples <n>]
//
// It reads every .md file under the vault folder and runs the real recogniser
// over it. It writes only to the output folder (default `scan-output/` in the
// current folder, which git ignores). It refuses an output folder inside the
// vault. Dev tool: it is not bundled into main.js.
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createJiti } from "jiti";

const args = process.argv.slice(2);
let vault = null;
let out = "scan-output";
let samples;
for (let i = 0; i < args.length; i += 1) {
	const arg = args[i];
	if (arg === "--out") out = args[++i];
	else if (arg === "--samples") samples = Number(args[++i]);
	else if (!arg.startsWith("--") && vault === null) vault = arg;
	else {
		process.stderr.write(`Unknown argument: ${arg}\n`);
		process.exit(2);
	}
}
if (!vault || !out || (samples !== undefined && !(samples > 0))) {
	process.stderr.write("Usage: node scripts/vault-dry-run.mjs <vault-folder> [--out <folder>] [--samples <n>]\n");
	process.exit(2);
}

const jiti = createJiti(fileURLToPath(import.meta.url), { moduleCache: false });
const { scanVault, writeOutputs } = await jiti.import("./vault-dry-run/scan.ts");

try {
	const result = scanVault(resolve(vault), samples ? { sampleLimit: samples } : {});
	writeOutputs(result, resolve(out), resolve(vault));
	process.stdout.write(
		`Scanned ${result.notesScanned} notes, ${result.totalSpans} spans. Output: ${resolve(out)}\n`,
	);
} catch (error) {
	process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
	process.exit(1);
}
