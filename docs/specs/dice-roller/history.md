# Dice roller requirements: revision history

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This file summarises the revision history of the baseline. Git history is the full record. The old single file is at commit `eaabf15`, blob `188ddb56b96e9a4d2cd016ee50b77ce6175fcb96`. Run `git show eaabf15:docs/specs/dice-roller/requirements.md` to read it. The [decision ledger](decisions.md) holds the decisions of each revision.

## Subject and location

The baseline began as the analysis of `c:\Users\arnoe\GitHub\dice-roller`. That plugin has the id `dice-roller-lite`, version 1.0.0. It is a fork of upstream Dice Roller 11.4.2. The fork commit is `7e29ea1`. The analysis let the user plan a replacement plugin and tick off every capability that matters at cut-over.

Since revision 12 the baseline lives in this repository, `c:\Users\arnoe\GitHub\obsidian-ttrpg-dice`. The plugin is "TTRPG Dice" with the id `ttrpg-dice`. The licence is AGPL-3.0-only. The copy in `c:\Users\arnoe\GitHub\dice-roller\.agents\tasks\` is frozen history and is not edited. The old plugin repository is evidence only.

The file moved from `docs/` to `docs/specs/dice-roller/` on 2026-12-20. The cross-references to the retired handover, backlog and build plan now point to the [plan](plan.md). The test note moved to `test/fixtures/test-note.md`. The split of this baseline into several files was made after revision 15. It did not change the revision number or any requirement.

## Revisions

| Revision | Date | What changed |
|---|---|---|
| 1 | | The first analysis of the old plugin. The user's four observations (see the [evidence](evidence.md)). |
| 2 | | Generator scan, plugin data scan, actors, first requirement list. |
| 3 | | The user's decisions on revision 2. The user cleaned the vault. Result behaviour is decided: a click populates the tray and shows a notice, and the note text never changes. Advantage, frontmatter, block IDs, `^` shapes, old-marker compatibility, rounding and the second generator are out of scope. Mobile and tablet are first-class. New: REC-08, REC-09, RES-07, INT-03, TRY-04. Retired: REC-06, RES-06, CMP-01. |
| 4 | | The user's answers to Q1 to Q11 and Q13. New: PE-07, REC-10, REC-11. Acceptance criteria for formula boundaries, step-by-step display, stacking notices, outcome wording and click side effects. |
| 5 | | The user's answers to Q12 and Q14 to Q21. Table and list lookups leave this plugin. TBL-01 is rewritten. TBL-02 and TBL-03 are retired. |
| 6 | | The user's answers to Q22 to Q25. Partial fill for `DC N plus`. A non-rolling click fills the tray and shows a notice (Q23). No interface to other plugins (Q25). |
| 7 | | The user's answers to the first audit (`dice-roller-requirements-audit.md`). Percent chance wording, 5 dice shown, any table cell rolls, any common thousands separator. New questions Q26 to Q31. |
| 8 | | The user's answers to Q26 to Q31. Cumulative percent chance, plain-space rule, all dice on demand, `failed` and `succeeded`. New questions Q32 and Q33. |
| 9 | | The user's answers to Q32 and Q33, then a self-audit with five categories of fixes. New question Q34. |
| 10 | | The user's answer to Q34. The shape `\d+ \([+-]\d+\)` rolls. It reverses Q27. |
| 11 | | The user's decisions on the second audit (`dice-roller-requirements-audit-2.md`). New: REC-12 and PE-08. The REC-10 unit rule is rewritten. Sign look-alikes. The spike list S1 to S9. Q35. |
| 12 | | The user's decisions on revision 11 and the findings of the spikes S1 to S8: rounding, the period, the plain-space rule, tray lines, comparison operators, two vault cases. Questions Q36 to Q40. |
| 13 | | The user's decisions on Q36 to Q40: notices, touch target, keyboard, tap and caret, rounding scope. New prototype setting **Mobile notification behaviour**. |
| 14 | | The user's decisions on three corpus contradictions (c029, c085, c093). `-N penalty` joins REC-12. Q41 is answered. |
| 15 | 2026-12-17 | The user's decisions on the product build plan (D1 to D3, O1 to O10). Backlog items B1 to B5 and B12 are accepted as requirements. TRY-02 and TRY-03 are user decisions. The spike-only items are removed. |

Amendments to revision 15 (the revision number stayed 15):

| Date | What changed |
|---|---|
| 2026-12-17 | After the hand tests HT-30 and HT-31. The tray log shows each reduced group before the result (RES-04). A division rounds down (Q44). The tray input is Obsidian's own search box, and the input row stays fixed at the top (TRY-01). `minAppVersion` is `1.16.0`. HT-30 and HT-31 passed. HT-33 is retired. |
| 2026-12-17 | The user revised Q36 twice and withdrew B12. Obsidian's own notices on every platform, with the mobile pile accepted. Q42 and Q43 are answered. See the [decision ledger](decisions.md). |
| 2026-12-17 | The roll history is shown only in the tray log. The example list holds examples only. A click on an entry of the tray log is the one way to reuse a past roll. |
| 2026-12-18 | After the vault dry run. New: REC-13 and REC-14. B21 option (ii) changes REC-01. The corpus holds 133 cases. |
| 2026-12-20 | Housekeeping. The licence label is `AGPL-3.0-only`. The file moved to `docs/specs/dice-roller/`. |

The old file did not record a date for the earlier revisions.

## Requirement IDs

- IDs of retired requirements are not reused: REC-06 (advantage), RES-06 (rounding), CMP-01 (old-marker compatibility), TBL-02 and TBL-03 (table lookups).
- TBL-01 kept its ID and changed its meaning in revision 5. Revision 7 states explicitly that body cells roll as well.
- IDs added over time: REC-08, REC-09, RES-07, INT-03 and TRY-04 (revision 3), PE-07, REC-10 and REC-11 (revision 4), REC-12 (revision 11), PE-08 (revision 11), REC-13 and REC-14 (2026-12-18).
- Question IDs Q1 to Q44 are answered questions, not retired IDs. No question is open.
- IDs prefixed `D1-` (for example `D1-TBL-04`) were requirement IDs of the first draft. They are retired. The prefix keeps them apart from live IDs with the same number.
- Revision 12 added no requirement ID. It changed REC-04, REC-08, REC-10, RES-03, RES-04 and TRY-01 in place.
- Revision 13 added no requirement ID. It changed ENV-02, INT-01, INT-03, RES-01, RES-07 and REC-08 in place.
- Revision 15 added no requirement ID. It changed RES-01, RES-04, RES-07, TRY-01, TRY-02 and TRY-03 in place.

## Methods

The scans used these methods. The [evidence](evidence.md) gives the dating labels.

- Code and docs: the author read `src/`, `styles.css`, `README.md`, `CHANGELOG.md`, `manifest.json`, `test/` and the git history of the old plugin (revision 1).
- Vault scans: read-only `rg` counts and throwaway scripts on `fivetools-md/out` (revisions 3 to 11). The author wrote nothing into the vault.
- Generator scan (revision 2): `c:\Users\arnoe\GitHub\fivetools-md\fivetools_md`. The user changed the converter after that scan.
- Not run: the author executed no plugin code and had no Obsidian for the analysis of revisions 1 to 11. The spikes of revision 12 did not run in Obsidian either (see the [design constraints](design-constraints.md)).

## Self-audit of revision 9

The self-audit checked five categories on the whole baseline. Fixed items: the reading "one formula per cell" against Q33. Q32 and Q33 listed as open after the answers. The wording of PE-07 and section 3.5 about the `Save` and `Mod` label (cue versus boundary). The caret and focus text in REC-05, REC-09, INT-03 and TRY-04. Ten numeric figures. Question and ID numbering. Stale revision wording. The initiative shape inference that proved wrong (Q34).

## Review status

Revision 15 has no open user question. The user's decisions on the product build plan are in the [decision ledger](decisions.md). The manual tests that checked the decisions on a device ran between 2026-12-14 and 2026-12-17 (`git show spike-final:docs/spike-testing.md`). The user published release 0.1.0 on 2026-12-18. Items labelled "inference" or "unverified" in place, the keep or drop lines K3 to K5 and the candidate list C1 to C5 are for the user to confirm. They do not block review. The [plan](plan.md) lists the next steps.
