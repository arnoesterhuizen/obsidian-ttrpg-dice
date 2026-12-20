# Documentation

For terms and abbreviations, see the [Glossary](glossary.md).

## How-to guides

- [Run the manual tests](how-to/run-manual-tests.md): the manual test procedure (HT-03 on desktop, HT-22 on tablet) and the results ledger.
- [Verify the roll history after a restart](how-to/verify-roll-history-after-restart.md): the manual check that the roll history survives a restart (desktop and tablet).
- [Check a click after you turn the plugin on in Settings](how-to/verify-click-after-turning-plugin-on.md): the manual check that a click in Reading view rolls after you turn the plugin on (desktop).
- [Run the vault dry run](how-to/run-vault-dry-run.md): run the recogniser over every note of a vault and read the counts.
- [Publish the first release](how-to/publish-first-release.md): the procedure to publish version 0.1.0 on GitHub. It has a gate where the user must say yes before the first push.

## Reference

- [Project reference](reference/project-reference.md): build, test and release facts, commands, settings and saved data.
- [Manual test coverage](reference/test-coverage.md): why the manual tests exist, the retired tests and what no hand test covers.
- [Manual test protocol: revision record](reference/test-protocol-revisions.md): the history of the manual test protocol. History only.

## Explanation

- [Architecture](explanation/architecture.md): the module map and the reasons behind the design.

## Requirements and project state

- [Requirements](specs/dice-roller/requirements.md): the requirements baseline (revision 15). Implement against this document. It is the canonical copy.
- [Handover](handover.md): the current state, the decisions and the next steps. Read it first.
- [Backlog](backlog.md): the items from manual testing and their status.
- [Product build plan](product-build-plan.md): the milestones, the open decisions and the product test strategy.
- [Test note](../test/fixtures/test-note.md): a fixture. A unit test reads it and checks its span counts. Do not delete it while that test exists.

## History

- [First requirements audit](specs/dice-roller/dice-roller-requirements-audit.md) and [second requirements audit](specs/dice-roller/dice-roller-requirements-audit-2.md): they explain how the baseline got its current shape. Do not use them as requirements. The files were copied unchanged from the frozen `dice-roller-lite` repository.
- The copy of the requirements in `c:\Users\arnoe\GitHub\dice-roller\.agents\tasks\` is frozen history. Do not edit it. All changes go to the file in this folder.
- The spike reports that back revision 12 are in `.agents/tasks/` (`spike-s1-reading-mode.md`, `spike-s2-live-preview.md`, `spike-s3-s8-evaluator-corpus.md`, `spike-s4-s7-ui-surface.md`). Git ignores that folder. Section 10.2 of the requirements summarises them and section 10.3 holds the consolidated manual test plan. You can archive the reports once those sections are accepted.
