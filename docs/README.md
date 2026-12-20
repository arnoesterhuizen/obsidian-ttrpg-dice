# Documentation

This index lists the documents of TTRPG Dice. The documents follow the Diataxis layout. All documents are for maintainers. The user guide is the [README](../README.md). See the [Glossary](glossary.md) for terms.

## Spec

The living spec is in `specs/dice-roller/`.

- [Plan](specs/dice-roller/plan.md): the current state, the decisions that still bind, the backlog index, the open and deferred items and the next steps. Read it first.
- [Requirements baseline](specs/dice-roller/requirements.md): the index of the requirements (revision 15). It links the parts: principles, cues, formula rules, results, interaction, tray, the decision ledger, design constraints, out of scope, evidence, history and traceability. Implement against these parts.
- [First requirements audit](specs/dice-roller/dice-roller-requirements-audit.md) and [second requirements audit](specs/dice-roller/dice-roller-requirements-audit-2.md): history. They explain how the baseline got its shape, and the baseline cites their finding IDs. Do not use them as requirements. They were copied unchanged from the frozen `dice-roller-lite` repository.

## How-to guides

- [Run the manual tests](how-to/run-manual-tests.md): the manual test procedure (HT-03 on desktop, HT-22 on tablet) and the results ledger.
- [Verify the roll history after a restart](how-to/verify-roll-history-after-restart.md): check that the roll history survives a restart (desktop and tablet).
- [Check a click after you turn the plugin on in Settings](how-to/verify-click-after-turning-plugin-on.md): check that a click in Reading view rolls after you turn the plugin on (desktop).
- [Run the vault dry run](how-to/run-vault-dry-run.md): run the recogniser over every note of a vault and read the counts.
- [Cut over from Dice Roller Lite](how-to/cut-over-from-dice-roller-lite.md): switch a vault to TTRPG Dice.
- [Publish the first release](how-to/publish-first-release.md): publish version 0.1.0 on GitHub. It has a gate where the user must say yes before the first push.

## Reference

- [Project reference](reference/project-reference.md): build, test and release facts, commands, settings and saved data.
- [Manual test coverage](reference/test-coverage.md): why the manual tests exist, the retired tests and what no hand test covers.

## Explanation

- [Architecture](explanation/architecture.md): the module map and the reasons behind the design.

## Test fixtures

- [Test note](../test/fixtures/test-note.md): a note that you copy into a scratch vault for the manual tests. A unit test reads it and checks its span counts. Do not delete it while that test exists.

## Not tracked

Git ignores `.agents/`. It holds agent reports. The requirements keep the findings of the spike reports and no longer link to them. A fresh clone does not have them.

Rules for writing and changing documents are in [CONTRIBUTING.md](../CONTRIBUTING.md).
