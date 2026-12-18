# Backlog

Items captured during manual testing. Each item names the requirement it touches; the requirements baseline (`dice-roller-requirements.md`) is updated when an item is accepted for work.

## Status (revision 15)

The user accepted B1 to B5 and B12 as requirements on 2026-12-17. Requirements revision 15 records them. The user then withdrew B12 on the same day (see the table). B1 to B5 are built and merged. HT-30 and HT-31 passed on 2026-12-17, so the example list (B3) is accepted as built. The user then asked for three follow-ups, B16 to B18, built on branch `ui-tweaks-trace-minver` and covered by unit tests. HT-34 and HT-35 check the look. B19 (a division rounds down, question Q44) is built too. B20 (the tray DOM matches the Search pane) is built on branch `tray-search-dom`. The six styling decisions of 2026-12-17 for B20 are built on branch `tray-styling`.

| # | Status | Requirement text in revision 15 |
|---|---|---|
| B1 | Built, unit tests only | RES-04 (no repeated formula in the tray log). The tray skips the formula line. The saved lines are unchanged. |
| B2 | Built, unit tests only | TRY-01 (**Roll** and **Clear** buttons). **Roll** was a `ButtonComponent`. B20 made it a `div` right decorator. |
| B3 | Built, unit tests only | TRY-01 (progressive example list, decision O3). Obsidian's `AbstractInputSuggest`. The list holds examples only. It does not repeat the history. The user decided on 2026-12-17 that the list is ordered by die size and count. This supersedes the progressive order of O3. The user added `2d6*10` on 2026-12-17, directly below `2d6×10`, because `×` is hard to type on a keyboard. Its hint is `Multiply with * (easier to type)`. Both formulas give a multiple of ten from 20 to 120. Final list (22 examples, approved by the user): `d20`, `1d2`, `1d3`, `1d4`, `1d4+1`, `1d6`, `1d8`, `1d10`, `1d12`, `1d20`, `1d20+5`, `1d20>=15`, `1d100`, `2d6`, `2d6×10`, `2d6*10`, `2d20kh`, `2d20kl`, `3d6`, `4d6dh`, `4d6dl`, `8d8+16`. |
| B4 | Built, unit tests only | TRY-03 (label [USER]). It works on the tray log only. |
| B5 | Built, unit tests only | TRY-01 (clear the input only after a successful typed roll, decision O2) |
| B12 | Withdrawn by the user, 2026-12-17 | None. Obsidian's own notice is used on every platform. |

The saved roll history (TRY-02, decision O1) is not a backlog item. The user accepted it on 2026-12-17: HT-03 (desktop) and HT-22 (tablet) passed. See [Run the manual tests](how-to/run-manual-tests.md).

Source of every item: the user, during manual testing of the spike prototype (2026-12-15), unless stated otherwise.

## Defects

| # | Item | Touches | Notes |
|---|---|---|---|
| B13 | Fixed on branch `fix-first-run-click` (2026-12-17), not merged. After you turn the plugin on in **Settings**, a click on a formula in Reading view does nothing. Live Preview and the tray input still work. Source: the user, test HT-02 on desktop. | RES-01, INT-01, INT-03 | Cause: the plugin put its click listener, its keyboard listener and its live region in `activeDocument`. Obsidian 1.16.1 opens **Settings** in its own window, and `activeDocument` is the document of that window while it is open. The missing `data.json` was not the cause. It only came with turning the plugin off and on. The fix uses the main window document. A device check is UNVERIFIED: do [Check a click after you turn the plugin on in Settings](how-to/verify-click-after-turning-plugin-on.md). The user confirmed the fix in the real app (commit `520824d`): all steps of that guide passed except step 12 (see B14). |
| B14 | In Reading view of a note that has properties, Tab does not reach a formula. Tab cycles through the property fields and the **Add property** button, then starts again. A click on a plain word in the body, then Tab, does not reach a formula either. Source: the user, step 12 of the guide for B13. | INT-03 | Cause: most likely native Obsidian behaviour, NOT proven. Known from the code: the only plugin `keydown` handler ignores every key except Enter and Space, and no plugin code calls `preventDefault` on Tab. The plugin sets `tabindex="0"` and `role="button"` on each formula, and the user saw both in the console. This rules out the plugin handlers. Console results from the user (desktop, 2026-12-17): (1) after `.focus()` on a formula, `document.activeElement.className` is `ttrpg-roll`, and Tab then moves between formulas until the next click; after a click, Tab is limited to the properties again. (2) The formula is `visible`, and an ancestor `div` matches `[inert]` or `[tabindex="-1"]` (which one is not known). (3) In a new note with only `Attack: +9` and no properties, Tab reaches `+9`. These results point to native Obsidian behaviour of the properties area, but do not prove it. No workaround is built, by the user principle to use native features. The command **Roll formula at cursor** is not an option for Reading view, because it needs an editor. Options for the user: (a) accept and document the limit; (b) switch the note to Live Preview and use the command **Roll formula at cursor**; (c) a narrow change, only if the user asks. Decision (the user, 2026-12-17): option (a). Accept the limit and record it in the README under **Known limits**. No code change. Evidence in tension: spike test T45 passed on 2026-12-14 in the same test note, which has properties. Tab reached all twenty formulas of Section 18 in that run. The Obsidian version of the T45 run and of the runs of 2026-12-17 was not recorded. An Obsidian update between the runs, or a different way of pressing Tab, could explain the difference. The code diff shows no plugin change to focus or `tabindex`. This does not reopen the decision. |

## Tray

| # | Item | Touches | Notes |
|---|---|---|---|
| B1 | In the tray log, each entry shows the formula on the left and the result on the right, then repeats the formula as the first calculation line, then shows the next step on each following line until the final result. The repeated formula at the head of the calculation lines is superfluous: skip it. | RES-03, RES-04 | The first calculation line currently equals the entry header. The existing rule "a line that equals the previous one is dropped" does not catch it because the header and the line are different elements. |
| B2 | The formula input box gets a **Roll** icon button on its right, and a **Clear** button that shows only while something is typed in the box. | TRY-01 | Pattern: Obsidian's own search box (search icon on the left, a button on the right, and a clear button once text is typed). The user supplied four screenshots of it. |
| B3 | When the formula input box has focus, show a list of formula syntax examples (for example `2d6+3`, `4d6dl`, `2d20kh`, `1d20>=15`) so the user can see which options exist. | TRY-01 | Pattern: the search box's "Search options" dropdown on focus (a list of `option: description` rows). The same screenshot also shows a "History" section under the options. The user decided on 2026-12-17 that the history shows only in the tray log and is not repeated under the example list, so the list has no history section. The example list must match what the evaluator accepts (`>=` and `<=` only, per the TRY-01 limitation). Decision O3 (user, 2026-12-17) made the list progressive. It is superseded the same day: the list is now ordered by die size and count, because the native filter makes a sorted list easy to scan. |
| B4 | Clicking any entry in the tray log re-populates the formula input with that entry's formula, so the user can edit it and roll again. | TRY-03 | TRY-03 ("reuse a past roll") was labelled "carried, not requested". It is user-requested: revision 15 changed its label to [USER]. The click works on the tray log, the only place where the history shows (user, 2026-12-17). |
| B5 | Rolling a formula typed in the input box adds the roll to the tray log and then clears the input box. | TRY-01 | Check how this interacts with B4 (editing and re-rolling an entry) and with partial fills, which leave a partial formula in the input and do not roll. Decision O2 (user, 2026-12-17): clear the input only after a successful typed roll. Leave it alone on an error or an unfinished formula. |

## Tray follow-ups (2026-12-17)

Source of every item: the user, after HT-30 and HT-31 passed, with screenshots of the Search pane.

| # | Status | Item | Touches | Notes |
|---|---|---|---|---|
| B16 | Built, unit tests only | The **Clear** button matches the Search pane: a circle with an X, inside the input box. **Roll** sat outside, to the right. B20 moved it inside the box. | TRY-01 | Native route: Obsidian's `SearchComponent`. Its own style draws the search icon, the circled X inside the box, and hides the X while the input is empty. No custom button exists. The plugin adds a name, a tab stop and Enter or Space to the native `div`. UNVERIFIED in the app: the look and the touch size (the native width is 28 px). HT-34, HT-35. |
| B17 | Built, unit tests only | The input row stays fixed at the top of the tray. Only the log scrolls. | TRY-01 | The reason: after a click on an earlier log entry, the input scrolled out of view. The search row and the error line come before a log with its own scroll. UNVERIFIED in the app: the scroll. HT-34, HT-35. |
| B18 | Built, unit tests only | The log shows each reduced group before the result, so `(8d8 + 16) ÷ 2` shows `57/2` before the result. | RES-04 | One line per nesting level, at most 4 lines, applied to every formula with parentheses. A reduction line has the saved kind `sum`, so the saved history keeps its shape. HT-34. |
| B19 | Built, unit tests only. The user answered Q44 on 2026-12-17. | A division rounds down. Example: `(8d8 + 16) ÷ 2` with dice summing to 41 shows `57/2`, then `28`. | REC-08, RES-03, RES-04 | Option (b) of Q44: the evaluator rounds down (floor) where the division happens. Every other fraction keeps round half up (Q40): `5*0.5` gives 3. The user chose this until conclusive guidance says otherwise. HT-34 steps 21 and 22 show it in the tray. |
| B20 | Built, unit tests only. Branches `tray-search-dom` and `tray-styling` (styling decisions). | The tray DOM matches the Search pane, so Obsidian's own search styles apply. **Roll** sits inside the input box as a right decorator. Each log entry is a `search-result`. | TRY-01, TRY-03, INT-03 | The user's decisions of 2026-12-17: `enterkeyhint` stays `go`, the class is `search-result-container`, and the tray has no spacer `div`. UNVERIFIED in the app: the look and the layout. HT-34, HT-35. **Styling decisions of 2026-12-17 (user):** (1) add the class `global-search-input-container` to the input box, so long formulas do not run under **Roll**; (2) **Roll** is drawn left of the circled X while text is present, as in the Search pane, no change; (3) the rule `.workspace-leaf-content[data-type="ttrpg-dice-tray"] .view-content { padding: 0; }` removes the double indent; (4) the touch size of **Roll** stays, no change; (5) each log entry gets `--nav-item-size`, `--line-height-tight`, `--nav-item-weight` and `--font-interface`, in place of the monospace font (OPEN: whether any more specific plugin rule may still override it); (6) the scroll of the log stays, and `mod-global-search` is not added. |

## Saved history

| # | Item | Touches | Notes |
|---|---|---|---|
| B15 | DECIDED (2026-12-17): no shape version now. The saved tray log has no shape version field. The question was whether removing the repeated formula line (B1) changes the stored calculation lines. Source: the test strategy review of the manual test protocol (2026-12-17). | TRY-02, RES-04 | B1 is built in the tray drawing code (`renderEntry` skips the lines of kind `formula`). The saved lines are not changed, so old and new entries have one shape and the question of telling them apart does not arise. `decodeHistory` already ignores an entry that does not fit, never throws and never writes to the console. A saved list with no version is read as version 1 if a version is added later. Rule: add a version in the same change that first alters the saved shape. A unit test loads an entry saved with the formula line and checks that the formula shows once. Reasoning in TRY-02 of the requirements. The comment in `src/data-store.ts` is unchanged and still correct. |

## Notices

| # | Item | Touches | Notes |
|---|---|---|---|
| B12 | WITHDRAWN by the user on 2026-12-17. The item asked for a plugin-owned vertical notice stack on a tablet and a phone (Q36, revised the same day). | None (was RES-01, RES-07, Q36) | Reason: the user keeps Obsidian's own notices on every platform, because this lowers the attack surface and the maintenance surface. Principle: the user prefers Obsidian's native features. Their own requirements apply only where no native feature exists. The user accepts the pile of Obsidian's notices on a tablet and a phone. History: the tablet tests of 2026-12-17 (T68, option c; T70, option a) showed that Obsidian's pile hides most of every notice but one. The plugin code for the stack, its styles and its tests are removed. The setting **Mobile notification behaviour** stays removed (Q43). Q42 (the stack may cover the sidebar toggle button) no longer applies. |

## Removed in the review of 2026-12-17

| # | Item | Reason |
|---|---|---|
| B6 | `AGENTS.md` named an old revision of the requirements baseline. | Done. `AGENTS.md`, `CONTRIBUTING.md` and `README.md` name revision 15. |
| B7 | Live Preview extension may run or record outside Live Preview. | Irrelevant, the user's verdict. |
| B8 | Cumulative tally unreliable on device. | Irrelevant, the user's verdict. |
| B9 | The description of **Enable formula recognition** says to reopen a note. | Irrelevant. The item concerns a setting that exists only in the spike, and it is a test aid like the tally of B8. |
| B10 | A click on `+4` in a plain table cell opens the cell for editing and the formula loses its mark. | Not a problem, the user's verdict. |
| B11 | On the tablet, a notice covers the sidebar toggle button. | Not a problem, the user's verdict. The user opens the sidebar by a swipe, and other Obsidian notices also cover that space, so it is a known pattern. |
