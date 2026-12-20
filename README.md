# TTRPG Dice

Click dice formulas in tabletop RPG notes to roll them. Built for Obsidian on desktop, tablet and phone.

Status: version 0.1.0, the first release. The plugin needs Obsidian 1.16.0 or later. It works on desktop and on mobile. No older Obsidian version was tested.

It replaces the frozen `dice-roller-lite` plugin. Requirements are in [docs/dice-roller-requirements.md](docs/dice-roller-requirements.md) (revision 15).

## Features

- Click a dice formula in a note to roll it. This works in Reading view, in Live Preview and in table cells. The note text does not change and needs no markers.
- A notice shows the result. The setting **Notification duration** sets how long it stays. A value of 0 keeps it until you click it.
- A partial formula, such as `DC 8`, does not roll. A click puts it in the dice tray.
- The dice tray is a tab in the right sidebar. It has a formula input, an example list, a **Roll** button and a log of past rolls. The input looks like the Search pane input, and a circled X inside the box clears it. The input stays at the top while the log scrolls. A click on a log entry puts its formula in the input. The log shows each reduced group before the result.
- The tray log survives a restart. It keeps up to 200 entries.
- The command **Open dice tray** opens the tray. The command **Roll formula at cursor** rolls the formula at the caret in Live Preview.
- Keyboard: in Reading view, Tab moves to a formula, and Enter or Space rolls it. Screen readers get the result through a live region.
- Turn the plugin off in **Settings → Community plugins** to get plain text again.

## Scope

This plugin rolls dice. It does not look up tables. Table lookup is a separate plugin that is still to be built. This plugin never had table lookup, so nothing stopped working. The old `dice-roller-lite` plugin is frozen. This README will point to the table plugin when it exists.

## Local install for testing

The repository folder is `obsidian-ttrpg-dice`, but the plugin id is `ttrpg-dice`. Obsidian loads a plugin from the folder named after its id. The folder in the vault must be `ttrpg-dice`.

1. Run `npm install`, then `npm run build`.
2. Create `<Vault>/.obsidian/plugins/ttrpg-dice/`.
3. Copy `main.js`, `manifest.json` and `styles.css` into it.
4. In Obsidian, select **Settings → Community plugins**, then enable **TTRPG Dice**.

For development, run `npm run dev` and reload the plugin after each build.

## Known limits

- Keyboard in Reading view: in a note that has properties, Tab does not reach a formula after you click in the note. Tab stays in the properties. The cause is not proven. It is most likely native Obsidian behaviour of the properties area (backlog item B14). The plugin does not change it. In a note without properties, Tab reaches each formula, and Enter or Space rolls it.

## Documentation

The [documentation index](docs/README.md) lists the project reference, the architecture and the guides. Contributors read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Scripts

- `npm run dev`: watch build.
- `npm run build`: type check and production bundle.
- `npm run lint`: ESLint with the Obsidian rules.
- `npm test`: Vitest with happy-dom.

## Licence

AGPL-3.0-only. See [LICENSE](LICENSE).
