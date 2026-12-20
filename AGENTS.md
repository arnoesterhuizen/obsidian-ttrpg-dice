# Agent instructions

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you change anything. It holds the binding rules. This file summarises them.

## Start here

Read `docs/specs/dice-roller/plan.md` first. It holds the current state, the decisions that still bind, the open and deferred items and the next steps. Then read `docs/explanation/architecture.md` (module map and the requirement behind each module) and `docs/reference/project-reference.md` (build, test and release facts).

## Requirements baseline

The requirements baseline is `docs/specs/dice-roller/requirements.md` (revision 15). It is the index of a multi-file spec. The index says which part holds each requirement ID. Requirements are outcome-framed. Every change must trace to a requirement ID: PE-xx, REC-xx, RES-xx, TBL-01, INT-xx, TRY-xx or ENV-xx. If no ID fits, stop and ask. The decisions of the user are in `docs/specs/dice-roller/decisions.md`. Do not reopen them. The audits in `docs/specs/dice-roller/` are history only.

These technical constraints are binding: progressive enhancement, no markers, PE-07 formatting independence, PE-08 false-positive preference, tablet as a first-class target.

## Documentation standard

All documents under `docs/` follow the Diataxis layout and Simplified Technical English tiers (procedures Tier 1, reference and notes Tier 2) with a shared `docs/glossary.md`. Use sentence case for headings. Do not use emoji.

Before you write or edit any document under `docs/` or `README.md`, read these two skill files in full and follow them: `~/.kiro/skills/documentation-architecture.md` (Diataxis layout, document types, glossary) and `~/.kiro/skills/asd-ste100.md` (Simplified Technical English rules and tiers). A reviewer of documentation reads them too and checks the document against them. For a test plan, also follow `~/.kiro/skills/test-strategy-design.md`.

Label every inference with the word "inference". Label every unverified fact about Obsidian or the vault with the word "unverified".

## Project

Obsidian community plugin (id `ttrpg-dice`, name "TTRPG Dice"). Licence AGPL-3.0-only. Status: version 0.1.0, released. See `docs/specs/dice-roller/plan.md` for the open items.

Stack: TypeScript, npm, esbuild, Vitest with happy-dom. The entry point is `src/main.ts`, which bundles to `main.js`.

## Plugin conventions

- Native first: use Obsidian's native features first. The user's own requirements apply only where no native feature exists. Before you build custom UI, check the Obsidian API. If a requirement needs a native feature replaced, stop and ask. Read the full rule in `~/.kiro/skills/obsidian-plugin.md` (section "Native-first principle") before any UI or behaviour change.
- Keep `src/main.ts` minimal: lifecycle only. Put logic in modules under `src/`.
- Register listeners and intervals with `this.register*` helpers so unload is clean.
- Mobile compatible: no Node or Electron APIs, `isDesktopOnly` is `false`.
- No `console` in plugin code.
- No network calls without disclosure and opt-in. No telemetry.
- Sentence case UI copy.
- Do not copy source from `dice-roller-lite` (licence not assessed) or from Atlas VTT (AGPL reference only).

## Commands

Run each npm command as its own call, with `cwd` set to the repo root:

- `npm install`
- `npm run build`
- `npm run lint`
- `npm test`

Write each test before the code that it tests. Run it and see it fail first.

## Shell and git rules

- ONE command per shell call. No `&&`, no `;`, no newlines between commands. Pipes are fine.
- Set the directory with the `cwd` parameter. Never `cd`, `git -C`, `npm --prefix` or `make -C`.
- No `2>&1`.
- PowerShell: single-quote `rg` patterns, prefer `rg -F`. No nested-quote inline interpreters; write a throwaway script instead (prefix `_`, delete it after use).
- No force push, no `reset --hard`, no `clean -f`, no `--no-verify`, no `git config` changes.
- Never run index-writing git commands in parallel.
- Commit messages: Conventional Commits 1.0.0 (`type(scope): description`). Multi-line messages use repeated `-m` flags. No emoji, no gitmoji.
- Do not push unless the maintainer asks.
- Do not delete files in output folders. Do not commit `main.js`, `node_modules/` or `.kiro/`.
