# Dice roller requirements: results

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This part says what a click shows. The result goes to the tray and to a notice. The note text never changes. The [tray](requirements-tray.md) part says how the tray works.

## Requirements

**RES-01 A click populates the tray and shows a notice**

As a player, I want a click on any dice roll to put the formula in the dice tray and show an Obsidian notice. I then always see what I rolled and the note does not change. Source: user decision.

Behaviour:

- This applies to every rollable text: dice expressions, bonuses, recharge, percent, DC, and dice formulas in table cells (TBL-01).
- The notice shows the total only. For a check roll it shows the total and the outcome `failed` or `succeeded` (RES-03). The tray holds the steps (RES-04).
- A click does two things. It populates the tray and shows the notice. It has no other side effect. Nothing is copied to the clipboard, nothing is written to the note, and nothing is stored except the roll history of the tray (TRY-02).
- The tray does not open by default, and its input is not focused on click (Q11, Q23). This holds whether the tray is visible, hidden or collapsed. "By default" is the user's wording. It leaves room for a later opt-in setting that no requirement asks for now.
- Exception: some clicks fill the tray input and do not roll. These are a click on `DC N plus ...` or `DC N + ...` (REC-09) and on a cumulative percent chance (REC-05). They are also a click on a `+N bonus` or `-N penalty` phrase (REC-12) and on a formula that `+` or `plus` and a word follow (REC-14). There is no roll result. The click shows a short notice that a formula is waiting in the tray (Q23, option b). The tray still does not open and its input is not focused.

Notices (decision of 2026-12-17):

- The plugin uses Obsidian's own notice on every platform. The user decided this because Obsidian's native notice has a smaller attack surface and a smaller maintenance surface.
- Principle (user decision): the user prefers Obsidian's native features. The user's own requirements apply only where no native feature exists.
- Notices stack vertically on desktop when rolls are fast. A new notice does not replace one that still shows (RES-07).
- On a tablet and a phone, Obsidian shows its notices as a pile. The user accepts the pile (spike finding S4 and the tablet tests T68 and T70 of 2026-12-17).
- The tray holds every roll, so a roll that the pile hides on a tablet is still in the tray (RES-04, TRY-01).
- Backlog item B12 (a plugin-owned vertical stack on a tablet and a phone, accepted earlier the same day) is withdrawn. Q36 (revised) and Q42 no longer ask for a stack.
- The setting **Mobile notification behaviour** stays removed (Q43).

Acceptance:

- After a click, the note file is byte-identical, the clipboard is unchanged, the sidebar state is unchanged (a hidden tray stays hidden), and the keyboard focus stays where it was.
- The plugin creates every notice with Obsidian's `Notice`, on desktop, tablet and phone. It never hides an older notice itself.

**RES-02 The printed text never changes**

As a reader, I want the text in the note to read the same before and after a click, so that the page stays the printed book. Source: user decision.

Acceptance:

- Results appear in the dice tray and the notice. They never appear in the text.
- This removes two defects of the old plugin by design. The first was the hidden roll that leaked through the tooltip (M1). The second was the result that was lost when Obsidian re-created the element (M4).

**RES-03 A check roll states its outcome in words**

As a player, I want a recharge, percent or DC roll to show the formula and what I rolled in the tray. I want the notice to show the total and whether the roll succeeded or failed. I then read it without hover and without an icon. Source: user decision.

Behaviour:

- The text in the note does not change. No icon is appended to the text.
- Notice: the rolled total, a hyphen and the outcome. Examples: `4 - failed` and `7 - succeeded`. The notice does not show the formula or the target.
- Tray: the formula, which carries the target. Then on the next line the rolled comparison. Example: `1d6>=5`, then `4>=5`. The feedback has no further decoration.
- The outcome words are `failed` and `succeeded`, and the comparison direction decides which (Q31, revision 8). This reverts the earlier wording `below threshold` and `meets threshold` (Q14). The user found that abstracting the language did not produce cohesive alternatives.
- The same two words serve every check: DC, percentage, chance and recharge. No other wording (`threshold`, `DC`, `chance`, `above`, `below`, `within`) is used.

Meaning of the words for each comparison direction:

| Comparison | Succeeds when | Example success | Example failure |
|---|---|---|---|
| `>=N` (recharge, DC) | the roll is N or higher | `1d6>=5`, `5>=5`: `5 - succeeded` | `1d6>=5`, `4>=5`: `4 - failed` |
| `<=N` (percent chance, `N percent likely`) | the roll is N or lower | `1d100<=10`, `4<=10`: `4 - succeeded` | `1d100<=10`, `14<=10`: `14 - failed` |

- The tray lines match the table. A failed recharge shows `1d6>=5` then `4>=5`. A succeeded one shows `1d6>=5` then `5>=5`.
- The notice never describes a rolled value by its position against the target. A failed percent roll of 14 against 10 reads `14 - failed`. A succeeded one of 4 reads `4 - succeeded`.
- Rounding (decision 1 of revision 12, scope in Q40, division in Q44): both sides of a comparison are rounded before they are compared. A division rounds down and every other fraction rounds half up. `(1d8+3)/2>=4` rolled 4 compares 3 (from 3.5, rounded down) with 4 and shows `3 - failed`. The notice total is the rounded total.
- A comparison with a modifier has no user example. Inference: the evaluator shows `1d20+5>=15`, then `9+5>=15`, then `14>=15`. A comparison against a sum (`1d20>=8+5` rolled 12) shows `1d20>=8+5`, `12>=8+5`, `12>=13`. The last tray line has the form `L>=R`. The notice shows `total - outcome`. The two differ in form by design.
- The partial-fill clicks (REC-09, REC-05, REC-12, REC-14) do not roll. They have no outcome and no `failed` or `succeeded` text.
- Review of revision 8: recharge `1d6>=N`, DC `1d20>=N`, percent chance and percent likely `1d100<=N`, and the cumulative partial `1d100<=N*` (which completes to `1d100<=N*k`) all have the correct direction. The plugin has no flipped sign.

**RES-04 Step-by-step calculation**

As a player, I want the roll shown step by step, so that I can check it. Source: user decision.

Examples:

- A click on `+5` shows `1d20+5`, then on the next line `14+5` (the rolled die substituted), then `19`.
- `15d12 + 75` (`creature/Adult Brass Dragon.md:38`) shows one line per step: `15d12 + 75`, then `[7,3,12,5,9,...]+75`, then `98+75`, then `173`. The second line lists the first 5 of the 15 dice and then `...`. The third line is the sum of all 15 dice, including the 10 that the second line does not show. The shown dice do not add up to 98. The dice values are illustrative.
- Keep and drop (`kh`, `kl`, `dh`, `dl`): dropped dice stay in the listed line with a strike-through. `2d20kh+5` shows `[~~7~~,14]+5`, then `14+5`, then `19`. The strike-through form is the user's decision. The bracket notation here is an illustration.

Number of lines (decision 4, revision 12). This replaces the rule "the tray lines are always the formula, the dice listed, the dice summed, the total".

- Use as many lines as necessary and no more. There is no fixed line count.
- The possible lines, in order, are: the formula as typed, the dice listed, the dice summed (each dice term replaced by its kept sum), the reduction lines, and the result.
- A line that equals the previous one is dropped.
- Two lines are enough where nothing more can be said: `1d6>=5`, then `4>=5`. Three lines: `1d20+5`, `14+5`, `19`. Four lines where all four differ: `15d12 + 75`, `[7,3,12,5,9,...]+75`, `98+75`, `173`.

Acceptance, each case exact:

- `1d20+5` rolled 14 gives `1d20+5`, `14+5`, `19`.
- `1d6>=5` rolled 4 gives `1d6>=5`, `4>=5` (failed). Rolled 5 it gives `1d6>=5`, `5>=5` (succeeded).
- `1d100<=10` rolled 4 gives `1d100<=10`, `4<=10`.
- `2d20kh+5` with 7 and 14 gives `2d20kh+5`, `[~~7~~,14]+5`, `14+5`, `19`.
- `4d6dl` gives `4d6dl`, `[3,5,~~2~~,6]`, `14`.
- `(1d6 + 1) × 10` with the die at 3 gives `(1d6 + 1) × 10`, `(3+1)*10`, `4*10`, `40`. The evaluator prints operands normalised. The first line keeps the `×` as typed (inference). The line `4*10` is a reduction line.
- `1d20>=8+5` rolled 12 gives `1d20>=8+5`, `12>=8+5`, `12>=13`.
- For `15d12 + 75` the listed line holds exactly 5 values and `...`. The total equals the sum of all 15 dice plus 75.

No repeated formula in the tray log (backlog B1, revision 15):

- Each log entry shows the formula and the result in its header. The calculation lines below the header start with the first line that differs from the header. They do not repeat the formula.
- Acceptance: for `1d20+5` rolled 14, the header shows `1d20+5` and the result, and the lines show `14+5` then `19`. For `1d6>=5` rolled 4, the lines show `4>=5`. No calculation line equals the header formula.
- This extends the rule "a line that equals the previous one is dropped" to the header, which is a separate element.
- Built on branch `tray-features-release-prep` (2026-12-17), with unit tests only. The cause was verified in `src/core/trace.ts` and `src/ui/tray-render.ts`. The evaluator always emits the formula as the first line, and the tray drew every line under a header that already shows the formula. The fix: the tray skips the lines of kind `formula` when it draws an entry (`renderEntry`). The evaluator still emits the formula line, so the acceptance examples above still hold. The saved lines do not change, so the saved history needs no shape version (TRY-02, B15). An entry saved before the change shows the formula once, in the header. Unverified in the app: the look of the log after the change.

Reduction lines (user decision, 2026-12-17). When a step reduces an inner group, the tray shows each reduction until one operation remains, then the result.

1. Each reduction line folds every innermost group of parentheses (a group with no group inside it) into its value. One line shows one nesting level.
2. A formula with no group has no reduction line. `1d20+5` keeps its three lines.
3. At most 4 reduction lines show. The last one folds every group that is left. A deep or long formula stays short.
4. A folded negative value shows in parentheses (`5-(-7)`).
5. A reduction line that equals the result is dropped. The result line keeps its place.
6. A reduction line has the saved line kind `sum`, so the saved history needs no shape version (TRY-02, B15).

The reduction lines show the operands of a division and not its quotient. The division stays visible. The plugin does not round the quotient in a line.

Acceptance, each case exact:

- `(8d8 + 16) ÷ 2` with the dice `4,1,8,3,7,5,6,7` gives `(8d8 + 16) ÷ 2`, `([4,1,8,3,7,...]+16)/2`, `(41+16)/2`, `57/2`, `28`. The value 57 / 2 = 28.5 rounds down (Q44).
- `(1d6 + 1) × 10` with the die at 3 gives `(1d6 + 1) × 10`, `(3+1)*10`, `4*10`, `40`.
- `((1d6+1)*2)+3` with the die at 3 gives `((1d6+1)*2)+3`, `((3+1)*2)+3`, `(4*2)+3`, `8+3`, `11`.
- `(1d4+1)*(1d4+2)` with 2 and 3 gives `(1d4+1)*(1d4+2)`, `(2+1)*(3+2)`, `3*5`, `15`.
- In a comparison, both sides fold together. `(1d8+3)/2>=4` rolled 4 gives `(1d8+3)/2>=4`, `(4+3)/2>=4`, `7/2>=4`, `3>=4`.

Rounding in the lines (REC-08, decision 1, Q40, Q44): the steps stay unrounded and the final result line is rounded. `(1d8+3)/2` rolled 4 gives `(1d8+3)/2`, `(4+3)/2`, `7/2`, `3` (from 3.5, rounded down).

Details that the user did not state (evaluator defaults, inference):

- A single die shows bare (`14+5`). Several dice show in brackets.
- A lone dropped die (`1d6dl`) shows `~~4~~` and sums to 0.
- Zero dice (`0d6`) show `[]`.

Long dice lists (Q16, changed in revision 7):

- When a roll has more than 5 dice, the dice-listed line shows the first 5 dice and then an overflow indicator (`...`). Example: `[7,3,12,5,9,...]+75`.
- A roll of 5 dice or fewer lists them all.
- The summed line and the total always use all dice and not only the 5 shown.
- Dropped dice (`kh kl dh dl`) among the first 5 are struck through.

Full list on demand (Q29, option b, revision 8):

- A tap or click on the dice-listed tray line shows all dice of the roll. Dropped dice are struck through.
- Without that tap the line shows the first 5 dice and `...`.
- For `15d12 + 75` the tapped line lists all 15 dice.
- Acceptance: a tap on the line `[7,3,12,5,9,...]+75` shows all 15 values. The summed line and the total do not change.
- Inference: the design decides whether the list expands in place, whether a second tap collapses it, and how it looks.
- The roll history entry (TRY-02) is not part of this decision.

Evidence (old scan): 1,916 markers had 10 or more dice. 20 had 40 or more. Examples: `300d1` in `creature/Shockerstomper.md:38` and `72d4` in `creature/Demilich.md:50`.

**RES-05 Look follows the theme**

As a reader, I want a rollable formula to look like a link and to follow the theme and my snippets. It then reads as clickable without clutter.

Behaviour: the old plugin styled `.dice-roller` with `--link-color`, `--link-weight`, `--link-decoration` and `cursor: var(--cursor-link)`. It had no pass or fail colour, by design. The user's snippet sets result spans to normal weight.

Status: carried, not requested (A2-19). The look comes from the old plugin and the user's own snippet. The user did not ask for it in the review. Keep or drop: K5.

Acceptance (A2-20): in the light and the dark theme, the computed colour of a rollable text equals the theme's `--link-color`. The cursor over it is the link cursor. A user snippet that sets the weight or colour of the rollable class changes it. The user's `Dice Roller.css` snippet is the test case.

**RES-06 (retired)**

Rounding of averages and fractions. Retired in revision 3 as a settings requirement. The plugin does not carry over the rounding settings of the old plugin. The rule is part of REC-08 and is not a setting. A total such as 3.5 rounds to 4 (round half up). The rule applies to the displayed total, the notice total and both sides of a comparison (Q40). A division is the exception. It rounds down where it happens (Q44). The ID RES-06 stays retired.

**RES-07 Notification dismissal setting**

As a player, I want a setting that makes the notice either disappear after a number of seconds that I choose, or stay until I click it. Source: user decision.

Behaviour:

- One setting, a number of seconds. `0` means require a click to dismiss, which is standard practice. The default is 5 seconds.
- Notices stack vertically when rolls are fast. Each roll shows its own notice. A new notice does not replace one that still shows.
- On a tablet and a phone, Obsidian's own notices form a pile. The user accepts it (Q36, revised again on 2026-12-17, B12 withdrawn).
- No maximum number of stacked notices exists. The user can stack as many as they like (Q15a). On a tablet and a phone the plugin does not cap the number of rolls either, and the tray keeps every result.
- On every platform, the placement and behaviour of notices are Obsidian's default, with no custom position (Q15b, extended to tablet and phone on 2026-12-17).
- Obsidian's own notices may cover the sidebar toggle button on a tablet. The user opens the sidebar by a swipe (Q42, 2026-12-17).
- Reaching a hard limit is unlikely. The plugin handles it only if it ever happens (Q15c). This is a non-requirement ([out of scope](out-of-scope.md)).

The setting **Mobile notification behaviour** (spike aid):

- In revision 13 the prototype had a dropdown **Mobile notification behaviour** with two choices: (c) "Show the newest notice in front" and (a) "Obsidian default". It let the user compare the two on a tablet (T68 and T70).
- The revised decision of Q36 chooses neither choice. The user decided on 2026-12-17 that the setting goes, because it has no purpose now (Q43).
- The user then withdrew B12 the same day and keeps Obsidian's own notices on every platform.
- The setting stays removed. The settings tab lists only **Notification duration**. The plugin never hides an older notice itself. RES-01 holds the acceptance.

Spike S4 results (revision 12). The sources are the `obsidian.d.ts` typings 1.16.0 and the installed app bundle 1.16.1. The spike read them and did not run them.

- Verified: a duration of `0` keeps the notice until the user dismisses it. A click or tap anywhere on a notice dismisses it. The setting as requested (seconds, `0` means click to dismiss) holds.
- The click-to-dismiss behaviour is not a documented API contract. It is reliable on 1.16.1 and likely stable. Check it again after Obsidian updates.
- Obsidian's own default duration is 4 seconds. The 5 seconds here is the default of this plugin's setting.
- A negative duration is also persistent in the bundle. The settings input must reject negative and non-numeric values.
- Verified: on desktop each roll adds its own notice to a column with its own timer. No count cap exists. A notice under the pointer stays until the pointer leaves, then about 1 second. This meets "a new one does not replace one still on screen".
- Verified in code, inferred in effect: on a tablet and a phone (`Platform.isMobile` is true for tablets) notices form a pile. Only the first notice runs its timer. Depth 3 and beyond are hidden. The front notice is the oldest auto-hide one, or the oldest persistent one at duration 0. Fast rolls 1, 2 and 3 at 5 seconds show roll 1, then roll 2, then roll 3. The newest result is hidden behind older ones.
- The user's observation in T70 (2026-12-17) matches the pile. The oldest notice is in front, and about 10 percent of the newer notices is visible at the bottom.
- A notice has no `role` or `aria-live`, so Obsidian does not announce it (INT-03).
- Unverified: tap dismissal and the pile on a real tablet, and a native notice presenter on iOS or iPadOS builds. Manual tests S47-1 to S47-3 and S47-12 to S47-14 (see the [manual tests](../../how-to/run-manual-tests.md)).
