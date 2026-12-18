# Run the manual tests

Use this guide to test the TTRPG Dice plugin by hand on a desktop and on a tablet. You need no other document. For terms, see the [Glossary](../glossary.md). For the reasons behind the tests, see [Manual test coverage](../reference/test-coverage.md).

The guide has 2 tests to run: HT-34 on desktop and HT-35 on tablet. HT means hand test. HT-03, HT-22, HT-30 and HT-31 passed on 2026-12-17. Do not run them again unless the code that they check changes. HT-33 and the other IDs from HT-01 to HT-25, and HT-32, are retired. An ID is never reused.

The plan takes about 29 minutes in 2 sittings. It takes about 24 minutes if you skip the install on desktop. The minutes are estimates. Measure each test and write the minutes in the Note column of the results ledger.

The build under test has source equal to commit `10fe72a` or a later commit. Obsidian Sync copies the plugin file `data.json` between your devices. Do not test the tablet and the desktop at the same time.

The tray has no control that clears the tray log. This is a known limit. Do not report it.

## Sittings

The rank, the priority and the blocking status of each test are in [Manual test coverage](../reference/test-coverage.md). Do the tests of a sitting in the order shown. Run each test whatever the other tests report.

| Sitting | Order | Test | Minutes (estimate) |
|---|---|---|---|
| 1, desktop | 0 | Prepare the vault | 7, or 2 if you skip the install |
| 1, desktop | 1 | HT-34 | 10 |
| 2, tablet | 0 | Prepare the vault, tablet steps | 5 |
| 2, tablet | 1 | HT-35 | 7 |

## Prepare the vault

Do this once for each device. Do it again if the plugin files change.

### Skip the install on desktop

If the scratch vault of the [click guide](verify-click-after-turning-plugin-on.md) has the plugin installed, you can skip the install steps. The version `0.1.0` is the same for every build, so you cannot see the installed build in Obsidian. Compare the files instead.

1. In the repository root, run `npm run build`.
2. In the repository root, run `Get-FileHash main.js`.
3. In the folder `.obsidian/plugins/ttrpg-dice` of the scratch vault, run `Get-FileHash main.js`.
   - Expected: the two hashes are equal.
4. If the hashes differ, or you are not sure, do the install steps instead.
5. Close Obsidian.
6. If the file `data.json` exists in the folder `.obsidian/plugins/ttrpg-dice` of the scratch vault, delete it.
7. Start Obsidian and open the scratch vault.
8. Go to HT-34.

Equal hashes show only that the installed file equals the file in the repository root. They do not show which commit built it. The root `main.js` comes from your last `npm run build`.

### Install steps

1. In the repository root, run `npm run build`. The build writes `main.js` in the repository root.
2. In the repository root, run `git rev-parse --short HEAD`.
3. Write down the result. This is the build ID.
4. Write the build ID in the Environment column of the results ledger.
5. In the repository root, run `git branch --contains 10fe72a`.
   - Expected: the list shows your current branch, marked with `*`.
6. In the repository root, run `git status --short -- src styles.css manifest.json`.
   - Expected: the command prints nothing.
   - If it prints file names, write the file names in the Note column of the results ledger.
7. Create a scratch vault. Do not use your real vault.
8. Copy `docs/spike-test-note.md` into the vault.
9. Open **Settings → Community plugins**.
10. If the button **Turn on community plugins** shows, select it.
11. Close **Settings**.
12. If the folder `.obsidian/plugins` is missing in the vault folder, create it.
13. If the folder `ttrpg-dice` exists in the folder `plugins`, delete it. The plugin then starts with no `data.json`.
14. Create the folder `ttrpg-dice` in the folder `plugins`.
15. Copy `main.js`, `manifest.json` and `styles.css` from the repository root into that folder.
16. Restart Obsidian.
17. Open **Settings → Community plugins**.
18. Turn on **TTRPG Dice**.
19. Read the version in the row of **TTRPG Dice**.
    - Expected: the version is `0.1.0`.
    - If it is not, the old files are in use. Stop and repeat from install step 13.

If a click on a formula does nothing after install step 18, report it with the build ID.

### Tablet steps

Do these steps before HT-35. Obsidian Sync copies the plugin files and the test note to the tablet. The scratch vault must be a vault that Obsidian Sync already syncs to the tablet. First do the install steps or the skip steps on the desktop.

The names of the controls in tablet steps 1 to 3 and 9 are UNVERIFIED. Write down the names that you see.

1. On the desktop, open **Settings → Sync**.
2. Turn on **Installed community plugins**.
3. Turn on **Active community plugin list**.
4. Wait until Sync shows that it is up to date on both devices.
5. On the tablet, open **Settings → Community plugins**.
6. Turn on **TTRPG Dice**.
7. If a plugin file or the test note is missing on the tablet, write that down.
8. If a swipe down from the top of a note already shows the command palette, stop here.
9. Open **Settings → Mobile** on the tablet. Find **Configure mobile Quick Action**, or use the settings search.
10. Select **Command palette** as the action.
11. Swipe down from the top of a note.
    - Expected: the command palette shows.

Use this swipe wherever a test says "open the command palette" on the tablet.

## Procedures that the tests use

### Open the tray

1. Open the command palette. On desktop, press Ctrl+P.
2. Type `Open dice tray`.
3. On desktop, press Enter. On a tablet, select the command.
   - Expected: the tab **Dice tray** shows in the right sidebar (desktop) or in the drawer (tablet). A caret blinks in the tray input. The example list can show under the input. This is not a fault.
   - The tab shows an icon. Its name shows when you point at the icon, or in the pane header. This is UNVERIFIED.

### Close the drawer

The drawer is the panel that holds the tray on a tablet.

1. Swipe the drawer toward the edge of the screen that it came from.
2. If the drawer stays open, tap the note area outside the drawer.
   - Expected: the drawer is closed and the note fills the screen.
   - This method is UNVERIFIED. If it does not work, write down what closed the drawer.

### Switch to Reading view

1. Open the command palette.
2. Type `reading view`.
3. Select the command **Toggle reading view**.
4. Click text that is not a formula.
   - Expected: no caret shows.
5. If the command palette does not list the command, write that down.

---

## HT-34 Check the tray input, the fixed input row and the calculation lines (desktop)

- Goal: does the tray input look like the Search pane input with **Roll** inside the box, keep the example list (22 rows, ordered by die size and count) and the typed roll, stay in view while the log scrolls, show the new calculation line `N/2` and a result rounded down, and match the styling decisions of 2026-12-17 (no text under **Roll**, no double indent, entries in the interface font)?
- Environment: desktop with a mouse and a keyboard, build under test, scratch vault.
- Mode or state: the plugin is on. The note is in Reading view. The tray input is empty. The tray log can hold older entries.
- Precondition: the install or the skip steps are done on this desktop with a build from commit `10fe72a` or later.
- Traces to: TRY-01, TRY-03, RES-04, backlog items B16 to B20.

The look of the input, the scroll of the log and the hotkey of the Search pane are UNVERIFIED. Write down what you see.

The user decided the order of the buttons. While the input holds text, **Roll** is left of the circle with an X, as in the Search pane. With an empty input, **Roll** is at the right edge and the circle is hidden. Steps 6, 11 and 15 check this. Any other order is a failure.

The user also decided the margins, the text space and the font of the entries. Steps 34, 36, 37 and 38 check them.

The user decided the order of the example list (2026-12-17). Steps 7, 41 and 42 check the first rows, the last row and the order of a list filtered by formula text. Step 43 checks a list filtered by hint text (the user decision of 2026-12-17: the filter matches the formula or the hint). The unit tests check the full list of 22 rows, so no step counts the rows. The look is UNVERIFIED. A failure there is a bug in the plugin styles.

Steps:

1. Press Ctrl+Shift+F to open the Search pane.
2. If the Search pane does not open, open it from the left ribbon.
3. Type `a` in the input of the Search pane.
   - Expected: a circle with an X shows inside the input box, at the right edge.
4. Open the tray.
5. Look at the left edge of the tray input.
   - Expected: a search icon shows inside the input box.
6. Look at the right edge of the tray input.
   - Expected: the dice icon of **Roll** shows at the right edge. No circle with an X shows.
7. Look under the tray input.
   - Expected: the first row of the example list is `d20`. The second row is `1d2`.
8. Type `kh` in the tray input.
   - Expected: the example list has one row, `2d20kh`.
9. Look at the right edge of the tray input.
   - Expected: a circle with an X shows inside the input box.
10. Compare the circle of the tray with the circle of the Search pane.
    - Expected: the two circles look the same.
11. Look at the **Roll** button (dice icon).
    - Expected: the button is inside the input box, to the left of the circle with an X.
12. Click the row `2d20kh`.
    - Expected: the input shows `2d20kh`.
13. Look under the tray input.
    - Expected: the example list is closed.
14. Click the circle with an X in the tray input.
    - Expected: the input is empty.
15. Look at the right edge of the tray input.
    - Expected: the circle with an X is gone and the dice icon of **Roll** is at the right edge.
16. Make the Obsidian window about 400 pixels high.
17. Type `(8d8 + 16) / 2` in the tray input.
18. Press Enter.
    - Expected: one notice shows a number from 12 to 40.
19. Look at the tray input.
    - Expected: the input is empty.
20. Look at the right edge of the tray input.
    - Expected: the circle with an X is gone.
21. Read the third line under the header of the top entry.
    - Expected: the line has the shape `N/2`. N is a number from 24 to 80.
22. Read the last line of the top entry.
    - Expected: the line shows N divided by 2, rounded down. For N 57, the line shows 28.
23. Click the top entry of the tray log.
    - Expected: the input shows `(8d8 + 16) / 2`.
24. Look at the right edge of the tray input.
    - Expected: the circle with an X shows.
25. Click the **Roll** button.
    - Expected: the tray log has one more entry.
26. Look at the tray input.
    - Expected: the input is empty.
27. Repeat steps 23 and 25 one time.
28. Scroll the tray log to its last entry with the mouse wheel.
    - Expected: the entries move.
29. Look at the top of the tray.
    - Expected: the input row is in view.
30. If the log does not scroll, make the window lower and repeat steps 28 and 29.
31. Click the formula of the last entry in the tray log.
    - Expected: the input shows the formula of the entry that you clicked.
32. Look at the top of the tray.
    - Expected: the input is in view and you did not scroll.
33. Click the circle with an X.
    - Expected: the input is empty.
34. Look at the left edge of the entries in the tray log.
    - Expected: the entries start at the same distance from the left edge of the tray as the input box. The entries do not touch the edge. There is no double indent.
35. Type `1d4+1d4+1d4+1d4+1d4+1d4+1d4+1d4+1d4+1d4+1d4+1d4+1d4` in the tray input. Do not press Enter.
36. Look at the end of the text, near the **Roll** button.
    - Expected: no text runs under the **Roll** button or under the circle with an X.
37. Look at the text of the top entry in the tray log (the header and the calculation lines).
    - Expected: the text uses the interface font, the same typeface as the file names in the Search pane list of step 3. No fixed-width font shows.
38. Compare the size of the entry text with the size of the file names in the Search pane list. If that list is empty, open the file explorer in the left sidebar and use its file names.
    - Expected: the entry text and the file names have about the same size.
39. Click the circle with an X in the tray input.
    - Expected: the input is empty.
40. Click the tray input.
    - Expected: the example list shows under the input.
41. Scroll the example list to its end with the mouse wheel. If the whole list is in view, do not scroll.
    - Expected: the last row of the list is `8d8+16`.
42. Type `d20` in the tray input.
    - Expected: the example list has 6 rows, in this order: `d20`, `1d20`, `1d20+5`, `1d20>=15`, `2d20kh`, `2d20kl`.
43. Replace the text in the tray input with `advantage`.
    - Expected: the example list has 2 rows, in this order: `2d20kh`, `2d20kl`. The hint of `2d20kl` is "Disadvantage: ...", so it also matches.

Cleanup:

1. Make the Obsidian window its usual size.
2. If the tray input holds text, click the circle with an X.
3. Close the Search pane.

On failure:

1. Take a screenshot.
2. Write down the failed step.
3. If the circle sits outside the input box, or looks different from the circle of the Search pane, write down what you see.
4. If the circle stays visible at step 15 or step 20, write that down. The style may depend on the placeholder text of the input.
5. If the text runs under the **Roll** button or the circle in step 36, write down how many characters show.
6. If the entries sit against the edge of the tray in step 34, or the margin at the left looks double the margin of the input row, write down what you see.
7. If the example list does not show in step 7, tell the maintainer before more work on the tray input. Do not build a custom list.
8. If the input scrolls out of view in step 29, write down the height of the window.
9. If the entry text is fixed-width in step 37, or its size differs from the file names in step 38, write down what you see.
10. Write down if the header of an entry looks bolder than the calculation lines. A plugin rule sets a bold header, and the user has not decided on it. This is a note, not a failure.
11. If the last row in step 41 is not `8d8+16`, if the six rows in step 42 are in another order, or if the list in step 43 is not `2d20kh` then `2d20kl`, write down the rows that you see in order.
12. Write down the Obsidian version and the build ID.
13. Write down what you did to recover.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-35 Use the tray input box and the fixed input row by touch (tablet)

- Goal: on a tablet, can you clear the input with one tap on the circle with an X, roll with one tap on **Roll** inside the box, does the input stay in view while the log scrolls, and do the indent and the font of the entries match the styling decisions of 2026-12-17?
- Environment: tablet with no hardware keyboard, build under test, scratch vault.
- Mode or state: the plugin is on. The note is in Reading view. The drawer is closed. The tray input is empty.
- Precondition: the tablet steps of Prepare the vault are done with a build from commit `10fe72a` or later. Obsidian on the desktop is closed. If a hardware keyboard is connected, disconnect it.
- Traces to: TRY-01, TRY-03, ENV-02, backlog items B16, B17 and B20.

The native circle with an X is 28 pixels wide. Whether that is enough for a tap is UNVERIFIED. Write down how many taps you needed.

The user accepts the size of the **Roll** button as it is (decision of 2026-12-17). **Roll** is not the primary interface. Write down how many taps step 11 needed. More than one tap is a note, not a failure.

The user decided the order of the buttons. While the input holds text, **Roll** is left of the circle with an X. With an empty input, **Roll** is at the right edge and the circle is hidden. Steps 6 and 8 check this.

Steps:

1. Open the tray.
2. Tap the tray input.
   - Expected: the first row of the example list is `d20`.
3. Look at the left edge of the tray input.
   - Expected: a search icon shows inside the input box.
4. Tap the row `1d4+1`. If the row is not in view, swipe the list until it shows.
   - Expected: the input shows `1d4+1`.
5. Look at the right edge of the tray input.
   - Expected: a circle with an X shows inside the input box.
6. Look at the **Roll** button (dice icon).
   - Expected: the button is inside the input box, to the left of the circle with an X.
7. Tap the circle with an X.
   - Expected: the input is empty after one tap.
8. Look at the right edge of the tray input.
   - Expected: the circle with an X is gone and the dice icon of **Roll** is at the right edge.
9. Tap the tray input.
10. Tap the row `1d4+1`.
11. Tap the **Roll** button (dice icon).
    - Expected: one notice shows a number from 2 to 5.
12. Look at the tray input.
    - Expected: the input is empty.
13. Repeat steps 9 to 11 three times.
14. If the on-screen keyboard shows, use the hide key of the keyboard. This is UNVERIFIED.
15. Swipe up on the tray log.
    - Expected: the entries move.
16. Look at the top of the drawer.
    - Expected: the input row is in view.
17. If the entries did not move, repeat steps 9 to 11 two times and swipe up again.
18. Tap the formula of the lowest `1d4+1` entry in the tray log.
    - Expected: the input shows `1d4+1`.
19. Look at the top of the drawer.
    - Expected: the input is in view and you did not scroll.
20. Tap the circle with an X.
    - Expected: the input is empty.
21. Look at the left edge of the entries in the tray log.
    - Expected: the entries start at the same distance from the left edge of the tray as the input box. There is no double indent.
22. Look at the text of a log entry.
    - Expected: the text uses the interface font, the same typeface as the file names in the file explorer. No fixed-width font shows.

Cleanup:

1. If the on-screen keyboard shows, use the hide key of the keyboard.
2. If the tray input holds text, tap the circle with an X.
3. Close the drawer.

On failure:

1. Take a screenshot.
2. Write down the failed step.
3. If a tap on the circle needed more than one try, write down the step and the number of taps. If a tap on the **Roll** button needed more than one try, write the same. The second case is a note, not a failure.
4. If the input scrolls out of view in step 16, write down what moved.
5. If the on-screen keyboard hides the input row, write down what you see.
6. If the entries show a double indent in step 21, or a fixed-width font in step 22, write down what you see.
7. Write down the Obsidian version and the build ID.
8. Write down what you did to recover.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## Carried tests

HT-03 and HT-22 passed on 2026-12-17. Their steps stay here. Run them again only when the tray log code changes or their steps change.

---

## HT-03 Keep the tray log and the setting after a restart

- Goal: after a restart of Obsidian on desktop, do the tray log and the setting **Notification duration** keep their values?
- Environment: desktop, build under test, scratch vault.
- Mode or state: the plugin is on. The setting **Notification duration** is 5.
- Precondition: the install or the skip steps are done on this desktop. Obsidian on the tablet is closed. An open tablet can change `data.json` through Obsidian Sync.
- Traces to: PE-02, TRY-01, TRY-02, RES-03, RES-07.

Steps:

1. Open the tray.
2. Click the tray input.
3. Press Ctrl+A.
4. Press Backspace.
   - Expected: the input is empty.
5. Type `1d1+3` in the tray input.
6. Press Enter.
   - Expected: a notice shows the text `4`.
7. Open **Settings → TTRPG Dice**.
8. Set **Notification duration** to `7`.
9. Click a blank area of the settings tab to leave the field.
   - Expected: the field shows 7.
10. Close **Settings**.
11. Open `spike-test-note.md` in Reading view.
12. Look at the top entry of the tray log.
    - Expected: the entry header has the formula `1d1+3` and the result `4`.
13. If the tray log has fewer than 3 entries, write down every entry.
14. If the tray log has 3 entries or more, write down the top 3 entries.
15. For each entry in your list, write down the header formula and the result.
16. Write down the calculation lines under the header of the top entry.
17. Wait 5 seconds.
18. Close every Obsidian window with the **X** button of the window.
19. Check the screen.
    - Expected: no Obsidian window shows.
20. Wait 5 seconds.
21. Start Obsidian and open the scratch vault.
22. Look at the tab of the note.
23. If `spike-test-note.md` is not open in Reading view, write that down.
24. Open `spike-test-note.md` in Reading view.
    - Expected: Obsidian restores the note in Reading view. A different state is a record, not a failure.
25. Open the tray.
    - Expected: the entries have the same header formulas, the same results and the same order as the list from step 15.
26. Look at the calculation lines under the header of the top entry. Do not select the entry.
    - Expected: the lines are the same as the lines from step 16.
27. Open **Settings → TTRPG Dice**.
    - Expected: **Notification duration** shows 7.
28. Close **Settings**.
29. Click `+9` in Section 1 one time.
    - Expected: exactly one notice shows, with one number from 10 to 29.

Cleanup:

1. Set **Notification duration** to `5`.
2. Click a blank area of the settings tab.
3. If the tray input holds text, click it, press Ctrl+A and press Backspace.

On failure:

1. Take a screenshot of the tray log.
2. Write down the list from step 15 and the lines from step 16.
3. Write down what you see after steps 25 and 26.
4. Write down the value of the setting.
5. Write down if Obsidian Sync was on and if the tablet was open.
6. If the click in step 29 does nothing, write down the build ID.
7. Write down what you did to recover.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-22 Tap, restart and keep the tray log and the setting (tablet)

- Goal: after a restart of the app on the tablet, do the tray log and the setting **Notification duration** keep their values?
- Environment: tablet with a hardware keyboard, build under test, scratch vault.
- Mode or state: the plugin is on. The setting **Notification duration** is 5. The drawer is closed.
- Precondition: the tablet steps of Prepare the vault are done. Obsidian on the desktop is closed. Obsidian Sync can copy desktop entries to the tablet. This is expected. Do not start until Sync shows that it is up to date.
- Traces to: TRY-02, RES-01, RES-03, RES-07, INT-01, ENV-02.

Steps:

1. Open `spike-test-note.md`.
2. If the note is in an editing mode, switch to Reading view. Use the procedure Switch to Reading view.
3. Open the tray.
4. If the tray log is empty, write down none.
5. If the tray log is not empty, write down the header formula and the result of the top entry (the sentinel entry).
6. Close the drawer.
7. In Section 1, tap `+9` one time with one finger.
   - Expected: exactly one notice shows, with one number from 10 to 29. The drawer stays closed.
8. Write down the number in the notice.
9. Open the tray.
   - Expected: exactly one new entry shows above the sentinel entry. Its header formula is `1d20+9`. Its result equals the number from step 8.
10. If the tray log has fewer than 3 entries, write down every entry.
11. If the tray log has 3 entries or more, write down the top 3 entries.
12. For each entry in your list, write down the header formula and the result.
13. Write down the calculation lines under the header of the top entry.
14. Close the drawer.
15. Open **Settings → TTRPG Dice**.
    - Expected: the settings tab shows **Notification duration**.
16. Set **Notification duration** to `7`.
17. Tap a blank area of the settings tab, outside the field.
    - Expected: the field shows 7.
18. Close **Settings**.
19. Wait 5 seconds.
20. Close the app from the app switcher.
21. Wait 5 seconds.
22. Start Obsidian and open the scratch vault.
23. Look at the tab of the note.
24. If `spike-test-note.md` is not open in Reading view, write that down.
25. Open `spike-test-note.md` in Reading view.
    - Expected: Obsidian restores the note in Reading view. A different state is a record, not a failure.
26. Open the tray.
    - Expected: the entries have the same header formulas, the same results and the same order as the list from step 12.
27. Look at the calculation lines under the header of the top entry. Do not select the entry.
    - Expected: the lines are the same as the lines from step 13.
28. Close the drawer.
29. Open **Settings → TTRPG Dice**.
    - Expected: **Notification duration** shows 7.
30. Close **Settings**.
31. Tap `+9` in Section 1 one time.
    - Expected: exactly one notice shows, with one number from 10 to 29.

Cleanup:

1. Set **Notification duration** to `5`.
2. Open the tray.
3. If the tray input holds text, tap it, press Ctrl+A on the hardware keyboard and press Backspace.
4. Close the drawer.

On failure:

1. Take a screenshot of the tray log.
2. Write down the failed step.
3. Write down the lists of steps 12 and 26, and the lines of steps 13 and 27.
4. Write down the value of the setting and how you closed the app.
5. Write down if Obsidian Sync was on.
6. If an entry that you rolled on the tablet is missing after the restart, Obsidian Sync may have overwritten `data.json`. Tell the maintainer before the tray work starts.
7. If the tap in step 31 does nothing, write down the build ID.
8. Write down what you did to recover.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## Results ledger

Record each result in one row. Do not delete a row.

| Column | Content |
|---|---|
| Test | The test ID. |
| Date | The date of the run, as year-month-day. |
| Environment | The device, the Obsidian version and the build ID. If you used the skip steps, write "skip steps" and the hash result. |
| Outcome | Pass, fail, blocked or not run. |
| Note | Minutes that the test took, what you did to recover, and the facts that the On failure list asks for. |
| Settles | The decision that the result settles. Copy it from the table "What each result settles" in [Manual test coverage](../reference/test-coverage.md). |

Rules:

1. When this guide changes, carry every existing row over. Do not erase a result.
2. If a test passed, do not run it again, unless its steps changed or the code that it checks changed. A different build ID alone does not count.
3. If a row has no build ID, it is an older build. Run that test again if its subject changed.
4. For a retired test, write "retired" and the date in the Note column. The steps are in the git history (see "Retired tests" in [Manual test coverage](../reference/test-coverage.md)).
5. Add a new test as a new row with a new ID.

| Test | Date | Environment | Outcome | Note | Settles |
|---|---|---|---|---|---|
| Prepare the vault | pilot, date not recorded | Desktop, `0.1.0`, HEAD `03d127e` plus uncommitted changes (pilot record; what the user installed is not confirmed) | Pass | The files may be older than the latest build. Install again if in doubt. | |
| Click guide run | 2026-12-17 | Desktop, source equal to commit `520824d` or later. The installed build and the Obsidian version were not recorded. | Pass, except the Tab step | The user ran [the click guide](verify-click-after-turning-plugin-on.md). All steps passed except step 12, where Tab does not reach a formula in a note with properties (accepted known limit, backlog item B14). The guide has no per-step ledger. This run is the evidence for the retirement of HT-02. | A click rolls once after you turn the plugin on in **Settings** (RES-01, INT-01 on desktop). |
| HT-01 | pilot, date not recorded | Desktop, `0.1.0`, HEAD `03d127e` plus uncommitted changes (pilot record) | Pass | Retired. The tray input keeps its text after a typed roll. This is not a defect. | |
| HT-02 | pilot, date not recorded | Desktop, `0.1.0`, HEAD `03d127e` plus uncommitted changes (pilot record) | Fail, then pass | The first click on `+9` did nothing. After a plugin reload it passed. The cause is in commit `520824d`. Retired 2026-12-17. The click guide run is the evidence. | |
| HT-03 | pilot, date not recorded | Desktop, `0.1.0`, HEAD `03d127e` plus uncommitted changes (pilot record) | Pass, then changed | The tray log survived a restart. The steps changed. | |
| HT-03 | 2026-12-17 | Desktop, build from current `main`. The build ID, the Obsidian version and the minutes were not recorded. | Pass | Reported by the user. | The typed roll, the tray log, the setting and a click survive a desktop restart. TRY-02 accepted on desktop. |
| HT-04 | pilot, date not recorded | Tablet, `0.1.0`, HEAD `03d127e` plus uncommitted changes (pilot record; what the user installed is not confirmed) | Pass | The user confirmed that HT-04 ran on the tablet in the pilot and passed. Retired 2026-12-17. HT-22 step 7 taps once on the new build. | |
| HT-05 | | | Not run | Retired. | |
| HT-06 | | | Not run | Retired 2026-12-17. The recogniser did not change since the spike. | |
| HT-07 | | | Not run | Retired 2026-12-17. Priority C, the recogniser did not change. | |
| HT-08 | | | Not run | Retired 2026-12-17. The table-cell path did not change. | |
| HT-09 | | | Not run | Retired 2026-12-17. The fill and focus code did not change. | |
| HT-10 | | | Not run | Retired. Replaced by HT-24, which is also retired. | |
| HT-11 | | | Not run | Retired 2026-12-17. The mark logic did not change. | |
| HT-12 | | | Not run | Retired 2026-12-17. The Live Preview click did not change. | |
| HT-13 | | | Not run | Retired 2026-12-17. The double-roll guard did not change. | |
| HT-14 | | | Not run | Retired 2026-12-17. Priority C, the command logic did not change. | |
| HT-15 | | | Not run | Retired 2026-12-17. HT-03 checks the setting save. | |
| HT-16 | | | Not run | Retired 2026-12-17. Priority C. | |
| HT-17 | | | Not run | Retired. Folded into HT-06, HT-19 and HT-25, which are also retired. | |
| HT-18 | | | Not run | Retired. Folded into HT-22. | |
| HT-19 | | | Not run | Retired 2026-12-17. The click code did not change. | |
| HT-20 | | | Not run | Retired 2026-12-17. Priority C, no pass or fail. | |
| HT-21 | | | Not run | Retired 2026-12-17. The Live Preview touch code did not change. | |
| HT-22 | | | Not run | Reduced 2026-12-17: the dice line, the struck die and the typed roll steps were cut. | |
| HT-22 | 2026-12-17 | Tablet, build from current `main`. The build ID, the Obsidian version and the minutes were not recorded. | Pass | Reported by the user. | A tap rolls once. The tray log and the setting survive a tablet restart. TRY-02 accepted on the tablet. |
| HT-23 | | | Not run | Retired 2026-12-17. Priority C. | |
| HT-30 | 2026-12-17 | Desktop, build from commit `e239cc6` or later. The build ID, the Obsidian version and the minutes were not recorded. | Pass | Reported by the user. The steps are not in this guide any more. HT-34 replaces them for the new tray input (commit `acc0e9d`). The steps are in the git history (see "Retired tests" in [Manual test coverage](../reference/test-coverage.md)). | The native example list opens on focus, leaves a typed roll alone and stays closed on a note click (TRY-01, TRY-04, RES-01). The example list is accepted as built. |
| HT-31 | 2026-12-17 | Tablet, build from commit `e239cc6` or later. The build ID, the Obsidian version and the minutes were not recorded. | Pass | Reported by the user. The steps are not in this guide any more. HT-35 replaces them for the new tray input. | A tap chooses an example. **Roll**, **Clear** and a tap on a log entry work by touch (TRY-01, TRY-03, ENV-02). |
| HT-32 | | | Not run | Retired 2026-12-17 before any run. The tap on a log entry is step 12 of HT-31. A swipe makes no click event, so a swipe test adds no information. | |
| HT-33 | | | Not run | Retired 2026-12-17. The user will not run it and accepted `1.16.0` as `minAppVersion` (decision O6). | |
| HT-34 | 2026-12-17 | Desktop. Steps 1 to 42 on a build from commit `26831a4` or later, and step 43 on a build from commit `0097b42` or later. The Obsidian version and the minutes were not recorded. | Pass | Reported by the user, including step 43 (the hint filter). | The tray input looks like the Search pane input. The example list and the typed roll still work. The input row stays in view while the log scrolls. The new calculation line `N/2` shows before the result, and the result is N divided by 2, rounded down. No text runs under **Roll**, the tray has no double indent, and the entries use the interface font (TRY-01, TRY-03, RES-04). |
| HT-35 | 2026-12-17 | Tablet, build from commit `a70bc9e` or later. The build ID, the Obsidian version and the minutes were not recorded. | Pass | Reported by the user. | One tap on the circle with an X clears the input on a tablet. The input row stays in view while the log scrolls by touch. The entries have no double indent and use the interface font (TRY-01, TRY-03, ENV-02). |
| HT-24 | | | Not run | Retired 2026-12-17. Priority C. Tab with properties stays a known limit. | |
| HT-25 | | | Not run | Retired 2026-12-17. Priority C. | |
