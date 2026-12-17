# Manual test protocol

This protocol is a how-to guide. It tells you how to test the TTRPG Dice plugin by hand on a desktop and on a tablet. It also has a small phone check. You need no other document. The terms are in the [glossary](glossary.md).

The protocol has 20 active tests. HT means hand test. The IDs run from HT-01 to HT-25. Five IDs are retired (HT-01, HT-05, HT-10, HT-17 and HT-18). An ID is stable and is never reused. The plan is about 80 minutes in 3 sittings. The times in the sitting tables are estimates. Measure each test and write the minutes in the Note column of the results ledger.

The build under test is commit `427f964` or a later commit. Rebuild and install the plugin files again before the run. The build holds the persistent tray log and the fix `520824d` for a dead click after you turn the plugin on in **Settings**. HT-02 checks this fix on the build under test. The how-to [verify click after turning the plugin on](how-to/verify-click-after-turning-plugin-on.md) has more steps. Obsidian Sync copies the plugin file `data.json` between your devices. Do not test the tablet at the same time as the desktop. The [revision record](spike-testing-revisions.md) is for the maintainer. Skip it when you run the tests.

## What the plugin does

The plugin turns a dice formula in a note into a clickable text. A click rolls the dice. The result shows in a notice and in the tray log. The plugin never changes the note text.

## What the plugin does not do yet

Do not look for these features. Their absence is not a failure.

- A **Roll** button in the tray.
- A list of example formulas.
- A click on a tray entry to roll it again.
- A **Clear** button in the tray input.

A tray entry shows its formula twice: in the entry header and in the first calculation line. This is a known fault. Do not report it.

## Sittings

Do the tests of a sitting in the order shown. The order follows your path through the note: Reading view, Live Preview, settings, restart. The restart test closes the app, so it comes after every priority A and B test. The priority C tests that need no earlier state come after the restart.

Priority A tests carry the most risk for the time they take. Priority B and C tests follow. If time is short, drop the priority C tests first, then priority B.

### Sitting 1: desktop, about 47 minutes

| Order | Test | Subject | Priority | Minutes |
|---|---|---|---|---|
| 0 | Prepare the vault | Install the plugin | A | 7 |
| 1 | HT-02 | Click a formula in Reading view | A | 3 |
| 2 | HT-06 | Roll different text shapes in Reading view | B | 4 |
| 3 | HT-09 | Fill the tray with an unfinished formula | B | 2 |
| 4 | HT-08 | Roll in tables and stat blocks in Reading view | A | 4 |
| 5 | HT-11 | Marks in Live Preview and Source mode | B | 3 |
| 6 | HT-12 | Click, select and edit in Live Preview | A | 3 |
| 7 | HT-14 | Run the command **Roll formula at cursor** | C | 2 |
| 8 | HT-13 | Click in tables and callouts in Live Preview | A | 4 |
| 9 | HT-15 | Change the notification duration | B | 3 |
| 10 | HT-03 | Keep the tray log and the setting after a restart | A | 5 |
| 11 | HT-07 | Text that must not roll in Reading view | C | 2 |
| 12 | HT-24 | Roll with the keyboard in a note with no properties | C | 3 |
| 13 | HT-25 | Open and scroll the largest note of your vault | C | 2 |
| 14 | HT-16 | Roll in a pop-out window (optional) | C | 3, not in the total |

### Sitting 2: tablet, about 28 minutes

The tablet has a hardware keyboard. The user confirmed this.

Obsidian Sync copies `data.json` from the desktop. After a sync, the tray log of the tablet can show entries that you rolled on the desktop. Wait until Obsidian Sync shows that it is up to date before you start HT-04. HT-04 and HT-22 use a sentinel entry, so old entries do not change the result.

| Order | Test | Subject | Priority | Minutes |
|---|---|---|---|---|
| 0 | Prepare the vault | Install the plugin | A | 7 |
| 1 | HT-04 | Tap a formula with the tray closed | A | 3 |
| 2 | HT-19 | Touch gestures in Reading view | A | 4 |
| 3 | HT-20 | Count how many taps hit a formula | C | 2 |
| 4 | HT-21 | Touch in Live Preview | B | 4 |
| 5 | HT-22 | Type rolls, then keep the tray log and the setting after a restart | A | 6 |
| 6 | HT-25 | Open and scroll the largest note of your vault | C | 2 |

Run HT-20 directly after HT-19. If HT-04 fails, stop the tablet sitting.

### Sitting 3: phone, optional, about 6 minutes

| Order | Test | Subject | Priority | Minutes |
|---|---|---|---|---|
| 0 | Prepare the vault | Install the plugin | C | 5 |
| 1 | HT-23 | Tap a formula on a phone | C | 1 |

Skip this sitting if you do not use the plugin on a phone.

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
- **Traces to**: requirement IDs, question IDs and spike IDs. A requirement ID such as RES-01 names a requirement of the plugin. A question ID such as U-13 names one question that the test answers. A spike ID such as S8 names one technical investigation in the requirements. The [trace table](#trace-table) gives the question for each ID.

Words that the tests use:

- A roll is a click or a tap on a formula.
- A Section is a part of `spike-test-note.md` under a heading such as `Section 18`.
- The notice shows the total. For a check, the notice shows `N - failed` or `N - succeeded`. The check succeeds when N is at least the target.
- A notice stays for 5 seconds. This is the default of the setting **Notification duration**.
- The sentinel entry is the top entry of the tray log, before your first roll in a test. Write down its header formula and its result. New entries show above it. Count new entries from it.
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
11. In the folder `plugins`, delete the folder `ttrpg-dice` if it exists.
12. Create the folder `ttrpg-dice`.
13. Copy `main.js`, `manifest.json` and `styles.css` from the repository root into that folder.
14. Restart Obsidian.
15. Open **Settings → Community plugins**.
16. Turn on **TTRPG Dice**.
17. In **Settings → Community plugins**, read the version in the row of **TTRPG Dice**.
    - Expected: the version is `0.1.0`. If it is not, the old files are still in use. Stop and repeat from step 11.

The version `0.1.0` is the same for every build. It does not prove which build runs. This is a known residual risk (U-30). The deleted folder in step 11 lowers it.

If a click on a formula does nothing right after you turn the plugin on in step 16, the fix `520824d` did not work in the real app, or the plugin files are old. HT-02 is the test for this. Write down the build ID and report it.

Tablet and phone only. Obsidian Sync copies the plugin files and the test note. The scratch vault must be a vault that Obsidian Sync already syncs to the tablet or phone.

- Do steps 1 to 17 on the desktop. Do not do them on the tablet or phone.
- In **Settings → Sync**, turn on **Installed community plugins** and **Active community plugin list**. These names are UNVERIFIED. Write down the names that you see.
- Wait until Sync shows that it is up to date on both devices.
- On the tablet or phone, open **Settings → Community plugins** and turn on **TTRPG Dice**.
- Do steps 18 to 21 on the tablet or phone.
- If a plugin file or the test note is missing on the tablet, write that down.

18. Open **Settings**.
19. Find **Configure mobile Quick Action** in **Settings → Mobile**, or with the settings search.
20. Select **Command palette** as the action.
21. Check the action. Expected: a swipe down from the top of a note shows the command palette. Use this swipe wherever a test says "open the command palette".

### Open the tray

Use this procedure wherever a test says "Open the tray".

1. Open the command palette.
2. Type `Open dice tray`.
3. Press Enter on desktop. Select the command on a tablet or a phone.

Expected: the right sidebar (desktop) or the drawer (tablet or phone) shows the tab **Dice tray**, and a caret blinks in the tray input. The tab shows an icon. Its name shows when you point at the icon, or in the pane header. This is UNVERIFIED.

### Close the drawer

Use this procedure wherever a test says "close the drawer" on a tablet or a phone. The drawer is the panel that holds the tray.

1. Swipe the drawer toward the edge of the screen that it came from.
2. If the drawer stays open, tap the note area outside the drawer.

Expected: the drawer is closed and the note fills the screen. This method is UNVERIFIED. If it does not work, write down what closed the drawer.

### Switch the view mode

Obsidian has three modes: Reading view, Live Preview and Source mode. Obsidian lists these commands on desktop. If the command palette on the tablet does not list a command, write down that it is missing.

- To go from an editing mode to Reading view: open the command palette. Type `reading view`. Select the command **Toggle reading view**.
- To go from Reading view to the last editing mode: do the same again.
- To change between Live Preview and Source mode: in an editing mode, open the command palette. Type `live preview`. Select the command **Toggle Live Preview/Source mode**.
- To check the mode: click on text that is not a formula. In Reading view no caret shows. In an editing mode a caret shows.

On desktop, the command palette opens with Ctrl+P.

---

## HT-02 Click a formula in Reading view

- Goal: find out if one click on a formula in Reading view rolls exactly one time and shows the result in the notice and the tray log. A failure means the main feature does not work, or it rolls two times. This test is the gate for the other desktop tests. It also checks the first click after you turn the plugin on in **Settings**. HT-06 checks the same click again in more text shapes.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The tray is open.
- Precondition: Prepare the vault is done on this desktop. Do this test right after Prepare the vault. Use the procedure Open the tray before step 1.
- Traces to: PE-02, RES-01, RES-03, INT-01, TRY-01, U-01, U-02, U-13, U-17.

Steps:

1. Open `spike-test-note.md`.
2. Switch to Reading view if the note is in an editing mode.
3. Find the text `+9 to hit` in Section 1.
4. Look at `+9` and at `to hit`.
   - Expected: only `+9` has link style.
5. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
6. Click `+9` one time.
   - Expected: a notice shows one number from 10 to 29.
7. Write down the number in the notice.
8. Look at the tray log.
   - Expected: exactly one new entry shows above the sentinel entry, and its header formula is `1d20+9`.
9. Compare the result in the new entry with the number from step 7.
   - Expected: the two numbers are equal.

Cleanup: none. The entries stay in the tray log.

On failure: take a screenshot of the note and the tray. Write down the number in the notice, the number of new tray entries, if `+9` had link style, and what you did to recover. If the click did nothing, restart Obsidian and click `+9` again. Write down the result. This UNVERIFIED recovery lets you run the other tests. Report the failure.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-06 Roll different text shapes in Reading view

- Goal: find out if formulas roll in the text shapes of real Obsidian: a quote, a list item, a heading and a callout title. Find out if a drag across a formula does not roll, and if a long note scrolls without a stall. A failure means a common text shape does not roll, or a click rolls by mistake. Unit tests cover the click on link text. HT-19 checks a tap next to a link.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The tray is open.
- Precondition: HT-02 passed.
- Traces to: PE-02, RES-01, RES-03, INT-01, ENV-01, ENV-02, S8, U-01, U-02, U-06, U-23.

Steps:

1. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
2. In the first quote of Section 1 that starts with `Club`, click `+4`.
   - Expected: a notice shows one number from 5 to 24.
3. In the same quote, click `1d4 + 2`.
   - Expected: a notice shows one number from 3 to 6.
4. In the list item of Section 1 that starts with `Tentacles`, click `DC 13`.
   - Expected: a notice shows `N - failed` or `N - succeeded`. N is a number from 1 to 20. The word is `succeeded` only when N is 13 or more.
5. In the first quote of Section 2, click `+5`.
   - Expected: a notice shows one number from 6 to 25.
6. In Section 13, click `1d20` in the heading `Heading 1d20`.
   - Expected: a notice shows one number from 1 to 20.
7. In Section 13, click `1d20` in the callout title `Callout title 1d20`.
   - Expected: a notice shows one number from 1 to 20.
8. Look at the callout.
   - Expected: the callout text `Callout text 2d8 + 2.` is still visible.
9. In the line of Section 13 that starts with `Hit for 2d6 + 3 damage`, press the mouse button on the word `Hit`.
10. Drag to the end of `2d6 + 3`.
11. Release the mouse button.
    - Expected: the text is selected and no notice shows.
12. Look at the tray log.
    - Expected: exactly 6 new entries show above the sentinel entry.
13. Click on text that is not a formula to clear the selection.
14. Scroll from the top to the end of the note in about 5 seconds.
15. Scroll back to the top in about 5 seconds.
    - Expected: you wrote down each stall, or you wrote down that there was none. A stall is a pause of about 1 second or more in which the page does not respond. This is a record, not a pass or fail.

Cleanup: none.

On failure: take a screenshot of the tray. Write down the failed step, the notice text and the number of new entries.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-09 Fill the tray with an unfinished formula

- Goal: find out if a click on an unfinished formula such as `DC 8` puts the formula in the tray and rolls nothing, without moving the focus to the tray input. A failure means a click moves your focus, or rolls a formula that has no value. The code never opens, shows or focuses the tray on a click, and unit tests cover this. HT-04 checks a tap with the tray closed.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The tray is open in the right sidebar.
- Precondition: HT-02 passed. The tray input is empty.
- Traces to: RES-01, REC-05, REC-09, REC-12, U-14.

Steps:

1. In Section 6, find the paragraph that starts with `The target must succeed on a Dexterity saving throw`.
2. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
3. Click `DC 8` in that paragraph.
   - Expected: a notice shows `Formula waiting in the tray`.
4. Look at the tray input.
   - Expected: the input shows `1d20>=8+`.
5. Look at the border of the tray input.
   - Expected: the input has no focus outline and no blinking caret.
6. Look at the tray log.
   - Expected: no new entry shows above the sentinel entry.
7. Click the tray input.
8. Press Ctrl+A.
9. Press Backspace.
   - Expected: the input is empty.

Cleanup: none. The tray input is empty.

On failure: take a screenshot. Write down the failed step and what the tray input showed.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-08 Roll in tables and stat blocks in Reading view

- Goal: find out if formulas roll in table headers, table cells, stat block rows and a callout in real Reading view, and if a cell with no formula stays plain. A failure means 2,704 table notes of the user do not roll.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The tray is open.
- Precondition: HT-02 passed.
- Traces to: TBL-01, REC-02, ENV-01, U-05.

Steps:

1. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
2. In the header of the first table of Section 15, click `d6`.
   - Expected: a notice shows one number from 1 to 6.
3. In the table of Section 15 with the header `Weapon`, click `1d6+2` in the column **Damage**.
   - Expected: a notice shows one number from 3 to 8.
4. In the table of Section 15 with `1d6 visiting dignitaries`, click `1d6` in the cell of row 1.
   - Expected: a notice shows one number from 1 to 6.
5. In the same cell, click `2d4`.
   - Expected: a notice shows one number from 2 to 8.
6. In the table of Section 15 with the text `97–00`, click `97–00`.
   - Expected: no notice shows.
7. In the Section 16 table, click `+4` in the row **Mod** under **STR**.
   - Expected: a notice shows one number from 5 to 24.
8. In the row **Save**, click `+2` under **STR**.
   - Expected: a notice shows one number from 3 to 22.
9. In the row **Score**, click `15` under **STR**.
   - Expected: no notice shows.
10. In the callout **Goblin boss** of Section 17, click `6d6`.
    - Expected: a notice shows one number from 6 to 36.
11. In the table of the callout, in the row **Mod**, click `+4` under **STR**.
    - Expected: a notice shows one number from 5 to 24.
12. Look at the tray log.
    - Expected: exactly 8 new entries show above the sentinel entry.

Cleanup: none.

On failure: take a screenshot of the table. Write down the failed step, the text that you clicked and the number of new entries.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-11 Marks in Live Preview and Source mode

- Goal: find out if formulas show link style in Live Preview, text that must stay plain stays plain, Source mode shows no link style, and the link style comes back after a change of mode. A failure means the editor mode does not match Reading view.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Live Preview.
- Precondition: HT-02 passed.
- Traces to: ENV-01, PE-01, PE-05, U-09, U-04.

Steps:

1. Switch to Live Preview.
2. Scroll to the line of Section 13 that starts with `Hit for 2d6 + 3 damage`.
3. Click on a line that is far from it, so that the caret is not on this line.
4. Look at `2d6 + 3`, `DC 15`, `+7` and `15d12 + 75`.
   - Expected: all 4 have link style.
5. Scroll to Section 14.
6. Look at `1d6` in the inline code span.
   - Expected: it has no link style.
7. Look at `1d4` and `DC 15` in the fenced block.
   - Expected: they have no link style.
8. Look at `6d7` in the line `Block id line ^6d7`.
   - Expected: it has no link style.
9. Scroll to the top of the note.
10. Look at the values `+1` and `0d7` in the Properties panel.
    - Expected: they have no link style.
11. Switch to Source mode.
12. Scroll to the line of Section 13 that starts with `Hit for 2d6 + 3 damage`.
13. Look at that line.
    - Expected: none of the 4 formulas has link style.
14. Switch to Live Preview.
15. Click on a line that is far from the line with the formulas.
16. Look at the line with the formulas.
    - Expected: all 4 formulas have link style.

Cleanup: none. Stay in Live Preview. HT-12 uses it.

On failure: take a screenshot of the line. Write down the failed step and the mode.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-12 Click, select and edit in Live Preview

- Goal: find out if one click on a formula in Live Preview rolls one time and leaves the caret to the editor, if a drag selects text without a roll, and if typing next to a formula works. A failure means a click in an editor line rolls two times or blocks editing, which can change the note.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Live Preview, after the mode changes of HT-11. The tray is open.
- Precondition: HT-11 passed.
- Traces to: INT-01, INT-02, ENV-01, U-10.

Steps:

1. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
2. In the line of Section 13 that starts with `Hit for 2d6 + 3 damage`, click `+7` one time.
   - Expected: a notice shows one number from 8 to 27.
3. Look at the line.
   - Expected: a caret blinks in the line near `+7`.
4. Look at the tray log.
   - Expected: exactly one new entry shows above the sentinel entry, and its header formula is `1d20+7`.
5. Press the mouse button at the start of `DC 15`.
6. Drag to the end of `+7`.
7. Release the mouse button.
   - Expected: the text is selected and no notice shows.
8. Click at the end of the line, after `75).`.
9. Type `x`.
   - Expected: the character `x` shows at the end of the line and no notice shows.
10. Press Backspace.
    - Expected: the `x` is gone and the 4 formulas still have link style.

Cleanup: none. The note text has no `x` at the end of the line.

On failure: take a screenshot of the line and the tray. Write down the failed step and the number of new entries. If the note text changed, press Ctrl+Z until it is the same.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-14 Run the command Roll formula at cursor

- Goal: find out if the command **Roll formula at cursor** shows in the command palette only when the caret is in a formula, and adds one tray entry when you run it. A failure means a keyboard user cannot roll in an editor line. The unit tests in `test/live-preview/roll-at-cursor.test.ts` cover the logic. This test checks only the real command palette.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Live Preview.
- Precondition: HT-11 passed.
- Traces to: INT-03, U-12.

Steps:

1. Open the tray.
2. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
3. In the line of Section 13 that starts with `Hit for 2d6 + 3 damage`, click inside `+7`.
4. Wait 6 seconds, so that the notice of the click closes. The click rolled one time.
5. Press Ctrl+P.
6. Type `Roll formula at cursor`.
   - Expected: the list shows the command **Roll formula at cursor**.
7. Press Enter.
   - Expected: a notice shows one number from 8 to 27.
8. Look at the tray log.
   - Expected: exactly 2 new entries show above the sentinel entry. The top entry has the header formula `1d20+7`.
9. Click the word `damage` in the same line.
10. Press Ctrl+P.
11. Type `Roll formula at cursor`.
    - Expected: the list does not show the command **Roll formula at cursor**.
12. Press Escape.

Cleanup: none.

On failure: take a screenshot of the command palette. Write down the failed step.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-13 Click in tables and callouts in Live Preview

- Goal: find out if a click on a formula in a table and in a callout in Live Preview rolls exactly one time (not two), and if editing a table cell still works. A failure means a double roll in tables, or a table cell that you cannot edit.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Live Preview. The tray is open.
- Precondition: HT-11 passed.
- Traces to: TBL-01, ENV-01, INT-01, INT-02, U-11.

Steps:

1. Scroll to Section 15.
2. Click on a line outside the table, so that the caret is not in the table.
3. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
4. In the header of the first table of Section 15, click `d6`.
   - Expected: a notice shows one number from 1 to 6.
5. Look at the tray log.
   - Expected: exactly one new entry shows above the sentinel entry.
6. Scroll to Section 16.
7. In the table, click `+4` in the row **Mod** under **STR**.
   - Expected: a notice shows one number from 5 to 24.
8. Look at the tray log.
   - Expected: exactly 2 new entries show above the sentinel entry.
9. Scroll to Section 17.
10. Click on a line outside the callout.
11. In the callout **Goblin boss**, click `+4` in the row **Mod** under **STR**.
    - Expected: a notice shows one number from 5 to 24.
12. Look at the tray log.
    - Expected: exactly 3 new entries show above the sentinel entry.
13. Click on the text `Small humanoid, neutral evil` in the callout.
    - Expected: the callout shows editable lines with pipe characters.
14. In the line with `**Hit Points**`, click `6d6`.
    - Expected: a notice shows one number from 6 to 36.
15. Click after the word `Score` in a table row of the callout.
16. Type `x`.
    - Expected: the character `x` shows in the row.
17. Press Backspace.
    - Expected: the `x` is gone.

Cleanup: none. The note text has no extra `x`.

On failure: take a screenshot of the table and the tray. Write down the failed step and the number of new entries.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-15 Change the notification duration

- Goal: find out if the setting **Notification duration** rejects a negative number, keeps a notice until you click it when the value is 0, and closes a notice after the set time. A failure means notices stay for ever or close at the wrong time. The notices are Obsidian notices, so how several notices stack is Obsidian behaviour and is not tested.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The setting **Notification duration** is 5.
- Precondition: HT-02 passed.
- Traces to: RES-07, RES-01, U-16.

Steps:

1. Open **Settings → TTRPG Dice**.
   - Expected: the setting **Notification duration** shows the value 5.
2. Click the field.
3. Press Ctrl+A.
4. Type `-1`.
5. Click a blank area of the settings tab to leave the field.
   - Expected: the message `Enter 0 or more seconds.` shows, or the field does not accept `-1`. Either result is a pass. This result is UNVERIFIED because Obsidian draws the message. If the field does not accept `-1`, write down what the field shows.
6. Click the field.
7. Press Ctrl+A.
8. Type `0`.
9. Click a blank area of the settings tab to leave the field.
   - Expected: the message is gone and the field shows 0.
10. Close **Settings**.
11. Open `spike-test-note.md`.
12. Switch to Reading view. Use the procedure in Switch the view mode.
13. In Section 1, click `+9`.
14. Wait 20 seconds.
    - Expected: the notice is still on the screen.
15. Click the notice.
    - Expected: the notice closes.
16. Open **Settings → TTRPG Dice**.
17. Set **Notification duration** to `3`.
18. Click a blank area of the settings tab to leave the field.
19. Close **Settings**.
20. In Section 1, click `+9`.
21. Watch the notice.
    - Expected: the notice closes after 2 to 5 seconds.

Cleanup: open **Settings → TTRPG Dice**, set **Notification duration** to `5` and click a blank area of the settings tab.

On failure: take a screenshot. Write down the value in the field and how long the notice stayed.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-03 Keep the tray log and the setting after a restart

- Goal: find out if a typed formula rolls, if the tray log shows the same entries in the same order after you close and start Obsidian, if the setting **Notification duration** keeps its value, and if a click rolls in the note that Obsidian restores. A failure means the tray log or the setting is lost or changed, or a restored note does not roll.
- Environment: desktop, build 0.1.0, scratch vault.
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
13. Write down the header formula and the result of the top 3 entries of the tray log.
14. Wait 5 seconds.
15. Close every Obsidian window with the **X** button of the window.
16. Check the screen.
    - Expected: no Obsidian window shows.
17. Wait 5 seconds.
18. Start Obsidian and open the scratch vault.
19. Look at the tab of the note.
    - Expected: `spike-test-note.md` is open in Reading view. If it is not, write that down and open the note in Reading view. This is a record, not a pass or fail.
20. Open the tray.
    - Expected: the top 3 entries have the same header formulas, the same results and the same order as the list from step 13.
21. Open **Settings → TTRPG Dice**.
    - Expected: the setting **Notification duration** shows 7.
22. Close **Settings**.
23. Click `+9` in Section 1 one time.
    - Expected: exactly one notice shows, with one number from 10 to 29. The plugin rolls after a cold start.

Cleanup: set **Notification duration** to `5` and click a blank area of the settings tab. Click the tray input, press Ctrl+A and press Backspace if the input holds text.

On failure: take a screenshot of the tray log. Write down the list from step 13 and the list that you see after step 20. Write down the value of the setting.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-07 Text that must not roll in Reading view

- Goal: find out if code and a fenced block stay plain in real Obsidian. Reading view does not draw a block ID, so HT-11 checks the block ID and the Properties panel in Live Preview. Unit tests cover link text and a bare URL. A failure means the plugin offers a roll on text that is not a formula. The effect is an extra roll offer, not a data change.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The tray is open.
- Precondition: HT-02 passed. If the tray is not open, use the procedure Open the tray.
- Traces to: PE-05, PE-08, U-04.

Steps:

1. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
2. In the first list item of Section 14, click `+6`. The item starts with `+6 to hit`.
   - Expected: a notice shows one number from 7 to 26. This click shows that Section 14 rolls.
3. In the line of Section 14 that starts with `An inline code span`, click `1d6` in the code span.
   - Expected: no notice shows.
4. In the fenced block of Section 14, click `1d4`.
   - Expected: no notice shows.
5. In the fenced block, click `DC 15`.
   - Expected: no notice shows.
6. Look at the tray log.
   - Expected: exactly one new entry shows above the sentinel entry.

Cleanup: none.

On failure: take a screenshot. Write down which text rolled.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-24 Roll with the keyboard in a note with no properties

- Goal: find out if Tab reaches a formula in Reading view, Enter and Space each roll once, Space does not scroll the page, and the tray input does not take the focus. A failure means a keyboard user cannot roll. In a note that has properties, Tab does not reach a formula. This is a known limit, so this test uses a note with no properties. Unit tests cover the key logic.
- Environment: desktop with a hardware keyboard, build 0.1.0, scratch vault.
- Mode or state: a new note with no properties, in Reading view. The tray is open.
- Precondition: HT-02 passed. If the tray is not open, use the procedure Open the tray.
- Traces to: INT-03, RES-01, U-07.

Steps:

1. Create a note with the name `Keyboard check`.
2. Type `Attack: +9` in the first line.
3. Press and hold Enter for 3 seconds.
   - Expected: the note is longer than the window.
4. Press Ctrl+Home.
   - Expected: the first line `Attack: +9` shows at the top of the note area.
5. Switch to Reading view. Use the procedure in Switch the view mode.
6. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
7. Press Tab one time.
8. If no focus ring shows around `+9`, press Tab again. Press Tab at most 3 times. Write down how many times you pressed Tab.
   - Expected: a focus ring shows around `+9`.
9. Press Enter one time.
   - Expected: a notice shows one number from 10 to 29.
10. Press Space one time.
    - Expected: a notice shows one number from 10 to 29.
11. Look at the note.
    - Expected: the line `Attack: +9` is still at the top of the note area.
12. Look at the tray input.
    - Expected: the input has no focus outline and no blinking caret.
13. Look at the tray log.
    - Expected: exactly 2 new entries show above the sentinel entry. Both have the header formula `1d20+9`.

Cleanup: delete the note `Keyboard check`.

On failure: take a screenshot. Write down the failed step, how many times you pressed Tab, and where the focus ring was.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-25 Open and scroll the largest note of your vault

- Goal: find out if the largest note of your real vault opens and scrolls without a stall. A stall means a formula-heavy note is hard to use. The note `spike-test-note.md` is a stand-in for the real vault. This test uses a real note. The user set no time limit, so judge by eye. A stall is a result to record.
- Environment: desktop or tablet. Run this test once on each device. Build 0.1.0, scratch vault.
- Mode or state: Reading view.
- Precondition: HT-02 passed on desktop, or HT-04 passed on tablet.
- Traces to: ENV-02, S8, U-23.

Steps:

1. On desktop only: in your real vault folder, open File Explorer. Sort the files by **Size**. Find the largest note that ends in `.md`.
2. On desktop only: copy that note into the scratch vault folder. Copy it. Do not move it.
3. Write down the note name and its size.
4. On tablet only: wait until Obsidian Sync shows that it is up to date. Check that the copied note is in the scratch vault.
5. Open `spike-test-note.md`.
6. Open the copied note.
   - Expected: the note shows its text without a visible pause. A pause of about 1 second or more in which the page does not respond is a stall.
7. Switch to Reading view if the note is in an editing mode.
8. Scroll from the top to the end of the note in about 5 seconds.
   - Expected: the page shows no stall.
9. Scroll back to the top in about 5 seconds.
   - Expected: the page shows no stall.

Cleanup: after you ran this test on both devices, delete the copied note from the scratch vault.

On failure: write down the step, how long the pause was, the note name and its size. Write down the device.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-16 Roll in a pop-out window (optional)

- Goal: find out if a click in a note in a pop-out window rolls one time. A failure means formulas do not work in a second window. Do this test only if you use pop-out windows.
- Environment: desktop, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: the tray is open in the main window.
- Precondition: HT-02 passed.
- Traces to: ENV-01, U-18.

Steps:

1. Open `spike-test-note.md`.
2. Right-click the tab of `spike-test-note.md`.
3. Select **Move to new window**.
4. If the note in the new window is in an editing mode, switch it to Reading view.
5. Write down the header formula and the result of the top entry of the tray log in the main window. This is the sentinel entry.
6. In the new window, click `+9` in Section 1.
   - Expected: a notice shows one number from 10 to 29.
7. Look at the tray log in the main window.
   - Expected: exactly one new entry shows above the sentinel entry.

Cleanup: close the new window.

On failure: take a screenshot of both windows. Write down the failed step.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-04 Tap a formula with the tray closed

- Goal: find out if a tap on a formula rolls one time, shows a notice and does not open the drawer, and if the roll shows in the tray when you open it. A failure means a tablet user loses the roll, or the tap moves the screen.
- Environment: tablet, build 0.1.0, scratch vault with the plugin turned on, `spike-test-note.md` in the vault.
- Mode or state: Reading view. The drawer is closed. The tray was not opened since the last start of Obsidian.
- Precondition: the plugin version is `0.1.0`. You did not open the tray since the last start of Obsidian. If you did, close the app from the app switcher and start it again.
- Traces to: RES-01, INT-01, ENV-02, U-19, U-20, U-22.

Steps:

1. Open `spike-test-note.md`.
2. Switch to Reading view if the note is in an editing mode.
3. Find the text `+9 to hit` in Section 1.
4. Look at `+9`.
   - Expected: `+9` has link style.
5. Tap `+9` one time with one finger.
   - Expected: exactly one notice shows, with one number from 10 to 29.
6. Look at the right drawer.
   - Expected: the drawer is still closed.
7. Write down the number in the notice.
8. Open the tray.
   - Expected: the drawer shows the tab **Dice tray**.
9. Look at the top entry of the tray log.
   - Expected: the header formula is `1d20+9` and the result equals the number from step 7.

Cleanup: close the drawer.

On failure: take a screenshot. Write down what the tap did, what the tray shows, and what you did to recover.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-19 Touch gestures in Reading view

- Goal: find out if a tap rolls once, a fast double tap rolls twice without a zoom, a swipe that starts on a formula scrolls without a roll, a long press selects text without a roll, a tap next to a link picks the right target, and the long note scrolls without a stall. A failure means a tablet user rolls by mistake or cannot scroll.
- Environment: tablet, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The drawer is closed.
- Precondition: HT-04 passed.
- Traces to: INT-01, ENV-02, S8, U-06, U-20, U-23.

Steps:

1. Open the tray.
2. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
3. Close the drawer.
4. In Section 1, tap `+9` one time.
   - Expected: exactly one notice shows, with one number from 10 to 29.
5. Wait 6 seconds, so that the notice of step 4 closes.
6. In the list item of Section 1 that starts with `Tentacles`, tap `+8` two times fast.
   - Expected: 2 new notices show.
7. Look at the page.
   - Expected: the page is not zoomed. The text has the same size as in step 4.
8. Tap text that is not a formula.
   - Expected: no caret shows. If a caret shows, the double tap opened the editor. Write that down. Switch to Reading view before step 9.
9. In the ballista paragraph of Section 1, put one finger on `+6`.
10. Swipe up to scroll the page.
    - Expected: the page scrolls and no notice shows.
11. In the second quote of Section 2, press and hold `+11` for about 1 second.
    - Expected: selection handles show and no notice shows.
12. Tap text that is not a formula to clear the selection.
13. In the first quote of Section 2, tap `+5`, next to the link `Dexterity`.
    - Expected: a notice shows one number from 6 to 25, and no link opens.
14. Open the tray.
15. Look at the tray log.
    - Expected: exactly 4 new entries show above the sentinel entry.
16. Close the drawer.
17. Scroll from the top to the end of the note in about 5 seconds.
18. Scroll back to the top in about 5 seconds.
    - Expected: you wrote down each stall, or you wrote down that there was none. A stall is a pause of about 1 second or more in which the page does not respond. This is a record, not a pass or fail.

Cleanup: none. If the tap in step 13 opened the link, the vault can hold an empty note `Dexterity` in the folder `ability`. Delete the note. If the folder `ability` is then empty, delete it.

On failure: take a screenshot. Write down the failed step and what the screen did.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-20 Count how many taps hit a formula

- Goal: find out how often one thumb tap hits a short formula, in a paragraph list and in a table row. The decision is that the formula has no padding. The test records the counts. A low count is a result for the user to read. It is not a defect to fix with padding. The test has no pass or fail by count. HT-19 and HT-22 check that a notice and a tray entry match.
- Environment: tablet, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Reading view. The drawer is closed.
- Precondition: HT-19 passed. Do this test directly after HT-19.
- Traces to: ENV-02, U-20.

Rules for every tap in this test: use your thumb. Do not tap again after a tap that missed.

Steps:

1. In Section 18, tap each of the first 10 formulas one time, from `1d4` to `2d10`.
2. Write down how many of the 10 taps showed a notice.
   - Expected: you wrote down a number from 0 to 10. Any number is a result. Do not mark a fail for a low number.
3. In Section 16, in the row **Mod**, tap each of the 6 formulas one time.
4. Write down how many of the 6 taps showed a notice.
   - Expected: you wrote down a number from 0 to 6. Any number is a result. Do not mark a fail for a low number.

Cleanup: none.

On failure: write down both counts and the hand that you used. Take a screenshot of the note.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-21 Touch in Live Preview

- Goal: find out if a tap on a formula in Live Preview rolls once and lets the editor place the caret, if a long press selects text, and if editing a table cell works. A failure means a tablet user cannot edit a line that holds a formula.
- Environment: tablet with a hardware keyboard, build 0.1.0, scratch vault, `spike-test-note.md`.
- Mode or state: Live Preview. The drawer is closed.
- Precondition: HT-04 passed.
- Traces to: INT-01, INT-02, ENV-02, U-21.

Steps:

1. Open the command palette.
2. Type `reading view`.
3. Select **Toggle reading view** to leave Reading view.
4. Tap text that is not a formula.
   - Expected: a caret shows. The note is in an editing mode.
5. Open the tray.
6. Write down the header formula and the result of the top entry of the tray log. This is the sentinel entry.
7. Close the drawer.
8. Scroll to the line of Section 13 that starts with `Hit for 2d6 + 3 damage`.
9. Tap `+7` in that line one time.
   - Expected: a notice shows one number from 8 to 27.
10. Look at the line.
    - Expected: a caret shows in the line near `+7`.
11. Write down if the on-screen keyboard shows. This is a record, not a pass or fail.
12. Press and hold `DC 15` for about 1 second.
    - Expected: selection handles show and no notice shows.
13. Scroll to Section 15.
14. Tap a line outside the first table, so that the caret is not in the table.
15. In the header of the first table, tap `d6`.
    - Expected: a notice shows one number from 1 to 6.
16. In the same table, tap the text `Fog`.
17. Type `x` on the hardware keyboard.
    - Expected: the character `x` shows in the cell.
18. Press Backspace.
    - Expected: the `x` is gone.
19. Open the tray.
20. Look at the tray log.
    - Expected: exactly 2 new entries show above the sentinel entry.

Cleanup: close the drawer.

On failure: take a screenshot. Write down the failed step and if the on-screen keyboard showed.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-22 Type rolls, then keep the tray log and the setting after a restart (tablet)

- Goal: find out if the tray works by touch: a typed formula rolls, a long dice line opens to show all dice, and a dropped die is struck through. Then find out if the tray log and the setting **Notification duration** survive a close and start of the app on the tablet, if the settings tab works on the tablet, and if a tap rolls in the note that Obsidian restores. A failure means the tray is not usable on a tablet, or the tray log or the setting is lost on the tablet. Unit tests in `test/ui/tray-view.test.ts` and `test/ui/tray-render.test.ts` cover the typed roll and the dice lines. This test checks the touch and the drawing.
- Environment: tablet with a hardware keyboard, build 0.1.0, scratch vault.
- Mode or state: the plugin is on. The setting **Notification duration** is 5.
- Precondition: HT-04 passed. Obsidian on the desktop is closed. Obsidian Sync copies `data.json`, so an open desktop can change the tray log of the tablet. Obsidian Sync can also copy the desktop entries to the tablet. This is expected.
- Traces to: TRY-01, TRY-02, RES-03, RES-04, RES-07, ENV-02, U-13, U-15, U-31, U-19, U-16, U-17.

Steps:

1. Open the tray.
2. Tap the tray input.
3. Press Ctrl+A on the hardware keyboard.
4. Press Backspace.
   - Expected: the input is empty.
5. Type `15d12+75` on the hardware keyboard.
6. Press Enter.
   - Expected: a notice shows one number from 90 to 255.
7. In the top entry of the tray log, look at the line that lists the dice.
   - Expected: the line shows 5 numbers and then `...`.
8. Tap that line one time.
   - Expected: the line shows 15 numbers.
9. Tap the tray input.
10. Press Ctrl+A on the hardware keyboard.
11. Press Backspace.
    - Expected: the input is empty.
12. Type `2d20kh1` in the tray input.
13. Press Enter.
    - Expected: a notice shows one number from 1 to 20.
14. In the top entry of the tray log, look at the line that lists the dice.
    - Expected: the line shows 2 numbers. One number has a line through it. It is the lower number, or equal to the other.
15. Tap the tray input.
16. Press Ctrl+A on the hardware keyboard.
17. Press Backspace.
    - Expected: the input is empty.
18. Type `1d1+3` in the tray input.
19. Press Enter.
    - Expected: a notice shows the text `4`.
20. Open **Settings → TTRPG Dice**.
    - Expected: the settings tab shows the setting **Notification duration**.
21. Set **Notification duration** to `7`.
22. Leave the field.
    - Expected: the field shows 7.
23. Close **Settings**.
24. Open `spike-test-note.md` in Reading view. Leave it open.
25. Open the tray.
26. Write down the header formula and the result of the top 3 entries of the tray log.
    - Expected: the top entry has the header formula `1d1+3` and the result `4`.
27. Wait 5 seconds.
28. Close the app from the app switcher.
29. Wait 5 seconds.
30. Start Obsidian and open the scratch vault.
31. Look at the tab of the note.
    - Expected: `spike-test-note.md` is open in Reading view. If it is not, write that down and open the note in Reading view. This is a record, not a pass or fail.
32. Open the tray.
    - Expected: the top 3 entries have the same header formulas, the same results and the same order as the list from step 26.
33. Open **Settings → TTRPG Dice**.
    - Expected: the setting **Notification duration** shows 7.
34. Close **Settings**.
35. Tap `+9` in Section 1 one time.
    - Expected: exactly one notice shows, with one number from 10 to 29. The plugin rolls after a cold start.

Cleanup: set **Notification duration** to `5`. Tap the tray input, press Ctrl+A on the hardware keyboard, press Backspace, then close the drawer.

On failure: take a screenshot of the tray log. Write down the failed step, both lists of steps 26 and 32, the value of the setting, and how you closed the app.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## HT-23 Tap a formula on a phone

- Goal: find out if the plugin loads on a phone, a tap rolls, and the tray opens. A failure means the plugin does not work on a small screen. The user rarely uses a phone, so this test is small.
- Environment: phone, build 0.1.0, scratch vault with the plugin turned on, `spike-test-note.md` in the vault.
- Mode or state: Reading view.
- Precondition: the plugin version is `0.1.0` (see Prepare the vault).
- Traces to: ENV-02, U-24.

Steps:

1. Open `spike-test-note.md` in Reading view.
2. Tap `+9` in Section 1 one time.
   - Expected: a notice shows one number from 10 to 29.
3. Open the tray.
   - Expected: the tray shows, and its top entry has the header formula `1d20+9`.

Cleanup: close the tray.

On failure: take a screenshot. Write down the failed step and the phone model.

Result: [ ] pass  [ ] fail  [ ] blocked. Device: ___ Date and note: ______

---

## Trace table

The question IDs (U-nn) of each test are on its Traces to line.

| Requirement | Tests | Question that the tests answer |
|---|---|---|
| PE-01 | HT-11 | Does the note text stay unchanged, and does Source mode show no mark? |
| PE-02 | HT-02, HT-03, HT-06 | Does a click roll after you turn the plugin on in **Settings**, and after a restart? |
| PE-05 | HT-07, HT-11 | Do code and fenced blocks stay plain? |
| PE-08 | HT-07 | Does a wrong offer to roll stay harmless (an extra roll offer only)? |
| REC-02 | HT-08 | Do the cue shapes of attack lines and tables roll? |
| REC-05 | HT-09 | Does an unfinished formula fill the tray and roll nothing? |
| REC-09 | HT-09 | Does a fill keep the formula text in the tray? |
| REC-12 | HT-09 | Does a fill show the notice that a formula waits? |
| RES-01 | HT-02, HT-04, HT-06, HT-09, HT-15, HT-24 | Does one click roll once, show a notice, and fill the tray without moving the screen? |
| RES-03 | HT-02, HT-03, HT-06, HT-22 | Does the notice show the total or the outcome? |
| RES-04 | HT-22 | Does the tray show the calculation lines? |
| RES-07 | HT-03, HT-15, HT-22 | Does the setting **Notification duration** work and survive a restart? |
| TBL-01 | HT-08, HT-13 | Do formulas roll in tables and stat blocks? |
| INT-01 | HT-02, HT-04, HT-06, HT-12, HT-13, HT-19, HT-21 | Does one click or tap roll once, and a drag or a swipe not roll? |
| INT-02 | HT-12, HT-13, HT-21 | Does editing next to a formula work? |
| INT-03 | HT-14, HT-24 | Does the keyboard reach and roll a formula? |
| TRY-01 | HT-02, HT-03, HT-22 | Does the tray open and roll a typed formula? |
| TRY-02 | HT-03, HT-22 | Does the tray log survive a restart? |
| ENV-01 | HT-06, HT-08, HT-11, HT-12, HT-13, HT-16 | Does it work in Reading view, Live Preview and a pop-out window? |
| ENV-02 | HT-04, HT-06, HT-19, HT-20, HT-21, HT-22, HT-23, HT-25 | Does it work by touch on a tablet and a phone? |
| S8 | HT-06, HT-19, HT-25 | Does a long note open and scroll without a stall? |

## What each result settles

Use this table when you fill the results ledger. Copy the decision into the last column of the ledger row.

| Test | A pass settles | A fail leads to |
|---|---|---|
| HT-02 | The main click works, and the fix `520824d` holds in the real app. The other desktop tests can run. | Stop the desktop sitting. Report the build ID. |
| HT-06 | Formulas roll in the common text shapes of Reading view. A drag does not roll. | A bug report for the text shape that did not roll. |
| HT-09 | A click on an unfinished formula fills the tray and does not move the focus. | A bug report. A click that moves the focus is a defect of RES-01. |
| HT-08 | Tables and stat blocks roll in Reading view. | A bug report. The user has 2,704 table notes. |
| HT-11 | Live Preview marks and exclusions match Reading view. | A bug report for the mode that differs. |
| HT-12 | One click in Live Preview rolls once and the editor keeps the caret. | A bug report. Editing is at risk. |
| HT-14 | The command **Roll formula at cursor** works. | A bug report. |
| HT-13 | Tables and callouts in Live Preview roll once. | A bug report for a double roll or a blocked edit. |
| HT-15 | The setting **Notification duration** works. | A bug report. |
| HT-03 | The typed roll, the tray log and the setting survive a desktop restart. | A bug report. TRY-02 is not met. |
| HT-07 | Code and fenced blocks stay plain in Reading view. | A bug report for the extra roll offer. It changes no data. |
| HT-24 | Enter and Space roll once by keyboard in a note with no properties. | A bug report. The limit with properties stays a known limit. |
| HT-25 | The largest real note opens and scrolls. | A record of the stall. The user decides if it matters. |
| HT-16 | A pop-out window rolls once. | A bug report. Only if you use pop-out windows. |
| HT-04 | The plugin loads on the tablet. A tap with the tray closed rolls and fills the tray. | Stop the tablet sitting. |
| HT-19 | Touch gestures do not roll by mistake. A tap next to a link rolls. | A bug report for the gesture that failed. |
| HT-20 | No decision. It records how often a thumb tap hits a formula. | No fail. The user reads the counts. |
| HT-21 | Touch in Live Preview rolls once and the editor keeps the caret. | A bug report. |
| HT-22 | The tray works by touch. The tray log and the setting survive a tablet restart. | A bug report. TRY-02 is not met on the tablet. |
| HT-23 | The plugin loads and rolls on a phone. | A change of the README claim to "tablet tested". |

## Retired tests

A retired test keeps its ID. The ID is never reused. Its steps are not in this protocol. Each row says why, and where the check went.

| Test | Reason | Where the check went |
|---|---|---|
| HT-01 | Open the tray and roll a typed formula. Duplicate. The caret check is now in the procedure Open the tray. The typed roll and the entry are in HT-03 steps 5, 6 and 12. The unit tests in `test/ui/tray-view.test.ts` cover the typed roll. The pilot passed this test. The pilot build ID was not recorded. | Open the tray, HT-02, HT-03 |
| HT-05 | Click a formula after you turn the plugin on again. Prepare the vault step 16 and HT-02 run the trigger on every new install. The user ran the cycle off, on, click on the same code with the how-to guide. The unit tests in `test/plugin-first-run.test.ts` cover the turn-off. Steps 13 to 16 tested a cause that the fix `520824d` refutes. If HT-02 fails right after Prepare the vault, run the how-to guide and report the failure. | Prepare the vault, HT-02 |
| HT-10 | Roll with the keyboard. Step 4 cannot pass in `spike-test-note.md`. The note has properties, and Tab does not reach a formula in Reading view of a note with properties. The user accepted this limit on 2026-12-17. | HT-24 |
| HT-17 | Scroll the long note. The note `spike-test-note.md` is a stand-in. A stall is judged by eye, so a result leads to no clear action. The record is now a part of two tests. The real question is HT-25. | HT-06 steps 14 and 15, HT-19 steps 17 and 18, HT-25 |
| HT-18 | Type a roll and open all dice. Duplicate of the typed roll in HT-22 and in the unit tests. The three steps that are unique (tap to expand, a struck die) moved into HT-22. | HT-22 steps 5 to 14 |

Steps that were retired inside a test that stays active:

| Test | Old steps | Reason |
|---|---|---|
| HT-06 | Click link text `Dexterity`, then go back | The plugin never wraps link text. The unit tests "does not roll a formula that is link text" and "uses link text as a cue but never wraps inside a link" in `test/reading/post-processor.test.ts` cover it. The click made an empty note. HT-19 step 13 checks a tap next to a link. |
| HT-07 | Click Properties values in Reading view | HT-11 step 10 checks the same values in Live Preview. The unit test "skips opaque content, frontmatter containers and our own spans" in `test/reading/dom-map.test.ts` covers the frontmatter. A failure only offers an extra roll. |
| HT-09 | Fill with the tray in another tab, and with the right sidebar collapsed | A click never opens, shows or focuses the tray. Only the command **Open dice tray** calls `revealLeaf` (`src/ui/open-tray.ts`). The tests in `test/ui/tray-view.test.ts` check the focus rule. HT-04 checks a tap with the tray closed. |
| HT-15 | Three notices at once | Obsidian draws and stacks its own notices. The unit test "uses Obsidian's notice on every platform and never hides an older one" in `test/notify/messages.test.ts` covers the plugin side. |
| HT-19 | Click link text `Dexterity`, then go back | Same reason as HT-06. |
| HT-20 | Tray count check | HT-19 step 15 and HT-22 already compare a notice with a tray entry. HT-20 records two counts and cannot fail on them. |

## Not tested by hand

These questions have no hand test. The reason is in the last column.

| Question | Where it is covered |
|---|---|
| The plugin never writes to the note (U-03) | A search of the source found no call that writes. The unit tests check that the text is the same after wrapping. |
| The link text and the bare URL of Section 14 stay plain (U-04) | The unit tests: "does not roll a formula that is link text" in `test/reading/post-processor.test.ts`, "blocks bare URLs, math and comments" and "never reads a URL as a formula" in `test/recognise/mask.test.ts`. No hand test clicks link text or a bare URL in Obsidian. HT-07 and HT-11 cover code, fenced blocks, block IDs and Properties. |
| Properties in Reading view stay plain (U-04) | HT-11 checks them in Live Preview. The unit test on the frontmatter covers Reading view. A failure only offers an extra roll. |
| A fill with the tray in another tab or collapsed (U-14) | The source search and the unit tests. See Retired tests, HT-09. |
| Tab reaches a formula in a note that has properties (U-07) | Known limit. The user accepted it on 2026-12-17. The README lists it under **Known limits**. HT-24 uses a note with no properties. |
| Several notices at the same time | Obsidian draws its own notices. See Retired tests, HT-15. |
| The formula has no padding and follows the theme (U-08) | The stylesheet has no padding rule for a formula. Look at the style while you run HT-02. |
| Evaluation, rounding and the 192 formulas of the note (U-26) | The unit tests. |
| No console, no network, no Node API (U-27) | A search of the source and the unit tests. |
| The minimum Obsidian version (U-28) | The type definitions. No older build is available. |
| A screen reader says the notice text (U-29) | Nothing. No screen reader is available. This stays open. |
| A damaged tray log file starts an empty tray (U-33) | The unit tests. A hand test needs a text editor on `data.json`. Obsidian Sync can copy a deleted or changed `data.json` to the other device. The how-to [verify roll history after restart](how-to/verify-roll-history-after-restart.md) holds that check. HT-03 and HT-22 check only a normal restart. |
| A roll made less than 1 second before you close the app is saved (U-32) | Not reliably testable by hand. HT-03 and HT-22 wait 5 seconds. This stays open. |
| Two builds with the same version number look the same (U-30) | Residual risk. The step in Prepare the vault that deletes the old folder lowers it. It does not remove it. |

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
| HT-04 | | Tablet | Open | The pilot did not name the device. Treat as not run. | |
| HT-05 | | | Not run | Retired. | |
| HT-06 | | | Not run | | |
| HT-07 | | | Not run | | |
| HT-08 | | | Not run | | |
| HT-09 | | | Not run | | |
| HT-10 | | | Not run | Retired. Replaced by HT-24. | |
| HT-11 | | | Not run | | |
| HT-12 | | | Not run | | |
| HT-13 | | | Not run | | |
| HT-14 | | | Not run | | |
| HT-15 | | | Not run | | |
| HT-16 | | | Not run | | |
| HT-17 | | | Not run | Retired. Folded into HT-06, HT-19 and HT-25. | |
| HT-18 | | | Not run | Retired. Folded into HT-22. | |
| HT-19 | | | Not run | | |
| HT-20 | | | Not run | | |
| HT-21 | | | Not run | | |
| HT-22 | | | Not run | | |
| HT-23 | | | Not run | | |
| HT-24 | | | Not run | | |
| HT-25 | | | Not run | | |
