# Project reference

This document lists the facts that you need to build, test and release the plugin. For the reasons behind the design, see the [Architecture](../explanation/architecture.md). For terms, see the [Glossary](../glossary.md).

## Identity

| Item | Value |
|---|---|
| Plugin id | `ttrpg-dice` (stable, never change it) |
| Plugin name | TTRPG Dice |
| Repository folder | `obsidian-ttrpg-dice` |
| Version | `0.1.0` |
| Minimum Obsidian version | `1.16.0` (`manifest.json` and `versions.json`) |
| Desktop only | No. The plugin must work on desktop, tablet and phone. |
| Licence | AGPL-3.0-only |

The folder of the plugin in a vault must be `ttrpg-dice`, because Obsidian loads a plugin from the folder that has the name of its id.

## Stack

TypeScript with `strict` checks, npm, esbuild and Vitest with happy-dom. The entry point is `src/main.ts`. The bundle is `main.js` (CommonJS, target ES2018). Dependency versions in `package.json` are pinned exactly.

## Commands

Run each command from the repository root.

| Command | Result |
|---|---|
| `npm install` | Installs the packages. |
| `npm run dev` | Watch build with inline source maps. |
| `npm run build` | Type check with `tsc`, then a minified production bundle. |
| `npm run lint` | ESLint with `eslint-plugin-obsidianmd`. |
| `npm test` | Vitest, single run. |

The build does not commit `main.js`. Git ignores it. The release files are `main.js`, `manifest.json` and `styles.css`.

## Folders

| Path | Content |
|---|---|
| `src/` | Plugin source. See the module map in the [Architecture](../explanation/architecture.md). |
| `test/` | Vitest tests. `test/mocks/obsidian.ts` stands in for the `obsidian` package. `test/fixtures/` holds the recogniser corpus, the known deviations and a small vault for the dry run tests. |
| `scripts/` | The read-only vault dry run. |
| `docs/` | Documentation. |

## Commands in Obsidian

| Name | Id | Needs |
|---|---|---|
| Open dice tray | `open-dice-tray` | Nothing |
| Roll formula at cursor | `roll-formula-at-cursor` | An editor in Live Preview |

Command ids are stable. Do not rename them. The code holds them in `COMMAND_IDS` in `src/command-ids.ts`.

## Settings

| Setting | Key | Default | Rule |
|---|---|---|---|
| Notification duration | `notificationSeconds` | 5 seconds | Zero or more. 0 keeps the notice until you click it (RES-07). A wrong type or a negative value falls back to the default. |

Recognition has no setting. The Obsidian switch for the plugin turns it off (PE-02).

## Saved data

The plugin writes one file, `data.json`, in the plugin folder of the vault. It holds the setting keys and the key `history`. The history keeps at most 200 entries. The plugin writes it one second after a roll and when the plugin unloads. A damaged saved history gives an empty history, with no error and no console output. The saved data has no version field (backlog item B15).

## Styles

Every class of the plugin starts with `ttrpg-`. `ttrpg-roll` marks a rollable formula in both views. `ttrpg-roll-lp` marks the Live Preview mark. The tray classes start with `ttrpg-tray-`. The stylesheet uses Obsidian CSS variables only.

## Rules for contributors

[CONTRIBUTING.md](../../CONTRIBUTING.md) holds the binding rules: the requirements baseline, the plugin conventions, the shell rules and the git rules. [Requirements](../specs/dice-roller/requirements.md) is the baseline (revision 15). Every change traces to a requirement ID.

## Unverified

The behaviour of the tray layout, the notice pile on a tablet and `data.json` under Obsidian Sync is unverified or accepted by decision. See the [manual test coverage](test-coverage.md).
