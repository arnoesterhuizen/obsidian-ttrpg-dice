# Documentation

- [reference/project-reference.md](reference/project-reference.md): build, test and release facts, commands, settings and saved data.
- [explanation/architecture.md](explanation/architecture.md): the module map and the reasons behind the design.
- [dice-roller-requirements.md](dice-roller-requirements.md): the requirements baseline (revision 15). This is the document to implement against, and it is the canonical copy.
- [handover.md](handover.md): the current state, the decisions and the next steps. Read it first.
- [backlog.md](backlog.md): the items from manual testing and their status.
- [glossary.md](glossary.md): the shared terms and abbreviations.
- [how-to/run-manual-tests.md](how-to/run-manual-tests.md): the manual test procedure (HT-03 on desktop, HT-22 on tablet) and the results ledger.
- [reference/test-coverage.md](reference/test-coverage.md): why the manual tests exist, the retired tests and what no hand test covers.
- [reference/test-protocol-revisions.md](reference/test-protocol-revisions.md): the history of the manual test protocol. History only.
- [how-to/verify-roll-history-after-restart.md](how-to/verify-roll-history-after-restart.md): the manual check that the roll history survives a restart (desktop and tablet).
- [how-to/verify-click-after-turning-plugin-on.md](how-to/verify-click-after-turning-plugin-on.md): the manual check that a click in Reading view rolls after you turn the plugin on in **Settings** (desktop).
- [how-to/publish-first-release.md](how-to/publish-first-release.md): the procedure to publish version 0.1.0 on GitHub. It has a gate where the user must say yes before the first push.
- [dice-roller-requirements-audit.md](dice-roller-requirements-audit.md): first audit. History only.
- [dice-roller-requirements-audit-2.md](dice-roller-requirements-audit-2.md): second audit. History only.

The audits explain how the baseline got its current shape. Do not use them as requirements. The files were copied unchanged from the frozen `dice-roller-lite` repository.

For terms and abbreviations, see the [Glossary](glossary.md).

The copy of the requirements in `c:\Users\arnoe\GitHub\dice-roller\.agents\tasks\` is frozen history. Do not edit it; all changes go to the file in this folder.

The spike reports that back revision 12 are in `.agents/tasks/` (`spike-s1-reading-mode.md`, `spike-s2-live-preview.md`, `spike-s3-s8-evaluator-corpus.md`, `spike-s4-s7-ui-surface.md`). Git ignores that folder. Section 10.2 of the requirements summarises them and section 10.3 holds the consolidated manual test plan, so the reports can be archived once those sections are accepted.

The test note [spike-test-note.md](spike-test-note.md) is a fixture. A unit test reads it and checks its span counts. Do not delete it while that test exists.
