# Backlog

Items captured during manual testing. Each item names the requirement it touches; the requirements baseline (`dice-roller-requirements.md`) is updated when an item is accepted for work.

## Status (revision 15)

The user accepted B1 to B5 and B12 as requirements on 2026-12-17. Requirements revision 15 records them. B12 is built and waits for the device test (T80, [how-to guide](how-to/test-notice-stack-on-tablet.md)). B1 to B5 are not built.

| # | Status | Requirement text in revision 15 |
|---|---|---|
| B1 | Accepted, not built | RES-04 (no repeated formula in the tray log) |
| B2 | Accepted, not built | TRY-01 (**Roll** and **Clear** buttons) |
| B3 | Accepted, not built | TRY-01 (progressive example list, decision O3) |
| B4 | Accepted, not built | TRY-03 (label [USER]) |
| B5 | Accepted, not built | TRY-01 (clear the input only after a successful typed roll, decision O2) |
| B12 | Built, awaiting device test (T80) | RES-01, RES-07 (vertical notice stack) |

Source of every item: the user, during manual testing of the spike prototype (2026-12-15), unless stated otherwise.

## Tray

| # | Item | Touches | Notes |
|---|---|---|---|
| B1 | In the tray log, each entry shows the formula on the left and the result on the right, then repeats the formula as the first calculation line, then shows the next step on each following line until the final result. The repeated formula at the head of the calculation lines is superfluous: skip it. | RES-03, RES-04 | The first calculation line currently equals the entry header. The existing rule "a line that equals the previous one is dropped" does not catch it because the header and the line are different elements. |
| B2 | The formula input box gets a **Roll** icon button on its right, and a **Clear** button that shows only while something is typed in the box. | TRY-01 | Pattern: Obsidian's own search box (search icon on the left, a button on the right, and a clear button once text is typed). The user supplied four screenshots of it. |
| B3 | When the formula input box has focus, show a list of formula syntax examples (for example `2d6+3`, `4d6dl`, `2d20kh`, `1d20>=15`) so the user can see which options exist. | TRY-01 | Pattern: the search box's "Search options" dropdown on focus (a list of `option: description` rows). The same screenshot also shows a "History" section under the options; the user did not ask for history, so it is not in scope unless the user says so. The example list must match what the evaluator accepts (`>=` and `<=` only, per the TRY-01 limitation). Decision O3 (user, 2026-12-17): the list is progressive, because new users may not know dice syntax. It starts with `d20`, then `2d20`, and adds complexity up to the examples above. The exact list and order are set in the M3 design step. |
| B4 | Clicking any entry in the tray log re-populates the formula input with that entry's formula, so the user can edit it and roll again. | TRY-03 | TRY-03 ("reuse a past roll") was labelled "carried, not requested". It is user-requested: revision 15 changed its label to [USER]. |
| B5 | Rolling a formula typed in the input box adds the roll to the tray log and then clears the input box. | TRY-01 | Check how this interacts with B4 (editing and re-rolling an entry) and with partial fills, which leave a partial formula in the input and do not roll. Decision O2 (user, 2026-12-17): clear the input only after a successful typed roll. Leave it alone on an error or an unfinished formula. |

## Notices

| # | Item | Touches | Notes |
|---|---|---|---|
| B12 | Plugin-owned vertical notice stack on tablet and phone. Your words (Q36, revised 2026-12-17): "I'd prefer neither option, instead having notices stack vertically similar to how it happens in the desktop, instead of stacking in the Z-index." On a tablet and a phone, notices stack vertically like the desktop stack. Each notice is visible, and none hides another. | RES-01, RES-07, Q36 (revised 2026-12-17) | Evidence from the tablet tests of 2026-12-17. T68 (option c, newest in front): one notice shows, and no edge of an older notice is visible. T70 (option a, Obsidian default): the oldest notice is in front, and about 10 percent of the newer notices is visible at the bottom. Neither option shows every notice in full. The user decided on 2026-12-17 that the stack may sit where Obsidian shows its own notices, so it may cover the sidebar toggle button (Q42, answered). The setting **Mobile notification behaviour** is removed as part of B12 (user, Q43, 2026-12-17). "Plugin-owned" is INFERRED: Obsidian draws its own mobile notices as a pile, so a vertical stack needs the plugin to draw it. Built: on a tablet and a phone the plugin draws its own vertical column (`src/notify/notice-stack.ts`, styles in `styles.css`). Desktop keeps Obsidian's notice. A tap dismisses a notice. Duration 0 keeps it until tapped. The setting **Mobile notification behaviour** is removed. Unit tests pass in a simulated page. Touch, layering and appearance on the tablet are UNVERIFIED until T80 passes. |

## Removed in the review of 2026-12-17

| # | Item | Reason |
|---|---|---|
| B6 | `AGENTS.md` named an old revision of the requirements baseline. | Done. `AGENTS.md`, `CONTRIBUTING.md` and `README.md` name revision 15. |
| B7 | Live Preview extension may run or record outside Live Preview. | Irrelevant, the user's verdict. |
| B8 | Cumulative tally unreliable on device. | Irrelevant, the user's verdict. |
| B9 | The description of **Enable formula recognition** says to reopen a note. | Irrelevant. The item concerns a setting that exists only in the spike, and it is a test aid like the tally of B8. |
| B10 | A click on `+4` in a plain table cell opens the cell for editing and the formula loses its mark. | Not a problem, the user's verdict. |
| B11 | On the tablet, a notice covers the sidebar toggle button. | Not a problem, the user's verdict. The user opens the sidebar by a swipe, and other Obsidian notices also cover that space, so it is a known pattern. |
