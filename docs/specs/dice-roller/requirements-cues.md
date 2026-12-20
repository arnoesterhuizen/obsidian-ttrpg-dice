# Dice roller requirements: cues

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This part says which text rolls, which text fills the tray, and what each click puts in the tray. The [formula rules](requirements-formula-rules.md) say how the plugin reads numbers and where a formula starts and ends. The [results](requirements-results.md) part says what the tray and the notice show. All requirements follow the [principles](requirements-principles.md).

Section 3.4 and section 3.5 of the old file held the cue list and the signed-number contexts. They are here. The vault counts that supported them are in the [evidence](evidence.md).

## Cue list

The user accepted this list in revision 4. All identified patterns with the identified keywords are in scope. Rows marked **[F]** lean on markup, a line prefix, a line position or a table layout as written. PE-07 applies to them.

| # | Pattern | A click does |
|---|---|---|
| 1 | A dice expression `NdN` or `dN`, with `+ - * × / ÷` | Rolls the formula (REC-01). |
| 2 | The word `Attack:` followed by a signed number. Nine labels end in `Attack:`, for example `Melee Weapon Attack:` and `Ranged Spell Attack:`. | Rolls `1d20+N` (REC-02). |
| 3 | `+N to hit`, `+N bonus to hit`, `+N to hit with spell attacks`. | Rolls `1d20+N` (REC-02). `+N bonus to hit` rolls at once and is not the REC-12 fill. |
| 4 | The shape `\d+ \([+-]\d+\)`, a number and then a signed number in parentheses. Only the signed number is clickable. | Rolls `1d20+N` (REC-02, Q34). |
| 5 **[F]** | As written: the `Saving Throws` list `[[ability/X\|X]] +N`. The formatting-independent form is an ability name followed by a signed number (`Dexterity +5`). | Rolls `1d20+N`. |
| 6 **[F]** | As written: the `Skills` list `[[skill/X\|X]] +N`. The formatting-independent form is a skill name followed by a signed number (`Perception +11`). | Rolls `1d20+N`. |
| 7 **[F]** | The cells of a stat-table row with the label `Save` or `Mod`. No text-only form exists. Decided: the row label is the cue (Q21, option A). | Rolls `1d20+N`. |
| 8 | `Recharge N-6` and `Recharge 6`. The whole `Recharge 5-6` is clickable. | Rolls `1d6>=N` (REC-04). |
| 9 | `DC N`. Only `DC N` is clickable, in all contexts. | Rolls `1d20>=N`. Where `plus` or ` + ` follows, it fills the tray `1d20>=N+` and does not roll (REC-09). |
| 10 | `N percent chance`, `N% chance` and `N percent likely`. A bare `N percent` stays plain. | Rolls `1d100<=N`. A `cumulative` percent chance fills the tray `1d100<=N*` and does not roll (REC-05). |
| 11 | A dice formula in a table cell, header or body. | Rolls the formula. No row lookup (TBL-01). |
| 12 | `+N bonus` and `-N penalty`. | Fills the tray `1d20+N+` or `1d20-N+` and does not roll (REC-12). |
| 13 | `attack bonus is +N`, `attack bonus of +N`, `modifier is +N`, `modifier of +N`. | Rolls `1d20+N` (REC-13). |
| 14 | A formula followed by `+` or `plus` and a word. | Fills the tray with the formula and `+`. Does not roll (REC-14). |

Each hand-authored sheet table has no cue. The user rewrites those tables to the expected format (Q24).

Test of the two simplifications of the user (revision 4), kept as decisions:

- `Attack:` alone is enough, with two refinements. The cue needs a signed number after it. Matching ignores the emphasis characters `*` and `_` between `Attack` and `:` and between `:` and the number. The case of the cue is not significant (Q17). A lowercase `attack: +8 to hit` rolls.
- Row 4 replaced the shape `[+-]\d+ \(\d+\)` in Q34. The old shape matches 0 lines in the vault output. The [evidence](evidence.md#the-initiative-shape) holds the history.

## Signed-number contexts

A bare `+N` or `-N` has no cue of its own. The same text `+5` is a roll in a statblock row and a plain value in a `Proficiency Bonus` line. A signed number rolls only when it carries a cue in the same text run. The cue is a word before it (`Attack:`, an ability name or a skill name), a phrase after it (`to hit`, `bonus to hit`), or a cue shape (`\d+ \([+-]\d+\)`). A bare `+5` alone has no cue and does not roll. This keeps the `Proficiency Bonus` values plain without reading the label line. The user accepted this grouping.

Contexts where a signed number rolls `1d20+N`:

| Context | Example |
|---|---|
| An attack line with `Attack:` and a signed number | `Melee Weapon Attack: +4 to hit, reach 5 ft.` |
| A spell attack inside a spellcasting line | `(spell save DC 17, +10 to hit with spell attacks)` |
| A prose `+N to hit` or `+N bonus to hit` | `Each ballista has a +6 bonus to hit` |
| The shape `\d+ \([+-]\d+\)` for an initiative line or an ability score. The signed number rolls. The leading number does not. | `> : 20 (+10)`, `15 (+2)` in a table cell, `a Strength score of 19 (+4)` |
| A name of an ability or a skill followed by a signed number **[F]** | `Saving Throws: Dexterity +5, Wisdom +6`, `Skills: History +7, Perception +11` |
| The cells of the `Save` row and the `Mod` row of a stat table **[F]** | `> \| Save \| +2 \| +0 \| +1 \|`, `> \| Mod \| +9 \| -2 \| +6 \|` |

A prose `+N bonus` is not in this table. It is the REC-12 partial fill.

Contexts where a signed number does not roll:

| Context | Example |
|---|---|
| A `Proficiency Bonus` value | `> : +5` under `Proficiency Bonus`, `**Proficiency Bonus** +2` |
| A magic item name or an enchantment | `[[item/1 Weapon\|+1 Weapon]]`, `[+1] Weapon` |
| A frontmatter value (PE-05) | `bonus_weapon: "+1"`, `title: "+1 Firearm Bullet"` |
| A quantity in prose that is not a bonus or a penalty | `(-5 ft. speed per 25 damage taken)` |
| A table cell that is not a d20 modifier | `\| Picture or other likeness \| -2 \|` |
| Other signed numbers in level tables and feature text | `**ASI (Level 4)** +2 Wisdom (16 -> 18)` |
| A map coordinate | `-17.316` |
| A range, a list bullet, a year or a version | `5-6`, `97-00`, `- `. A sign after a letter or digit is not a sign. |

A `-N penalty` in prose was a no-roll case before revision 14. Since revision 14 it is the REC-12 partial fill.

Sign look-alikes (user decision, revision 11): every cue that accepts `+` or `-` also accepts the look-alike signs of REC-08. The plugin normalises them to ASCII `+` and `-` when it interprets the text. The note text does not change. A look-alike sign alone never rolls. `(–35000 DR to–30000 DR)` has no cue and stays plain.

Unverified: the scan did not look for years and version numbers as signed numbers. The class "other signed numbers" is a heuristic. Nobody audited it line by line.

## Requirements

**REC-01 Dice expressions in prose**

As a player, I want a dice expression in text (for example `2d6 + 3`, `1d12`, `4d6 × 1 000`) to be rollable. Damage, healing and costs are then one click.

Acceptance:

- The plugin understands `NdN`, `dN`, `+ - * /`, parentheses and spaces around operators. It translates `×` and `÷` to `*` and `/` at roll time (REC-08).
- A click puts the formula in the tray and shows the step-by-step result (RES-01, RES-04).

Case of the letter `d` (user decision, 2026-12-18, backlog B21, option (ii)):

- A dice term with a count (`NdN`) is read with `d` or `D`. `2D6` rolls like `2d6`.
- A dice term with no count (`dN`) is read only with a lowercase `d`. A `dN` with a capital `D` is not a dice term and does not roll.
- The rule holds in prose, headings and table cells.
- Reason: in the vault, a capital `D` plus digits is nearly always an adventure area key and not a die. Examples are `#### D13. Courtyard`, `areas D7, D8, and D9`, `No D20 Test is needed` and the die-name list `D4, D6, D8, D10`.
- Inference: the vault holds no capital `NdN` form. The case of `NdN` is a recorded choice and not a known need.
- Cost, accepted by the user: a table header cell that holds only `D8` stops rolling. The user did not choose an exception for a table cell that holds only `DN` (option (iii)). PE-08 does not apply, because the user decided the case explicitly.
- Acceptance: `d20`, `a d20` and `1D20` roll. `D13`, `area D2`, `D20 Test` and `| D8 | Name |` do not roll.

**REC-02 Attack, save, skill and initiative bonuses**

As a player, I want a printed bonus such as `+7` to roll a d20 plus that bonus. The bonus can be in an attack line, a Save row, a Skill row or the Initiative line. I then do not retype it.

Behaviour:

- A click puts `1d20+7` in the tray, then shows `14+7`, then `21` (RES-04).
- The printed text stays `+7` before and after the click (RES-02).
- The cues are in the [cue list](#cue-list) and the [signed-number contexts](#signed-number-contexts). The cue is one of these: the word `Attack:` followed by a signed number, an ability or skill name followed by a signed number, `+N to hit`, or the shape `\d+ \([+-]\d+\)` (Q34).
- Only the signed number inside the parentheses of the shape is clickable. The leading number (the passive score or the ability score) is not.
- The signed number after `attack bonus is`, `attack bonus of`, `modifier is` or `modifier of` rolls `1d20+N` in the same way. REC-13 holds the rule.
- A `+N bonus` phrase is not a roll-at-once cue. It is the partial fill of REC-12. `+N bonus to hit` keeps rolling at once as `+N to hit`.

The shape of Q34 (user decision, revision 10, reverses Q27):

- The initiative is written `20 (+10)`, for example `> : 20 (+10)`, and the ability score `15 (+2)` has the same shape. The label `Initiative` is on the line above. PE-07 does not allow a line position as a cue. For this reason the `+N` inside the parentheses rolls `1d20+N` wherever the shape appears.
- Consequence in the vault (about, scan of 2026-12-13): about 2,700 initiative bonuses and about 80 other ability-score modifiers roll. About 20 of the 80 are table cells and about 60 are prose.
- The old initiative shape `[+-]\d+ \(\d+\)` matches 0 lines in the vault output.

Sign look-alikes (user decision, revision 11): every cue above that accepts `+` or `-` also accepts U+2212, U+2013 and the other look-alikes of the REC-08 set. The plugin normalises the sign to ASCII. The note text does not change.

Case (Q17): cue words match case-insensitively as whole words. A signed number is always required. The plugin supports English only and has no locale setting.

Table rows (Q21, option A): in a stat table, each cell of a row with the label `Save` or `Mod` rolls `1d20+N`. The `Mod` row is a new capability (ability check). The row rolls with or without a blockquote prefix. A `+N` cell in a row with any other label does not roll on this rule.

Acceptance:

- PE-07: the same bonus is recognised with or without a blockquote, bold, italic or list prefix. `> Melee Attack: +5`, `- **Melee Attack:** +5`, `*Melee Weapon Attack*: +9 to hit`, `> : 20 (+10)` and `20 (+10)` all roll. In the last two the clickable text is `+10`.
- A bare `+5` alone, as in `> : +5` under `Proficiency Bonus`, does not roll.
- `He has a Wisdom score of 18 (+4).` rolls `1d20+4`. `15 (+2)` in a table cell rolls `1d20+2`. The leading `18` and `15` do not roll.
- `Str 9 (−1)` (U+2212) rolls `1d20-1`. `an Intelligence of 2 (–4)` (U+2013) rolls `1d20-4`. `Attack: −2 to hit` rolls `1d20-2`. The last example is constructed. Inference: the vault has 0 uses of it.
- `(–35000 DR to–30000 DR)` has no cue and stays plain.
- `−5 penalty to passive Wisdom` fills the tray with `1d20-5+` (REC-12).
- `Attack:` without a following signed number does not roll. Example: `Attack: Bonus equals your spell attack modifier`. The vault has 48 such lines.
- Hand-authored sheet tables have no rule (Q24).

**REC-03 Average with formula**

As a reader, I want the printed `135 (15d12 + 75)` form to stay and the formula part to be rollable. The page reads like the book and I can roll when I want. Source: user decision.

Acceptance:

- Only the formula `15d12 + 75` is clickable. The printed average `135` and the parentheses are not (REC-10 case d).
- The plugin reads the plain text form. The old generator mode collapsed `N (formula)` into a marker that showed only the average. That mode dropped the formula from the visible text.
- Example in the vault: `creature/Adult Brass Dragon.md:38` reads `172 (15d12 + 75)`. The user's number `135` is illustrative.

**REC-04 Recharge**

As a DM, I want a click on `Recharge 5-6` to put `1d6>=5` in the tray and show the d6 result, so that I do not roll by hand. Source: user decision.

Acceptance:

- The whole text `Recharge 5-6` is clickable, not only the numbers. It is clickable with or without a heading, list or blockquote prefix. Example: `Mind Blast (Recharge 5–6)`.
- The tray shows `1d6>=5`, then on the next line `4>=5`. Two lines are enough here (RES-04). The notice shows `4 - failed`, or `5 - succeeded` when the roll is 5 or higher (RES-03).

Variants (confirmed by the user, Q18):

- `Recharge 5-6` and `Recharge 5–6` (en dash) give `1d6>=5`.
- `Recharge 4-6` gives `1d6>=4`.
- `Recharge 6` gives `1d6>=6`.
- The explanatory words `Recharge X–Y` (letters, not digits) and `Recharges after a Short or Long Rest` do not roll. About 100 such uses exist.

Decision 6 (revision 12): the line `book/Monster Manual - 2025/Introduction.md:354` holds the words `Recharge X–Y`, the quoted `Recharge 5–6` and the formula `1d6`. The quoted `Recharge 5–6` rolls `1d6>=5` like any other. Words alone cannot separate an explanation from a use, and a false positive is harmless (PE-08). The formula `1d6` on the same line rolls by REC-01. The old statement that this line does not roll is withdrawn.

**REC-05 Percent chance**

As a DM, I want a stated percent chance (`30 percent chance`, `10% chance`, `75 percent likely`) to roll d100 against that percentage. I want a cumulative percent chance to fill the tray so that I can add the occurrence number. Source: user decision.

Trigger, roll at once (Q9, Q26):

- A number, then `percent`, then directly the word `chance`: `30 percent chance`.
- A number, then `%`, then `chance`: `10% chance`.
- A number, then `percent`, then directly the word `likely`: `75 percent likely`.
- Inference: `N% likely` follows by symmetry with `N% chance`. The user named only `N percent likely`. The vault has 0 uses of `N% likely`.
- A bare `N percent` stays plain, for example `20 percent discount` and `10 percent of the crew`.
- Only the words `N percent chance`, `N% chance` or `N percent likely` are clickable. The words after them (`of`, `that`, `to`) stay outside.
- A click rolls `1d100<=N` at once.

Trigger, cumulative partial fill (Q26):

- The whole word `cumulative` (case-insensitive) appears with a percent chance. `noncumulative` is not the whole word. It rolls at once.
- The click works like `DC N plus` (REC-09). It fills the tray input and does not roll.
- Exactly two placements of `cumulative` trigger it. They are the two that occur in the vault.
  - Directly before the number: `a cumulative 20 percent chance`. Inference: the clickable text is `20 percent chance` and `cumulative` stays outside it.
  - Directly between `percent` (or `%`) and `chance`: `a 10 percent cumulative chance`. Inference: the clickable text is `10 percent cumulative chance`, because the word sits between the two words of the phrase.
- No other word is a trigger. `each time`, `per day`, `per round` and similar wording is not read.
- `cumulative` with no percent chance does nothing. In `a cumulative -1 penalty to the AC` the plugin ignores `cumulative`. The `-1 penalty` is a REC-12 partial fill.

What the click leaves in the tray:

- The input holds `1d100<=N*`. For `a cumulative 10 percent chance` the input holds `1d100<=10*`.
- The user types the occurrence number. Typing `2` gives `1d100<=10*2`, which is a 20 percent chance.
- The `|` in the user's example `1d100<=10*|` shows where the user types. It is not text in the tray.
- Decision (Q32, option A, revision 9): Q23 applies unchanged. The plugin places no caret and does not focus the input. The user opens the tray if it is closed, selects the input and types the number after the `*`.
- The click adds no roll to the history. It shows one short notice that a formula is waiting in the tray (Q23, option b). The tray does not open by default and its input does not take focus. The notice wording is a design detail (inference).
- The same applies to the partial fills of REC-09, REC-12 and REC-14.
- Evaluator check (SPIKE-EVAL, verified by a test run of the new evaluator, not of the old lexer): `1d100<=10*2` succeeds on exactly 20 of 100 faces. The evaluator accepts the unfinished `1d100<=10*` as incomplete and not as an error.

Formula and comparison direction:

- The tray gets `1d100<=N`. A stated N percent chance succeeds on a d100 roll of N or lower.
- `1d100<=10` succeeds on faces 1 to 10, which is 10 of 100 faces. `1d100>=10` would succeed on faces 10 to 100, which is 91 faces. In general `>=N` gives a (101-N) percent chance. For this reason `>=` is wrong here.
- Recharge (`1d6>=5`) and DC (`1d20>=15`) use `>=`, because a higher roll is better there.

Tray and notice (roll at once):

- `1d100<=10` rolled 4 shows `1d100<=10`, then `4<=10`. The notice shows `4 - succeeded`.
- Rolled 14 it shows `14<=10` and `14 - failed`.
- RES-03 defines the two words for each comparison direction (Q31).

Real examples: `creature/Dao.md:75`: `30 percent chance`. `item/Wind Fan.md:25`: `a cumulative 20 percent chance of not working` (partial fill). `item/Crown of Horns.md:44`: `a 10 percent cumulative chance` (partial fill). `book/Waterdeep Dragon Heist/Chapter 4 - Dragon Season.md:1624`: `75 percent likely to be noticed` (rolls). `book/Waterdeep Dragon Heist/Chapter 5 - Spring Madness.md:895`: `a noncumulative 20 percent chance` (rolls at once).

**REC-06 (retired)**

Advantage on a d20 roll. Retired by decision. The tray input handles `kh`, `kl`, `dh` and `dl` (TRY-01). The plugin does not scan note text for advantage or disadvantage. The ID stays retired.

**REC-09 DC check**

As a player or DM, I want a click on `DC 15` in `DC 15 Dexterity saving throw` to put `1d20>=15` in the tray and show the d20 result. With this, I can check a roll against a DC. Source: user decision.

Acceptance:

- Only the text `DC N` is clickable, not the whole phrase `DC 15 Dexterity saving throw`.
- Any reader may roll. The reader may be the DM or a player. DC is rollable in all contexts, with no role or context gating. This includes `spell save DC 17` and `escape DC N`.
- The d20 carries no bonus. The player adjusts the formula in the tray (TRY-01).
- PE-07: `DC 15` is recognised with or without a blockquote, list, bold or heading prefix. Examples: `Saving Throw: DC 18` and `**DC 15** Wisdom (Perception) check`.
- Outcome wording follows RES-03 and Q31. `1d20>=15` succeeds on a roll of 15 or higher. A roll of 12 shows `12 - failed` in the notice and `1d20>=15`, then `12>=15`, in the tray. A roll of 17 shows `17 - succeeded` and `17>=15`.
- `DC20` with no space is not recognised, by decision (B22, 2026-12-18). The user fixed the source data.

`DC N plus ...` (user request, revision 6: Q20, Q22, Q23). The user asked: can `DC N` roll at once, and can `DC N plus` fill the formula bar of the tray so that the user types the plus value?

- Trigger (Q22a): `DC N`, then whitespace, then the whole word `plus` (case-insensitive). Or `DC N`, then a space, `+` and a space. Both mean the same.
- Behaviour: the click fills the tray input with the partial formula `1d20>=N+`, for example `1d20>=8+`. It rolls nothing. It shows one short notice that a formula is waiting in the tray (Q23, option b). The notice uses the dismissal setting of RES-07 (inference). The wording is a design detail. The user types the missing bonus and rolls from the tray.
- The tray does not open by default and its input is not focused on click (Q23). A reader with the tray closed sees the notice and opens the tray when they choose.
- Not covered (Q22b): in `the DC equals 8 plus your Dexterity modifier ...` the number follows `equals` or `equal to`. It is not the shape `DC N` and has no click.
- Not covered (Q22c): another formula followed by `plus` or `+`, for example `1d20+1 plus PB` or `d100 + Days`. The `DC N` rule does not cover it. Since 2026-12-18 a formula that `+` or `plus` and a word follow fills the tray under REC-14. A formula followed by `+` or `plus` and a number has no special rule. It rolls by REC-01 and REC-10.
- Other partial fills: the cumulative percent chance (REC-05), the `+N bonus` and `-N penalty` phrases (REC-12) and the word operand (REC-14).
- Acceptance: `DC 8 plus your Dexterity modifier` and `DC 8 + your Dexterity modifier` both leave the tray input holding `1d20>=8+`. Each click rolls nothing, adds no roll to the history, and shows one notice. The open or closed state of the tray and the input focus do not change. `DC 8 saving throw` rolls at once. `the DC equals 8 plus ...` is not clickable.
- Evaluator (SPIKE-EVAL, closed: met): the evaluator reads `1d20>=8+5` as `1d20 >= 13`, with the comparison last. Over faces 1 to 20, 8 rolls succeed. A roll of 12 shows `12>=13` and fails. The unfinished `1d20>=8+` is incomplete and not an error. Unverified: the precedence of the old `dice-roller-lite` lexer. Nobody ran it.

**REC-12 A `+N bonus` or `-N penalty` fills the tray**

As a player or DM, I want a printed `+N bonus` (for example `the sphere rolls initiative with a +8 bonus`) to fill the tray with `1d20+N+`. I want a printed `-N penalty` (for example `apply a -10 penalty for low magic campaigns`) to fill it with `1d20-N+`. I then type the extra values myself and roll. Source: user decision (revision 11 for `bonus`, revision 14 for `penalty`). The tray text `1d20-N+` is a user decision (Q41).

Trigger:

- Every `+N bonus` fills the tray (Q35, option C, PE-08). This includes `+N bonus to ...`, `per`, `for` and `on`.
- The exception is `+N bonus to hit`. It rolls at once as `+N to hit` (REC-02).
- Every `-N penalty` fills the tray in the same way. `penalty` never rolls at once. `-N penalty to hit` is a partial fill too. A bare `-N to hit` still rolls at once by REC-02.
- Only `bonus` and `penalty` are trigger words. The plurals `bonuses` and `penalties` are not.
- The sign may be any look-alike of REC-08. The plugin normalises it to ASCII. U+2212 and U+2013 occur before `penalty` in the vault (`−2 penalty`, `−5 penalty`).
- A sign directly after a digit or a closing bracket is an operator. `1d6 -1 penalty` clicks `1d6 -1`.
- The user's reasons for option C: it is simpler, false positives are not destructive, and false negatives impede use. The user rejected the word-based rules (options A and B). No words-only rule separates every roll-like phrase from every look-alike.

Clickable text: the signed number and the word `bonus` or `penalty` (`+8 bonus`, `-10 penalty`). Nothing else is clickable (inference).

Behaviour:

- The click leaves `1d20+8+` in the tray input for `+8 bonus`, and `1d20-10+` for `-10 penalty`.
- The click rolls nothing, adds no history entry and shows one short notice that a formula is waiting.
- The `|` in the user's `1d20+N+|` shows where the user types. The formula ends with `+`, so typing a number completes it (`1d20+8+2`).
- Focus (Q23, Q32 option A, RES-01): the input is not focused and the tray does not open. The user opens the tray, selects the input and types the next value at the end of the text.
- Inference: for a negative `-N bonus` the formula is `1d20-N+`. The vault has 0 uses of `-N bonus`.
- Evaluator (SPIKE-EVAL): the tray accepts `1d20+8+` as incomplete. `1d20+8+5` evaluates as `1d20+13`. The evaluator reads `1d20-10+` as incomplete and `1d20-10+3` as `1d20-7`.
- User test (Q41, test T16, 2026-12-16): "The penalty tray test matches what I want."

Acceptance:

- A click on `+8 bonus` in `the sphere rolls initiative with a +8 bonus` leaves `1d20+8+` in the tray input. It rolls nothing, adds no history entry, shows one notice, and leaves the tray, the focus and the note text as they were.
- `+1 bonus to attack and damage rolls` and `+1 bonus to AC` do the same with `1d20+1+`.
- `+5 bonus to hit` rolls at once as `1d20+5` (REC-02).
- In `apply a -10 penalty for low magic campaigns or a +10 bonus for high magic campaigns`, a click on `-10 penalty` leaves `1d20-10+`. A click on `+10 bonus` leaves `1d20+10+`.
- `−2 penalty on attack rolls` (U+2212) leaves `1d20-2+`.

Real examples of look-alike phrases that are partial fills: `item/Warriors Passkey.md:27` (`a +1 bonus to attack and damage rolls`), `item/1 Armor.md:23` (`a +1 bonus to AC while wearing this armor`), `variant-rule/Downtime Activity Research.md:18` (`a +1 bonus per 50 gp spent`). Roll shapes: `book/Waterdeep Dungeon of the Mad Mage/Level 2 - Arcane Chambers.md:1171` (`rolls initiative with a +8 bonus`) and `book/Tomb of Annihilation/Chapter 5 - Tomb of the Nine Gods.md:708` (`making a melee weapon attack with a +10 bonus`).

**REC-13 `attack bonus is +N` and `modifier of +N` roll a d20 plus the bonus**

New on 2026-12-18. As a player or DM, I want the signed number in `the attack bonus is +7` or `a skill modifier of +2` to roll a d20 plus that number. I then do not retype it. Source: user decision (backlog B23).

Trigger:

- The whole words `attack bonus` or `modifier`, then whitespace, then the whole word `is` or `of`, then whitespace, then a signed number.
- The four phrases are `attack bonus is +N`, `attack bonus of +N`, `modifier is +N` and `modifier of +N`.
- The sign is directly before the digits.
- Words match case-insensitively as whole words (Q17).
- Any word may come before the phrase (`spell attack bonus is +9`, `Wisdom modifier of +3`). The phrase is the cue.

Behaviour:

- The clickable text is the signed number, for example `+7`. Inference: the cue words stay outside it, as for the shape `15 (+2)`.
- The click puts `1d20+N` in the tray and shows the steps, like every other REC-02 cue (RES-01, RES-04). The note text does not change.
- The plugin accepts a look-alike sign (REC-08) and normalises it. `modifier is −2` (U+2212) rolls `1d20-2`.
- PE-07: the cue is words and a number shape only. Emphasis characters between the words do not stop the match. The three parts must sit in one text run. A soft line break or a table cell edge ends the run (REC-10, REC-11).

Acceptance, with real vault text (read on 2026-12-18, `+N` is the clickable text):

- `item/Spell Scroll - Level 3.md:32`: `the spell save DC is 15, and the attack bonus is +7` rolls `1d20+7`.
- `item/Enspelled Staff - Cantrip.md:43`: `and its attack bonus is +5` rolls `1d20+5`.
- `item/Quaals Feather Token Whip.md:30`: `with an attack bonus of +9` rolls `1d20+9`.
- `item/Spell Gem - Amber.md:27`: `an attack bonus of +9` rolls `1d20+9`.
- `book/Out of the Abyss/Chapter 15 - The City of Spiders.md:320`: `Sleight of Hand skill modifier of +2` rolls `1d20+2`.
- `book/Dungeon Masters Guide - 2024/Chapter 3 - DMs Toolbox.md:1188`: `saving throw modifier is −2` rolls `1d20-2`.
- Two lines with `attack bonus is` have no signed number and do not roll: `trap-hazard/Path of Blades.md:46` (`attack bonus is reduced to -8`) and `creature/Hag of the Fetid Gaze.md:82` (`attack bonus is 4 + the hag's Intelligence ...`).
- Two weak cases roll and PE-08 accepts them as false positives: `a total modifier of +0` (`variant-rule/Initiative Variants.md:62`) and `their spellcasting ability modifier is +0` (`book/Dungeon Masters Guide - 2024/Chapter 7 - Treasure.md:330`).

Left out on purpose. These phrases stay plain:

- `attack bonus +9` with no `is` or `of` (for example `spell attack bonus +9`). The user named only the `is` and `of` phrases.
- `modifier is–2` with an en dash and no space before the sign. A sign directly after a letter is not read as a sign (REC-08).
- `modifier + 2` (for example `2 for your Wisdom modifier + 2 for proficiency`). It has no `is` or `of`, and the `+ 2` is an addition.
- `maximum bonus of +3`, `minimum bonus of +1` and `a magical bonus of +1`. They name a cap, a floor or a magic bonus.
- `saving throw bonus is +3`. The reason is the same.

This rule does not cover `+N to hit` and `Attack: +N` (REC-02) or `+N bonus` (REC-12).

**REC-14 A formula followed by `+` or `plus` and a word fills the tray**

New on 2026-12-18. As a player or DM, I want a click on `1d8 + 3` in `1d8 + 3 + the spell's level` to put `1d8+3+` in the tray and not roll. I then add the missing number myself and roll. Source: user decision (backlog B25, option (b)). The option letters come from a chat of 2026-12-18. The choices were (a) keep the cut before the word and (b) fill the tray with the partial formula. The user chose (b).

Trigger. All four parts must be true:

1. A formula that REC-10 reads. This is the clickable text.
2. Directly after it, with optional whitespace, the sign `+` or the whole word `plus` (case-insensitive).
3. Whitespace.
4. A word, that is, a token that starts with a letter (`the`, `your`, `PB`, `Days`, `half`).

Rules for the trigger:

- The plugin does not compare the word with a list.
- Markup after the word does not matter. In `1d10 plus your [[class/Ranger|Ranger]] level` the word is `your`.
- Inference: emphasis characters or `[[` between the whitespace and the letter are skipped, as in PE-07. The vault has 0 uses.

Clickable text: unchanged. It is the formula only, exactly as REC-10 gives it (case l). The `+` or `plus` and the word stay outside.

Behaviour:

- The click fills the tray input with the formula, followed by `+`. It rolls nothing, adds no history entry and shows one short notice that a formula is waiting.
- The tray does not open and the input is not focused (Q23, Q32 option A). The user opens the tray, selects the input and types the missing number after the `+`.
- The click is the same kind as `+N bonus` (REC-12), `DC N plus` (REC-09) and the cumulative percent chance (REC-05).
- Inference: the spaces and signs of the tray text follow REC-12 (`1d20+8+`, no spaces).

Examples, with the tray text:

- `1d8 + 3 + the spell's level` gives `1d8+3+` (`creature/Aberrant Spirit.md:59`).
- `1d6 + PB fire damage` gives `1d6+` (`creature/Wildfire Spirit.md:60`).
- `2d8 plus your spellcasting ability modifier` gives `2d8+` (`spell/Cure Wounds.md:53`).
- `1d10 plus your Fighter level` gives `1d10+` (`class/feature/Fighter-Second Wind.md:14`).
- `1d4 plus your Strength modifier` gives `1d4+` (`feat/Tavern Brawler.md`).
- `2d6 + 2 plus your Strength modifier` gives `2d6+2+`.
- The evaluator reads `1d8+3+` as incomplete and `1d8+3+4` as `1d8+7`.

The two `d100 + Days` header cells follow the rule. The clickable text is `d100`. A click fills the tray with `d100+` and does not roll. The user types the days after the `+`. One cell is in `variant-rule/Downtime Activity Running a Business.md:18`, a generated note. The other is in the test note `test/fixtures/test-note.md` of this repository, whose Expect line says `fills`. The dry run report called both cells hand-authored. That is wrong for the first cell, because the note is in `variant-rule/`, which the generator writes.

Not a word operand. The formula rolls at once, as REC-10 gives it:

- `+` or `plus` followed by a number, a number with a unit or a parenthesis. `1d4 + 1 (to a minimum score of 1)` is the formula `1d4 + 1` followed by prose in brackets. `1d6 + 5 ft.` follows REC-10 rule 2. `2d6 plus 3` has 0 uses. If it occurs, `2d6` rolls and `3` is outside.
- A sentence that continues after a formula without `+` or `plus`: `1d6 fire damage`, `1d10 × 10 hours`, `1d8 times the level`, `1d6 or your level` (constructed, inference). The words `times`, `or`, `and` and `to` are not triggers.
- A `+` at the end of a table cell, a line or a paragraph, or before `|`. No word follows it in the same text run (REC-10 rule 8, Q30). `| d100 + | Result |` rolls `d100`.
- Any other operator before a word: `-`, `minus`, `×`, `÷` and `/`. The vault has 0 uses.
- A `+` glued to the word (`1d6+PB`). The vault has 0 uses (inference). A glued sign has no whitespace, so the rule does not read it.
- `DC N plus ...` and `DC N + ...`. REC-09 decides these, because `DC 8` is not a formula of REC-10.

Interplay: REC-12 and REC-14 can meet in text such as `1d6 + 2 plus a +1 bonus`. The formula `1d6 + 2` fills `1d6+2+`. The `+1 bonus` fills `1d20+1+`. Each click is one fill.
