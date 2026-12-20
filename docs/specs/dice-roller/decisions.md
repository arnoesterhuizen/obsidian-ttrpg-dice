# Dice roller requirements: decision ledger

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This file lists every decision that the user stated, with the question number (Qnn), the date or revision, and the requirement that it changed. Section 1.3 of the old file held this ledger. Each row shows the final state. Where a later decision replaced an earlier one, the row says so. Do not reopen a decision without the user.

The user decided every row below unless the row says "inference". The old file kept the full reasoning for each row. Git history keeps it too (see the [history](history.md)).

## Numbering

- A bare `Qn` is a question from revision 3 onwards. The numbers run without reuse. Q1 to Q13 were asked in revision 3. Q14 to Q21 in revision 4. Q22 to Q25 in revision 5. Q26 to Q31 in revision 7. Q32 and Q33 in revision 8. Q34 in revision 9. Q35 in revision 11. Q36 to Q40 in revision 12. Q41 in revision 14. Q42 and Q43 on 2026-12-17. Q44 on 2026-12-17.
- `r2-Qn` is question n of the revision 2 draft. It is not the same as `Qn`.
- `A2-nn` is a finding of the second audit (`dice-roller-requirements-audit-2.md`). `C1-nn` to `C5-nn` are findings of the first audit (`dice-roller-requirements-audit.md`). They are not question numbers.
- `Bnn` is a backlog item. The backlog index of the [plan](plan.md) lists them.
- `Dn` and `On` are decisions and open points of the retired product build plan (revision 15).
- Retired IDs are not reused. All question IDs are retired. No question is open.

## Decisions of revision 3

| Was | Decision |
|---|---|
| Markers `\|noparens`, `\|nodice` and `x` as multiply in the vault | The user cleaned them. The requirements do not cover them. |
| r2-Q5 where the result shows (RES-01) | A click populates the dice tray and shows an Obsidian notice. A setting chooses auto-dismiss after a number of seconds, or click to dismiss (RES-01, RES-07). |
| r2-Q4 target and outcome (RES-03) | The tray and the notice carry the outcome. The note text does not change. |
| r2-Q2 text before and after a click | The text reads the same. Results appear in the tray and the notice only (RES-02). |
| r2-Q8 advantage (REC-06) | The tray input handles `kh`, `kl`, `dh`, `dl`. No scan for advantage text. REC-06 is retired. TRY-01 is the requirement. |
| r2-Q1 which text becomes rollable | All identified patterns with the identified keywords. Confirmed in revision 4 (Q2). |
| r2-Q3 `7 (2d6)` | Keep the printed `135 (15d12 + 75)` and make the formula rollable (REC-03). |
| r2-Q4 recharge and DC clicks | `Recharge 5-6` puts `1d6>=5` in the tray and shows the d6 result. `DC 15` puts `1d20>=15` in the tray and shows the d20 result (REC-04, REC-09). |
| r2-Q5 `+5` click | The tray shows `1d20+5`, then `14+5`, then `19` (RES-04). |
| r2-Q7 unevaluable formulas | `summonSpellLevel`, `PB`, `floor` and prompt placeholders are ignored. The user fixes them in the converter. `×` is multiplication and `÷` is `/`. Thousands separators work with a space, a thin space or a comma. Revision 7 widened this to any common separator (REC-08). |
| r2-Q9 escape hatch (PE-05) | No escape mechanism. The plugin does not parse frontmatter values, block IDs and formula shapes that start with `^`. |
| r2-Q10 and CMP-01 old-marker compatibility | Not needed. The plugin reads plain book text only. The user fixes hand-authored markers by hand. CMP-01 is retired. |
| r2-Q11 accessibility | Use whatever keyboard and accessibility features Obsidian offers. The plugin generates no labels in the text (INT-03). |
| r2-Q12 second generator `ttrpg-convert-cli` | Out of scope for this vault. Actor A4 is reduced. |
| r2-Q13 mobile | The user uses the vault on a tablet and may look things up on a phone. First-class requirement (ENV-02). |
| r2-Q14 carry-over of changed settings, RES-06 rounding | Over-engineering and unused. The old wording "rounding works as normal" was replaced in revision 12 (decision 1). RES-06 is retired. |

## Decisions of revision 4 (Q1 to Q11 and Q13)

| Question | Decision |
|---|---|
| Q1 bare signed-number contexts | The grouping in the [signed-number contexts](requirements-cues.md#signed-number-contexts) is acceptable. PE-07 constrains it. |
| Q2 keyword list | The [cue list](requirements-cues.md#cue-list) is accepted. The user's two simplifications were tested. `Attack:` as the cue holds, with two refinements. The initiative shape `[+-]N (N)` was replaced by `\d+ \([+-]\d+\)` in Q34. |
| Q3 formula boundaries | `(1d6 + 1) × 10` is the formula and `gp` is outside. `2d12 × (1d4)` is inside and the leading `90 lb. +` is outside. `d10 × 10` is inside and `hours` is outside. In `135 (15d12 + 75)` only `15d12 + 75` is clickable. `5 ft. × 7 ft.` and `2 × your proficiency` do not roll (REC-10). |
| Q4 step-by-step for several dice | `15d12 + 75`, then the dice listed, then the dice summed, then `173`. Dropped dice (`kh kl dh dl`) show struck through. The user's example cut the list after 3 dice. Revision 7 changed the cut-off to 5 dice (RES-04). |
| Q5 notice content and settings | The notice shows the total only. The tray holds the steps. The dismissal setting is in seconds. `0` means click to dismiss. The default is 5 seconds. Notices stack when rolls are fast (RES-01, RES-07). |
| Q6 comparison output | Notice: `4 - below threshold` (revision 4 wording, replaced by `4 - failed` in Q31). Tray: `1d6>=5`, then `4>=5`. No further decoration (RES-03). |
| Q7 which DC shapes | Only `DC N` is clickable and every `DC N` rolls in every context. This replaces the revision 3 proposal to leave `spell save DC 17` and `escape DC N` plain (REC-09). |
| Q8 recharge click extent | The whole `Recharge 5-6` is clickable (REC-04). |
| Q9 percent chance | `N percent chance` and `N% chance` give `1d100<=N`. A bare `N percent` stays plain (REC-05). Q26 extended it. |
| Q10 where recognition does not apply | Recognition runs in headings and table cells. It does not run in link text or code (PE-02, REC-11). |
| Q11 click with the tray hidden | A click only populates the tray and shows the notice. It has no other side effect. The tray does not open. Q23 adds that the input does not take focus (RES-01). |
| Q13 tray notation | `kh kl dh dl`, parentheses, `+ - * /` and the comparison operators (TRY-01). |
| `/` scan | The lexer evaluates `/`. The 26 division markers failed because of `floor` and not because of `/` (REC-08). |
| User constraint, revision 4 | Pattern matching stays simple and independent of markup (PE-07). |

## Decisions of revision 5 (Q12 and Q14 to Q21)

| Question | Decision |
|---|---|
| Q12 table and list lookups | Removed from this plugin. They go to a separate plugin. This plugin keeps a dice formula in a table cell, header or body. A click rolls a number. The text does not change. No marker is needed (TBL-01). TBL-02 and TBL-03 are retired. |
| Q14 threshold wording | Superseded by Q31. The revision 5 wording `below threshold` and `meets threshold` is no longer in force. |
| Q15 notices on a tablet | (a) No maximum stack size. (b) Obsidian's default placement and behaviour is preferred. (c) A hard cap is unlikely and is handled only if it happens (RES-07). |
| Q16 long dice lists | Show the first dice and `...`. The cut-off was 10 and changed to 5 in revision 7 (RES-04). |
| Q17 case and locale | Cue words match case-insensitively as whole words. A signed number is always required. English only. No locale setting (PE-07, REC-02). |
| Q18 recharge variants | `Recharge 5-6` and `Recharge 5–6` give `1d6>=5`. `Recharge 4-6` gives `1d6>=4`. `Recharge 6` gives `1d6>=6`. `Recharge X–Y` and `Recharges after a Short or Long Rest` do not roll (REC-04). |
| Q19 accidental taps | No minimum spacing between rolls and no confirmation step. Recorded as a decision with no requirement (INT-01). |
| Q20 `DC N plus ...` | The user's request. `DC N` rolls at once. `DC N plus ...` fills the tray input with a partial formula (REC-09). Q22 and Q23 followed. |
| Q21 table-only signed numbers | Option A. The row label `Save` or `Mod` is the cue. The cells of those rows roll `1d20+N`. This knowingly relies on table layout and amends PE-07 (REC-02). |

## Decisions of revision 6 (Q22 to Q25)

| Question | Decision |
|---|---|
| Q22 (a) which add-on words trigger the partial fill | Both the word `plus` and ` + ` after `DC N`. The click fills the tray input and does not roll (REC-09). |
| Q22 (b) `the DC equals 8 plus ...` | No click. The number after `equals` or `equal to` is not the shape `DC N` (REC-09). |
| Q22 (c) other formulas followed by `plus` or `+` | No special rule for a number operand. For a word operand the user decided differently on 2026-12-18. A formula that `+` or `plus` and a word follow fills the tray and does not roll (REC-14). |
| Q23 what a non-rolling click shows (option b) | The click fills the tray input and shows a short notice that a formula is waiting. The tray does not open by default and its input does not take focus, on this click or on any click. The notice wording is a design detail (inference) (RES-01, REC-09, TRY-04, INT-03). |
| Q24 hand-authored sheet tables | The user rewrites the hand-authored character sheets to the expected format. The row-label cue stays limited to `Save` and `Mod` (Q21). The rewrite is a cut-over task. |
| Q25 does this plugin tell another plugin about rolls (option A) | No. No interface and no event for other plugins now. The author of the table plugin adds one when it exists and needs it. |

## Decisions of revision 7 (the first audit)

| Finding | Decision |
|---|---|
| C1-01 does a bare `N percent` roll, and is the formula `1d100>=N` | `N percent` followed by `chance`, and `N% chance`, roll. A bare `N percent` stays plain. The formula is `1d100<=N`. A stated N percent chance succeeds on a roll of N or lower. `>=N` would give a (101-N) percent chance. The review found no flipped comparison (REC-05, RES-03). |
| C1-02 3 dice shown or 10 | The tray shows the first 5 dice, then `...` (RES-04). |
| C1-03 header only, or any cell | A formula in a table cell rolls, body and header alike. Table and list lookup stays out of scope (TBL-01, REC-11). |
| C2-03 and C5-04 thousands separators | The generator writes a configurable separator. The plugin reads the number correctly whichever separator the vault used, without being told which (REC-08). |

## Decisions of revision 8 (Q26 to Q31)

| Question | Decision |
|---|---|
| Q26 other percent chance phrasing | (1) A percent chance marked with the whole word `cumulative` fills the tray `1d100<=N*` and does not roll. (2) `N percent likely` rolls at once as `1d100<=N`. (3) A bare `N percent chance` or `N% chance` rolls at once (REC-05). |
| Q27 `15 (+2)` | Superseded by Q34. Revision 8 decided that it does not roll. |
| Q28 plain space as the thousands separator | A plain space is a thousands separator only inside a number that follows an operator. It is never a separator directly after a dice term. `1d6 100 gp gems` is `1d6` and then `100 gp` (REC-08, REC-10). |
| Q29 all dice of a long roll | Option b. A tap or click on the dice-listed tray line shows all dice. Dropped dice show struck through (RES-04). |
| Q30 a formula split across table cells | A formula never spans cells. Each cell is read on its own. The reading "one formula per cell" as a limit is superseded by Q33 (TBL-01, REC-10, REC-11). |
| Q31 outcome wording | The Q14 wording is reverted. The notice reads `failed` or `succeeded`, and the comparison direction decides which. `>=N` succeeds when the roll is N or higher. `<=N` succeeds when the roll is N or lower. The user found that abstracting the language did not produce cohesive alternatives (RES-03). |

## Decisions of revision 9 (Q32 and Q33)

| Question | Decision |
|---|---|
| Q32 how the user types the occurrence number when the input is not focused | "Option A". It is option (a) of revision 8. Q23 applies unchanged. The input receives the partial formula. The plugin places no caret and does not focus the input. The user opens the tray if needed, selects the input and types (REC-05, REC-09, INT-03, TRY-04). |
| Q33 a table cell with several formulas | Supersedes the reading "one formula per cell". A single formula does not span multiple cells, but a cell may contain more than one formula. Every separate formula in a cell is clickable and rolls on its own (TBL-01, REC-10 case f, REC-11). |

## Decision of revision 10 (Q34)

| Question | Decision |
|---|---|
| Q34 what cue makes the initiative bonus roll | The user's words, verbatim: "in this instance, `+2` from `15 (+2)` would trigger the roll. If this reverses Q27, this is acceptable." It reverses Q27. The initiative `20 (+10)` and the ability score `15 (+2)` have the same shape `\d+ \([+-]\d+\)`. The shape is itself a cue. The `+N` inside the parentheses rolls `1d20+N` wherever the shape appears (REC-02, PE-07). |

## Decisions of revision 11 (the second audit and Q35)

| Finding or question | Decision |
|---|---|
| A2-01 REC-10 unit rule | The rule is rewritten to reproduce every user case. A number with a unit is part of the formula when it is the right operand of an operator that joins it to a dice term or a parenthesised dice formula. The unit word is outside. A number with a unit that starts the run, or that has no dice term on either side of the operator, is not part of a formula (REC-10). |
| A2-03 separator versus boundary | A comma between a digit and exactly three digits is a thousands separator. Any other comma, semicolon or full stop is a boundary. Revision 12 superseded the period part. The comma part stands (REC-10). |
| A2-04 typed tray input | The tray input also accepts and translates `×` and `÷` (TRY-01, REC-08). |
| A2-02 `+N bonus` | A partial fill like `DC N plus`. The click fills the tray with `1d20+N+` and does not roll (REC-12). |
| Non-ASCII sign forms | They roll. Every cue that accepts `+` or `-` also accepts U+2212, U+2013 and the other look-alikes. The plugin normalises them to ASCII (REC-02, REC-08, REC-12). |
| A2-05 Q34 counts | The exact count is irrelevant. The consequence is approximate and dated. |
| A2-12, A2-13, A2-14, A2-16 generator state | The analysis makes no statement about the generator switch or the output mode of the vault. |
| A2-06 to A2-09 counts | A dated scan figure with the pattern replaces each unreproducible count. |
| A2-10, A2-11 IDs | First-draft IDs carry the prefix `D1-`. First-audit IDs name the file. |
| A2-15 withdrawn pattern | The pattern `[+-]\d+ \(\d+\)` is withdrawn. |
| A2-17 evaluator precedence | Promoted to SPIKE-EVAL. Closed in revision 12: met ([design constraints](design-constraints.md)). |
| A2-18 DOM attributes | DOM attributes on clickable text (`role`, `tabindex`, an accessible name) are allowed. The plugin adds no text to the note (INT-03). |
| A2-19, A2-20 carried requirements | TRY-02, TRY-03, INT-01, INT-02 and RES-05 were tagged "carried, not requested" with keep or drop lines K1 to K5. Each vague requirement has one measurable acceptance line. K1 and K2 are closed. |
| Atlas VTT | An external reference only. The spec makes no statement about whether it is installed or enabled. |
| Q35 which `+N bonus` phrases fill the tray | Option C. Every `+N bonus` fills the tray, including `bonus to ...`, `per`, `for` and `on`. `+N bonus to hit` still rolls at once as `+N to hit`. The user's reason: it is simpler, false positives are not destructive (they only allow extra dice rolls), and false negatives impede usability. The user did not choose options A and B. This is the principle PE-08 (REC-12). |

## Decisions of revision 12 (the baseline of revision 11)

The numbers 1 to 7 are the order of the user's answers.

| Decision | Content |
|---|---|
| 1 division and rounding | A total such as 3.5 rounds to 4 (round half up). This replaces "rounding works as normal". Q40 confirmed the scope. Q44 changed the division (REC-08, RES-03, RES-04). |
| 2 the period | Option B. A period is a decimal point only. It is not a thousands separator. `1d6 * 0.5` parses as a decimal. `1.000` is one, not one thousand. This replaces the A2-03 rule for the period (REC-08, REC-10). |
| 3 the plain-space rule (Q28) | Accepted as implemented in the spike. A plain space is a thousands separator only in a number that follows an operator. At the start of a formula and after an opening parenthesis it is not a separator (REC-08). |
| 4 tray lines | Use as many lines as necessary and no more. A line that equals the previous one is dropped. This replaces "always the formula, the dice listed, the dice summed, the total" (RES-04, RES-03). |
| 5 comparison operators | Only `>=` and `<=` are supported. This is a documented limitation. The user requested no workaround (TRY-01). |
| 6 REC-04 conflict | `book/Monster Manual - 2025/Introduction.md:354` rolls if it quotes `"Recharge 5–6" in an action` (PE-08). The old claim that the line does not roll is removed (REC-04). |
| 7 `creature/Aberrant Spirit.md:59` | The clickable formula is `1d10 + 3`. The dangling `+` and the words after it stay outside (REC-10 case l). |

## Decisions of revision 13 (Q36 to Q40)

| Question | Decision |
|---|---|
| Q36 notices on a tablet and a phone | Test option (c) first, then aim for option (a). Superseded on 2026-12-17 (see below). |
| Q37 touch target | Option (a). Every touch target is inline text, even inside tables on a tablet. The 44 by 44 px guideline is not relevant. The target is the text itself, at least one full line height, with no overlay and no padding (ENV-02). |
| Q38 keyboard in editable lines | Option (a). Reading mode and table widgets: Tab, then Enter or Space. Live Preview editable lines: the editor command **Roll formula at cursor** with a stable command ID. The plugin also adds its own live region. Unverified: whether it announces (S47-11) (INT-03). |
| Q39 tap and caret in Live Preview | Start with option (a). Roll on `click` and let the editor place the caret. Fallback (c) only if device test S47-17 shows a problem. The plugin does not build (c) (INT-01). |
| Q40 rounding scope | Agreed. Round half up applies to the displayed total, the notice total and both sides of a comparison. It does not apply to the intermediate tray lines. Q44 changed the division (REC-08, RES-03, RES-04). |

## Decisions of revision 14 (the corpus contradictions)

| Case | Decision |
|---|---|
| c029 (`a -10 penalty for low magic campaigns or a +10 bonus for high magic campaigns`) | Both `bonus` and `penalty` trigger the partial fill. `-N penalty` fills the tray like `+N bonus`. No other word is a trigger. Three related penalty cases changed with it (REC-12, PE-08). |
| c085 (`\| 7:1 \| d8 \| 2–8 \| Wager ÷ 7 \|`) | `d8` rolls (TBL-01). `Wager ÷ 7` and `2–8` do not roll. The requirement text was right. The corpus spec was wrong (TBL-01, REC-08, REC-10). |
| c093 (`10 500 gp gemstones ... a successful DC 17 Wisdom (Perception) check`) | `DC 17` rolls (REC-09). `10 500` does not roll (REC-08, Q28). The requirement text was right. The corpus spec was wrong. |

## Decisions of 2026-12-16 and 2026-12-17

| Question | Decision |
|---|---|
| Q36 revised (2026-12-17) | The user's words, verbatim: "I'd prefer neither option, instead having notices stack vertically similar to how it happens in the desktop, instead of stacking in the Z-index." This replaced the answer of revision 13. The user withdrew it the same day (see B12 below). |
| Q41 penalty tray text | Test T16, 2026-12-16. The user's words: "The penalty tray test matches what I want." The tray text for a `-N penalty` is `1d20-N+` (REC-12). |
| Q42 where the vertical stack sits on a tablet | The user's words: "the notices covering the sidebar expand button is acceptable, since I can open the sidebar by swiping. Other Obsidian notifications also cover that space, so it is a known pattern." Backlog items B11 and B12 followed this answer. It is moot after B12 was withdrawn. Obsidian's own notices may cover the button (RES-01, RES-07). |
| Q43 the setting **Mobile notification behaviour** | The user's words: "yes, you can remove the setting; it has no purpose now." The setting stays removed (RES-07). |
| B12 withdrawn | The user keeps Obsidian's own notices on every platform. The reason: this decreases the attack surface and the maintenance surface. Principle: use Obsidian's native features, and apply the user's own requirements only where no native feature exists. The user accepts the pile on a tablet and a phone. The code, styles, tests and the tablet how-to guide of the stack are removed (RES-01, RES-07). |
| Q44 rounding of a division | Option (b). A division rounds down. Every other fraction rounds half up. The user's words: "Let's go with option two regarding rounding, until I get conclusive guidance to the contrary." Acceptance: `(8d8 + 16) ÷ 2` with the dice summing to 41 shows `57/2`, then `28`. `(1d8+3)/2` rolled 4 shows `7/2`, then `3`. `(1d8+3)/2>=4` rolled 4 compares 3 with 4 and fails (REC-08, RES-03, RES-04). |

Question text of Q44 (kept for the record): the D&D 5e rules halve a value and round down. The old source formula had a `floor(...)` around the division, and the converter dropped it. The options were (a) keep half up for every total, and (b) round down at each division and keep half up for other fractions.

## Decisions of revision 15 (the product build plan, 2026-12-17)

These are decisions and not numbered questions. The source is the section "Decisions that still bind" of the [plan](plan.md).

| Item | Decision |
|---|---|
| B1 tray log repeats the formula | Accepted (RES-04). |
| B2 Roll and Clear buttons | Accepted (TRY-01). |
| B3 syntax examples on focus | Accepted with O3. The 2026-12-17 decision orders the list by die size (TRY-01). |
| B4 a log entry refills the input | Accepted. TRY-03 is a user decision. |
| B5 a typed roll joins the log and clears the input | Accepted with O2 (TRY-01). |
| B12 vertical notice stack | Accepted, then withdrawn on the same day (see above). |
| O1 does the history survive a restart | Yes. TRY-02 is a user decision. K1 is closed. |
| K2 reuse a past roll | Keep. TRY-03 is a user decision. K2 is closed. |
| O2 clear the input | Only after a successful typed roll. Leave it alone after an error or an unfinished formula (TRY-01). |
| O3 example list | Progressive order, replaced on 2026-12-17 by the order by die size (TRY-01). |
| O5 error record | No error record, no event log, no diagnostics modal and no console logging. The plugin isolates errors in silence (REC-07). The user first asked for console logging and then reverted to this rule. |
| D1 branch | Tag the last spike commit `spike-final`. Fast-forward `main` to `spike/prototype`. Remove the spike-only code in a separate commit. |
| D2 spike-only code | Remove the diagnostics modal, the accessor `ttrpgDiagnostics()`, the cumulative tally and the setting **Enable formula recognition**. |
| D3 test method | No automated Obsidian test harness now. |
| O4, O6, O7, O8, O10 | Delivery decisions. The [design constraints](design-constraints.md) hold them. |

## Decisions of 2026-12-18 (the vault dry run)

| Item | Decision |
|---|---|
| B21 a capital `D` plus digits | Option (ii). A dice term with no count (`dN`) is recognised only with a lowercase `d`. `D13`, `D2` and `D20 Test` no longer roll. A dice term with a count (`NdN`) stays case-insensitive. The vault holds no capital `NdN` form. A table header cell that holds only `D8` (23 spans in 7 notes) stops rolling. The user accepts this. The user did not choose options (i) and (iii) (REC-01, REC-10, PE-08). |
| B22 `DC20` with no space | No change. The user fixed the source data. REC-09 keeps the shape `DC N` with one space. |
| B23 `attack bonus is +7` and `modifier of +3` | New requirement REC-13. The signed number after the four phrases rolls `1d20+N`. |
| B25 word operands (141 spans in the dry run) | Option (b). A formula followed by `+` or `plus` and a word fills the tray with the partial formula ending in `+` and does not roll. The two `d100 + Days` header cells are part of the rule (REC-14). It supersedes Q22 (c) and the roll-at-once behaviour of REC-10 case l. The clickable text does not change. |
| B24 old `dice:` markers in hand-authored notes | The user owns it. The user fixes the 138 lines in 32 notes by hand. No plugin change. No requirement (REC-11). |
| Licence label (2026-12-20) | The licence label of this repository is `AGPL-3.0-only`, as in `package.json`, the README and `AGENTS.md`. The label of Atlas VTT stays as the S1 report gave it. |

## Candidates for the user to confirm

These rules exclude look-alikes by a more complex rule. They were not explicit user decisions. Each may create false negatives. The user may keep a rule or replace it with a simpler rule that accepts false positives (PE-08). The rules are unchanged.

- C1: `Attack:` rolls only when a signed number follows (REC-02). 48 uses such as `Attack: Bonus equals your spell attack modifier` are excluded.
- C2: the cumulative partial fill triggers only for the two placements of `cumulative`. `noncumulative` rolls at once (REC-05). Any other use of the word in the sentence is ignored.
- C3: the sign look-alike set leaves out the em dash U+2014 and the horizontal bar U+2015 (REC-08). A dash directly after a letter or digit, where it is not an operator between two operands, is not read as a sign.
- C4: the ability or skill cue is limited to the 6 abilities and 18 skills by name. Other names followed by a signed number do not roll.
- C5: `N% likely` rolls by symmetry with `N% chance` (REC-05). A plain-space separator is only read after an operator (Q28). The notice wording for each case is a design detail.

## Keep or drop lines

These requirements came from the old plugin or from inference. The user did not request them in the review. Each stays as Keep until the user says drop.

- K1: TRY-02 roll history that survives a restart. Closed in revision 15. TRY-02 is a user decision.
- K2: TRY-03 reuse a past roll. Closed in revision 15. TRY-03 is a user decision.
- K3: INT-01 click, re-roll, scroll, drag and selection-end points.
- K4: INT-02 editing text is unaffected.
- K5: RES-05 the look follows the theme.

## Open items

- No user question is open.
- Style 5 of the tray styling (TRY-01) has one open point. The user decides whether a plugin rule that is more specific than the entry rule may still override the font of the log entries.
- Design details and defaults labelled "inference" in the requirement files are for the user to confirm. They do not block review. They are:
  - the notice wording of the four partial fills, and whether it follows the dismissal setting
  - the exact list of "any other common" separators (REC-08)
  - whether the full dice list of RES-04 expands in place and collapses on a second tap
  - the evaluator defaults (zero dice, the guard of 10,000 dice, dice-less formulas, `kh` counts, a lone dropped die, soft line breaks, and the exclusions of math, comments, HTML and URLs)
  - the pending formula rules (last click wins, a click overwrites typed text, cleared once rolled)
  - the accessible role (`button` or `link`)
  - how history entries and settings share `data.json`
- Cut-over tasks that the user owns are not plugin requirements. They are:
  - fix the hand-authored markers by hand (B24)
  - rewrite the hand-authored character sheet tables into the expected format (Q24)
  - fix `summonSpellLevel`, `PB`, `floor` and prompt placeholders in the converter The scan of 2026-12-13 found 236 matches of the literal `` `dice: `` on 148 lines in 32 notes. The dry run of 2026-12-18 found 138 lines in 32 notes.
