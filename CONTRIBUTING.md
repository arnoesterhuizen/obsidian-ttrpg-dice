# Contributing

Rules for humans and AI agents. Agents start in a fresh session and do not inherit the maintainer's global settings, so everything they need is here and in [AGENTS.md](AGENTS.md).

## Requirements baseline

The requirements baseline is [docs/dice-roller-requirements.md](docs/dice-roller-requirements.md) (revision 15). The two audit files in `docs/` are history, not requirements.

- Requirements are outcome-framed. Every change must trace to a requirement ID: PE-xx, REC-xx, RES-xx, TBL-01, INT-xx, TRY-xx or ENV-xx. If no ID fits, stop and ask.
- These technical constraints are binding: progressive enhancement, no markers, PE-07 formatting independence, PE-08 false-positive preference, and the tablet as a first-class target.

## Project layout

- `src/main.ts`: lifecycle only (load settings, register the settings tab, register commands). Keep it small.
- `src/`: one module per responsibility. Split a file that passes about 200 to 300 lines.
- `src/ui/`: settings tab, modals, views.
- `test/`: Vitest tests. `test/mocks/obsidian.ts` stands in for the `obsidian` package.

## Plugin conventions

- Use `this.register*` helpers (`registerEvent`, `registerDomEvent`, `registerInterval`) for everything that needs cleanup.
- Do not use Node or Electron APIs. `isDesktopOnly` stays `false`.
- Do not use `console` in plugin code.
- No network calls without a user-facing reason, documentation in `README.md` and an opt-in setting. No telemetry.
- Sentence case for UI copy, headings and commands. Short strings, no jargon.
- Command IDs are stable once released.
- The plugin `id` is `ttrpg-dice`. Never change it after release. It must not contain `obsidian` or end in `plugin`.
- Bump `version` in `manifest.json` (SemVer) and add the mapping in `versions.json`.

## Tooling

Package manager is npm. Bundler is esbuild. TypeScript is `strict`. Dependency versions are pinned exactly (no `^` or `~`).

- `npm run build`: type check and bundle.
- `npm run lint`: ESLint with `eslint-plugin-obsidianmd`.
- `npm test`: Vitest, single run.

## Shell command rules

- Issue exactly ONE command per shell invocation. Do not chain with `&&` or `;`, and do not separate commands with newlines. Pipes inside one command are fine. Make several calls instead.
- Set the working directory with the tool's `cwd` parameter. Never use `cd`, `git -C`, `npm --prefix`, `make -C` or any similar directory flag.
- Do not use `2>&1`. The tool captures both streams.
- On PowerShell, single-quote `rg` patterns and put `--` before the pattern. Prefer `rg -F` for literal text and repeated `-e` for alternatives. If a pattern needs its own quotes, braces or backslashes, write it to a throwaway file and use `rg -f`.
- On PowerShell, do not use inline interpreters with nested quotes (`node -e "..."`, `python -c "..."`). Write a throwaway script, run it, then delete it.
- Do not delete files in output folders (`dist/`, `out/`, `build/`, `coverage/`, `reports/`). Ask the maintainer.
- Do not commit build artifacts (`main.js`, `node_modules/`).

## Git rules

- No force push, no `reset --hard`, no `clean -f`, no `--no-verify`, no `git config` changes.
- Do not push, switch branches or open pull requests unless asked.
- Commit messages follow Conventional Commits 1.0.0: `type(scope): description`, with an optional body and footers. Use `!` or a `BREAKING CHANGE` footer for breaking changes.
- No emoji and no gitmoji in commit messages.
- Stage files by name. Do not use `git add .` or `git add -A`.
