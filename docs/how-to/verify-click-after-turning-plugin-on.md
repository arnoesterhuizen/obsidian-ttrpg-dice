# Check a click after you turn the plugin on in Settings

Use this guide to check one thing (RES-01, INT-01). After you turn the plugin on in **Settings**, a click on a formula in Reading view must roll. The unit tests cannot run Obsidian. The result is UNVERIFIED until you do these steps. For terms, see the [Glossary](../glossary.md).

Do the steps on desktop. Use a scratch vault.

## Before you start

- Install the build that has the fix (commit `3f80b84` or later) in the scratch vault.
- Copy `docs/spike-test-note.md` into the vault.

## Steps

1. Close Obsidian.
2. In the vault folder, delete `.obsidian/plugins/ttrpg-dice/data.json` if it exists.
3. Start Obsidian. Open the scratch vault.
4. Open **Settings → Community plugins**.
5. Turn off **TTRPG Dice**.
6. Turn on **TTRPG Dice**.
7. Close **Settings**.
8. Open `spike-test-note.md` in Reading view.
9. Click `+9` in Section 1 one time.
   - Expected: a notice shows one number from 10 to 29.
10. Open the tray with the command **Open dice tray**.
    - Expected: the top entry of the tray log has the header formula `1d20+9`.
11. Click `+9` one time again.
    - Expected: one new notice and one new tray log entry.
12. Open DevTools. In the console, run `[...document.querySelectorAll('.markdown-reading-view [data-ttrpg-roll]')].find(e => e.textContent === '+9').focus()`. Switch to the note window. Do not click. Press Enter.
    - Expected: `+9` has the focus ring. A notice shows one number from 10 to 29.
    - If the focus ring is gone after you switch windows, write FAIL and write down that the focus was lost. This step is UNVERIFIED in the real app.
    - Known limitation: in a note that has properties, Tab does not reach `+9`. The cause is most likely Obsidian, but it is not proven. See backlog item B14. Do not press Tab in this step.
13. Open **Settings → Community plugins**.
14. Turn off **TTRPG Dice**.
15. Close **Settings**.
16. Look at `+9` in Section 1.
    - Expected: `+9` has no link style.
17. Click `+9`.
    - Expected: no notice shows.
18. Turn on **TTRPG Dice** again in **Settings → Community plugins**. Do steps 8 and 9 again.
    - Expected: as in step 9. Here `data.json` exists.

## Record the result

Write PASS or FAIL for each step. On a FAIL, open DevTools and run `getEventListeners(document).click.length`. Write down the number and the step.
