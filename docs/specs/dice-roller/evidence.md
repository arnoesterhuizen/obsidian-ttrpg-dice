# Dice roller requirements: evidence

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This part summarises the vault evidence behind the requirements. The old file held the full scans and tables (sections 3, 4 and 6.2.1). The old requirements file at commit `eaabf15` and the git history keep them. Each requirement file quotes the counts that its acceptance needs. This file holds the rest in short form.

## How to read the counts

- A count is a dated figure of the vault output on that day. The vault changes, so a count is not a constant.
- **Baseline**: a scan of revisions 3 to 6 of a vault output that carried `` `dice:` `` markers. It describes how the old plugin was used. Nobody can run it again on the current output. It is history.
- **Snapshot**: a scan of revision 7 on 2026-12-13, between about 20:55 and 21:03. Some files were locked, so a count may miss a few notes.
- **Scan 2026-12-13**: a read-only `rg` count on `c:\Users\arnoe\GitHub\fivetools-md\out`. The scan covered `*.md` in 13,350 notes and excluded `.obsidian` and `atlas/`. The pattern is named next to each count.
- The analysis makes no claim about the generator switch settings or about whether the vault output is written with markers or as plain text. The plugin has to handle the plain text form. The converter state is outside the analysis.
- Labels: "inference" marks a derived statement that nobody confirmed. "Unverified" marks a fact that needs a running Obsidian or that nobody scanned. The old file used the marks [V] (verified), [I], [U] and [USER].
- Every count in this file is from a read-only scan. The scans wrote no files into the vault. Throwaway scripts ran in a temporary folder and were deleted.

## Old plugin use (baseline)

- 55,415 inline markers in 7,163 notes of 15,922 notes. Every marker was a plain `` `dice:...` ``. No `dice+:`, `dice-:`, `dice-mod:` or fenced `dice` block existed.
- Four syntax families made up almost all markers. They were a modifier shown first (`|mod`, 31,251) and an average shown first (`|avg`, 11,123). They were also unflagged markers (10,251 plus 1,928 table rolls) and check rolls (`|check`, 869).
- Dice notation was basic: `NdN`, `dN`, `+ - * /`, and parentheses. The only advanced notation was `kh` (4 hand-authored markers).
- Division appeared in 26 reduced-threat hit-point formulas. In the snapshot they read `63 ((15d10 + 45) ÷ 2)` and the `floor(` wrapper was gone.
- About 95 baseline formulas held tokens that the lexer could not evaluate: `summonSpellLevel`, `PB`, `floor((...) ÷ 2)`, prompt placeholders and `1,000`. The user fixed or is fixing the first four in the converter. What remains for the new plugin is `×`, `÷` and the thousands separator (REC-08).
- Hand-authored areas: `_templates/` (119 markers), `character/` (76 markers) and `Test.md` (9 markers).
- The generator wrote `check` for recharge (697 baseline markers) and percent chance (169). The only `check>=15` markers (3) were in `Test.md`. DCs appeared as plain text (10,651 mentions) and were never rollable.

Verdicts on the four observations of the user about the old plugin:

| # | Observation | Outcome in the new spec |
|---|---|---|
| 1 | `check` never shows the check value. The DC was only in the hover tooltip. | RES-03: the target and the outcome appear in the tray and the notice, in words. |
| 2 | `mod` never shows the rolled result. A click replaced the modifier with the total, and the result was lost when Obsidian re-created the element. | RES-01 and RES-02: the result goes to the tray and a notice. The text never changes. |
| 3 | `check` renders an icon afterwards, with no text label. | RES-03: `succeeded` or `failed` in words. Nothing is appended to the text. |
| 4 | Scope creep. Dead settings, no-op flags and dead events remained. | [Out of scope](out-of-scope.md) separates what is used from what is not. |

Defects found in the old code (code read, not run): the hidden roll leaked through the tooltip (M1). The pass or fail icon appeared on `|none` and `|text()` displays (M2). Alt-click reset the display but the roll log recorded the new total (M3). The result was lost when Obsidian re-created the element (M4, unverified at runtime). `|mod|text(x)` showed the modifier and not the text (M5). The modifier was the expression with all non-static dice set to 0 (M6). The new design removes M1, M3 and M4 by design (RES-01, RES-02).

## Counts per cue (scan 2026-12-13)

| Cue | Count | Pattern or note |
|---|---|---|
| `Attack:` | 4,067 in 2,702 notes | The literal `Attack:`, case-sensitive. 4,040 with an ASCII sign, 0 with a non-ASCII sign. 48 are not followed by a signed number. |
| `+N to hit` and `+N bonus to hit` | 2,721 with an ASCII sign | 47 of them are `+N bonus to hit`. |
| The shape `\d+ \([+-]\d+\)` | about 2,770 | 2,758 ASCII and 9 non-ASCII. About 2,700 are initiative lines. About 80 are ability scores. |
| Ability or skill name followed by a signed number | 7,901 | The plain-mode equivalent of the old revision 4 scan was 7,917. |
| `Save` and `Mod` row cells | 2,704 rows each | 16,249 cells in `Save` rows. 2,628 of the 5,408 labelled rows hold a negative cell. |
| `Recharge` then `4-6`, `5-6` or `6` | 704 matches in 690 notes | Hyphen or en dash. Baseline markers: 697. |
| `DC N` | 10,651 in 2,778 notes | Shapes below. |
| `N percent chance` | 311 | And 8 `N% chance`. |
| `N percent likely` | 5 | 0 as `N% likely`. |
| Whole-word `cumulative` | 54 in 44 notes | 19 sit with a percent chance and trigger the partial fill. 14 have the word before the number. 5 have it between `percent` and `chance`. |
| `+N bonus` | 528 in 440 notes | 47 are `to hit` and roll at once. About 480 are partial fills. 447 of them are `bonus to ...`. |
| `attack bonus is` and `attack bonus of` | 60 lines in 60 notes | 58 with a signed number. 57 of the 60 are in `item/`. |
| `modifier is` and `modifier of` | 9 matches | With a space before the sign. |
| Formula, then `+` or `plus`, then a word | 141 matches in 119 notes | Dry run of 2026-12-18. `the spell's level` 32, `PB` 7, `your spellcasting ability modifier` 22, others about 80. |
| First-column header cells with a dice formula | 2,185 in 1,608 notes | Strict pattern: a `|` row whose first cell is exactly `dN` or `NdN`, followed by a separator row. |
| Table cells with two or more separate formulas | 398 in 131 notes | Heuristic script (inference). |
| Leftover literal `` `dice: `` | 236 matches on 148 lines in 32 notes | `_templates/` 9 notes, `character/` 3, `Test.md`, `campaign/` 15, `table/` 4. The origin of the `campaign/` and `table/` markers is untraced (unverified). |
| `×` | 339 in 118 notes | 245 in 91 notes sit next to a dice term. |
| `÷` | 31 in 28 notes | 26 are reduced-threat hit points. 5 are not formulas. |

Sign look-alikes in the vault (scan 2026-12-13): a look-alike directly before a digit and not after a letter or digit: U+2212 102, U+2013 17, U+2012 1. The others (U+2010, U+2011, U+2014, U+2015, U+FE63, U+FF0D, U+FF0B, U+FE62) 0 each. Most are years such as `(–35000 DR to–30000 DR)`. Minus operator right after a dice term: 76 ASCII, 24 non-ASCII (19 U+2212, 5 U+2013). A look-alike between two dice terms: 0.

Thousands separators (scan 2026-12-13 and the revision 9 recount): the thin space U+2009 between digits 1,452 in 437 notes. U+202F 0. U+00A0 between digits 0. The apostrophe 0. The plain space between a 1 to 3 digit group and a 3 digit group: 2 matches, read as not separators (`4 100-foot-long coils`, `10 500 gp gemstones`). The comma 1,487 in 1,451 notes, of which 1,395 are creature XP values such as `(1,800 XP)`. The period 298 matches in 143 notes, all decimals in the samples read. Inside `dice:` markers: 0 separators of any kind. Finding for the user's converter (not a plugin requirement): creature statblocks print XP with a comma, while other prose uses the thin space.

Note on quoting: numbers quoted from the vault in the spec (`10 000`, `1 000`, `36 000`) hold a thin space U+2009 in the vault. The spec writes them with a plain space unless it says "plain space". Verify separators by code point and not by eye.

## The initiative shape

- Revision 4 tested the shape `[+-]\d+ \(\d+\)` (a bonus, then the passive score in parentheses). It assumed that the plain-mode initiative reads `+10 (20)`. It matched 2,694 lines in the plain-mode equivalent that came from markers.
- Revision 9 found the premise wrong. The finished vault writes `20 (+10)` (`creature/Adult Brass Dragon.md:42`). The old shape matches 0 lines.
- Q34 (revision 10) replaced it with `\d+ \([+-]\d+\)`, which also rolls the ability score `15 (+2)`. The [signed-number contexts](requirements-cues.md#signed-number-contexts) and REC-02 hold the rule.

## DC shapes

`DC N` appears 10,651 times. The user decided that every `DC N` rolls (REC-09). The shape classes overlap, so their counts sum to about 10,752 (an estimate).

| Shape | Count |
|---|---|
| `DC N <Ability> saving throw` | 3,125 |
| `DC N <Ability> (<Skill>) check` and `DC N <Ability> check` | 4,394 |
| `<Ability> Saving Throw: DC N` (2024 statblocks) | 745 |
| `spell save DC N` | 914 |
| `escape DC N` | 331 |
| other `save DC N` | 243 |
| `DC N` followed by `,`, `.`, `)`, `plus` or an abbreviation | about 1,000 |

`DC N` add-on scan (revision 5, for Q20). `DC N plus ...` 70 uses. `DC N + ...` 7 uses. In every group read, the amount to add is a variable and not a printed constant. The most common add-ons are `your <Ability> modifier and Proficiency Bonus`, `the damage taken`, `the spell's level` and `the ability modifier of the spellcasting ...`. The author did not read every one of the 77 uses (unverified). `DC N (...)` 18 uses (an aside or a difficulty label, not checked line by line). `DC N minus ...` and `DC N or higher` 0 uses, so no rule exists for them. `DC equals N + ...` and `DC equal to N plus ...` 53 uses. They do not roll (REC-09).

## Generator emission sites (revision 2)

All of these sat behind one generator switch (`Config.dice_roller`). The analysis does not cover the setting. The generator can write plain book text for the cases that the author checked. `{@damage 2d6}` writes `2d6` and `{@hit 7}` writes `+7`. `{@recharge 5}` writes `Recharge 5-6` and `{@chance 25}` writes `25 percent`. The table header has no prefix (code read in `tag_renderer.py` and `table_renderer.py`).

Converter work items of the user (not plugin requirements): write `135 (15d12 + 75)` instead of the collapsed `|avg` form (the plain text form already shows it). Replace `summonSpellLevel`, `PB`, `floor` and prompt placeholders with plain text. Done: a configurable thousands separator. The filter `save_roll` writes `|noparens` (misspelt), and a search found no caller. The origin of the 14 baseline `|noparens` instances is not traced. Hand-authored notes are the likely source (unverified). The user removed them.

## Plugin data in the vault (revision 2)

- The old plugin settings that differed from the defaults were `defaultFace` 6, `round` `Normal`, `displayFormulaAfter` true and `displayLookupRoll` false (a dead setting). They are no longer carry-over requirements.
- The old roll log held 50 entries (the cap), from 2026-12-10 to 2026-12-11. They looked like testing and not play (inference).
- The Dice Tray leaf sat in the right sidebar in `workspace.json` and in `workspace-mobile.json`. All left-ribbon items were hidden. No dice hotkeys were bound.
- The enabled snippet `Dice Roller.css` set result spans to normal weight.
- No note contained `DiceRoller` or `getRoller`. No enabled vault plugin referenced the roller API.

## Evidence index

- Plugin (old): `src/processor/processor.ts`, `src/processor/live-preview.ts`, `src/api/api.ts`, `src/lexer/lexer.ts`, `src/rollers/dice/stack.ts`, `src/rollers/table/table.ts`, `src/rollers/roller.ts`, `src/utils/constants.ts`, `src/utils/icons.ts`, `src/view/view.ts`, `src/settings/*`, `src/main.ts`, `styles.css`, `test/**`. Git commits `c6625a4`, `e2c2dd6`, `7e29ea1`, `e26d056`, `067dfe5`, `f043b4e`.
- Vault scans: `fivetools-md/out/**/*.md` with `rg` and PowerShell, read-only. The scans of revision 5 covered `DC N` add-ons and table headers. Earlier revisions covered markers, flags, formula shapes, bare signed numbers, separators, DC, recharge, percent, table headers, ranges and nested formulas. The old plugin data came from `out/.obsidian/plugins/dice-roller-lite/data.json`, `community-plugins.json`, `workspace.json`, `workspace-mobile.json`, `hotkeys.json` and `snippets/Dice Roller.css`.
- Generator (revision 2): `fivetools_md/filters/tag_renderer.py`, `filters/__init__.py`, `filters/formatters.py`, `filters/creature_fmt.py`, `filters/table_renderer.py`, `normalizers/creature.py`, `normalizers/item.py`, `converter.py`, `config.py`, `templates/class.md.j2`, `templates/item.md.j2` and `fivetools-md.yaml`.
- External: the README of the upstream plugin (Obsidian-TTRPG-Community/dice-roller), and the repository `atlas-vtt/atlas-vtt` with its 0.8.0 changelog. Both are an external reference only for the progressive-enhancement approach. This repository reuses no code from them.
- Spike evidence of revision 12: the spike reports were agent reports in an ignored folder. The [design constraints](design-constraints.md) keep their findings. The spike code is removed. The evaluator is `src/core/`. The corpus is `test/fixtures/corpus.json`.
