# Agent instructions

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you change anything. It holds the binding rules. This file summarises them.

## Start here

Read `docs/handover.md` first. It holds the current state, the decisions and the next steps.

## Requirements baseline

The requirements baseline is `docs/dice-roller-requirements.md` (revision 15). Requirements are outcome-framed and every change must trace to a requirement ID (PE-xx, REC-xx, RES-xx, TBL-01, INT-xx, TRY-xx, ENV-xx). The audits in `docs/` are history only. These technical constraints are binding: progressive enhancement, no markers, PE-07 formatting independence, PE-08 false-positive preference, tablet as a first-class target.

## Documentation standard

All documents under docs/ follow the Diataxis layout and Simplified Technical English tiers (procedures Tier 1, reference and notes Tier 2) with a shared docs/glossary.md. The rule text is in the human's global steering; the orchestrator includes it in dispatch briefs. If a brief that asks you to write or edit documentation lacks the rule text, ask the orchestrator for it.

Before you write or edit any document under docs/ or README.md, read these two skill files in full and follow them: `C:\Users\arnoe\.kiro\skills\documentation-architecture.md` (Diataxis layout, document types, glossary) and `C:\Users\arnoe\.kiro\skills\asd-ste100.md` (Simplified Technical English rules and tiers). A reviewer of documentation reads them too and checks the document against them. For a test plan, also follow `C:\Users\arnoe\.kiro\skills\test-strategy-design.md`.

## Project

Obsidian community plugin (id `ttrpg-dice`, name "TTRPG Dice"). TypeScript, npm, esbuild, Vitest with happy-dom. Entry point `src/main.ts` bundles to `main.js`.

## Plugin conventions

- Native first: use Obsidian's native features first. The user's own requirements apply only where no native feature exists. Before you build custom UI, check the Obsidian API. If a requirement needs a native feature replaced, stop and ask. Read the full rule in `C:\Users\arnoe\.kiro\skills\obsidian-plugin.md` (section "Native-first principle") before any UI or behaviour change.
- Keep `src/main.ts` minimal: lifecycle only. Put logic in modules under `src/`.
- Register listeners and intervals with `this.register*` helpers so unload is clean.
- Mobile compatible: no Node or Electron APIs, `isDesktopOnly` is `false`.
- No `console` in plugin code.
- No network calls without disclosure and opt-in. No telemetry.
- Sentence case UI copy.
- Do not copy source from `dice-roller-lite` (licence not assessed) or from Atlas VTT (AGPL reference only).

## Commands

Run each as its own call, with `cwd` set to the repo root:

- `npm install`
- `npm run build`
- `npm run lint`
- `npm test`

## Shell and git rules

- ONE command per shell call. No `&&`, no `;`, no newlines between commands. Pipes are fine.
- Set the directory with the `cwd` parameter. Never `cd`, `git -C`, `npm --prefix` or `make -C`.
- No `2>&1`.
- PowerShell: single-quote `rg` patterns, prefer `rg -F`. No nested-quote inline interpreters; write a throwaway script instead.
- No force push, no `reset --hard`, no `clean -f`, no `--no-verify`, no `git config` changes.
- Commit messages: Conventional Commits 1.0.0 (`type(scope): description`). No emoji, no gitmoji.
- Do not delete files in output folders. Do not commit `main.js` or `node_modules/`.
