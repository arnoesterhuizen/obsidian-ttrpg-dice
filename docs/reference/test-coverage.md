# Manual test coverage

This page is a reference. It records why the manual tests exist, what each test settles, which tests are retired, and what no hand test covers. To run the tests, use [Run the manual tests](../how-to/run-manual-tests.md). For terms, see the [Glossary](../glossary.md).

## Scope

The manual tests cover only what changed after the spike and what a hand test can check in the real app. The spike is the build with the git tag `spike-final`. Every spike test passed on desktop and on tablet (2026-12-14 to 2026-12-17). The spike protocol is `git show spike-final:docs/spike-testing.md`.

A hand test stays when two conditions hold. The code that it checks changed since the spike, and the unit tests cannot reach it in the real app. A hand test also stays when a failure loses data.

The build under test of HT-30, HT-31 and HT-33 has source equal to commit `e239cc6` or a later commit. It holds the tray features B1 to B5: the example list, the **Roll** and **Clear** buttons, the clear after a typed roll, the click on a log entry and no repeated formula line. The build under test of HT-03 and HT-22 had source equal to commit `520824d` or a later commit. It held the saved tray log and the fix for a dead click after you turn the plugin on in **Settings** (backlog item B13).

## Result on 2026-12-17

HT-03 (desktop) and HT-22 (tablet) passed on 2026-12-17, on the build from current `main`. The user accepted TRY-02 (the saved tray log). HT-30, HT-31 and HT-33 are new and not run. They are the open hand tests. HT-32 was planned and retired before any run (see Retired tests).

HT-03 and HT-22 are not run again for the tray features. The diff `git diff 909cfd8..HEAD -- src` lists four files: `src/ui/example-suggest.ts`, `src/ui/examples.ts`, `src/ui/tray-render.ts` and `src/ui/tray-view.ts`. It lists no file that saves or loads the tray log (`data-store.ts`, `history-codec.ts`, `history.ts`, `main.ts`). The saved lines are unchanged (backlog item B15). The one change in drawing a restored entry is that the formula line does not show. A unit test in `test/roll/history-codec.test.ts` loads an entry that was saved with the formula line and checks that the formula shows once.

## Active tests

| Test | Rank | Priority | Minutes (estimate) | Gates | Blocks development | Blocks release |
|---|---|---|---|---|---|---|
| HT-30 | 1 | A | 5 | Acceptance of the example list (B3) and of the typed roll with the list open (TRY-01) | No | Yes |
| HT-31 | 2 | A | 6 | Acceptance of the **Roll** and **Clear** buttons (B2) and of the click on a log entry (B4, TRY-03) by touch | No | Yes |
| HT-33 | 3 | B | 17 | The value `1.13.0` of `minAppVersion` (decision O6) | No | Yes |

Carried tests, passed on 2026-12-17: HT-03 (priority A) gates TRY-02 on desktop. HT-22 (priority A) gates TRY-02 on the tablet.

A test gates a requirement when the maintainer does not accept the requirement until the test passes. A gate does not stop other work.

## Blocking

No hand test blocks development. A test would block when a failure changes the design or the data model of the next development step. The next development step is M4 (the corpus, the recogniser and the real-vault dry run). M4 works on the recogniser and a script, not on the tray code. The build plan says that M4 follows M3 for the unit work. An open hand test does not stop it. This is INFERRED from the headings and the dependency line of `docs/product-build-plan.md`.

Three tests block the release (M5). HT-30 and HT-31 cover the two features that a user meets first in the tray. A release with an example list that does not open, or with a **Roll** button that does nothing on the tablet, is not ready. HT-33 decides if the plugin loads in the lowest Obsidian version that the manifest allows. A failure there changes `manifest.json`, which the catalog reads.

One failure of HT-30 can change the design of a feature. If the native list does not open on focus, the user decides what follows. The requirements say not to build a custom list without asking. This failure blocks the example list. It does not block other work.

One case can change the data model. If Obsidian Sync overwrites `data.json` in HT-22, the plugin stores the tray log in a way that does not work. HT-22 has passed. Tell the maintainer if a Sync overwrite shows in a later run.

The saved tray log has no shape version. Backlog item B15 holds the decision: no version now, and add one in the change that first alters the saved shape.

## Features that are not built

Do not report this as a failure: the tray has no control that clears the tray log.

The tray features B1 to B5 are built. They had unit tests only until HT-30, HT-31 and HT-33.

## What changed since the spike

| Area | Changed since the spike? | Hand test |
|---|---|---|
| Reading view click | The listeners moved to the main window (fix `520824d`). Recognition did not change. | Click guide run. HT-03 step 29 and HT-22 step 31 click after a restart. |
| Live Preview marks, clicks and command | No. Telemetry only was removed. | None |
| Tables and stat blocks | No. | None |
| Keyboard | The key logic did not change. The keydown listener uses the same code as the click listener. | None |
| Tray fill and focus | The fill and focus code did not change. The input now sits in a row with two buttons and opens a native list on focus. | HT-30 step 11 and 12 (a note click fills the input and opens no list) |
| Tray input | New. The **Roll** and **Clear** buttons, the example list and the clear after a typed roll. | HT-30, HT-31 |
| Tray log entry | New. A click on an entry refills the input. The formula shows once. | HT-31 step 12 |
| Obsidian version | New. The manifest names `1.13.0`. No older build was run. | HT-33 |
| Tray log | New. The log is saved in `data.json` and restored at start. | HT-03, HT-22 |
| Notices | The tablet now shows Obsidian's own pile (spike test T70). Desktop did not change. | None |
| Touch on a tablet | The tap logic on a note formula did not change. The tray input and the log entry are new touch targets. | One tap in HT-22. HT-31 for the new targets. |
| Settings | Two settings were removed. The setting **Notification duration** now saves with the tray log. | HT-03, HT-22 |
| Restart | New. `data.json` holds the tray log. | HT-03, HT-22 |

## What each result settles

| Test | A pass settles | A fail leads to |
|---|---|---|
| HT-03 | The typed roll, the tray log with its calculation lines, and the setting survive a desktop restart. A click rolls after the restart. TRY-02 is accepted on desktop. | A bug report. TRY-02 is not accepted. The tray input work can continue. |
| HT-22 | The new build loads on the tablet. A tap rolls. The tray log with its calculation lines and the setting survive a tablet restart. TRY-02 is accepted on the tablet. | A bug report. TRY-02 is not accepted on the tablet. If Obsidian Sync overwrote `data.json`, tell the maintainer before the tray work starts. |
| HT-30 | The native example list opens on focus and starts with the row `d20`. A mouse click chooses a row. **Clear** and **Roll** show and **Clear** works. A typed roll works with the list open. A note click leaves the list closed. B2 and B3 are accepted on desktop. | A bug report. If the list does not open on focus, the user decides what follows. If Enter does not roll, the key handling of the input changes. |
| HT-31 | The list shows and a tap chooses a row on the tablet. **Roll** rolls and empties the input. **Clear** empties it and rolls nothing. A tap on a log entry puts its formula in the input and rolls nothing. B2, B3 and B4 are accepted on the tablet. | A bug report with the step and the number of taps. A hidden list or a small button gives a design question for the user. |
| HT-33 | The plugin loads in Obsidian 1.13.0 and the main paths work. `minAppVersion` stays `1.13.0`. | The maintainer raises `minAppVersion` to the lowest version that works (decision O6) and repeats the test. |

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

## Why HT-33 moves app files

This is INFERRED and not observed. A newer file `obsidian-*.asar` in the folder `%APPDATA%\obsidian` can stay after an installer of an older version, and Obsidian can load that file. Then the version in step 26 of HT-33 does not show `1.13.0`. Steps 18 to 21 of HT-33 move such files to a scratch folder, so that nothing is deleted.

## Retired tests

A retired test keeps its ID. An ID is never reused. The steps of a retired test are not in the how-to guide. To bring a test back, read its steps with `git show 6239936:docs/spike-testing.md`. That commit holds the steps of HT-02 to HT-04, HT-06 to HT-09, HT-11 to HT-16, HT-19 to HT-25 and the older form of HT-22. HT-01, HT-05, HT-10, HT-17 and HT-18 have no steps in that commit, because they were folded or retired before it.

The cut of 2026-12-17 keeps only the tests that check changed code or a risk of data loss. The evidence is the diff `git diff spike-final..HEAD` of `src/`, `styles.css` and `manifest.json`.

| Test | Reason | Where the check went |
|---|---|---|
| HT-01 | Open the tray and roll a typed formula. Duplicate. HT-03 steps 5, 6 and 12 hold the typed roll. The unit tests in `test/ui/tray-view.test.ts` cover it. The pilot passed it. | HT-03 |
| HT-02 | Click a formula in Reading view after you turn the plugin on in **Settings**. Retired 2026-12-17. The user ran the [click guide](../how-to/verify-click-after-turning-plugin-on.md) on desktop on 2026-12-17. All steps passed except the Tab step. The run covers the same path. HT-03 step 29 and HT-22 step 31 click after a restart. | Click guide, HT-03, HT-22 |
| HT-04 | Tap a formula with the tray closed. The pilot passed it on the tablet. The tap code and the fill code did not change since the spike (T59, T60, T73). | HT-22 |
| HT-05 | Click a formula after you turn the plugin on again. The click guide runs the trigger. The unit tests in `test/plugin-first-run.test.ts` cover the turn-off. | Click guide |
| HT-06 | Roll different text shapes in Reading view. The recogniser and the wrapping code did not change. The spike walked every section (T02 to T22). | Click guide |
| HT-07 | Text that must not roll in Reading view. Priority C. The recogniser did not change. A failure only offers an extra roll. | None |
| HT-08 | Roll in tables and stat blocks in Reading view. The table-cell path did not change (T30 to T38, T78). | None |
| HT-09 | Fill the tray with an unfinished formula. `src/roll/pending.ts` and `src/ui/open-tray.ts` did not change (T40, T41, T73). | None |
| HT-10 | Roll with the keyboard. Step 4 cannot pass in a note that has properties. The cause is not proven. It is most likely native Obsidian behaviour (backlog item B14). The user accepted this limit on 2026-12-17. | None |
| HT-11 | Marks in Live Preview and Source mode. The mark logic did not change (T23, T29, T77, T78). | None |
| HT-12 | Click, select and edit in Live Preview. The code lost only the enabled check and the log call (T24, T25). | None |
| HT-13 | Click in tables and callouts in Live Preview. The guard against a double roll did not change (T32, T38, T78). | None |
| HT-14 | Run the command **Roll formula at cursor**. Priority C. The unit tests in `test/live-preview/roll-at-cursor.test.ts` cover it (T46). | None |
| HT-15 | Change the notification duration. The control did not change. HT-03 steps 7 to 9 and 27 check the save (T44). | HT-03 |
| HT-16 | Roll in a pop-out window. Priority C. The listener for a new pop-out window did not change (T51). A pop-out window that is open when you turn the plugin on has no hand test. | None |
| HT-17 | Scroll the long note. A stall is judged by eye, so a result leads to no clear action. | None |
| HT-18 | Type a roll and open all dice. Duplicate of the typed roll in HT-22 and in the unit tests. | HT-22 |
| HT-19 | Touch gestures in Reading view. The click code did not change (T60). | None |
| HT-20 | Count how many taps hit a formula. Priority C. It had no pass or fail. | None |
| HT-21 | Touch in Live Preview. The code did not change (T59, T32). | None |
| HT-23 | Tap a formula on a phone. Priority C. The user rarely uses a phone. The code is the same as on the tablet. | None |
| HT-24 | Roll with the keyboard in a note with no properties. Priority C. The key logic did not change. | None |
| HT-25 | Open and scroll the largest note of your vault. Priority C. It had no pass or fail. | None |
| HT-32 | Tap a tray log entry and swipe on the log, on the tablet. Retired 2026-12-17 before any run, on review. The tap repeats the unit test of the click. A swipe makes no click event in a browser, so the swipe step could not differ from the unit test. | HT-31 step 12 |

Steps that were cut inside HT-22:

| Old steps | Reason |
|---|---|
| Type `15d12+75`, tap the dice line, look at all dice | `src/ui/tray-render.ts` did not change. The unit tests in `test/ui/tray-render.test.ts` cover the drawing. Test it again when the tray entry changes. |
| Type `2d20kh1`, look at the struck die | Same reason. |
| Type `1d1+3` and compare the entries before and after the restart | The tapped `1d20+9` entry is the restart marker. HT-03 keeps the typed roll on desktop. |

The tray work (backlog items B1 to B5) changed `src/ui/tray-view.ts` and `src/ui/tray-render.ts`. HT-30 and HT-31 cover those changes. HT-09 stays retired. Steps 11 and 12 of HT-30 check the one part of it that the new tray code can break: a note click fills the input and does not focus it. The cut steps of HT-22 that draw a dice line stay out. `renderTraceLine` changed only in its click handler, and the unit tests in `test/ui/tray-render.test.ts` cover the handler.

## Why HT-30, HT-31 and HT-33 exist

The unit tests of the tray features use a mock of Obsidian. The mock class `AbstractInputSuggest` in `test/mocks/obsidian.ts` records that an instance is attached to the input. It does not open a list, handle Enter or react to a touch. The unit tests in `test/ui/tray-view.test.ts` and `test/ui/examples.test.ts` cover the logic: the examples, the filter, the buttons, the clear after a roll and the log click. They cannot show how the real app behaves. A hand test stays only for a question that the mock cannot answer.

| Question | Why a unit test cannot answer it | Test |
|---|---|---|
| Does the native list open on focus of an empty input? | The mock opens nothing. The code comment and the requirements label this UNVERIFIED. | HT-30 step 3 |
| Does the list stay closed on a note click? | Only a real focus event opens the native list. The unit test checks that the input has no focus. | HT-30 steps 11 and 12 |
| Does Enter roll the typed formula while the native list is open? | The real list can take the Enter key for the selected row. The mock has no key handling. This is INFERRED from how a native suggest list behaves and is not observed. | HT-30 step 9 |
| Do **Clear** and **Roll** show and hide with the real style? | The style `.clickable-icon[hidden]` needs a real browser engine. The unit tests read the `hidden` attribute only. | HT-30 steps 6 and 7 |
| Does a tap choose a row of the native list on a tablet? | A touch can end the focus of the input before the tap reaches the row. This is INFERRED and not observed. | HT-31 steps 4 and 9 |
| Can you hit each button by touch? | The size depends on the real style and screen. The requirements label it UNVERIFIED. | HT-31 steps 5 and 13 |
| Does a tap on a log entry refill the input on a tablet? | The unit test sends one click. The tap is the same event, so the risk is low. The tablet is already set up for the other steps, so the check costs one step in HT-31. | HT-31 step 12 |
| Does the plugin load in Obsidian 1.13.0? | The type definitions are 1.16.0. No test runs an older Obsidian. | HT-33 |

## Rank of the new tests

The rank follows the method: the cost of a failure, times its likelihood, times the number of questions that the test answers, divided by the minutes. The likelihoods are estimates.

| Rank | Test | Cost if wrong | Likelihood | Questions | Minutes | Reason |
|---|---|---|---|---|---|---|
| 1 | HT-30 | High | Medium | 4 | 5 | The example list is the visible new feature, and its core behaviour is UNVERIFIED in the code comments. Four questions in 5 minutes. |
| 2 | HT-31 | Medium to high | Medium | 4 | 6 | The tablet is a first-class target (ENV-02). Touch on a native list is not observed. The tap on a log entry is one added step. |
| 3 | HT-33 | High | Low | 1 | 17 | A failure changes the manifest. The 17 minutes include the download, the install of an older Obsidian and the move of newer app files. |

HT-33 has the lowest rank for each minute. It stays because the user asked for it and decision O6 requires it. Do it last, because it replaces your installed Obsidian.

Why no test blocks development: see Blocking above.

## Checklist walk of the new tests

The author walked each new test against the ten items of the method (step G) on 2026-12-17. A walk by the author is not a fresh-eyes review. Nobody ran the tests in Obsidian, so the dry run is not done. The result of the walk is below. A cell with "Pass" means that the author found no fault. A cell with a fault names it and the fix.

| Item | HT-30 | HT-31 | HT-33 |
|---|---|---|---|
| Ambiguous step | Pass. Step 11 names the sentence that holds `DC 8`, because Section 6 has three of them. | Fault, fixed in text (fresh-eyes review): the wait for the notice came after a step that expects no notice, and **Clear** puts the focus in the input, so the list or the keyboard can cover the log. Step 6 now waits for the notice of step 5. Steps 10 and 11 close the list and the keyboard. **Clear** is now step 13, after the log tap in step 12. Step 10 held two instructions and is now two steps (second review). The buttons have icons only, so the steps name the icon. | Pass. Steps 11 to 14 name the page and the release. Each step holds one instruction. |
| Refers to something that does not exist | Fault, fixed in text: the names **Roll** and **Clear** show only as a tooltip. The test says so and marks it UNVERIFIED. | Fault, fixed in text: the test names the icons. | Open: the release page, the release `v1.13.0`, **Automatic updates**, the line of the version and the folder `%APPDATA%\obsidian` are UNVERIFIED. The test says so and tells the tester to write down the names. |
| Out of order | Pass. The order follows the path: open, type, choose, look, clear, roll, click a note. | Pass. The log entry exists after the roll in step 5. | Pass. The vault is made before the install. The files move after the installer and before the first start. |
| Duplicate of another test or of a unit test | Pass. Steps 4, 6, 7 and 9 repeat no unit test, because the mock has no list and no style. | Partial. Step 11 repeats the unit test of the click. It costs one step, because the tablet is set up. The standalone test HT-32 was retired for this reason. | Pass. |
| Leaves state behind | Pass. Cleanup clears the input. | Pass. Cleanup clears the input and closes the drawer. One more log entry stays. HT-03 and HT-22 use a sentinel entry, so it does no harm. | Open. The Obsidian version and the folder `%APPDATA%\obsidian` change. Cleanup moves the files back and installs the usual version again. |
| Unobservable expected result | Pass. Every result is on the screen. Step 12 reads the caret. | Pass. | Pass. |
| Missing precondition | Pass. | Fault, fixed: no hardware keyboard. | Fault, fixed: a vault with no Sync, so that the old Obsidian does not touch the Sync vault. Fault, fixed in text: a newer app file can stay in `%APPDATA%\obsidian`. Steps 18 to 21 move it. This is UNVERIFIED. |
| Adds no information | Pass. Steps 3, 9 and 11 can each fail. | Pass. A tap is not a click on a mouse, so steps 4, 5, 12 and 13 can fail. | Pass. |
| Expected result cannot occur | Fault, fixed in text (second review): the steps counted 7 rows, and a count depends on the window size and the on-screen keyboard. Step 3 now expects the first row `d20` and, after a scroll, the last row `1d20>=15` (`src/ui/examples.ts`). A change to the list breaks this. | Same as HT-30. Pass for step 12: the top entry has the formula `2d6+3` after step 5. | Open. Step 26 expects `1.13.0`. Steps 18 to 21 remove the main cause, an app file of a newer version. The cause is INFERRED. If the step still fails, the result is blocked and the tester writes down the version. |
| Console command or snippet not verified | Pass. No command. | Pass. | Pass. The `git` and `Get-FileHash` commands are in the install and skip steps, which the earlier runs used. The file names in `%APPDATA%\obsidian` are not verified on a clean machine. The tester writes them down in step 21. |

Open items: the UNVERIFIED names in HT-30 and HT-33, the first and last rows in HT-30 and HT-31, and the app file move in HT-33. A fresh-eyes review and a first run close them.

## Not tested by hand

| Question | Why there is no hand test |
|---|---|
| A pop-out window that is open when you turn the plugin on | New code in `src/features.ts` (`iterateAllLeaves`). No unit test reaches it. A failure is a dead click in that window. Residual risk. |
| The keydown listener on the main window | It uses the same code as the click listener. The unit tests cover the key logic, not the listener. This is INFERRED. |
| Tab reaches a formula in Reading view of a note that has properties | Known limit. The user accepted it on 2026-12-17. The cause is not proven. Spike test T45 passed in the same test note on 2026-12-14. The Obsidian version of that run is not recorded. The README lists the limit under **Known limits**. |
| Several notices at the same time | Obsidian draws its own notices. The spike tested the same behaviour (T70). |
| A damaged tray log file starts an empty tray | The unit tests cover it. The [roll history guide](../how-to/verify-roll-history-after-restart.md) holds the hand check. |
| A roll made less than 1 second before you close the app is saved | Not reliably testable by hand. HT-03 and HT-22 wait 5 seconds. This stays open. |
| Obsidian Sync copies `data.json` between devices | UNVERIFIED and out of scope. After a sync the desktop entries showed on the tablet (user report). Two-way edits are not tested. |
| A screen reader says the notice text | No screen reader is available. This stays open. |
| Two builds with the same version number look the same | Residual risk. The install step that deletes the old folder lowers it. The hash check shows only that two files are equal. |
| The minimum Obsidian version on the tablet | HT-33 runs on desktop only. No older build of the tablet app is available. The mobile app version that matches 1.13.0 is UNVERIFIED. Residual risk. |
| The **Roll** and **Clear** buttons and the click on a log entry with a mouse on desktop | The code and the style are the same as on the tablet. HT-30 clicks **Clear** and the example list. HT-31 runs the **Roll** button and the log click. The mouse path is the lowest risk. This is INFERRED. |
| The look of the example list on a narrow desktop sidebar | A judgement by eye with no pass or fail. HT-30 step 3 checks only the rows. |
| The tap on a calculation line that expands, inside a log entry | The unit test `a click on the expandable dice line expands it and does not refill` covers it in `test/ui/tray-view.test.ts`. A touch makes the same click event. This is INFERRED. |
| The keyboard path on a log entry (Tab, then Enter on the entry header) | The unit test `Enter on the entry head fills the input` covers the key logic. The Tab limit of backlog item B14 concerns formulas in a note with properties. Whether it reaches the tray is INFERRED to be no. No hand test. |
| The text that **Roll** and **Clear** show as a tooltip on desktop | UNVERIFIED. HT-30 notes it. A wrong name changes no behaviour. |

## Evidence of earlier runs

| Run | Date | Build | Result |
|---|---|---|---|
| Pilot HT-01 to HT-05 | Not recorded | `0.1.0`, HEAD `03d127e` plus uncommitted changes. What the user installed is not confirmed. | HT-01, HT-03, HT-04 passed. HT-02 failed, then passed after a reload (cause: B13). |
| Click guide | 2026-12-17 | Desktop, source equal to commit `520824d` or later. The Obsidian version was not recorded. | All steps passed except step 12 (Tab, backlog item B14). The guide has no per-step ledger. |

## How the protocol was cut

The protocol had 20 active tests and 81 minutes before the cut. The cut left 2 active tests and about 20 to 25 minutes. The tray feature tests of 2026-12-17 added 3 tests and about 28 minutes, and HT-03 and HT-22 stay passed. These rules shaped the result.

1. A sentinel entry marks the top of the tray log before the first roll. The tray log persists, so its length never says how many rolls you made.
2. A failure of one test does not stop the other tests. A dead click cannot corrupt the data-loss checks.
3. The Environment column of the ledger holds the build ID. A test runs again when its steps changed or the code that it checks changed. A different build ID alone does not count.
4. The version `0.1.0` is the same for every build. Deleting the plugin folder before an install lowers the risk of an old build.

The full history of the edits is in the [revision record](test-protocol-revisions.md).
