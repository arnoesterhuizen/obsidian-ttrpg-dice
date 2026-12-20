# Dice roller requirements: formula rules

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This part says how the plugin reads operators and numbers, where a formula starts and ends, where recognition applies, and how table cells work. The [cues](requirements-cues.md) part says which text rolls.

## Requirements

**REC-07 Formulas never break other formulas**

As a reader, I want one bad formula to leave the rest of the page clickable. An odd formula then costs me only itself.

Acceptance: see PE-04. The old plugin had a defect here. `processor.ts` used `return` where `continue` was right.

**REC-08 Operator and number normalisation**

As a reader, I want all four arithmetic operators `+ - * /` to evaluate correctly, `×` to mean multiplication, `÷` to mean `/`, and thousands separators to be understood. Printed-book formulas then roll as written. Source: user decision.

### Division

- `/` evaluates as division with the same precedence as `*`.
- Acceptance: `(1d8 + 3) / 2` and `(1d8 + 3) ÷ 2` both roll. `(8d8 + 16) ÷ 2` in `26 ((8d8 + 16) ÷ 2)` rolls, and the printed `26` stays outside (REC-10 case d).
- Fractions and ranges (`1/2`, `120/480`) are not formulas and do not roll.
- Plain text uses `÷` in five places that are not dice formulas (`Wager ÷ 7`, `Speed ÷ 10`). They do not roll, because no dice term is on either side.
- The old plugin evaluated `/` correctly. In the old vault output, 26 hit-point formulas failed because of `floor(...)` and not because of `/`.

### `×` and `÷`

- The plugin translates `×` to `*` and `÷` to `/` when it interprets a formula. The note text does not change.
- This applies to every roll, including a formula that the user types in the tray (TRY-01, A2-04). Typing `2d6 × 10` or `(8d8 + 16) ÷ 2` rolls like `2d6 * 10` and `(8d8 + 16) / 2`.

### Sign look-alikes

User decision, revision 11. Wherever `+` or `-` is a sign or an operator in a cue or a formula, the plugin accepts the look-alikes too. It normalises them to ASCII `+` and `-` when it interprets the text. The note text does not change.

- Candidate set. Inference: the user named only U+2212 and U+2013. The set below is the author's list.
  - U+2212 minus sign
  - U+2013 en dash
  - U+2012 figure dash
  - U+2010 hyphen
  - U+2011 non-breaking hyphen
  - U+FE63 small hyphen-minus
  - U+FF0D fullwidth hyphen-minus
  - U+FF0B fullwidth plus sign
  - U+FE62 small plus sign
- Left out on purpose (inference): the em dash U+2014 and the horizontal bar U+2015. They read as punctuation and have 0 uses before a digit in the vault.
- Only U+2212, U+2013 and U+2012 occur in the vault.
- Acceptance: `1d4−1`, `1d6–1` and `1d4-1` all roll `1d4-1`. Real examples: `book/Out of the Abyss/Chapter 15 - The City of Spiders.md:103` (`1d4−1 drow`) and `book/Hoard of the Dragon Queen/Chapter 6 - Castle Naerytar.md:340` (`1d6–1`).
- The en dash does not turn a range into a formula. A formula needs a dice term (REC-10). `5–6`, `01–50` and `1–2` stay plain. A sign directly after a letter or digit, where it is not an operator between two operands, is not read as a sign.

### Rounding

User decision, revision 12 (decision 1), scope confirmed in revision 13 (Q40), division changed on 2026-12-17 (Q44). This replaces the old wording "rounding works as normal".

- A total such as 3.5 rounds to 4. This is round half up. The plugin adds one half and takes the floor.
- Scope (Q40): the rule applies to the displayed total, the notice total and both sides of a comparison. It does not apply to the intermediate lines of the tray steps (RES-04). Those lines stay unrounded.
- Negative values (Q40): 3.5 gives 4, 2.5 gives 3, -2.5 gives -2 and -3.5 gives -3. The plugin does not round away from zero.
- Division (Q44, option (b), 2026-12-17): a division rounds down to the next lower whole number. It is the floor. 28.5 gives 28 and -3.5 gives -4. The plugin rounds down where the division happens. Every other fraction keeps round half up. `5*0.5` gives 3. The user said: "Let's go with option two regarding rounding, until I get conclusive guidance to the contrary."
- Acceptance: `(8d8 + 16) ÷ 2` with the dice summing to 33 gives 49 / 2 = 24.5 and shows 24. `(1d8+3)/2>=4` rolled 4 compares 3 (from 3.5, rounded down) with 4 and fails.
- `(1d8+3)/2` rolled 4 shows `(4+3)/2` in a step and `3` as the total.
- The plugin does not carry over the rounding settings of the old plugin.

### Decimals and the period

User decision, revision 12 (decision 2, option B). A period is a decimal point only. It is not a thousands separator.

- `1d6 * 0.5` and `2.5 + 1d4` parse as decimals. `1.000` is one, not one thousand.
- Inference: a decimal needs a digit on both sides of the period. A full stop after a number at the end of a sentence (`2d6.`) is a boundary (REC-10).
- Decimals do not occur inside a dice formula in the vault. The user chose the rule for the decimal case.

### Thousands separators

User decision, revision 7. The vault generator writes a configurable separator. The plugin reads a formula's numbers correctly whichever common separator the vault used. The plugin does not know the separator in advance. It has no setting for it.

- `4d6 × 1 000` (thin space), `4d6 × 1,000` (comma), `4d6 × 1 000` (plain space, under the Q28 rule below) and `4d6 × 1000` (none) all roll as 4d6 times one thousand.
- Named by the user: comma `,`, space U+0020 and thin space U+2009. The user's words "any other common" separator are open for the design to list.
- Candidates (inference, the author's list): narrow no-break space U+202F, no-break space U+00A0, apostrophe `'` (U+0027), right single quotation mark `’` (U+2019), and no separator at all (`1000`).
- The period is not a candidate (decision 2).
- The apostrophe has one hazard. `book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834` holds `4'6"` in the same row as `+2d12` and `×(1d4)`. The text `4'6` must never read as a number. The rule "1 to 3 digits, then groups of exactly 3 digits" excludes it.
- A comma also serves as a decimal mark in some locales. This vault writes decimals with a period, so the comma stays a separator.
- The plain-space rule (Q28, the proposal of the document, accepted in revision 8):
  - A plain space is a thousands separator only inside a number that follows an operator (`× 10 000`, `* 1 000`). The number is the digits before the space and a group of exactly three digits.
  - A plain space directly after a dice term is never a separator. `1d6 100 gp gems` is the formula `1d6` and then `100 gp` outside it. It is not a die with 6,100 faces.
  - Inference: no other position of a plain space is a separator. No vault text needs another. This reading keeps `10 500 gp gemstones` and `4 100-foot-long coils` plain.
- Accepted behaviour (decision 3, revision 12): the start of a formula and the position right after an opening parenthesis do not count as "after an operator". `10 000 + 1d6` at the start of a formula and `(10 000 + 1d6)` after a parenthesis are not read as ten thousand. The `10` and the `000` stay separate. `1d1 + 10 000` is 10,001. `1d20+5 100` is read as 5,100 after the `+`. A thin space or a comma between digits is a separator in every position, including the start.
- Acceptance: `(1d4 + 1) × 10 000 gp` with a plain-space `10 000` clicks as `(1d4 + 1) × 10 000` with `gp` outside. `1d6 100 gp gems` clicks as `1d6`, and `100 gp gems` stays outside. `3d6 500 gp gems` clicks as `3d6`.
- A number with a unit ends the formula (REC-10). A separator inside a number does not end the formula. In `(1d4 + 1) × 10 000 gp` the clickable formula is `(1d4 + 1) × 10 000`.

Where a compound formula starts and ends is REC-10.

**REC-10 Formula boundaries in text**

As a reader, I want the clickable part of a printed expression to be exactly the dice formula. Units and unrelated words stay outside it. A click then rolls what the book rolls. Source: user decision.

The user's cases a, a2 (derived from a), b, c, d and e are the source of truth. The rule below reproduces every row. Constructed cases are marked as inference.

| # | Text | Clickable formula | Outside | Source |
|---|---|---|---|---|
| a | `(1d6 + 1) × 10 gp` | `(1d6 + 1) × 10` | `gp` | `variant-rule/Downtime Activity Buying a Magic Item.md:47` |
| a2 | `(1d4 + 1) × 10 000 gp` (thin space) | `(1d4 + 1) × 10 000` | `gp` | the same note, line 50. Inference: derived from case a and REC-08. |
| b | `90 lb. + 2d12 × (1d4) lb.` | `2d12 × (1d4)` | the leading `90 lb. +` and `lb.` | The user's example, as one line. The vault has a table row with separate cells (`book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834`: `\| 90 lb. \| +2d12 \| ×(1d4) lb. \|`). A formula never spans cells (Q30). So `2d12` rolls on its own and `1d4` rolls on its own. The combined roll works only in one cell or in prose. |
| c | `1d10 × 10 hours` (the user wrote `d10 × 10 hours`) | `1d10 × 10` | `hours` | `table/Long-Term Madness.md:11` |
| d | `135 (15d12 + 75)` | `15d12 + 75` | `135` and the parentheses | The user's example. The vault note `creature/Adult Brass Dragon.md:38` reads `172 (15d12 + 75)`. |
| e | `5 ft. × 7 ft.` and `2 × your proficiency` | none | everything | `item/Carpet of Flying 5 Ft 7 Ft.md:24`, `species/Shifter.md:35` |
| f | A table cell with more than one formula (Q33): `1d6 visiting dignitaries (nobles) and 2d4 guards`, `reduce visibility to 1d6 feet for 1d4 hours`, `Roll 1d6. On a 1, you regain 2d10 Hit Points; on a 2, ... regains 2d10 Hit Points` | Each separate formula is its own click target: `1d6` and `2d4`, then `1d6` and `1d4`, then `1d6`, `2d10` and `2d10`. | The words between them, and the units. | `book/Baldurs Gate Descent Into Avernus/Baldurs Gate Gazetteer.md:672`, `table/Desert Encounters - Levels 5 - 10.md:43`, `table/Wild Magic Surge.md:36` |
| g | `3d6 × 10 feet` | `3d6 × 10` | `feet` | `creature/Yan-c-bin.md:122` |
| h | `10 gp + 2d6` (constructed, inference) | `2d6` | `10 gp +`, a number with a unit that starts the run, with its operator | Derived from rule 3. |
| i | `1d6 100 gp gems` | `1d6` | `100 gp gems` | `book/Storm Kings Thunder/Chapter 3 - The Savage Frontier.md:387` (Q28, REC-08) |
| j | `4d6 × 1,000 gp` and `1d6,2d6` (the second is constructed, inference) | `4d6 × 1,000`, then `1d6` and `2d6` as two formulas | `gp`, and the comma of the list | The rule on separator and boundary below (A2-03). The first text is the old marker text of 14 markers in 6 notes. |
| k | `26 ((8d8 + 16) ÷ 2)` | `(8d8 + 16) ÷ 2` | `26` and the outer parentheses | `creature/Reduced-threat Basilisk.md:29` |
| l | `Hit: 1d10 + 3 + the spell's level Slashing damage` (decision 7, revision 12) | `1d10 + 3` | the dangling `+` and the words after it (`the spell's level Slashing damage`) | `creature/Aberrant Spirit.md:59`. The same line holds `Melee Attack: Bonus equals your spell attack modifier`, which has no signed number and does not roll (REC-02). Since 2026-12-18 the clickable text stays `1d10 + 3`, but a click does not roll it. It fills the tray with `1d10+3+` (REC-14). |

The rule below is an inference. The user's cases and the vault text are the source. The author rewrote the rule in revision 11 (A2-01) so that it reproduces every case.

An operand is one of these:

- a dice term (`NdN`, `dN`)
- a plain number
- a number with a unit, that is, a number directly followed by a unit word (`10 gp`, `10 hours`, `90 lb.`, `5 ft.`)
- a parenthesised group

A formula is the longest run of operands joined by the operators `+ - * / × ÷` (and the sign look-alikes of REC-08). The run contains at least one dice term, directly or inside a parenthesised group.

1. Unit words are never inside the clickable text. A unit word ends the run. Whatever follows it starts a new run.
2. A number with a unit is part of the formula when it is the right operand of an operator. The operator joins it to a dice term or to a parenthesised dice formula. The left side of that operator already holds a dice term. The number is inside and the unit word is outside. `(1d6 + 1) × 10 gp` clicks `(1d6 + 1) × 10`. `1d10 × 10 hours` clicks `1d10 × 10`. `3d6 × 10 feet` clicks `3d6 × 10`.
3. A number with a unit that starts the run is not part of a formula. The operator after it is outside too. In `90 lb. + 2d12 × (1d4) lb.` the leading `90 lb. +` is outside and the formula is `2d12 × (1d4)`. A number with a unit and no dice term on either side of its operator is not a formula. `5 ft. × 7 ft.` does not roll. A run with no dice term does not roll. `2 × your proficiency` does not roll.
4. A plain number (no unit) with an operator and a dice term on the other side is an operand (`2 × 1d6`, `1d6 + 2`).
5. A number and a parenthesised formula with no operator between them (`135 (15d12 + 75)`) are separate. The number is not an operand. Parentheses that wrap the whole run are outside the clickable text. Examples: the printed `(15d12 + 75)` and the outer pair in `26 ((8d8 + 16) ÷ 2)`. Parentheses that group part of a run are inside. Examples: `(1d6 + 1) × 10` and `2d12 × (1d4)`.
6. `×` and `÷` join only when one side already holds a dice term or a parenthesised dice formula (rule 2).
7. A thousands separator inside a number is part of the number (see the separator rule below). With a plain-space separator the Q28 rule applies. A plain space is part of a number only after an operator and never right after a dice term. `1d6 100 gp gems` ends the formula after `1d6`.
8. A formula never spans table cells (Q30). The cell boundary cuts the run. An operator at the edge of a cell with no operand inside that cell is outside the formula. `+2d12` in one cell rolls `2d12`. `×(1d4) lb.` in the next cell rolls `(1d4)` as `1d4`.

A cell may hold more than one formula (Q33, revision 9). Q33 corrects the revision 8 reading of Q30. The user's intended meaning: a single formula does not span multiple table cells, but one cell may contain more than one formula. Every separate formula in a cell is its own click target and rolls independently. Nothing caps the number per cell. This is the same behaviour as in a paragraph.

Where one formula ends and the next begins (inference, derived from the rules above):

- A run ends at the first character that is not part of it. These characters end a run:
  - any word that is not a dice term or a number (`and`, `or`, `to`, `for`, a unit)
  - a closing bracket that is not matched inside the run
  - a semicolon
  - any comma or full stop that is not a thousands separator
- Separator versus boundary (A2-03, revision 11, changed in revision 12):
  - A comma directly between a digit and exactly three digits is a thousands separator. The three digits are not followed by another digit. The comma does not end the run (`4d6 × 1,000`).
  - A period between two digits is a decimal point. It never separates thousands and does not end the run (`1d6 * 0.5`).
  - Any other comma, any semicolon and any period that is not between two digits is a boundary. A full stop after `2d6` at the end of a sentence is a boundary.
  - The digit before a separator belongs to a plain number and not to the face count of a dice term. `1d6,100` is `1d6` followed by a boundary. `1d6,2d6` is two formulas, because the comma is not followed by three digits.
- Two runs separated by anything other than an operator are two formulas.
- Operators `+ - * / × ÷` and the sign look-alikes between two operands join them into one formula. `1d6 + 2d8` and `1d6 + 2` are one formula each. `1d6 + 2 or 2d8` is two formulas (`1d6 + 2`, then `2d8`).
- The en dash is a look-alike of the minus (REC-08). `1d4–1d6` is one formula, like `1d4-1d6`. The vault has 0 uses of a dash or minus between two dice terms. The em dash U+2014 stays outside the look-alike set (inference).

Vault evidence for Q33 (scan of 2026-12-13, a heuristic script, so these counts are inference): 398 table cells in 131 notes hold two or more separate formulas. No ambiguous case was found. A dice term joined to another by `/`, a hyphen, an en dash or an em dash occurs 0 times in the whole vault. The words `or`, `to` or `and` with nothing else between two dice terms occur in 4 notes, all in prose (for example `spell/Toll the Dead.md:59`: `2d8 or 2d12`, two formulas). A cell such as `1d8 / 2d10` does not occur. If it did, the rule reads it as one division formula.

Formulas that visibly continue across a cell boundary stay apart:

- 5 rows in 2 notes follow the Q30 case: `book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834-836` and `book/Mordenkainens Tome of Foes/Chapter 4 - Gith and Their Endless War.md:461-462`. Each cell is read on its own. `2d12` and `1d4` (or `2d4`) roll separately, `90 lb.` does not roll, and the plugin offers no combined `2d12 × (1d4)`.
- 8 header cells end in a dangling `+` (`| d100 + | Result |` at `book/Waterdeep Dragon Heist/Chapter 2 - Trollskull Alley.md:443`). `d100` rolls and the `+` is outside it.
- 8 rows in 2 notes have a formula cell followed by a cell that starts with `+8` (`table/Building Your Own Traps - Building a Trap.md:10-13`: `| 5 (1d10) | +8 |`). The `+8` is a separate column and not an operand of `1d10`.

**REC-11 Where recognition applies**

As a reader, I want formulas to be clickable wherever they appear in a note body, except in link text and code. A formula in a heading or a table cell works and a link is still a link. Source: user decision (accepted proposal).

Acceptance:

- Recognition applies in paragraphs, lists, callouts, table cells and headings.
- Recognition does not apply in wikilink text or link text (`[[item/1 Longsword|+1 Longsword]]`, 540 in the vault), inline code, fenced code, frontmatter, block IDs or `^` shapes (PE-05).
- Table cells (revision 7): a formula in any table cell rolls, header and body alike. A header formula (`d6` in `deity/Thassa.md:102`, `1d100` in `facility/Cabinet of Curiosities.md:40`) is one case of the rule. A body-cell formula (`facility/Gaming Hall.md:30`: `1d6 × 10 GP`) is another. Neither case has a table-specific rule (REC-01, TBL-01).
- A formula never spans cells, and a cell may hold more than one formula (Q30 in revision 8 and Q33 in revision 9). Each cell is read on its own. A formula split over two cells is two formulas. Several separate formulas in one cell are each clickable (REC-10 case f).
- The same formula behaves the same in a table cell (header or body) and in a callout (`> ` prefix) as in a plain paragraph.

Link text (spike S1 finding F2, revision 12). Inference: the user confirms only if they disagree.

- REC-02 cues are often link text in real content. Examples: `[[ability/Dexterity|Dexterity]] +5` (the cue word is inside the link, the number is outside), and `[[variant-rule/Proficiency|Proficiency Bonus]]` after `DC 8 plus your Dexterity modifier and`.
- Read literally, "does not apply in link text" would stop these cues.
- Reading applied: the display text of a link may serve as a cue word for a match. It is never part of the clickable text. The plugin drops a match whose clickable text would fall inside link text, code or another excluded context. A tap on the link still follows the link. The same holds in Live Preview.
- This clarifies REC-11 and is consistent with REC-02 and PE-07. It is not a new behaviour.

Implementation defaults that the requirements do not state (inference, spike results):

- Math (`$...$`), `%%` comments, raw HTML and bare URLs are excluded like code. A URL such as `https://example.com/1d10` does not roll.
- A soft line break inside a paragraph is a hard boundary for a formula (spike S1 F6).

Paths (spike findings S1 and S2): Reading mode reaches the text by one flatten-and-map walk per text block. Live Preview reaches body and callout text with editor mark decorations. Live Preview reaches plain table cells only through the post-processor path. See ENV-01 and TBL-01.

## Tables

Decided (Q12, revision 5, confirmed for body cells in revision 7): table and list lookups are not part of this plugin. They go to a separate plugin ([out of scope](out-of-scope.md)). This plugin keeps one thing for tables: a dice formula in any table cell, header or body, rolls a number.

**TBL-01 A dice formula in a table cell rolls a number**

As a DM or player, I want a dice formula in a table to roll when I click it. The formula can be in a header cell or a body cell (`d6`, `d100`, `2d6`, `1d6 × 10 GP`). It is written as plain text with no marker. I get the number and, for a header die, look up the row myself. Source: user decision.

Acceptance:

- Formulas in table cells roll, body cells and header cells alike. A header formula such as `1d100` is one case of this rule and not a separate feature (revision 7).
- No `dice:` prefix, no backticks and no other marker is needed (PE-01, PE-07).
- A formula never spans table cells, and a cell may hold more than one formula (Q30, corrected by Q33). The earlier wording "one formula per cell" did not mean a limit of one per cell.
  - Each cell is read on its own. A formula split over cells is two separate formulas. An operator at a cell edge with no operand inside that cell is outside the formula (REC-10).
  - Example (`book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834`): in `| 90 lb. | +2d12 | ×(1d4) lb. |` the second cell rolls `2d12` (the leading `+` is outside). The third cell rolls `1d4` (the leading `×` and `lb.` are outside). The plugin does not offer the combined roll `2d12 × (1d4)`. If the user wants the combined roll, the converter writes it in one cell.
  - A cell with several separate formulas makes each of them clickable on its own, as in a paragraph (REC-10 case f). `table/Desert Encounters - Levels 5 - 10.md:43` (`reduce visibility to 1d6 feet for 1d4 hours`) gives two click targets, `1d6` and `1d4`. Clicking `1d6` rolls `1d6` only. Clicking `1d4` rolls `1d4` only. The two never merge into one roll. The words between them do not roll.
- A click does what every roll does. The tray gets the formula and shows the steps. The notice shows the total. The text does not change (RES-01, RES-02). Nothing else happens. No row is picked, highlighted or read from the table. Table and list lookup is out of scope.
- There is no table-specific recognition rule. A cell is ordinary text. REC-01, REC-10 and REC-11 decide what is clickable. A cell with extra text still works, because only the formula part is clickable. The one table-specific cue in this spec is unrelated to formulas: the `Save` and `Mod` row label for bare signed numbers (REC-02, Q21). The cell edge is a boundary that stops a formula (Q30, Q33). It is not a cue.

Acceptance, header cells (the plain text form is an inference):

- `| d6 | Circumstance |` (`deity/Thassa.md:102`) rolls `d6`.
- `| Adult d100 |` (`table/Creating a Hoard - Hoard Gems.md:8`) rolls `d100`. `Adult` stays outside.
- `| Effects (lasts 1d10 minutes) |` (`table/Short-Term Madness.md:13`) rolls `1d10`. `minutes` stays outside.
- `| Cursed Item Chance (1d100) |` (`facility/Cabinet of Curiosities.md:40`) rolls `1d100`.
- `| d100 + Days | Result |` (`variant-rule/Downtime Activity Running a Business.md:18`) has `d100` as the clickable text, because `Days` is not an operand (REC-10). Since 2026-12-18 a click on it fills the tray with `d100+` and does not roll (REC-14).
- A capital `D` before digits does not make a header formula (REC-01, B21). `| D8 | Name |` does not roll.

Acceptance, body cells (plain text):

- `| 01–50 | 1d6 × 10 GP |` (`facility/Gaming Hall.md:30`) rolls `1d6 × 10`. `GP` stays outside.
- `| Handaxe | +5 | 1d6+2 | 5 ft | ... |` (`character/Grut Backup.md:132`) rolls `1d6+2`.
- The range cell `01–50` does not roll. It has no dice term.
- Formula-shaped text that must not roll in a cell: `^1d8` and `^7d8` inside a wikilink target (`table/Faction Relationships - Faction Attitudes.md:11`). Link text and block IDs are excluded (REC-11, PE-05).

Spike findings (S1 and S2, revision 12). These are evidence and not decisions.

- Reading mode: a table is one section. Each `td` and `th` is its own text block. The rules "a formula never spans cells" and "several formulas in one cell" need no extra code. Inference: this holds for the markup.
- Live Preview: a plain table is a widget, and editor decorations do not reach inside it (verified by a forum bug report and a staff-style reply). Each cell goes through the Markdown post-processor. So table cells need the Reading-mode post-processor path and not a CodeMirror mark.
- Unverified: a tap on a cell may switch it to the cell editor before the roll and destroy the span (risk R1, manual tests S2-T3 and S2-T9).
- Unverified: whether the callout stat tables of the vault (`> | Save | +2 |`) are drawn as pipe text lines (editor path) or as a widget (post-processor path). Sources conflict. Manual test S2-T1 decides it.
- The `Save` and `Mod` row label is easy to read in Reading mode (`closest("tr")`, first cell). It is unverified in the per-cell Live Preview path (R3, S2-T6).

**TBL-02 (retired)** Roll a table from elsewhere. Retired by decision (Q12). Cross-note table rolls belong to the separate table plugin.

**TBL-03 (retired)** The roll result is readable (the picked row shown with working links). Retired by decision (Q12). This plugin has no picked row.
