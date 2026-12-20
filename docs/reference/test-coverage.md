# Manual test coverage

This page is a reference. It records why the manual tests exist, what each test settles, which tests are retired, and what no hand test covers. To run the tests, use [Run the manual tests](../how-to/run-manual-tests.md). For terms, see the [Glossary](../glossary.md).

## Scope

The manual tests cover only what changed after the spike and what a hand test can check in the real app. The spike is the build with the git tag `spike-final`. Every spike test passed on desktop and on tablet (2026-12-14 to 2026-12-17). The spike protocol is `git show spike-final:docs/spike-testing.md`.

A hand test stays when two conditions hold. The code that it checks changed since the spike, and the unit tests cannot reach it in the real app. A hand test also stays when a failure loses data.

The build under test of HT-34 and HT-35 has source equal to commit `10fe72a` or a later commit. It holds these changes:

- The tray input as Obsidian's search box (backlog item B16).
- The fixed input row (B17).
- The calculation lines (B18).
- The division that rounds down (B19, Q44).
- The Search pane DOM with **Roll** inside the box (B20).
- The styling decisions of 2026-12-17 (B20): the class `global-search-input-container`, no view padding, and the interface font on the log entries.
- The example list of 22 rows, ordered by die size and count (B3, user decision of 2026-12-17). The row `2d6*10` follows `2d6×10`. It replaces the progressive list of 7 rows.

Earlier commits `27e2904` and `3c855c7` held other rounding rules, `fd482f6` held no styling decisions, and `c95005a` held the old example list, so use `10fe72a` or later. The build under test of HT-30 and HT-31 had source equal to commit `e239cc6` or a later commit. It held the tray features B1 to B5. The build under test of HT-03 and HT-22 had source equal to commit `520824d` or a later commit. It held the saved tray log and the fix for a dead click after you turn the plugin on in **Settings** (backlog item B13).

## Result on 2026-12-17

HT-03 (desktop) and HT-22 (tablet) passed on 2026-12-17, on the build from current `main`. The user accepted TRY-02 (the saved tray log). HT-30 (desktop) and HT-31 (tablet) passed on the same day. The user accepted the example list as built. HT-33 will not run. The user chose `1.16.0` as `minAppVersion` (decision O6). HT-34 and HT-35 are new and not run. They are the open hand tests. HT-32 was planned and retired before any run (see Retired tests).

HT-03 and HT-22 are not run again for the tray features. The diff `git diff 909cfd8..HEAD -- src` lists four files: `src/ui/example-suggest.ts`, `src/ui/examples.ts`, `src/ui/tray-render.ts` and `src/ui/tray-view.ts`. It lists no file that saves or loads the tray log (`data-store.ts`, `history-codec.ts`, `history.ts`, `main.ts`). The saved lines are unchanged (backlog item B15). The one change in drawing a restored entry is that the formula line does not show. A unit test in `test/roll/history-codec.test.ts` loads an entry that was saved with the formula line and checks that the formula shows once.

The change of 2026-12-17 (B16 to B18) does not alter the saved shape either. A reduction line has the saved kind `sum`. The unit tests in `test/roll/history-codec.test.ts` still pass. So HT-03 and HT-22 are not run again.

## Active tests

| Test | Rank | Priority | Minutes (estimate) | Gates | Blocks development | Blocks release |
|---|---|---|---|---|---|---|
| HT-34 | 1 | A | 10 | The look of the native search box in the tray (B16), the example list on the new input element, with its first rows, its last row, its order and the filter by hint text (B3), the fixed input row (B17), the new calculation line and the rounded-down result (B18, B19), **Roll** inside the box, the order of **Roll** and the circle, no text under **Roll**, no double indent and the interface font of the log entries (B20) | No | Yes |
| HT-35 | 2 | A | 7 | The tap on the circle with an X, the tap on **Roll** inside the box, the fixed input row by touch, the order of **Roll** and the circle, no double indent and the interface font (B16, B17, B20) | No | Yes |

Carried tests, passed on 2026-12-17: HT-03 (priority A) gates TRY-02 on desktop. HT-22 (priority A) gates TRY-02 on the tablet. HT-30 and HT-31 (priority A) gated the tray features B1 to B5. The steps of HT-30 and HT-31 are replaced by HT-34 and HT-35, because the tray input is a different element now.

A test gates a requirement when the maintainer does not accept the requirement until the test passes. A gate does not stop other work.

## Blocking

No hand test blocks development. A test would block when a failure changes the design or the data model of the next development step. The next development step is M4 (the corpus, the recogniser and the real-vault dry run). M4 works on the recogniser and a script, not on the tray code. The retired build plan said that M4 follows M3 for the unit work. An open hand test does not stop it. This is INFERRED from the headings and the dependency line of that plan. The milestones are in the [plan](../specs/dice-roller/plan.md).

Two tests block the release (M5). The tray input is the control that a user meets first in the tray. A release in which the input has no usable clear button on the tablet, or in which the example list no longer opens, is not ready. The first run of the tray input on the real app is HT-34. The first run by touch is HT-35.

One failure of HT-34 can change the design. If the native example list does not open on the search input, the user decides what follows. The requirements say not to build a custom list without asking. This failure blocks the example list. It does not block other work.

If the native circle with an X is too small for a tap (HT-35), the user decides between the native size and a custom button. The user principle is to prefer native features, so a custom button needs the user's word.

The saved tray log has no shape version. Backlog item B15 holds the decision: no version now, and add one in the change that first alters the saved shape.

## Features that are not built

Do not report this as a failure: the tray has no control that clears the tray log.

## What changed since the spike

| Area | Changed since the spike? | Hand test |
|---|---|---|
| Reading view click | The listeners moved to the main window (fix `520824d`). Recognition did not change. | Click guide run. HT-03 step 29 and HT-22 step 31 click after a restart. |
| Live Preview marks, clicks and command | No. Telemetry only was removed. | None |
| Tables and stat blocks | No. | None |
| Keyboard | The key logic of a note formula did not change. **Roll** is a `div` now, so it has its own Enter and Space keys (B20). Unit tests in `test/ui/tray-view.test.ts` cover them. The focus outline of **Roll** is UNVERIFIED. | None |
| Tray fill and focus | The fill and focus code did not change. | HT-34 step 23 (a click on a log entry fills the input) |
| Tray input | New and changed. The input is Obsidian's search box (B16). The circle with an X is inside the box. The **Roll** button is inside the box too, as a right decorator (B20). The example list and the clear after a typed roll are as before. | HT-34, HT-35. Earlier: HT-30, HT-31 (passed). |
| Tray layout | New. The input row stays at the top. Only the log scrolls (B17). The DOM follows the Search pane, so Obsidian's own style draws the row, the box and the log area (B20). | HT-34 steps 28 to 32, 34 and 36, HT-35 steps 15 to 19 |
| Calculation lines | New. A reduction line shows each reduced group (B18). A division rounds down at the division. Other fractions round half up (B19, Q44, Q40). | HT-34 steps 21 and 22. The unit tests in `test/core/evaluate.test.ts` cover the values. |
| Tray log entry | New. A click on an entry refills the input. The formula shows once. The entry has the class `search-result` (B20). | HT-34 step 23, HT-35 step 18 |
| Obsidian version | New. The manifest names `1.16.0`. No older build was run. | None. The user retired HT-33. |
| Tray log | New. The log is saved in `data.json` and restored at start. | HT-03, HT-22 |
| Notices | The tablet now shows Obsidian's own pile (spike test T70). Desktop did not change. | None |
| Touch on a tablet | The tap logic on a note formula did not change. The tray input and the log entry are new touch targets. | One tap in HT-22. HT-35 for the new targets. |
| Settings | Two settings were removed. The setting **Notification duration** now saves with the tray log. | HT-03, HT-22 |
| Restart | New. `data.json` holds the tray log. | HT-03, HT-22 |

## What each result settles

| Test | A pass settles | A fail leads to |
|---|---|---|
| HT-03 | The typed roll, the tray log with its calculation lines, and the setting survive a desktop restart. A click rolls after the restart. TRY-02 is accepted on desktop. | A bug report. TRY-02 is not accepted. The tray input work can continue. |
| HT-22 | The new build loads on the tablet. A tap rolls. The tray log with its calculation lines and the setting survive a tablet restart. TRY-02 is accepted on the tablet. | A bug report. TRY-02 is not accepted on the tablet. If Obsidian Sync overwrote `data.json`, tell the maintainer before the tray work starts. |
| HT-30 (passed) | The native example list opens on focus and starts with the row `d20`. A mouse click chooses a row. A typed roll works with the list open. A note click leaves the list closed. B2 and B3 are accepted on desktop. | Not applicable. The test passed. |
| HT-31 (passed) | The list shows and a tap chooses a row on the tablet. **Roll** rolls and empties the input. A tap on a log entry puts its formula in the input and rolls nothing. B2, B3 and B4 are accepted on the tablet. | Not applicable. The test passed. |
| HT-34 | The tray input looks like the Search pane input. The circle with an X sits inside the box and shows only while the input holds text, also after a click on a log entry. **Roll** sits inside the box, left of the circle while text is present and at the right edge with an empty input. The log entries have no double indent, and a long formula does not run under **Roll**. The entries use the interface font at the nav item size. The example list still opens on the new input element. It starts with `d20` and `1d2`, ends with `8d8+16`, and keeps its order when you filter it by formula text or by hint text (`advantage` gives `2d20kh` then `2d20kl`). The input row stays in view while the log scrolls. The new calculation line `N/2` shows and the result is N divided by 2, rounded down. B16 to B19 are accepted on desktop. | A bug report with the step. A circle outside the box or of another look gives a style question. A failure at step 34, 36, 37 or 38 gives a bug in the plugin styles. A list that does not open gives a design question for the user. |
| HT-35 | One tap on the circle with an X clears the input on the tablet. The input row stays in view while the log scrolls by touch. A tap on **Roll** inside the box rolls once. A tap on a log entry shows its formula in the input. The entries have no double indent and use the interface font. B16, B17 and B20 are accepted on the tablet. | A bug report with the step and the number of taps. A circle that needs many taps gives a design question for the user. |

## Trace table

| Requirement | Tests | Question that the tests answer |
|---|---|---|
| PE-02 | HT-03 | Does a click roll after a restart? |
| RES-01 | HT-22, HT-30 | Does one tap roll once and show a notice? Does a note click leave the example list closed? |
| RES-03 | HT-03, HT-22 | Does the notice show the total? |
| RES-04 | HT-34 | Does the log show the reduced group, then the result? |
| RES-07 | HT-03, HT-22 | Does the setting **Notification duration** survive a restart? |
| INT-01 | HT-22 | Does one tap roll once? |
| TRY-01 | HT-03, HT-30, HT-31, HT-34, HT-35 | Does the tray roll a typed formula? Does the example list open on focus? Does the circle with an X sit inside the box and clear it? Does the input row stay in view? |
| TRY-02 | HT-03, HT-22 | Does the tray log, with its calculation lines, survive a restart? |
| TRY-03 | HT-31, HT-34, HT-35 | Does a click or tap on a log entry put its formula in the input, where you can see it? |
| TRY-04 | HT-30 | Does a note click put a partial formula in the input without focus? |
| ENV-02 | HT-22, HT-31, HT-35 | Does the build work by touch on a tablet? |

## Retired tests

A retired test keeps its ID. An ID is never reused. The steps of a retired test are not in the how-to guide. To bring a test back, read its steps with `git show 6239936:docs/spike-testing.md`. That commit holds the steps of HT-02 to HT-04, HT-06 to HT-09, HT-11 to HT-16, HT-19 to HT-25 and the older form of HT-22. HT-01, HT-05, HT-10, HT-17 and HT-18 have no steps in that commit, because they were folded or retired before it. The steps of HT-30, HT-31 and HT-33 are in `git show 988f75e:docs/how-to/run-manual-tests.md`.

The cut of 2026-12-17 keeps only the tests that check changed code or a risk of data loss. The evidence is the diff `git diff spike-final..HEAD` of `src/`, `styles.css` and `manifest.json`.

| Test | Reason | Where the check went |
|---|---|---|
| HT-01 | Open the tray and roll a typed formula. Duplicate. HT-03 steps 5, 6 and 12 hold the typed roll. The unit tests in `test/ui/tray-view.test.ts` cover it. The pilot passed it. | HT-03 |
| HT-02 | Click a formula in Reading view after you turn the plugin on in **Settings**. Retired 2026-12-17. The user ran the [click guide](../how-to/verify-click-after-turning-plugin-on.md) on desktop on 2026-12-17. All steps passed except the Tab step. The run covers the same path. HT-03 step 29 and HT-22 step 31 click after a restart. | Click guide, HT-03, HT-22 |
| HT-04 | Tap a formula with the tray closed. The pilot passed it on the tablet. The tap code and the fill code did not change since the spike (T59, T60, T73). | HT-22 |
| HT-05 | Click a formula after you turn the plugin on again. The click guide runs the trigger. The unit tests in `test/plugin-first-run.test.ts` cover the turn-off. | Click guide |
| HT-06 | Roll different text shapes in Reading view. The wrapping code did not change. The spike walked every section (T02 to T22). The recogniser changed on 2026-12-18 (REC-01, REC-13, REC-14). The 133-case corpus and the tests in `test/recognise/` now pin the text shapes, and the vault dry run found 0 evaluation failures. | Click guide |
| HT-07 | Text that must not roll in Reading view. Priority C. The recogniser changed on 2026-12-18 (REC-01, REC-13, REC-14). The no-roll cases of the corpus and the unit tests in `test/recognise/` now pin the text that must not roll. A failure only offers an extra roll (PE-08). | None |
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
| HT-32 | Tap a tray log entry and swipe on the log, on the tablet. Retired 2026-12-17 before any run, on review. The tap repeats the unit test of the click. A swipe makes no click event in a browser, so the swipe step could not differ from the unit test. | HT-35 step 18 |
| HT-33 | Load the plugin in Obsidian 1.13.0. Retired 2026-12-17 before any run. The user will not run it and chose `1.16.0` as `minAppVersion` (decision O6). The risk stays: no build older than 1.16.0 was tested, and the manifest forbids it. | None |

Passed tests whose steps were replaced:

| Test | Reason |
|---|---|
| HT-30 | Passed 2026-12-17. The tray input is a different element now (B16), so HT-34 repeats its checks that the new element can break: the example list, the typed roll and the clear. |
| HT-31 | Passed 2026-12-17. HT-35 repeats the touch checks that the new element can break. |

Steps that were cut inside HT-22:

| Old steps | Reason |
|---|---|
| Type `15d12+75`, tap the dice line, look at all dice | `src/ui/tray-render.ts` did not change. The unit tests in `test/ui/tray-render.test.ts` cover the drawing. Test it again when the tray entry changes. |
| Type `2d20kh1`, look at the struck die | Same reason. |
| Type `1d1+3` and compare the entries before and after the restart | The tapped `1d20+9` entry is the restart marker. HT-03 keeps the typed roll on desktop. |

## Why HT-34 and HT-35 exist

The unit tests of the tray use a mock of Obsidian. The mock class `SearchComponent` in `test/mocks/obsidian.ts` builds the same elements that Obsidian builds: a container, an input and a clear button. It draws nothing and it has no layout. The mock class `AbstractInputSuggest` records that an instance is attached to the input and opens no list. The unit tests in `test/ui/tray-view.test.ts` cover the structure: the view holds the search row, the error line and the history container in that order. The clear button and **Roll** are inside the input container. **Roll** has the button role and Enter or Space rolls. The input row is outside the element that holds the log, and each entry has the class `search-result`. They cannot show how the real app draws it. A hand test stays only for a question that the mock cannot answer.

| Question | Why a unit test cannot answer it | Test |
|---|---|---|
| Does Obsidian's style draw the clear button as a circle with an X inside the input box, like the Search pane? | The style needs a real browser engine and the real style sheet. The unit tests read the structure only. The style rules were read in a copy of `app.css`. Nobody has seen the result in the tray. | HT-34 steps 3 to 11 |
| Does the circle with an X show and hide with the text, also when code sets the text (a click on a log entry, a roll)? | Obsidian's style hides the clear button while the placeholder shows (`:placeholder-shown`). happy-dom does not apply the style. This is INFERRED from the style rules. | HT-34 steps 20 and 24 |
| Does the native example list still open on focus of a search input? | The mock opens nothing. HT-30 passed on a text input. The input element is another one now. | HT-34 steps 7, 8 and 40, HT-35 step 2 |
| Does the example list show its first rows, its last row and its order in the real popover? | The unit tests check the list data and the filter. They do not show the popover or its scroll. The unit tests count the 22 rows, so no hand step counts them. | HT-34 steps 7, 41, 42 and 43 |
| Does the input row stay in view while the log scrolls, in the real view? | The scroll needs layout and the real height of the view. The unit tests check only that the input row is outside the log element. | HT-34 steps 28 to 32, HT-35 steps 15 to 19 |
| Does the tray have no double indent, and does no text run under **Roll**? | The class `global-search-input-container` and the rule that removes the view padding need layout. The rules were read in a copy of `app.css` of Obsidian 1.16.1, so the result is INFERRED. A unit test checks only the class. | HT-34 steps 34 and 36, HT-35 step 21 |
| Is **Roll** left of the circle with an X while text is present, and at the right edge with an empty input? | The position comes from Obsidian's style and needs layout. The user decided to accept this order. | HT-34 steps 6, 11 and 15, HT-35 steps 6 and 8 |
| Do the log entries use the interface font at the nav item size? | The font rule needs a real style engine. The variables exist in `app.css` of Obsidian 1.16.1. One variable, `--nav-item-weight`, is `inherit` there, so the weight is the inherited one. | HT-34 steps 37 and 38, HT-35 step 22 |
| Can you hit the circle with an X by touch? | The native width is 28 pixels. The size on a tablet is UNVERIFIED. | HT-35 step 7 |
| Does the tray draw the reduction line and the rounded-down result? | The unit tests in `test/core/evaluate.test.ts` cover the values. The tray draws the lines as it did before. Two steps show that the tray shows them. The risk is low. | HT-34 steps 21 and 22 |

## Rank of the new tests

The rank follows the method: the cost of a failure, times its likelihood, times the number of questions that the test answers, divided by the minutes. The likelihoods are estimates.

| Rank | Test | Cost if wrong | Likelihood | Questions | Minutes | Reason |
|---|---|---|---|---|---|---|
| 1 | HT-34 | Medium to high | Medium | 9 | 10 | The tray input is a different element, drawn by Obsidian's style, and nobody has seen it in the tray. Nine questions in 10 minutes. The list and the typed roll passed on the old input, so the likelihood of a fault there is lower. |
| 2 | HT-35 | Medium to high | Medium | 5 | 7 | The tablet is a first-class target (ENV-02). The native circle is 28 pixels wide. The scroll by touch next to the on-screen keyboard is not observed. |

Both tests run in a different sitting, so the rank sets only which fault you learn about first. Run HT-34 first. A fault there can change what HT-35 checks.

Why no test blocks development: see Blocking above.

## Checklist walk of the new tests

The author walked each new test against the ten items of the method (step G) on 2026-12-17. A walk by the author is not a fresh-eyes review. Nobody ran the tests in Obsidian, so the dry run is not done. A cell with "Pass" means that the author found no fault. A cell with a fault names it and the fix.

| Item | HT-34 | HT-35 |
|---|---|---|
| Ambiguous step | Pass. Step 21 names the third line under the header and gives its shape. Steps 1 and 2 give a fallback for the Search pane. Each step has one Expected line. | Pass. Step 18 names the lowest `1d4+1` entry, so older entries such as `1d20+9` cannot be the target. Each step has one Expected line. |
| Refers to something that does not exist | Open: the hotkey Ctrl+Shift+F and the left ribbon of the Search pane are UNVERIFIED. The test says so and gives a fallback. | Open: the hide key of the on-screen keyboard is UNVERIFIED. The test says so. |
| Out of order | Pass. The look checks come first, then the window gets smaller, then the roll and the scroll. | Pass. The log has entries after step 13. |
| Duplicate of another test or of a unit test | Pass. The unit tests check the structure. The test checks the look and the scroll. Steps 21 and 22 repeat the values of the unit tests on purpose: they show that the tray draws the lines. | Pass. |
| Leaves state behind | Pass. Cleanup restores the window and closes the Search pane. The log keeps new entries, as in any run. | Pass. Cleanup clears the input and closes the drawer. The log keeps new entries. |
| Unobservable expected result | Open: "the two circles look the same" is a judgement by eye. The test puts the two circles in view in turn, and the tester records what differs. | Pass. |
| Missing precondition | Pass. The log can hold older entries. The steps work with any log. | Pass. Same. No hardware keyboard. |
| Adds no information | Pass. Each of steps 3 to 11, 14, 20, 24, 28 to 32, 34 and 36 can fail. | Pass. Steps 7, 15, 16, 18 and 19 can fail. |
| Expected result cannot occur | Pass. The formula `(8d8 + 16) / 2` always has 8 dice, so the first line lists dice and the third line has the shape `N/2` with N from 24 to 80. The result is N divided by 2, rounded down, so 12 to 40. | Pass. `1d4+1` gives 2 to 5. |
| Console command or snippet not verified | Pass. No command. | Pass. |

Open items: the UNVERIFIED hotkey and ribbon of the Search pane in HT-34, the hide key in HT-35, and the judgement of the two circles. A fresh-eyes review and a first run close them.

Decided by the user on 2026-12-17: the log entries get the nav item font rule, not the tree classes. HT-34 steps 37 and 38 and HT-35 step 22 check the font. The steps added after the walk above (HT-34 steps 37 and 38, HT-35 steps 21 and 22) have had no walk and no run. The same holds for HT-34 steps 39 to 42 and the changed rows of HT-34 step 7 and HT-35 steps 4, 10, 11 and 18 (2026-12-17, example list by size).

Open point for the user: a plugin rule sets a semibold weight on the entry header. It overrides the weight of the entry rule for the header. HT-34 failure note 10 asks the tester to write down what the header looks like.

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
| The plugin in an Obsidian version older than 1.16.0 | The user retired HT-33 and set `minAppVersion` to `1.16.0`. No older build was run, on desktop or on the tablet. Residual risk that the user accepted. |
| The keyboard path of the circle with an X (Tab, then Enter or Space) | The unit test `Enter or Space on Clear does the same as a click` covers the key logic. Whether Tab reaches the native `div` in the real app is INFERRED from `tabindex="0"`. No hand test. |
| The keyboard path on a log entry (Tab, then Enter on the entry header) | The unit test `Enter on the entry head fills the input` covers the key logic. The Tab limit of backlog item B14 concerns formulas in a note with properties. Whether it reaches the tray is INFERRED to be no. No hand test. |
| The look of the example list on a narrow desktop sidebar | A judgement by eye with no pass or fail. |
| The tap on a calculation line that expands, inside a log entry | The unit test `a click on the expandable dice line expands it and does not refill` covers it in `test/ui/tray-view.test.ts`. A touch makes the same click event. This is INFERRED. |
| The values of a division in the tray, other than the one case in HT-34 | The unit tests in `test/core/evaluate.test.ts` cover 7/2, 5/2, (0-7)/2, 3/4, `5*0.5` and a comparison. A hand test adds no information. |
| The text that **Roll** shows as a tooltip on desktop | UNVERIFIED. A wrong name changes no behaviour. |

## Evidence of earlier runs

| Run | Date | Build | Result |
|---|---|---|---|
| Pilot HT-01 to HT-05 | Not recorded | `0.1.0`, HEAD `03d127e` plus uncommitted changes. What the user installed is not confirmed. | HT-01, HT-03, HT-04 passed. HT-02 failed, then passed after a reload (cause: B13). |
| Click guide | 2026-12-17 | Desktop, source equal to commit `520824d` or later. The Obsidian version was not recorded. | All steps passed except step 12 (Tab, backlog item B14). The guide has no per-step ledger. |
| HT-30, HT-31 | 2026-12-17 | Desktop and tablet, source equal to commit `e239cc6` or later. The Obsidian version was not recorded. | Passed (reported by the user). |

## How the protocol was cut

The protocol had 20 active tests and 81 minutes before the cut. The cut left 2 active tests and about 20 to 25 minutes. The tray feature tests of 2026-12-17 added 3 tests, and then the tray follow-ups of the same day replaced them with 2 tests and about 13 minutes. HT-03, HT-22, HT-30 and HT-31 stay passed. These rules shaped the result.

1. A sentinel entry marks the top of the tray log before the first roll. The tray log persists, so its length never says how many rolls you made.
2. A failure of one test does not stop the other tests. A dead click cannot corrupt the data-loss checks.
3. The Environment column of the ledger holds the build ID. A test runs again when its steps changed or the code that it checks changed. A different build ID alone does not count.
4. The version `0.1.0` is the same for every build. Deleting the plugin folder before an install lowers the risk of an old build.

The full history of the edits is in git: `git log -- docs/reference/test-protocol-revisions.md`.
