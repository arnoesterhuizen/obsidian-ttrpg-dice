# Handover: TTRPG Dice after the spike (2026-12-17)

This note is for the next agent or person who picks up the work. It records the state, the decisions and the next steps. Read it with [the requirements](dice-roller-requirements.md), [the backlog](backlog.md) and the [Glossary](glossary.md).

## State

- Repository: `obsidian-ttrpg-dice`, plugin id `ttrpg-dice`, name "TTRPG Dice", licence AGPL-3.0. It replaces the frozen plugin `dice-roller-lite` (folder `c:\Users\arnoe\GitHub\dice-roller`). Do not copy code from `dice-roller-lite`.
- Branch `spike/prototype` holds four commits on top of the scaffold on `main` (`306face`): `db3db6f` prototype code and tests, `624a32b` corpus and build script, `65cf672` test protocol, test note and glossary, `1b845e8` requirements, backlog and agent rules. Nothing is pushed. `main` is not merged. A fast-forward merge is possible.
- Untracked on purpose: `.agents/` (spike and review reports) and the throwaway parts of `spikes/` (spike evaluator, prefilter script and results, configs).
- `npm test` (396 tests), `npm run lint` and `npm run build` pass.

## What the spike proved

- Formulas in plain text become clickable without markers, in Reading view and in Live Preview. Source mode stays plain. Switching the plugin off gives plain text again, with no reopen of the note.
- Tables are rendered widgets in Live Preview. The table-cell path (the post-processor) handles them in both modes. A callout with the caret inside it becomes editable lines, and the Live Preview marks handle it.
- A click rolls, shows a notice with the total and the outcome (`N - failed` or `N - succeeded`), and fills the tray without opening it or moving the focus. Partial fills (`DC N plus`, cumulative percent, `+N bonus`, `-N penalty`) fill the tray and roll nothing.
- Keyboard: Tab and Enter or Space work in Reading view. In Live Preview, the command **Roll formula at cursor** works.
- Every test in the desktop sitting and the tablet sitting of [the protocol](spike-testing.md) passed (2026-12-14 to 2026-12-17).

## Decisions to keep

- No user question is open in the requirements. Q41 (`1d20-N+` for a penalty), Q42 (the notice stack may cover the sidebar toggle button, because a swipe opens the sidebar) and Q43 (remove the setting **Mobile notification behaviour**) are closed.
- Q36 (revised): on a tablet and a phone, notices stack vertically like the desktop stack. Obsidian's own mobile pile does not meet this. Backlog B12 holds the work.

## Product build plan

The plan is in `.agents/tasks/product-build-plan.md` (2026-12-17, untracked). It holds the open decisions D1 to D3 and O1 to O10, the milestones M0 to M5, the product test strategy and the first three tasks. Read it before you start the build.

## Next steps (not decided by the user)

1. Merge `spike/prototype` into `main`, or keep the prototype as reference only. Ask the user.
2. Plan the product build from section 10.4 of the requirements and the backlog (B1 to B5, B12).
3. Decide what happens to the spike-only code: the diagnostics modal, the console accessor `ttrpgDiagnostics()`, the cumulative tally (unreliable on the device), and the setting **Enable formula recognition**.
4. Done 2026-12-17: the three stale device tests S47-11, S47-17 and S47-18 are closed in the requirements.

## Lessons for the next agent

- Before you write any test plan, follow the skill `~/.kiro/skills/test-strategy-design.md` or the recipe `~/.kiro/workflows/design-test-strategy.workflow.json`. The protocol of this spike needed many rewrites because the strategy came after the tests.
- Every document follows Simplified Technical English (Tier 1 for steps, Tier 2 for notes) and the shared glossary. Put the rule text in each brief, because a sub-agent cannot read global steering.
- A protocol edit needs a separate reviewer. Do not let the author review its own edit.
- Do not edit `docs/spike-testing.md` while the user tests from it.
- A guard test that models Obsidian can pass while the real app fails (the tally did). Check a test aid on the device before you depend on it.
