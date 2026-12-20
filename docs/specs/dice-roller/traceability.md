# Dice roller requirements: traceability

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This file proves that the split and rewrite of the baseline lost no requirement ID. It also records the testable outcome of each ID in one line, so that a reviewer can compare the old text and the new text requirement by requirement.

## Comparison source

- The old file is `docs/specs/dice-roller/requirements.md` at commit `eaabf15193d5fc9eaf0691564a41ebd144ef5b22`. The blob is `188ddb56b96e9a4d2cd016ee50b77ce6175fcb96`. It had 1,834 lines and 412,184 bytes. It is revision 15.
- Run `git show eaabf15:docs/specs/dice-roller/requirements.md` to read it.
- The old section numbers below are the section numbers of that file.

## ID check

A throwaway script compared the set of IDs of the old file with the set of IDs of the new parts. The script read the old file with `git show eaabf15:...` and the new parts from the working tree. It excluded this file from the new set. The script is deleted. Run it again in the same way if a reviewer asks.

Counts, per class (old / new / missing):

| Class | Old | New | Missing |
|---|---|---|---|
| Requirement ID tokens (PE, REC, RES, TBL, INT, TRY, ENV, with two digits) | 50 | 50 | 0 |
| Requirement definitions (a bold heading `**ID title**`) | 41 | 41 | 0 |
| Retired ID CMP-01 | 1 | 1 | 0 |
| Question IDs (Q1 to Q44) | 44 | 44 | 0 |
| Backlog IDs (B1 to B25 as they appear) | 14 | 14 | 0 |
| Keep or drop IDs (K1 to K5) | 5 | 5 | 0 |
| Spike IDs (S1 to S9) | 9 | 9 | 0 |
| Decision IDs (D1 to D3, O1 to O10 as they appear) | 21 | 21 | 0 |

How to read the counts:

- The 50 requirement ID tokens are the 41 live and retired definitions plus 9 tokens that appear only inside first-draft IDs with the prefix `D1-` (for example `D1-TBL-06` gives `TBL-06`). The [out of scope](out-of-scope.md) part lists the first-draft IDs.
- The 41 definitions are 37 live requirements and 4 retired IDs (REC-06, RES-06, TBL-02, TBL-03). Each definition appears in exactly one new file. No definition appears twice.
- The backlog count is the count of distinct tokens `Bn` that the old text uses. The [plan](plan.md) holds the full backlog index.
- The prefix counts of the live requirements are PE 8, REC 13, TBL 1, RES 6, INT 3, TRY 4, ENV 2. The total is 37.

## Testable outcomes

The column "Old section" gives the section of the old file. The column "New file" gives the part that now holds the requirement. The column "Testable outcome" gives the outcome in one line. The full acceptance lines are in the new file.

| ID | Old section | New file | Testable outcome |
|---|---|---|---|
| PE-01 | 2 | [principles](requirements-principles.md) | With the plugin off, the note shows the words of the book with no code span, no `dice:` text and no flag text. |
| PE-02 | 2 | [principles](requirements-principles.md) | With the plugin on, a formula in a paragraph, list, table cell, callout, statblock row or heading is clickable and no note content changes. |
| PE-03 | 2 | [principles](requirements-principles.md) | The printed words decide the roll: `+7` after `Attack:` rolls a d20 plus 7, and `Recharge 5-6` rolls a d6 against 5. |
| PE-04 | 2 | [principles](requirements-principles.md) | An unparseable formula stays plain and does not stop the other formulas of the block. |
| PE-05 | 2 | [principles](requirements-principles.md) | Frontmatter values, block IDs and `^` shapes never roll, and no setting changes this. |
| PE-06 | 2 | [principles](requirements-principles.md) | The behaviour on a tablet equals the behaviour on a desktop (see ENV-02). |
| PE-07 | 2 | [principles](requirements-principles.md) | The same formula gives the same result with or without a blockquote, bold, italic, list or heading prefix, and `20 (+10)` rolls `+10` in every prefix form. |
| PE-08 | 2 | [principles](requirements-principles.md) | Where words alone cannot separate a roll from a look-alike, the simple rule applies and the false positive stays, except for the named explicit exclusions. |
| REC-01 | 6.1 | [cues](requirements-cues.md) | `d20`, `a d20` and `1D20` roll. `D13`, `area D2`, `D20 Test` and a header cell `D8` do not roll. |
| REC-02 | 6.1 | [cues](requirements-cues.md) | A bonus after a cue rolls `1d20+N` and shows `1d20+7`, `14+7`, `21`. A bare `+5` and `Attack:` without a number do not roll. `15 (+2)` rolls `1d20+2`. |
| REC-03 | 6.1 | [cues](requirements-cues.md) | In `135 (15d12 + 75)` only `15d12 + 75` is clickable. |
| REC-04 | 6.1 | [cues](requirements-cues.md) | `Recharge 5-6` rolls `1d6>=5` and shows `4>=5` and `4 - failed`. `Recharge X–Y` does not roll. The quoted `Recharge 5–6` of `Introduction.md:354` rolls. |
| REC-05 | 6.1 | [cues](requirements-cues.md) | `30 percent chance`, `10% chance` and `75 percent likely` roll `1d100<=N`. A `cumulative` percent chance fills `1d100<=N*` and does not roll. A bare `N percent` stays plain. |
| REC-06 | 6.1 | [cues](requirements-cues.md) | Retired. The plugin does not read note text for advantage. |
| REC-07 | 6.1 | [formula rules](requirements-formula-rules.md) | One bad formula leaves the other formulas of the page clickable. |
| REC-08 | 6.1 | [formula rules](requirements-formula-rules.md) | `×`, `÷` and `/` evaluate. Sign look-alikes read as `+` and `-`. Thousands separators read. A total rounds half up and a division rounds down. A period is a decimal point. |
| REC-09 | 6.1 | [cues](requirements-cues.md) | `DC 15` rolls `1d20>=15`. `DC 8 plus ...` and `DC 8 + ...` leave `1d20>=8+` in the tray and roll nothing. `the DC equals 8 plus ...` is not clickable. |
| REC-10 | 6.1 | [formula rules](requirements-formula-rules.md) | The clickable text equals the formula for each of the cases a to l, with units and unrelated words outside. |
| REC-11 | 6.1 | [formula rules](requirements-formula-rules.md) | A formula rolls in a paragraph, list, callout, table cell and heading. It does not roll in link text, code, frontmatter, block IDs or `^` shapes. |
| REC-12 | 6.1 | [cues](requirements-cues.md) | `+8 bonus` leaves `1d20+8+` and `-10 penalty` leaves `1d20-10+` in the tray. Nothing rolls. `+5 bonus to hit` rolls `1d20+5`. |
| REC-13 | 6.1 | [cues](requirements-cues.md) | The signed number after `attack bonus is`, `attack bonus of`, `modifier is` or `modifier of` rolls `1d20+N`. `attack bonus +9` stays plain. |
| REC-14 | 6.1 | [cues](requirements-cues.md) | `1d8 + 3 + the spell's level` leaves `1d8+3+` in the tray and rolls nothing. `1d4 + 1 (to a minimum score of 1)` rolls at once. |
| TBL-01 | 6.2 | [formula rules](requirements-formula-rules.md) | A formula in any table cell rolls on its own. A formula never spans cells. A cell with two formulas gives two click targets. No row is picked. |
| TBL-02 | 6.2 | [formula rules](requirements-formula-rules.md) | Retired. Table lookup belongs to a separate plugin. |
| TBL-03 | 6.2 | [formula rules](requirements-formula-rules.md) | Retired. The plugin has no picked row. |
| RES-01 | 6.3 | [results](requirements-results.md) | A click fills the tray and shows an Obsidian notice. The note, the clipboard, the sidebar state and the focus do not change. |
| RES-02 | 6.3 | [results](requirements-results.md) | The text of the note reads the same before and after a click. |
| RES-03 | 6.3 | [results](requirements-results.md) | A check shows `total - failed` or `total - succeeded` in the notice and `1d6>=5` then `4>=5` in the tray. |
| RES-04 | 6.3 | [results](requirements-results.md) | The tray shows the exact lines of each listed case, shows 5 dice and `...`, and shows all dice on a tap of the dice-listed line. |
| RES-05 | 6.3 | [results](requirements-results.md) | A rollable text has the theme link colour and the link cursor, and a user snippet can change it. |
| RES-06 | 6.3 | [results](requirements-results.md) | Retired. The rounding rule is part of REC-08. |
| RES-07 | 6.3 | [results](requirements-results.md) | The setting **Notification duration** takes seconds, `0` means click to dismiss, and the default is 5. The plugin uses Obsidian's own notice on every platform. |
| INT-01 | 6.4 | [interaction](requirements-interaction.md) | One tap or click rolls once. A second tap rolls again. The end of a text selection does not roll. In Live Preview the editor places the caret. |
| INT-02 | 6.4 | [interaction](requirements-interaction.md) | Typing, deleting and selecting across a line with 3 formulas leaves the file byte-identical with the plugin on or off. |
| INT-03 | 6.4 | [interaction](requirements-interaction.md) | Tab reaches a formula in Reading mode and Enter or Space rolls it. The command **Roll formula at cursor** rolls in Live Preview. The accessible name equals the visible text. |
| TRY-01 | 6.5 | [tray](requirements-tray.md) | A typed formula with `kh kl dh dl` rolls. Only `>=` and `<=` compare. The Roll and Clear buttons, the 22-example list, the fixed input row and the clear after a successful roll work as listed. |
| TRY-02 | 6.5 | [tray](requirements-tray.md) | After a restart the saved entries are listed newest first with the same formula and result. A partial fill adds none. A typed roll adds one. |
| TRY-03 | 6.5 | [tray](requirements-tray.md) | A click on a log entry leaves its formula in the input without a roll. A tap on the dice-listed line only expands the list. |
| TRY-04 | 6.5 | [tray](requirements-tray.md) | A click on a note formula puts that formula, or its partial formula, in the tray input without focus and without opening the tray. |
| ENV-01 | 6.6 | [interaction](requirements-interaction.md) | Each positive case gives the same clickable text in Reading view and Live Preview. Source mode has 0 clickable elements. |
| ENV-02 | 6.6 | [interaction](requirements-interaction.md) | The target is inline text of at least one line height with no padding, margin or overlay. `isDesktopOnly` is `false`. Nothing is hover-only. |

## Old section 9: the coverage checklist

The old file had a section 9, "Coverage checklist". It was a table for the cutover. Each row had a tick box, one outcome, the requirement IDs and a disposition (Keep, Redesign). It also listed the retired IDs for reference.

The new baseline does not copy this section. The review `dice-req-review.md` (item g) is a local file under `.agents/`, which Git ignores. It found that the checklist restated outcomes that the requirement parts already hold. It found no outcome that only the checklist held. The [Testable outcomes](#testable-outcomes) table above holds the same outcome for each ID in one line.

The checks of the old rows live in these places now:

- The unit tests under `test/` and the corpus `test/fixtures/corpus.json` check the recognition, the evaluation and the interaction outcomes. Many tests name the requirement ID in the test text.
- The manual tests in [Run the manual tests](../../how-to/run-manual-tests.md) check what a unit test cannot reach. Each test has a "Traces to" line with its requirement IDs.
- The trace table in [Manual test coverage](../../reference/test-coverage.md) maps 11 IDs to the manual tests. The other IDs have only unit tests. Inference: no document lists, for each ID, the unit tests that check it.
- The cutover steps and their three final checks are in [Cut over from Dice Roller Lite](../../how-to/cut-over-from-dice-roller-lite.md).

The old file at commit `eaabf15` holds the full table, with the dispositions and the revision notes of each row.

## Other decision classes

The new decision ledger holds the question IDs Q1 to Q44, the backlog items, the keep or drop lines K1 to K5, and the candidates C1 to C5. The [design constraints](design-constraints.md) hold the spikes and the build decisions D1 to D3 and O1 to O10.

## Wording kept as the user stated it, or kept long

- The words of the user in Q34, Q36 (revised), Q41, Q42, Q43 and Q44 are verbatim in the [decision ledger](decisions.md).
- The phrase "by default" of Q23 is kept in RES-01. It leaves room for an opt-in setting.
- Style 5 of the tray styling (TRY-01) is still an open point for the user. The rewrite did not close it.
- Three sentences still have more than 30 words. They are the list of 22 approved examples in the [tray](requirements-tray.md) part (31 words) and two count lists in the [design constraints](design-constraints.md) (33 and 39 words). A split would cut a list into parts that carry no meaning alone.
- Measurement method: a throwaway script split each line that is not a table row, a heading, a quote or a code block into sentences. It cut after a full stop, a question mark or an exclamation mark that a capital letter, a bracket or a quote follows. It took each list item as a sentence start. It counted each inline code span as one word and each link as its text. The script is deleted.
- The first count, before the split of the long sentences, was 20 sentences over 30 words. Of these, 15 were in the seven requirement files and 5 in the other parts. 16 had 31 to 35 words and 4 had 36 to 41 words. The earlier statement "about 15 have 31 to 35 words" understated this. A count that also counts the words inside code spans finds more, because example lines and quoted vault lines then count. Those are not counted here.
- The split kept each condition with its result. Where a story line had a "so that" clause, the clause became a short sentence that starts with "With this, I can".
- The rewrite uses lists in place of long semicolon chains. The old text had many. The new text has no semicolon chain.

## Choices that the reviewer should confirm

- The provenance codes and the dispositions of the old file are not carried.
- The old sections 10.3 (manual test plan) and 10.4 (ranked next work) are not copied. The old file says that another protocol superseded 10.3.
- The vault count tables of sections 3.1, 3.2, 3.3 and 6.2.1 are summarised in the [evidence](evidence.md). Some secondary counts, such as the words that follow `chance` and the per-folder counts, are not carried.
- The marks [V], [I], [U] and [USER] became words or no mark.

## Where the rewrite changed the form but not the meaning

- Dated amendment paragraphs and the revision notes of the old header moved to the [history](history.md) and to the [decision ledger](decisions.md).
- Vault counts that the requirements did not need for their acceptance moved to the [evidence](evidence.md) in summary form. The old file at commit `eaabf15` holds the full tables.
- The marks [USER], [I], [U] and [V] became the words "user decision", "inference", "unverified" and no mark. The index explains them.
- The provenance codes and the dispositions of the old file are not carried. The index says so.
- The manual test plan of section 10.3 and the ranked next work of section 10.4 are not copied. The [manual tests](../../how-to/run-manual-tests.md) guide and the [plan](plan.md) hold the current versions.
- The citations of the spike reports in `.agents/` are replaced by the findings and by a pointer to git history (see the [design constraints](design-constraints.md)).
