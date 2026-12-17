# Manual test coverage

This page is a reference. It records why the manual tests exist, what each test settles, which tests are retired, and what no hand test covers. To run the tests, use [Run the manual tests](../how-to/run-manual-tests.md). For terms, see the [Glossary](../glossary.md).

## Scope

The manual tests cover only what changed after the spike and what a hand test can check in the real app. The spike is the build with the git tag `spike-final`. Every spike test passed on desktop and on tablet (2026-12-14 to 2026-12-17). The spike protocol is `git show spike-final:docs/spike-testing.md`.

A hand test stays when two conditions hold. The code that it checks changed since the spike, and the unit tests cannot reach it in the real app. A hand test also stays when a failure loses data.

The build under test has source equal to commit `520824d` or a later commit. It holds the saved tray log and the fix for a dead click after you turn the plugin on in **Settings** (backlog item B13).

## Result on 2026-12-17

HT-03 (desktop) and HT-22 (tablet) passed on 2026-12-17, on the build from current `main`. The user accepted TRY-02 (the saved tray log). No hand test is open.

## Active tests

| Test | Priority | Gates | Why |
|---|---|---|---|
| HT-03 | A | Acceptance of TRY-02 on desktop | A failure means the tray log or the setting is lost. The likely fix is a bug fix, not a new data model. |
| HT-22 | A | Acceptance of TRY-02 on the tablet | The tablet uses the same save code. A failure only on the tablet is a defect in timing or in the way you close the app. |

A test gates a requirement when the maintainer does not accept the requirement until the test passes. A gate does not stop other work.

## Blocking

No hand test blocks development. A test would block when a failure changes the design or the data model of the next development step.

One case can do this. If Obsidian Sync overwrites `data.json` in HT-22, the plugin stores the tray log in a way that does not work. Tell the maintainer before the tray work starts. This case is conditional. It is not a failure of a step.

The saved tray log has no shape version. Removing the repeated formula line (backlog item B1) may change the stored lines. Backlog item B15 holds this decision. No hand test settles it.

## Features that are not built

Do not report these as failures.

- A **Roll** button in the tray.
- A list of example formulas.
- A click on a tray entry to roll it again.
- A **Clear** button in the tray input.
- A control that clears the tray log.

The tray input keeps its text after a typed roll. A tray entry shows its formula twice: in the entry header and in the first calculation line. These are known faults (backlog item B1).

## What changed since the spike

| Area | Changed since the spike? | Hand test |
|---|---|---|
| Reading view click | The listeners moved to the main window (fix `520824d`). Recognition did not change. | Click guide run. HT-03 step 29 and HT-22 step 31 click after a restart. |
| Live Preview marks, clicks and command | No. Telemetry only was removed. | None |
| Tables and stat blocks | No. | None |
| Keyboard | The key logic did not change. The keydown listener uses the same code as the click listener. | None |
| Tray fill and focus | No. | None |
| Tray log | New. The log is saved in `data.json` and restored at start. | HT-03, HT-22 |
| Notices | The tablet now shows Obsidian's own pile (spike test T70). Desktop did not change. | None |
| Touch on a tablet | The tap logic did not change. | One tap in HT-22 |
| Settings | Two settings were removed. The setting **Notification duration** now saves with the tray log. | HT-03, HT-22 |
| Restart | New. `data.json` holds the tray log. | HT-03, HT-22 |

## What each result settles

| Test | A pass settles | A fail leads to |
|---|---|---|
| HT-03 | The typed roll, the tray log with its calculation lines, and the setting survive a desktop restart. A click rolls after the restart. TRY-02 is accepted on desktop. | A bug report. TRY-02 is not accepted. The tray input work can continue. |
| HT-22 | The new build loads on the tablet. A tap rolls. The tray log with its calculation lines and the setting survive a tablet restart. TRY-02 is accepted on the tablet. | A bug report. TRY-02 is not accepted on the tablet. If Obsidian Sync overwrote `data.json`, tell the maintainer before the tray work starts. |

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

Steps that were cut inside HT-22:

| Old steps | Reason |
|---|---|
| Type `15d12+75`, tap the dice line, look at all dice | `src/ui/tray-render.ts` did not change. The unit tests in `test/ui/tray-render.test.ts` cover the drawing. Test it again when the tray entry changes. |
| Type `2d20kh1`, look at the struck die | Same reason. |
| Type `1d1+3` and compare the entries before and after the restart | The tapped `1d20+9` entry is the restart marker. HT-03 keeps the typed roll on desktop. |

Bring these tests back when the tray work (backlog items B1 to B5) changes `src/ui/tray-view.ts` or `src/ui/tray-render.ts`. HT-09 and the typed-roll steps guard those files.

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
| The minimum Obsidian version | The type definitions. No older build is available. |
| The tray features that follow (the example list, the click on a tray entry, the **Clear** button) | Not built. Write the hand tests when they are built. |

## Evidence of earlier runs

| Run | Date | Build | Result |
|---|---|---|---|
| Pilot HT-01 to HT-05 | Not recorded | `0.1.0`, HEAD `03d127e` plus uncommitted changes. What the user installed is not confirmed. | HT-01, HT-03, HT-04 passed. HT-02 failed, then passed after a reload (cause: B13). |
| Click guide | 2026-12-17 | Desktop, source equal to commit `520824d` or later. The Obsidian version was not recorded. | All steps passed except step 12 (Tab, backlog item B14). The guide has no per-step ledger. |

## How the protocol was cut

The protocol had 20 active tests and 81 minutes before the cut. It has 2 active tests and about 20 to 25 minutes now. These rules shaped the result.

1. A sentinel entry marks the top of the tray log before the first roll. The tray log persists, so its length never says how many rolls you made.
2. A failure of one test does not stop the other tests. A dead click cannot corrupt the data-loss checks.
3. The Environment column of the ledger holds the build ID. A test runs again when the build ID differs from the build ID of the passed run.
4. The version `0.1.0` is the same for every build. Deleting the plugin folder before an install lowers the risk of an old build.

The full history of the edits is in the [revision record](test-protocol-revisions.md).
