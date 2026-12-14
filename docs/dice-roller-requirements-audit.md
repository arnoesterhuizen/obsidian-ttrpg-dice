# Audit of dice-roller-requirements.md (revision 6): contradictions

Subject: `c:\Users\arnoe\GitHub\dice-roller\.agents\tasks\dice-roller-requirements.md` (1,086 lines, "ready for review").
Mode: read-only. The requirements doc and `fivetools-md\out` were not modified. Line numbers below are lines of the requirements doc ("L").
Severity: **blocking** = a design or implementation would have to guess or would build the wrong thing; **cosmetic** = stale or confusing text, no design impact.

## 1. Summary answer

The document is mostly consistent with the user's decisions. Of the roughly 40 user decisions tested, I found 4 that the text contradicts or leaves ambiguous, plus a larger set of stale numbers.

Contradictions that matter for design (blocking):

1. **REC-05 contradicts itself on bare `N percent`** (L590 vs L592, L359, L591). The story lists `10 percent` as rollable. The acceptance says a bare `N percent` stays plain. The generator writes `N percent` for the 169 percent markers. The user's Q9 decision supports the acceptance, so the 169 generated cases may stop rolling.
2. **RES-04: the user's `15d12` example shows 3 dice then `...` (L128, L721), but the accepted Q16 rule shows the first 10 dice** (L147, L724). Both are presented as [USER]. They cannot both be the display rule.
3. **Table scope: "only dice-formula table headers remain rollable" is not what the doc says.** TBL-01 (L657, L663) and REC-11 (L652) make formulas in any table cell, header or body, rollable. The doc's reading follows the user's earlier Q10 (recognition in table cells); the user's Q12 wording talks only about headers. Unclear; needs a one-line user confirmation.
4. **Thousands-separator evidence is false against the current vault** (L283, L611). The doc says space or thin space between digits occurs 0 times. The vault has U+2009 between digits in 435 notes, including inside a formula run: `(1d4 + 1) × 10 000 gp` at `variant-rule/Downtime Activity Buying a Magic Item.md:50`. This also exposes an unresolved tension between a space separator and the REC-10 rule that a number plus a unit ends the formula.

Recomputation shows the vault has changed since the numbers in section 3 were taken. All 26 `floor(...)` markers now use `/`, not `÷`. Comma-separated formulas are gone. `×`/`÷` counts have fallen. These make several quoted counts and file:line examples wrong (category 2).

Counts: 4 blocking, 17 cosmetic or stale items across the five categories (details in section 7).

## 2. Category 1: decisions versus text

Checked: the ledger (L98 to L165), PE-01 to PE-07, REC-01 to REC-11, RES-01 to RES-07, INT-01 to INT-03, TRY-01 to TRY-04, TBL-01, section 7 (L~830 to L~890), the coverage checklist and section 11 (L~960). I tested every decision in the brief. Decisions with no conflict found: click only populates tray and notifies (RES-01, REC-09, TRY-04, INT-03 agree); total-only notification; `0` = click to dismiss, default 5 s; no stack cap, Obsidian default placement; English only; no throttling; only `DC N` clickable with `1d20>=N`; whole `Recharge 5-6` to `1d6>=5`; `15d12 + 75` inside `135 (15d12 + 75)`; `×` to `*`, `÷` to `/` at roll time; no frontmatter, block ids or `^` shapes; no old-marker compatibility; no advantage scanning; PE-07; tablet first class; rounding out of scope; hand-authored sheets rewritten by the user; no notification to other plugins; second generator out of scope.

| ID | Location A | Location B | Why they conflict | Side the user's decisions support | Severity |
|---|---|---|---|---|---|
| C1-01 | L590: story "stated percent chance (`10 percent`, `30 percent chance`) to roll d100" | L592: "a bare `N percent` stays plain"; L359: "169 markers become `N percent` in plain mode" | The story and the example list include bare `10 percent`; the acceptance excludes it. The generator emits `N percent` (`tag_renderer.py:394`: `f"{first} percent"`), so the 169 generated markers become bare `N percent` unless a following word `chance` is present. In the one sample I read, `Downtime Activity Work.md:32`, `chance` follows the marker. I did not check all 169. | Acceptance (Q9: "bare `N percent` stays plain") | blocking |
| C1-02 | L128 and L721: `[7,3,12,...]+75` for `15d12 + 75` | L147 and L724: tray line shows "the first 10 dice" then `...` | 15d12 has 15 dice. The user's example elides after 3 dice; the accepted rule shows 10. | Rule of 10 (Q16 is later); the L721 example needs to be marked illustrative | blocking |
| C1-03 | L657 TBL-01, L663: formula "in a table cell, header or body" rolls | User Q12: "What remains ... is tables with dice roll formulas in the table header"; brief: "only dice-formula table headers remain rollable" | The doc extends the rule to body cells (also 5,759 table lines with markers, L~690). Under REC-11 and the statblock `Save`/`Mod` rows, body cells must be recognised anyway. | unclear (Q10 and Q21 support body-cell recognition; Q12 text names headers only) | blocking |
| C1-04 | L626 REC-09, L698 RES-01: "does not open by default" | L879 (7.4): "Never, for any click"; L758 INT-03: "never opens the tray" | The user said the tray does not open by default and the input is not focused. "By default" allows a future setting; "never" forbids one. | The user's wording ("by default"); the doc hardens it | cosmetic |
| C1-05 | L710 RES-03 title and L711 story: states "target, result and outcome ... in the tray and the notification" | L129/L697 RES-01: notification shows total only (plus outcome); L713: notification form `4 - below threshold` | The notification never carries the target or formula, only the tray does. | Notification form L713 (Q5, Q6) | cosmetic |
| C1-06 | L478: "a signed number rolls only when it carries its own cue in the same text run"; "A bare `+5` alone ... does not roll" | L222 PE-07 exception and L356/L457: `Save`/`Mod` row cells hold bare `+N` and roll | The 3.5 rule has no exception for the `Save`/`Mod` rows. The exception is decided (Q21 option A) and stated in PE-07 and section 10, but not in the 3.5 rule or the checklist PE-07 row. | Exception (Q21 option A) | cosmetic |
| C1-07 | L165 and L~966: "Nothing remains open" / "No open questions remain" | L~968 section 11: `15 (+2)` clause "If you do not want ability-score modifiers to roll, drop that clause"; L15 | A user-facing choice is left in section 11 while the doc says nothing is open. The `15 (+2)` rule is labelled [I] (my wording of an accepted grouping), yet appears in the REC-02 cue list and in no checklist row. | unclear | cosmetic |
| C1-08 | L~600 REC-08: thousands separators include U+202F and U+00A0 | User Q7: "a space, a thin space or a comma" | The doc adds two characters the user did not name. It labels them [I] only in part. | Not contradicted; extension beyond the user's list | cosmetic |
| C1-09 | L~550 section 6 intro: requirements are "subject to PE-01 to PE-06" | L~212 PE-07 (added revision 4); REC-02 and REC-04 cite PE-07 | PE-07 is binding on REC-02, REC-04, REC-09, but the intro omits it. | PE-07 (user constraint, message 5) | cosmetic |

## 3. Category 2: numbers versus numbers (recomputed on `fivetools-md\out`)

Method: raw `rg` with `--count-matches` on `out` excluding `.obsidian` and `atlas`, plus targeted line reads. Note: the doc's `` `dice: `` marker count (55,415) cannot be reproduced exactly with my pattern (my count of `dice:` is 57,658, which includes about 2,238 `dice:` header cells without a leading backtick; 57,658 minus 2,238 is 55,420, within 5 of the doc). Consistent within noise.

Quoted counts that still match: `DC \d+` 10,651 in 2,778 notes (L91, L358); `DC N plus` 70; `DC N + ` 7; `check>=` 700; `check<=` 169; `|avg` 11,122 vs 11,123 (off by 1); `Attack:` 4,067 vs 4,066 (off by 1); `+N 1d20 mod` family 31,233 vs 31,251 (my pattern only counts `mod` directly before the closing backtick; inconclusive); hand-authored sum 119 + 76 + 9 = 204; sum of Attack labels 4,078 + 14 split = 4,092.

| ID | Location A | Location B | Why they conflict | Side | Severity |
|---|---|---|---|---|---|
| C2-01 | L279, L301, L606, L30 to L32: "`÷` 25 markers, all inside `floor((NdN + N) ÷ 2)`"; `Reduced-threat Basilisk.md:29` quoted as `floor((8d8 + 16) ÷ 2)` | Vault: `Reduced-threat Basilisk.md:29` reads `floor((8d8 + 16) / 2)`. `rg -c` of `dice:floor(` gives 26; `÷` occurs 5 times in the whole vault (4 `Wager ÷` rows, 1 `Speed ÷ 10`) | All 26 division markers now use `/`. The "1 `/` + 25 `÷`" split is stale. The REC-08 claim that `÷` has 25 vault markers no longer holds; `÷` has 0 formula uses today (REC-08 stays valid as a requirement). | n/a (data stale) | cosmetic |
| C2-02 | L283: "comma only: 14 formulas in 6 notes"; L247 and L611: `Treasure Hoards - Random Treasure Hoard.md:12` is `` `dice:8d8 * 1,000` `` | Vault: `rg 'dice:[^`]*\d,\d'` has 0 matches. `Treasure Hoards - Random Treasure Hoard.md:12` is `` `dice:8d8 * 1000` (36 000) GP `` | The comma-in-formula count and its cited example no longer exist. | n/a | cosmetic |
| C2-03 | L283, L611: "space, thin space, U+202F, U+00A0: 0 between digits anywhere in the vault" | Vault: U+2009 between digits in 435 notes (`rg -l`), e.g. `Treasure Hoards - Random Treasure Hoard.md:10-13` `(36 000)`; `Downtime Activity Buying a Magic Item.md:50` `× 10 000 gp` (the doc says `10,000 gp`) | The claim is false; the requirement (handle thin space) is real, with 0 inside `dice:` markers but at least 1 adjacent to a formula. See C1 item 4. | Requirement stands (user Q7) | blocking (see section 1, item 4) |
| C2-04 | L280: "114 `×` or `÷` in 58 notes" | Vault: `×` 83 matches in 32 notes; `÷` 5 in 2 notes (at most 34 notes together) | Count and note total are lower in the current vault. | n/a | cosmetic |
| C2-05 | L611 (REC-08): "`×` between plain text and formulas in 3 notes (3.2)" | The 3.2 table (L~290 to L293) lists `Downtime ... Magic Item.md` (2 rows), `Elves` 5 rows in 2 notes, `Long-Term Madness.md` | 1 + 2 + 1 = 4 notes, not 3. | n/a | cosmetic |
| C2-06 | L293 and L641 (REC-10 c): clickable `d10 × 10`, source `table/Long-Term Madness.md:13` | Vault line 13: `| dice: d100 | Effects (lasts 1d10 × 10 hours) |` | The source text is `1d10 × 10 hours` inside a table header cell, not `d10 × 10 hours`. The example is quoted differently from the source. | n/a | cosmetic |
| C2-07 | L75 (1.1) and L1006 (12.2): "2,228 headers in 1,624 notes" (12.2 breakdown `dN` 1,647; `NdN` 550) | L360 (3.4 row 11): "2,241 ... in 1,634 notes"; L665 (TBL-01): "2,244", "2,238 as `dice:`-wrapped"; 6.2.1: 1,656 + 582 + 1 + 5 = 2,244 | Three different header counts (2,228, 2,241, 2,244). 3.4/6.2.1 flag the 13-header difference as untraced [U] but 1.1 and 12.2 still quote the old figure. L~686 also gives `dice:` split 2,208 + 31 = 2,239 vs the 2,238 at L665. | n/a | cosmetic |
| C2-08 | L359 (3.4 row 10): "`N percent chance` / `N% chance` ... 252 + 8 plain" | Vault: `\d+ percent\b` (case-insensitive) = 252; `\d+ percent chance` (case-sensitive) = 142 in 61 notes; `\d+% chance` = 8 | 252 counts every `N percent`, not only `N percent chance`. REC-05 (L591) states it correctly ("`N percent` 252"), row 10 mislabels it. | REC-05 wording | cosmetic |
| C2-09 | L73 (3.1): `|mod` 31,251 | L442 (3.5): "31,329 `1d20±N` markers"; L252/L260 mix 31,251; sum of the two 3.1 families 26,756 + 4,468 = 31,224 | Three totals for the same set (31,224, 31,251, 31,329). Bare-number classification in 3.5 uses the larger. | n/a | cosmetic |
| C2-10 | L442 (3.5): "9,515 signed-number occurrences remain outside spans" | L456 to L457: `Mod` row about 16,200 cells, unmarked today; `Proficiency Bonus` 2,936; magic-item and other classes | The unmarked `Mod` cells alone (16,200) exceed the stated total of 9,515 signed numbers outside spans. Either the 9,515 excludes table cells or one of the figures is wrong. Not recomputed (heuristic classes). | n/a | cosmetic |
| C2-11 | L263 (3.1 intent table): threshold markers 866 | L74-L75 (1.1): `|check` 869 | 697 + 169 = 866; 700 + 169 = 869 (includes 3 hand-authored `check>=15`). | n/a | cosmetic |
| C2-12 | L~350 (3.4.2 shape table): shape counts 3,125 + 4,394 + 745 + 914 + 331 + 243 + about 1,000 | L91: 10,651 total | Sum is about 10,752, 101 above the total. "About 1,000" hides it. | n/a | cosmetic |
| C2-13 | L360 3.4 row 3: `+N to hit` 2,404 + 226 + 21 | 3.4.1: "2,352 as `+N to hit`"; 3.5: 4,022 | Three counts for related patterns, with different scopes (all markers, `Attack:` cues only, "first counted"). The doc does not state the scopes side by side. | n/a | cosmetic |

File:line examples checked and found correct: `Adult Brass Dragon.md:38, 41, 42, 51, 53, 81`; `Reduced-threat Aboleth.md:32`; `Reduced-threat Behir.md:32`; `Thassa.md:100, 102`; `Alseid.md:47` (Save), `Young Spirit Dragon.md:43` (Mod); `Short-Term Madness.md:13`; `Cabinet of Curiosities.md:40`; `Running a Business.md:18`; `Hoard Gems.md:8`; `Dao.md:75`; `Carpet of Flying.md` (the `5 ft. × 7 ft.` example is `5 Ft. × 7 Ft.`, lines 31 to 34). Wrong or changed: `Reduced-threat Basilisk.md:29` (now `/`), `Treasure Hoards ... :12` (no comma), `Long-Term Madness.md:13` (`1d10`), `Downtime ... Magic Item.md:50` (`10 000` not `10,000`).

## 4. Category 3: IDs versus IDs

Checked: every requirement ID defined in section 6 against the coverage checklist (section 9), section 7, the ledger and cross-references; retired IDs; section references; disposition labels.

Result: no dangling or missing live IDs. Every live ID (PE-01 to PE-07, REC-01 to REC-05, REC-07 to REC-11, TBL-01, RES-01 to RES-05, RES-07, INT-01 to INT-03, TRY-01 to TRY-04, ENV-01, ENV-02) appears in the checklist. Retired IDs (REC-06, RES-06, CMP-01, TBL-02, TBL-03) are referenced only as retired. Dispositions agree between each requirement and its checklist row (PE-05 Keep; TBL-01 Redesign reduced scope; TRY-01 Keep, Redesign feedback; REC-01, RES-05, INT-01, INT-02, TRY-02, TRY-03, ENV-01 Keep; all others Redesign). The labels `Drop` and `Open` are defined at the top of the doc and used by no requirement.

| ID | Location A | Location B | Why they conflict | Side | Severity |
|---|---|---|---|---|---|
| C3-01 | L115, L865: "old Q12" = second generator (revision 2 numbering) | L28, L144: "Q12" = table lookups (revision 3 numbering); L830 "old Q14" = settings carry-over vs L145 "Q14" = threshold wording | The same Q number names two different questions. The doc explains "old Qn" at L98 but 7.1/7.3 and 7.4 use both forms side by side. | n/a | cosmetic |
| C3-02 | L169: "Retired in this revision: REC-06 (advantage), RES-06 (rounding), CMP-01" | L98: "Resolved by the user in this revision" heading above rows that are revision 3 | This is revision 6; those IDs were retired in revision 3. "This revision" is stale in two places. | n/a | cosmetic |
| C3-03 | L~850 to L~870 (7.2/7.3 "v1 TRY-03", "v1 TBL-02", "v1 TBL-03", "v1 INT-02") | Live TRY-03 (reuse a past roll), TBL-02/TBL-03 (retired), INT-02 (editing text) | v1 IDs carry the same numbers as live IDs with other meanings. The `v1` prefix separates them, but L169 says retired numbers "are not reused". | n/a | cosmetic |
| C3-04 | L~548 to L~552: section 6 and PE preamble cite "PE-01 to PE-06" | PE-07 exists | See C1-09. | PE-07 | cosmetic |
| C3-05 | L~910 checklist row "TBL-02, TBL-03 ... Retired" in a "tick at cutover" list | L~905: "Section 7 items are not on this list unless promoted" | A retired ID sits in the tick list; it can never be ticked. Harmless. | n/a | cosmetic |

## 5. Category 4: stale wording

Checked for: marker syntax required, `dice+:` requirements, `|nodice`/`|noparens`, advantage scanning, table lookups as in scope, "above/below" threshold wording, tray focus/open, hand-authored compatibility.

| ID | Location A | Location B | Why they conflict | Side | Severity |
|---|---|---|---|---|---|
| C4-01 | L98, L169 "in this revision" | revision 6 header | See C3-02. | n/a | cosmetic |
| C4-02 | L~960 to L~1010, section 12.3 table rows "The dice plugin must expose the result of a click (an event or an API)" and "Header die click picks the row" | Decision Q25 option A (L~870 7.4 row: no interface now); L~1000 intro to section 12 says 12.3 and 12.4 are pre-decision | Labelled as pre-decision in the section intro, but the table text is written in "must" form. | Q25 option A | cosmetic |
| C4-03 | L~680 (3.3 generator table): `save_roll` filter emits `|noparens` ("not used by any template; the user removed the vault instances") | L98 ledger: 14 `|noparens` existed in the vault | If no template used the filter, the 14 instances came from somewhere else (hand-authored?). The doc does not say which. | n/a | cosmetic |
| C4-04 | L~560 (3.3 tail): converter work item "write `135 (15d12 + 75)` instead of the collapsed `|avg` form" | REC-03: "already the plain-mode output [I]" | The work item is described as both needed and already done. | n/a | cosmetic |

No leftovers found for: required marker syntax (PE-01 states it is not a requirement; marker syntax appears only as "current behaviour"), `dice+:` as a requirement (section 7.1 only), `|nodice` and `|noparens` as live flags (7.1 and ledger only), advantage scanning (7.1 "not wanted"), table lookups as in scope (7.4, TBL-02/03 retired), "above/below" wording (RES-03 explicitly forbids `above`), tray focus or open (consistent apart from C1-04), hand-authored compatibility (ledger and 7.4). I also found no use of `DC`, `chance`, `above` or `within` as outcome wording.

## 6. Category 5: verified versus inferred labels

| ID | Location A | Location B | Why they conflict | Side | Severity |
|---|---|---|---|---|---|
| C5-01 | L631 (REC-09): "Disposition: Redesign. Evidence [V]." | L436 and L630: partial formula `1d20>=N+` is "my reading", evaluator behaviour "[U]" | The REC-09 evidence label is [V] while its central formula (`1d20>=N+`) and the evaluator behaviour are [I]/[U]. The notification wording is also [I]. | n/a | cosmetic |
| C5-02 | L643 (REC-10 e): "`2 × your proficiency` (no path recorded in the earlier scan)" | L646: "Evidence [V] for the examples" | An example with no source path is claimed [V]. Example c (L293, L641) also differs from the source text (C2-06). | n/a | cosmetic |
| C5-03 | L724 (RES-04): "per the accepted proposal, a tap on that line expands it" | L147 and the user's Q16 answer: "the first 10 with an overflow is acceptable" | Tap to expand is presented as the accepted proposal; the user only accepted the first-10 display. No proposal text is in the doc. | Not stated by the user: [I] | cosmetic |
| C5-04 | L283, L611 (REC-08): "Evidence [V]"; "0 occurrences" of space and thin-space separators | Vault (this audit): 435 notes with U+2009 between digits | A claim labelled exact is false (C2-03). | n/a | blocking (via section 1 item 4) |
| C5-05 | L~760 (INT-03): activation by keyboard "never moves keyboard focus into the tray" | The user's answer (Q23) covers click and input focus; Evidence [I] | The user decision is about a click; extension to keyboard activation is inferred. | n/a | cosmetic |
| C5-06 | L~680 (3.3) "[V, revision 2]" generator facts | The vault no longer matches the revision 3 counts (C2-01, C2-02) | Generator behaviour was last read at revision 2 and "not re-run"; evidence shows generator output has changed since. | n/a | cosmetic |

Labels used correctly: RES-07 notice-duration claim is marked "Not verified"; REC-05 and RES-03 mark the `<=` pass/fail reading [I]; REC-11 is [I]; the `/` lexer read is marked "not run".

## 7. Count summary

| Category | Items | Blocking | Cosmetic |
|---|---|---|---|
| 1 Decisions vs text | 9 | 3 (C1-01, C1-02, C1-03) | 6 |
| 2 Numbers vs numbers | 13 | 1 (C2-03) | 12 |
| 3 IDs vs IDs | 5 | 0 | 5 |
| 4 Stale wording | 4 | 0 | 4 |
| 5 Verified vs inferred | 6 | 1 (C5-04, duplicate of C2-03) | 5 |
| Total | 37 | 4 distinct (C5-04 duplicates C2-03) | 32 (C1-01..03 counted above) |

Distinct blocking issues: 4 (C1-01, C1-02, C1-03, C2-03).

## 8. Conclusions and one-line fix suggestions (nothing implemented)

- C1-01: state whether `N percent` followed by `chance` is the trigger, and check the 169 generated cases against that.
- C1-02: mark the `[7,3,12,...]` example as illustrative or change it to a 10-dice list.
- C1-03: ask the user to confirm that body-cell formulas roll (the doc's current reading) and word 3.4 row 11 and TBL-01 to match.
- C2-03 and C5-04: replace the "0 occurrences" claim with the 435-note count, and say how a space separator is told apart from a unit boundary in REC-10.
- Everything else: refresh the counts and examples in 3.2, 6.2.1, 12.2 and 1.1 from a new scan, and update "this revision" labels.

The user's premise that the document is fully consistent is mostly supported; the evidence did not support it in the four blocking places. All counts were recomputed from `fivetools-md\out` with `rg`, not carried forward. Not checked: the plain-mode regeneration, the generator source (except `tag_renderer.py:394`), and runtime behaviour.
