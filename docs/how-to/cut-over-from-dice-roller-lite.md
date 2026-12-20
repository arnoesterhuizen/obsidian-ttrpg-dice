# Cut over from Dice Roller Lite

Use this guide to switch a vault from the frozen plugin `dice-roller-lite` to TTRPG Dice. For terms, see the [Glossary](../glossary.md).

The old plugin reads inline code that starts with `dice:`. TTRPG Dice ignores inline code and reads plain text (PE-01, REC-11). TTRPG Dice does not look up tables. See "Scope" in the [README](../../README.md).

## Before you start

- Get the files `main.js`, `manifest.json` and `styles.css` from the release 0.1.0 on GitHub.
- Make sure that you can copy the vault folder.

## Steps

1. Copy the vault folder to a backup location.
2. Open the generator configuration `fivetools-md.yaml`. Set `dice_roller` to `false`.
3. Regenerate the vault output into a separate folder.
4. Run the vault dry run on the new output. Follow [Run the vault dry run](run-vault-dry-run.md).
5. Read the report. Decide if a recognition rule needs a change.
6. Search the hand-authored notes for the text `` `dice: ``. Inference: the generator does not write these notes (backlog item B24 in the [plan](../specs/dice-roller/plan.md)).
7. Rewrite each line that you find to plain text, for example `1d8+3`.
8. Create the folder `.obsidian/plugins/ttrpg-dice/` in the vault.
9. Copy `main.js`, `manifest.json` and `styles.css` into that folder.
10. Select **Settings → Community plugins**.
11. Turn off **Dice Roller Lite**. Turn on **TTRPG Dice**.
12. Reload Obsidian.
13. In a stat block, click `DC 15`. Make sure that a notice shows the result.
14. Click a die in a table header. Make sure that a notice shows the result.
15. Run the command **Open dice tray**. Type `2d20kh+5`, then select **Roll**. Make sure that the log shows the roll.
16. Keep the `dice-roller-lite` folder for a while. Do not delete it.

## Roll back

Inference: this restores the old state, and nobody has run it.

1. Turn off **TTRPG Dice**.
2. Turn on **Dice Roller Lite**.
3. Restore the backup from step 1.
