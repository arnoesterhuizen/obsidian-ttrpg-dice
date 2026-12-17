# Manual test protocol

This protocol is a how-to guide. It tells you how to test the TTRPG Dice plugin by hand on a desktop and on a tablet. You need no other document. The terms are in the [glossary](glossary.md).

The protocol has 3 active tests: HT-02, HT-03 and HT-22. HT means hand test. The IDs run from HT-01 to HT-25. Twenty-two IDs are retired. An ID is stable and is never reused. The plan is about 26 minutes in 2 sittings. The times in the sitting tables are estimates. Measure each test and write the minutes in the Note column of the results ledger.

The protocol runs only what changed since the spike. The spike is the build with the tag `spike-final`. Every test of the spike passed on desktop and on tablet (2026-12-14 to 2026-12-17). A hand test stays only if the code that it checks changed since the spike and the unit tests cannot reach it in the real app, or if a failure loses data. The table [What changed since the spike](#what-changed-since-the-spike) shows the reasons.

The build under test is commit `427f964` or a later commit. Rebuild and install the plugin files again before the run. The build holds the saved tray log and the fix `520824d` for a dead click after you turn the plugin on in **Settings**. Obsidian Sync copies the plugin file `data.json` between your devices. Do not test the tablet at the same time as the desktop. The [revision record](spike-testing-revisions.md) is for the maintainer. Skip it when you run the tests.

## What the plugin does

The plugin turns a dice formula in a note into a clickable text. A click rolls the dice. The result shows in a notice and in the tray log. The plugin never changes the note text. The tray log survives a restart of Obsidian.

## What the plugin does not do yet

Do not look for these features. Their absence is not a failure.

- A **Roll** button in the tray.
- A list of example formulas.
- A click on a tray entry to roll it again.
- A **Clear** button in the tray input.
- A control that clears the tray log.

The tray input keeps its text after a typed roll. A tray entry shows its formula twice: in the entry header and in the first calculation line. These are known faults. Do not report them.

## What changed since the spike

This table is a reference. It is the reason for the tests below.

| Area | Changed since the spike? | Hand test |
|---|---|---|
| Reading view click | The listeners moved to the main window (fix `520824d`). Recognition did not change. | HT-02 |
| Live Preview marks, clicks and command | No. Telemetry only was removed. | None |
| Tables and stat blocks | No. | None |
| Keyboard | The key logic did not change. The keydown listener uses the same code as the click listener. | None |
| Tray fill and focus | No. | None |
| Tray log | New. The log is saved in `data.json` and restored at start. | HT-03, HT-22 |
| Notices | The tablet now shows Obsidian's own pile. This is the spike test T70. Desktop did not change. | None |
| Touch on a tablet | The tap logic did not change. | One tap in HT-22 |
| Settings | Two settings were removed. The setting **Notification duration** now saves with the tray log. | HT-03, HT-22 |
| Restart | New. `data.json` holds the tray log. | HT-03, HT-22 |

## Sittings

Do the tests of a sitting in the order shown. All 3 tests have priority A. Do all of them. HT-03 and HT-22 close the app, so they come last in each sitting.

| Test | Priority | Blocking | Why |
|---|---|---|---|
| HT-02 | A | No | A dead click is a defect to fix. It changes no design. It is the gate for HT-03. |
| HT-03 | A | Yes | The next tray work reads the saved tray log. If the save or the restore fails, the data model of that work changes. |
| HT-22 | A | No | The tablet uses the same save code as HT-03. A failure only on the tablet is a defect in timing or in the way you close the app. If Obsidian Sync overwrites the tray log, tell the maintainer before the tray work starts. |

Blocking means that a failure would change the design or the data model of the next development step. That step is the tray input and the tray log features (the example list, the click on a tray entry, the **Clear** button, and the input that clears only after a typed roll).

### Sitting 1: desktop, about 15 minutes

| Order | Test | Subject | Priority | Minutes |
|---|---|---|---|---|
| 0 | Prepare the vault | Install the plugin | A | 7 |
| 1 | HT-02 | Click a formula in Reading view | A | 3 |
| 2 | HT-03 | Keep the tray log and the setting after a restart | A | 5 |

### Sitting 2: tablet, about 11 minutes

The tablet has a hardware keyboard. The user confirmed this.

Obsidian Sync copies `data.json` from the desktop. After a sync, the tray log of the tablet can show entries that you rolled on the desktop. Wait until Obsidian Sync shows that it is up to date before you start HT-22. HT-22 uses a sentinel entry, so old entries do not change the result.

| Order | Test | Subject | Priority | Minutes |
|---|---|---|---|---|
| 0 | Prepare the vault | Install the plugin (tablet part) | A | 5 |
| 1 | HT-22 | Tap, type, restart and keep the tray log and the setting | A | 6 |

If HT-02 fails, stop. Do not start HT-03 or the tablet sitting.

## How to read a test

Each test has these lines:

- **Goal**: the question that the test answers and what a failure changes.
- **Environment**: the device and the tools.
- **Mode or state**: the start state.
- **Precondition**: what must be true before step 1.
- **Steps**: one action in each step. A bold word is the exact text of a control.
- **Expected**: the result that you must see. Each Expected line follows its step.
- **Cleanup**: how to leave no state behind.
- **On failure**: what to write down and what to capture. Always write down what you did to recover.
- **Result**: mark pass, fail or blocked. Write the device, the date and a note.
- **Traces to**: requirement IDs, question IDs and spike IDs. A requirement ID such as RES-01 names a requirement of the plugin. A question ID such as U-13 names one question that the test answers. A spike ID such as S8 names one technical investigation in the requirements. The [trace table](#trace-table) gives the question for each requirement ID.

Words that the tests use:

- A roll is a click or a tap on a formula.
- A Section is a part of `spike-test-note.md` under a heading such as `Section 1`.
- The notice shows the total. For a check, the notice shows `N - failed` or `N - succeeded`. The check succeeds when N is at least the target.
- A notice stays for 5 seconds. This is the default of the setting **Notification duration**.
- The sentinel entry is the top entry of the tray log, before your first roll in a test. Write down its header formula and its result. New entries show above it. Count new entries from it. If the tray log is empty, the sentinel entry is none. Then every entry is new.
- Write down every number that a step tells you to write down.

## Prepare the vault

Do this once for each device. Do it again if the plugin files change.

1. In the repository, run `npm run build`. The build writes `main.js` at the repository root.
2. In the repository, run `git rev-parse --short HEAD`.
3. Write down the result. This is the build ID. Write it in the Build column of the results ledger.
   - Expected: the build ID is `427f964` or a later commit.
4. In the repository, run `git status --short -- src styles.css manifest.json`.
   - Expected: the command prints nothing. If it prints file names, the build has changes that the build ID does not show. Write the file names in the Note column of the results ledger.
5. Create a scratch vault. Do not use your real vault.
6. Copy `docs/spike-test-note.md` into the vault.
7. Open **Settings → Community plugins**.
8. Select **Turn on community plugins** if the button shows.
9. Close **Settings**.
10. In the vault folder, create the folder `.obsidian/plugins` if it is missing.
11. In the folder `plugins`, delete the folder `ttrpg-dice` if it exists. The plugin then starts with no `data.json`.
12. Create the folder `ttrpg-dice`.
13. Copy `main.js`, `manifest.json` and `styles.css` from the repository root into that folder.
14. Restart Obsidian.
15. Open **Settings → Community plugins**.
16. Turn on **TTRPG Dice**.
17. In **Settings → Community plugins**, read the version in the row of **TTRPG Dice**.
    - Expected: the version is `0.1.0`. If it is not, the old files are still in use. Stop and repeat from step 11.

The version `0.1.0` is the same for every build. It does not prove which build runs. This is a known residual risk (U-30). The deleted folder in step 11 lowers it.

If a click on a formula does nothing right after you turn the plugin on in step 16, the fix `520824d` did not work in the real app, or the plugin files are old. HT-02 is the test for this. Write down the build ID and report it.

Tablet only. Obsidian Sync copies the plugin files and the test note. The scratch vault must be a vault that Obsidian Sync already syncs to the tablet.

- Do steps 1 to 17 on the desktop. Do not do them on the tablet.
- In **Settings → Sync**, turn on **Installed community plugins** and **Active community plugin list**. These names are UNVERIFIED. Write down the names that you see.
- Wait until Sync shows that it is up to date on both devices.
- On the tablet, open **Settings → Community plugins** and turn on **TTRPG Dice**.
- Do steps 18 to 21 on the tablet. Skip them if the Quick Action is already set.
- If a plugin file or the test note is missing on the tablet, write that down.

18. Open **Settings**.
19. Find **Configure mobile Quick Action** in **Settings → Mobile**, or with the settings search.
20. Select **Command palette** as the action.
21. Check the action. Expected: a swipe down from the top of a note shows the command palette. Use this swipe wherever a test says "open the command palette".

### Open the tray

Use this procedure wherever a test says "Open the tray".

1. Open the command palette.
2. Type `Open dice tray`.
3. Press Enter on desktop. Select the command on a tablet.

Expected: the right sidebar (desktop) or the drawer (tablet) shows the tab **Dice tray**, and a caret blinks in the tray input. The tab shows an icon. Its name shows when you point at the icon, or in the pane header. This is UNVERIFIED.

### Close the drawer

Use this procedure wherever a test says "close the drawer" on a tablet. The drawer is the panel that holds the tray.

1. Swipe the drawer toward the edge of the screen that it came from.
2. If the drawer stays open, tap the note area outside the drawer.

Expected: the drawer is closed and the note fills the screen. This method is UNVERIFIED. If it does not work, write down what closed the drawer.

### Switch to Reading view

Obsidian has three modes: Reading view, Live Preview and Source mode. A test needs Reading view.

1. Open the command palette.
2. Type `reading view`.
3. Select the command **Toggle reading view**.
4. Click on text that is not a formula. In Reading view no caret shows.

If the command palette does not list the command, write that down. On desktop, the command palette opens with Ctrl+P.

---

## HT-02 Click a formula in Reading view

- Goal: find out if one click on a formula in Reading view rolls exactly one time and shows the result in the notice and the tray log, right after you turn the plugin on in **Settings**. Prepare the vault deletes the plugin folder, so the plugin starts with no `data.json`. A failure means the main feature does not work, or it rolls two times. This test is the gate for HT-03.
- Environment: desktop, build under test, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The tray is open.
- Precondition: Prepare the vault is done on this desktop. Do this test right after Prepare the vault. Use the procedure Open the tray before step 1.
- Traces to: PE-02, RES-01, RES-03, INT-01, TRY-01, U-01, U-02, U-13, U-17.

Steps:

1. Open `spike-test-note.md`.
2. Switch to Reading view if the note is in an editing mode. Use the procedure Switch to Reading view.
3. Find the text `+9 to hit` in Section 1.
4. Look at `+9` and at `to hit`.
   - Expected: only `+9` has link style.
5. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry. Write none if the tray log is empty.
6. Click `+9` one time.
   - Expected: a notice shows one number from 10 to 29.
7. Write down the number in the notice.
8. Look at the tray log.
   - Expected: exactly one new entry shows above the sentinel entry, and its header formula is `1d20+9`.
9. Compare the result in the new entry with the number from step 7.
   - Expected: the two numbers are equal.

Cleanup: none. The entries stay in the tray log.

On failure: take a screenshot of the note and the tray. Write down the number in the notice, the number of new tray entries, if `+9` had link style, and what you did to recover. If the click did nothing, restart Obsidian and click `+9` again. Write down the result. This UNVERIFIED recovery lets you run the other tests. Report the failure with the build ID.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-03 Keep the tray log and the setting after a restart

- Goal: find out if a typed formula rolls, if the tray log shows the same entries in the same order after you close and start Obsidian, if the setting **Notification duration** keeps its value, and if a click rolls in the note that Obsidian restores. The plugin saves the tray log and the setting in one file. A failure means the tray log or the setting is lost or changed, or a restored note does not roll. This test is blocking.
- Environment: desktop, build under test, scratch vault.
- Mode or state: the plugin is on. The setting **Notification duration** is 5.
- Precondition: HT-02 passed. Obsidian on the tablet is closed. Obsidian Sync copies `data.json`, so an open tablet can change the tray log of the desktop.
- Traces to: PE-02, TRY-01, TRY-02, RES-03, RES-07, U-13, U-31, U-16, U-17.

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
11. Open `spike-test-note.md` in Reading view. Leave it open.
12. Look at the top entry of the tray log.
    - Expected: the entry header has the formula `1d1+3` and the result `4`.
13. Write down the header formula and the result of the top 3 entries of the tray log. Write all entries if the log has fewer than 3.
14. Wait 5 seconds.
15. Close every Obsidian window with the **X** button of the window.
16. Check the screen.
    - Expected: no Obsidian window shows.
17. Wait 5 seconds.
18. Start Obsidian and open the scratch vault.
19. Look at the tab of the note.
    - Expected: `spike-test-note.md` is open in Reading view. If it is not, write that down and open the note in Reading view. This is a record, not a pass or fail.
20. Open the tray.
    - Expected: the entries have the same header formulas, the same results and the same order as the list from step 13.
21. Open **Settings → TTRPG Dice**.
    - Expected: the setting **Notification duration** shows 7.
22. Close **Settings**.
23. Click `+9` in Section 1 one time.
    - Expected: exactly one notice shows, with one number from 10 to 29. The plugin rolls after a cold start.

Cleanup: set **Notification duration** to `5` and click a blank area of the settings tab. Click the tray input, press Ctrl+A and press Backspace if the input holds text.

On failure: take a screenshot of the tray log. Write down the list from step 13 and the list that you see after step 20. Write down the value of the setting. Write down if Obsidian Sync was on and if the tablet was open.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-22 Tap, type, restart and keep the tray log and the setting (tablet)

- Goal: find out if a tap on a formula rolls one time on the tablet, if a typed formula rolls, if the tray log and the setting **Notification duration** survive a close and start of the app on the tablet, and if a tap rolls in the note that Obsidian restores. A failure means a tablet user loses the tray log or the setting, or the tap does nothing on the new build. The touch gestures and the drawing of the tray entry did not change since the spike, so this test does not check them.
- Environment: tablet with a hardware keyboard, build under test, scratch vault.
- Mode or state: the plugin is on. The setting **Notification duration** is 5. The drawer is closed.
- Precondition: HT-02 passed. Obsidian on the desktop is closed. Obsidian Sync copies `data.json`, so an open desktop can change the tray log of the tablet. Obsidian Sync can also copy the desktop entries to the tablet. This is expected. The plugin version is `0.1.0`.
- Traces to: TRY-01, TRY-02, RES-01, RES-03, RES-07, INT-01, ENV-02, U-13, U-31, U-19, U-22, U-16, U-17.

Steps:

1. Open `spike-test-note.md`.
2. Switch to Reading view if the note is in an editing mode. Use the procedure Switch to Reading view.
3. Open the tray.
4. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry. Write none if the tray log is empty.
5. Close the drawer.
6. In Section 1, tap `+9` one time with one finger.
   - Expected: exactly one notice shows, with one number from 10 to 29. The drawer stays closed.
7. Write down the number in the notice.
8. Open the tray.
   - Expected: exactly one new entry shows above the sentinel entry. Its header formula is `1d20+9`. Its result equals the number from step 7.
9. Tap the tray input.
10. Press Ctrl+A on the hardware keyboard.
11. Press Backspace.
    - Expected: the input is empty.
12. Type `1d1+3` in the tray input.
13. Press Enter.
    - Expected: a notice shows the text `4`.
14. Open **Settings → TTRPG Dice**.
    - Expected: the settings tab shows the setting **Notification duration**.
15. Set **Notification duration** to `7`.
16. Leave the field.
    - Expected: the field shows 7.
17. Close **Settings**.
18. Open the tray.
    - Expected: the top entry has the header formula `1d1+3` and the result `4`.
19. Write down the header formula and the result of the top 3 entries of the tray log. Write all entries if the log has fewer than 3.
20. Close the drawer.
21. Wait 5 seconds.
22. Close the app from the app switcher.
23. Wait 5 seconds.
24. Start Obsidian and open the scratch vault.
25. Look at the tab of the note.
    - Expected: `spike-test-note.md` is open in Reading view. If it is not, write that down and open the note in Reading view. This is a record, not a pass or fail.
26. Open the tray.
    - Expected: the entries have the same header formulas, the same results and the same order as the list from step 19.
27. Open **Settings → TTRPG Dice**.
    - Expected: the setting **Notification duration** shows 7.
28. Close **Settings**.
29. Close the drawer.
30. Tap `+9` in Section 1 one time.
    - Expected: exactly one notice shows, with one number from 10 to 29. The plugin rolls after a cold start.

Cleanup: set **Notification duration** to `5`. Open the tray. Tap the tray input, press Ctrl+A on the hardware keyboard, press Backspace, then close the drawer.

On failure: take a screenshot of the tray log. Write down the failed step, both lists of steps 19 and 26, the value of the setting, and how you closed the app. Write down if Obsidian Sync was on, and if entries that you rolled on the tablet are missing. Report that before the tray work starts.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## Trace table

The question IDs (U-nn) of each test are on its Traces to line.

| Requirement | Tests | Question that the tests answer |
|---|---|---|
| PE-02 | HT-02, HT-03 | Does a click roll after you turn the plugin on in **Settings**, and after a restart? |
| RES-01 | HT-02, HT-22 | Does one click or tap roll once, show a notice, and fill the tray without moving the screen? |
| RES-03 | HT-02, HT-03, HT-22 | Does the notice show the total or the outcome? |
| RES-07 | HT-03, HT-22 | Does the setting **Notification duration** survive a restart? |
| INT-01 | HT-02, HT-22 | Does one click or tap roll once? |
| TRY-01 | HT-02, HT-03, HT-22 | Does the tray open and roll a typed formula? |
| TRY-02 | HT-03, HT-22 | Does the tray log survive a restart? |
| ENV-02 | HT-22 | Does the new build load and roll by touch on a tablet? |

## What each result settles

Use this table when you fill the results ledger. Copy the decision into the last column of the ledger row.

| Test | A pass settles | A fail leads to |
|---|---|---|
| HT-02 | The main click works, and the fix `520824d` holds in the real app. HT-03 can run. | Stop the sittings. Report the build ID. |
| HT-03 | The typed roll, the tray log and the setting survive a desktop restart. The tray work can build on the saved tray log. | A bug report. TRY-02 is not met. Do not start the tray work until it is fixed. |
| HT-22 | The new build loads on the tablet. A tap rolls. The tray log and the setting survive a tablet restart. | A bug report. TRY-02 is not met on the tablet. |

## Retired tests

A retired test keeps its ID. The ID is never reused. Its steps are not in this protocol. Each row says why, and where the check went. The date of the cut is 2026-12-17.

A row that starts with "Cut" is a test that was cut on 2026-12-17. The cut keeps only the tests that check code that changed since the spike, or a risk of data loss. The evidence is the diff `git diff spike-final..HEAD` of `src/`, `styles.css` and `manifest.json`.

| Test | Reason | Where the check went |
|---|---|---|
| HT-01 | Open the tray and roll a typed formula. Duplicate. The typed roll and the entry are in HT-03 steps 5, 6 and 12. The unit tests in `test/ui/tray-view.test.ts` cover the typed roll. The pilot passed this test. The pilot build ID was not recorded. | Open the tray, HT-03 |
| HT-04 | Cut. Tap a formula with the tray closed. The user confirmed that HT-04 ran on the tablet in the pilot and passed. The pilot build ID was not recorded. The tap code and the fill code did not change since the spike (spike tests T59, T60 and T73). HT-22 step 6 taps once on the new build. | HT-22 |
| HT-05 | Click a formula after you turn the plugin on again. Prepare the vault step 16 and HT-02 run the trigger on every new install. The unit tests in `test/plugin-first-run.test.ts` cover the turn-off. | Prepare the vault, HT-02 |
| HT-06 | Cut. Roll different text shapes in Reading view. `src/reading/dom-map.ts`, `src/reading/wrap.ts` and `src/recognise/` did not change. The spike walked every section (T02 to T22). HT-02 checks that the click listener reaches the note. | HT-02 |
| HT-07 | Cut. Text that must not roll in Reading view. Priority C. The recogniser did not change. A failure only offers an extra roll. | None |
| HT-08 | Cut. Roll in tables and stat blocks in Reading view. The table-cell path did not change (spike tests T30 to T38 and T78). | None |
| HT-09 | Cut. Fill the tray with an unfinished formula. `src/roll/pending.ts` and `src/ui/open-tray.ts` did not change. A click never focuses the tray. The spike passed T40, T41 and T73. | None |
| HT-10 | Roll with the keyboard. Step 4 cannot pass in `spike-test-note.md`. The note has properties, and Tab does not reach a formula in Reading view of a note with properties. This is Obsidian behaviour. The user accepted this limit on 2026-12-17. | None |
| HT-11 | Cut. Marks in Live Preview and Source mode. The mark logic did not change. Only the tally and the log were removed from `src/live-preview/extension.ts`. The spike passed T23, T29, T77 and T78. | None |
| HT-12 | Cut. Click, select and edit in Live Preview. `src/live-preview/click.ts` lost only the enabled check and the log call. The spike passed T24 and T25. | None |
| HT-13 | Cut. Click in tables and callouts in Live Preview. The guard against a double roll did not change. The spike passed T32, T38 and T78. | None |
| HT-14 | Cut. Run the command **Roll formula at cursor**. Priority C. The command logic did not change. The unit tests in `test/live-preview/roll-at-cursor.test.ts` cover it. The spike passed T46. | None |
| HT-15 | Cut. Change the notification duration. The control and the notice call did not change. The save of the setting is checked by HT-03 steps 7 to 9 and 21. The spike passed T44. | HT-03 |
| HT-16 | Cut. Roll in a pop-out window. Priority C. The listener for a new pop-out window did not change (spike test T51). A pop-out window that is open when you turn the plugin on is a new path with no hand test. A failure is a dead click, not a data loss. | None |
| HT-17 | Scroll the long note. The note `spike-test-note.md` is a stand-in. A stall is judged by eye, so a result leads to no clear action. | None |
| HT-18 | Type a roll and open all dice. Duplicate of the typed roll in HT-22 and in the unit tests. | HT-22 |
| HT-19 | Cut. Touch gestures in Reading view. The click code did not change. The spike passed T60 on the tablet. | None |
| HT-20 | Cut. Count how many taps hit a formula. Priority C. It had no pass or fail. The stylesheet has no new padding rule. | None |
| HT-21 | Cut. Touch in Live Preview. The code did not change. The spike passed T59 and T32 on the tablet. | None |
| HT-23 | Cut. Tap a formula on a phone. Priority C. The user rarely uses a phone. The code is the same as on the tablet. | None |
| HT-24 | Cut. Roll with the keyboard in a note with no properties. Priority C. The key logic did not change. HT-02 shows that the listener setup runs for the main window. Tab in Reading view of a note with properties does not reach a formula. This is Obsidian behaviour and a known limit that the user accepted. | None |
| HT-25 | Cut. Open and scroll the largest note of your vault. Priority C. It had no pass or fail. The post-processor does less work than in the spike. | None |

Steps that were cut inside HT-22:

| Old steps | Reason |
|---|---|
| Type `15d12+75`, tap the dice line, look at all dice | `src/ui/tray-render.ts` did not change. The unit tests in `test/ui/tray-render.test.ts` cover the drawing. The spike had no hand step for it. Test it again when the tray entry changes (the click on a tray entry). |
| Type `2d20kh1`, look at the struck die | Same reason. |

## Not tested by hand

These questions have no hand test. The reason is in the last column.

| Question | Why there is no hand test |
|---|---|
| A pop-out window that is open when you turn the plugin on | New code in `src/features.ts` (`iterateAllLeaves`). No unit test reaches it. A failure is a dead click in that window. Residual risk. |
| The keydown listener on the main window | It uses the same code as the click listener. The unit tests cover the key logic, not the listener. HT-02 shows that the click listener runs. This is INFERRED for the keydown listener. |
| Tab reaches a formula in Reading view of a note that has properties | Known limit. The user accepted it on 2026-12-17. It is Obsidian behaviour. The README lists it under **Known limits**. |
| Several notices at the same time | Obsidian draws its own notices. The spike tested the same behaviour (T70). |
| A damaged tray log file starts an empty tray (U-33) | The unit tests. The how-to [verify roll history after restart](how-to/verify-roll-history-after-restart.md) holds that check. HT-03 and HT-22 check only a normal restart. |
| A roll made less than 1 second before you close the app is saved (U-32) | Not reliably testable by hand. HT-03 and HT-22 wait 5 seconds. This stays open. |
| Obsidian Sync copies `data.json` between devices | UNVERIFIED and out of scope. HT-22 asks you to report a missing entry. |
| A screen reader says the notice text (U-29) | Nothing. No screen reader is available. This stays open. |
| Two builds with the same version number look the same (U-30) | Residual risk. The step in Prepare the vault that deletes the old folder lowers it. It does not remove it. |
| The minimum Obsidian version (U-28) | The type definitions. No older build is available. |
| The tray features that follow (the example list, the click on a tray entry, the **Clear** button) | Not built. Write the hand tests when they are built. |

## Results ledger

Record each result in one row. Do not delete a row.

| Column | Content |
|---|---|
| Test | The test ID. |
| Date | The date of the run, as year-month-day. |
| Environment | The device, the Obsidian version and the build ID from Prepare the vault. |
| Outcome | Pass, fail, blocked or not run. |
| Note | Minutes that the test took, what you did to recover, and the facts that the On failure line asks for. |
| Settles | The decision that the result settles. Copy it from the table What each result settles. |

Rules:

1. When the protocol changes, carry every existing row over. Do not delete a row. Do not erase a result.
2. Do not run a test again if it passed, unless its steps changed or its build ID differs from the build ID of the passed run.
3. A row with no build ID is an older build. Run that test again if its subject changed.
4. A retired test keeps its row. Write "retired" and the date in the Note column.
5. Add a new test as a new row with a new ID.
6. After each run, update the uncertainty status of the tests that you ran.

| Test | Date | Environment | Outcome | Note | Settles |
|---|---|---|---|---|---|
| Prepare the vault | pilot, date not recorded | Desktop, build not recorded | Pass | The files may be older than the latest build. Install again if in doubt. | |
| HT-01 | pilot, date not recorded | Desktop, build not recorded | Pass | Retired. The tray input keeps its text after a typed roll. This is not a defect. | |
| HT-02 | pilot, date not recorded | Desktop, build not recorded | Fail, then pass | The first click on `+9` did nothing. After a plugin reload it passed. The cause is in commit `520824d`. Run again on the current build. | |
| HT-03 | pilot, date not recorded | Desktop, build not recorded | Pass, then changed | The tray log survived a restart. The steps changed. Run again. | |
| HT-04 | pilot, date not recorded | Tablet, build not recorded | Pass | The user confirmed that HT-04 ran on the tablet in the pilot and passed. The pilot build ID was not recorded. Retired 2026-12-17: cut to changed behaviour. HT-22 step 6 taps once on the new build. | |
| HT-05 | | | Not run | Retired. | |
| HT-06 | | | Not run | Retired 2026-12-17: cut to changed behaviour. The recogniser did not change since the spike. | |
| HT-07 | | | Not run | Retired 2026-12-17: cut. Priority C, the recogniser did not change. | |
| HT-08 | | | Not run | Retired 2026-12-17: cut. The table-cell path did not change. | |
| HT-09 | | | Not run | Retired 2026-12-17: cut. The fill and focus code did not change. | |
| HT-10 | | | Not run | Retired. Replaced by HT-24, which is now also retired. | |
| HT-11 | | | Not run | Retired 2026-12-17: cut. The mark logic did not change. | |
| HT-12 | | | Not run | Retired 2026-12-17: cut. The Live Preview click did not change. | |
| HT-13 | | | Not run | Retired 2026-12-17: cut. The double-roll guard did not change. | |
| HT-14 | | | Not run | Retired 2026-12-17: cut. Priority C, the command logic did not change. | |
| HT-15 | | | Not run | Retired 2026-12-17: cut. The setting save is checked in HT-03. | |
| HT-16 | | | Not run | Retired 2026-12-17: cut. Priority C. Pop-out window opened before turn-on is not tested. | |
| HT-17 | | | Not run | Retired. Folded into HT-06, HT-19 and HT-25, which are now also retired. | |
| HT-18 | | | Not run | Retired. Folded into HT-22. | |
| HT-19 | | | Not run | Retired 2026-12-17: cut. The click code did not change. | |
| HT-20 | | | Not run | Retired 2026-12-17: cut. Priority C, no pass or fail. | |
| HT-21 | | | Not run | Retired 2026-12-17: cut. The Live Preview touch code did not change. | |
| HT-22 | | | Not run | Reduced 2026-12-17: the dice line and the struck die steps were cut. Run on the current build. | |
| HT-23 | | | Not run | Retired 2026-12-17: cut. Priority C. | |
| HT-24 | | | Not run | Retired 2026-12-17: cut. Priority C. Tab with properties stays a known limit. | |
| HT-25 | | | Not run | Retired 2026-12-17: cut. Priority C. | |
