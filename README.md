# TTRPG Dice

Click dice formulas in tabletop RPG notes to roll them. Built for Obsidian on desktop, tablet and phone.

Status: skeleton, not usable yet. It builds, lints and has one passing test. It has no dice features.

It replaces the frozen `dice-roller-lite` plugin. Requirements are in [docs/dice-roller-requirements.md](docs/dice-roller-requirements.md) (revision 15).

## Local install for testing

The repository folder is `obsidian-ttrpg-dice`, but the plugin id is `ttrpg-dice`. Obsidian loads a plugin from the folder named after its id. The folder in the vault must be `ttrpg-dice`.

1. Run `npm install`, then `npm run build`.
2. Create `<Vault>/.obsidian/plugins/ttrpg-dice/`.
3. Copy `main.js`, `manifest.json` and `styles.css` into it.
4. In Obsidian, select **Settings → Community plugins**, then enable **TTRPG Dice**.

For development, run `npm run dev` and reload the plugin after each build.

## Known limits

- Keyboard in Reading view: in a note that has properties, Tab does not reach a formula after you click in the note. Tab stays in the properties. The cause is not proven. It is most likely native Obsidian behaviour of the properties area (backlog item B14). The plugin does not change it. In a note without properties, Tab reaches each formula, and Enter or Space rolls it.

## Scripts

- `npm run dev`: watch build.
- `npm run build`: type check and production bundle.
- `npm run lint`: ESLint with the Obsidian rules.
- `npm test`: Vitest with happy-dom.

## Licence

AGPL-3.0-only. See [LICENSE](LICENSE).
