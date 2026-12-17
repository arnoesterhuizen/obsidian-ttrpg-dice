# Check the roll history after a restart

Use this guide to check that the tray log survives a restart of Obsidian (TRY-02). The unit tests cannot restart Obsidian. The result is UNVERIFIED until you do these steps. For terms, see the [Glossary](../glossary.md).

Do the steps on desktop. Then do them again on the tablet. Use a scratch vault.

## Before you start

- Install the build of the branch `feat/persist-history` in the scratch vault.
- Enable the plugin in **Settings → Community plugins**.

## Steps

1. Open the tray with the command **Open dice tray**.
   Expected: the tray shows an empty tray log.
2. Type `1d20+5` in the tray input. Press Enter.
   Expected: the tray log shows one entry.
3. Type `2d6` in the tray input. Press Enter.
   Expected: the tray log shows two entries. `2d6` is the first.
4. Write down the formula and the result of each entry.
5. Wait 3 seconds.
6. Close Obsidian fully. On the tablet, swipe the app away.
7. Start Obsidian again. Open the scratch vault.
8. Open the tray.
   Expected: the tray log shows the same two entries, in the same order, with the same formulas and results.
9. Roll `1d20` once.
   Expected: the tray log shows three entries. `1d20` is the first.
10. Open **Settings → TTRPG Dice**. Change **Notification duration** to 8.
11. Close Obsidian fully. Start it again. Open the tray.
    Expected: the tray log still shows the three entries.
12. Open **Settings → TTRPG Dice**.
    Expected: **Notification duration** shows 8.
13. Roll `1d20` once. At once, close Obsidian fully. Start it again. Open the tray.
    Expected: the tray log shows the new entry. If it is missing, write down that the write on unload failed.
14. Click a formula in a note that needs more input, such as `DC 8`.
    Expected: the tray log gets no new entry.

## Optional: damaged data

1. Close Obsidian.
2. Open `.obsidian/plugins/ttrpg-dice/data.json` in a text editor.
3. Replace the value of `history` with `"broken"`. Save the file.
4. Start Obsidian. Open the tray.
   Expected: the tray log is empty. The plugin shows no error. The settings keep their values.

## Record the result

Write PASS or FAIL for each step and each device. Do not test Obsidian Sync with this guide. The effect of Obsidian Sync on `data.json` is UNVERIFIED.
