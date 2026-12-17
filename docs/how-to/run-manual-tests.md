# Run the manual tests

Use this guide to test the TTRPG Dice plugin by hand on a desktop and on a tablet. You need no other document. For terms, see the [Glossary](../glossary.md). For the reasons behind the tests, see [Manual test coverage](../reference/test-coverage.md).

The guide has 3 tests to run: HT-30 and HT-33 on desktop, and HT-31 on tablet. HT means hand test. HT-03 and HT-22 passed on 2026-12-17. Do not run them again unless the tray log code changes or their steps change. The other IDs from HT-01 to HT-25, and HT-32, are retired. An ID is never reused.

The plan takes about 40 minutes in 3 sittings. It takes about 35 minutes if you skip the install on desktop. It takes about 23 minutes without HT-33. The minutes are estimates. Measure each test and write the minutes in the Note column of the results ledger.

The build under test has source equal to commit `e239cc6` or a later commit. Obsidian Sync copies the plugin file `data.json` between your devices. Do not test the tablet and the desktop at the same time.

The tray has no control that clears the tray log. This is a known limit. Do not report it.

## Rank and blocking

Each test has a rank. Rank 1 gives the most information for each minute of your time. A test that blocks development stops the next development step until it passes. No test blocks development. The next step, M4, does not use the tray code. A test that blocks release must pass before the release candidate (M5). The reasons are in [Manual test coverage](../reference/test-coverage.md).

| Test | Rank | Priority | Minutes (estimate) | Blocks development | Blocks release |
|---|---|---|---|---|---|
| HT-30 | 1 | A | 5 | No | Yes |
| HT-31 | 2 | A | 6 | No | Yes |
| HT-33 | 3 | B | 17 | No | Yes |

## Sittings

Do the tests of a sitting in the order shown. Run each test whatever the other tests report.

| Sitting | Order | Test | Minutes (estimate) |
|---|---|---|---|
| 1, desktop | 0 | Prepare the vault | 7, or 2 if you skip the install |
| 1, desktop | 1 | HT-30 | 5 |
| 2, tablet | 0 | Prepare the vault, tablet steps | 5 |
| 2, tablet | 1 | HT-31 | 6 |
| 3, desktop | 1 | HT-33 | 17 |

Do sitting 3 last. HT-33 replaces the Obsidian version on your desktop.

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
8. Go to HT-30.

Equal hashes show only that the installed file equals the file in the repository root. They do not show which commit built it. The root `main.js` comes from your last `npm run build`.

### Install steps

1. In the repository root, run `npm run build`. The build writes `main.js` in the repository root.
2. In the repository root, run `git rev-parse --short HEAD`.
3. Write down the result. This is the build ID.
4. Write the build ID in the Environment column of the results ledger.
5. In the repository root, run `git branch --contains e239cc6`.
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

Do these steps before HT-31. Obsidian Sync copies the plugin files and the test note to the tablet. The scratch vault must be a vault that Obsidian Sync already syncs to the tablet. First do the install steps or the skip steps on the desktop.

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

## HT-30 Use the example list in the tray (desktop)

- Goal: does the example list open on focus of the tray input without breaking a typed roll, and stay closed on a note click?
- Environment: desktop with a mouse and a keyboard, build under test, scratch vault.
- Mode or state: the plugin is on. The note is in Reading view. The tray input is empty.
- Precondition: the install or the skip steps are done on this desktop with a build from commit `e239cc6` or later.
- Traces to: TRY-01, TRY-04, RES-01.

The tray buttons show icons, not text. Their names **Roll** and **Clear** show when you point at them. This is UNVERIFIED.

Steps:

1. Open `spike-test-note.md`.
2. If the note is not in Reading view, switch to Reading view. Use the procedure Switch to Reading view.
3. Open the tray.
   - Expected: the example list shows under the input. It has 7 rows. The first row is `d20`. The last row is `1d20>=15`.
4. Type `kh` in the tray input.
   - Expected: the list has one row, `2d20kh`.
5. Click the row `2d20kh`.
   - Expected: the input shows `2d20kh`. The list closes.
6. Look at the right side of the input.
   - Expected: a **Clear** button (x icon) and a **Roll** button (dice icon) show.
7. Click the **Clear** button.
   - Expected: the input is empty. The **Clear** button is gone.
8. Type `2d6+3` in the tray input.
9. Press Enter.
   - Expected: one notice shows a number from 5 to 15. The input is empty.
10. Write down if the example list shows. This is a record, not a failure.
11. Click `DC 8` in Section 6, in the sentence that starts "The target must succeed".
    - Expected: the input shows `1d20>=8+`. The example list does not show.
12. Look at the input.
    - Expected: no caret blinks in it.

Cleanup:

1. If the tray input holds text, click the **Clear** button.
2. Click a word in the note that is not a formula.

On failure:

1. Take a screenshot.
2. Write down the failed step.
3. If the list does not show in step 3, tell the maintainer before more work on the example list. Do not build a custom list.
4. If Enter in step 9 does not roll, write down what the input shows.
5. Write down the Obsidian version and the build ID.
6. Write down what you did to recover.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-31 Use the tray input by touch (tablet)

- Goal: on a tablet, can you use the tray by touch alone: a tap on an example, on **Roll**, on **Clear** and on a log entry?
- Environment: tablet with no hardware keyboard, build under test, scratch vault.
- Mode or state: the plugin is on. The note is in Reading view. The drawer is closed. The tray input is empty.
- Precondition: the tablet steps of Prepare the vault are done with a build from commit `e239cc6` or later. Obsidian on the desktop is closed. If a hardware keyboard is connected, disconnect it.
- Traces to: TRY-01, TRY-03, ENV-02.

The tray buttons show icons, not text. Use the icons to find them: a dice icon for **Roll** and an x icon for **Clear**.

Steps:

1. Open `spike-test-note.md`.
2. If the note is not in Reading view, switch to Reading view. Use the procedure Switch to Reading view.
3. Open the tray.
   - Expected: the example list shows under the input. The first row is `d20`.
4. Tap the row `2d6+3`.
   - Expected: the input shows `2d6+3`. The list closes.
5. Tap the **Roll** button (dice icon).
   - Expected: one notice shows a number from 5 to 15.
6. Wait until the notice is gone.
7. Look at the input.
   - Expected: the input is empty. No **Clear** button shows.
8. Tap the input.
   - Expected: the example list shows 7 rows.
9. Tap the row `d20`.
   - Expected: the input shows `d20`.
10. If the example list or the on-screen keyboard covers the tray log, tap an empty area of the drawer. UNVERIFIED: if the keyboard stays, use the hide key of the keyboard.
11. Tap the formula `2d6+3` in the top entry of the tray log.
    - Expected: the input shows `2d6+3`. No notice shows.
12. Tap the **Clear** button (x icon).
    - Expected: the input is empty. No **Clear** button shows.
13. If a tap needed more than one try, write down the step and the taps.

Cleanup:

1. If the on-screen keyboard shows, use the hide key of the keyboard.
2. If the tray input holds text, tap the **Clear** button (x icon).
3. Close the drawer.

On failure:

1. Take a screenshot.
2. Write down the failed step.
3. If the on-screen keyboard or the example list hides the tray log in step 10 or 11, write down what covers the log and how many log rows you can see.
4. If the list in step 3 shows fewer than 7 rows, write down how many rows you can see.
5. Write down the Obsidian version and the build ID.
6. Write down what you did to recover.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-33 Load the plugin in Obsidian 1.13.0 (desktop)

- Goal: does the plugin load and work in Obsidian 1.13.0, the version in the field `minAppVersion` of `manifest.json`?
- Environment: desktop, Obsidian 1.13.0, build under test, a scratch vault named `scratch-113` with no Obsidian Sync.
- Mode or state: Obsidian 1.13.0 is installed. The plugin is off.
- Precondition: sittings 1 and 2 are done. You can install your usual Obsidian version again after the test.
- Traces to: ENV-02, the decision O6 of `docs/handover.md` (keep `minAppVersion` 1.13.0 and test it).

The steps that name a control of Obsidian 1.13.0, or the page of the installer, are UNVERIFIED. Write down the names that you see.

Steps 18 to 21 are UNVERIFIED. This is INFERRED and not observed: a newer file `obsidian-*.asar` in the folder `%APPDATA%\obsidian` can stay after an installer of an older version, and Obsidian can load that file. Then the version in step 26 does not show `1.13.0`. The steps move such files to a scratch folder, so that nothing is deleted.

Steps:

1. In Obsidian, create a vault named `scratch-113`.
2. Do not turn on Obsidian Sync for the vault `scratch-113`.
3. Copy `docs/spike-test-note.md` into the vault.
4. Open **Settings → Community plugins**.
5. If the button **Turn on community plugins** shows, select it.
6. Close **Settings**.
7. If the folder `.obsidian/plugins` is missing in the vault folder, create it.
8. Create the folder `ttrpg-dice` in the folder `plugins`.
9. Copy `main.js`, `manifest.json` and `styles.css` from the repository root into that folder. Use the build under test.
10. Close Obsidian.
11. Open `https://github.com/obsidianmd/obsidian-releases/releases` in a browser.
12. Find the release `v1.13.0` in the list.
13. If the release is not in the list, write that down.
14. If the release is not in the list, stop. The result is blocked.
15. Download the installer for your system from the release.
16. Run the installer. It replaces your installed Obsidian.
17. If the installer starts Obsidian, close Obsidian.
18. Open the folder `%APPDATA%\obsidian` in File Explorer.
19. Create a folder `obsidian-asar-backup` on your desktop.
20. Move each file `obsidian-*.asar` with a version number above `1.13.0` into that folder. Do not delete a file.
21. Write down the names of the files that you moved. If there are none, write "none".
22. Start Obsidian.
23. If another vault opens, open `scratch-113` in the vault switcher.
24. Open **Settings**.
25. If **Settings** shows **Automatic updates**, turn it off.
26. Find the line that shows the Obsidian version.
    - Expected: the line shows `1.13.0`.
    - If it shows another version, stop. The result is blocked. Write down the version.
27. Open **Community plugins**.
28. Turn on **TTRPG Dice**.
    - Expected: no error notice shows. The toggle is on.
29. Open the tab **TTRPG Dice** in **Settings**.
    - Expected: the tab shows **Notification duration**.
30. Close **Settings**.
31. Open `spike-test-note.md` in Reading view.
32. Click `+9` in Section 1 one time.
    - Expected: one notice shows a number from 10 to 29.
33. Open the tray.
    - Expected: the example list shows under the input. A **Roll** button (dice icon) shows at the right of the input.

Cleanup:

1. Close Obsidian.
2. Move the files from the folder `obsidian-asar-backup` back into the folder `%APPDATA%\obsidian`.
3. Install your usual Obsidian version again.
4. If you turned off **Automatic updates**, turn it on again.

On failure:

1. Take a screenshot.
2. Write down the failed step and the text of any error notice.
3. Write down the Obsidian version and the build ID.
4. Tell the maintainer. Decision O6: raise `minAppVersion` to the lowest version that works. The maintainer then repeats this test with the next higher version.
5. Write down what you did to recover.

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

## Trace table

| Requirement | Tests | Question that the tests answer |
|---|---|---|
| PE-02 | HT-03 | Does a click roll after a restart? |
| RES-01 | HT-22, HT-30 | Does one tap roll once and show a notice? Does a note click leave the example list closed? |
| RES-03 | HT-03, HT-22 | Does the notice show the total? |
| RES-07 | HT-03, HT-22 | Does the setting **Notification duration** survive a restart? |
| INT-01 | HT-22 | Does one tap roll once? |
| TRY-01 | HT-03, HT-30, HT-31 | Does the tray roll a typed formula? Does the example list open on focus? Do an example, **Roll** and **Clear** work by touch? |
| TRY-02 | HT-03, HT-22 | Does the tray log, with its calculation lines, survive a restart? |
| TRY-03 | HT-31 | Does a tap on a log entry put its formula in the input? |
| TRY-04 | HT-30 | Does a note click put a partial formula in the input without focus? |
| ENV-02 | HT-22, HT-31, HT-33 | Does the build load and work by touch on a tablet? Does it load in the lowest Obsidian version? |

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
| HT-30 | | | Not run | New 2026-12-17. Rank 1, priority A. Blocks release, not development. | The native example list opens on focus, leaves a typed roll alone and stays closed on a note click (TRY-01, TRY-04, RES-01). |
| HT-31 | | | Not run | New 2026-12-17. Rank 2, priority A. Blocks release, not development. | A tap chooses an example. **Roll**, **Clear** and a tap on a log entry work by touch (TRY-01, TRY-03, ENV-02). |
| HT-32 | | | Not run | Retired 2026-12-17 before any run. The tap on a log entry is step 11 of HT-31. A swipe makes no click event, so a swipe test adds no information. | |
| HT-33 | | | Not run | New 2026-12-17. Rank 3, priority B. Blocks release, not development. | The plugin loads and works in Obsidian 1.13.0. The value of `minAppVersion` stands, or the maintainer raises it (decision O6). |
| HT-24 | | | Not run | Retired 2026-12-17. Priority C. Tab with properties stays a known limit. | |
| HT-25 | | | Not run | Retired 2026-12-17. Priority C. | |
