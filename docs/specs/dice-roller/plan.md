# Dice roller: plan

This plan records the state of TTRPG Dice, the decisions that still bind, the open and deferred items and the next steps. It is part of the dice-roller spec. The other part is the [requirements baseline](requirements.md). The code structure is in the [Architecture](../../explanation/architecture.md). Build, test and release facts are in the [Project reference](../../reference/project-reference.md). For terms, see the [Glossary](../../glossary.md).

## Goal

TTRPG Dice is an Obsidian community plugin (ID `ttrpg-dice`). A user clicks a dice formula in a note to roll it. The plugin needs no marker in the note text and never changes the note. It works in Reading view, in Live Preview and in table cells, on a desktop, a tablet and a phone.

The plugin replaces the frozen plugin `dice-roller-lite`. Do not copy code from it. Table lookup is a separate plugin that is not built yet. This plugin never had table lookup.

The goal of this spec is a plugin that does what the baseline says and has every claim about Obsidian either verified or marked unverified.

## Progress tracker

- [x] Requirements baseline, revision 15, with the amendment of 2026-12-18 (REC-13, REC-14).
- [x] Spike of the recogniser, the evaluator and the UI surface (2026-12-14 to 2026-12-17). The tag `spike-final` marks the last spike commit.
- [x] Merge of the spike into `main`. Removal of the spike-only code (decisions D1 and D2).
- [x] Tray features B1 to B5, the saved roll history (TRY-02) and the tray styling.
- [x] Real-vault dry run and the recogniser changes B21, B23 and B25.
- [x] Release 0.1.0, published on 2026-12-18.
- [x] Split and rewrite of the requirements baseline to Tier 2. The [traceability](traceability.md) file proves that no ID was lost.
- [ ] User review of the split baseline (see "Open items").
- [ ] Vault cut-over from `dice-roller-lite` (the user).
- [ ] Community plugin submission, if the user wants it.

## State

- The release 0.1.0 is public at `github.com/arnoesterhuizen/obsidian-ttrpg-dice`, with the tag `0.1.0` and the files `main.js`, `manifest.json` and `styles.css`. `minAppVersion` is `1.16.0`.
- `main` holds every branch of the build. The branches that older notes call "not merged" are all merged.
- The commands are **Open dice tray** (`open-dice-tray`) and **Roll formula at cursor** (`roll-formula-at-cursor`). One setting exists, **Notification duration**.
- The baseline is revision 15. The corpus has 133 cases.
- On `main`, `npm run build` and `npm run lint` pass. `npm test` passes with 28 files and 554 tests.
- Git ignores `.agents/`. It holds agent reports. The requirements keep their findings and no longer link to them.
- The vault dry run of 2026-12-18 found no evaluation failure in 1,115 distinct tray texts and nothing that blocks the release.

## Decisions that still bind

All decisions are [USER]. The requirements hold the full wording.

- Native first. Use Obsidian's own features. The user's own requirements apply only where no native feature exists. The reason is a smaller attack surface and a smaller maintenance surface.
- Notices (Q36, revised 2026-12-17): the plugin uses Obsidian's own notice on every platform. The user accepts the pile of notices on a tablet and a phone. Backlog item B12, a plugin-owned stack, is withdrawn.
- Rounding (Q44, B19): a division rounds down where it happens. Every other fraction rounds half up (Q40). The user chose this until conclusive guidance says otherwise. Requirements: REC-08, RES-03, RES-04.
- Tray look: the tray input matches the Search pane. The input row stays fixed at the top while only the log scrolls (TRY-01). The log shows each reduced group before the result (RES-04).
- Product build decisions of 2026-12-17:
  - D1: merge the spike into `main`. Done.
  - D2: remove the diagnostics modal, the console accessor, the cumulative tally and the setting **Enable formula recognition**. Done. Recognition is always on.
  - D3: build no automated Obsidian test harness. Use unit tests and a short manual pass. Build a harness only if an Obsidian update breaks the plugin.
  - O1: the roll history survives a restart (TRY-02). Done.
  - O2: clear the input only after a successful typed roll. On an error or an unfinished formula, leave the input alone.
  - O3: the example list is ordered by die size and count, not from simple to complex. It has 22 examples.
  - O4: do not limit the plugin to a screen size. Keep phone testing small.
  - O5: keep no error record and write nothing to the console. Isolate errors silently (REC-07).
  - O6: the first version is `0.1.0`. `minAppVersion` is `1.16.0`. The user did not run a load test of an older version.
  - O7: the public repository is `arnoesterhuizen/obsidian-ttrpg-dice`.
  - O8: table lookup is a separate plugin. This README says so.
  - O10: release by hand first. A workflow can follow later.
- Vault dry run decisions of 2026-12-18: B21 option (ii), B22 no change, B23 new requirement REC-13, B25 new requirement REC-14, B24 owned by the user. See the backlog index below.
- Tab in Reading view (B14): in a note that has properties, Tab does not reach a formula. The user accepted this limit. The README lists it under **Known limits**. The cause is most likely native Obsidian behaviour and is not proven.
- Saved history shape (B15): the saved data has no version field. Add one in the same change that first alters the saved shape.

## Backlog index

The backlog items B1 to B25 came from manual testing and from the vault dry run. The requirements and the code comments cite them by number. This table replaces the retired file `docs/backlog.md`. Find the full text of an item in git history. Run `git log -- docs/backlog.md`, then `git show <commit>^:docs/backlog.md` for the commit that deleted the file.

| Item | Outcome | Requirement |
|---|---|---|
| B1 | Built. The tray log does not repeat the formula line. | RES-04 |
| B2 | Built. A **Roll** button and a **Clear** button. B20 moved **Roll** inside the input box. | TRY-01 |
| B3 | Built. The example list under the tray input. The filter matches the formula or the hint. | TRY-01 |
| B4 | Built. A click on a log entry puts its formula in the input. | TRY-03 |
| B5 | Built. A successful typed roll clears the input. | TRY-01 |
| B6 | Done. `AGENTS.md`, `CONTRIBUTING.md` and `README.md` named the right revision. | None |
| B7 to B11 | Removed by the user as irrelevant or not a problem. | None |
| B12 | Withdrawn by the user on 2026-12-17. Obsidian's own notice is used. | None |
| B13 | Fixed. After you turn the plugin on in **Settings**, a click did nothing, because the plugin used `activeDocument`. It now uses the main window document. | RES-01, INT-01, INT-03 |
| B14 | Accepted limit. Tab does not reach a formula in a note with properties. | INT-03 |
| B15 | Decided. The saved history has no version field. | TRY-02, RES-04 |
| B16 | Built. The **Clear** button is a circled X inside the input box, as in the Search pane. | TRY-01 |
| B17 | Built. The input row stays fixed at the top. Only the log scrolls. | TRY-01 |
| B18 | Built. The log shows each reduced group before the result. | RES-04 |
| B19 | Built. A division rounds down (Q44). | REC-08, RES-03, RES-04 |
| B20 | Built. The tray DOM matches the Search pane. The six styling decisions of 2026-12-17 are built. | TRY-01, TRY-03, INT-03 |
| B21 | Built, option (ii). A die with no count needs a lowercase `d`. `D13` and `D20 Test` do not roll. | REC-01, REC-10 |
| B22 | Closed. The user fixed `DC20` in the source data. | REC-09 |
| B23 | Built. The signed number after `attack bonus is` or `modifier of` rolls `1d20+N`. | REC-13 |
| B24 | Owned by the user. Hand-authored notes keep the old `dice:` marker in inline code. | REC-11 |
| B25 | Built. A formula followed by `+` and a word fills the tray with the partial formula. | REC-14 |

The 23 table cells that stopped rolling under B21 are listed in the retired backlog. If the user later wants option (iii), a capital `DN` alone in a table cell rolls again. It needs one more recogniser branch and a new corpus case.

## Milestones

The product build plan of 2026-12-17 set these milestones. The plan is retired. Find it with `git log -- docs/product-build-plan.md`.

| Milestone | Content | Status |
|---|---|---|
| M0 | Documentation baseline, revision 15 | Done |
| M1 | Merge and removal of the spike-only code | Done |
| M2 | Plugin-owned notice stack (B12) | Withdrawn |
| M3 | Tray features B1 to B5 and the saved history | Done |
| M4 | Corpus, recogniser and real-vault dry run | Done |
| M5 | Release candidate and release 0.1.0 | Done |
| M6 | Cut-over in the user's vault | Open, owned by the user |

## Still unverified

Each item needs Obsidian or a device. A unit test cannot close it. The documents hold no record that any of these ran. That absence is an inference.

| Item | What is unverified |
|---|---|
| Phone | Whether the plugin works on a phone. All device tests ran on a tablet. |
| Public Obsidian build | Whether the plugin works on a public Obsidian build. The device tests ran on Obsidian 1.16.1. |
| Obsidian Sync | How `data.json` behaves when Obsidian Sync collides. The plugin does nothing about it. |
| Tablet speed | The time on a tablet, and the cost of the Live Preview marks and the Reading view DOM walk. The dry run measured only Node. |
| Reading view scan | The dry run tool uses the Live Preview line path. Its Reading view output is unverified. |
| Screen reader | Whether a screen reader announces the live region. The user does not use a screen reader. |
| Theme colour | Whether a formula shows the theme link colour in a light and a dark theme (RES-05). |
| Other plugins | Whether other plugins in the user's vault double-wrap or hide a formula. |
| Live Preview class names | Whether the class names that the plugin skips (`inline-code`, `hmd-codeblock`, `blockid`) hold after an Obsidian update. |
| Tray styling | Open points (a) to (c) of the styling decisions: the header weight, the faint **Roll** icon and the bottom padding. HT-34 and HT-35 passed. Inference: the user accepted the look. |
| Tab limit | The cause of B14. |

## Open items

| Item | Description | Closes through |
|---|---|---|
| Review of the split baseline | A step split the old 1,834-line file into the parts that the [index](requirements.md) lists and rewrote it in Tier 2. The old file is at commit `eaabf15`. The reviewer compares old and new requirement by requirement with the [traceability](traceability.md) file. The traceability file lists the wording that the rewrite kept long and the choices that it made. | The user reviews it. |
| Vault cut-over (M6) | Switch the vault from `dice-roller-lite` to TTRPG Dice. | The user follows [Cut over from Dice Roller Lite](../../how-to/cut-over-from-dice-roller-lite.md). |
| B24 | The user fixes the old `dice:` markers of the hand-authored notes by hand. | The user. |
| Dry run after changes | Run the vault dry run again after any change to the recogniser and after the generator writes the vault again. | [Run the vault dry run](../../how-to/run-vault-dry-run.md). |
| Community plugin submission | The route is community.obsidian.md with a linked GitHub account. `ttrpg-dice` has no `obsidian` in its ID. Uniqueness is unverified. | The user decides. |

## Deferred items

- A control that clears the saved roll history. The plugin saves a clear, but no control calls it.
- A version field in the saved data. Add it with the first change to the saved shape (B15).
- An automated Obsidian test harness (D3). Revisit it if an Obsidian update breaks the plugin.
- Table lookup. It belongs to a separate plugin.

## Working notes

- Before you write a test plan, follow `~/.kiro/skills/test-strategy-design.md`. The first protocol needed many rewrites because the strategy came after the tests.
- A separate reviewer checks each protocol edit. The author does not review its own edit.
- Do not edit [Run the manual tests](../../how-to/run-manual-tests.md) while the user tests from it. It holds the results ledger.
- Do not register a listener or put an element on `activeDocument` in `onload`. The user can turn the plugin on from **Settings**, which is a separate window (B13).
- A guard test that models Obsidian can pass while the real app fails. The cumulative tally did. Check a test aid on the device before you depend on it.

## Immediate next steps

1. The user reviews the split requirements baseline.
2. The user runs the vault cut-over and fixes the hand-authored notes (B24).
3. Run the vault dry run on the regenerated vault.
4. The user decides on the community plugin submission. Confirm with the user before any push.
