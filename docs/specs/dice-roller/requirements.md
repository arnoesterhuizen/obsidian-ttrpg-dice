# TTRPG Dice: requirements baseline

This file is the entry point of the requirements baseline of the dice-roller spec. It lists the parts and says where each requirement ID lives. The [plan](plan.md) holds the current state, the open items and the next steps. See the [Glossary](../../glossary.md) for every term and abbreviation.

Revision 15, with the amendments of 2026-12-17, 2026-12-18 and 2026-12-20. Plugin display name "TTRPG Dice", plugin id `ttrpg-dice`. Licence AGPL-3.0-only. Version 0.1.0 is released.

The baseline states what the plugin must do, why, and how each outcome is checked. It holds no design and no code. The [architecture](../../explanation/architecture.md) maps each requirement to its module. The [project reference](../../reference/project-reference.md) holds the build, test and release facts.

## Purpose and status

TTRPG Dice is an Obsidian community plugin. A user clicks a dice formula in a note to roll it. The plugin needs no marker in the note text. It never changes the note. It works in Reading view, in Live Preview and in table cells, on a desktop, a tablet and a phone. The plugin replaces the frozen plugin `dice-roller-lite`. Do not copy code from it.

Every change to plugin behaviour must trace to a requirement ID. The prefixes are PE (progressive enhancement), REC (recognition), RES (results), TBL (tables), INT (interaction), TRY (tray) and ENV (environment). If no ID fits, stop and ask.

The baseline was one file of about 1,800 lines until revision 15. The old file is at commit `eaabf15`. A later step split it into the parts below and rewrote it in Simplified Technical English. The [traceability](traceability.md) file proves that no requirement ID was lost and records the testable outcome of each ID.

## Parts

| Part | Content | IDs |
|---|---|---|
| [Principles](requirements-principles.md) | The guiding principle, the actors and the progressive-enhancement rules. | PE-01 to PE-08 |
| [Cues](requirements-cues.md) | The cue list, the signed-number contexts, and what each recognised text does. | REC-01 to REC-06, REC-09, REC-12 to REC-14 |
| [Formula rules](requirements-formula-rules.md) | Operators, numbers, rounding, formula boundaries, where recognition applies, and table cells. | REC-07, REC-08, REC-10, REC-11, TBL-01 to TBL-03 |
| [Results](requirements-results.md) | The tray and the notice after a click, the outcome words, the calculation lines and the dismissal setting. | RES-01 to RES-07 |
| [Interaction and environment](requirements-interaction.md) | Click, edit, keyboard, Reading view, Live Preview and touch. | INT-01 to INT-03, ENV-01, ENV-02 |
| [Tray](requirements-tray.md) | The typed formula, the buttons, the example list, the saved history and the refill. | TRY-01 to TRY-04 |
| [Decision ledger](decisions.md) | Every decision of the user, by question number, with the requirement that it changed. | Q1 to Q44, B1 to B25, K1 to K5, C1 to C5 |
| [Design constraints](design-constraints.md) | Technical constraints, spike results, corpus, and build and release decisions. | SPIKE-EVAL, S1 to S9, D1 to D3, O1 to O10 |
| [Out of scope](out-of-scope.md) | Exclusions, old capabilities with no use, and the reference for the table plugin. | none |
| [Evidence](evidence.md) | Dated vault counts and the evidence index. | none |
| [History](history.md) | The revision history in summary and the retired IDs. | none |
| [Traceability](traceability.md) | The ID check and the testable outcome of each ID. | all |

The other files of the folder are history and not requirements. They are the [first audit](dice-roller-requirements-audit.md) and the [second audit](dice-roller-requirements-audit-2.md).

## Retired IDs

These IDs are retired. Do not reuse them.

- REC-06 (advantage on a d20 roll). The tray handles it (TRY-01).
- RES-06 (rounding as a setting). The rule is part of REC-08.
- CMP-01 (compatibility with the old `dice:` markers). The user does not want it.
- TBL-02 and TBL-03 (table lookups). They belong to a separate plugin.

The question IDs Q1 to Q44 are not retired IDs. They are answered questions. The [decision ledger](decisions.md) holds each answer. No question is open. Do not reuse a question number.

## Labels

- **User decision**: a decision that the user stated. The user is the source of truth. Do not reopen a decision without the user. The old file wrote [USER].
- **Inference**: a statement that the author derived and nobody confirmed. Each one carries the word "inference". The old file wrote [I].
- **Unverified**: a fact about Obsidian or the vault that nobody observed. Each one carries the word "unverified". The old file wrote [U].
- A fact without a label is verified by a code read or by a scan count that is exact for its stated pattern. The old file wrote [V].
- **Source**: a requirement names its source when the user stated it. A requirement marked "carried, not requested" came from the old plugin, and a keep or drop line (K1 to K5) tracks it.
- The old file also gave each requirement a provenance code (UP, FA, FC, GEN, HAND, USR, NEW) and a disposition (Keep, Redesign, Drop). They described how a requirement relates to the old plugin. This baseline does not carry them. The old file at commit `eaabf15` has them.
- A requirement has a story ("As a ..., I want ...") and the acceptance lines that follow it. The acceptance lines are the testable outcome.
- Wording of the old file such as "A2-nn" and "C1-nn" names a finding of an audit. "Bnn" names a backlog item of the [plan](plan.md).

## Documentation rules

The documents follow the Diataxis layout and Simplified Technical English. This baseline is reference material (Tier 2). See `CONTRIBUTING.md` for the rules. Update the baseline, the plan, the architecture and the project reference together when a fact changes. Search all documents for the old value.
