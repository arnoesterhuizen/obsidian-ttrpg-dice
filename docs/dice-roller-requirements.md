# Dice Roller Lite: requirements for a replacement plugin

Subject: `c:\Users\arnoe\GitHub\dice-roller` (plugin id `dice-roller-lite`, v1.0.0, a fork of upstream Dice Roller 11.4.2, fork commit `7e29ea1`).
Purpose: let the user plan a replacement plugin and tick off every capability that matters at cutover.
This is the eleventh revision. It replaces the tenth draft in place. Revision 11 resolves the second audit `dice-roller-requirements-audit-2.md` (finding IDs `A2-nn`) and records the user's decisions on it. Earlier: revision 7 resolved the first audit `dice-roller-requirements-audit.md` (finding IDs `C1-nn` to `C5-nn`; 4 blocking items, 32 cosmetic or stale items); revision 8 recorded the user's answers to Q26 to Q31; revision 9 recorded the answers to Q32 and Q33 and carried a full self-audit; revision 10 recorded the answer to Q34.

**Status: ready for review (2026-12-13).** No open questions remain. Q35 was answered in revision 11 (option C: every `+N bonus` fills the tray; `+N bonus to hit` still rolls at once) and the user's principle is recorded as PE-08. Items labelled [I] or [U] in place and the spikes in 10.1 (SPIKE-EVAL, S1 to S9) do not block review. The keep or drop lines K1 to K5 and the candidate list of complex exclusions (section 11) are for the user to confirm; they do not block review.

What changed in revision 11 (the user's decisions on the second audit). Finding IDs `A2-nn` are findings of `dice-roller-requirements-audit-2.md` (the second audit). IDs `C1-nn` to `C5-nn` are findings of `dice-roller-requirements-audit.md` (the first audit).

- A2-01 REC-10 unit rule (blocking) fixed. The old rule said a number with a unit ends the run, which contradicted the user's own cases a and c. The user's cases are the source of truth: `(1d6 + 1) × 10 gp` clicks `(1d6 + 1) × 10`; `1d10 × 10 hours` clicks `1d10 × 10`; `90 lb. + 2d12 × (1d4)` clicks `2d12 × (1d4)`; `5 ft. × 7 ft.` and `2 × your proficiency` do not roll. New rule (REC-10): a number with a unit is part of the formula when it is the right operand of an operator that joins it to a dice term or a parenthesised dice formula, and the unit word is excluded; a number with a unit that starts the run, or that has no dice term on either side of the operator, is not part of a formula. The full case list is the REC-10 acceptance table (cases a to k); the rule reproduces every case. The cases are [USER]; the rule is the document's inference [I] that reproduces every case.
- A2-03 REC-10: a comma or period between a digit and exactly three digits is a thousands separator; any other comma, semicolon or full stop is a boundary. A2-04 TRY-01, REC-08: the typed tray input also accepts and translates `×` and `÷`.
- A2-02 `+N bonus` [USER, revision 11]: decided as a partial fill, like `DC N plus`. Clicking pre-populates the tray input with `1d20+N+` and does not roll. The `|` in the user's `1d20+N+|` marks, descriptively and not as text, where the user types further values; the formula ends with `+`, so typing a number completes it. The input is not focused and the tray does not open (Q23, Q32 option A), so the user taps into the tray and its input themselves. New requirement REC-12. **Q35 answered by the user (option C): every `+N bonus` is a partial fill, including `+N bonus to ...`, `per`, `for` and `on`; `+N bonus to hit` still rolls at once as `+N to hit`** (REC-12). The user's principle is recorded as PE-08. REC-02, 3.4 row 12, 3.5, the checklist and the evidence tables are updated.
- Sign look-alikes [USER, revision 11]: every cue that accepts `+` or `-` also accepts U+2212 (minus sign), U+2013 (en dash) and other common look-alikes. They are normalised to ASCII `+` and `-` at interpretation and the note text is unchanged. The candidate set is [I] (REC-08). Applied to REC-02, REC-08, REC-12, the Q34 shape, 3.4, 3.5, the checklist and the evidence (3.5.1: counts per cue).
- A2-05 the Q34 consequence is restated as approximate and dated ("about 2,770 matches, about 80 outside initiative lines; scan 2026-12-13"). Exact figures for it are no longer carried.
- A2-12, A2-13, A2-14, A2-16 generator state: every statement of the generator's `dice_roller` setting and of the vault's current marker or plain mode is removed or neutralised. Evidence tables state only that they are dated scans of the vault output and which pattern they used. A2-06 to A2-09: unreproducible counts are replaced by one dated scan figure plus its pattern; the three header counts are reconciled to one method (6.2.1); the Attack label counts say which scope they cover (3.4); baseline and current counts are labelled (REC-04, 3.4).
- A2-17 the evaluator-precedence question (`1d20>=8+5`, `1d100<=10*2`, and now `1d20+8+`) is promoted to the named spike SPIKE-EVAL (section 10). It is no longer in the "does not block review" list. The spike list S1 to S9 from the second audit is recorded in section 10 as the hand-over spike list (technical constraints and spikes, not architecture).
- Atlas VTT: every statement about whether it is installed or enabled, and the double-handling risk tied to that state, is removed. It stays only as an external reference for the progressive-enhancement approach (spike S9, evidence index).
- A2-10, A2-11: first-audit IDs are cited with the file name or removed; first-draft IDs in section 7 are renamed `D1-xxx`, so no live-looking ID repeats. A2-15: the withdrawn pattern line in 3.4.1 is marked withdrawn. A2-18: DOM attributes on clickable text are allowed (INT-03). A2-19, A2-20: carried, not requested requirements are tagged with a keep or drop line (K1 to K5, section 11) and each vague requirement has one measurable acceptance line; threshold figures I am unsure of are marked [I].
- Supersessions: the REC-10 rule "a number with a unit ends the run" is superseded by the revision 11 rule. The REC-10 sentence that the en dash is not an operator, and the Q34 note that `1 (−5)` has no rule, are superseded by the sign look-alike decision. The 3.5 roll-table entry "`+N bonus` rolls" is superseded by the REC-12 partial fill. The exact Q34 counts (2,767 and 77) are superseded by the approximate figures. The evaluator-precedence [U] in the review-status list is superseded by SPIKE-EVAL.

What changed in revision 10 (the user's answer to Q34):

- Q34 decided. The user's words: "in this instance, `+2` from `15 (+2)` would trigger the roll. If this reverses Q27, this is acceptable." **It does reverse Q27, for the shape `\d+ \([+-]\d+\)` wherever it appears.** Reason: the initiative line `> : 20 (+10)` and the ability score `15 (+2)` are the same text shape. The only thing that tells them apart is the label `Initiative` on the line above the value, and that is a line position, which PE-07 forbids as a cue. No word in the same text run separates the two cases, so a rule limited to the initiative cannot be written without breaking PE-07. The user accepted the reversal. Q34 supersedes Q27. The clause "the `+2` rolls only if another rule makes it rollable" no longer limits this shape: the shape is itself a cue (REC-02, 3.4 row 4, 3.5, PE-07, checklist, ledger).
- Consequence, quantified on the vault output (read-only scan 2026-12-13, `fivetools-md\out`, `.obsidian` and `atlas/` excluded, 13,350 notes). Revision 11 restates this as approximate and dated, because the exact count does not matter to the requirement: about 2,770 matches of `\d+ \([+-]\d+\)` (ASCII and non-ASCII signs together, see the sign look-alike decision of revision 11), about 2,700 of them initiative lines (`creature/Adult Brass Dragon.md:42`, `creature/Aarakocra Aeromancer.md:36`, `character/Grut.md:40`) and about 80 outside initiative lines: about 20 table cells (`character/Grut Backup.md:56`; `book/Tomb of Annihilation/Chapter 1 - Port Nyanzaru.md`; `book/Out of the Abyss/Chapter 6 - Blingdenstone.md`) and about 60 in prose (`creature/Deepking Horgar Steelshadow V.md:59`: `a Strength score of 19 (+4)`; `creature/Iymrith.md:122`: `an Intelligence and Charisma of 1 (-5)`; `creature/Slarkrethel.md:123`). So the reversal makes about 80 ability-score modifiers roll, about 3 percent of the matches, beside the about 2,700 initiative bonuses the user wanted. The statblock ability-score tables use `Save` and `Mod` rows, not this shape, so they are unaffected. The consequence is small and the user's decision stands.
- Reading applied where the answer was silent [I]: the roll is `1d20+N` (or `1d20-N`) like every other bonus; only the signed number inside the parentheses is clickable, never the leading number. Revision 11 (sign look-alikes): the signed number may carry any sign in the look-alike set (REC-08), so `1 (−5)` and `2 (–4)` roll too. This replaces the revision 10 note that left the non-ASCII forms without a rule.

What changed in revision 9 (the user's answers to Q32 and Q33, then the self-audit):

- Q32 decided (option A, the first option of the three listed as (a), (b), (c) in revision 8): Q23 applies unchanged to the partial-fill clicks. The tray input receives `1d100<=10*` (cumulative percent chance) or `1d20>=8+` (`DC N plus`); the text ends with the operator; the user opens the tray if needed, selects the input and types the number. The plugin does not place a caret and does not focus the input. REC-05, REC-09, INT-03, TRY-04, 7.4.
- Q33 decided, and it **corrects the earlier Q30 answer** ("one formula per cell"). The user's intended meaning: a single formula does not span multiple table cells, but a cell may contain more than one formula. Q33 supersedes the Q30 reading "one formula per cell" as a limit of one formula per cell; the part of Q30 that stands is that a formula never spans cells. Every separate formula in a cell is clickable and independently rollable. TBL-01, REC-10 (new case f), REC-11, the checklist, 3.2, 3.4 row 11, ledger. Vault evidence (398 cells with two or more formulas, 5 rows where a formula visibly continues into the next cell) is in REC-10.
- Self-audit fixes (all five categories of the audit file): see "Revision 9 self-audit" at the end of 1.3.
- New question Q34 (initiative shape; answered in revision 10).

What changed in revision 8 (the user's answers to Q26 to Q31):

- Q26 decided: a percent chance that is cumulative is a partial fill, not a roll. When the whole word `cumulative` sits directly before the number (`a cumulative 20 percent chance`) or directly between `percent` and `chance` (`a 10 percent cumulative chance`), a click pre-populates the tray input with `1d100<=N*` and does not roll, so the user types the occurrence number (`1d100<=10*2`). It is the same kind of click as `DC N plus` (REC-09). A bare `N percent chance` or `N% chance` still rolls at once as `1d100<=N`. `N percent likely` is a new trigger that rolls at once as `1d100<=N`. REC-05; scan numbers in REC-05 and 3.4 row 10.
- Q27 decided: `15 (+2)` does not roll on its own. The clause is removed from REC-02, 3.5 and the checklist. The `+2` rolls only if another rule already makes it rollable (REC-02). **Reversed by Q34 in revision 10: the shape now rolls.**
- Q28 decided (the document's proposal): a plain space is a thousands separator only inside a number that follows an operator (`× 10 000`, `* 1 000`), never directly after a dice term (`1d6 100 gp gems` stays `1d6`, then `100 gp`). REC-08, REC-10.
- Q29 decided (option b): a tap or click on the dice-listed tray line shows all dice, dropped dice struck through. RES-04.
- Q30 decided (revision 8 wording: "one formula per table cell"; **the "one per cell" reading is superseded by Q33 in revision 9**): a formula never spans cells; each cell is read on its own. A cell may hold several separate formulas (Q33). REC-10, REC-11, TBL-01.
- Q31 decided: the Q14 wording (`below threshold`, `meets threshold`) is reverted. A notification reads `failed` or `succeeded`, and the comparison direction (`>=` or `<=`) decides which. Q14 is superseded by Q31. RES-03, REC-04, REC-05, REC-09, section 9.
- New questions: Q32 (how the user types the occurrence number when the tray input is not focused) and Q33 (cells with several formulas).

**Scan dating and labels (revision 11).** Counts in this document are of three kinds. A count labelled **baseline** comes from an early scan (revisions 3 to 6) of a vault output that carried `` `dice:` `` markers; it describes how the old plugin was used, it cannot be re-run on the current output, and it is kept as history. A count labelled **snapshot** is a revision 7 scan taken at the time stated, so it may be a few minutes older than the next one. A count labelled **scan 2026-12-13** (or any revision 11 count) is a read-only `rg` count on `c:\Users\arnoe\GitHub\fivetools-md\out` (13,350 notes, `*.md`, `.obsidian` and `atlas/` excluded) with the pattern named next to it. Counts are dated figures of the vault output on that day, not constants: the vault changes. This document makes no claim about the generator's switch settings or about whether the vault output is currently written with markers or as plain text. The plugin has to handle the plain text form; the converter state is outside the analysis. Scan 2026-12-13 of the leftover marker text: the literal `` `dice: `` has 236 matches on 148 lines in 32 notes (`_templates/` 9 notes, `character/` 3, `Test.md`, `campaign/` 15, `table/` 4). The earlier figures of 253 on 153 lines and of 204 are not reproducible and are withdrawn. Who wrote the `campaign/` and `table/` markers was not traced [U].

What changed in revision 7 (the user's answers to the first audit's four blocking items, plus the cosmetic fixes; the IDs `C1-01` and so on in this block and in the revision 7 ledger table are findings of `dice-roller-requirements-audit.md`, the first audit):

- C1-01 REC-05 (percent chance): the trigger is `N percent` directly followed by the word `chance`, or `N% chance`; a bare `N percent` stays plain. The formula is `1d100<=N` (the user asked whether it should be `>=N`; it should not, see REC-05). Every comparison in the document was reviewed and none was flipped. The 169 generated markers were checked: all 169 are followed directly by `chance`, so all of them matched the trigger. (Revision 8: the trigger is narrowed by Q26; markers preceded by the word `cumulative` fill the tray input instead of rolling, REC-05.)
- C1-02 RES-04 (long dice lists): the tray shows the first 5 dice and then `...`, not 10. The example is `15d12 + 75`, `[7,3,12,5,9,...]+75`, `98+75`, `173`. The unsupported "tap expands" wording moved to an open question (Q29; answered in revision 8, option b).
- C1-03 TBL-01, REC-11 (tables): a formula in any table cell, header or body, rolls. A header formula such as `d100` is one case of that rule. Table and list lookup stays out of scope.
- C2-03, C5-04 REC-08 (thousands separators): the generator now writes a configurable separator. REC-08 requires the plugin to read a formula's number correctly with any common separator, without knowing which one the vault used. The separator scan of the current vault is in 3.2.
- New open questions raised by the revision 7 checks: Q26 to Q31 (all answered in revision 8, ledger 1.3).
- Cosmetic: counts and examples refreshed (1.1, 3.1 to 3.5, 6.2.1, 12.2); "this revision" labels fixed; one question-numbering scheme (1.3); retired IDs not tickable (section 9); PE-07 added to the section 6 preamble; "does not open by default" wording aligned; RES-03 aligned with the total-only notification; Save and Mod exception added to the 3.5 rule; the `15 (+2)` clause was made an open question (Q27; answered in revision 8: it does not roll; reversed by Q34 in revision 10); [I] and [U] labels corrected (C5-01 to C5-06).

What changed in revision 6 (the user's answers to Q22 to Q25):

- Q22 decided: both the word `plus` and ` + ` after `DC N` trigger the partial fill (pre-populate, no roll). Nothing else triggers it: the number after `equals` does not (b), and no other formula followed by `plus` or `+` does (c). REC-09. (Revision 8 adds a second, separate partial fill: the cumulative percent chance, REC-05.)
- Q23 decided (option b): a partial-fill click populates the tray input and shows a short notification that a formula is waiting. The tray does not open by default and its input does not take focus on a click, for any click. RES-01, TRY-04, REC-09, INT-03.
- Q24 resolved by the user: the user rewrites the hand-authored sheets to the expected format. Everything that existed only to support the old hand-authored table forms is removed from REC-02, 3.4, 3.5 and the coverage checklist. The user's rewrite is a cutover task.
- Q25 decided (option A): no interface to other plugins now. Section 7.3, 7.4 and 12 updated.
- Contradictions fixed: wording that implied the tray opens or takes focus; the `Open (Q22..Q24)` markers; the `Q25 answered B` conditions; a `15 (+2)` row listed as a roll context in 3.5 but missing from the REC-02 cue list (added in revision 6; taken out again in revision 7 and made open question Q27, answered in revision 8: it does not roll; reversed by Q34 in revision 10).
- Section 10 is now the pointer section "Technical constraints handed to design (not user stories)".

What changed in revision 5 (the user's answers to Q14 to Q21, and the decision on Q12):

- Q12 is decided: table and list lookups leave this plugin and go to a separate plugin. What stays is a dice formula in a table cell, header or body, which rolls a number like any other formula (revision 7 confirms body cells, TBL-01). TBL-01 is rewritten; TBL-02 and TBL-03 are retired (section 6.2, section 12).
- Q14 to Q19 and Q21 are answered and moved to the ledger (1.3). Q14: every check uses the words `below threshold` and `meets threshold` (superseded by Q31 in revision 8: `failed` and `succeeded`). Q15: no stack limit, Obsidian's default notification placement, no hard-cap handling. Q16: first 10 dice plus an overflow indicator (changed to the first 5 in revision 7). Q17: English only. Q18: recharge variants confirmed. Q19: no spacing or confirmation. Q21: Option A (the table row label counts as a cue for the `Save` and `Mod` rows).
- Q20 is a user request: `DC N` rolls at once; `DC N plus ...` fills the tray input with a partial formula and does not roll. It is recorded in REC-09; its follow-ups Q22 and Q23 were answered in revision 6. The Q20 ID is retired.
- New questions raised in revision 5: Q22, Q23, Q24, Q25 (all answered in revision 6).
- Scans run for revision 5: the `DC N` add-on scan (3.4.2) and the table-header scan (6.2, 12.2). Both are read-only on `out/`.

What changed in revision 4 (the user's answers to the open questions of revision 3):

- Q1 to Q11 and Q13 are answered and moved to the ledger (1.3). Q12 (table lookups) stays open by the user's choice. Resolved question IDs are retired and not reused; new open questions start at Q14 (section 11).
- New user constraint: pattern matching stays simple and formatting-independent (principle PE-07, section 2). Cues keyed to a blockquote prefix, a line position or bold/italic/heading formatting are flagged in 3.4 and 3.5.
- The user's two simplifications (`Attack:` as the attack cue, and `[+-]N (N)` for the initiative shape) were tested against the vault (3.4.1); the initiative shape was replaced by `\d+ \([+-]\d+\)` in revision 10 (Q34).
- The `/` scan was run (REC-08, section 3.2); at that time the vault held one `/` division marker and 25 `÷` markers, all inside `floor(...)` (baseline, superseded by the revision 7 scan in 3.2); the plugin lexer evaluates `/` correctly.
- Acceptance criteria were added for formula boundaries (REC-10), step-by-step display (RES-04), stacking notifications (RES-07), outcome wording (RES-03) and click side effects (RES-01).

What changed in revision 3 (the user's decisions on revision 2):

1. The user cleaned the vault: `|noparens` and all `|nodice` are gone, and `x` as multiply is fixed in the source. Counts below were re-scanned from the current vault, not carried forward.
2. Result behaviour is decided: a click populates the dice tray and shows an Obsidian notification; the note text never changes (RES-01, RES-02, RES-03, RES-07).
3. Advantage, frontmatter, block ids, `^` shapes, old-marker compatibility, rounding and the second generator are out of scope. Where they were requirements or open questions, they moved to the ledger (1.3) or to section 7.
4. Mobile and tablet are a first-class requirement (ENV-02).
5. New: a bare signed-number scan with real examples (3.5), a recognition keyword list with counts (3.4), and an analysis of moving table lookups to a separate plugin (section 12). Both are for the user's decision.

Method:

- Code and docs: read all of `src/`, `styles.css`, `README.md`, `CHANGELOG.md`, `manifest.json`, `test/` and git history (first revision). This revision re-read `src/rollers/table/table.ts`, `src/utils/constants.ts`, `src/rollers/roller.ts` and `src/main.ts` for the table analysis.
- Vault scan (revision 3, the baseline): `c:\Users\arnoe\GitHub\fivetools-md\out`, read-only, with `rg` counts. Markers were tallied from the text of every backtick span that starts with `dice:`. The whole vault carried markers then.
- Vault scan (revision 7, snapshot of 2026-12-13 about 20:55): read-only `rg` counts (`--stats`, no files written) on the vault output at that time: percent chance (REC-05), thousands separators (REC-08, 3.2), `×` and `÷` in text (3.2), table-header cells (6.2.1), counts of `DC N`, `Attack:`, `Recharge`, `Save` and `Mod` rows. The generator's separator code was read: `fivetools_md/dice_text.py` and `fivetools_md/config.py:1186` (read-only). Some files were locked by another process during the scan; counts may miss a few notes.
- Vault scan (revision 9, 2026-12-13, 13,350 notes, `.obsidian` and `atlas/` excluded, read-only, nothing written, throwaway scripts in the temp folder, deleted): table cells with two or more separate formulas and formulas that continue into the next cell (REC-10, TBL-01; method in REC-10), plus `rg` recounts of `DC N`, `Attack:`, percent chance, `% chance`, `percent likely`, `cumulative`, `Recharge`, `×`, `÷`, U+2009 between digits, the `Save` and `Mod` rows, the initiative shape and the leftover markers.
- Vault scan (revision 8, 2026-12-13, snapshot, some files locked and skipped): read-only `rg` counts, `.obsidian` and `atlas/` excluded: whole-word `cumulative` (54) and its percent-chance shapes, `N percent likely`, the ability-score shape `\d+ \([+-]\d+\)` (68), and table cells that hold two or more separate dice formulas (about 292, heuristic; replaced by the revision 9 figure). Nothing was written.
- Vault scan (revision 4): the `/` division scan, the `Attack:` cue test, the `[+-]\d+ \(\d+\)` test, the ability and skill name test, and the `DC N plus` and long-dice counts, all on the same `out/` scope (read-only, throwaway scripts in a temp folder, deleted). The plugin lexer and `stack.ts` were re-read for `/`. Nothing was run in Obsidian.
- Vault scan (revision 5): `out/` markdown excluding `.obsidian` and `atlas/`, read-only, `rg` plus PowerShell grouping, no files written. Checked: every `DC N` followed by add-on wording (3.4.2), and every markdown table header row (a `|` row followed by a separator row; 11,828 tables) for dice formulas (6.2). The header counts of that scan describe the `dice:` header form of that time; the bare formula is the plain text form [I].
- Generator scan (revision 2): `c:\Users\arnoe\GitHub\fivetools-md\fivetools_md`. Not re-run in full; the user is changing the converter themselves, and the revision 2 findings in 3.3 predate those changes (the separator code was re-read in revision 7).
- Plugin data scan (revision 2): the vault's own `.obsidian` folder. Not re-run.
- Vault scan (revision 11, 2026-12-13, read-only `rg` on `out/`, `*.md`, `.obsidian` and `atlas/` excluded, 13,350 notes searched, nothing written): the `+N bonus` shapes and their look-alikes (REC-12, 3.5), the sign look-alike counts per cue (3.5.1), and recounts of the leftover marker text, the strict table-header pattern (6.2.1), `Attack:`, `Recharge` and the initiative shape. Every figure says which pattern it used.
- Not run: no plugin code was executed and Obsidian was not available. Any count described as "plain-mode equivalent" is derived from where markers sat in the revision 4 scan [I].

Evidence labels:

- [V] verified by reading code, or by a scan count that is exact for its stated pattern
- [I] inferred from code, docs or counts, not confirmed at runtime
- [U] not verified (needs a running Obsidian, or was not scanned)
- [USER] a decision stated by the user; the user is the source of truth

Dispositions: Keep, Redesign, Drop, Open (needs a user decision).
Provenance codes: UP upstream, FA fork-added, FC fork-changed, GEN used by the generator, HAND hand-authored vault content, USR raised by the user, NEW outcome added by the progressive-enhancement principle.

---

## 1. Summary and resolved/open ledger

### 1.1 Summary

The current plugin turns inline code spans written as `` `dice:<formula>` `` into clickable results in Reading view and Live Preview. It also provides table, section and line rollers (table and list lookups are not carried into the replacement, see Q12 in the ledger), a "dice tray" sidebar with a persisted roll log, three commands, a global `window.DiceRoller` API and nine settings.

What the vault output carried in the baseline scan (revisions 3 to 6, markers; history of the old plugin's use, not re-runnable) [V, baseline, section 3]:

- 55,415 inline markers in 7,163 notes (of 15,922 notes). Every one is plain `` `dice:...` ``. There are no `dice+:`, `dice-:`, `dice-mod:` or fenced `dice` blocks. Snapshot (revision 7): 5,341 markers in 1,708 notes at 21:03. Scan 2026-12-13: the literal `` `dice: `` has 236 matches in 32 notes (see "Scan dating and labels" at the top).
- Four syntax families made up almost all of it: a modifier shown first (`|mod`, 31,251), an average shown first (`|avg`, 11,123), unflagged markers (10,251, plus 1,928 table rolls), and check rolls (`|check`, 869).
- Dice notation is basic: `NdN`, `dN`, `+ - * /` (with `×` read as `*` and `÷` read as `/` at roll time, REC-08), and parentheses. The only advanced notation is `kh` (4 hand-authored markers). Division appears in 26 reduced-threat hit-point formulas; in the snapshot they read `63 ((15d10 + 45) ÷ 2)` (the `floor(` wrapper is gone: 0 matches) (REC-08, 3.2).
- Tables carry a first-column header cell with a dice formula (scan 2026-12-13, strict pattern in 6.2.1: 2,185 first-column header cells in 1,608 notes) plus, in the baseline, a roll reference above the table (1,928 refs in 1,465 notes). Table lookups are removed from this plugin by decision (Q12, ledger); a dice formula in any table cell, header or body, remains an ordinary clickable formula (TBL-01).
- About 95 baseline formulas contained tokens the lexer cannot evaluate: `summonSpellLevel`, `PB`, `floor((...) ÷ 2)`, prompt placeholders and `1,000`. The user fixed or is fixing the first four in the converter (ledger). What remains for the new plugin is `×`, `÷` and the thousands separator (REC-08).

What the plain text form contains [V, scan 2026-12-13, patterns named]: bare signed numbers (`+7`), the printed average with its formula, `Recharge 5-6` and `DC N` as book text. `Recharge` followed by `4-6`, `5-6` or `6` (hyphen or en dash): 704 matches in 690 notes; `\d+ percent chance` 311 and `\d+% chance` 8; `DC \d+` 10,651 matches in 2,778 notes. The initiative is written `20 (+10)` (`creature/Adult Brass Dragon.md:41-42`: `> Initiative` then `> : 20 (+10)`), about 2,700 lines; the earlier assumed shape `[+-]\d+ \(\d+\)` matches 0 lines. That is the same shape as the ability-score `15 (+2)`. Q27 had decided it does not roll and Q34 (revision 10) reversed that: the `+N` in `\d+ \([+-]\d+\)` rolls wherever it appears (about 2,700 initiative lines and about 80 other uses). See 3.4 row 4 and REC-02. Section 3.5 lists where bare signed numbers sit and where they must not roll.

### 1.2 Verdicts on the four user observations (restated as outcomes)

| # | Observation | Verdict | Outcome-level requirement it produces |
|---|---|---|---|
| 1 | `check` never shows the check value | Mostly true. The DC is only in the hover tooltip, or in the verbose inline form. Never before the roll, never on mobile. | RES-03: the target and the outcome appear in the tray and the notification, in words. |
| 2 | `mod` never shows the rolled result | Partly true. First render shows only the modifier (`+5`). A click replaces it with the total, and the result is lost when the element is re-created. | RES-01 and RES-02: the result goes to the tray and a notification; the text never changes. This removes the replace-and-lose defect by design. |
| 3 | `check` renders an icon afterwards | Confirmed. A chevron icon with no text label. | RES-03: `succeeded` or `failed` is stated in words in the tray and notification; nothing is appended to the text. |
| 4 | Scope creep ("frankenstein") | Confirmed in part. Dead settings, no-op flags and dead events remain. | Section 7 separates what is used from what is not. |

Scan results that refine these verdicts:

- Observation 1: the generator never uses `check` as a D&D-style DC. It uses it for recharge (697 baseline markers) and percent chance (169). The only `check>=15` markers (3) are in the user's own `Test.md`. DCs appear in the vault as plain text (10,651 mentions, unchanged in the snapshot) and are never rollable today. The user now wants DCs clickable (REC-09).
- Observation 2: `|mod` was the most used display in the baseline vault (31,251 markers). A defect here is the highest-impact defect in the plugin.

### 1.3 Resolved vs open ledger

Both lists are updated in the same edit. "Retired" means the ID is not reused.

Question numbering scheme (one scheme for the whole document): a question number written `r2-Qn` is question n of the revision 2 draft. A bare `Qn` is a question from revision 3 onwards, numbered continuously without reuse: Q1 to Q13 were asked in revision 3, Q14 to Q21 in revision 4, Q22 to Q25 in revision 5, Q26 to Q31 in revision 7, Q32 and Q33 in revision 8, Q34 in revision 9 (answered in revision 10), and Q35 in revision 11 (answered in revision 11). Audit finding IDs are written `A2-nn` (second audit, `dice-roller-requirements-audit-2.md`) and `C1-nn` to `C5-nn` (first audit, `dice-roller-requirements-audit.md`); they are not question numbers. The `r2-Q` numbers are the only ones that collide with the continuous numbers (r2-Q12 is not Q12), which is why they carry the prefix. Each ledger table below names the revision in which the user answered.

Resolved by the user in revision 3 [USER]. "r2-Qn" is the question number in revision 2.

| Was | Resolved as |
|---|---|
| Vault contained `\|noparens` (14), `\|nodice` (48) and `x` as multiply (1) | Cleaned by the user. Re-scan: `noparens` 0, `nodice` 0, `x` as multiply 0 [V]. Removed from the requirements. |
| RES-01 where the result shows (r2-Q5) | Click populates the dice tray and shows an Obsidian notification (a Notice). A setting chooses: auto-dismiss after a configurable number of seconds, or click to dismiss. RES-01 and RES-07. |
| RES-03 target and outcome (r2-Q4) | Same as RES-01: tray plus notification carry the outcome. The text in the note stays unchanged. RES-03. |
| Text before and after a click (r2-Q2) | The text shows until clicked and still reads the same after. Results appear in the tray and the notification, never in the text. RES-02. |
| REC-06 advantage (r2-Q8) | The tray has an input box where the user types formulas with `kh`, `kl`, `dh`, `dl` and similar. No scanning for advantage or disadvantage text; the note just reads `+5`. Old REC-06 is retired; the tray requirement is TRY-01. The earlier unconfirmed claim that the generator emits advantage syntax is moot. |
| r2-Q1 which text becomes rollable | All identified patterns with the identified keywords (listed with counts in 3.4). Confirmed in revision 4 (see Q2 below). |
| r2-Q3 `7 (2d6)` | Keep the printed `135 (15d12 + 75)` and make the formula rollable. REC-03. |
| r2-Q4 recharge and DC clicks | `Recharge 5-6` click populates the tray with `1d6>=5`, then shows the result of the 1d6. `DC 15` in `DC 15 Dexterity saving throw` click populates the tray with `1d20>=15`, then shows the result of the d20. REC-04 and REC-09. |
| r2-Q5 `+5` click | Populates the tray with `1d20+5`, then on the next line `14+5` (rolled value substituted), then `19`. Results show step by step. RES-04. |
| r2-Q7 unevaluable formulas | `summonSpellLevel`, `PB`, `floor` and prompt placeholders are ignored; the user will fix them in the converter. `×` is multiplication and `÷` is `/` (translated on interpretation); thousands separators work with a space, a thin space or a comma (widened in revision 7 to any common separator). REC-08. |
| r2-Q9 escape hatch (PE-05) | No escape mechanism. Frontmatter values, block ids and formula shapes starting with `^` are not parsed. PE-05 is now a scope exclusion. |
| r2-Q10 and CMP-01 old-marker compatibility | Not needed. The plugin reads plain book text only, and the user fixes hand-authored markers by hand. CMP-01 retired. |
| r2-Q11 accessibility | Use whatever keyboard and accessibility features Obsidian offers. No labels are generated in the text. INT-03. |
| r2-Q12 second generator (`ttrpg-convert-cli`) | Outside the scope of this vault. Removed from scope (actor A4 reduced). |
| r2-Q13 mobile | The user uses the vault on a tablet and may look things up on mobile. First-class requirement. ENV-02 (no longer open). |
| r2-Q14 carry-over of changed settings; RES-06 rounding | Over-engineering and unused. Rounding works as normal. The modifier-calculation exception is out of scope of the dice roller. RES-06 retired; moved to section 7. |
| Does anything call `window.DiceRoller` or the events? | Not in any note and not in any other enabled vault plugin. Section 7 (unchanged). |
| Is `dice+:` / fenced `dice` / advanced notation / section, line, column, count-prefix rollers used? | No (0 each). Section 7 (unchanged). `kl`, `dh`, `dl` are now required for the tray only, by the user's explicit request (TRY-01). |

Resolved in revision 4 (the user's answers to the Q1 to Q13 asked in revision 3) [USER]. The bare `Qn` numbers below are the continuous numbers (scheme above); those IDs are retired.

| Was | Resolved as |
|---|---|
| Q1 bare signed-number contexts | The grouping in 3.5 is acceptable: rolls and non-rolls as grouped. No sub-question remains in 3.5 that blocks a decision; the one place worth a glance is named in the report at the end of 3.5. Constrained by PE-07 (formatting independence). |
| Q2 keyword list | The list in 3.4 is accepted. Two simplifications were tested against the vault (3.4.1): `Attack:` as the cue (holds, with two refinements) and `[+-]N (N)` for the initiative shape (held against the marker text of revision 4; **revision 9: the vault output writes the initiative as `N (+N)`, so this shape matches 0 lines; the cue became `\d+ \([+-]\d+\)` in Q34, revision 10**). |
| Q3 formula boundaries | `(1d6 + 1) × 10` is the formula and `gp` is outside; `2d12 × (1d4)` is inside and the leading `90 lb. +` is outside; `d10 × 10` is inside and `hours` is outside; in `135 (15d12 + 75)` only `15d12 + 75` is clickable; `5 ft. × 7 ft.` and `2 × your proficiency` do not roll. REC-10. |
| Q4 step-by-step for several dice | `15d12 + 75`, then the dice listed, then the dice summed, then `173`. Dropped dice (`kh kl dh dl`) are shown struck through. RES-04. The user's example elided after 3 dice (`[7,3,12,...]+75`); revision 7 changes the cut-off to 5 dice (`[7,3,12,5,9,...]+75`, RES-04). Long-list display was Q16 (resolved in revision 5). |
| Q5 notification content and settings | The notification shows the total only; the tray holds the steps. The dismissal setting is in seconds with `0` meaning click to dismiss; default 5 seconds. Notifications stack when rolls are fast. RES-01, RES-07. Tablet details were Q15 (resolved in revision 5). |
| Q6 comparison formula output | Notification: `4 - below threshold` (the user's wording in revision 4; replaced by `4 - failed` in revision 8, Q31). Tray: `1d6>=5`, then on the next line `4>=5`. No further decoration. RES-03. The success-side wording and the `<=` percent wording were Q14 (resolved in revision 5, superseded by Q31 in revision 8). |
| Q7 which DC shapes | Only `DC N` is clickable, not the whole phrase. The reader may be the DM or a player, so DC is rollable in all contexts (no role or context gating). That includes `spell save DC 17` and `escape DC N`; this replaces the revision 3 proposal to leave them plain. REC-09. `DC N plus ...` was Q20 (answered with a request in revision 5; follow-ups Q22 and Q23 were answered in revision 6). |
| Q8 recharge click extent | The whole `Recharge 5-6` text is clickable. REC-04. Variants (`4-6`, `6`, en dash) were part of the same proposal and were not separately confirmed until Q18 (confirmed in revision 5). |
| Q9 percent chance | Confirmed as proposed: `N percent chance` and `N% chance` give `1d100<=N`; a bare `N percent` (no `chance` after it) stays plain. REC-05 (extended in revision 8 by Q26: `N percent likely` also rolls, and a `cumulative` percent chance fills the tray). Revision 7 confirmed the trigger and the `<=` sign (see the revision 7 table). |
| Q10 where recognition does not apply | Proposal accepted: recognition runs in headings and table cells, and not in link text or code. PE-02, REC-11. |
| Q11 click with the tray hidden | A click only populates the tray and shows the notification. No other side effects (no copy, no note write, no history entry beyond the tray's own roll history). Explicit in RES-01. The tray is not opened by a click, and (Q23, revision 6) its input does not take focus. |
| Q13 tray notation | The proposal is accepted: `kh kl dh dl`, parentheses, `+ - * /` and the comparison operators. TRY-01. |
| `/` scan (REC-08 open item) | Scanned in revision 4: see REC-08. The lexer evaluates `/`; the 26 division markers fail because of `floor`, not `/`. |
| User constraint (revision 4) | Pattern matching must stay simple and independent of markup: no dependence on blockquote prefixes, line positions, bold, italic, heading or list formatting. Principle PE-07 (section 2); flagged cues in 3.4 and 3.5. |

Resolved in revision 5 (the user's answers to Q12 and Q14 to Q21) [USER]. These IDs are retired.

| Was | Resolved as |
|---|---|
| Q12 table and list lookups | Removed from this plugin; they go to a separate plugin. This plugin keeps a dice formula in a table cell, header or body (the user's wording named headers, revision 7 confirms any cell): it is a plain formula, a click rolls a number, shown in the tray and the notification like any roll; the text is unchanged. The reader looks up the row. No marker (`dice:` or backticks) is needed (PE-07). TBL-01 rewritten; TBL-02 and TBL-03 retired; table lookup is an explicit out-of-scope item (7.4). |
| Q14 threshold wording (**superseded by Q31 in revision 8**) | Revision 5 decision, no longer in force: one pair of words, `below threshold` and `meets threshold`, for every check. Replaced in revision 8 by `failed` and `succeeded`, chosen by the comparison direction (Q31 below). |
| Q15 notifications on a tablet | (a) No maximum stack size: the user may stack as many as they like. (b) Obsidian's default notification placement and behaviour is preferred; no custom position. (c) A hard cap is unlikely; it is handled only if it ever happens, and is recorded as a non-requirement (7.4). RES-07. |
| Q16 long dice lists | The tray line shows the first dice and an overflow indicator (`...`). Accepted with a cut-off of 10; **changed to the first 5 dice in revision 7** [USER]. The "tap expands the full list" part of the proposal was not a user decision; it became Q29 and was answered in revision 8 (option b: a tap or click shows all dice). RES-04. |
| Q17 case and locale | Accepted as proposed: cue words match case-insensitively as whole words, and a signed number is always required. English only; no locale setting. Localisation is deferred until a practical example exists (7.4). PE-07, REC-02. |
| Q18 recharge variants | Confirmed as proposed: `Recharge 5-6` and `Recharge 5–6` give `1d6>=5`; `Recharge 4-6` gives `1d6>=4`; `Recharge 6` gives `1d6>=6`. Explanatory `Recharge X–Y` and `Recharges after a Short or Long Rest` do not roll. REC-04. |
| Q19 accidental taps | No minimum spacing between rolls and no confirmation step are needed. Recorded as a decision with no requirement (7.4). |
| Q20 `DC N plus ...` | The user asked for this behaviour (see REC-09): `DC N` rolls at once; `DC N plus ...` fills the tray input with a partial formula so the user can type the bonus. Recorded as a user request; its follow-ups Q22 and Q23 were answered in revision 6 (below). The Q20 option A/B choice is superseded. |
| Q21 table-only signed numbers | Option A: the table row label (`Save`, `Mod`) counts as the cue, so the cells of those rows roll `1d20+N`. This knowingly relies on table layout (an exception to PE-07, which is amended). REC-02, 3.4 row 7. The hand-authored sheet question that followed (Q24) is resolved in revision 6 (below). |

Resolved in revision 6 (the user's answers to Q22 to Q25) [USER]. These IDs are retired.

| Was | Resolved as |
|---|---|
| Q22 (a) which add-on words trigger the partial fill | Both the word `plus` and ` + ` after `DC N` trigger it. Behaviour: the click pre-populates the tray input and does not roll. REC-09. |
| Q22 (b) `the DC equals 8 plus ...` | No. The number after `equals` or `equal to` is not the shape `DC N`; it has no click, as proposed. REC-09. |
| Q22 (c) other formulas followed by `plus` or `+` | No. Only `DC N` triggers the partial fill, as proposed. `1d20+1 plus PB` and `d100 + Days` get no special rule: the part that is a formula rolls by REC-01 and REC-10, the rest stays outside. REC-09. |
| Q23 what a non-rolling click shows (option b) | The click fills the tray input and shows a short Obsidian notification that a formula is waiting in the tray (as proposed). The tray does not open by default, and its input box does not take focus, on this click or on any click: a click populates the tray and shows the notification, nothing more. Applied to RES-01, REC-09, TRY-04 and INT-03. The exact notification wording is a design detail, not decided [I]. |
| Q24 hand-authored sheet tables | The user rewrites the hand-authored character sheets to match the expected format. Recorded as resolved by the user. The row-label cue stays limited to the `Save` and `Mod` rows (Q21, Option A). Every requirement that existed only to support the old hand-authored forms is removed: the hand-authored sheet-table row in 3.5, the Q24 notes in REC-02, and `Open (Q24)` in the checklist. The rewrite is a cutover task. |
| Q25 does this plugin tell another plugin about rolls (option A) | No. No interface or event for other plugins now. The table plugin's author adds one when it exists and needs it. Section 7.3 and 12 updated; no requirement. |

Resolved in revision 7 (the user's answers to the audit's four blocking items) [USER]. The audit IDs (C1-01 and so on) refer to `dice-roller-requirements-audit.md`; they are not new question numbers.

| Was | Resolved as |
|---|---|
| C1-01 REC-05: does a bare `N percent` roll, and is the formula `1d100>=N`? | `N percent` followed by `chance`, and `N% chance`, roll; a bare `N percent` stays plain. The user asked whether the formula should be `1d100>=N` and said they may have flipped comparison signs. Answer, now stated in REC-05: it is `1d100<=N`. A stated N percent chance succeeds on a roll of N or lower. `>=N` would give a (101-N) percent chance. Recharge and DC use `>=` because higher is better there. All comparisons in the document were reviewed; none was flipped. REC-05, RES-03. |
| C1-02 RES-04: 3 dice shown or 10? | The tray shows the first 5 dice, then `...`. The example is `15d12 + 75`, `[7,3,12,5,9,...]+75`, `98+75`, `173`. The first-10 rule is replaced everywhere (RES-04, section 9). RES-04. |
| C1-03 TBL-01, REC-11: header only, or any cell? | A formula in a table cell rolls, body and header alike. A header formula such as `1d100` is one case of that rule. Table and list lookup stays out of scope. TBL-01, REC-11, 3.4 row 11, 7.4. |
| C2-03, C5-04 thousands separators | The generator now writes a configurable separator. Prose uses one consistent separator. With dice roller enabled in the generator config, dice formulas contain no separator; with it disabled, formulas keep the separator. The separator can be a comma, a space, a thin space or any other common thousands separator character. REC-08 now requires the plugin to read the number correctly whichever separator the vault used, without being told which. The set is the user's "any other common", listed in REC-08 for the design to enumerate. |

Resolved in revision 8 (the user's answers to Q26 to Q31) [USER]. These IDs are retired.

| Was | Resolved as |
|---|---|
| Q26 percent chances phrased other than `N percent chance` | (1) `cumulative`: a percent chance marked with the whole word `cumulative` is treated like `DC N plus`: a click pre-populates the tray input with a partial formula and does not roll. The formula is prefixed with a multiplier so the user can fill in the occurrence number: `1d100<=10*`, after which the user types `2` for the second occurrence (`1d100<=10*2`). The trigger wording, the two placements of `cumulative` and the scan are in REC-05. The `|` in the user's example (`1d100<=10*\|`) marks where the user types; it is a description of the caret position, not text in the tray. The partial formula ends with `*`, so typing the number completes it. (2) `N percent likely` is a new trigger that rolls at once as `1d100<=N`, like `N percent chance`. (3) A bare `N percent chance` or `N% chance` without `cumulative` still rolls at once as `1d100<=N`. How the user types the occurrence number when the input is not focused (Q23) was raised as Q32 and answered in revision 9 (option A: Q23 applies unchanged, the user selects the input and types). REC-05, 3.4 row 10, RES-01, TRY-04, INT-03, 7.4. |
| Q27 `15 (+2)` ability-score modifiers (**superseded by Q34 in revision 10: the shape now rolls**) | Decided in revision 8, no longer in force: does not roll. The shape `\d+ \([+-]\d+\)` is not a cue: the `+2` rolls only if another rule already makes it rollable (for example the `Save` or `Mod` row exception, or an `Attack:` or skill cue in the same text run). The clause is removed from REC-02 and the cue list, the 3.5 roll table (the shape moved to the no-roll table), and the checklist. A check of the 68 ASCII-signed uses found no case where another rule claims the `(+N)`. REC-02, 3.5, section 9. |
| Q28 a plain space as the thousands separator | The proposal is accepted as written. A plain space is a thousands separator only between a number and a group of exactly three digits that follows an operator (`× 10 000`, `* 1 000`); never directly after a dice term (`1d6 100 gp gems`: `1d6` is the formula, `100 gp` is outside). The other separators are unaffected. REC-08, REC-10, 3.2. |
| Q29 all dice of a long roll | Option b: a tap or click on the dice-listed tray line shows all dice, dropped dice struck through. The default view is still the first 5 dice and `...` (Q16, revision 7). RES-04. |
| Q30 a formula split across table cells (**the reading "one formula per cell" was superseded by Q33 in revision 9**) | Agreed in revision 8: "one formula per cell". Revision 8 read that as a possible cap; the user's intended meaning, stated in Q33, is that a formula does not span cells, not that a cell holds one formula. What stands from Q30: a formula never spans cells; each cell is read on its own. In `\| 90 lb. \| +2d12 \| ×(1d4) lb. \|`, `2d12` rolls in the second cell and `1d4` rolls in the third (the leading `×` has no operand inside that cell, REC-10). What does not stand: any limit of one formula per cell (Q33). TBL-01, REC-10, REC-11. |
| Q31 outcome wording | The Q14 decision (`below threshold`, `meets threshold`) is **reverted**; **Q14 is superseded by Q31**. The notification reads `failed` or `succeeded`, and the comparison direction decides which: `>=N` succeeds when the roll is N or higher, `<=N` succeeds when the roll is N or lower. Examples: `4 - failed` and `5 - succeeded` for `1d6>=5`; `4 - succeeded` and `14 - failed` for `1d100<=10`. The user found that abstracting the language did not produce cohesive alternatives. The earlier rule stays: the notification shows the total and the outcome only, and the tray holds the steps. RES-03, REC-04, REC-05, REC-09, section 9. |

Resolved in revision 9 (the user's answers to Q32 and Q33) [USER]. These IDs are retired.

| Was | Resolved as |
|---|---|
| Q32 how the user types the occurrence number when the tray input is not focused | "Option A". Revision 8 listed three options written (a), (b) and (c); (a) is the one applied: Q23 applies unchanged. The tray input receives the partial formula (`1d100<=10*` for a cumulative percent chance, `1d20>=8+` for `DC N plus`); the text ends with the operator; the plugin does not place a caret and does not focus the input; the user opens the tray if needed, selects the input and types the number. (b) caret placement without focus and (c) focusing the input for partial-fill clicks were not chosen. The reading of "option A" as (a) is the only one the text supports; it was not ambiguous. REC-05, REC-09, INT-03, TRY-04, 7.4, section 9. |
| Q33 a table cell that holds several separate formulas (**supersedes the reading of Q30 as "one formula per cell"**) | The user's intended meaning, in their words: a single formula does not span multiple cells, but a cell may contain more than one formula. So the revision 8 option (a) applies: every separate formula in a cell is clickable and rolls on its own, with no cap per cell. What stays from Q30: a formula never spans cells; each cell is read on its own; `2d12` and `1d4` in `\| 90 lb. \| +2d12 \| ×(1d4) lb. \|` roll separately. What is withdrawn: any reading of "one formula per cell" as a limit of one per cell. Options (b) first formula only and (c) no formula when a cell holds two or more were not chosen. Vault check (revision 9, REC-10): 398 cells in 131 notes hold two or more separate formulas; 5 rows in 2 notes have a formula that continues into the next cell (kept apart); no ambiguous boundary was found, so no new question. TBL-01, REC-10 (case f and the boundary rule), REC-11, 3.2, 3.4 row 11, section 9. |

Resolved in revision 10 (the user's answer to Q34) [USER]. This ID is retired.

| Was | Resolved as |
|---|---|
| Q34 what cue makes the initiative bonus roll, now that the vault writes `20 (+10)` (**supersedes Q27**) | The user's answer, verbatim: "in this instance, `+2` from `15 (+2)` would trigger the roll. If this reverses Q27, this is acceptable." Determination: it **reverses Q27**. The initiative `20 (+10)` and the ability score `15 (+2)` have the same shape, `\d+ \([+-]\d+\)`; the label `Initiative` is on the line above (a line position, PE-07), so no word in the same text run separates them, and Q27's own exception ("another rule makes it rollable") has no word-based rule to rest on. So the shape is itself a cue and the `+N` inside the parentheses rolls `1d20+N` wherever the shape appears. The user accepted the reversal. Consequence (vault scan, restated in revision 11 as approximate and dated, scan 2026-12-13): about 2,770 matches, about 2,700 on initiative lines and about 80 elsewhere (about 20 table cells, for example `character/Grut Backup.md:56`; about 60 in prose, for example `creature/Deepking Horgar Steelshadow V.md:59`); the 80 or so are ability-score modifiers that now roll. Options (a) no roll, (b) a one-line `Initiative:` template change and (c) the shape everywhere were offered; (c) is what the user chose, in effect. REC-02, PE-07, 3.4 row 4, 3.4.1 2b, 3.5, section 9. |

Resolved in revision 11 (the user's decisions on the second audit, `dice-roller-requirements-audit-2.md`) [USER]. Both ledger lists are updated in this one edit: the items below move from open to resolved, and the open list that follows holds only what is still open.

| Was | Resolved as |
|---|---|
| A2-01 REC-10 unit rule contradicts cases a and c (blocking). No user input was needed; the user's cases a and c are the source of truth | The rule is rewritten so that it reproduces every case: a number with a unit is part of the formula when it is the right operand of an operator that joins it to a dice term or a parenthesised dice formula, and the unit word is excluded; a number with a unit that starts the run, or that has no dice term on either side of the operator, is not part of a formula. `(1d6 + 1) × 10 gp` clicks `(1d6 + 1) × 10`; `1d10 × 10 hours` clicks `1d10 × 10`; `90 lb. + 2d12 × (1d4)` clicks `2d12 × (1d4)`; `5 ft. × 7 ft.` and `2 × your proficiency` do not roll. The full case list is the REC-10 acceptance table (a to k). Supersedes the REC-10 rule "a number with a unit is not an operand and ends the run". REC-10, checklist |
| A2-03 separator versus boundary | A comma or period between a digit and exactly three digits is a thousands separator; any other comma, semicolon or full stop is a boundary. REC-10 |
| A2-04 typed tray input and `×` `÷` | The typed tray input also accepts and translates `×` and `÷`, like a formula read from a note. TRY-01, REC-08 |
| A2-02 `+N bonus` (decided by the user) | A `+N bonus` (for example `rolls initiative with a +8 bonus`) is a partial fill like `DC N plus`: a click pre-populates the tray input with `1d20+N+` and does not roll; the caret mark in the user's `1d20+N+\|` marks descriptively where the user types and is not text; the input is not focused and the tray does not open (Q23, Q32 option A). New requirement REC-12. Supersedes the 3.5 roll-table entry that listed `+N bonus` as a roll. Trigger: every `+N bonus`, decided in Q35 (option C, below) |
| Non-ASCII sign forms (decided by the user) | They roll. Every cue that accepts `+` or `-` also accepts U+2212, U+2013 and the other look-alikes in the REC-08 candidate set [I]; they are normalised to ASCII `+` and `-` at interpretation and the note text is unchanged. Supersedes the revision 10 note that left `1 (−5)` without a rule and the REC-10 sentence that the en dash is not an operator. REC-02, REC-08, REC-12, 3.4, 3.5, 3.5.1, checklist |
| A2-05 Q34 counts | The exact count is irrelevant to the requirement. The consequence is stated as approximate and dated (about 2,770 matches, about 80 outside initiative lines; scan 2026-12-13); exact figures for it are no longer carried. Supersedes the figures 2,767 and 77 and the 68 plus 9 split |
| A2-12, A2-13, A2-14, A2-16 generator state | Generator state is not relevant to the analysis. Every statement of the `dice_roller` setting and of the vault's current marker or plain mode is removed or neutralised; evidence tables are dated scans of the vault output with the pattern named |
| A2-06 to A2-09 counts and labels | One dated scan figure plus its pattern replaces each unreproducible figure (leftover markers 236 matches on 148 lines in 32 notes; strict header pattern 2,185 in 1,608 notes); the three header counts are reconciled to one method (6.2.1); the Attack label counts say which scope they cover (3.4); baseline and current counts are labelled (REC-04, 3.4) |
| A2-10, A2-11 IDs | First-audit IDs are cited with the file name or removed; first-draft IDs in section 7 are renamed `D1-xxx` |
| A2-15 withdrawn pattern | The `[+-]\d+ \(\d+\)` instruction line in 3.4.1 is marked withdrawn |
| A2-17 evaluator precedence | Promoted to the named spike SPIKE-EVAL in section 10; the spike list S1 to S9 is recorded there. Supersedes the review-status [U] note |
| A2-18 DOM attributes | DOM attributes on clickable text (role, tabindex, accessible name) for keyboard and screen-reader access are allowed; no text is added to the note. INT-03 |
| A2-19, A2-20 carried requirements and acceptance lines | TRY-02, TRY-03, INT-01 scroll and drag, INT-02 and RES-05 are tagged carried, not requested, with a keep or drop line (K1 to K5, section 11); each vague requirement has one measurable acceptance line, with unsure thresholds marked [I] |
| Atlas VTT | The user enables and disables it during testing, so no statement about whether it is installed or enabled is kept. External reference only (S9) |
| Q35 which `+N bonus` phrases fill the tray with `1d20+N+` (answered after the first revision 11 write-up) | Option C, in the user's words: every `+N bonus`, including `+N bonus to ...`, `per`, `for`, `on` and so on; `+N bonus to hit` still rolls at once as `+N to hit`. Reason: it is simpler; false positives are not destructive (they only allow extra dice rolls) and false negatives impede usability. About 480 partial fills beyond the 47 `to hit` ones (scan 2026-12-13). Options A and B (next-word and `with a` rules) were not chosen. Recorded as the principle PE-08. REC-12, 3.4 row 12, 3.5, checklist |

Open after revision 11: none.

Revision 9 self-audit (the five categories of `dice-roller-requirements-audit.md`, run on the whole document and on a recount of key figures with `rg` on the vault output). Checks that found nothing: wording `below threshold`, `meets threshold` and `threshold` as outcome wording (0 live uses; the remaining mentions are the Q6, Q14 and Q31 ledger history, the revision notes, and the old plugin's own `getTooltip` described in 4.1); comparison directions (recharge `>=`, DC `>=`, percent chance and `percent likely` `<=`, cumulative `<=N*`: consistent in REC-04, REC-05, REC-09, RES-03, 3.4 and section 9); the 5-dice rule (RES-04, ledger Q4, Q16 and Q29, checklist: consistent, no `first 10` outside history); Q27 (the `+2` of `15 (+2)` does not roll: consistent in REC-02, 3.5, checklist at the time; the one contradiction is the initiative shape, below; Q27 was later reversed by Q34 in revision 10); the Q26 cumulative partial fill against Q23 (the tray neither opens nor takes focus in REC-05, REC-09, RES-01, INT-03, TRY-04, 7.4); PE-07 formatting independence (the cell-edge boundary is a boundary, not a table-layout cue, now said in PE-07, 3.5 and TBL-01); thousands separators (REC-08, 3.2, section 10, checklist agree).

Revision 9 self-audit, findings fixed (counts by category; "places" means separate passages edited):

| Category | Fixed | What |
|---|---|---|
| 1 Decisions vs text | 4 findings, each in several places | (1) The "one formula per cell" wording of Q30 against Q33: revision 8 list, ledger Q30 row, TBL-01, REC-11, checklist (REC-10 and TBL-01 rows), 3.4 row 11. (2) Q32 and Q33 still listed as open in the status line, ledger, 1.3 numbering, section 11 and review status. (3) PE-07 and 3.5 said the `Save` and `Mod` label is "the only rule that reads table layout" while Q30 and Q33 cut formulas at the cell edge: both reworded as cue versus boundary. (4) The Q32 caret and focus text in REC-05, REC-09, INT-03, TRY-04, 7.4 and the checklist (2 rows). |
| 2 Numbers vs numbers | 10 | Remaining markers 253 in 32 notes against the stale 204 (4 places: the vault warning, cutover tasks, section 10, section 13); `×` 339 in 118 notes and 245 in 91 beside a dice term; `Attack:` 4,067; U+2009 1,452 in 437 notes (2 places); `Recharge` 704 in 690 notes; percent chance 311 plus 8; the 4 `spell/` cumulative markers that are now plain text; the "about 292" cells with several formulas replaced by 398 in 131 notes; the header cross-check 2,185 in 1,608; example lines that moved (`table/Long-Term Madness.md:13` to `:11`, the two `Downtime Activity Buying a Magic Item.md` rows now plain text, the `Elves.md` row now has 5 cells). Recounted and unchanged: `DC N` 10,651 in 2,778 notes; `cumulative` 54; `N% chance` 8; `N percent likely` 5; `Save` and `Mod` rows 2,704 each; `÷` 31 in 28 notes. |
| 3 IDs vs IDs | 4 | The question-numbering scheme sentence (Q32 and Q33 raised in revision 8, Q34 in revision 9); "Question IDs Q1 to Q31 are all retired" now Q1 to Q33; the open-question IDs in the status line, ledger and section 11; REC-10 gains case f and the checklist row cites it. No live requirement ID is dangling. |
| 4 Stale wording | 3 | The revision numbering ("eighth", "revision 8, open"); "the vault is still regenerating" in the REC-05 scan; "the table not yet regenerated" in the `×` table. |
| 5 Verified vs inferred | 3 | The inference that the plain-mode initiative reads `+10 (20)` (labelled [I] in revision 4, restated as fact in 1.1) was wrong and is corrected, with the fallout in REC-02, PE-07, 3.4 row 4, 3.4.1 2b, 3.5 and the checklist (Q34); the hand-authored marker origin for `campaign/` and `table/` is labelled [U]; the REC-10 Q33 counts are labelled [I] (heuristic). |

Left open at the time: Q34 only. Answered in revision 10 (see the ledger above).

Cutover tasks owned by the user (not plugin requirements): fix the hand-authored markers by hand (scan 2026-12-13: the literal `` `dice: `` has 236 matches on 148 lines in 32 notes: `_templates/` 9 notes, `character/` 3, `Test.md`, `campaign/` 15, `table/` 4; the earlier figures of 253 and 204 are not reproducible); rewrite the hand-authored character sheet tables into the expected format (Q24), for example a skill table `| Acrobatics | DEX | +2 |` into `Acrobatics +2` (the example form is mine, the user chooses the target form), and a Saving Throws row `**+5** ✓ | +2 | ...` into a form the cue rules cover; fix `summonSpellLevel`, `PB`, `floor` and prompt placeholders in the converter.

IDs prefixed `D1-` (for example `D1-TBL-04`) are requirement IDs from the first draft (they were written `v1 TBL-04` before revision 11). They are retired, and the `D1-` prefix keeps them apart from live IDs with the same number (live TRY-03 is not `D1-TRY-03`, live INT-02 is not `D1-INT-02`). Retired in revision 3: REC-06 (advantage), RES-06 (rounding), CMP-01 (compatibility). Their numbers are not reused. Added: REC-08, REC-09, RES-07, INT-03, TRY-04 (revision 3); PE-07, REC-10, REC-11 (revision 4); REC-12 (revision 11). Revision 5: TBL-02 and TBL-03 retired (table lookup leaves this plugin), TBL-01 rewritten (same ID, new meaning: a formula in a table cell rolls a number; revision 7 states explicitly that body cells roll as well). Question IDs Q1 to Q33 are all retired (resolved or superseded; Q14 is superseded by Q31, and the "one formula per cell" reading of Q30 is superseded by Q33). Q34 is also retired (answered in revision 10, supersedes Q27). Q35 is retired too (answered in revision 11, option C). No question is open.

---

## 2. Guiding principle: progressive enhancement (user stories first)

This is a user-story-level principle, and every requirement in section 6 is written against it. Technical design is out of scope until the stories are settled.

The model is a website that works without a JavaScript library and is more convenient with it. A formula is ordinary readable text in an ordinary paragraph. The plugin adds convenience; it is never needed for the note to make sense. The note also never changes after a click: the text reads the same before and after (RES-02).

Second principle: tablet first. The user reads this vault on a tablet and may look things up on a phone. Every story must work by touch, with no hover-only information and no desktop-only API (ENV-02).

**PE-01 Text stays text without the plugin**
As a reader with the plugin disabled (or in another viewer, Source mode, a printout), I want the note to read like the printed book, so that nothing looks like code and nothing needs explaining.
- No inline code spans, no `dice:` text, no `|flag` text and no raw roll references appear in the text that reads as a formula.
- The words shown are the book's words: `135 (15d12 + 75)`, `+7 to hit`, `Recharge 5-6`, `DC 15`, `d20` in a table header.
- Selecting and copying the text works as for any paragraph.
- Current behaviour: all 55,415 markers show as inline code with flags visible when the plugin is off [V]. That is the old plugin's behaviour; the replacement reads plain text only (ledger). Provenance: NEW, USR. Disposition: Redesign.

**PE-02 Plugin on makes formulas clickable**
As a player or DM with the plugin enabled, I want formulas written as ordinary text to become clickable with no action by the author, so that rolling is one click or tap.
- Enabling or disabling the plugin changes no note content.
- A formula in a paragraph, a list, a table cell, a callout, a statblock row or a heading is clickable. It is not recognised inside link text or code (REC-11); frontmatter, block ids and `^` shapes are excluded (PE-05).
- Provenance: NEW, USR. Disposition: Redesign.

**PE-03 The text itself carries the meaning, not a marker**
As an author, I want the printed words around a number to decide how it rolls, so that I never write a marker.
- Examples: `+7` after `Attack:` or before `to hit` is a d20 roll with that bonus; `Recharge 5-6` is a d6 that succeeds on 5 or 6; `DC 15` in `DC 15 Dexterity saving throw` is a d20 against 15; `2d6 + 3` is a dice formula.
- The cue words in scope are the identified keywords (3.4, accepted by the user). The roll and no-roll grouping of bare signed numbers in 3.5 is accepted.
- Provenance: NEW, GEN. Disposition: Redesign. Evidence [V].

**PE-04 Failure is plain text, never an error**
As a reader, I want anything the plugin does not recognise or cannot evaluate to stay as plain text, so that a note never shows a broken widget or hides other formulas.
- Today one unparseable formula stops all later formulas in the same Reading-view block (`return` instead of `continue` in `processor.ts`) [V].
- Formulas with `summonSpellLevel`, `PB`, `floor(...)` or prompt placeholders (about 80 today) are not evaluated; the user fixes them in the converter. Until then they simply stay plain.
- Provenance: NEW. Disposition: Redesign.

**PE-05 Scope exclusions (replaces the escape-hatch idea)**
As the vault owner, I want the plugin to ignore frontmatter values, block ids and formula shapes that start with `^`, so that these never need an escape mechanism. [USER]
- The hazards found in the vault were: 1,898 block ids shaped like dice (`^6d7`), 29 frontmatter `id: "0d7"` values, 8 `charges: "1d3"` values, and 1,570 frontmatter lines with a signed number (`bonus_weapon: "+1"`, `title: "+1 Firearm Bullet"`) (3.5).
- No opt-in or opt-out mechanism is required. A generic false-positive escape has no evidence of need beyond these exclusions.
- Provenance: USR. Disposition: Keep (as an exclusion). Evidence [V] for the counts.

**PE-06 Tablet and touch first**
As a reader on a tablet, I want the same behaviour as on desktop, so that I can use the vault where I read it. See ENV-02.
- Provenance: USR. Disposition: Redesign.

**PE-07 Recognition keys on words and number shapes, not on formatting** [USER constraint, revision 4]
As the vault owner, I want recognition to depend only on the words and number shapes themselves, because the markdown is generated from templates that may change.
- Recognition must not depend on a blockquote prefix (`> `), a line position (for example an `Initiative` line followed by a `> : 20 (+10)` line; this is why the initiative has no cue of its own and the shape `\d+ \([+-]\d+\)` is the cue, Q34), bold, italic, heading or list formatting, or a table layout where a text cue exists.
- Acceptance: the same formula is recognised, with the same result, with or without a blockquote, bold, italic, list or heading prefix. Test inputs for each: `> Melee Attack: +5`, `Melee Attack: +5`, `- **Melee Attack:** +5`, `*Melee Weapon Attack*: +9 to hit`, `> : 20 (+10)`, `: 20 (+10)` and `20 (+10)` (the `+10` rolls in each). The earlier inputs `> : +10 (20)` and `+10 (20)` are withdrawn: the vault output writes `20 (+10)`, not `+10 (20)` (Q34).
- Markup that sits between the cue words and the number (for example `*Melee Weapon Attack*:` where the colon is outside the italic) must not stop recognition: matching ignores emphasis characters.
- Where no formatting-independent form exists, the cue is flagged in 3.4 or 3.5 and left to the user.
- Decided exception (Q21, Option A, revision 5): in the stat table, the row label `Save` or `Mod` in the first cell is the cue for the cells of that row. This is the only cue that reads table layout. The cue is still a word (the row label); it does not depend on bold, italic, a prefix or a line position. One other rule touches table layout, and it is a boundary, not a cue: a formula never spans table cells (Q30, Q33), so the cell edge cuts a run (REC-10). It adds no recognition; it only limits where a formula can end.
- Provenance: USR. Disposition: Redesign. Evidence [V] for the counts in 3.4.1.

**PE-08 Prefer simple rules that accept false positives** [USER, revision 11, decided with Q35]
As the vault owner, I want a rule that cannot separate a roll from a look-alike by words alone to stay simple and to accept the false positives, because an extra clickable formula is harmless and a missing one is not.
- A false positive only offers an extra dice roll or an extra tray fill; it destroys nothing. A false negative takes away a roll the reader needs. Where words alone cannot separate the two, the simple rule wins over a more complex rule that creates false negatives.
- First application: `+N bonus` (REC-12, Q35 option C): every `+N bonus` fills the tray, including `+1 bonus to attack and damage rolls`.
- Scope limit: the principle applies where no explicit user decision exists. It does not reopen the explicit exclusions: `5 ft. × 7 ft.`, `2 × your proficiency`, a bare `N percent`, frontmatter, block ids, `^` shapes, and the other decided exclusions in the ledger. Other places where a rule excludes look-alikes by a more complex rule that was not an explicit user decision are listed, unchanged, in section 11 for the user to confirm.
- Provenance: USR. Disposition: Keep (principle).

Marker syntax is not a requirement of the replacement. It appears in this document only as current behaviour (section 3).

---

## 3. Evidence of actual use

All counts are exact for the stated pattern and scope unless marked [I]. Vault scope: `out/` markdown excluding `.obsidian` (and `atlas/` for the revision 7 snapshot and the later scans, which search 13,350 notes). Counts are of three kinds, labelled each time (definitions: "Scan dating and labels" at the top): **baseline** (revisions 3 to 6, an earlier vault output that carried markers: 15,922 notes including `atlas/`, 7,163 with a `` `dice: `` marker; history of the old plugin's use, not re-runnable), **snapshot** (revision 7, 2026-12-13 20:55 to 21:03: 8,506 markers in 4,003 notes at the start, 5,341 in 1,708 at the end) and **scan 2026-12-13** (revisions 9 to 11, read-only, the pattern named next to the count). A count without a label is baseline.

Hand-authored areas: `_templates/` (119 markers, 83 of them table rolls), `character/` (76 markers) and `Test.md` (9 markers). The generator does not write these folders [I]. All other areas are generated.

### 3.1 Inline marker styles in the vault

Total, baseline: 55,415 markers (the `x`-as-multiply marker is no longer a marker). Snapshot (revision 7, 20:55): 8,506 markers in 4,003 notes, `|mod` 300 in 118 notes, `check<=` 42 in 42 notes, `floor(` 0; at 21:01: 5,341 markers in 1,708 notes, `check<=` 23. Prefix variants: all `` `dice: `` (0 `dice+:`, 0 `dice-:`, 0 `dice-mod:`, 0 fenced ```` ```dice ````). The table below is baseline.

| Syntax family (normalised) | Occurrences | Notes | Source | Example |
|---|---|---|---|---|
| `1d20+N\|noparen\|mod` | 26,756 (23,863 positive, 2,893 negative) | saves, skills, initiative | generated | `creature/Adult Brass Dragon.md:42`: `` `dice:1d20+10\|noparen\|mod` `` |
| `NdN [+ N]\|avg` | 11,123 | HP and damage averages | generated | `creature/Adult Brass Dragon.md:38`: `` `dice:15d12 + 75\|avg` `` |
| `1d20+N\|mod` | 4,468 | attack rolls, `{@hit}`, `{@d20}` | generated | `creature/Alastrah.md:62`: `Melee Weapon Attack: `` `dice:1d20+4\|mod` `` to hit` |
| `1d6\|check>=N\|noparen\|text(N-6)` and `text(6)` | 697 (577 + 120) | recharge: `>=5` 486, `>=6` 120, `>=4` 91 | generated | `creature/Adult Brass Dragon.md:81`: `(Recharge `` `dice:1d6\|check>=5\|noparen\|text(5-6)` ``)` |
| `1d100\|check<=N\|noparen\|text(N%)` | 169 (all followed directly by the word `chance`, REC-05) | percent chance | generated | `variant-rule/Downtime Activity Work.md:32`: `` `dice:1d100\|check<=10\|noparen\|text(10%)` chance that a character encounters ... `` |
| `[[Page#^id]]` table roll | 1,928 (1,465 notes) | roll a table | generated + HAND (83 in `_templates`) | `deity/Thassa.md:100`: `` `dice:[[deity/Thassa#^thassas-favor]]` `` |
| no flags (plain formula) | 10,251 | damage, healing, costs | generated | `table/Treasure Hoards - Random Treasure Hoard.md:12` (snapshot): `` `dice:8d8 * 1000` `` followed by the prose average `(36 000) GP` (thin space U+2009). The baseline had `8d8 * 1,000` with a comma inside the marker. |
| other hand-authored shapes | about 17 | `\|noparen\|text(+N)` 6, `\|text(+N)` 4, `kh` 4, `\|check>=15` 3 | HAND | `character/Rurik Drunkdelver.md`, `Test.md` |

The families do not sum to the total because a few shapes (variables, prompts) fall between rows. One set, three totals: the two `mod` rows sum to 26,756 + 4,468 = 31,224 markers; the per-flag count of `|mod` is 31,251 (27 more, hand-authored and odd shapes such as `2d20kh+5|noparen|mod` and `1d20+1 plus PB|noparen|mod`); an older 3.5 figure of 31,329 came from a wider pattern and is not reproduced [U]. This document uses 31,251 (the `|mod` flag count) wherever the set is meant, and 31,224 only for the two rows above. Check markers (recharge and percent): 697 recharge + 169 percent = 866; the flag count `|check` is 869 because it also includes the 3 hand-authored `check>=15` markers in `Test.md`.

Per-flag totals: `mod` 31,251, `noparen` 27,640, `avg` 11,123, `text()` 877, `check>=` 700, `check<=` 169. Flags with 0 uses: `check=`, `none`, `signed`, `lookup=`, `round`, `noround`, `ceil`, `floor`, `paren`, `noform`, `nodice` (removed by the user), `noparens` (removed by the user).

Table cells escape the pipe as `\|` (16,249 `|mod` markers sit in table cells) [V]. This does not apply to plain text.

The intents behind these markers (what the outcome-level requirements must cover):

| Intent | Markers | Today's marker | Plain-mode text [I] |
|---|---|---|---|
| Show the printed modifier, roll on click | 31,251 | `\|mod` | `+7` |
| Show the printed average, roll on click | 11,123 | `\|avg` | `135 (15d12 + 75)` |
| Show the formula, roll on click | 10,251 | none | `2d6`, `8d8 × 1 000` (separator and `×` as the converter writes them in plain mode; snapshot example `book/Fizbans Treasury of Dragons/Chapter 4 - Lairs and Hoards.md:341`: `14 000 (4d6 × 1 000) sp`) |
| Roll a check against a target | 866 | `\|check` plus `\|text()` | `Recharge 5-6`, `10 percent chance` (generated `N percent` is always followed by `chance`, REC-05) |
| Roll a table | 1,928 | `[[...]]` | `d20` header (the roll line may not exist in plain mode, section 12) |

### 3.2 Formula bodies and dice notation

Dice notation features:

| Feature | In vault | Notes |
|---|---|---|
| `NdN`, `dN` | yes | the core |
| `+ - * /` | yes | multiplication in 230 baseline markers (`NdN * N`). Baseline: 14 markers used a comma thousands separator (`4d6 * 1,000`, 6 notes); snapshot: 0 markers hold a separator character of any kind (comma, space, U+2009, U+202F, U+00A0), because the converter writes formulas with dice roller enabled without one (REC-08). `/` division: see the `/` scan below and REC-08 |
| Keep highest (`kh`) | 4 markers, 2 notes, HAND | `character/Grut.md:87`: `` `dice:2d20kh+5\|noparen\|mod` ``; same in `_templates/New PC.md:81` |
| Keep lowest `kl`, drop `dh`, `dl` | 0 in the vault | required for the tray by the user (TRY-01) |
| Exploding (`!`), reroll (`r`), unique (`u`), sort (`s`) | 0 | section 7 |
| Percentile `d%`, Fudge `dF`, stunt `1dS`, custom faces | 0 | section 7 |
| Division `/` | Baseline: 1 marker, `creature/Reduced-threat Aboleth.md:32` `` `dice:floor((20d10 + 40) / 2)` ``. Snapshot: 0 (`floor(` has 0 matches). 0 in plain-text dice expressions | scan below; REC-08 |
| Division `÷` | Snapshot: 31 occurrences in 28 notes: 26 in `creature/Reduced-threat *.md`, each written `N ((NdN + N) ÷ 2)`, for example `creature/Reduced-threat Basilisk.md:29`: `> : 26 ((8d8 + 16) ÷ 2)`; and 5 in plain text, none of them a dice formula (`Wager ÷ 7`, 4 rows, `book/Tomb of Annihilation/Chapter 1 - Port Nyanzaru.md:759-762`; `Speed ÷ 10`, `book/Dungeon Masters Guide - 2024/Chapter 2 - Running the Game.md:808`). The baseline held the 26 as `floor((NdN + N) ÷ 2)` markers (25 `÷`, 1 `/`) | translated to `/` at roll time (REC-08); the 5 plain-text uses must not roll (no dice term on either side) |
| `×` | Baseline: 0 inside markers (the generator wrote `*`). Vault output (revision 9 recount): 339 `×` in 118 notes, of which 245 in 91 notes sit next to a dice term (the pattern in the table below; snapshot figures were 235 in 83 and 163 in 63) (`3d6 × 10 feet`, `1d6 × 100 GP`, `(4d6 × 1 000) sp`); the rest are not formulas (`5 ft. × 7 ft.`, `×4` creature counts, `2 × your proficiency`) | translated to `*` at roll time (REC-08); see below |
| Variables | `summonSpellLevel` 35 markers in 18 notes, `PB` 11 (baseline; the user fixes these in the converter) | ignored |
| Prompt placeholder | 9 in 1 note (baseline) | `variant-rule/Carrying Capacity.md:18`; ignored |
| Thousands separator | Snapshot: the converter now writes a configurable separator (`thousands_separator`, default thin space U+2009, any string without digits, line breaks or the characters `\| [ ] `` ` ``; an empty string removes it; read in `fivetools_md/config.py:1186`). Prose always uses it; formulas hold it only when dice roller is disabled. In the vault: U+2009 between digits in 435 notes (1,444 occurrences); comma 1,487 matches in 1,451 notes (1,395 are creature XP values such as `(1,800 XP)`, see the scan below); U+202F 0; U+00A0 between digits 0; apostrophe 0; period 298 matches in 143 notes, all decimals in the samples read (`0.075`, `0.125`, front matter) and 0 followed by a coin unit; plain space U+0020 between a 1 to 3 digit group and a 3 digit group: 2 matches, read as not separators [I] (`4 100-foot-long coils`; `10 500 gp gemstones`, which I read as ten gems worth 500 gp each); plus 3 uses of a dice term, a space and a 3 digit number (`1d6 100 gp gems`), see the scan below | REC-08 (plain space: Q28, decided) |
| `x` as multiply | 0 (fixed by the user) | |
| `plus` text | 3 | `creature/Steel Defender.md:39`: `` `dice:1d20+1 plus PB\|noparen\|mod` ``; ignored |

Where `×` occurs (REC-08 needs these as multiplication; revision 9 recount on the vault output, 339 `×` in 118 notes; the class counts below are the snapshot's except where a revision 9 figure is given). Checked by `rg` classes; the two non-formula classes were listed by name, not counted exhaustively:

| Shape | Count | Example (path:line) |
|---|---|---|
| Dice term or `)` then `×` then a number or dice term, in prose or a table cell | revision 9 recount 245 in 91 notes (snapshot 163 in 63; one pattern, `\b\d*d\d+\)? ?× ?\(?[\dd]`) | `facility/Gaming Hall.md:30`: `\| 01–50 \| 1d6 × 10 GP \|`; `creature/Yan-c-bin.md:122`: `3d6 × 10 feet`; `book/Fizbans Treasury of Dragons/Chapter 4 - Lairs and Hoards.md:341`: `14 000 (4d6 × 1 000) sp` |
| `(` formula `) × N gp` (the snapshot still wrapped the formula as a marker; the vault output holds plain text, revision 9) | 2 | `variant-rule/Downtime Activity Buying a Magic Item.md:47`: `\| Common \| (1d6 + 1) × 10 gp \|`; `:50`: `\| Very rare \| (1d4 + 1) × 10 000 gp \|` (thin space U+2009 inside `10 000`; baseline `10,000`) |
| `+NdN` and `×(NdN)` in separate table cells | 5 rows in 2 notes | `book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834`: `\| 90 lb. \| +2d12 \| ×(1d4) lb. \|` (in the revision 9 scan the row has more cells: `\| Eladrin \| 4'6" \| 90 lb. \| +2d12 \| ×(1d4) lb. \|`); the baseline had these as marker text in one line. Decided (Q30, still in force after Q33): a formula never spans cells, so `2d12` and `1d4` roll separately (REC-10 b). A cell may hold more than one formula (Q33, REC-10 f) |
| `d10 × 10 hours` | 1 | `table/Long-Term Madness.md:11` (revision 9; was `:13` in the snapshot): `\| d100 \| Effects (lasts 1d10 × 10 hours) \|` (the source reads `1d10`, not `d10`; REC-10 c) |
| Not formulas: `5 ft. × 7 ft.`, `×4` creature counts, `2 × your proficiency` | named, not counted | `item/Carpet of Flying 5 Ft 7 Ft.md:24`: `A 5 ft. × 7 ft. carpet`; `table/Sample Encounter Decks - Forest Encounter Deck.md:15`: `Bandit ×4`; `species/Shifter.md:35`: `2 × your proficiency` (must not roll, REC-10) |

The `/` scan (revision 4, baseline; the rows marked snapshot were re-run in revision 7). Scope: `out/` markdown excluding `.obsidian` and `atlas/`, frontmatter skipped; read-only Python scan (throwaway script, removed) plus `rg`. Checked: every `dice:` marker body, and plain text for a dice term or parenthesis next to `/` with a number on the other side.

| Class | Count | Examples |
|---|---|---|
| `/` as division in a dice marker | baseline 1; snapshot 0 | baseline `creature/Reduced-threat Aboleth.md:32`: `` `dice:floor((20d10 + 40) / 2)` ``; snapshot the note reads `> : 75 ((20d10 + 40) ÷ 2)` |
| `÷` as division in a formula | baseline 25 in markers; snapshot 26 in plain text (the former `/` marker is now `÷` too), no `floor` | `creature/Reduced-threat Basilisk.md:29`: `> : 26 ((8d8 + 16) ÷ 2)`; `Reduced-threat Behir.md:32`: `84 ((16d12 + 64) ÷ 2)`; `Reduced-threat Beholder.md:34`: `95 ((20d10 + 80) ÷ 2)` |
| `/` as division in plain-text dice expressions | 0 (baseline; not re-run) | no match for `NdN / N`, `(...) / N` or `N / NdN` |
| `÷` in plain text, not a dice formula | 5 (snapshot) | `Wager ÷ 7` (4 rows), `Speed ÷ 10` |
| Excluded: fractions and ranges such as `1/2`, `1/8`, `120/480` (vehicle ranges), `20/60` | about 2,000 (heuristic; 2,026 hits of the pattern) | `variant-rule/Firearms.md:26`: `1/2`; `vehicle/Warship.md:104`: `120/480`; `character/Grut.md:99`: `range 20/60 ft.` |
| Excluded: `/` inside a `[[wikilink]]` or table-roll path | 1,928 table-roll markers plus wikilinks on about 140,000 lines | `deity/Thassa.md:100`: `` `dice:[[deity/Thassa#^thassas-favor]]` `` |
| Excluded: URLs | 4 outside links | `Personal Notes.md:12` |

How the current plugin handles `/` [V by code read, not run]:

- Lexer: `/` is a `math` token (`MATH_REGEX` in `src/lexer/lexer.ts:19` includes `/`), with precedence 2 left-associative, the same as `*` (`lexer.ts:128-131`). Evaluation divides (`stack.ts:25` and `:515`: `a / b`), and the Modifier and roll paths handle the `/` token alongside `* + - ^` (`stack.ts:55-60, 325-330, 545-549, 732-737`).
- No special code treats `/` differently from `*`. The table, section and line token patterns need `[[` or `](`, so a bare `/` in a formula does not match them.
- The user's report ("`/` is used in some places and not handled correctly") is not supported by this scan or by the lexer. In the baseline the 26 vault formulas that divide all failed for another reason: they were wrapped in `floor(...)`, and the lexer reads `floor` as an unknown variable word (`lexer.ts` `dice` rule, the `\b[A-Za-z][A-Za-z0-9_]+\b` alternative). The converter has since dropped `floor` (snapshot: 0 matches) and writes `÷`. `÷` itself is not in `MATH_REGEX`, so `÷` is unmatched by the lexer and needs the translation in REC-08.
- Not verified at runtime: what the plugin shows for a non-integer division result. `stack.ts` rounds by setting (default `None` truncates to 2 decimals; this vault sets `Normal`, 3.6) [I]. Rounding is out of scope (ledger).
- The 26 formulas are `((NdN + N) ÷ 2)` shapes for reduced-threat creature hit points (snapshot, printed after the average: `26 ((8d8 + 16) ÷ 2)`). Dropping `floor` was the user's converter work (ledger); it is done in the snapshot.

The thousands-separator scan (revision 7, snapshot of 2026-12-13 about 20:57; the U+2009 count was re-run in revision 9 and again on 2026-12-13: 1,452). Scope: `out/` markdown excluding `.obsidian` and `atlas/`, `rg` counts, nothing written. The generator side was read, not changed (`fivetools_md/dice_text.py`, `config.py:1186`): a configurable separator, default thin space U+2009; "dice roller enabled" means formulas inside markers have no separator, "disabled" means formulas keep it; prose always uses it. Note on quoting: numbers quoted from the vault in this document (`10 000`, `1 000`, `36 000`) hold a thin space U+2009 in the vault; this file writes them with a plain space unless it says "plain space". Verify separators by code point, not by eye. The generator's own number-detection rule treats a plain space as NOT a separator (`2d6 100` is not a number); that is the generator's choice for reading source text, not a rule for the new plugin, and a user could still configure a plain space as the output separator (any string without digits, line breaks or `| [ ] `` ` `` is valid).

| Separator between digits (digit group, separator, exactly 3 digits) | Occurrences | Notes with it | Inside formulas | In adjacent prose |
|---|---|---|---|---|
| U+2009 thin space | 1,444 (revision 9 recount on the vault output, pattern digit, U+2009, three digits: 1,452) | 435 (revision 9: 437) | 0 inside `dice:` markers; 10 occurrences after `×` or `*` in 5 notes (`× 1 000`, `× 10 000`) | `table/Treasure Hoards - Random Treasure Hoard.md:11-13`: `` `dice:8d10 * 100` (4 400) GP ``, `` `dice:6d10 * 10000` (330 000) GP ``; `variant-rule/Downtime Activity Buying a Magic Item.md:50`: `` (`dice:1d4 + 1`) × 10 000 gp `` |
| U+202F narrow no-break space | 0 | 0 | 0 | 0 |
| U+00A0 no-break space (any use) | 13 | 3 | none between digits | prose only: `Personal Notes.md:18`, `Notes.md:3`, `creature/High Fae Kindguard.md:82` (not between digits) |
| U+0020 plain space | 2 | 2 | 0 | `book/Storm Kings Thunder/Chapter 2 - Rumblings.md:281`: `10 500 gp gemstones`; `book/Out of the Abyss/Chapter 1 - Prisoners of the Drow.md:512`: `4 100-foot-long coils` (both read as not separators [I]) |
| Comma | 1,487 | 1,451 | 0 inside markers (baseline: 14 formulas) | 1,395 of them are creature statblock XP values in 1,395 notes, for example `creature/Troll.md:55`: `CR 5]] (1,800 XP)`; 159 XP values elsewhere use the thin space (`N N XP`, 89 notes). Outside `creature/`: 65 commas in 29 notes, not classified |
| Apostrophe (U+0027, U+2019) | 0 | 0 | 0 | 0 |
| Period | 298 (as `\d{1,3}\.\d{3}`) | 143 | 0 | decimals in the samples read (`weight: 0.075`, `cr: 0.125`); 0 followed by a coin unit |
| Other | not scanned [U] | | | |

Formulas in plain text that carry the separator, real examples: `book/Fizbans Treasury of Dragons/Chapter 4 - Lairs and Hoards.md:343`: `28 000 (8d6 × 1 000) gp`; `:380`: `210 000 (6d6 × 10 000) gp`; `book/Out of the Abyss/Chapter 16 - The Fetid Wedding.md:119`: `4d6 × 1 000 gp, 5d6 × 100 pp, 3d6 500 gp gems`. Where a formula is followed by a number with the separator, the printed average sits in parentheses: `4 200 (12d6 × 100) cp` and ``(`dice:8d10 * 100`) (4 400) GP``.

Number and unit ambiguity and how it is decided (Q28, decided in revision 8: a plain space is a separator only inside a number that follows an operator, never directly after a dice term; REC-08): with a plain space as the separator, a dice term followed by a space and a digit group can be read two ways. Real vault cases (a plain space, source text, not produced by the separator setting): `book/Storm Kings Thunder/Chapter 3 - The Savage Frontier.md:387` and `:1424`: `1d6 100 gp gems`; `Out of the Abyss/Chapter 16 - The Fetid Wedding.md:119`: `3d6 500 gp gems`. Read as one number, `6 100` would turn `1d6 100` into a die with 6,100 faces; read as the book means it, it is `1d6` gems worth `100 gp` each [I]. The plugin is only misled if it accepts a plain space as a separator; a vault configured with a thin space, no-break space or comma separator does not raise the question for these three uses, because their separator is a plain space. A vault configured with a plain space would make every `NdN 100`-shaped text ambiguous; the Q28 rule resolves it by never reading a plain space after a dice term as a separator, so these three uses read as `1d6` or `3d6` followed by `100 gp` or `500 gp`. The interaction with REC-10 (a number plus a unit ends the formula) and PE-07 is in REC-08.

Table rollers (inline): 1,928 table-roll markers in 1,465 notes. Hand-authored cross-note rolls: 83 in 4 `_templates` notes (for example `[[Adjectives#^character]]`). Not used at all: column selection (`|Header`), count prefix (`3[[..]]`), section roller, line roller, bare `^block` roller, markdown-link form (all 0). See section 12.

### 3.3 Generator emission sites

Everything below sits behind one generator switch (`Config.dice_roller`, `fivetools_md/config.py:1170`, read in revision 2 [V]). The switch's current setting is not part of this analysis. The generator can write plain book text for the cases checked (`{@damage 2d6}` writes `2d6`, `{@hit 7}` writes `+7`, `{@recharge 5}` writes `Recharge 5-6`, `{@chance 25}` writes `25 percent`, the table header is not prefixed) [V: `tag_renderer.py:324-436`, `table_renderer.py:703`].

| Site | Source | Output | Parameters / flags |
|---|---|---|---|
| `filters/tag_renderer.py:324-327` | `{@damage}`, `{@dice}`, `{@autodice}` | `` `dice:<expr>` `` (`×` becomes `*`) | none |
| `tag_renderer.py:330-335` | `{@d20 N}` | `` `dice:1d20±N\|mod` `` | `mod` |
| `tag_renderer.py:340-348` | `{@scaledice}`, `{@scaledamage}` | `` `dice:<display>` `` only if it matches `^\d+d\d+`, else plain text | none |
| `tag_renderer.py:351-356` | `{@hit N}` | `` `dice:1d20±N\|mod` `` | `mod` |
| `tag_renderer.py:360-369` | `{@initiative N}` | `` `dice:1d20±N\|mod` `` | `mod` |
| `tag_renderer.py:374-376` | `{@dc N}` | plain `DC N`, never a marker | none |
| `tag_renderer.py:378-383` | `{@chance N}` | `` `dice:1d100\|check<=N\|noparen\|text(N%)` `` | `check<=`, `noparen`, `text()` |
| `tag_renderer.py:386-396` | `{@recharge N}` | `Recharge` + `` `dice:1d6\|check>=T\|noparen\|text(T-6)` `` (`text(6)` for 6) | `check>=`, `noparen`, `text()` |
| `tag_renderer.py:430` | `{@coinflip}` | `` `dice:1d2\|check=2\|text(<display>)` `` | `check=`, `text()` (0 vault uses) |
| `filters/__init__.py:822-824` | `dice_roll` filter | `` `dice:<expr>` `` | none |
| `filters/__init__.py:828-829` | `save_roll` filter | `\|noparens` (misspelt) | a search of `fivetools_md/**` (code and templates) finds the filter definition and no caller [V, revision 7]; the origin of the 14 baseline `\|noparens` instances in the vault is therefore not the generator templates and was not traced (hand-authored notes are the likely source [U]); the user removed the instances |
| `normalizers/creature.py:583`, `filters/formatters.py:48`, `creature.py:1446` | saves, skills, initiative | `` `dice:1d20<sign>\|noparen\|mod` `` | `noparen`, `mod` |
| `converter.py:282-351` | post-pass over text | collapses `N (` `` `dice:expr` `` `)` to `` `dice:expr\|avg` `` | `avg` |
| `filters/table_renderer.py:287-301`, `550-556` | tables whose first header is a dice formula and that have a caption | `` `dice:[[<page>#^<block-id>]]` `` above the table | none |
| `filters/table_renderer.py:703-704` | the same tables | first header cell becomes `dice: <formula>` | none |

The generator is the user's to change. With the decisions in the ledger the converter work items are: (1) write `135 (15d12 + 75)` instead of the collapsed `|avg` form. This item is not a plugin requirement, and the plain text form already shows it (the snapshot shows `> : 172 (15d12 + 75)` at `creature/Adult Brass Dragon.md:38` and `63 ((15d10 + 45) ÷ 2)` at `creature/Reduced-threat Wyvern.md:30`; the `135` in the user's wording of the example is illustrative, the note's printed average is 172); the collapsed `|avg` marker is a form of the generator's marker output only. (2) Replace `summonSpellLevel`, `PB`, `floor` and prompt placeholders with plain text (snapshot: `floor(` has 0 matches). (3) Done: a configurable thousands separator (3.2).

Docs that describe the syntax contract: `README.md:45`, `docs/reference/config.md:448`, `docs/reference/tag-rendering-modes.md:354`, `docs/explanation/how-the-conversion-works.md:425,494`, `docs/explanation/data-flow.md:235`, `docs/reference/capability-spec.md:251`, `docs/reference/glossary.md:249`, `docs/reference/normalized-structures-reference.md:109,295`, `docs/reference/filters.md:181`.

### 3.4 Auto-recognition keyword list (accepted by the user, revision 4)

The user decided that all identified patterns with the identified keywords are in scope, and accepted this list. This table lists them concretely. PE-07 applies: rows marked **[F]** lean on markup, a line prefix or a line position as written; the formatting-independent form for each is in 3.4.1 (the second table). Rows 1, 3, 8, 9, 10 are already words and number shapes only. Counts are the plain-mode equivalent [I] where marked "marker", and exact plain-text scans otherwise. Scope: `out/`, excluding `.obsidian` and `atlas/`.

| # | Pattern and keywords | Count | What a click does (user decision) | Example (path:line) |
|---|---|---|---|---|
| 1 | Dice expression `NdN`, `dN`, with `+ - * × / ÷` | 10,251 unflagged markers, 11,123 `\|avg` markers, 306 plain-text expressions in 62 notes, about 64 bare `dN` outside table headers | roll the formula | `spell/Acid Splash.md:51`: `1: 1d6, 5: 2d6` ; `table/Urban Encounters - Levels 1 - 4.md:48`: `1d3` |
| 2 | Attack cue: the word `Attack:` followed by a signed number (simplified by the user in revision 4; tested in 3.4.1). The nine labels it covers: `Melee Weapon Attack:` 1,673; `Melee Attack:` 1,192; `Ranged Attack:` 325; `Ranged Weapon Attack:` 286; `Melee or Ranged Attack:` 208; `Melee or Ranged Weapon Attack:` 172; `Ranged Spell Attack:` 113; `Melee or Ranged Spell Attack:` 64; `Melee Spell Attack:` 45 (label counts: revision 4 re-scan, a plain-mode equivalent derived from markers [I]; they sum to 4,078) | Three scopes that are not meant to agree: the nine labels sum to 4,078 and, with 14 labels split by markup, 4,092 (both revision 4 [I]); the literal `Attack:` today is 4,067 in 2,702 notes (scan 2026-12-13, case-sensitive). The 25 between 4,092 and 4,067 was not traced [U]; use the scan figure. Followed by a signed number: 4,044 in revision 4; today 4,040 with an ASCII sign and 0 with a non-ASCII sign (scan 2026-12-13, pattern `Attack` then optional `*` or `_`, `:`, optional space, sign, digit) | `1d20+N` | `creature/Alastrah.md:62` |
| 3 | `+N to hit` / `+N bonus to hit` / `+N to hit with spell attacks` | Baseline, all markers anywhere: 2,404 `+N to hit` + 226 `+N bonus to hit` + 21 `to hit with spell attacks` + others; 13 already plain. Related counts with other scopes: 2,352 = `+N to hit` directly after an `Attack:` cue (3.4.1); 4,022 = every attack line counted in 3.5 (cue `Attack:` or `to hit`, first count). The three numbers count different scopes and are not meant to agree. Scan 2026-12-13, pattern a sign, digits, an optional `bonus` and `to hit`: 2,721 matches with an ASCII sign (47 of them `+N bonus to hit`) and 0 with a non-ASCII sign. `+N bonus to hit` keeps rolling at once by this row; it is not the REC-12 partial fill | `1d20+N` | `creature/Adult Bronze Dragon.md:88`; `campaign/Essentials Kit Dragon of Icespire Peak/Mountains Toe Gold Mine.md:152` |
| 4 | **Decided (Q34, revision 10, supersedes Q27 and the shape accepted in Q2).** The shape `\d+ \([+-]\d+\)`: a number, then a signed number in parentheses; the signed number inside the parentheses is clickable, the leading number is not. The vault writes the initiative as `> : 20 (+10)` (the label `Initiative` is on the line above, a line position that PE-07 does not allow as a cue), and the ability score `15 (+2)` has the same shape, so the cue is the shape alone and it rolls in both. Consequence: besides about 2,700 initiative lines, about 80 other uses roll (about 20 table cells, about 60 in prose; 3.5). The signed number may carry any sign in the REC-08 look-alike set (revision 11), so the 9 uses written with U+2212 or U+2013 (`Str 9 (−1)`, `Intelligence of 2 (–4)`) roll too | About 2,770 matches in total (scan 2026-12-13, ASCII 2,758 plus 9 non-ASCII), about 2,700 of them lines `> Initiative` then `> : N (+N)`, about 80 other ability-score uses. The 2 `+N bonus to initiative` that this row once counted are `bonus to` phrases and are covered by the REC-12 partial fill (Q35, option C) | `1d20+N` | `creature/Adult Brass Dragon.md:41-42`: `> Initiative` then `> : 20 (+10)` |
| 5 **[F]** | As written: `Saving Throws` list `[[ability/X\|X]] +N` (depends on wikilink markup and the list label). Formatting-independent form: an ability name followed by a signed number, `Dexterity +5` (3.4.1) | 3,126 | `1d20+N` | `creature/Adult Brass Dragon.md:51` |
| 6 **[F]** | As written: `Skills` list `[[skill/X\|X]] +N`. Formatting-independent form: a skill name followed by a signed number, `Perception +11` (3.4.1) | 4,717 | `1d20+N` | `creature/Adult Brass Dragon.md:53` |
| 7 **[F]** | Stat table `Save` and `Mod` row labels (depends on table layout and the row label; no text-only form exists, 3.4.1). Decided: Option A, the row label is the cue [USER, revision 5] | `Save` 2,704 rows, 16,249 cells; `Mod` 2,704 rows, about 16,200 cells | `1d20+N` | `creature/Alseid.md:47` |
| 8 | `Recharge N-6`, `Recharge 6`; the whole `Recharge 5-6` is clickable [USER] | Baseline (markers): 697 (`5-6` 486, `6` 120, `4-6` 91); 3 plain en-dash `Recharge 5–6` in headings. Scan 2026-12-13 (plain text, `Recharge` then `4-6`, `5-6` or `6`, hyphen or en dash): 704 matches in 690 notes. The two figures cover different scopes | `1d6>=N` | `creature/Adult Brass Dragon.md:81` (variants confirmed, REC-04) |
| 9 | `DC N`; only `DC N` is clickable, in all contexts [USER] | 10,651 mentions in 2,778 notes (shape counts in 3.4.2) | `1d20>=N`, rolled at once; where `plus` or ` + ` follows, a partial formula in the tray input, a notification, and no roll (REC-09) | `creature/Adult Brass Dragon.md:81`: `Saving Throw: DC 18` |
| 10 | `N percent chance`, `N% chance` and `N percent likely` roll at once; a `cumulative` percent chance (the word directly before the number, or between `percent` and `chance`) pre-populates the tray with a partial formula and does not roll [USER, Q26]; a bare `N percent` stays plain (REC-05). Scan of `cumulative` and `likely`: REC-05 | Baseline: 142 plain `N percent chance` + 8 `N% chance` + 169 generated markers (all 169 followed directly by `chance`). Snapshot (21:01): 288 plain `N percent chance` + 8 `N% chance` + 23 markers not yet regenerated; 288 + 23 = 311 = 142 + 169, so every regenerated marker became `N percent chance`. `N percent` not followed by `chance`: 112, all source prose, of which 5 are `N percent cumulative chance` and 5 are `N percent likely` (REC-05). Of the percent-chance phrases above, 14 carry `cumulative` directly before the number (REC-05) | `1d100<=N` at once; `1d100<=N*` partial for `cumulative` (REC-05) | `creature/Dao.md:75`: `30 percent chance`; `variant-rule/Downtime Activity Work.md:32` (still a marker in the snapshot); `item/Wind Fan.md:25`: `a cumulative 20 percent chance of not working` (partial); `item/Crown of Horns.md:44`: `a 10 percent cumulative chance` (partial); `book/Waterdeep Dragon Heist/Chapter 4 - Dragon Season.md:1624`: `75 percent likely to be noticed` (rolls) |
| 11 | A dice formula in a table cell, header or body (`d6`, `d100`, `2d6`, `1d6 × 10 GP`), no marker. Table lookup is out of scope (7.4) [USER, revisions 5 and 7] | Header cells: 2,185 first-column headers in 1,608 notes (scan 2026-12-13, the one strict pattern in 6.2.1); body cells: 6.2.1 | roll the formula and show the number; no row lookup (TBL-01). A formula never spans cells; a cell may hold several formulas, each clickable on its own (Q33, REC-10 f) | `deity/Thassa.md:102`: `\| dice: d6 \| Circumstance \|` (header); `facility/Gaming Hall.md:30`: `\| 01–50 \| 1d6 × 10 GP \|` (body) |
| 12 | **Partial fill, decided in revision 11 (Q35, option C, PE-08).** Every `+N bonus` phrase: a click pre-populates the tray input with `1d20+N+` and does not roll (REC-12). The one exception is `+N bonus to hit`, which rolls at once by row 3. | Scan 2026-12-13, pattern a sign, digits, a space and `bonus`: 528 matches in 440 notes; 47 are `+N bonus to hit` (row 3); about 480 are partial fills: 447 `bonus to ...` (`to attack` 221, `to AC` 106), `for` 7, `on` 6, `per` 2, `is`, `instead` or `if` 4, 14 that end a clause (one match is `bonuses`) | `1d20+N+` in the tray input; no roll; a notification that a formula is waiting; no focus, the tray stays closed | `book/Waterdeep Dungeon of the Mad Mage/Level 2 - Arcane Chambers.md:1171`: `the sphere rolls initiative with a +8 bonus`; `item/Warriors Passkey.md:27`: `a +1 bonus to attack and damage rolls` |

Text that stays plain by decision: the rest of 3.5 and 3.6.

#### 3.4.1 Tests of the user's two simplifications (revision 4)

Method: read-only Python scan of `out/` (excluding `.obsidian`, `atlas/`, frontmatter). In the revision 4 scan the vault held markers, so the plain-mode text was reproduced by replacing `` `dice:1d20±N|...` `` with `±N` and wikilinks `[[a|b]]` with `b` [I]. Counts are exact for the stated patterns; "plain-mode equivalent" is derived.

**2a. Is `Attack:` alone enough? Verdict: it holds, with two refinements. Not an oversimplification for the vault as it stands.**

| Check | Result |
|---|---|
| `Attack:` cues in the vault (literal `Attack:`) | 4,066 in revision 4; 4,067 in 2,702 notes on the vault output (revision 9 recount; the second counts every literal occurrence, case-sensitive) |
| Cues with markup between `Attack` and `:` | 26: `Attack*:` 24, `Attack:*` 1, `Attack**:` 1 (older book text such as `book/Baldurs Gate Descent Into Avernus/Chapter 3 - Avernus - Path of Devils.md:615`: `*Melee Weapon Attack*: +9 to hit`). A literal `Attack:` misses these 26 (0.6 %) |
| (a) Does bare `Attack:` match every spelling? | Yes. All nine labels in 3.4 row 2 end in `Attack:`; 14 further matches are labels split by markup (for example `Or Ranged Weapon Attack:`). No attack-roll label found that does not contain `Attack:` (the 2024 books also use `Melee Attack:`, 1,192) |
| `Attack:` cues followed by a signed number | 4,044 of 4,092 (2,352 as `+N to hit`, 1,692 as a bare `+N, reach 5 ft.`, 2024 style) |
| (b) False positives: `Attack:` not followed by a signed number | 48. Examples: `Attack: Bonus equals your spell attack modifier` (about 34, mostly summon-spell creatures, `creature/Aberrant Spirit.md:59`), `Attack: automatic hit` (3), `Attack: PB + ...` (2), `Attack: your spell attack modifier` (5), `Attack: bonus to ...` (1), hand-authored `Attack: `` `dice:1d20+7\|text(+7)` `` to hit` (3, `character/Rurik Drunkdelver.md:76`; the user fixes these by hand) |
| `Opportunity Attack` 287, `Attack action` 4, `Attack Roll`/`Attack roll` 27, `Attack Bonus` 6 | 0 false matches: none of these is followed by a colon; these 324 headings and prose phrases do not carry `Attack:` |
| `Multiattack` (1,826 hits) | 0 false matches for `Attack:` (case-sensitive); 3 list items `- Multiattack:` would match a case-insensitive `attack:` but carry no signed number |
| Lowercase `attack:` followed by a signed number | 5, all genuine attack rolls: `item/Apparatus of Kwalish.md:42` `makes the following melee attack: +8 to hit`; `trap-hazard/Path of Blades.md:39` `targeted by an attack: +5 attack bonus`; `campaign/Essentials Kit Dragon of Icespire Peak/Gnomengarde.md:78` `- Claw attack: +2 to hit`; `book/Rise of Tiamat/Chapters 11 and 12 Death to the Wyrmspeakers.md:838` `makes an attack: +10 to hit`. A case-sensitive cue misses these 5, so cues match case-insensitively (decided, revision 5) |
| Formatting variation (PE-07) | The cue holds if emphasis characters are ignored when matching: `***Club*** Melee Weapon Attack: +4`, `*Melee Weapon Attack*: +9`, `> Melee Attack: +5` and `- **Melee Attack:** +5` all contain the word `Attack` followed by an optional `*`/`_` run and `:` |

Refinements:

1. The cue alone is not the trigger. The trigger is `Attack:` followed by a signed number. This excludes the 48 false cues above. With the number required, the vault produced 0 false positives in the checks above.
2. Matching ignores emphasis characters (`*`, `_`) between `Attack` and `:` and between `:` and the number, so the 26 split cases match.

**2b. Is `[+-][\d] \([\d]\)` enough? Verdict at revision 4 (WITHDRAWN, see the revision 9 correction below and Q34): the idea held, the pattern as written did not, and `[+-]\d+ \(\d+\)` was proposed. Do not use it.**

**Revision 9 correction: the premise of this test turned out wrong.** The test below assumed the plain-mode initiative reads `+10 (20)` (a bonus, then the passive score in parentheses), reproduced by replacing the marker with its signed number [I]. The finished vault writes it the other way round, `20 (+10)` (`creature/Adult Brass Dragon.md:42`: `> : 20 (+10)`). The results below describe the shape `+10 (20)`, which now occurs 0 times; they are kept as history. Q34 (revision 10) replaced it with the shape `\d+ \([+-]\d+\)`; the user accepted that it also rolls the ability-score `15 (+2)`.

Context (revision 4, superseded by the correction above): in plain mode the initiative value was assumed to read `+10 (20)`, a bonus and then the passive score in parentheses (the vault then held `creature/Adult Brass Dragon.md:42`: `> : `dice:1d20+10|noparen|mod` (20)`).

| Pattern | Matches in the plain-mode equivalent | Notes |
|---|---|---|
| `[+-][\d] \([\d]\)` (as written; `[\d]` is one digit) | 177 | Matches only single-digit shapes, such as `-1 (9)` (`creature/Advanced Detention Drone.md:42`) and `+0 (10)`. It misses 2,517 of 2,694 initiative values: every `+10 (20)`, `+11 (21)` and similar two-digit bonus, and passive scores of 10 or more |
| `[+-]\d+ \(\d+\)` | 2,694 | Equals the 2,694 initiative lines counted in 3.4 row 4 exactly. Covers `+10 (20)`, `+0 (10)` and negatives such as `-2 (8)` (`creature/Altisaur.md:33`) |
| the same with a guard `(?<![\w)\]])` against a preceding word character, `)` or `]` | 2,694 | Same count: 0 false positives. The guard is cheap insurance against `1d4+1 (5)`-style text; no such text exists today |
| Same shape with a negative inner number `\(-?\d+\)` | 2,694 | No negative passive score exists in the vault |

False positives: 0. Misses: 0 for the multi-digit form. The pattern needs no `Initiative` label, no `> :` prefix and no line position, so it satisfies PE-07 (3.4 row 4). The shape is distinct from `Proficiency Bonus` values (`+5`, no parenthesised number, 3.5) and it is not the shape `15 (+2)` (the sign sits inside the parentheses there; that shape is the Q34 cue, and it rolls). The parenthesised number is the passive score; only the signed number is clickable.

Withdrawn (revision 9 correction, Q34): the pattern `[+-]\d+ \(\d+\)` is not a requirement; it matches 0 lines of the vault output. The live cue is `\d+ \([+-]\d+\)` (REC-02, with the sign look-alikes of REC-08).

**Formatting-independent forms for the other [F] cues (3.4 rows 5 to 7)**

| Row | As written | Formatting-independent form | Test result |
|---|---|---|---|
| 5, 6 | `[[ability/X\|X]] +N` in a list under a `Saving Throws` or `Skills` label | The display name of one of the 6 abilities or 18 skills, a space, a signed number, with wikilinks read as their display text: `Dexterity +5`, `Perception +11` | 7,917 matches in the plain-mode equivalent, against 3,126 + 4,717 = 7,843 list entries counted in 3.4. The 74 extra are prose skill bonuses such as `Survival +4` (`book/Icewind Dale Rime of the Frostmaiden/Appendix C - Creatures.md:534`, `book/Ghosts of Saltmarsh/Chapter 3 - Danger at Dunwater.md:1159`: `Deception +7, Insight +6`), which are skill bonuses as well [I: not audited line by line] |
| 7 | Table row labelled `Save`: `\| Save \| +2 \| +0 \| ...` | No text-only form exists: the cells hold only `+N`, so the row label (`Save` versus `Mod`) and the table layout are the only cue | Flagged for the user: the recogniser must read a table row label, not only words next to the number. If that is unwanted, the Save cells would not roll: the `Saving Throws` list on the same statblock carries only the proficient saves (for example 2 of 6 in `creature/Adult Brass Dragon.md:51`), so the non-proficient saves would lose their roll. Decided: Option A, the row label is the cue (revision 5) |

#### 3.4.2 DC shapes (moved from the revision 3 question Q7)

`DC N` appears 10,651 times. The user decided only `DC N` is clickable and that every `DC N` rolls in every context (the reader may be the DM or a player). Shape counts (plain-text, baseline, for reference; the shape classes overlap and the last row is an estimate, so they sum to about 10,752, about 101 more than the 10,651 total [I]; the snapshot total is still 10,651 in 2,778 notes):

| Shape | Count | Example |
|---|---|---|
| `DC N <Ability> saving throw` | 3,125 | `creature/Adult Brass Dragon.md` and thousands more |
| `DC N <Ability> (<Skill>) check` and `DC N <Ability> check` | 4,394 | `DC 15 Wisdom (Perception) check` |
| `<Ability> Saving Throw: DC N` (2024 statblocks) | 745 | `creature/Adult Brass Dragon.md:81` |
| `spell save DC N` | 914 | `creature/Adult Bronze Dragon.md:88` |
| `escape DC N` | 331 | |
| other `save DC N` | 243 | |
| `DC N` followed by `,`, `.`, `)`, `plus` or an abbreviation | about 1,000 | |

**`DC N` add-on scan (revision 5, for the Q20 request).** Scope: `out/` markdown excluding `.obsidian` and `atlas/`; `rg` over plain text, read-only. Checked `DC N` followed by `plus`, `+`, `minus`, `-`, `or`, `equal to`, `your`, `(`.

| Shape (digits shown as N) | Count | Real examples (path:line, text) |
|---|---|---|
| `DC N plus ...` | 70 | `item/Acid.md:24`: `(DC 8 plus your Dexterity modifier and [[variant-rule/Proficiency\|Proficiency Bonus]])`; `feat/Actor.md:26`: `(DC 8 plus your Charisma modifier and ...)`; `creature/Zombie.md:71`: `(DC 5 plus the damage taken)` |
| `DC N + ...` | 7 | `variant-rule/Player Characters as Lycanthropes.md:12` (`DC 8 + the lycanthrope's proficiency bonus ...`); `feat/Dragon Fear.md:19`; `creature/Snarla.md:126` |
| Add-on wording after `plus`/`+` | 77 together | most common: `your <Ability> modifier and Proficiency Bonus` (13 Constitution, 12 Dexterity, 3 Strength, 3 Charisma and others, in the grouped sample), `the damage taken` (10), `the spell's level` (5), `the ability modifier of the spellcasting ...` (7), `the number of feet ...` (4). Grouped by the first 40 characters, top 25 groups read; not every one of the 77 was read [U]. In every group read, the amount to add is a variable, not a printed constant |
| `DC N (...)` | 18 (`(the` 12, `(a` 2, `([[skill/...` 1, `(Easy**)`, `(Hard**)`, `(Moderate**)` 1 each) | the parenthesis is an aside or a difficulty label, not checked line by line [U] |
| `DC N minus ...`, `DC N or higher/lower/more/less` | 0 | no rule is needed for these |
| `DC equals N + ...` / `DC equal to N plus ...` (the number follows `equals`, so it is not the shape `DC N`) | 53 | `class/feature/Rogue-Cunning Strike.md:16`: `the DC equals 8 plus your Dexterity modifier and [[variant-rule/Proficiency\|Proficiency Bonus]]`; `subclass/feature/Path of Wild Magic-Wild Surge.md:19`: `the DC equals 8 + your proficiency bonus + your Constitution modifier` |

Findings: the `plus` and `+` forms are the only add-on shapes that follow `DC N` directly (77 uses). The add-on is always a word phrase naming a modifier or a game quantity, so the tray cannot be filled with the whole value: the user types it. Another 53 uses put the number after `equals` or `equal to`, which is not `DC N` and does not roll under REC-09.

Decided (Q22, Q23): a plain `DC N` click fills the tray with `1d20>=N` and rolls at once. Where the word `plus` or ` + ` follows `DC N`, the click fills the tray input with the partial formula `1d20>=N+`, shows a notification that a formula is waiting, and does not roll. The partial formula text `1d20>=N+` is my reading of "pre-populate"; the user accepted the proposal as written. The user then types the missing value and rolls from the tray. The `equals 8 plus ...` shape (53 uses) is not `DC N` and does not trigger it.

Other plain-text patterns counted (not in scope unless the user adds them): `<Ability> (<Skill>) check` names with no number (232 in 26 notes); `Recharges after a Short or Long Rest` (about 100, not a roll); `Recharge X–Y` explanatory text (2 notes, letters not digits).

### 3.5 Bare signed numbers: where they sit, and where they must not roll

This is the evidence the user asked for to give direction. The user accepted the roll and no-roll grouping below (revision 4). A bare `+N` or `-N` is not recognisable alone: a loose pattern matches 126,393 times in 6,273 notes (baseline). After excluding backtick spans, the `atlas/` notes and frontmatter, 9,515 signed-number occurrences remained outside spans in the baseline vault, plus the `1d20±N` markers that become bare signed numbers in plain mode (31,329 by the 3.5 pattern; 31,251 by the `|mod` flag count, 3.1) [I]. The 9,515 cannot include the table `Mod` row cells (about 16,200), so the 3.5 scan must have counted table cells separately or excluded them; the scope was not recorded and was not recomputed [U]. The class counts below are per class, each with its own scope. `atlas/` alone holds about 36,900 negative numbers, all map coordinates (`atlas/A-Ling Shan.md:17`: `-17.316`).

Method: the sign must not be preceded by a letter, digit or backtick, and must not be followed by a letter or digit (so `5-6`, `97-00`, `1d4-1` and `2024-05` are not counted by construction). Classification used the text before and after the number. It is exact for the counts shown but the classes are heuristics.

Contexts where a bare signed number rolls d20 + N (grouping accepted by the user). **[F]** marks a context whose cue, as written here, depends on markup, a line prefix, a line position or a table layout (PE-07); the formatting-independent form, where one exists, is in 3.4.1:

| Context | Count | Real examples (path:line, surrounding text) |
|---|---|---|
| Attack line, `Attack:` cue then a signed number (4,044 in plain-mode terms, 3.4.1) | 4,022 as first counted (`+N to hit` only) | `creature/Alastrah.md:62`: `***Club*** Melee Weapon Attack: +4 to hit, reach 5 ft., one target`. `creature/Alseid.md` and `_templates/New NPC.md:90` (`+0`) |
| Spell attack inside a spellcasting line | 215 | `creature/Adult Bronze Dragon.md:88`: `(spell save DC 17, +10 to hit with spell attacks)` |
| Prose `+N to hit` or `+N bonus to hit` of a creature or trap (rolls at once) | Baseline: about 330 (295 markers + 13 plain + 21 `bonus to hit`; that baseline figure also counted bare `+N bonus` phrases, which are now the REC-12 partial fill below). Scan 2026-12-13: 47 `+N bonus to hit` (the `to hit` totals are in 3.4 row 3) | `book/Waterdeep Dungeon of the Mad Mage/Level 15 - Obstacle Course.md:968`: `Each ballista has a +6 bonus to hit`; plain: `campaign/Essentials Kit Dragon of Icespire Peak/Mountains Toe Gold Mine.md:152`: `- Tentacles: +8 to hit,` |
| Prose `+N bonus` of any kind except `to hit` (**fills the tray with `1d20+N+`, does not roll**; decided in revision 11, Q35 option C, PE-08; includes `+N bonus to attack`, `to AC`, `per`, `for`, `on`) | Scan 2026-12-13: 528 `+N bonus` matches; 47 are `to hit` (roll at once, row above); about 480 are partial fills, 447 of them `bonus to ...` | `book/Waterdeep Dungeon of the Mad Mage/Level 2 - Arcane Chambers.md:1171`: `rolls initiative with a +8 bonus`; `book/Ghosts of Saltmarsh/Appendix A - Of Ships and the Sea.md:662`: `makes an attack against the creature with a +7 bonus`; `item/Warriors Passkey.md:27`: `a +1 bonus to attack and damage rolls`; `item/1 Armor.md:23`: `a +1 bonus to AC while wearing this armor`; `variant-rule/Downtime Activity Research.md:18`: `a +1 bonus per 50 gp spent` |
| Initiative line and ability score with a parenthesised modifier, the shape `\d+ \([+-]\d+\)` (Q34, revision 10, supersedes Q27 and the Q2 shape `[+-]\d+ \(\d+\)`, which matches 0 lines). The `+N` inside the parentheses rolls wherever the shape appears; the leading number does not | About 2,700 initiative lines in the written form (scan 2026-12-13; the old assumed shape matches 0 lines), plus about 80 other uses (below) | `creature/Adult Brass Dragon.md:41-42`: `> Initiative` then `> : 20 (+10)` |
| Ability score with a parenthesised modifier, `\d+ \([+-]\d+\)` (the non-initiative uses of the Q34 shape; moved here from the no-roll table in revision 10, Q27 reversed): the `+2` in `15 (+2)` rolls `1d20+2` | About 80 outside initiative lines (scan 2026-12-13): about 20 table cells, about 60 in prose. 9 of them are written with U+2212 (6) or U+2013 (3) (`Str 9 (−1)`, `Intelligence of 2 (–4)`); under the revision 11 sign look-alike decision they roll like the ASCII forms (3.5.1) | `character/Grut Backup.md:56`: `\| 15 (+2) \| 14 (+2) \| 14 (+2) \| 8 (-1) \|`; `book/Tomb of Annihilation/Chapter 1 - Port Nyanzaru.md`: `\| ... \| 15 (+2) \|`; `creature/Deepking Horgar Steelshadow V.md:59`: `a Strength score of 19 (+4)`; `creature/Iymrith.md:122`: `Intelligence and Charisma of 1 (-5)`; `creature/Tromokratis.md:75`: `treat its ability scores as 10 (+0)` |
| **[F]** Saving Throws list (as written: link then bonus under a label). Formatting-independent: `Dexterity +5` | 3,126 | `creature/Adult Brass Dragon.md:51`: `Saving Throws: Dexterity +5, Wisdom +6` |
| **[F]** Skills list (as written: link then bonus under a label). Formatting-independent: `Perception +11` | 4,717 | `creature/Adult Brass Dragon.md:53`: `Skills: History +7, Perception +11, Persuasion +8, Stealth +5` |
| **[F]** Stat table `Save` row (table layout and row label; no text-only form) | 16,249 cells in 2,704 rows | `creature/Alseid.md:47`: `> \| Save \| +2 \| +0 \| +1 \| ...` |
| **[F]** Stat table `Mod` row (ability modifier; unmarked today, so a new capability; table layout and row label; no text-only form) | 2,704 rows, about 16,200 cells | `creature/Young Spirit Dragon.md:43`: `> \| Mod \| +4 \| +1 \| +4 \| +3 \| +2 \| +3 \|`; `creature/Young Purple Worm.md:39`: `> \| Mod \| +9 \| -2 \| +6 \| -5 \| -1 \| -3 \|` (an ability check bonus, not a skill) |

Hand-authored character sheet tables (`character/Grut Backup.md`: initiative `+2` at `:50`, a Saving Throws row `**+5** ✓ \| +2 \| ...` at `:62`, a Skills table `\| Acrobatics \| DEX \| +2 \|` starting at `:68`; line numbers re-checked in revision 8, the earlier `:56` and `:61-77` were stale) are not a recognition context. The user rewrites them to the expected format (ledger, Q24), so no rule exists for these layouts.

Contexts where a bare `+N` or `-N` must NOT be rollable (these are real in the vault):

| Context | Count | Real examples |
|---|---|---|
| Proficiency Bonus value (a bonus, not a roll) | 2,663 `> : +N` lines; 273 `**Proficiency Bonus** +N` in class lists | `creature/Adult Brass Dragon.md:62-63`: `> Proficiency Bonus` then `> : +5`; `class/Wizard.md:82`: `- **Proficiency Bonus** +2` |
| Magic item names and enchantments: `+1 Longsword`, `[+1] Weapon` | 540 in wikilink text; 10 `+N weapon/armor/shield/ammunition` | `reward/Blessing of Weapon Enhancement.md:16`: `becomes a [[item/1 Weapon\|+1 Weapon]] while you wield it`; `table/Magical Miscellany - Magic Items.md:25` |
| Frontmatter values | 1,570 lines | `item/Warhammer of Thrones Command.md:16`: `bonus_weapon: "+1"`; `item/1 Firearm Bullet.md:2`: `title: "+1 Firearm Bullet"` (excluded by PE-05) |
| Negative penalties and quantities in prose | about 100 | `book/Xanathars Guide to Everything/Chapter 2 - Dungeon Masters Tools.md:911`: `apply a -10 penalty for low magic campaigns`; `vehicle/Warship.md:78`: `(-5 ft. speed per 25 damage taken)`; `creature/Reduced-threat Peryton.md:60`: `takes a -2 penalty on attack rolls` |
| Negative and positive table cells that are not d20 modifiers | about 100 | `spell/Scrying.md:56`: `\| Picture or other likeness \| -2 \|`; `_notes/Monster Manual on a Business Card.md:33` (a CR table) |
| Other signed numbers | about 650 | level-table and feature text; `character/Rurik Drunkdelver.md:49`: `**ASI (Level 4)** +2 Wisdom (16 -> 18)` (ability score increase) |
| Map coordinates | about 36,900 | `atlas/A-Ling Shan.md:17`: `-17.316` |
| Ranges, list bullets, years, versions | 0 counted by the pattern | `5-6`, `97-00`, `1-4` fail the "not preceded by a digit" test. A list bullet is `- ` (space), not `-5`. Years and version numbers were not scanned for separately [U] |

What the examples show: the same text shape (`+5`) means a roll in a statblock row and a plain bonus in a `Proficiency Bonus` line, a magic item name or an XP table. Only the preceding words (or, in tables, the row label) say which.

Rule implied by PE-07 and the accepted grouping: a signed number rolls only when it carries its own cue in the same text run: a cue word before it (`Attack:`, an ability or skill name), a cue phrase after it (`to hit`, `bonus to hit`), or a cue shape (`\d+ \([+-]\d+\)`, Q34). A bare `+5` alone, including `> : +5` under a `Proficiency Bonus` label, has no cue, so it does not roll. This keeps the 2,936 `Proficiency Bonus` values plain without reading the label line.

Decided exception (Q21, option A): in a table row whose first cell is the label `Save` or `Mod`, every cell holding a bare signed number rolls `1d20+N`. The row label is the cue, although it is not in the same text run as the number. This is the only cue that reads table layout (PE-07); the cell edge that stops a formula (Q30, Q33) is a boundary, not a cue. The shape `15 (+2)` is a cue of its own (decided, Q34, which supersedes Q27): the `+2` rolls `1d20+2` wherever the shape appears, because the initiative `20 (+10)` has the same shape and only a line position separates them (PE-07). In the vault today that makes about 2,700 initiative bonuses and about 80 other ability-score modifiers roll (scan 2026-12-13; the shape is a cue, so no other rule has to claim them).

Report on 3.5 for the user (revision 4, updated in revisions 6, 7, 8 and 10): the `15 (+2)` ability-score shape was decided in revision 8 (it does not roll, Q27) and reversed in revision 10 (it rolls, Q34). Three places remain flagged rather than asked:

1. Table-only contexts (Save row 16,249 cells, Mod row about 16,200): no text-only cue exists. Decided in revision 5 (Q21, Option A): the row label `Save` or `Mod` is the cue for the Save and Mod rows, a knowing exception to PE-07. Hand-authored sheet tables are not supported; the user rewrites them (ledger, Q24).
2. Years and version numbers were not scanned for separately [U] (last row above).
3. "Other signed numbers" (about 650) are heuristic and not audited line by line.

### 3.5.1 Sign look-alikes (revision 11)

Decision [USER, revision 11]: every cue in this document that accepts `+` or `-` also accepts U+2212 (minus sign), U+2013 (en dash) and the other common sign look-alikes. They are normalised to ASCII `+` and `-` at interpretation and the note text is unchanged. The candidate set is [I] (my list, REC-08). A bare signed number still has no cue of its own, so a look-alike sign never makes a range, a year or a penalty roll; only the cues listed below do.

Scan 2026-12-13, read-only `rg`, `*.md`, `.obsidian` and `atlas/` excluded, 13,350 notes. A sign look-alike directly before a digit and not preceded by a letter or digit: U+2212 102, U+2013 17, U+2012 1; U+2010, U+2011, U+2014, U+2015, U+FE63, U+FF0D, U+FF0B and U+FE62 0 each. Most of them are not cues: years (`book/Forgotten Realms Heroes of Faerun/Chapter 2 - A Guide to the Realms.md:83`: `(–35000 DR to–30000 DR)`) and penalties (`book/Out of the Abyss/Chapter 2 - Into Darkness.md:55`: `−5 penalty to passive Wisdom`). Counts per cue:

| Cue | ASCII sign | Non-ASCII sign | Pattern and examples |
|---|---|---|---|
| `Attack:` then a signed number (REC-02) | 4,040 | 0 | `Attack`, optional `*` or `_`, `:`, optional space, sign, digit |
| Ability or skill name then a signed number (REC-02) | 7,901 | 0 | one of the 6 abilities or 18 skills, as plain text or as a wikilink display name, a space, a sign, a digit |
| `+N to hit`, `+N bonus to hit` (REC-02) | 2,721 | 0 | sign, digits, optional `bonus`, `to hit` |
| The shape `\d+ \([+-]\d+\)` (Q34, REC-02) | 2,758 | 9 (6 U+2212, 3 U+2013) | `book/Out of the Abyss/Chapter 2 - Into Darkness.md:987`: `Str 9 (−1)`; `book/Icewind Dale Rime of the Frostmaiden/Caer-Konig.md:380`: `an Intelligence of 2 (–4)` (3 in that line); `item/Paper Bird.md:19`: `a score of 1 (−5)` |
| `Save` and `Mod` row cells (Q21) | 5,408 labelled rows (2,704 each); 2,628 of them hold a negative cell | 0 | the row label then any cell with a sign |
| `+N bonus` (REC-12) | 528 | 0 | sign, digits, space, `bonus` |
| Minus operator inside a formula, right after a dice term (REC-08) | 76 (`-`) | 24 (19 U+2212, 5 U+2013) | `book/Out of the Abyss/Chapter 15 - The City of Spiders.md:103`: `1d4−1 drow`; `book/Hoard of the Dragon Queen/Chapter 6 - Castle Naerytar.md:340`: `1d6–1`; `book/Tales From the Yawning Portal/Tales From the Yawning Portal the Hidden Shrine of Tamoachan/The Hidden Shrine of Tamoachan.md:1003`: `1 (1d4−1)` |

A look-alike between two dice terms (`1d4–1d6`, a range written with a dash): 0 uses of U+2212, U+2012, U+2013 or U+2014 in the vault (scan 2026-12-13; the earlier REC-10 scan found 0 hyphen uses too), so the en dash as minus does not collide with a dice range there. A range such as `1–2` or `01–50` has no dice term and does not form a formula (REC-10), and a digit in front of the dash keeps it from being a sign.

### 3.6 Plugin data in the vault

`out/.obsidian/plugins/dice-roller-lite/data.json` (inside the workspace) [V, revision 2]:

- Settings differing from defaults: `defaultFace` 6 (default 100), `round` `Normal` (default `None`), `displayFormulaAfter` true (default false), `displayLookupRoll` false (default true; the setting is dead). All others are at default, including `initialDisplay` `Roll`. These are no longer carry-over requirements [USER, ledger].
- The roll log holds 50 entries (the cap), from 2026-12-10 to 2026-12-11. They look like testing, not play. [I]

Layout: the Dice Tray leaf is placed in the right sidebar in `workspace.json` and in `workspace-mobile.json`. All left-ribbon items are hidden. No dice hotkeys are bound.
`out/.obsidian/snippets/Dice Roller.css` (enabled) sets result spans inside `.dice-roller` to normal weight: the user restyles the result [V].

Other vault consumers: no note contains `DiceRoller` or `getRoller`. No enabled vault plugin references the roller API. Atlas VTT is an external reference only (spike S9, section 10); this document says nothing about whether it is installed or enabled, because the user enables and disables it during testing.

---

## 4. Evidence for the four observations (code paths)

These are verified code paths from the first revision. They are kept because the redesign requirements in section 6 cite them. Under the user's decisions (results go to the tray and a notification; the text never changes) M1, M3 and M4 below disappear by design.

### 4.1 `check` never shows the target

Syntax today: `` `dice:1d20+5|check>=15` ``.

- Parse: `src/api/api.ts` `getParametersForRoller` matches `|check(op)(digits)` and strips it from the formula [V].
- Render: `src/rollers/dice/stack.ts` `StackRoller.build()` writes only the result text (plus stunt text) and then sets the icon. The threshold is written only by `getTooltip()` (`Check >=15: Pass`) and by the verbose prefix [V].
- Default settings: the target is visible only on hover, only after a roll, desktop only.
- In the vault the generator's target is already printed in the label (`text(5-6)`, `text(10%)`); the plugin shows the label, not the rolled result.

### 4.2 `mod` never shows the rolled result

- First render: `build()` in the Modifier branch writes the signed static modifier (`+5`), sets `expectedValue = Roll` and returns. A click rolls and writes the total [V].
- M1 [V] The hidden roll leaks through the tooltip (`1d20+5` and `[14]+5`) while the text shows `+5`.
- M2 [V] The pass/fail icon appears on `|none` and `|text()` displays even though the result is hidden.
- M3 [V] Alt-click resets the display to the modifier, but the roll log records the new total.
- M4 [I, U] The result is lost whenever Obsidian re-creates the element. Not confirmed at runtime.
- M5 [V] `|mod|text(x)` shows the modifier, not the text.
- M6 [V] The modifier is the expression with all non-static dice set to 0: `1d20|mod` gives `+0`; `2d6*2+3|mod` gives `+3`.

### 4.3 `check` icon

`src/utils/icons.ts` maps pass to Lucide `circle-chevron-up` and fail to `circle-chevron-down`. `build()` appends one `span.dice-roller-button` after the result and swaps the icon on re-roll. The icon has no `aria-label` and no text [V]. The README says the styling is deliberately reader-neutral (no red or green).

### 4.4 Scope creep

- Dead or no-op remnants [V]: `ButtonPosition`/`position`, `|nodice`, `defaultRoll`, the `displayLookupRoll` toggle (never read), the `dice-roller:settings-change` event (never fired), `Lexer.setInlineFields`, lexer `tag` and `dataview` tokens, `is-max`/`is-min` classes (no CSS), the `dice+:` and `dice-:` prefixes (accepted, meaningless).
- Seven overlapping display flags (`form`, `paren`, `text()`, `none`, `avg`, `mod`, `check`) plus global settings interact in undocumented ways (M5).
- Parallel sync and async roll paths (`roll()` vs `rollSync()`) [V].
- Scan result: of that surface, the vault uses `mod`, `avg`, `noparen`, `text()`, `check` and table rolls. Everything else in section 7 has 0 uses.

---

## 5. Actors

| ID | Actor | Description |
|---|---|---|
| A1 | Player | Reads a note (character sheet, handout) and clicks formulas. Uses a tablet; may use a phone. |
| A2 | DM | As A1, plus rolls tables and uses the tray during play. |
| A3 | Note author | Writes notes by hand (`_templates`, `character/`, `Test.md`). |
| A4 | Vault generator | `fivetools-md` writes the text. `ttrpg-convert-cli` is out of scope. |
| A6 | Reader without the plugin | Opens the note with the plugin off, in Source mode, or in another viewer. |

Retired: A5 and A7. The "other plugin or script author" and "assistive-technology user" actors have no usage evidence (section 7); keyboard access is covered by INT-03.

---

## 6. Requirements

Format: ID, story, acceptance, provenance, disposition, evidence. All requirements are subject to PE-01 to PE-08 in section 2 (PE-07: recognition keys on words and number shapes, not formatting, with the one decided `Save`/`Mod` row exception). Counts refer to section 3. An Evidence label at the end of a requirement covers its counts and examples; a core claim that is inferred or unverified carries its own [I] or [U] label in place, and the end label then says so.

### 6.1 Recognising formulas (REC)

**REC-01 Dice expressions in prose**
As a player, I want a dice expression in text (for example `2d6 + 3`, `1d12`, `4d6 × 1 000`) to be rollable, so that damage, healing and costs are one click.
- `NdN`, `dN`, `+ - * /`, parentheses and spaces around operators are understood. `×` and `÷` are translated to `*` and `/` at roll time (REC-08).
- A click populates the tray with the formula and shows the step-by-step result (RES-01, RES-04).
- Today 10,251 unflagged markers and 11,123 `|avg` markers are dice expressions (the body-shape counts in 3.2 also include d20 bonus markers, so do not add them up).
- Provenance: GEN. Disposition: Keep. Evidence [V].

**REC-02 Attack, save, skill and initiative bonuses**
As a player, I want a printed bonus such as `+7` in an attack line, a Save or Skill row, or the Initiative line to roll a d20 plus that bonus, so that I do not retype it.
- Click populates the tray with `1d20+7`, then shows `14+7`, then `21` (RES-04).
- The printed text stays `+7` before and after (RES-02).
- Cue words and contexts are in 3.4 and 3.5 (accepted by the user). The cue is the word `Attack:` followed by a signed number, an ability or skill name followed by a signed number, `+N to hit`, or the shape `\d+ \([+-]\d+\)` (Q34, revision 10), which covers the initiative and the ability-score modifier alike. **The initiative shape accepted in Q2 (`[+-]\d+ \(\d+\)`) matches 0 lines in the vault output (scan 2026-12-13): the initiative is written `20 (+10)` (`> : 20 (+10)`, about 2,700 lines), the same shape as the ability score `15 (+2)`. Q34 decided that the `+N` inside the parentheses rolls `1d20+N` wherever this shape appears. This reverses Q27 (which had decided `15 (+2)` does not roll): the two cannot be told apart without a line position (the `Initiative` label is on the line above), which PE-07 does not allow. Consequence in the vault (approximate, scan 2026-12-13): about 2,700 initiative bonuses and about 80 other ability-score modifiers (about 20 table cells, about 60 in prose) roll.** Only the signed number inside the parentheses is clickable; the leading number (the passive score or ability score) is not.
- Sign look-alikes [USER, revision 11]: every cue above that accepts `+` or `-` also accepts U+2212, U+2013 and the other look-alikes of the REC-08 candidate set [I]. The sign is normalised to ASCII `+` or `-` at interpretation; the note text is unchanged. Acceptance: `Str 9 (−1)` (U+2212) and `an Intelligence of 2 (–4)` (U+2013) roll `1d20-1` and `1d20-4`; `Attack: −2 to hit` rolls `1d20-2` (a constructed example, 0 vault uses [I]). A look-alike sign alone never rolls: `(–35000 DR to–30000 DR)` and `−5 penalty to passive Wisdom` have no cue and stay plain. Counts per cue: 3.5.1.
- A `+N bonus` phrase is not a roll-at-once cue of this requirement. It is the partial fill of REC-12; `+N bonus to hit` keeps rolling at once as `+N to hit`.
- Acceptance (PE-07): the same bonus is recognised with or without a blockquote, bold, italic or list prefix: `> Melee Attack: +5`, `- **Melee Attack:** +5`, `*Melee Weapon Attack*: +9 to hit`, `> : 20 (+10)` and `20 (+10)` all roll (the `+10`). A bare `+5` alone, as in `> : +5` under `Proficiency Bonus`, does not roll. `He has a Wisdom score of 18 (+4).` and `15 (+2)` in a table cell roll `1d20+4` and `1d20+2` (Q34, which reverses Q27); the leading `18` and `15` do not roll.
- Acceptance: `Attack:` without a following signed number (`Attack: Bonus equals your spell attack modifier`, 48 in the vault) does not roll.
- Table rows (Q21, Option A, decided): in a stat table, the cells of a row whose label is `Save` or `Mod` each roll `1d20+N` (`creature/Alseid.md:47`: `| Save | +2 | +0 | +1 | ...`; `creature/Young Spirit Dragon.md:43`: `| Mod | +4 | +1 | ...`). The `Mod` row is a new capability (ability check) [USER]. Acceptance: the row rolls with or without a blockquote prefix; a `+N` cell in a row with any other label does not roll on this rule. Hand-authored sheet tables have no rule: the user rewrites them to the expected format (ledger, Q24).
- Case (Q17, decided): cue words match case-insensitively as whole words and always need the signed number. English only; no locale setting.
- Today: `1d20+N|noparen|mod` 26,756 (saves, skills, initiative), `1d20+N|mod` 4,468 (attacks).
- Provenance: GEN, FA, USR. Disposition: Redesign. Evidence [V].

**REC-03 Average with formula**
As a reader, I want the printed `135 (15d12 + 75)` form kept, and the formula part rollable, so that the page reads like the book and I can roll when I want. [USER]
- With dice roller output enabled the generator collapses `N (formula)` to a marker showing only the average (11,123 baseline markers in 3,018 notes), which drops the formula from the visible text. In plain mode the full text is kept [V, snapshot: `creature/Adult Brass Dragon.md:38` reads `> : 172 (15d12 + 75)`; the user's example number `135` is illustrative].
- Only the formula `15d12 + 75` is clickable; the printed average `135` and the parentheses are not (REC-10 d) [USER].
- Provenance: GEN, USR. Disposition: Redesign. Evidence [V].

**REC-04 Recharge**
As a DM, I want clicking `Recharge 5-6` to put `1d6>=5` in the tray and show the d6 result, so that I do not roll by hand. [USER]
- The whole `Recharge 5-6` text is clickable, not only the numbers [USER]. Acceptance: with or without a heading, list or blockquote prefix (`Mind Blast (Recharge 5–6)`).
- The tray shows `1d6>=5`, then on the next line the rolled comparison `4>=5`; the notification shows `4 - failed`, or `5 - succeeded` when the roll is 5 or higher (RES-03).
- Baseline (markers, not re-runnable): 697 markers in 685 notes (`>=5` 486, `>=6` 120, `>=4` 91). Scan 2026-12-13, plain text, pattern `Recharge` then `4-6`, `5-6` or `6` (hyphen or en dash): 704 matches in 690 notes. The two figures cover different scopes (markers versus book text, plus 3 en-dash headings), so they are not meant to agree.
- Variants, confirmed by the user: `Recharge 5-6` and `Recharge 5–6` (en dash) give `1d6>=5`; `Recharge 4-6` gives `1d6>=4`; `Recharge 6` gives `1d6>=6`. Explanatory `Recharge X–Y` (`book/Monster Manual - 2025/Introduction.md:354`) and `Recharges after a Short or Long Rest` (about 100) do not roll. Example of the en dash: `book/Phandelver and Below The Shattered Obelisk/Chapter 7 - Rifts in Reality.md:702`.
- Provenance: GEN, FA, USR. Disposition: Redesign. Evidence [V].

**REC-05 Percent chance**
As a DM, I want a stated percent chance (`30 percent chance`, `10% chance`, `75 percent likely`) to roll d100 against that percentage, and a cumulative percent chance to fill the tray so that I can add the occurrence number, so that I do not roll by hand. [USER]
- Trigger, roll at once [USER, Q9 confirmed in revision 7, Q26 in revision 8]: a number followed by `percent` and then directly by the word `chance` (`30 percent chance`), or a number followed by `%` and then `chance` (`10% chance`), or a number followed by `percent` and then directly by the word `likely` (`75 percent likely`). `N% likely` is covered by the same symmetry as `N% chance` [I: the user named only `N percent likely`; the vault has 0 uses of `N% likely`]. A bare `N percent` with none of those words after it stays plain (`20 percent discount`, `10 percent of the crew`). Only the words `N percent chance` (or `N% chance`, or `N percent likely`) are clickable; what follows (`of`, `that`, `to`) stays outside. A bare `N percent chance` or `N% chance` with no `cumulative` rolls at once as `1d100<=N`, as before.
- Trigger, cumulative partial fill [USER, Q26, revision 8]: when the whole word `cumulative` (case-insensitive, a whole word, so `noncumulative` does not count) appears with a percent chance, the click is treated like the `DC N plus` case (REC-09): it pre-populates the tray input and does not roll. The wording that triggers it is exactly these two placements of `cumulative`, which are the two that occur in the vault:
  - directly before the number: `a cumulative 20 percent chance`, `a cumulative 10 percent chance each night`, `cumulative 25% chance`; the clickable text is `20 percent chance` and `cumulative` stays outside it [I];
  - directly between `percent` (or `%`) and `chance`: `a 10 percent cumulative chance`, `there is 10 percent cumulative chance`; the clickable text is `10 percent cumulative chance` (the word is inside it because it sits between the two words of the phrase) [I].
  No other word is needed and none is a trigger: `each time`, `per day`, `per round`, `for every 10 minutes` and similar wording around it is not read. `cumulative` with no percent chance (`a cumulative -1 penalty to the AC`) does nothing.
- What is pre-populated, cumulative case: the formula `1d100<=N*`, prefixed with the multiplier operator so the user can fill in the occurrence number. For `a cumulative 10 percent chance` the tray input holds the text `1d100<=10*`. The user then types the occurrence number (`2` for the second occurrence) to complete `1d100<=10*2`, which is a 20 percent chance. The `|` in the user's example (`1d100<=10*|`) is a description of where the user types, the caret position at the end of the text; it is not a character in the tray. The partial formula ends with `*`, so typing a number completes it. Decided (Q32, option A, revision 9): Q23 applies unchanged. The plugin does not place a caret and does not focus the input; the user opens the tray if it is closed, selects the input and types the occurrence number after the `*`. The same applies to the `DC N plus` partial fill (REC-09). Whether the tray's evaluator reads `1d100<=10*2` as `1d100 <= 20` is not verified [U]; it is the named spike SPIKE-EVAL (section 10), shared with the `DC N plus` and `+N bonus` partial formulas (REC-09, REC-12).
- Behaviour, cumulative case: the click fills the tray input, does not roll, adds no roll to the history, and shows one short notification that a formula is waiting in the tray (Q23, option b). The tray does not open by default and its input is not focused on click (Q23). The notification wording is a design detail [I].
- Scan of `cumulative` and `likely` (revision 8 snapshot, `fivetools-md\out`, `.obsidian` and `atlas/` excluded; **re-run in revision 9 on the vault output: every figure below is unchanged**: whole-word `cumulative` 54 in 44 notes, `N percent chance` 311, `N% chance` 8, `N percent likely` 5, and 19 cumulative percent chances in 14 notes; the 4 `spell/` uses that carried a marker in the snapshot are plain text now, `spell/Augury.md:56`: `there is a cumulative 25 percent chance for each ca...`):
  - Whole-word `cumulative`: 54 uses. 19 sit with a percent chance and trigger the partial fill: 14 with the word directly before the number (10 in plain text, 4 still carrying the generator marker, for example `spell/Augury.md:56`: ``a cumulative `dice:1d100|check<=25|noparen|text(25%)` chance`` , which reads `a cumulative 25 percent chance` in plain mode; also `spell/Commune.md:43`, `spell/Divination.md:47`, `spell/Leomunds Secret Chest.md:47`) and 5 with the word between `percent` and `chance`. The other 35 are not percent chances (`a cumulative -1 penalty to attack rolls`, `creature/Black Pudding.md:71`; `This condition is cumulative`, `condition/Exhaustion.md:17`) and do nothing. 1 further use is `noncumulative` (`book/Waterdeep Dragon Heist/Chapter 5 - Spring Madness.md:895`: `there's a noncumulative 20 percent chance that another ...`), which is not the whole word, so it rolls at once as `1d100<=20`.
  - Three real examples, each with the exact wording: `item/Wind Fan.md:25`: `...it has a cumulative 20 percent chance of not working` (`cumulative` before the number; the sentence is about repeated use, `...sequent time the fan is used before the next dawn`, the start of the clause was cut by the scan window); `book/Waterdeep Dragon Heist/Chapter 2 - Trollskull Alley.md:237`: `The characters have a cumulative 10 percent chance each night of encountering six skeletons` (before the number, `each night` after); `item/Crown of Horns.md:44`: `there is a 10 percent cumulative chance that you instantly complete this transformation` (between `percent` and `chance`). Others: `book/Icewind Dale Rime of the Frostmaiden/Chapter 1 - Ten-Towns.md:377`: `each time they visit another town in Icewind Dale, there's a cumulative 25 percent chance of chwingas being present` (the user's `each time` wording; before the number); `item/Potion of Longevity.md:25`: `there is 10 percent cumulative chance that you instead age by 1d6 + 6 years` (between; no article); `book/Tomb of Annihilation/Chapter 3 - Dwellers of the Forbidden City.md:169`: `there's a cumulative 20 percent chance per day`.
  - Wording seen after the chance: `per day`, `per hour`, `each night`, `per round`, `for every 10 minutes`, `for each minute`, `of not working`, `that ...`. Wording seen before: `there is a`, `there's a`, `has a`, `The characters have a`. Shapes checked and not found: `cumulative chance` or `cumulative probability` with no percent (0 uses), and `cumulative` next to `N%` other than the 4 spell markers above (0 uses).
  - `N percent likely`: 5 uses, 0 as `N% likely`: `book/Waterdeep Dragon Heist/Chapter 4 - Dragon Season.md:1624`: `an attempt to break into it is 75 percent likely to be noticed`; `book/Tales From the Yawning Portal/Tales From the Yawning Portal the Sunless Citadel/The Sunless Citadel.md:303`: `the noise is 10 percent likely to draw 1d4 giant rats`; `book/Icewind Dale Rime of the Frostmaiden/Chapter 3 - Sunblight.md:548`: `are 50 percent likely to know Xardorok's current whereabouts`. Each rolls at once as `1d100<=N`; none sits near the word `cumulative`.
- Formula: the tray gets `1d100<=N`. Reasoning (the user asked whether it should be `1d100>=N`): a stated N percent chance succeeds on a d100 roll of N or lower. `1d100<=10` succeeds on 1 to 10, which is 10 of the 100 faces, so 10 percent. `1d100>=10` would succeed on 10 to 100, which is 91 faces, a 91 percent chance; in general `>=N` gives a (101-N) percent chance, so `>=` is wrong here. Recharge (`1d6>=5`) and DC (`1d20>=15`) use `>=` because there a higher roll is better. The generator agrees: it writes `check<=N` for `{@chance N}` in roller mode (`tag_renderer.py:394`) [V].
- Tray and notification (rolls at once): the tray shows `1d100<=10`, then `4<=10`; the notification shows `4 - succeeded` (`<=` succeeds when the roll is at or below the target, and 4 is 10 or lower). A roll of 14 shows `14<=10` and `14 - failed`. The meaning of the two words for each comparison direction is defined in RES-03 (Q31).
- Evidence (baseline): 169 generated markers `1d100|check<=N`. The generator writes `N percent` for `{@chance N}` in plain mode (`tag_renderer.py:394`: `f"{first} percent"`), and the word `chance` comes from the book text after the tag. All 169 markers are followed directly by `chance` (counted by `rg`: 169 of 169), so all 169 match the percent-chance trigger. Revision 8 (Q26): at least 4 of the 169 sit after the word `cumulative` (the 4 `spell/` markers above; 10 more `cumulative N percent chance` phrases are plain text and were not traced to `{@chance}` [U]), and those fill the tray instead of rolling; the other 165 or more roll at once. The word after `chance`: `of` 67, `that` 64, `to` 12, `he` 7, `for` 5, `per` 4, `each` 2, a closing parenthesis 3, other single words 5. Examples: `variant-rule/Downtime Activity Work.md:32`: `10% chance that a character encounters a complication` (shown as `10 percent chance ...` in plain mode); `spell/Sending.md:46`: `5% chance that the message doesn't arrive`; `book/Waterdeep Dungeon of the Mad Mage/Level 9 - Dweomercore.md:783`: `30% chance) or the southwest (... 70% chance)`. Snapshot check: in the regenerated notes every former marker reads `N percent chance` (288 + 23 not yet regenerated = 311 = 142 + 169).
- What stays plain under this rule, all of it book prose and not generated from `{@chance}` (snapshot, 112 `N percent` not followed by `chance`): `discount` 13, `of` 22 (`10 percent of the crew`), `share` 4, `higher` 4, no following word 35, others. Ten of the 112 state a chance in other words; Q26 decided what they do: `N percent cumulative chance` 5 fill the tray (partial formula, above), and `N percent likely` 5 roll at once. The remaining 102 stay plain. A non-chance example that correctly stays plain: `feat/Crafter.md:24`: `you receive a 20 percent discount on it`.
- Provenance: GEN, FA, USR. Disposition: Redesign. Evidence [V] for the counts and the formula reasoning.

**REC-06 (retired)**
Advantage on a d20 roll. Retired by decision: the tray input box handles `kh`, `kl`, `dh`, `dl` (TRY-01). The plugin does not scan note text for advantage or disadvantage.

**REC-07 Formulas never break other formulas**
As a reader, I want one bad formula to leave the rest of the page clickable, so that an odd formula costs me only itself.
- See PE-04. Provenance: NEW, defect in the current plugin (`processor.ts` `return` instead of `continue`). Disposition: Redesign. Evidence [V].

**REC-08 Operator and number normalisation**
As a reader, I want all four arithmetic operators `+ - * /` to evaluate correctly, `×` treated as multiplication, `÷` as `/`, and thousands separators understood, so that printed-book formulas roll as written. [USER]
- `/` must evaluate as division, with the same precedence as `*`.
- `/` scan (details in 3.2): in the baseline 1 marker used `/` (`creature/Reduced-threat Aboleth.md:32`: `floor((20d10 + 40) / 2)`) and 25 used `÷`, all inside `floor(...)`. In the snapshot all 26 read `N ((NdN + N) ÷ 2)` in plain text with no `floor` (for example `creature/Reduced-threat Basilisk.md:29`: `26 ((8d8 + 16) ÷ 2)`). In plain text, 0 dice expressions use `/` (baseline) and 5 uses of `÷` are not dice formulas (`Wager ÷ 7`, `Speed ÷ 10`). The fractions and ranges (`1/2`, `120/480`) are not formulas and must not roll.
- Current plugin [V by code read, not run]: `/` is already a `math` token with precedence 2 and is evaluated as `a / b` (`src/lexer/lexer.ts:19, 128-131`; `src/rollers/dice/stack.ts:25, 515`). The user's report that `/` is mishandled is not supported by the baseline scan: all 26 vault formulas that divided were wrapped in `floor(...)`, which the lexer cannot evaluate, so the failure was `floor` and not `/`. `÷` and `×` are not recognised by the lexer at all, so they need the translation below. Acceptance: `(1d8 + 3) / 2` and `(1d8 + 3) ÷ 2` both roll; `(8d8 + 16) ÷ 2` in `26 ((8d8 + 16) ÷ 2)` rolls, and the printed `26` stays outside (REC-10 d).
- `×` and `÷` are parsed and translated at dice-roll time: `×` becomes `*` and `÷` becomes `/` when the formula is interpreted. The note text is not changed. This applies to every roll, including a formula typed into the tray input (TRY-01) [USER, A2-04, revision 11]: typing `2d6 × 10` or `(8d8 + 16) ÷ 2` in the tray rolls like `2d6 * 10` and `(8d8 + 16) / 2`.
- **Sign look-alikes [USER, revision 11].** Wherever `+` or `-` is a sign or an operator in a cue or a formula, the look-alikes are accepted too and are normalised to ASCII `+` and `-` at interpretation; the note text is not changed. Candidate set [I, my list, the user named only U+2212 and U+2013]: U+2212 minus sign, U+2013 en dash, U+2012 figure dash, U+2010 hyphen, U+2011 non-breaking hyphen, U+FE63 small hyphen-minus, U+FF0D fullwidth hyphen-minus, U+FF0B fullwidth plus sign and U+FE62 small plus sign. Left out on purpose [I]: the em dash U+2014 and the horizontal bar U+2015, which read as punctuation and have 0 uses before a digit in the vault. In the vault only U+2212 (102 in sign position, 19 as a minus after a dice term), U+2013 (17, and 5) and U+2012 (1, and 0) occur (3.5.1). Acceptance: `1d4−1`, `1d6–1` and `1d4-1` all roll `1d4-1` (`book/Out of the Abyss/Chapter 15 - The City of Spiders.md:103`: `1d4−1 drow`; `book/Hoard of the Dragon Queen/Chapter 6 - Castle Naerytar.md:340`: `1d6–1`). The en dash does not make a range into a formula: a formula still needs a dice term (REC-10), so `5–6`, `01–50` and `1–2` stay plain, and a sign directly after a letter or digit that is not an operator between two operands is not read as a sign. This replaces the REC-10 sentence of revisions 9 and 10 that said the en dash and the em dash are not operators.
- Division rounding follows normal arithmetic (the user dropped the rounding preferences; rounding is out of scope, ledger).
- **Thousands separators [USER, revision 7].** The vault generator writes a configurable separator. Prose uses one consistent separator. In the plain text form this plugin targets, formulas keep the separator, for example `4d6 × 1 000 gp` (the user's description of the generator; the generator's settings are not part of this analysis). The separator can be a comma, a space, a thin space or any other common thousands separator character.
  - Outcome: the plugin reads a formula's numbers correctly whichever common separator the vault was generated with. `4d6 × 1 000` (thin space), `4d6 × 1,000` (comma), `4d6 × 1 000` (plain space, under the Q28 rule below) and `4d6 × 1000` (none) all roll as 4d6 times one thousand.
  - Plain space as a separator [USER, Q28, the document's proposal accepted in revision 8]: a plain space is read as a thousands separator only inside a number that follows an operator (`× 10 000`, `* 1 000`), between the digits before it and a group of exactly three digits. A plain space directly after a dice term is never a separator: `1d6 100 gp gems` is the formula `1d6` followed by `100 gp` outside it, not a die with 6,100 faces. Acceptance: `(1d4 + 1) × 10 000 gp` with a plain-space `10 000` clicks as `(1d4 + 1) × 10 000` with `gp` outside; `1d6 100 gp gems` clicks as `1d6` and `100 gp gems` stays outside; `3d6 500 gp gems` clicks as `3d6`. Any other position of a plain space (a number that does not follow an operator or a dice term) is not read as a separator [I: the proposal names only these two positions; no vault text needs another, and this reading keeps `10 500 gp gemstones` and `4 100-foot-long coils` plain].
  - The plugin does not need to know which separator the vault is configured with: there is no plugin setting for it, and reading the number correctly does not depend on one [USER]. Whether that is achievable without a setting for every separator is a design question; the plain-space rule above (Q28) removes the one case that needed a setting.
  - The set of separators to accept. Named by the user: comma `,`, space U+0020, thin space U+2009. The user's "any other common" separator is open for the design to enumerate; candidates [I, my list, not the user's]: narrow no-break space U+202F, no-break space U+00A0, apostrophe `'` (U+0027) and right single quotation mark `’` (U+2019), and period `.`; plus no separator at all (`1000`). A period or a comma also serves as a decimal mark in some locales; this vault writes decimals with a period (`0.125` in front matter), and dice formulas hold no decimals in the samples read [I].
  - Evidence (snapshot, 3.2 separator scan; revision 9 recount on the vault output: 1,452 occurrences in 437 notes, the other separator classes not re-run [U]): inside `dice:` markers 0 separators of any kind. Thin space U+2009 between digits: 1,444 occurrences in 435 notes, of which 10 sit after `×` in a plain-text formula (`book/Fizbans Treasury of Dragons/Chapter 4 - Lairs and Hoards.md:343`: `28 000 (8d6 × 1 000) gp`) and others next to a formula (`variant-rule/Downtime Activity Buying a Magic Item.md:50`: `` (`dice:1d4 + 1`) × 10 000 gp ``; `table/Treasure Hoards - Random Treasure Hoard.md:12`: `` `dice:8d8 * 1000` (36 000) GP ``). U+202F, U+00A0 between digits, apostrophe: 0. Plain space: 2, neither a separator [I]. Comma: 1,487 in prose. The vault therefore uses the thin space today in formulas; the other separators are needed because the setting can change. Finding for the user's converter (not a plugin requirement): the creature statblocks print XP with a comma (`creature/Troll.md:55`: `(1,800 XP)`, 1,395 notes), while other prose uses the thin space, so prose is not yet on one consistent separator. The XP line is not a formula, so this does not affect REC-08.
  - Interaction with REC-10 and PE-07: a number with a unit ends the formula (REC-10), and recognition keys on words and number shapes (PE-07). A separator inside a number must not end the formula: in `(1d4 + 1) × 10 000 gp` the clickable formula is `(1d4 + 1) × 10 000`, and `gp` is outside. With a plain-space separator a space has two meanings (inside a number, and between a formula and the next word or number), so `1d6 100 gp gems` (`book/Storm Kings Thunder/Chapter 3 - The Savage Frontier.md:387`, source text) could be read as `1d6 100` (a 6,100-sided die) or as `1d6` then `100 gp`. Decided (Q28): the second reading; a plain space is a separator only in a number that follows an operator.
- Where a compound formula starts and ends is REC-10.
- Provenance: GEN, USR. Disposition: Redesign. Evidence [V] for the counts and code reads; [I] for the candidate separator list and the non-separator reading of the 2 plain-space matches.

**REC-09 DC check**
As a player or DM, I want clicking `DC 15` in `DC 15 Dexterity saving throw` to put `1d20>=15` in the tray and show the d20 result, so that I can check a roll against a DC. [USER]
- Only the text `DC N` is clickable, not the whole phrase `DC 15 Dexterity saving throw` [USER].
- The reader may be the DM or a player, so any reader may roll: DC is rollable in all contexts, with no role or context gating. That includes `spell save DC 17` (`creature/Adult Bronze Dragon.md:88`) and `escape DC N` [USER].
- Today DCs are plain text in 10,651 places and are never rollable. Shapes and counts are in 3.4.2.
- The d20 carries no bonus; the player adjusts the formula in the tray (TRY-01).
- Acceptance (PE-07): `DC 15` is recognised with or without a blockquote, list, bold or heading prefix: `Saving Throw: DC 18` (`creature/Adult Brass Dragon.md:81`) and `**DC 15** Wisdom (Perception) check`.
- Outcome wording: `failed` or `succeeded`, decided by the comparison direction as for every check (RES-03, Q31). `1d20>=15` succeeds on a roll of 15 or higher. Example: a d20 roll of 12 against `DC 15` shows `12 - failed` in the notification and `1d20>=15` then `12>=15` in the tray; a roll of 17 shows `17 - succeeded` and `17>=15`.
- **`DC N plus ...` (the user's request, decided in revision 6: Q20, Q22, Q23).** The user asked: can `DC N` auto-roll, and `DC N plus` prepopulate the formula bar in the dice tray so the user can fill in the plus value? [USER]
  - Trigger (Q22a, decided): `DC N` followed by whitespace and the word `plus` (whole word, case-insensitive), or followed by a space, `+` and a space (` + `). Both mean the same.
  - Behaviour (decided): the click fills the tray's formula input with the partial formula `1d20>=N+` (for example `1d20>=8+`), does not roll, and shows a short notification that a formula is waiting in the tray (Q23, option b). The notification uses the dismissal setting of RES-07 [I]; its exact wording is a design detail. The user types the missing bonus into the tray and rolls from there. A plain `DC N` rolls at once.
  - The tray does not open by default and its input box is not focused on click (Q23). The click populates the tray and shows the notification only. A reader with the tray closed sees the notification and opens the tray when they choose.
  - What the trigger does not cover (decided): (b) `the DC equals 8 plus your Dexterity modifier ...` (53 uses): the number follows `equals` or `equal to`, so it is not the shape `DC N` and has no click. (c) Any other formula followed by `plus` or `+` (`1d20+1 plus PB`, `d100 + Days`): no partial fill. Only `DC N` triggers this partial fill (the cumulative percent chance of REC-05, Q26, and the `+N bonus` phrase of REC-12, revision 11, are the other two partial fills; neither is `DC N`). The formula part of those still rolls by REC-01 and REC-10.
  - Same behaviour elsewhere (Q26, revision 8): a cumulative percent chance (`a cumulative 20 percent chance`, `a 10 percent cumulative chance`) is the second partial-fill click. It pre-populates `1d100<=N*` instead of `1d20>=N+`, does not roll, shows the same notification, and does not open the tray or focus its input (REC-05). The third is the `+N bonus` phrase (REC-12, revision 11), which pre-populates `1d20+N+` in the same way.
  - Evidence: 77 uses of the trigger in the vault (70 `plus`, 7 `+`), always followed by a word phrase naming a variable amount, for example `item/Acid.md:24`: `DC 8 plus your Dexterity modifier and Proficiency Bonus`; `creature/Zombie.md:71`: `DC 5 plus the damage taken` (3.4.2). 0 uses of `DC N minus` or `DC N or higher`, so no rule exists for them.
  - Acceptance: `DC 8 plus your Dexterity modifier` and `DC 8 + your Dexterity modifier` both leave the tray input holding `1d20>=8+`, roll nothing, add no roll to the history, and show one notification; the tray's open or closed state and the input focus are unchanged. `DC 8 saving throw` rolls at once. `the DC equals 8 plus ...` is not clickable.
  - Not verified [U], and not a minor point: whether the tray's formula evaluator reads `1d20>=8+5` as `1d20 >= 13` (the comparison last). The `DC N plus`, the cumulative percent chance and the `+N bonus` partial fills all depend on it. It is promoted to the named spike SPIKE-EVAL (section 10) with the expected results; the existing lexer was not checked for comparison precedence against `+`.
- Provenance: USR. Disposition: Redesign. Evidence [V] for the counts, shapes and examples (3.4.2). [I] for the partial formula text `1d20>=N+` (my reading of "pre-populate") and the notification wording; [U] for the evaluator behaviour above.

**REC-10 Formula boundaries in text**
As a reader, I want the clickable part of a printed expression to be exactly the dice formula, with units and unrelated words outside it, so that a click rolls what the book rolls. [USER]
Acceptance criteria (real vault examples; constructed cases are marked [I]). The user's cases a, a2 (derived from a), b, c, d and e are the source of truth [USER]; the rule below must reproduce every row:

| # | Text | Clickable formula | Outside | Source |
|---|---|---|---|---|
| a | `(1d6 + 1) × 10 gp` | `(1d6 + 1) × 10` | `gp` | `variant-rule/Downtime Activity Buying a Magic Item.md:47`: `\| Common \| (1d6 + 1) × 10 gp \|` (the user's example; plain text in the vault output, revision 9) |
| a2 | `(1d4 + 1) × 10 000 gp` (thin space in `10 000`) | `(1d4 + 1) × 10 000` | `gp` | `variant-rule/Downtime Activity Buying a Magic Item.md:50` (derived from case a and REC-08 [I]) |
| b | `90 lb. + 2d12 × (1d4) lb.` | `2d12 × (1d4)` | the leading `90 lb. +`, and `lb.` | the user's example, as the baseline marker text read in one line. The snapshot source is a table row with separate cells, `book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834`: `\| 90 lb. \| +2d12 \| ×(1d4) lb. \|`. Decided (Q30, still in force after Q33): a formula never spans cells, so in the table form `2d12` rolls on its own and `1d4` rolls on its own; the combined `2d12 × (1d4)` rolls only when it sits in one cell or in prose |
| c | `1d10 × 10 hours` (the user's wording was `d10 × 10 hours`) | `1d10 × 10` | `hours` | `table/Long-Term Madness.md:11`: `\| d100 \| Effects (lasts 1d10 × 10 hours) \|` (line 13 in the snapshot; revision 9) |
| d | `135 (15d12 + 75)` | `15d12 + 75` | `135` and the parentheses | the user's example; the vault note `creature/Adult Brass Dragon.md:38` reads `172 (15d12 + 75)` in the snapshot |
| e | `5 ft. × 7 ft.`; `2 × your proficiency` | none: not rollable | everything | `item/Carpet of Flying 5 Ft 7 Ft.md:24`: `A 5 ft. × 7 ft. carpet`; `species/Shifter.md:35`: `points equal to 2 × your proficiency` |
| f | A table cell with more than one formula [USER, Q33]: `1d6 visiting dignitaries (nobles) and 2d4 guards`; `reduce visibility to 1d6 feet for 1d4 hours`; `Roll 1d6. On a 1, you regain 2d10 Hit Points; on a 2, ... regains 2d10 Hit Points` | each separate formula is its own click target: `1d6` and `2d4`; `1d6` and `1d4`; `1d6`, `2d10` and `2d10` | the words between them (`visiting dignitaries (nobles) and`, `feet for`), and the units | `book/Baldurs Gate Descent Into Avernus/Baldurs Gate Gazetteer.md:672`; `table/Desert Encounters - Levels 5 - 10.md:43`; `table/Wild Magic Surge.md:36` (revision 9 scan, method below) |
| g | `3d6 × 10 feet` | `3d6 × 10` | `feet` | `creature/Yan-c-bin.md:122`: `3d6 × 10 feet` (scan 2026-12-13) |
| h | `10 gp + 2d6` (a constructed example, not searched for in the vault [I]) | `2d6` | `10 gp +`: a number with a unit that starts the run, with its operator | derived from rule 3 below [I] |
| i | `1d6 100 gp gems` | `1d6` | `100 gp gems` | `book/Storm Kings Thunder/Chapter 3 - The Savage Frontier.md:387` (Q28, REC-08) |
| j | `4d6 × 1,000 gp`; `1d6,2d6` (the first is the baseline marker text of 14 markers in 6 notes with a comma; the second is constructed [I]) | `4d6 × 1,000`; then `1d6` and `2d6` as two formulas | `gp`; the comma of the list | separator versus boundary rule below (A2-03) [I] |
| k | `26 ((8d8 + 16) ÷ 2)` | `(8d8 + 16) ÷ 2` | `26` and the outer parentheses | `creature/Reduced-threat Basilisk.md:29` (scan 2026-12-13) |

Rule these imply [I; the cases above are [USER] or real vault text, the rule is the document's inference and was rewritten in revision 11 (A2-01) so that it reproduces every case in the table]. An *operand* is a dice term (`NdN`, `dN`), a plain number, a number with a unit (a number directly followed by a unit word: `10 gp`, `10 hours`, `90 lb.`, `5 ft.`) or a parenthesised group. A formula is the longest run of operands joined by the operators `+ - * / × ÷` (and the sign look-alikes of REC-08) that contains at least one dice term, directly or inside a parenthesised group.
1. Unit words are never inside the clickable text, and a unit word ends the run: whatever follows it starts a new run.
2. A number with a unit is part of the formula when it is the right operand of an operator that joins it to a dice term or to a parenthesised dice formula (the left side of that operator already holds a dice term). The number is inside and the unit word is outside: `(1d6 + 1) × 10 gp` clicks `(1d6 + 1) × 10`; `1d10 × 10 hours` clicks `1d10 × 10`; `3d6 × 10 feet` clicks `3d6 × 10`.
3. A number with a unit that starts the run (nothing before it joins it to a dice term) is not part of a formula, and the operator after it is outside too: in `90 lb. + 2d12 × (1d4) lb.` the leading `90 lb. +` is outside and the formula is `2d12 × (1d4)`. A number with a unit that has no dice term on either side of its operator is not a formula: `5 ft. × 7 ft.` does not roll. A run with no dice term does not roll: `2 × your proficiency`.
4. A plain number (no unit) with an operator and a dice term on the other side is an operand (`2 × 1d6`, `1d6 + 2`).
5. A number and a parenthesised formula with no operator between them (`135 (15d12 + 75)`) are separate; the number is not an operand. Parentheses that wrap the whole run (the printed `(15d12 + 75)`, or the outer pair in `26 ((8d8 + 16) ÷ 2)`) are outside the clickable text. Parentheses that group part of a run, as in `(1d6 + 1) × 10` or `2d12 × (1d4)`, are inside.
6. `×` and `÷` join only when one side already holds a dice term or a parenthesised dice formula (rule 2).
7. A thousands separator inside a number is part of the number (separator versus boundary, below). With a plain-space separator the Q28 rule applies: a plain space is part of a number only after an operator, never right after a dice term, so `1d6 100 gp gems` ends the formula after `1d6`.
8. A formula never spans table cells (Q30): the run is cut at the cell boundary, and an operator at the edge of a cell with no operand inside that cell is outside the formula (`+2d12` in one cell rolls `2d12`; `×(1d4) lb.` in the next rolls `(1d4)` as `1d4`).
- **A cell may hold more than one formula [USER, Q33, revision 9; this corrects the revision 8 reading of Q30].** The user's intended meaning: a single formula does not span multiple table cells, but one cell may contain more than one formula. Every separate formula in a cell is its own click target and rolls independently of the others in that cell. Nothing caps the number per cell. This is the same behaviour as in a paragraph.
- **Where one formula ends and the next begins (the boundary rule, case f) [I, derived from the rule above].** A run ends at the first character that is not part of it: any word that is not a dice term or a number (`and`, `or`, `to`, `for`, a unit), a closing bracket that is not matched inside the run, a semicolon, and any comma or full stop that is not a thousands separator. **Separator versus boundary (A2-03, revision 11):** a comma or a period that sits directly between a digit and exactly three digits (the three digits not followed by another digit) is a thousands separator and does not end the run (`4d6 × 1,000`); any other comma, semicolon or full stop is a boundary. The digit before the separator must belong to a plain number, not to the face count of a dice term, so `1d6,100` is `1d6` followed by a boundary, and `1d6,2d6` (a comma followed by `2d6`, not by three digits) is two formulas. A period between a digit and exactly three digits can also be a decimal mark; no decimal sits inside a formula in the samples read, so no decimal rule is added [I]. Two runs separated by anything other than an operator are two formulas. Operators `+ - * / × ÷` and the sign look-alikes between two operands join them into one formula, so `1d6 + 2d8` and `1d6 + 2` are one formula each, and `1d6 + 2 or 2d8` is two (`1d6 + 2`, then `2d8`). The en dash is a look-alike of the minus (REC-08), so `1d4–1d6` is one formula, like `1d4-1d6` (0 vault uses of a dash or minus between two dice terms, 3.5.1). This replaces the sentence of revisions 9 and 10 that read the en dash and the em dash as non-operators; the em dash U+2014 stays outside the look-alike set [I].
- Vault evidence for Q33 (revision 9, scan 2026-12-13, 13,350 notes, `.obsidian` and `atlas/` excluded; method: a throwaway script split every table row (`|` rows, blockquote prefix removed, `\|` kept inside wikilinks, separator rows skipped, frontmatter skipped) into cells and ran the REC-10 run rule on each cell; heuristic, so counts are labelled [I]). 47,204 table rows, 159,738 cells, 5,605 cells with at least one formula (6,053 formulas). **398 cells in 131 notes hold two or more separate formulas** (`table/` 313 cells, `book/` 51, `variant-rule/` 23, `item/` 8, `trap-hazard/` 3; at most 5 in one cell). The earlier "about 292" of revision 8 was a different heuristic and is replaced by this figure. Three real examples with the gap between the formulas: `book/Baldurs Gate Descent Into Avernus/Baldurs Gate Gazetteer.md:672`: `1d6 visiting dignitaries (nobles) and 2d4 guards` (words and a parenthesis between `1d6` and `2d4`); `table/Desert Encounters - Levels 5 - 10.md:43`: `Strong winds that kick up dust and reduce visibility to 1d6 feet for 1d4 hours` (`feet for` between); `table/Wild Magic Surge.md:36`: `Roll 1d6. On a 1, you regain 2d10 Hit Points; on a 2, one ally ... regains 2d10 Hit Points` (3 formulas, sentence text between). Gap shapes between consecutive formulas in those 398 cells: 447 gaps with prose between them, 1 gap that is only `;` (`book/Princes of the Apocalypse/Chapter 3 - Secret of the Sumber Hills.md:1850`: `d6;d8`, two formulas), 0 gaps that are only `or`, `and`, `to`, a comma or a dash.
- No ambiguous case was found in table cells. Checked in the whole vault (not only cells): a dice term directly joined to another by `/` (0), by a hyphen, en dash or em dash (0), and by the words `or`, `to` or `and` with nothing else between (4 notes, all prose outside table cells, for example `spell/Toll the Dead.md:59`: `2d8 or 2d12`, which is two formulas under the boundary rule). So a reader's `1d8 / 2d10`-style cell, which would be one division formula, does not occur today; if it ever did, the rule above reads it as one formula (division), as REC-08 requires.
- Formulas that visibly continue across a cell boundary (must not be joined). 5 rows in 2 notes, all the Q30 case: `book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834-836` (3 rows) and `book/Mordenkainens Tome of Foes/Chapter 4 - Gith and Their Endless War.md:461-462` (2 rows): `\| 90 lb. \| +2d12 \| ×(1d4) lb. \|` and `\| 100 lb. \| +2d12 \| ×(2d4) lb. \|`. Each cell is read on its own: `2d12` and `1d4` (or `2d4`) roll separately, `90 lb.` does not roll, and no combined `2d12 × (1d4)` is offered. Two further shapes look like a continuation and are not: 8 header cells ending in a dangling `+` (`\| d100 + \| Result \|` at `book/Waterdeep Dragon Heist/Chapter 2 - Trollskull Alley.md:443`; also `d20 +`, `d6 +`, `2d4 +`, `3d6 +`, `1d6 +`), where the next cell is a label, so `d100` rolls and the `+` is outside it; and 8 rows in 2 notes where a formula cell is followed by a cell that starts with `+8` (`table/Building Your Own Traps - Building a Trap.md:10-13`: `\| 5 (1d10) \| +8 \|`, and the same 4 rows in `_templates/New Trap.md:28-31`), where `+8` is a separate column, not an operand of `1d10`. In both shapes the cell boundary stops the formula, which is exactly the Q30 rule.
- Provenance: USR. Disposition: Redesign. Evidence [V] for the example paths and text (re-read in revision 7; the paths in cases a, c and f re-read in revision 9); [I] for the rule, the boundary rule, the counts of the table-cell scan and case a2.

**REC-11 Where recognition applies**
As a reader, I want formulas to be clickable wherever they appear in a note body, except in link text and code, so that a formula in a heading or a table cell works and a link is still a link. [USER, accepted proposal]
- Applies in paragraphs, lists, callouts, table cells and headings.
- Does not apply in wikilink or link text (`[[item/1 Longsword|+1 Longsword]]`, 540 in the vault), inline code, fenced code, frontmatter, block ids or `^` shapes (PE-05).
- Table cells [USER, revision 7]: a formula in any table cell rolls, header and body cells alike. A header formula (`d6` in `deity/Thassa.md:102`, `1d100` in `facility/Cabinet of Curiosities.md:40`) is one case of that rule, and a body-cell formula (`facility/Gaming Hall.md:30`: `1d6 × 10 GP`) is another. Neither gets a table-specific rule (REC-01, TBL-01). A formula never spans cells, and a cell may hold more than one formula [USER, Q30 in revision 8 and Q33 in revision 9; Q33 corrects the reading "one formula per cell"]: each cell is read on its own, a formula split over two cells is two formulas (`\| 90 lb. \| +2d12 \| ×(1d4) lb. \|`: `2d12` in one cell, `1d4` in the next), and several separate formulas in one cell are each clickable (REC-10 f).
- Acceptance: the same formula behaves the same in a table cell (header or body) and in a callout (`> ` prefix) as in a plain paragraph.
- Provenance: USR. Disposition: Redesign. Evidence [I] (no runtime evidence; the examples are [V]).

**REC-12 A `+N bonus` fills the tray (new in revision 11)**
As a player or DM, I want a printed `+N bonus` (for example `the sphere rolls initiative with a +8 bonus`) to fill the tray with `1d20+N+`, so that I type the extra values myself and then roll. [USER, revision 11]
- Behaviour (decided; the same kind of click as `DC N plus`, REC-09, and the cumulative percent chance, REC-05): the click pre-populates the tray input with `1d20+8+` for `+8 bonus`, does not roll, adds no roll to the history, and shows one short notification that a formula is waiting in the tray. The `|` in the user's `1d20+N+|` marks, descriptively and not as text, where the user will type further values; the formula ends with `+`, so typing a number completes it (`1d20+8+2`). For a negative `-N bonus` the formula would be `1d20-N+` [I; the vault has 0 uses of `-N bonus`].
- Focus (Q23, Q32 option A, RES-01): the input is not focused and the tray does not open. The consequence is the same as for the DC and cumulative cases: the plugin places no caret, so the user opens the tray if it is closed, taps or selects the input themselves, and types the next value at the end of the text.
- Clickable text: the signed number and the word `bonus` (`+8 bonus`), nothing else [I]. The sign may be any look-alike of REC-08 (none occurs before `bonus` in the vault: 0 non-ASCII, 3.5.1); it is normalised to ASCII.
- Interplay: `+N bonus to hit` and `+N to hit` keep rolling at once (REC-02, 3.4 row 3). The partial fill never applies to them.
- Depends on SPIKE-EVAL (section 10): the tray accepts the unfinished text `1d20+8+` without an error, and `1d20+8+5` evaluates as `1d20+13`.
- **Trigger: every `+N bonus` (Q35, option C, decided by the user in revision 11; PE-08).** The one exception is `+N bonus to hit`, which rolls at once as `+N to hit` (REC-02, 3.4 row 3). The user's reason: it is simpler, a false positive only allows an extra dice roll and is not destructive, and a false negative impedes use. So `+1 bonus to attack and damage rolls`, `+1 bonus to AC`, `+1 bonus per 50 gp` and `+5 bonus on ...` are partial fills too. Scan 2026-12-13 (a sign, digits, a space, `bonus`; ASCII, U+2212 and U+2013 signs; `*.md`, `.obsidian` and `atlas/` excluded, 13,350 notes): 528 matches in 440 notes (one is `bonuses`, not the word `bonus`). By the word after `bonus`: `to` 494 (`to hit` 47, which rolls at once; `to attack`, `to spell attack` or `to weapon attack` 221; `to AC` or `to armor class` 106; the rest saving throws, checks, damage and so on), `for` 7, `on` 6, `per` 2, `is`, `instead` or `if` 4, punctuation or the end of the line 14. About 480 partial fills beyond the `to hit` ones. Non-ASCII sign before `bonus`: 0.
  - Look-alike phrases that are now partial fills (real): `to attack` (`item/Warriors Passkey.md:27`: `you have a +1 bonus to attack and damage rolls made with it`; `item/Akmon Hammer of Purphoros.md:52`; `item/Aquatic Wave-swept Weapon.md:34`), `to AC` (`item/1 Armor.md:23`: `You have a +1 bonus to AC while wearing this armor`; `item/2 Armor.md:23`; `item/3 Armor.md:23`), `per` (`variant-rule/Downtime Activity Research.md:18`: `a +1 bonus per 50 gp spent`; `book/Xanathars Guide to Everything/Chapter 2 - Dungeon Masters Tools.md:1235`, the same text; only 2 exist).
  - The roll shape the user gave: `book/Waterdeep Dungeon of the Mad Mage/Level 2 - Arcane Chambers.md:1171`: `the sphere rolls initiative with a +8 bonus`; `book/Ghosts of Saltmarsh/Appendix A - Of Ships and the Sea.md:662`: `makes an attack against the creature with a +7 bonus`; `book/Tomb of Annihilation/Chapter 5 - Tomb of the Nine Gods.md:708`: `making a melee weapon attack with a +10 bonus`.
  - Why no word rule: the analysis for Q35 found that no words-only rule separates every roll-like phrase from every look-alike (a next-word rule left 14 phrases, 7 roll-like and 7 plain additions such as `book/Rise of Tiamat/Chapter 16 - Mission to Thay.md:71`: `Arcane spellcasters gain a +6 bonus.`; adding `with a` before the number separated those 14 but dropped phrases like `trap-hazard/Rolling Stone.md:23`: `the stone gets a +8 bonus on its Initiative roll`). The user chose the simple rule and accepts the false positives (PE-08). The word-based rule that separates the roll shape from the look-alikes is therefore not needed and not used.
- Acceptance: clicking `+8 bonus` in `the sphere rolls initiative with a +8 bonus` leaves `1d20+8+` in the tray input, rolls nothing, adds no history entry, shows one notification, leaves the tray and the focus as they were, and leaves the note text unchanged. Clicking `+1 bonus to attack and damage rolls` or `+1 bonus to AC` does the same with `1d20+1+`. `+5 bonus to hit` rolls at once as `1d20+5` (REC-02).
- Provenance: USR. Disposition: Redesign (new). Evidence [V] for the counts and examples (scan 2026-12-13); [I] for the clickable extent, the negative-sign formula and the word rules; [U] for the evaluator (SPIKE-EVAL).

### 6.2 Tables (TBL)

Decided (Q12, revision 5; confirmed for body cells in revision 7): table and list lookups are not part of this plugin. They go to a separate plugin (7.4, section 12). This plugin keeps one thing for tables: a dice formula in any table cell, header or body, rolls a number.

**TBL-01 A dice formula in a table cell rolls a number**
As a DM or player, I want a dice formula in a table, in a header cell or a body cell (`d6`, `d100`, `2d6`, `1d6 × 10 GP`), written as plain text with no marker, to roll when I click it, so that I get the number (and, for a header die, look up the row myself). [USER]
- Formulas in table cells roll, body cells and header cells alike. A header formula such as `1d100` is one case of this rule, not a separate feature [USER, revision 7].
- No `dice:` prefix, no backticks and no other marker is needed (PE-01, PE-07).
- A formula never spans table cells, and a cell may hold more than one formula [USER, Q30 in revision 8, corrected by Q33 in revision 9: the earlier wording "one formula per cell" did not mean a limit of one per cell]. Each cell is read on its own, so a formula split over cells is two separate formulas, and an operator at a cell edge with no operand inside that cell is outside the formula (REC-10). Example (`book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834`, 5 rows in 2 notes): in `\| 90 lb. \| +2d12 \| ×(1d4) lb. \|`, the second cell rolls `2d12` (the leading `+` is outside) and the third rolls `1d4` (the leading `×` and `lb.` are outside); the combined roll `2d12 × (1d4)` is not offered. If the combined roll is wanted, the converter writes it in one cell. A cell with several separate formulas (Q33, decided in revision 9) makes each of them clickable on its own, as in a paragraph (REC-10 f): 398 such cells in 131 notes today, for example `table/Desert Encounters - Levels 5 - 10.md:43`: `reduce visibility to 1d6 feet for 1d4 hours` gives two click targets, `1d6` and `1d4`, each rolling by itself. Acceptance: clicking `1d6` rolls `1d6` only and clicking `1d4` rolls `1d4` only; the two never merge into one roll and the words between them do not roll.
- A click does what every roll does: the tray gets the formula and shows the steps, the notification shows the total, the text is unchanged (RES-01, RES-02). Nothing else happens: no row is picked, highlighted or read from the table [USER]. Table and list lookup (finding the result row) is out of scope: it belongs to a separate plugin (7.4).
- Recognition rule that follows from the decision: there is no table-specific rule. A cell is ordinary text, so REC-01 (a dice expression), REC-10 (the clickable part is exactly the formula, extra words stay outside) and REC-11 (recognised in table cells) decide what is clickable. A cell with extra text still works, because only the formula part is clickable. The one table-specific cue in the document is unrelated to formulas: the `Save` and `Mod` row label cue for bare signed numbers (REC-02, Q21). The cell edge is a boundary that stops a formula (Q30, Q33), not a cue.
- Acceptance, header cells (real examples, plain-mode form [I]): `| d6 | Circumstance |` (`deity/Thassa.md:102`) rolls `d6`; `| Adult d100 |` (`table/Creating a Hoard - Hoard Gems.md:8`) rolls `d100` and `Adult` stays outside; `| Effects (lasts 1d10 minutes) |` (`table/Short-Term Madness.md:13`) rolls `1d10` and `minutes` stays outside; `| Cursed Item Chance (1d100) |` (`facility/Cabinet of Curiosities.md:40`) rolls `1d100`; `| d100 + Days | Result |` (`variant-rule/Downtime Activity Running a Business.md:18`) rolls `d100` only, because `Days` is not an operand (REC-10).
- Acceptance, body cells (snapshot, plain text): `| 01–50 | 1d6 × 10 GP |` (`facility/Gaming Hall.md:30`) rolls `1d6 × 10` and `GP` stays outside; `| Handaxe | +5 | 1d6+2 | 5 ft | ... |` (`character/Grut Backup.md:132`) rolls `1d6+2`; the range cell `01–50` does not roll (no dice term).
- Evidence (6.2.1): 2,185 first-column header cells with a dice formula in 1,608 notes (scan 2026-12-13, one strict pattern); body-cell formulas in 5,759 table lines with a marker (baseline) plus 159 lines with a bare formula.
- Provenance: GEN, USR. Disposition: Redesign (reduced scope). Evidence [V] for counts and examples, [I] for plain-mode form of the header examples.

**TBL-02 (retired)** Roll a table from elsewhere. Retired by decision (Q12): cross-note table rolls (1,928 roll references; 83 hand-authored in 4 `_templates` notes) belong to the separate table plugin.

**TBL-03 (retired)** Roll result is readable (the picked row shown with working links). Retired by decision (Q12): there is no picked row in this plugin.

#### 6.2.1 Evidence for formulas in table cells (revision 5 scan, header total re-run in revision 7)

**Header count used in this document (one method, revised in revision 11): 2,185 first-column header cells in 1,608 notes (scan 2026-12-13).** Pattern: a `|` row, optionally in a blockquote, whose first cell is exactly `dN` or `NdN`, followed directly by a separator row, `rg -U` multiline (`(?m)^[> ]*\| ?d?\d*d\d+ ?\|[^\n]*\n[> ]*\|[ :\-|]+\|[ \n]`). It replaces the revision 7 snapshot figure of 2,227 in 1,631 notes, which came from a looser pattern that also accepted the `dice:` prefix and cannot be reproduced on the current vault output; the 42 cells and 23 notes of difference were not traced [U]. The pattern does not count headers where a word comes first (`Wyrmling d100`) or formulas in later cells (both listed below). It does not count headers where a word comes first (`Wyrmling d100`) or formulas in later cells (both listed below). The earlier figures were other methods: 2,228 in 1,624 notes (revision 3, narrower pattern), 2,241 in 1,634 notes and 2,244 cells (revision 5, cell split, below). The differences between methods were not traced [U]; they are below 1 percent.

Scope of the revision 5 table below: `out/` markdown excluding `.obsidian` and `atlas/`. A table header is a `|` row followed directly by a separator row (`|---|---|`), optionally in a blockquote. 11,828 tables. Cells were split on unescaped `|`. In that revision 5 scan most header formulas carried the `dice:` prefix (`dice: d6`), so the table is history of the header shapes; the bare formula is the plain text form [I].

| Header form (first column unless stated) | Count | Real examples (path:line) |
|---|---|---|
| `dice: dN` or `dice:dN` (no `1`), the generator's form | 1,656 | `deity/Thassa.md:102`: `\| dice: d6 \| Circumstance \|` |
| `dice: NdN` | 582 | `_templates/_ref/Tavern Rumors.md`: `\| dice:1d30 \| Result \|`; `_templates/_ref/Prepositions.md`: `\| dice: 1d50 \| Result \|` |
| Bare `dN` with no marker, first column | 1 | `campaign/Essentials Kit Dragon of Icespire Peak/Gnomengarde.md:30`: `\| d20 \| Effect \|` |
| Dice formula plus extra text in the first cell | 5 | `variant-rule/Downtime Activity Running a Business.md:18`: `\| d100 + Days \| Result \|`; `table/Creating a Hoard - Hoard Gems.md:8`: `Wyrmling d100`; `item/Deck of Many Things.md:33`: `` `dice:1d100` (13-Card Deck) `` |
| Dice formula plus extra text in a later cell (the group also holds 12 backticked `dice:d100` cells) | 29 | `table/Short-Term Madness.md:13`: `Effects (lasts 1d10 minutes)`; `variant-rule/Madness.md:32`: `Effects (lasts `dice:1d10` minutes)`; `facility/Cabinet of Curiosities.md:40`: `Cursed Item Chance (1d100)` |
| Several dice headers in one table (one per column) | 3 tables | `table/Creating a Hoard - Hoard Gems.md:8`: `\| Wyrmling d100 \| Young d100 \| Adult d100 \| Ancient d100 \| Gem Value \|` (also `Creating a Hoard - Hoard Magic Items.md:8`, `Creating a Hoard - Hoard Art Objects.md:8`) |
| Bare `dN` alone in a later header cell | 15 | not individually listed |

First-column forms (revision 5): 1,656 + 582 + 1 + 5 = 2,244 header cells, of which 2,241 in 1,634 notes start with a formula; the other 3 are the `Wyrmling d100` headers, where a word comes first. Later-column forms (15 + 29 cells) are separate. The `dice: ` split between a space after the colon (2,208) and none (31) totals 2,239, one more than the 2,238 `dice:`-wrapped cells implied by the table above; not traced [U]. The 31 were not inspected one by one [U]. The header total used elsewhere in this document is the revision 7 figure at the top of 6.2.1.

Formulas in body cells (not headers; these roll exactly like header formulas, TBL-01): 5,759 table lines in 3,068 notes contained a `` `dice:...` `` marker (baseline) (damage, nested rolls such as `creature/Ankheg.md:88`); 159 table lines in 38 notes hold a bare `dN` or `NdN` outside backticks (for example `character/Grut Backup.md:132`: `| Handaxe | +5 | 1d6+2 | 5 ft | ... |`). These roll by the normal formula rule (REC-01, REC-10, REC-11), the same rule as header formulas. Snapshot body-cell example in plain text: `facility/Gaming Hall.md:30-33`: `\| 01–50 \| 1d6 × 10 GP \|` to `\| 96–00 \| 10d6 × 10 GP \|`. Formula-shaped text that must not roll in a cell: `^1d8` and `^7d8` inside a wikilink target (`table/Faction Relationships - Faction Attitudes.md:11`; link text and block ids are excluded, REC-11, PE-05).

Not checked [U]: whether a bare `dN` in prose (about 64 outside table headers, 3.4 row 1) has false positives such as a word ending in `d6`; REC-01 requires a word boundary.

### 6.3 Showing results (RES)

**RES-01 A click populates the tray and shows a notification**
As a player, I want clicking any dice roll to put the formula in the dice tray and show an Obsidian notification, so that I always see what I rolled without the note changing. [USER]
- This applies to every rollable text: dice expressions, bonuses, recharge, percent, DC and dice formulas in table cells (TBL-01).
- The notification shows the total only (for a check roll, the total and the outcome `failed` or `succeeded`, RES-03). The tray holds the steps (RES-04). [USER]
- A click does only two things: it populates the tray and shows the notification. It has no other side effects: nothing is copied to the clipboard, nothing is written to the note, nothing is stored anywhere except the tray's own roll history (TRY-02). The tray does not open by default, and its input box is not focused on click: a click populates the tray and shows the notification only, whether the tray is visible, hidden or collapsed. [USER, Q11, Q23] "By default" is the user's wording; it leaves room for a later opt-in setting, which no requirement asks for now.
- Acceptance: after a click, the note file is byte-identical, the clipboard is unchanged, the sidebar state is unchanged (a hidden tray stays hidden) and keyboard focus stays where it was.
- Notifications stack when rolls are fast; a new notification does not replace an earlier one still showing (RES-07).
- Exception (REC-09, REC-05, REC-12): a click on `DC N plus ...` or `DC N + ...`, on a cumulative percent chance (`a cumulative 20 percent chance`), or on a `+N bonus` phrase (REC-12, revision 11), fills the tray input and does not roll, so there is no roll result. It shows a short notification that a formula is waiting in the tray [USER, Q23 option b]. The tray still does not open by default and its input is not focused on click.
- Provenance: USR. Disposition: Redesign. Evidence [V] for current behaviour.

**RES-02 The printed text never changes**
As a reader, I want the text in the note to read the same before and after a click, so that the page stays the printed book. [USER]
- Results appear in the dice tray and the notification, never in the text.
- This removes the hidden-roll leak (M1) and the lost-result-on-re-render defect (M4) by design.
- Provenance: USR. Disposition: Redesign.

**RES-03 A check roll states its outcome in words: the target and steps in the tray, the total and outcome in the notification**
As a player, I want a recharge, percent or DC roll to show the formula and what I rolled in the tray, and the total and whether it succeeded or failed in the notification, so that I can read it without hover and without an icon. [USER]
- The text in the note stays unchanged. No icon is appended to the text.
- Notification: the rolled total, a hyphen and the outcome, for example `4 - failed` or `7 - succeeded`. It does not show the formula or the target (total-only notification, RES-01). Tray: the formula, which carries the target, then on the next line the rolled comparison, for example `1d6>=5` then `4>=5`. Keep the feedback simple, with no further decoration. [USER]
- The outcome words are `failed` and `succeeded`, and the comparison direction decides which [USER, Q31, revision 8]. This reverts the earlier wording `below threshold` and `meets threshold` (Q14, now superseded): the user found that abstracting the language did not produce cohesive alternatives. The same two words are used for every check, whatever its type: DC, percentage, chance, recharge. No other wording (`threshold`, `DC`, `chance`, `above`, `below`, `within`) is used.
- Meaning of the words per comparison direction:

  | Comparison | Succeeds when | Example success | Example failure |
  |---|---|---|---|
  | `>=N` (recharge, DC) | the roll is N or higher | `1d6>=5`, `5>=5`: `5 - succeeded` | `1d6>=5`, `4>=5`: `4 - failed` |
  | `<=N` (percent chance, `N percent likely`) | the roll is N or lower | `1d100<=10`, `4<=10`: `4 - succeeded` | `1d100<=10`, `14<=10`: `14 - failed` |

  The tray lines match the table: `1d6>=5` then `4>=5` for a failed recharge, `1d6>=5` then `5>=5` for a succeeded one. A rolled value is never described by its position against the target, so a failed percent roll of 14 against 10 reads `14 - failed`, and a succeeded one of 4 reads `4 - succeeded`.
- The partial-fill clicks (`DC N plus`, cumulative percent chance, `+N bonus`) do not roll, so they have no outcome and no `failed` or `succeeded` text (REC-09, REC-05, REC-12).
- Comparisons reviewed in revision 8: recharge `1d6>=N` (higher is better) correct; DC `1d20>=N` (meet or beat the DC) correct; percent chance and percent likely `1d100<=N` (N or lower) correct; cumulative partial `1d100<=N*` completes to `1d100<=N*k`, still `<=`. No sign in this document was flipped.
- Provenance: USR, FA. Disposition: Redesign. Evidence [V] for current behaviour.

**RES-04 Step-by-step calculation**
As a player, I want the roll shown step by step, so that I can check it. [USER]
- Example: `+5` click shows `1d20+5`, then on the next line `14+5` (the rolled die substituted), then `19`.
- Several dice, `15d12 + 75` (`creature/Adult Brass Dragon.md:38`), one line per step in the tray: `15d12 + 75`, then `[7,3,12,5,9,...]+75` (the dice listed: the first 5 of the 15 dice, then `...`), then `98+75` (the sum of all 15 dice, including the 10 not shown), then `173`. [USER, revision 7] The shown dice do not add up to 98 (7+3+12+5+9 = 36); the summed line is always the sum of every die rolled, not of the dice shown. The dice values are illustrative.
- Keep and drop (`kh`, `kl`, `dh`, `dl`): dropped dice stay in the listed line and are shown with a strike-through, for example `2d20kh+5` shows `[~~7~~,14]+5`, then `14+5`, then `19`. [USER] (The strike-through form is the user's decision; the bracket notation here is an illustration.)
- Acceptance: the tray lines are always, in order, the formula, the dice listed, the dice summed, the total; a formula with a single die and a modifier needs no summed line (`1d20+5`, `14+5`, `19`). For `15d12 + 75` the listed line holds exactly 5 values and `...`; the total equals the sum of all 15 dice plus 75.
- Long dice lists [USER, Q16, changed in revision 7]: when a roll has more than 5 dice, the dice-listed line shows the first 5 dice followed by an overflow indicator (`...`), for example `[7,3,12,5,9,...]+75`. A roll of 5 dice or fewer lists them all. The summed line and the total are always computed from all dice, not only the 5 shown. Dropped dice (`kh kl dh dl`) among the first 5 are struck through.
- Full list on demand [USER, Q29 option b, revision 8]: a tap or click on the dice-listed tray line shows all dice of the roll, with dropped dice struck through. Without that tap the line shows the first 5 and `...`. For `15d12 + 75` the tapped line lists all 15 dice. Acceptance: tapping the line `[7,3,12,5,9,...]+75` shows all 15 values; the summed line and the total do not change. Whether the list expands in place, whether a second tap collapses it, and how it looks are design details [I]. The roll history entry (TRY-02) is not part of this decision.
- Evidence (baseline): 1,916 markers had 10 or more dice; 20 had 40 or more (`creature/Shockerstomper.md:38`: `300d1`; `creature/Demilich.md:50`: `72d4`). Rolls with 6 or more dice: 3,478 dice terms `NdN` with N of 6 or more in 2,348 notes (snapshot, all text, not only markers).
- Provenance: USR. Disposition: Redesign.

**RES-05 Look follows the theme**
As a reader, I want a rollable formula to look like a link and follow the theme and my snippets, so that it reads as clickable without clutter.
- Today `.dice-roller` uses `--link-color`, `--link-weight`, `--link-decoration`, `cursor: var(--cursor-link)`; there is no pass/fail colour by design. The user's snippet sets result spans to normal weight [V].
- Carried, not requested (A2-19): the look comes from the old plugin and the user's own snippet; the user did not ask for it in this review. Keep or drop: K5 (section 11).
- Acceptance (A2-20): in the light and the dark theme the computed colour of a rollable text equals the theme's `--link-color` and the cursor over it is the link cursor; a user snippet that sets the weight or colour of the rollable class changes it (the user's `Dice Roller.css` snippet is the test case).
- Provenance: FC, USR. Disposition: Keep. Evidence [V].

**RES-06 (retired)**
Rounding of averages and fractions. Retired by decision: rounding works as normal; the modifier-calculation exception is out of scope (section 7).

**RES-07 Notification dismissal setting**
As a player, I want a setting that makes the notification either disappear after a number of seconds I choose, or stay until I click it. [USER]
- One setting, a number of seconds. `0` means require a click to dismiss (standard practice). Default 5 seconds. [USER]
- Notifications stack when rolls are fast: each roll shows its own notification, and a new one does not replace one still on screen. [USER]
- No maximum number of stacked notifications: the user can stack as many as they like [USER, Q15a]. Placement and behaviour are Obsidian's default; no custom position [USER, Q15b]. Reaching a hard limit is unlikely and is handled only if it ever happens [USER, Q15c]; this is a non-requirement (7.4).
- Not verified [U]: how Obsidian's notification API handles a duration of 0 and stacking (I believe a duration of 0 keeps the notice until clicked; not checked in the API docs). It is spike S4 (section 10).
- Provenance: USR. Disposition: Redesign (new).

### 6.4 Interaction (INT)

**INT-01 Click or tap to roll, and again to re-roll**
As a player, I want one click or tap to roll and another to re-roll, so that rolling is quick.
- Selecting text must still work (PE-01).
- No minimum spacing between rolls and no confirmation step for an accidental tap are needed [USER, Q19]. This is a decision, not a requirement (7.4). The earlier proposal also said a scroll or drag does not roll and a tap that ends a text selection does not; the user's answer covers spacing and confirmation only, so those two points are carried as [I], not as decisions.
- Carried, not requested (A2-19): the click and re-roll behaviour comes from the old plugin, and the scroll, drag and selection-end points are my reading, not a user request. Keep or drop: K3 (section 11).
- Acceptance (A2-20): a single tap or click on a formula rolls once; a second tap rolls again; a pointer or touch movement of more than 10 CSS px [I: the figure is mine, no user or platform value was checked] before release does not roll; releasing the pointer at the end of a text selection does not roll.
- Provenance: UP. Disposition: Keep. Evidence [V].

**INT-02 Editing text is unaffected**
As an author, I want to edit a note with formulas in it exactly as I edit text, so that a formula never captures the cursor.
- Carried, not requested (A2-19): carried from the old plugin; no user request and no usage evidence. Keep or drop: K4 (section 11).
- Acceptance (A2-20): typing, deleting and selecting across a line that holds 3 formulas gives byte-identical file content with the plugin enabled and with it disabled, in Live Preview and in Source mode.
- Provenance: UP. Disposition: Keep. Evidence [I].

**INT-03 Keyboard and accessibility through Obsidian's own features**
As a keyboard or assistive-technology user, I want rollable text to be reachable and activatable with the keyboard, using the accessibility and keyboard-navigation features Obsidian offers. [USER]
- No labels are generated in the note text. DOM attributes on the clickable element (for example `role`, `tabindex` and an accessible name) are allowed for keyboard and screen-reader access, because they are not text in the note [A2-18, revision 11; the user's "use whatever Obsidian offers" is read to include them, [I]].
- Acceptance (A2-20): Obsidian's keyboard navigation reaches each rollable text, and Enter or Space activates it like a click [I: the key names are the usual convention, not a user request]; the accessible name of the element equals its visible text; the note text and the file are unchanged by the attributes. Whether a screen reader announces the notification is checked on a device [U].
- Consistency with RES-01 (Q23): a click or tap does not open the tray by default and does not focus its input [USER]. This holds for the partial-fill clicks too (`DC N plus`, cumulative percent chance), and the `+N bonus` fill (REC-12), where the user then has to select the input themselves (Q32, option A, decided in revision 9). Activation by keyboard behaves the same way, so a keyboard user stays at their place in the note [I: the user's answer covers a click; extending it to keyboard activation is my reading]. The tray and its input are reached through Obsidian's own navigation (the sidebar, the command palette, hotkeys). The result is announced through the notification only; making the notification and the tray readable to assistive technology is a design task that uses what Obsidian offers.
- Provenance: USR. Disposition: Redesign. Evidence [I] (no usage evidence; explicit request).

### 6.5 Dice tray and roll log (TRY)

**TRY-01 Roll a typed formula, with keep and drop notation**
As a DM or player, I want an input box in the tray where I type a formula with `kh`, `kl`, `dh`, `dl` and similar, so that I adjust a clicked formula for advantage, disadvantage or anything else. [USER]
- The tray is where the formula is adjusted; the plugin never reads note text for advantage.
- Today typing a non-dice or invalid formula is ignored silently [V]. Replacement feedback for an invalid typed formula is a design detail, not a user decision; it must at least not fail silently.
- Notation beyond `kh kl dh dl`, parentheses, `+ - * /` and the comparison operators is out of scope (accepted by the user; section 7). The typed input also accepts and translates `×` and `÷` (`×` to `*`, `÷` to `/`) and the sign look-alikes of REC-08, like a formula read from a note [USER, A2-04 and revision 11]. Acceptance: typing `2d6 × 10` rolls like `2d6 * 10`; typing `(8d8 + 16) ÷ 2` rolls like `(8d8 + 16) / 2`; typing `1d4−1` rolls like `1d4-1`.
- The input holds a partial formula that a click left in it (`1d20>=8+`, `1d100<=10*`, `1d20+8+`, REC-09, REC-05, REC-12) without evaluating it or showing an error until the user finishes it; whether the evaluator handles that is SPIKE-EVAL (section 10).
- Provenance: FC, USR. Disposition: Keep; Redesign the error feedback. Evidence [V].

**TRY-02 Roll history that survives restart**
As a DM, I want a list of recent rolls (formula, result, breakdown, time) that survives a restart and can be cleared, so that I can settle a dispute.
- Today newest first, 50 entries, persisted in `data.json`, cleared by a button [V].
- Carried, not requested (A2-19): the user did not ask for a history in this review; it is the old plugin's feature, and the 50 entries in the vault look like testing. Keep or drop: K1 (section 11).
- Acceptance (A2-20): after a restart of Obsidian the entries rolled before it are listed in the same order, newest first, with the same formula and result; the clear action leaves 0 entries; a partial-fill click adds none (REC-05, REC-09, REC-12). The 50-entry cap is the old plugin's value, not a decision [I].
- Provenance: FA. Disposition: Keep. Evidence [V].

**TRY-03 Reuse a past roll**
As a DM, I want to put a past formula back in the input, so that I can roll it again.
- Carried, not requested (A2-19): carried from the old plugin; no user request and no usage evidence. Keep or drop: K2 (section 11).
- Acceptance (A2-20): choosing a history entry leaves exactly that entry's formula in the tray input, does not roll, and does not change the history.
- Provenance: FA. Disposition: Keep. Evidence [V] for the feature; [I] for use.

**TRY-04 Receive a clicked formula**
As a player, I want a click on a note formula to put that formula in the tray input, ready to adjust and re-roll. [USER]
- Examples: `1d20+5`, `1d6>=5`, `1d20>=15`.
- For `DC N plus ...` and `DC N + ...` the tray input receives the partial formula `1d20>=N+` and the user types the rest (REC-09, Q22). For a cumulative percent chance (`a cumulative 20 percent chance`, `a 10 percent cumulative chance`) the tray input receives `1d100<=N*` and the user types the occurrence number (REC-05, Q26). For a `+N bonus` phrase the tray input receives `1d20+N+` and the user types the next value (REC-12, revision 11). The user taps into the tray and its input themselves in all three cases. The input is not focused on click, and the tray does not open by default; the user opens the tray and selects the input themselves, and types the missing number or bonus at the end [USER, Q23, Q32 option A]. No caret placement is asked of the plugin.
- Provenance: USR. Disposition: Redesign (new).

### 6.6 Platform and modes (ENV)

**ENV-01 Reading view and Live Preview**
As a player, I want formulas clickable in Reading view and Live Preview, and plain in Source mode.
- Acceptance (A2-20): each positive acceptance case of REC-01 to REC-12 gives the same clickable text in Reading view and in Live Preview; in Source mode 0 elements are clickable and the text is unchanged. How Live Preview marks the text is a design question (spike S2, section 10).
- Provenance: UP. Disposition: Keep. Evidence [V].

**ENV-02 Mobile and tablet are first-class**
As a player on a tablet or phone, I want every behaviour to work by touch, so that I can use the vault where I read it. [USER]
- Touch targets are large enough to tap. Acceptance (A2-20): a rollable text has a touch target of at least 44 by 44 CSS px [I: a common touch-target guideline, the user gave no figure; unsure of the right figure for inline text, which may need the line height instead]; every acceptance case in this document can be done with touch only; `manifest.json` keeps `isDesktopOnly` false.
- No information is hover-only (the tooltip breakdown is replaced by the tray and notification, RES-04).
- No desktop-only API (`isDesktopOnly` stays false; no Node or Electron APIs).
- The tray works on a tablet (a mobile workspace with a dice leaf exists, `workspace-mobile.json` [V]).
- Provenance: USR. Disposition: Redesign. Evidence [V] for the vault layout; [U] for runtime on a device.

---

## 7. Existing plugin capabilities with no observed use (not requirements)

These are capabilities of the old plugin or ideas from earlier drafts. They do not bind the replacement. Counts are for the vault scan unless noted. "0" means the pattern was searched in the whole `out/` vault (markdown, excluding `.obsidian`) and in the generator code, and not found. The user may promote any item to a requirement.

### 7.1 Syntax and notation

| Old capability | Evidence of non-use | First-draft ID (D1-) |
|---|---|---|
| `dice+:` and `dice-:` prefixes | 0 markers | D1-FRM-02 |
| ```` ```dice ```` fenced blocks | 0, and the plugin never supported them | D1-FRM-03 |
| `dice-mod:` | 0 (replaced by a command) | |
| Flag `\|none` | 0 | D1-PAR-04 |
| Flag `\|signed`, setting `signed` | 0 flags; setting at default (off) | D1-PAR-09 |
| Flags `\|round`, `\|noround`, `\|ceil`, `\|floor` | 0 | D1-PAR-08 |
| Flags `\|form`, `\|noform`, `\|paren`, setting "Show formula with results" | `form` 1 (in `Test.md`); the others 0 | D1-PAR-06, D1-PAR-07 |
| Flag `\|lookup=` | 0 | D1-PAR-10 |
| Flag `\|nodice` | removed by the user (was 48, no effect in the plugin) | D1-PAR-11 |
| Flag `\|noparens` | removed by the user (was 14) | D1-GEN-01 note |
| `\|check=N` and coin flip | 0 vault markers; source data has 4 `{@coinflip}` | |
| `\|check` as a D&D DC marker | 3 markers, all in `Test.md`. DC rolling is now a text-recognition requirement (REC-09), not a marker | D1-PAR-02 |
| Exploding dice (`!`, `!!`), rerolls (`r`), sort (`s`), unique (`u`) | 0 | D1-DIC-06 to D1-DIC-08 |
| Success-count conditions | 0 as a marker. Note that `1d6>=5` in the user's decisions is a pass/fail check (`succeeded` or `failed`), not a count (RES-03) | D1-DIC-09 |
| Percentile `d%` and `XdY%`, Fudge `dF`, stunt `1dS`, custom faces and ranges, exponent `^` | 0 | D1-DIC-02, D1-DIC-03, D1-DIC-10, D1-DIC-11 |
| Omitted counts and faces (`2d`, `d`) and the "Default face" setting | `2d+1` 1 marker in `Test.md`; the setting was changed to 6; not carried over (user: over-engineering) | D1-DIC-01, D1-SET-01 |
| Max and min markers (`is-max`, `is-min`) | no CSS uses them | D1-DIC-14 |
| Narrative dice, Dataview fields, tag rollers (removed from the fork) | 0 | D1-DIC-12 |
| Advantage and disadvantage text recognition | not wanted [USER]; the tray handles it (TRY-01) | D1-DIC-04, old REC-06 |
| Frontmatter parsing, block-id parsing, formula shapes starting with `^` | not wanted [USER] (PE-05) | |
| Rounding settings (`round`, `Normal`), "modifier-calculation exception" | unused and over-engineered [USER]; rounding works as normal | old RES-06 |
| Carry-over of changed settings (`defaultFace`, `round`, `displayFormulaAfter`) | dropped [USER] | r2-Q14 |
| Compatibility with old `dice:` marker syntax | not wanted [USER]; the plugin reads plain text only and hand-authored markers are fixed by hand | old CMP-01 |
| Cryptographic randomness for tables vs `Math.random()` for dice | not a usage question | D1-DIC-13 |

### 7.2 Rollers other than dice and tables

| Old capability | Evidence of non-use | First-draft ID (D1-) |
|---|---|---|
| Section roller (`[[Note]]`) and block-type filters | 0 | D1-SEC-01, D1-SEC-02 |
| Line roller (`\|line`) | 0 | D1-LIN-01 |
| Column selection (`\|Header`) | 0 | D1-TBL-04 |
| Count prefix (`3[[..]]`, `1d4+1[[..]]`) | 0 | D1-TBL-03 |
| Bare `^block` roller (same note) | 0 | D1-TBL-02 |
| Markdown-link form `[text](Note)` | 0 | D1-SEC-05 |
| Embedded display and copy-button settings | both at default (on); no section or line rollers to apply them to | D1-SEC-03, D1-SEC-04, D1-SET-08, D1-SET-09 |
| Source-change warning icon on tables | no evidence | D1-TBL-08 |
| 2D table roll (`\|xy`), list rollers | 0 markers use them | D1-TBL-06 |
| Nested rollers inside table cells | the vault has 2,757 table rows whose first cell is a number and that contain a marker (for example `creature/Ankheg.md:88`). Not a table feature any more: a formula in a cell is an ordinary clickable formula (TBL-01, REC-11) | D1-TBL-07 |

### 7.3 Interaction, commands, API

| Old capability | Evidence of non-use | First-draft ID (D1-) |
|---|---|---|
| Alt-click to reset, Ctrl-click to show the formula | no way to detect use; no hotkeys; not asked for | D1-INT-02 |
| "Apply dice rolls permanently" command | no way to detect use; no hotkey; not asked for | D1-CMD-02 |
| "Re-roll Dice" command | no way to detect use; no hotkey | D1-INT-04, D1-CMD-01 |
| Click-to-open source note on section and table results | not asked for | D1-INT-07 |
| Copy a dice result | not asked for | D1-INT-06 |
| `window.DiceRoller`, `getRoller`, `parseDice`, `registerSource`, the events `new-result`, `loaded`, `unloaded` | 0 notes reference them; no other enabled vault plugin does; no sibling plugin repo does. Table lookups have moved to a separate plugin (7.4), so the question whether this plugin must tell that plugin about rolls is decided: no interface now (7.4, Q25 option A) | D1-API-01 to D1-API-05 |
| Plugin id `obsidian-dice-roller` compatibility | 0 references found | D1-API-05 |
| Fantasy Statblocks (`STATBLOCK_RENDERER`) | the plugin is not in the vault's plugin list | D1-FRM-06 |
| Log grouping by day and collapsible groups, per-entry tooltips | no evidence of use | D1-TRY-03, D1-TRY-05 |
| Removed tray buttons (d20 set, advantage buttons, saved formulas) | the tray ignores these today; 0 asks | D1-TRY-02, D1-TRY-06 |
| Ribbon icon for the tray | all ribbon items are hidden in this vault | D1-TRY-01 |
| Settings: "Show lookup table roll" (dead), `position`, `defaultRoll` | dead in code | D1-SET-07 |
| Second generator `ttrpg-convert-cli` (`useDiceRoller`) | out of scope [USER] | r2-Q12 |

### 7.4 Explicit exclusions and decisions with no requirement (revisions 5 to 7)

| Item | Decision | Source | Evidence |
|---|---|---|---|
| Table and list lookups: roll a table from a note, section or link (`[[Note#^id]]`), pick the result row, read it from the table, nested replacement in the picked row, roll log entry for a table result, source-change warning | Out of scope. They belong to a separate plugin (not designed here). This plugin only rolls a formula in a table cell, header or body (TBL-01). Analysis kept in section 12 for the other plugin's author. | USER (Q12) | 1,928 roll references in 1,465 notes (83 hand-authored in 4 `_templates` notes); no printed-book form for a cross-note roll |
| Maximum stack size for notifications | None. The user can stack as many as they like | USER (Q15a) | RES-07 |
| Custom notification position or behaviour | None. Obsidian's default is preferred | USER (Q15b) | RES-07 |
| Handling a notification hard cap | Not needed. Address only if it ever happens | USER (Q15c) | RES-07 |
| Localisation and non-English cue words | Deferred. English only; add localisation once a practical example exists | USER (Q17) | no non-English labels found in the text scanned [I, not scanned for other languages] |
| Minimum spacing between rolls; confirmation step for accidental taps | Not needed | USER (Q19) | INT-01 |
| An interface or event that tells another plugin about rolls (roll event, `window.DiceRoller` replacement) | None now. The table plugin's author adds one when it exists and needs it | USER (Q25, option A) | 0 users of the old API (7.3) |
| Support for hand-authored character sheet table layouts (skill tables, Saving Throws rows with a tick, `Acrobatics \| DEX \| +2`) | None. The user rewrites the sheets to the expected format | USER (Q24) | `character/Grut Backup.md:50-68` and following |
| Opening the tray, or focusing its input, as a side effect of a click | The tray does not open by default and its input is not focused on click, for any click including the `DC N plus`, cumulative percent chance and `+N bonus` partial fills. No setting to change this is required now. No caret placement either: the user selects the input and types (Q32, option A) | USER (Q11, Q23, Q32) | RES-01 |

---

## 8. What the fork removed or changed versus upstream

| Upstream feature | Fork status | Evidence |
|---|---|---|
| 3D graphical dice and related settings | Removed | CHANGELOG; flag stripping only [V] |
| Dataview inline fields | Removed (lexer remnants) | `Lexer.setInlineFields` unused [V] |
| Tag rollers and settings | Removed (lexer remnants) | `loadSettings` cleanup [V] |
| Saved formulas and "+" save button | Removed | CHANGELOG [V] |
| Genesys/SWRPG narrative dice | Removed | commit `067dfe5` [V] |
| `dice-mod:` inline syntax | Replaced by a command | commit `e26d056` [V] |
| `dice+:`/`dice-:` result persistence | Gone; prefixes still accepted | `processor.ts` [V] |
| Tray: d20 buttons, advantage buttons, modifier entry, saved formulas | Replaced by a simpler tray | `view/view.ts` [V] |
| Dice icon next to results | Removed (link-styled) | `settings.types.ts` [V] |
| (new) `check`, `mod` and the Modifier display | Fork-added | commit `c6625a4` [V] |
| (new) bare `^block-id` roller | Fork-added | commit `f043b4e` [V] |
| (new) persisted roll log | Fork-added | commits `ea7b124`, `95ded28` [V] |

---

## 9. Coverage checklist

Tick at cutover. "Req" lists the IDs that must be met, or explicitly dropped. Section 7 items are not on this list unless promoted. Retired IDs (REC-06, RES-06, CMP-01, TBL-02, TBL-03) are listed after the table for reference only; they are not tickable.

| Done | Outcome | Req | Disposition |
|---|---|---|---|
| [ ] | Notes read like the printed book with the plugin off | PE-01 | Redesign |
| [ ] | Plugin on makes ordinary text clickable, no content change | PE-02 | Redesign |
| [ ] | The text's own words decide how a number rolls | PE-03 | Redesign |
| [ ] | Recognition needs no particular markup, prefix or line position | PE-07 | Redesign |
| [ ] | Where words alone cannot separate a roll from a look-alike, the simple rule wins and accepts false positives (explicit exclusions stay) | PE-08 | Keep (principle) |
| [ ] | Unrecognised or unparseable text stays plain; one bad formula never blocks others | PE-04, REC-07 | Redesign |
| [ ] | Frontmatter, block ids and `^` shapes are ignored | PE-05 | Keep |
| [ ] | Dice expressions in prose are rollable | REC-01 | Keep |
| [ ] | Attack, save and skill bonuses roll d20 + bonus; `Save` and `Mod` table rows roll by their row label (the PE-07 exception); the shape `\d+ \([+-]\d+\)` rolls its signed number: `20 (+10)` (initiative) and `15 (+2)` (ability score) both roll `1d20+N`, the leading number never rolls (Q34, supersedes Q27); about 2,700 initiative lines and about 80 other uses (scan 2026-12-13); every `+` or `-` in these cues also accepts U+2212, U+2013 and the other look-alikes of REC-08, normalised to ASCII (revision 11) | REC-02 | Redesign |
| [ ] | `135 (15d12 + 75)` keeps its text, only `15d12 + 75` is rollable | REC-03 | Redesign |
| [ ] | Recharge click: tray gets `1d6>=N`, shows d6 | REC-04 | Redesign |
| [ ] | `N percent chance`, `N% chance` and `N percent likely` click: tray gets `1d100<=N` and rolls; with the word `cumulative` before the number or between `percent` and `chance`, the tray input gets `1d100<=N*`, nothing rolls, a notification shows, and the user selects the input and types the occurrence number (Q32, option A); a bare `N percent` stays plain | REC-05 | Redesign |
| [ ] | `×`, `÷`, `/` handled in notes and in typed tray input; sign look-alikes (U+2212, U+2013 and the rest of the REC-08 set [I]) read as `+` and `-`; a formula's numbers read correctly with any common thousands separator, without knowing which one the vault uses; a plain space is a separator only in a number after an operator (`1d6 100 gp gems` stays `1d6`) | REC-08 | Redesign |
| [ ] | DC click: tray gets `1d20>=N`, shows d20; `DC N plus` and `DC N + ` fill the tray input with `1d20>=N+`, show a notification, do not roll; the user selects the input and types the bonus (Q32, option A) | REC-09 | Redesign |
| [ ] | Every `+N bonus` click (including `bonus to ...`, `per`, `for`, `on`; Q35 option C, PE-08) fills the tray input with `1d20+N+`, nothing rolls, a notification shows, the tray stays closed and the input unfocused (the user taps into the input and types the next value); `+N bonus to hit` keeps rolling at once | REC-12 | Redesign (new) |
| [ ] | Formula boundaries (cases a to k): a number with a unit is inside when it is the right operand joining it to a dice term, with the unit word outside (`(1d6 + 1) × 10 gp`, `1d10 × 10 hours`), and outside when it starts the run (`90 lb. + 2d12 × (1d4)` clicks `2d12 × (1d4)`) or has no dice term near it (`5 ft. × 7 ft.`, `2 × your proficiency`); a comma or period between a digit and exactly three digits is a separator, any other is a boundary; units and unrelated words stay outside; a formula never spans table cells; several formulas in one cell are each separately clickable, split by any word or punctuation that is not an operator (Q33) | REC-10 | Redesign |
| [ ] | Recognition applies in headings and table cells (header and body), not link text or code | REC-11 | Redesign |
| [ ] | A dice formula in any table cell, header or body, rolls a number; a formula never spans cells, and a cell may hold more than one formula, each rolling on its own (Q33, superseding the "one formula per cell" reading of Q30); no row lookup | TBL-01 | Redesign (reduced scope) |
| [ ] | Click populates the tray and shows a notification; the tray does not open by default and its input is not focused on click | RES-01 | Redesign |
| [ ] | Printed text never changes | RES-02 | Redesign |
| [ ] | Check roll: tray shows formula and rolled comparison (`1d6>=5`, `4>=5`); notification shows total and `failed` or `succeeded` (`4 - failed`, `7 - succeeded`), decided by the comparison direction (`>=` succeeds at or above the target, `<=` at or below) | RES-03 | Redesign |
| [ ] | Step-by-step calculation, dropped dice struck through, first 5 dice plus `...`, a tap or click on the line shows all dice, total from all dice | RES-04 | Redesign |
| [ ] | Link-style look that follows theme and snippets | RES-05 | Keep (carried, not requested; keep or drop K5) |
| [ ] | Notification dismissal setting (seconds, 0 = click; default 5); notifications stack with no maximum | RES-07 | Redesign |
| [ ] | Click or tap to roll and re-roll (the scroll, drag and selection-end points are carried, not requested; keep or drop K3) | INT-01 | Keep |
| [ ] | Editing text is unaffected | INT-02 | Keep (carried, not requested; keep or drop K4) |
| [ ] | Keyboard and accessibility via Obsidian features; activation does not move focus into the tray | INT-03 | Redesign |
| [ ] | Tray: type a formula with `kh kl dh dl`; typed `×` and `÷` are translated like in notes | TRY-01 | Keep, Redesign feedback |
| [ ] | Persisted roll history, clearable | TRY-02 | Keep (carried, not requested; keep or drop K1) |
| [ ] | Reuse a past formula | TRY-03 | Keep (carried, not requested; keep or drop K2) |
| [ ] | Clicked formula lands in the tray input (and, for `DC N plus ...`, a cumulative percent chance and a `+N bonus`, a partial formula), without focus | TRY-04 | Redesign |
| [ ] | Reading view and Live Preview; plain in Source mode | ENV-01 | Keep |
| [ ] | Tablet and phone: touch, no hover-only, no desktop-only API | PE-06, ENV-02 | Redesign |

Retired, not tickable (reference only): REC-06 (advantage, handled in the tray, TRY-01); RES-06 (rounding); CMP-01 (old-marker compatibility); TBL-02 and TBL-03 (tables from other notes and rolled table rows, moved to a separate plugin, 7.4).

---

## 10. Technical constraints handed to design (not user stories)

These are constraints the design must respect. They are pointers to the stories and decisions above, not an architecture; no architecture is proposed here. Design is the next step.

- Progressive enhancement (PE-01 to PE-05): notes are plain text that reads like the book without the plugin; the plugin only adds convenience; unrecognised or unparseable text stays plain.
- Formatting independence (PE-07): recognition keys on words and number shapes, not on blockquote prefixes, line positions or bold, italic, heading or list formatting. The one decided exception is the `Save` and `Mod` table row label (Q21).
- Mobile and tablet first (PE-06, ENV-02): everything works by touch, nothing is hover-only, no desktop-only API (`isDesktopOnly` stays false).
- Accessibility (INT-03): use the keyboard and accessibility features Obsidian offers; no labels in the note text; activating a rollable text does not open the tray by default and does not focus its input (RES-01).
- Thousands separators (REC-08): numbers in a formula are read correctly with any common separator, with no setting that names the vault's separator.
- Notes never change (RES-02): results go to the tray and notifications only.

Progressive enhancement is the technical form of section 2. Facts from the scan that bear on it:

- The generator can write plain book text for the tag handlers checked (3.3) [V, code read]. Its switch setting and the vault's current output mode are not part of this analysis.
- The current plugin cannot see plain text at all: it only processes inline code spans that start with `dice` and a table cell header that starts with `dice:`. [V]
- A recogniser working on plain text needs cue words (3.4). Bare signed numbers are ambiguous (3.5). Frontmatter, block ids and `^` shapes are excluded by decision.
- With plain text there are no flags, so the `\|` escaping inside tables (16,249 escaped `|mod` markers in the baseline) disappears.
- The generator can write a configurable thousands separator inside formulas (default thin space U+2009, `fivetools_md/config.py:1186`) [V, code read]; the plugin reads any common separator without being told (REC-08).
- Hand-authored text, `Test.md` and `_templates` are not generated [I]; the user fixes the hand-authored markers by hand (scan 2026-12-13: the literal `` `dice: `` has 236 matches on 148 lines in 32 notes; the `campaign/` and `table/` notes are included, origin not traced [U]) and rewrites the hand-authored character sheet tables to the expected format (Q24).
- Atlas VTT is an external reference only (spike S9 below). This document says nothing about whether it is installed or enabled, because the user enables and disables it during testing.

### 10.1 Spikes handed to design (revision 11)

These are technical questions with a success test. They are constraints and spikes, not an architecture; no implementation is proposed here. The list S1 to S9 is the one proposed in the second audit (`dice-roller-requirements-audit-2.md`, Part 2), recorded as the hand-over spike list. SPIKE-EVAL is S3 and is named because requested behaviours depend on it.

**SPIKE-EVAL (S3): evaluator precedence for partial fills (A2-17, promoted from an [U] note).**
- Question: does the tray's evaluator read a comparison against the whole arithmetic expression on its right, and does it accept an unfinished expression that ends with an operator?
- Expected result 1: `1d20>=8+5` evaluates as `1d20 >= 13` (the comparison last). Expected result 2: `1d100<=10*2` evaluates as `1d100 <= 20`. Completion check: the unfinished text `1d20+8+` is accepted in the input without an error, and after the user types `5`, `1d20+8+5` evaluates as `1d20+13`.
- Why it matters: the `DC N plus` fill (REC-09), the cumulative percent chance fill (REC-05) and the `+N bonus` fill (REC-12) all put exactly these unfinished formulas in the tray. If the evaluator reads `1d20>=8+5` as `(1d20>=8)+5`, those three requirements do not work as specified and need a new decision. It is not on the "does not block review" list.
- Success test: seeded random results for the three formulas above match a hand calculation, and the existing lexer's comparison precedence against `+` and `*` is stated from a test run, not from reading.

| Spike | Question | Success test |
|---|---|---|
| S1 recognition in Reading mode across inline elements | Can plain text be recognised when a cue crosses emphasis, links and wikilink display text (`***Club*** Melee Weapon Attack: +4`, `*Melee Weapon Attack*: +9`, `[[ability/Dexterity\|Dexterity]] +5`) and wrapped without altering the text? | The block's text content is identical with and without the plugin (PE-01, RES-02); the REC-02, REC-10 and PE-07 cases give the expected clickable text; link text, code and headings follow REC-11; the `Save` and `Mod` row label is readable in a rendered table. Whether the post-processor runs per section or per block for callouts and tables is checked on the real vault [U] |
| S2 recognition in Live Preview | Can a recognised range be marked in the editor without changing the document, excluding code, links, frontmatter and block ids, and surviving the caret entering it, inside tables and callouts? | The file is byte-identical after clicking and editing; the positive cases are clickable; Source mode stays plain (ENV-01). How Live Preview renders table cells and callouts is the most likely gap [U] |
| S3 evaluator and trace | SPIKE-EVAL above, plus: can the evaluator produce the four tray lines (formula, dice listed, dice summed, total) with the first-5-dice rule and strike-through for dropped dice? | Seeded results match a hand calculation for `15d12 + 75` and `2d20kh+5`; `×`, `÷`, the sign look-alikes and the thousands separators of REC-08 evaluate as specified |
| S4 Notice behaviour | Do notifications stack, dismiss on click, and stay until clicked for a duration of `0`? | Three fast rolls show three notices; a duration of 0 stays until clicked; the default of 5 seconds dismisses; checked on a desktop and a tablet. Community plugin pages corroborate the `0` behaviour but are not the API reference [U] |
| S5 tray populate without focus | Can the tray input be filled while the tray is closed, hidden or collapsed, without revealing it or taking focus? | After a click, the sidebar state and the keyboard focus are unchanged and the input holds the formula when the user opens the tray (RES-01). Where the formula waits when no tray view exists is a design question [U]. Also the tap on the dice-listed line (Q29) and the strike-through rendering |
| S6 touch and caret | What does a tap on a formula do in Live Preview and in Reading mode (caret placement, following a link)? | A tap rolls once without moving the caret or selecting text; a scroll does not roll (INT-01); checked on a tablet [U] |
| S7 accessibility surface | Which keyboard and screen-reader features does Obsidian offer for non-link elements, and are `role`, `tabindex` and an accessible name allowed? | Keyboard navigation reaches and activates each formula (INT-03); the accessible name equals the visible text; the note file is unchanged |
| S8 performance | What does the recogniser cost on the largest notes and on a tablet-class device? | Opening the largest book chapter and the most table-heavy notes adds no perceptible delay; the figure is the user's to set [U]; the largest note is found by a read-only file-size sort |
| S9 reference plugin review | How does another plugin (Atlas VTT, an external reference only) detect and wrap plain die text? | A short written comparison of the approach. Reference only, no code reuse: the second audit reports that its licence is AGPL-3.0-only, which is a constraint on a plugin with a different licence [U: not re-checked here] |

---

## 11. Open questions for the user

Q1 to Q35 were answered by the user or superseded; their IDs are retired and recorded in the ledger (1.3). Q32 and Q33 were answered in revision 9, Q34 in revision 10 and Q35 in revision 11. No question is open.

**Q35 (answered in revision 11, option C): which `+N bonus` phrases fill the tray with `1d20+N+`?** Every `+N bonus`, including `bonus to ...`, `per`, `for` and `on`; `+N bonus to hit` still rolls at once as `+N to hit`. The user's reason: it is simpler, false positives are not destructive (they only allow extra dice rolls) and false negatives impede usability. This became the principle PE-08. Counts, examples and the rejected options A and B are in REC-12 and the ledger (1.3).




**Candidate list for the user to confirm (not changed, PE-08).** These rules exclude look-alikes by a more complex rule and were not explicit user decisions. Each may create false negatives; the user may keep it, or replace it with a simpler rule that accepts false positives:
- C1: `Attack:` rolls only when a signed number follows (REC-02, 3.4.1 refinement 1); 48 uses such as `Attack: Bonus equals your spell attack modifier` are excluded.
- C2: the cumulative partial fill triggers only for the two placements of `cumulative` (directly before the number, or between `percent` and `chance`), and `noncumulative` rolls at once (REC-05); any other use of the word in the sentence is ignored.
- C3: the sign look-alike set leaves out the em dash U+2014 and the horizontal bar U+2015 (REC-08), and a dash directly after a letter or digit that is not an operator between two operands is not read as a sign.
- C4: the ability or skill cue is limited to the 6 abilities and 18 skills by name (3.4.1); other names followed by a signed number do not roll.
- C5: `N% likely` rolls by symmetry with `N% chance` (REC-05), and a plain-space separator is only read after an operator (Q28, accepted by the user as the document's proposal); the notification wording for each case is a design detail.

**Keep or drop lines (A2-19, not blocking).** These requirements were carried from the old plugin or inferred; the user did not request them in this review. Each stays on the checklist as Keep until the user says drop. K1: TRY-02 roll history that survives restart. K2: TRY-03 reuse a past roll. K3: INT-01 click, re-roll, scroll, drag and selection-end points. K4: INT-02 editing text is unaffected. K5: RES-05 look follows the theme.

Q34 (the cue for the initiative bonus) was answered in revision 10: `+2` in `15 (+2)` rolls, which reverses Q27 for the shape `\d+ \([+-]\d+\)` wherever it appears (ledger, 1.3; REC-02; 3.4 row 4; 3.5). No new question arose from the answer.

Not raised (design details, labelled [I] in place): the notification wording for the three partial fills (`DC N plus`, cumulative percent chance, `+N bonus`) and whether it follows the dismissal setting (RES-07, REC-09, REC-05, REC-12); the exact enumeration of "any other common" separator (REC-08); whether the full dice list of RES-04 expands in place and collapses on a second tap.

Review status: ready for review (2026-12-13), revision 11, no open questions. Q35 is answered (option C). The evaluator precedence for `1d20>=8+5`, `1d100<=10*2` and `1d20+8+` is the named spike SPIKE-EVAL (10.1), not an open question. Items labelled [I] or [U] in place, the keep or drop lines K1 to K5 and the candidate list C1 to C5 are for the user to confirm and do not block review.

---

## 12. Reference for the separate table plugin (Q12, decided in revision 5)

Decision: table and list lookups are removed from this plugin and go to a separate plugin. This section is no longer a decision analysis. It is kept as reference material for whoever designs the table plugin, and none of it is a requirement of the dice roller. The only table behaviour left here is TBL-01. 12.3 and 12.4 were written before the decision; their recommendation about a seam was decided in revision 6 (Q25, option A): no interface now. Sources: `src/rollers/table/table.ts`, `src/utils/constants.ts`, `src/rollers/roller.ts`, `src/main.ts` (all read in full or in the relevant parts) and the vault scan of 3.1 and below.

### 12.1 What table lookup functionality exists today

Verified from code [V] unless marked:

| Capability | Where | Notes |
|---|---|---|
| Roll a table or list by reference `[[Note#^block-id]]` (also `[text](Note#^id)` and bare `^id`) | `constants.ts` `TABLE_REGEX`, `BARE_BLOCK_REGEX`; `table.ts` `getPath` | Reads the block from the target note through the metadata cache and the file. Throws "Could not read file cache" if the block id is missing. |
| Dice-column lookup table | `table.ts` `getOptions` | If the first header cell contains `dice:<formula>`, the formula is rolled and the row whose range contains the result is selected. Range cell is parsed by `(\d+)(?:[^\d]+?(\d+))?`, so any separator between two numbers works (`-`, `–`). |
| Random row (no dice header) and list items | `table.ts` `getOptions` and `getResult` | Uniform random choice among rows or list items. |
| Result display | `table.ts` `build` | The picked row is rendered as Markdown into a result span, so links in it work. A tooltip shows the trace (for example `1d20 --> [14]`). |
| Nested formulas in the picked row | `table.ts` `getSubResult` | Any `` `dice:...` `` marker in the picked cell is rolled and replaced by its result. |
| Result logged | `table.ts` `roll` triggers `new-result`; `main.ts` subscribes and calls `rollLog.add` [V] | Whether a table entry reads sensibly in the tray log was not checked [U]. |
| Not used in the vault (0 each) | | Column selection `\|Header`, 2D `\|xy`, count prefix `3[[..]]`, `\|lookup=`, section and line rollers, bare `^block` roller, source-change warning icon. |
| Not a feature | | Clicking the header die; highlighting the picked row; linking a roll to a row. None of these exist today. The header cell `dice: d20` is plain text; the roll is started only by the `` `dice:[[Page#^id]]` `` marker above the table. |
| Tray | `view/view.ts` | The tray does not roll tables [V, first revision]. |

Two behaviours in the old code matter if the logic is copied [V by code read, not run]:

- Only the second column is returned. `getOptions` splits each row and keeps `[range, option]`, so a table with three or more columns (`| dice: d20 | Mishap | Repair DC |`) returns only the second cell. Vault: 124 such header cells in 116 notes, for example `book/Baldurs Gate Descent Into Avernus/Appendix B - Infernal War Machines.md:145`.
- A range ending in `00` never matches. `97-00` parses as 97 to 0, so rolls of 97 to 100 select nothing. Vault: `00`-ending ranges in 173 notes, for example `facility/Gaming Hall.md:33` (`96–00`) and `deck/Deck of Many Things/Deck of Many Things.md:73` (`97-00`).

### 12.2 What the vault and generator actually use

| Item | Count | Real example |
|---|---|---|
| Tables with a dice header | 2,185 first-column header cells in 1,608 notes (scan 2026-12-13, the strict pattern in 6.2.1). The revision 3 breakdown (`dN` 1,647; `NdN` 550; `dice:NdN` 30; 1 with a trailing space; 2,228 in 1,624 notes) used another method and is kept for the shape split only | `deity/Thassa.md:102`: `\| dice: d6 \| Circumstance \|` with 6 rows and `^thassas-favor` below |
| Roll references (`` `dice:[[Note#^id]]` ``) | 1,928 in 1,465 notes | `deity/Thassa.md:100`: `` `dice:[[deity/Thassa#^thassas-favor]]` `` placed above its own table (generated, points at the same note) |
| Hand-authored cross-note rolls | 83 in 4 `_templates` notes, targeting 13 `_templates/_ref/*.md` tables (all contain `dice:` headers) | `_templates/Random Character Concept.md:1`: `` `dice:[[Adjectives#^character]]` `dice:[[Character Species#^species]]` ... `` ; `_templates/Random Tavern.md:5`: `` `dice:[[Prepositions#^tavern]]` `dice:[[Adjectives#^tavern]]` `dice:[[Nouns#^tavern]]` `` |
| A hand-authored lookup table | the 13 `_ref` notes | `_templates/_ref/Prepositions.md`: `\| dice: 1d50 \| Result \|` with rows `1-45` and `46-50` and `^tavern` |
| Tables with formulas inside the result row | 2,757 rows | `creature/Ankheg.md:88`: `\| 3 \| A cluster of `` `dice:...` ``...`; `creature/Clockwork Iron Cobra.md:123`: `\| 1 \| **Faulty Sensors.** Roll a `` `dice:...` ``` |
| Tables with 3 or more columns | 124 headers in 116 notes | `book/Boos Astral Menagerie/Introduction.md:86`: `\| dice: d100 \| Wildspace Encounter \| Attitude Roll \|` |
| Ranges ending in `00` | 173 notes | `facility/Gaming Hall.md:33` |
| Tables with no dice header or lists rolled by reference | none found among the references (not checked for every block) [U] | |

So the vault does use table lookups through this plugin, on a large scale, but almost entirely in one simple shape: a `dice:` header, a range column, one roll line. The cross-note case (83 rolls) is the only use that has no printed-book form.

In the plain text form [I]: there is no roll line and no `dice:` prefix. The header becomes `| d6 | Circumstance |` (a bare die). The block id `^thassas-favor` remains.

### 12.3 What moving it out would mean

What would still work in the dice plugin alone:

- Clicking a bare die in a header (`d6`, `d20`, `2d6`) is just a dice expression (REC-01): the tray gets `d6`, the notification shows `4`. The reader finds the row by eye.
- Every formula inside a result row (2,757 rows) is ordinary clickable text in the note, so nested rolls need no table logic.
- The tray, history and notifications are independent of tables.

What would be lost or re-implemented at the seam. This table was written before Q25. Under Q25 option A the dice plugin exposes nothing, so the "Needs in a split" column describes what the separate table plugin would have to do on its own, or what a later decision could add; none of it is a requirement of the dice plugin:

| Capability | Today | Needs in a split (for the table plugin; no dice-plugin requirement, Q25 option A) |
|---|---|---|
| Header die click picks the row | not a feature today (the roll line does it) | The table plugin would detect the header itself. Listening for a roll made on the header would need an event from the dice plugin, which Q25 decided not to add now. |
| Tray rolls a formula, then a table plugin uses the number | not a feature today | Would need the dice plugin to expose the result of a click (an event or an API). Not added now (Q25 option A); the old roller API has 0 users (section 7.3). |
| Result shown in tray and notification | today shown inline in the note | The table plugin needs its own display or must hand the picked row text to the dice plugin's notification. |
| Row picked and linked to the roll | not a feature | A new capability: highlight the row (the note text stays unchanged by RES-02) or show it in the notification. |
| Cross-note rolls `[[Adjectives#^character]]` (83) | marker syntax | A marker or command is unavoidable: there is no printed-book form. This is the PE-01 conflict. A separate plugin can accept a marker without breaking the dice plugin's principle. |
| `00`-ending ranges and three-column tables | broken or lossy today | Must be handled in the new code (173 notes and 116 notes). |
| Nested formulas replaced inside a picked row | rolled by the plugin | Not needed if the row is shown as text and its formulas are clickable. Needed only if the table plugin composes a result string. |
| Roll log entry for a table roll | automatic (`new-result`) | The table plugin must send its own entry, or the log shows only the die. |
| Installing and updating two plugins on a tablet | one plugin | Two plugins, two settings, one more thing to disable on mobile. |

Requirements affected, after the decision: TBL-01 (kept, reduced), TBL-02 and TBL-03 (retired), REC-01 (the header die is a dice expression), RES-01 and RES-07 (unchanged), TRY-02 (the log holds only the die roll), TRY-04 (a header click populates the tray, like any formula), ENV-02 (two plugins on a tablet is the other plugin's cost), and section 7.3 (no API is required: Q25 was answered A, no interface now).

### 12.4 Pre-decision recommendation, kept for the record (superseded; the seam was decided in Q25)

The user chose the split (Q12) and then chose no interface now (Q25, option A). The text below is the pre-decision analysis; its seam recommendation (a small roll event) was not adopted for now. Reasoning at the time:

1. The old table code is the only part of the plugin that cannot follow PE-01. A cross-note roll needs a marker or a command. A separate plugin can carry that exception without weakening the dice plugin's "text stays text" rule.
2. The old code is already small, used in one shape, and has two known defects (`00` ranges, three-column tables). It would be rewritten anyway rather than copied.
3. The part of table rolling that fits progressive enhancement, clicking the die in a table header, is already covered by the dice plugin's generic dice recognition. With plain text, a header die click gives the number with no table code at all.
4. The seam is one thing: the dice plugin tells other plugins "a formula was rolled, with this result, from this element". That is a small contract, and it is the only addition to the dice plugin. It also keeps the dice plugin free of table, file-reading and block-id logic.

What I would not do: split without the seam, because the user would then lose the row pick (today the roll line gives it). The alternative is to keep tables in the dice plugin: it avoids the seam, but the dice plugin keeps file reading, block ids and markers, which is the scope creep that started this project.

A cost to weigh: two plugins on a tablet, and the cross-note templates (83 rolls, 4 notes) become a table-plugin feature that needs its own marker or command. If the cross-note templates are not important to you, dropping TBL-02 and keeping only "click the die, find the row yourself" would remove the need for a table plugin at all; the 1,928 generated roll lines would simply not exist in the plain text form. That is the lowest-cost option and loses only the automatic row pick.

Not verified: how a plugin can read another plugin's click event (an Obsidian workspace event or a plain DOM event) was not researched; the cost estimate of a table plugin is not measured.

---

## 13. Conclusions and not-verified list

1. Treat results display as an outcome redesign: the text never changes, the tray and a notification carry the result (RES-01 to RES-04, RES-07). This resolves observations 1 to 3 without a per-roll marker.
2. The cutover surface is small and concrete: hand-fix the leftover markers (236 matches on 148 lines in 32 notes, scan 2026-12-13), and the converter fixes. Most of the old plugin's feature list (section 7) is unused.
3. Plain-text recognition is cue-based. The keyword list is in 3.4; the hard case is bare signed numbers (3.5, accepted; the `Save` and `Mod` rows use the row label as the cue, Q21 Option A; hand-authored sheet tables are rewritten by the user, Q24), because the same `+5` is a roll in a statblock row and a plain value in a `Proficiency Bonus` line or an item name.
4. Fix-worthy defects in the current plugin if it stays in use during the transition: `return` vs `continue` in `processor.ts` (REC-07); hidden-roll leak through the tooltip (M1); icon shown on `|none` and `|text()` (M2); `00` ranges and three-column tables in the table roller (section 12.1; only relevant while the old plugin is in use, since table lookups are out of scope for the replacement).
5. Test coverage today is thin (tokeniser, check icon, log formatting, settings). Use the acceptance criteria above as the first test list.

Not verified:

- Anything about runtime behaviour: no code was run and Obsidian was not available (M4 and all [I] items).
- Counts described as "plain-mode equivalent" (revision 4 and earlier) come from marker positions, not from a plain text scan; revision 9 to 11 counts are dated scans with the pattern named.
- Whether the roll log entries are testing or play: inferred from matching `Test.md`.
- How another plugin (Atlas VTT, external reference only) detects formulas in note text: spike S9.
- The two table-roller defects in 12.1 come from reading the code, not from running it.
- The bare-signed classification in 3.5 is heuristic (text before and after the number); counts per class are exact for the patterns used, but class boundaries (for example "other signed numbers", about 650) are not audited line by line. Years and version numbers were not scanned for separately.
- The `.worktrees` checkouts and the second vault `fivetools-out` were not scanned.
- Whether the roll commands, Alt-click and Ctrl-click are used: no trace exists in notes or settings.
- The 5etools tag counts below cover all source data, not only the sources included in this vault: `{@dc}` 16,218; `{@damage}` 15,213; `{@dice}` 12,293; `{@hit}` 6,522; `{@recharge}` 846; `{@chance}` 418; `{@scaledamage}` 181; `{@scaledice}` 16; `{@d20}` 10; `{@coinflip}` 4; `{@autodice}` 1.

### Evidence index

- Plugin: `src/processor/processor.ts`, `src/processor/live-preview.ts`, `src/api/api.ts`, `src/lexer/lexer.ts`, `src/rollers/dice/stack.ts`, `src/rollers/table/table.ts`, `src/rollers/roller.ts`, `src/utils/constants.ts`, `src/utils/icons.ts`, `src/view/view.ts`, `src/settings/*`, `src/main.ts`, `styles.css`, `test/**`; git commits `c6625a4`, `e2c2dd6`, `7e29ea1`, `e26d056`, `067dfe5`, `f043b4e`.
- Vault scans (revision 5, read-only `rg` and PowerShell on `fivetools-md/out/**/*.md`): `DC N` add-ons (3.4.2), table headers and table-body formulas (6.2.1).
- Vault scans (earlier revision): `fivetools-md/out/**/*.md` (marker tallies, flag tallies, formula shapes, plain-text patterns, bare signed numbers, `×`/`÷`/thousands separators, `DC`, recharge, percent, table headers, ranges, nested formulas). Earlier revisions: `out/.obsidian/plugins/dice-roller-lite/data.json`, `community-plugins.json`, `workspace.json`, `workspace-mobile.json`, `hotkeys.json`, `snippets/Dice Roller.css`.
- Generator (revision 2): `fivetools_md/filters/tag_renderer.py`, `filters/__init__.py`, `filters/formatters.py`, `filters/creature_fmt.py`, `filters/table_renderer.py`, `normalizers/creature.py`, `normalizers/item.py`, `converter.py`, `config.py`, `templates/class.md.j2`, `templates/item.md.j2`, `fivetools-md.yaml`, plus the docs listed in 3.3.
- External: upstream README (Obsidian-TTRPG-Community/dice-roller), https://github.com/atlas-vtt/atlas-vtt and its 0.8.0 changelog (read in the first revision; an external reference only for the progressive-enhancement approach, spike S9, with no code reuse), `5etools-src/data` (tag counts).
