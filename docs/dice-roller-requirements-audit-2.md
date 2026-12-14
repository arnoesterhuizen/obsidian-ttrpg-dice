# Audit 2 of dice-roller-requirements.md (revision 10) and next steps for the replacement plugin

Subject: `c:\Users\arnoe\GitHub\dice-roller\.agents\tasks\dice-roller-requirements.md` (1,239 lines, revision 10, "ready for review").
Mode: read-only. Nothing in the requirements doc, the first audit or `fivetools-md\out` was edited. Line references are lines of the requirements doc ("L").
Finding IDs use the prefix `A2-` so they do not collide with the first audit's `C1-01` style IDs (the doc still cites some of those, see A2-10).
Severity: **blocking** = a design or implementation would have to guess or would build the wrong thing; **cosmetic** = stale or confusing text, no design impact.

## 0. Executive summary

1. Is the doc a stable baseline? **Not yet, but close: no, with 2 blocking fixes.** Every user decision in the brief (about 45 tested) holds in the requirement text; none is contradicted.
2. The two blocking items are internal: the REC-10 boundary rule (L774) contradicts the user's own cases a and c, and the 3.5 roll list (L558) lists `+N bonus` as a roll while REC-02's cue list (L675) and the no-roll row (L574) do not agree with it.
3. The first audit's four blocking items (REC-05 bare percent, 3 vs 10 dice, table header vs body, thousands separators) are truly fixed. Its 32 cosmetic items are mostly fixed; the survivors are the `v1` ID overlap and the unlabelled audit-ID citations.
4. New drift since revision 9/10: the generator now has `dice_roller: false` (the doc still says `true` in two places), the Q34 consequence is overstated (2,758 ASCII-shape matches and 68 non-initiative, not 2,767 and 77), and leftover-marker counts moved (236 backticked now, doc says 253).
5. Part 2 proposes: fix the doc (2 blocking, about 6 cosmetic, 2 user questions), run 4 independent spikes in parallel (recognition without markers in Reading mode and Live Preview, evaluator precedence, Notice and tray behaviour, corpus extraction), then one planning step.

---

# Part 1: Audit

## 1. Method and what was checked

- Read the whole requirements doc (all 1,239 lines) and the first audit (revision 6) for categories and items.
- Re-ran counts with raw `rg` on `c:\Users\arnoe\GitHub\fivetools-md\out` (cwd = `out`, globs `!atlas/**`, `!.obsidian/**`, 13,350 markdown files searched, read-only).
- Spot-checked file:line examples against the current vault by `rg -F`.
- Read `c:\Users\arnoe\GitHub\fivetools-md\fivetools-md.yaml` lines 377 to 385 for the generator switch.

Counts re-run today (doc figure in brackets):

| Item | Today | Doc | Verdict |
|---|---|---|---|
| `DC \d+` | 10,651 | 10,651 | match |
| `Attack:` literal | 4,067 in 2,702 notes | 4,067 | match |
| `\d+ \([+-]\d+\)` (ASCII sign) | 2,758 in 2,720 notes | 2,767 | **differs by 9** (A2-05) |
| `^> : \d+ \([+-]\d+\)` (initiative line) | 2,690 | 2,690 | match |
| `\d+ percent chance` | 311 | 311 | match |
| `\d+% chance` plus `percent likely` plus `% likely` | 13 | 8 + 5 | match |
| whole word `cumulative` (case-insensitive) | 54 | 54 | match |
| `Recharge [456]` (with optional `-6` or en dash) | 704 | 704 | match |
| `÷` | 31 | 31 | match |
| `×` | 339 | 339 | match |
| U+2009 between a digit and a 3-digit group | 1,452 | 1,452 | match |
| `floor(` or `summonSpellLevel` | 0 | 0 | match |
| `` `dice: `` (backtick marker) | 236 matches, 148 lines, 32 notes | 253 on 153 lines, 32 notes | **differs** (A2-06) |
| any `dice:` text | 277 | not stated | for reference |
| Header rows with a bare die first cell (strict, multiline) | 2,179 in 1,605 notes | 2,227 / 1,631 (document figure), 2,185 / 1,608 (strict) | small drift (A2-07) |

The 32 notes that still carry markers are the same set the doc lists: `_templates/` 9, `character/` 3, `Test.md`, `campaign/` 15, `table/` 4.

File:line examples re-checked and **correct today**: `creature/Adult Brass Dragon.md:38` (`172 (15d12 + 75)`), `:42` (`20 (+10)`), `:81`; `creature/Reduced-threat Basilisk.md:29` (`26 ((8d8 + 16) ÷ 2)`, it now uses `÷`; the first audit saw `/` there, so the vault flipped back and the doc is correct as written); `character/Grut Backup.md:56`, `:68`, `:132`; `creature/Deepking Horgar Steelshadow V.md:59`; `creature/Iymrith.md:122`; `variant-rule/Downtime Activity Buying a Magic Item.md:47` and `:50`; `table/Long-Term Madness.md:11`; `species/Shifter.md:35`; `book/Mordenkainens Tome of Foes/Chapter 2 - Elves.md:834`; `facility/Gaming Hall.md:30`; `item/Wind Fan.md:25`; `item/Crown of Horns.md:44`; `creature/Troll.md:55`; `creature/Dao.md:75`; `creature/Alseid.md:46-47` (`Mod` at 46, `Save` at 47, both in a blockquote); `creature/Young Spirit Dragon.md:43-44`.
Not re-checked: `Treasure Hoards - Random Treasure Hoard.md`, `Carpet of Flying 5 Ft 7 Ft.md:24`, `Baldurs Gate Gazetteer.md:672`, `Desert Encounters - Levels 5 - 10.md:43`, `Wild Magic Surge.md:36`, the Dragon Heist `percent likely` line, and the REC-10 cell-scan figures (398 cells, 131 notes), which need the doc's throwaway script.

## 2. Status of the first audit's items

| First audit item | Status in revision 10 |
|---|---|
| C1-01 bare `N percent` | Fixed. REC-05 trigger is `percent chance`, `% chance`, `percent likely`; bare `N percent` stays plain; formula `1d100<=N` explained. |
| C1-02 3 vs 10 dice | Fixed. 5 dice then `...` in RES-04, Q4, Q16, checklist. No live "first 10" remains (the only mentions are history at L55 and L187). |
| C1-03 header vs body | Fixed. TBL-01, REC-11, 3.4 row 11 say any cell. |
| C1-04 "by default" vs "never" | Fixed. RES-01, 7.4 and INT-03 say "does not open by default" with no setting required. |
| C1-05 RES-03 title | Fixed. |
| C1-06 Save/Mod exception in 3.5 | Fixed (L590 area). |
| C1-07 open choice vs "nothing open" | Fixed. Q27 then Q34 closed it. |
| C1-08 REC-08 extra characters | Fixed. Labelled [I] as the doc's own candidate list. |
| C1-09 PE-07 missing in section 6 intro | Fixed. |
| C2-01 `floor` and `/` examples | Fixed. 0 `floor(`; Basilisk now `÷` as the doc says. |
| C2-02 comma example | Fixed. |
| C2-03, C5-04 thousands-separator "0 occurrences" claim | Fixed. 1,452 U+2009 occurrences reproduced. |
| C2-04 to C2-13 count drift | Mostly fixed. Survivors: A2-07, A2-08, A2-09. |
| C3-01 `old Qn` vs `Qn` | Fixed with the `r2-Qn` scheme (L156 onward). |
| C3-02 "this revision" labels | Fixed (no live "in this revision" wording found in the live text). |
| C3-03 `v1` IDs overlapping live IDs | Still open, cosmetic (A2-11). |
| C3-05 retired IDs in tick list | Fixed. L1190 area says "not tickable". |
| C4-02, C4-04 pre-decision "must" wording, converter work item | Fixed (12.3 column renamed; 3.3 says "already done"). |
| C5-01 REC-09 evidence label | Fixed. [I] and [U] labels in place. |
| C5-02 REC-10 e source | Fixed. `species/Shifter.md:35` verified. |
| C5-03 tap to expand | Fixed. It became Q29, a user decision. |

## 3. Category 1: decisions versus text

User decisions tested (all pass unless an item below says otherwise): click only populates the tray and shows a notification; tray not open by default, input not focused, no copy or note write (RES-01, REC-05, REC-09, INT-03, TRY-04, 7.4 agree); notification total and outcome only, tray holds steps (RES-01, RES-03); `failed` / `succeeded` by direction (RES-03 table, REC-04, REC-05, REC-09, Q31; no live `threshold` wording); stacking, no cap, Obsidian placement, `0` click to dismiss, default 5 s (RES-07); first 5 dice then `...`, tap shows all (RES-04, Q16, Q29); English only (7.4); no throttling or confirmation (INT-01, 7.4); only `DC N` clickable, `1d20>=N` (REC-09); `DC N plus` and `DC N + ` partial fill without rolling (REC-09); `cumulative` partial fill `1d100<=10*` (REC-05); `N percent chance`, `N% chance`, `N percent likely` roll `1d100<=N`, percent uses `<=`, recharge and DC use `>=` (REC-04, REC-05, REC-09, RES-03 reviewed line by line); `Recharge 5-6` whole text, `1d6>=5` (REC-04); `15d12 + 75` inside `135 (15d12 + 75)` (REC-03, REC-10 d); `×` to `*`, `÷` to `/`, `/` divides (REC-08); any common separator without a setting (REC-08); table lookups out of scope (TBL-01, 7.4); body and header cells roll, formula never spans cells, several formulas per cell (TBL-01, REC-10 f, REC-11, Q30/Q33); `15 (+2)` rolls (Q34, REC-02, 3.5, checklist; no leftover "does not roll" in live text); frontmatter, block ids, `^` shapes excluded (PE-05, REC-11); no old-marker compatibility, no advantage scanning (7.1); PE-07; tablet first class (ENV-02); keyboard access via Obsidian (INT-03); rounding as normal; hand-authored sheets rewritten by the user (Q24); no notification to other plugins (Q25); generator out of scope.

Every comparison direction in every example was checked: REC-04 (`1d6>=5`, `4>=5`, `4 - failed`, `5 - succeeded`), REC-05 (`1d100<=10`, `4<=10` `4 - succeeded`, `14<=10` `14 - failed`; cumulative `1d100<=10*2` is 20 percent), REC-09 (`12>=15` `12 - failed`, `17>=15` `17 - succeeded`), RES-03 table. None is flipped.
Every notification example uses the Q31 wording. The only `below threshold` text left is ledger and revision history (L29, L55, L169, L184, L222, L239).

| ID | Location A | Location B | Why they conflict | Side supported | Severity |
|---|---|---|---|---|---|
| A2-01 | L774, REC-10 rule: "A number with a unit (`90 lb.`, `5 ft.`) is not an operand and ends the run" | REC-10 cases a and c (L750 area): `(1d6 + 1) × 10 gp` clicks `(1d6 + 1) × 10`; `1d10 × 10 hours` clicks `1d10 × 10` | In both cases a number with a unit (`10 gp`, `10 hours`) is the right operand and sits inside the formula. Read literally the rule would end the run before `×` and click only `(1d6 + 1)`. | The user's cases a and c (Q3, [USER]). The rule is the doc's inference [I] and is wrong as worded. | **blocking** |
| A2-02 | L558, 3.5 roll table: "Prose `+N to hit` or `+N bonus` of a creature or trap", example `rolls initiative with a +8 bonus` | L675, REC-02 cue list: `Attack:`, ability or skill name, `+N to hit`, the `\d+ \([+-]\d+\)` shape. L574 no-roll table: `+N bonus to` a game stat (477), e.g. `+1 bonus to attack and damage rolls` | The 3.5 table says a bare `+N bonus` rolls, REC-02 has no `+N bonus` cue, and the no-roll table says `+N bonus` followed by `to <stat>` does not. An implementer cannot tell `a +6 bonus to hit` (rolls), `a +8 bonus` (rolls per 3.5) and `a +1 bonus per 50 gp` (does not) apart without a rule the doc does not state. The 3.4 row 4 "plus 2 `bonus to initiative`" count has the same gap. | Unclear. The user accepted the 3.5 grouping (Q1) but not a worded rule. | **blocking** (small: about 330 prose uses by the doc's count) |
| A2-03 | L776, REC-10 boundary rule: a run ends at "a comma, a semicolon, a full stop" | REC-08: comma and period are candidate thousands separators (`4d6 × 1,000`); REC-10 L774 says a separator inside a number does not end the run | The two sentences give opposite readings of `1,000` unless the reader applies the L774 exception first. `1d6,2d6` (a list) versus `1,000` (a number) is a real parser decision the doc leaves implicit. | Not contradicted by a user decision; the doc handles it only by sentence order. | cosmetic |
| A2-04 | L918, TRY-01: notation "`kh kl dh dl`, parentheses, `+ - * /` and the comparison operators" | REC-08: "`×` and `÷` are parsed and translated at dice-roll time" | The typed tray input is not stated to accept `×` and `÷`. The user's decision says "at roll time", which reads as every roll, including typed ones. | Unclear; the user's wording covers it. | cosmetic |

Decisions with no conflict found: all others in the list above.

Count: 4 items (2 blocking, 2 cosmetic).

One-line fixes:
- A2-01: reword the rule: a number with a unit is inside when it is the right operand of an operator that joins it to a dice term; it ends the run when it starts the run (`90 lb. +`).
- A2-02: ask the user whether bare `+N bonus` rolls; if yes add an explicit cue and an exclusion for `bonus to <stat>` and `bonus per`; if no remove it from the 3.5 roll row and the 3.4 row 4 count.
- A2-03: state in REC-10 that a comma or period followed by exactly three digits and preceded by a digit is a separator, otherwise a boundary.
- A2-04: add `×` and `÷` to the TRY-01 list or say typed input is not translated.

## 4. Category 2: numbers versus numbers

Recomputed key counts are in section 1 above. Most reproduce exactly.

| ID | Location A | Location B | Why they conflict | Side | Severity |
|---|---|---|---|---|---|
| A2-05 | L12, L235, L457: "2,767 matches of `\d+ \([+-]\d+\)`"; "77 are not initiative lines (68 ASCII-signed, 9 with U+2212 or en-dash signs)"; "makes 77 ability-score modifiers roll (2.8 percent)" | Same paragraph: the 9 non-ASCII forms "are not in that shape ... no rule is added" (L12). Today `rg` for the ASCII shape gives 2,758 matches; 2,758 - 2,690 = 68. | The headline count and the "77 roll" consequence include 9 uses the doc says do not roll. The rolling set is 2,758 (68 outside initiative lines, 2.5 percent of 2,758), not 2,767 and 77. | The doc's own rule (ASCII shape) | cosmetic |
| A2-06 | L32 and L1114: "253 `` `dice: `` occurrences on 153 lines in 32 notes" | Today: 236 `` `dice: `` matches on 148 lines in the same 32 notes; 277 matches of bare `dice:` | The figure cannot be reproduced with either pattern. The note set is unchanged, so the user may have fixed about 17 markers, or the doc counted a third pattern. Also the cutover task list quotes 253. | n/a (data drift) | cosmetic |
| A2-07 | L814 and 6.2.1, L1075 area: header total "2,227 in 1,631 notes (snapshot, one method)" kept as "the document's number" | 6.2.1 strict re-run 2,185 in 1,608; my strict re-run 2,179 in 1,605 | The document's number comes from a method that needs `dice:` markers (1,656 + 582 in the table). That table cannot be reproduced on the plain-mode vault. Three header counts in the doc plus one today. | n/a | cosmetic |
| A2-08 | L450 3.4 row 2: nine labels sum to 4,078, plus 14 split = "4,092 `Attack:` cues" | 3.4.1: "4,067 in 2,702 notes" literal; verified 4,067 today | The label-based total (4,092) is 25 above the literal count (4,067) although every label contains `Attack:`. The 26 markup-split cases would make the literal count lower than the label count, but not by the observed amount, and the doc does not reconcile the two. | n/a | cosmetic |
| A2-09 | L693, REC-04: "Today 697 markers in 685 notes (`>=5` 486 ...)" | 1.1 and today: 704 matches in 690 notes of plain text `Recharge` | "Today" is baseline marker data (697) next to a current vault of 704. The scopes differ (markers versus plain text, plus 3 en-dash headings); the label does not say so. | n/a | cosmetic |

Count: 5 items (0 blocking, 5 cosmetic).

One-line fixes:
- A2-05: restate as 2,758 ASCII-shape matches (2,690 initiative, 68 other) and list the 9 non-ASCII forms separately as "no rule".
- A2-06: re-run once, state the pattern and date, and replace both occurrences.
- A2-07: replace the header total with one plain-mode count and one stated pattern; drop the `dice:`-based breakdown to history.
- A2-08: add one sentence saying which scope each of 4,078, 4,092 and 4,067 counts.
- A2-09: replace "Today" with "Baseline (markers)" and quote 704 for the plain-text equivalent.

## 5. Category 3: IDs versus IDs

Checked:
- Every live ID against the checklist. Live IDs: PE-01 to PE-07 (7), REC-01 to REC-05 and REC-07 to REC-11 (10), TBL-01 (1), RES-01 to RES-05 and RES-07 (6), INT-01 to INT-03 (3), TRY-01 to TRY-04 (4), ENV-01 and ENV-02 (2): 33 IDs. All 33 appear in section 9 (PE-06 shares a row with ENV-02, REC-07 with PE-04). No ID is dangling.
- Retired IDs (REC-06, RES-06, CMP-01, TBL-02, TBL-03, actors A5 and A7) appear only as retired. They are not in the tick table.
- Dispositions agree between each requirement and its checklist row.
- Ledger versus open list: the status line (L5), "Open after revision 10: none" (L238), section 11 and review status all say no question is open. Q1 to Q34 each appear in a resolved table. No question is both resolved and open.
- Supersession chains are recorded in every place that cites the old answer: Q14 to Q31 (L29, L55, L169, L184, L222), Q27 to Q34 (L12, L63 area, L222, REC-02, 3.4 row 4, 3.5, checklist), Q30 to Q33 (L29, L222, REC-10, REC-11, TBL-01, checklist). No live text still states the old answer as current.
- The `Q` numbering scheme sentence (L156 area) matches the revision notes (Q22 to Q25 revision 5, Q26 to Q31 revision 7, Q32 and Q33 revision 8, Q34 revision 9).

| ID | Location A | Location B | Why they conflict | Side | Severity |
|---|---|---|---|---|---|
| A2-10 | L336 `(C2-09)`, `(C2-11)`; L456 `(C2-13)`; L548 `(C2-10)` | The first audit file uses those IDs; this audit (and any later one) can reuse them | The doc cites audit-1 IDs without naming the file at those points, and the next audit will mint overlapping IDs. | n/a | cosmetic |
| A2-11 | L1190 area: "`v1` prefix keeps first-draft IDs apart" (v1 TRY-03, v1 TBL-02, v1 INT-02) | Live TRY-03, INT-02; retired TBL-02 | The same numbers mean different things, and "retired numbers are not reused" (L1190) is only true for non-`v1` IDs. Unchanged since the first audit. | n/a | cosmetic |

Count: 2 items (0 blocking, 2 cosmetic).

One-line fixes:
- A2-10: replace the four `(C2-nn)` citations with plain text, or write "first audit C2-nn" once.
- A2-11: rename the first-draft IDs to `D1-xxx` in section 7 so no live-looking ID repeats.

## 6. Category 4: stale wording

| ID | Location A | Location B | Why they conflict | Side | Severity |
|---|---|---|---|---|---|
| A2-12 | L424, 3.3: "`fivetools-md.yaml:377` sets it `true`" | `fivetools-md.yaml:377`: `dice_roller: false` (verified) | The generator switch is now false. The section also still says the converter work item for the `|avg` form exists "while dice roller output is enabled". | The vault and the yaml | cosmetic |
| A2-13 | L1108, section 10: "The vault is currently generated with `dice_roller: true`. [V]" | Same yaml; also L32 "the regeneration has finished" | A labelled-[V] statement that is now false, in the section handed to design. | Yaml | cosmetic |
| A2-14 | L1224, section 13: "The plain-mode vault was not regenerated; plain-mode counts come from marker positions" | L1216 "regenerate in plain mode (done)"; L32 "regeneration has finished" | Contradicts itself inside section 13 and against the top of the doc. | L32 and L1216 | cosmetic |
| A2-15 | L506, 3.4.1 2b: "Corrected pattern for the requirement: ... `[+-]\d+ \(\d+\)`" | L12 and REC-02: the cue is `\d+ \([+-]\d+\)` (Q34); that shape matches 0 lines | A sentence that reads as a live instruction carries the withdrawn pattern. The section is marked "Revision 9 correction", but the closing line is not. | Q34 | cosmetic (easy to misread) |
| A2-16 | L272 (PE-01 evidence): "The user will fix this by regenerating in plain mode"; L814 (6.2.1): "The vault was not in plain mode, so most header formulas were wrapped as `dice: d6`" | Vault is plain mode now (32 notes with markers) | Both describe a state that no longer holds. 6.2.1 is a labelled revision 5 scope, but the sentence reads as current. | n/a | cosmetic |

Leftovers checked and not found: required marker syntax, `dice+:` as a requirement, `|nodice`/`|noparens` as live flags, advantage scanning, table lookup as in scope, "above/below/within/threshold" outcome wording, tray focus on click, hand-authored compatibility.

Count: 5 items (0 blocking, 5 cosmetic).

One-line fixes: A2-12, A2-13, A2-14, A2-16: replace with "`dice_roller: false` (`fivetools-md.yaml:377`); 32 notes still carry markers"; A2-15: delete the line or prefix "Withdrawn:".

## 7. Category 5: verified versus inferred

Labels used correctly: REC-05 `N% likely` [I], REC-08 candidate separators [I], REC-09 evaluator [U], REC-10 rule and Q33 counts [I], 3.5 hand-authored sheets [U], campaign and table marker origin [U], U+2212 sign forms [U].

| ID | Location A | Location B | Why they conflict | Side | Severity |
|---|---|---|---|---|---|
| A2-17 | L1 review status (section 11): "comparison precedence in the tray evaluator for `1d20>=8+5` and `1d100<=10*2` ... do not block review" | REC-05, REC-09, TRY-04: two user-requested behaviours (`DC N plus`, cumulative) depend on exactly that evaluator reading | An [U] that gates two user-requested features is filed as non-blocking. If the evaluator reads `1d20>=8+5` as `(1d20>=8)+5`, the partial-fill design does not work as specified. | The user's formulas (`1d100<=10*\|`) | cosmetic as a doc label; **promote to a spike** (Part 2) |
| A2-18 | L944 area INT-03: "No labels are generated in the note text" | INT-03: "reachable and activatable with the keyboard" | Keyboard and screen-reader access needs DOM attributes (role, tabindex, accessible name) on the clickable spans. The doc does not say whether attributes count as "labels". | Unclear: user decision was "use whatever Obsidian offers" | cosmetic |
| A2-19 | TRY-02 (L899), TRY-03 (L905), INT-01 (scroll and drag), INT-02, RES-05 | Evidence lines: TRY-03 "[I] for use", INT-02 "[I]", INT-01 "carried as [I]" | These are carried from the old plugin or inferred. None is a user request and none has usage evidence. Under the brief's rule they are speculative requirements. | The doc marks them honestly; they are still on the tick list. | cosmetic |
| A2-20 | INT-02, INT-03, ENV-01, ENV-02, TRY-02, TRY-03, RES-05 | n/a | No testable acceptance criterion: "large enough to tap", "reachable ... with the keyboard", "look like a link", "editing is unaffected", "reuse a past formula". | n/a | cosmetic |

Check that no requirement depends on a marker or formatting: none does. Two cues read structure and are declared: the `Save` and `Mod` row label (Q21) and the cell edge boundary (Q30, Q33). One cue is a line-position reading the doc rejects (Initiative label) and replaces with a shape (Q34).
Coverage checklist: complete for all 33 live IDs (section 3 above).
Outcome-framed and evidence-backed: yes for PE, REC, TBL, RES, TRY-01, TRY-04, ENV-02 (user or vault evidence). Speculative or carried: A2-19.

Count: 4 items (0 blocking, 4 cosmetic).

One-line fixes:
- A2-17: move the evaluator question into section 11 as a named spike with the two expected results.
- A2-18: add "DOM attributes on the clickable span are allowed; no text is added to the note".
- A2-19: tag TRY-02, TRY-03, INT-01 scroll and drag, INT-02 as "carried, not requested" and let the user keep or drop each.
- A2-20: add one measurable acceptance line each (for example target at least 44 by 44 CSS px [unsure of the right figure], Tab reaches each span, Enter or Space rolls).

## 8. Count summary

| Category | Items | Blocking | Cosmetic |
|---|---|---|---|
| 1 Decisions vs text | 4 | 2 (A2-01, A2-02) | 2 |
| 2 Numbers vs numbers | 5 | 0 | 5 |
| 3 IDs vs IDs | 2 | 0 | 2 |
| 4 Stale wording | 5 | 0 | 5 |
| 5 Verified vs inferred | 4 | 0 | 4 |
| Total | 20 | 2 | 18 |

Categories with no contradiction against the user's decisions: all five (every conflict found is internal wording, rule text or stale data).

## 9. Part 1 conclusion

The doc is a stable baseline for the decisions: none of the user's decisions is contradicted. It is not yet stable as a specification because the REC-10 boundary rule (the core of the recogniser) misstates the user's own cases, and one cue (`+N bonus`) is undecided between two sections. Both fixes are small. The vault drifted (generator now plain, counts moved by a few markers), so any number in the doc is a dated snapshot, not a constant.

---

# Part 2: Next steps for a follow-up agent (no plugin design here)

All items are ranked. [unsure] marks anything I could not verify.

## (a) Fixes the requirements doc still needs (before it is a baseline)

1. **Fix REC-10's rule text (A2-01, A2-03).** It is the recogniser's core contract and it contradicts the user's cases; cheap to fix.
2. **Ask the user one question on `+N bonus` (A2-02).** The doc cannot say whether `a +8 bonus` rolls without a user decision; do not guess.
3. **Correct the Q34 consequence counts (A2-05).** The doc currently overstates the change the user accepted (2,758 / 68, not 2,767 / 77).
4. **Ask the user about non-ASCII signs for every cue (U+2212, en dash).** 9 uses are already known; the doc records it as [U] and no rule exists. One rule would cover all cues.
5. **Remove stale vault-state statements (A2-12 to A2-16) and refresh the counts from one dated scan (A2-06 to A2-09).** A planner reading section 10 would believe the generator is in marker mode.
6. **Promote the evaluator-precedence [U] to a spike (A2-17).** Two requested behaviours rest on it.
7. **Add measurable acceptance lines and tag carried requirements (A2-19, A2-20).** The coverage checklist has to be tickable at cutover.
8. **Label the final text revision 11 and record the date and the scan commands in one "scan method" paragraph.** The doc has been edited ten times; a pinned baseline lets the follow-up agent diff later drift.

## (b) Design questions the doc hands over, and which need spikes

Technical constraints (from section 10): progressive enhancement, recognition without markers, Reading mode, Live Preview, source mode, mobile and tablet, accessibility, parser and evaluator, tray UI, notifications.

Ranked spikes (S1 is the highest risk):

1. **S1: recognising plain text across inline elements in Reading mode.** The doc's cues cross emphasis and links (`***Club*** Melee Weapon Attack: +4`, `[[ability/Dexterity|Dexterity]] +5` read as display text, `*Melee Weapon Attack*: +9`). A markdown post-processor receives rendered DOM, so the spike should test flattening a block's text nodes into one string with a node-and-offset map, running the recogniser on it, then wrapping a match that spans several nodes without altering text content. Success test: the block's `textContent` is identical with and without the plugin (PE-01, RES-02). Also test exclusion of links, code and headings behaviour, and the `Save`/`Mod` row label (read from the first cell of the table row in the DOM). [unsure] whether the post-processor is called per section or per block for callouts and tables; verify on the real vault.
2. **S2: the same in Live Preview.** The old plugin's approach is in `src/processor/live-preview.ts` (reference). The spike should test an editor extension that marks recognised ranges without changing the document, excludes code, links, frontmatter and block ids using the syntax tree, handles the cursor entering a token, and works inside Live Preview tables. [unsure] how Live Preview renders table cells and callouts today (widgets versus editable text); this is the most likely place for a gap. Also confirm Source mode stays plain (ENV-01) and how to detect the mode.
3. **S3: evaluator and trace.** Decide reuse versus rewrite of the existing lexer and `stack.ts` by testing: `1d20>=8+5`, `1d100<=10*2`, `kh/kl/dh/dl`, `×` and `÷` translation, thousands separators in all common characters, comparison against a result, and a trace API that yields the four tray lines (formula, dice listed, dice summed, total) with the first-5-dice rule and strike-through for dropped dice. Success test: seeded random results match hand calculation for `15d12 + 75` and `2d20kh+5`.
4. **S4: Obsidian Notice behaviour.** Confirm that `new Notice(text, duration)` stacks, that a click dismisses, and that a duration of `0` keeps the notice open until clicked (the doc says "not verified", L at RES-07). A community plugin page states "0 is reserved to keep the notice persistent" and another states a 4-second default; that is corroboration, not proof, so check the Obsidian type definitions and test on a tablet. Also test two or three fast clicks and a notice with a long dismissal time on mobile.
5. **S5: tray view and populate-without-focus.** Test populating a tray leaf's input without revealing it or taking focus when the tray is closed, hidden or collapsed (RES-01 acceptance: sidebar state unchanged, keyboard focus unchanged). The doc does not say where the formula goes when the leaf does not exist [unsure]; the likely answer is plugin-held pending state applied when the view opens, but that is design. Reference: `src/view/view.ts`, `workspace-mobile.json` leaf. Test the tap-on-line expansion (Q29) and strike-through rendering.
6. **S6: touch and caret behaviour.** In Live Preview a tap places the caret and may enter edit mode; in Reading mode a tap may follow a link. Decide what a tap on a formula does without moving the caret or selecting text (INT-01, INT-02). Needs a device test [unsure].
7. **S7: accessibility surface.** Test what Obsidian exposes for keyboard activation of non-link elements, and whether role, tabindex and an accessible name on the span are allowed (A2-18). Needs the user's answer on "labels".
8. **S8: performance on the vault's largest notes.** The recogniser runs on every rendered section; measure on the largest book chapters and the table-heavy notes on a tablet-class device. [unsure] what the largest note is; find it with a file-size sort (read-only).
9. **S9: atlas-vtt as reference only.** Its README says plain die syntax such as `2d8+2` becomes a clickable roll in statblocks, it is desktop only, and it is AGPL-3.0-only with an Obsidian linking exception. Use it to see how another plugin detects and wraps formula text, but do not copy code into a differently licensed plugin. Also decide how the replacement coexists with Atlas VTT, which is installed and enabled in this vault and also turns plain die text into rolls (double handling risk, see risks).

Design questions the doc deliberately leaves to design (not spikes): the exact enumeration of "any common separator" (REC-08, candidate list at the doc's L about 3.2), notification wording for the two partial fills, whether the expanded dice list collapses on a second tap, and the settings page shape (only the dismissal setting in RES-07 is required).

## (c) Recommended test strategy

1. **A corpus of real vault examples.** One fixture file per requirement family, each case `{context: paragraph | table cell | heading | callout | list, text, expected spans, expected tray lines, expected notification}`. Seed it from the examples this audit re-verified (section 1) and the doc's acceptance tables (REC-10 a to f, TBL-01 header and body cases, PE-07 inputs). Pin excerpts, not file paths, because the vault is regenerated.
2. **A negative corpus for false positives.** Minimum list from the vault evidence: frontmatter `bonus_weapon: "+1"`, `id: "0d7"`, block ids `^6d7`, wikilink text `+1 Longsword`, `Proficiency Bonus +5` and `> : +5`, `+1 bonus to attack and damage rolls`, `a +1 bonus per 50 gp`, `5-6`, `97-00`, `1/2`, `120/480`, `5 ft. × 7 ft.`, `2 × your proficiency`, `Bandit ×4`, `Wager ÷ 7`, `Speed ÷ 10`, `^1d8` in a link target, `Attack: Bonus equals your spell attack modifier`, `a noncumulative 20 percent chance` (rolls, not partial), `20 percent discount`, `the DC equals 8 plus ...`, `1d6 100 gp gems`, `10 500 gp gemstones`, `4 100-foot-long coils`, `Recharges after a Short or Long Rest`, `Recharge X–Y`, a header `d100 +` with a dangling operator, `5 (1d10) | +8` split cells, and `1 (−5)` (non-ASCII sign, pending the user's answer).
3. **A formatting matrix for PE-07.** Run every positive case through the prefixes `> `, `- `, `**...**`, `*...*`, heading `## ` and none; the recognised span and result must be identical.
4. **A separator matrix for REC-08.** `4d6 × 1 000` with comma, plain space (Q28 rule), thin space, no-break space, narrow no-break space, apostrophe, period and none; and the `1d6 100 gp gems` Q28 cases.
5. **Evaluator tests.** Seeded RNG; precedence cases from S3; comparison direction table (RES-03); step lines including `[7,3,12,5,9,...]+75` and `98+75`; strike-through; `×`/`÷` translation; partial formulas.
6. **Whole-vault regression, read-only.** Run the recogniser over `out/` and compare per-class span counts with the doc's counts (10,651 DC, 2,690 initiative lines, 311 percent chances, 704 recharge, and so on). Treat a drift as a review item, not a failure, because the vault changes.
7. **Invariant tests.** The DOM text of a note is identical with and without the plugin; a click leaves the note, clipboard, sidebar state and focus unchanged (RES-01 acceptance).
8. **A manual device checklist.** Obsidian cannot be run by the agent (the AGENTS rules in `fivetools-md` say so for Bases; the same limit applies to plugin behaviour here [unsure]). Provide an exact tablet and phone checklist for tap, scroll versus tap, notification stacking, dismissal setting `0`, and tray populate without focus.

## (d) Cutover plan against the coverage checklist (section 9)

1. Freeze the baseline (revision 11) and snapshot the corpus. Do not touch `fivetools-md\out`; test in a copy of the vault.
2. Confirm the generator is in plain mode (`dice_roller: false`, yaml line 377: already done) and that the 32 notes with markers are fixed by the user (236 backticked markers today), and that the hand-authored character sheets are rewritten (Q24).
3. In the test vault disable the old plugin `dice-roller-lite`, then enable the replacement. Check Atlas VTT's die detection for double handling [unsure how to disable it].
4. Run the checklist as a parity table: for each of the 33 rows record the verifying test (corpus, evaluator, whole-vault, or manual device) and its result. Rows that are only manual: PE-06 and ENV-02, INT-03, RES-05, ENV-01 visual parts.
5. Compare whole-vault span counts with the doc's counts and explain every difference.
6. Layout and data: the old tray leaf type and `data.json` roll log (50 entries, testing data) are not carried over (settings carry-over was dropped by the user); decide whether the new plugin keeps the id `dice-roller-lite` or takes a new one (open decision). Remove the old leaf from `workspace.json` and `workspace-mobile.json` after cutover.
7. Rollback: the old plugin cannot read plain text, so rollback means regenerating with `dice_roller: true`; write that into the plan rather than assuming a plugin toggle suffices.

## (e) Suggested ordering and parallel workflows

Ranked order:
1. Doc fixes and the two user questions (a1 to a8). Serial and small; blocks the corpus.
2. In parallel, four independent workflows (none shares a worktree):
   - W1 corpus extraction: read-only vault scan to fixtures, positives and negatives (c1 to c3).
   - W2 spikes S1, S2 (recognition without markers, Reading mode and Live Preview). Highest risk.
   - W3 spike S3 (evaluator and trace) with the precedence question.
   - W4 spikes S4, S5, S6 (Notice, tray populate, touch) plus S8.
3. One planning step that consumes the four reports and picks the architecture (this is the "design" step the doc says is next).
4. Implementation in sequential slices on one worktree: evaluator, pure-function recogniser, Reading mode hook, Live Preview hook, tray and notifications, settings, accessibility. Slices share files and git, so they must run one after another.
5. Cutover rehearsal on the vault copy (d), then the user's own check on a tablet.

Parallel-safe: W1 to W4. Not parallel: planning, implementation slices, cutover.

## (f) Risks and open decisions

Risks, ranked:
1. Live Preview tables and callouts may not expose text in a way a decoration-only extension can mark (S2). Affects the largest recognition surface (statblock tables, 16,249 Save cells).
2. False positives from the Q34 shape and `Attack:` cues on plain prose; the negative corpus is the control.
3. The evaluator may not support the two partial-fill formulas as written (A2-17).
4. Double handling with Atlas VTT, which converts plain die text to rolls in the same vault.
5. A tap in Live Preview may move the caret, conflicting with INT-02 and RES-01 (S6).
6. Performance on large notes on a tablet (S8).
7. The vault and generator keep changing (counts moved between revisions 9 and 10); pin the corpus.
8. Licence: borrowing from atlas-vtt (AGPL-3.0-only) is a constraint on a differently licensed plugin; reference only.
9. A formatting-independent rule is only as stable as the generator templates; a template change that moves the `Save`/`Mod` row labels would break Q21.

Open decisions for the user (each needs one answer):
- D1: does a bare `+N bonus` roll, and if so with which cue (A2-02)?
- D2: should every cue accept U+2212 and en-dash signs (9 known uses)?
- D3: are DOM attributes (role, tabindex, accessible name) allowed given "no labels in the note text" (A2-18)?
- D4: keep, drop, or tag as carried: TRY-02, TRY-03, INT-01 scroll and drag, INT-02 (A2-19).
- D5: plugin id and whether any roll history carries over.
- D6: should the typed tray input accept `×` and `÷` (A2-04)?
- D7: how should the replacement coexist with Atlas VTT's die detection?
- D8: confirm `N% likely` (doc reads it by symmetry, 0 vault uses) and the cumulative rule for `noncumulative` (rolls at once).

---

## Evidence index

- Requirements doc: `c:\Users\arnoe\GitHub\dice-roller\.agents\tasks\dice-roller-requirements.md` (L5, L12, L29, L32, L55, L156, L169, L184, L222, L238, L272, L336, L424, L450, L456, L457, L491, L506, L548, L558, L574, L675, L693, L774, L776, L814, L899, L904, L905, L910, L918, L944, L1108, L1114, L1190, L1216, L1224).
- First audit: `c:\Users\arnoe\GitHub\dice-roller\.agents\tasks\dice-roller-requirements-audit.md` (read for categories and items only).
- Vault: `c:\Users\arnoe\GitHub\fivetools-md\out` (read-only `rg`, cwd `out`, 13,350 markdown files, `.obsidian` and `atlas/` excluded).
- Generator switch: `c:\Users\arnoe\GitHub\fivetools-md\fivetools-md.yaml:377` (`dice_roller: false`) and `:385` (`thousands_separator: "\u2009"`).
- External, reference only: https://github.com/atlas-vtt/atlas-vtt (README: desktop only, AGPL-3.0-only, plain die syntax becomes a clickable roll in statblocks); community plugin pages for Notice duration (https://community.obsidian.md/plugins/notice-controller states `0` keeps a notice persistent; https://community.obsidian.md/plugins/toastmaster states a fixed 4-second default). Content was rephrased for compliance with licensing restrictions. Neither is the Obsidian API reference, so S4 must confirm.
- Not verified: anything about runtime behaviour in Obsidian; the REC-10 cell-scan counts; several example lines listed in section 1.
