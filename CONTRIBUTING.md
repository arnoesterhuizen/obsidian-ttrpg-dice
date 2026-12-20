# Contributing

Rules for humans and AI agents. Agents start in a fresh session and do not inherit the maintainer's global settings. Everything they need is here and in [AGENTS.md](AGENTS.md). See the [Glossary](docs/glossary.md) for terms and abbreviations.

## Status

The plugin is version 0.1.0. The release is published (2026-12-18). The [plan](docs/specs/dice-roller/plan.md) lists the current state, the decisions that still bind, the open and deferred items and the next steps. The [architecture](docs/explanation/architecture.md) maps each requirement to its module.

## Requirements baseline

The requirements baseline is [docs/specs/dice-roller/requirements.md](docs/specs/dice-roller/requirements.md) (revision 15). It is the index of a multi-file spec. It lists the parts and says which part holds each requirement ID. The [decision ledger](docs/specs/dice-roller/decisions.md) lists the decisions of the user. The [traceability](docs/specs/dice-roller/traceability.md) file records the testable outcome of each ID. The two audit files in `docs/specs/dice-roller/` are history, not requirements.

- Requirements are outcome-framed. Every change must trace to a requirement ID with one of these prefixes: PE (progressive enhancement), REC (recognition), RES (results), TBL (tables), INT (interaction), TRY (tray) or ENV (environment). If no ID fits, stop and ask.
- Mark every inference with the word "inference". Mark every unverified fact with the word "unverified".
- These technical constraints are binding: progressive enhancement, no markers, PE-07 formatting independence, PE-08 false-positive preference, and the tablet as a first-class target.

## Documentation standard

Documents under `docs/` follow the Diataxis layout. Procedures use Simplified Technical English Tier 1. Reference and notes use Tier 2. One shared [glossary](docs/glossary.md) holds all terms. Headings use sentence case. Do not use emoji.

Before you write or edit a document under `docs/` or `README.md`, read these skill files in full:

- `~/.kiro/skills/documentation-architecture.md`
- `~/.kiro/skills/asd-ste100.md`
- `~/.kiro/skills/test-strategy-design.md` (for a test plan)

Update the baseline, the plan, the architecture and the project reference together when a fact changes. Search for the old value in all documents.

## Project layout

Layout of the repository.

- `src/main.ts`: lifecycle only (load settings, register the settings tab, register features). Keep it small.
- `src/`: one module per responsibility. Split a file that passes about 200 to 300 lines.
- `src/features.ts`: wires every feature to the plugin.
- `src/command-ids.ts`: the command ids.
- `src/core/`: the evaluator. Pure code that imports nothing from `obsidian`.
- `src/recognise/`: the shared recogniser. Pure code.
- `src/reading/`: the Reading view path.
- `src/live-preview/`: the Live Preview path and the command **Roll formula at cursor**.
- `src/interaction/`: what happens when a formula is activated.
- `src/roll/`: roll service, history, pending formula and roll events.
- `src/notify/`: notices, messages and the live region.
- `src/ui/`: the tray view, the example list and the settings tab.
- `src/data-store.ts`: the saved data (`data.json`).
- `src/settings.ts`: the settings type and defaults.
- `styles.css`: the plugin styles.
- `scripts/`: the read-only vault dry run. It is not part of the bundle.
- `test/`: Vitest tests. `test/mocks/obsidian.ts` stands in for the `obsidian` package. `test/fixtures/` holds the corpus, the known deviations, the dry run vault and the manual test note `test-note.md`.
- `docs/`: documentation (Diataxis layout). `docs/specs/dice-roller/` holds the living spec: `plan.md`, the index `requirements.md` and the requirement parts that it lists.

## Plugin conventions

- Native first: use Obsidian's native features first. These include commands, `Notice`, `ItemView`, suggest inputs and the settings API. Build custom UI only where no native feature exists. If a requirement needs a native feature replaced, stop and ask. The full rule is in `~/.kiro/skills/obsidian-plugin.md`, section "Native-first principle".
- Use `this.register*` helpers (`registerEvent`, `registerDomEvent`, `registerInterval`) for everything that needs cleanup.
- Do not use Node or Electron APIs. `isDesktopOnly` stays `false`.
- Do not use `console` in plugin code.
- No network calls without a user-facing reason, documentation in `README.md` and an opt-in setting. No telemetry.
- Use sentence case for UI copy, headings and commands. Keep strings short.
- A source file starts with a header of `//` line comments: what the module does and the requirement IDs it serves. Use `/** */` only for the doc comment of a declaration.
- Every CSS class starts with `ttrpg-`. Use Obsidian CSS variables, not fixed colours or sizes.
- Command IDs are stable once released. No command has a default hotkey.
- The plugin `id` is `ttrpg-dice`. Never change it after release. It must not contain `obsidian` or end in `plugin`.
- Do not copy source from `dice-roller-lite` (licence not assessed) or from Atlas VTT (AGPL reference only).
- Bump `version` in `manifest.json` (SemVer) and add the mapping in `versions.json`.

## Tooling

The toolchain is npm, esbuild, TypeScript in `strict` mode, Vitest with happy-dom, and ESLint with `eslint-plugin-obsidianmd`. Pin dependency versions exactly (no `^` or `~`).

- `npm install`
- `npm run build`: type check and bundle.
- `npm run lint`: ESLint with `eslint-plugin-obsidianmd`.
- `npm test`: Vitest, single run.

Run each command as its own call, with `cwd` set to the repo root.

## Tests

- Write each test before the code that it tests. Run it and see it fail first.
- A test file sits at the path of its module: `src/a/b.ts` has the test `test/a/b.test.ts`.
- Remove a fixture when no test uses it.

## Shell command rules

- Issue exactly ONE command per shell invocation. Do not chain with `&&` or `;`, and do not separate commands with newlines. Pipes inside one command are fine. Make several calls instead.
- Set the working directory with the tool's `cwd` parameter. Never use `cd`, `git -C`, `npm --prefix`, `make -C` or any similar directory flag.
- Do not use `2>&1`. The tool captures both streams.
- On PowerShell, single-quote `rg` patterns and put `--` before the pattern. Prefer `rg -F` for literal text and repeated `-e` for alternatives. If a pattern needs its own quotes, braces or backslashes, write it to a throwaway file and use `rg -f`.
- On PowerShell, do not use inline interpreters with nested quotes (`node -e "..."`, `python -c "..."`). Write a throwaway script with the prefix `_`, run it, then delete it.
- Do not delete files in output folders (`dist/`, `out/`, `build/`, `coverage/`, `reports/`). Ask the maintainer.
- Do not commit build artifacts (`main.js`, `node_modules/`) or `.kiro/`.

## Git rules

- No force push, no `reset --hard`, no `clean -f`, no `--no-verify`, no `git config` changes.
- Do not push, switch branches or open pull requests unless asked.
- Commit messages follow Conventional Commits 1.0.0: `type(scope): description`, with an optional body and footers. Use `!` or a `BREAKING CHANGE` footer for breaking changes.
- Write a multi-line message with repeated `-m` flags, one per paragraph. Do not put newlines inside one `-m` string.
- No emoji and no gitmoji in commit messages.
- Stage files by name. Do not use `git add .` or `git add -A`.
- Never run index-writing git commands in parallel. These are `git add`, `git commit`, `git restore --staged` and `git apply --cached`. Check `git diff --cached --name-only` before each commit.
