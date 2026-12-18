# Handover: TTRPG Dice after the spike (2026-12-17)

This note is for the next agent or person who picks up the work. It records the state, the decisions and the next steps. Read it with [the requirements](dice-roller-requirements.md), [the backlog](backlog.md) and the [Glossary](glossary.md).

## State

- Repository: `obsidian-ttrpg-dice`, plugin id `ttrpg-dice`, name "TTRPG Dice", licence AGPL-3.0. It replaces the frozen plugin `dice-roller-lite` (folder `c:\Users\arnoe\GitHub\dice-roller`). Do not copy code from `dice-roller-lite`.
- Branch `spike/prototype` holds four commits on top of the scaffold on `main` (`306face`): `db3db6f` prototype code and tests, `624a32b` corpus and build script, `65cf672` test protocol, test note and glossary, `1b845e8` requirements, backlog and agent rules. Nothing is pushed. `main` was fast-forwarded to `spike/prototype` and the tag `spike-final` marks the last spike commit.
- Untracked on purpose: `.agents/` (spike and review reports) and the throwaway parts of `spikes/` (spike evaluator, prefilter script and results, configs).
- `npm test` (473 tests on branch `tray-search-dom`, 2026-12-17), `npm run lint` and `npm run build` pass. The spike branch history before the cleanup is tagged `spike-final`.

## What the spike proved

- Formulas in plain text become clickable without markers, in Reading view and in Live Preview. Source mode stays plain. Switching the plugin off gives plain text again, with no reopen of the note.
- Tables are rendered widgets in Live Preview. The table-cell path (the post-processor) handles them in both modes. A callout with the caret inside it becomes editable lines, and the Live Preview marks handle it.
- A click rolls, shows a notice with the total and the outcome (`N - failed` or `N - succeeded`), and fills the tray without opening it or moving the focus. Partial fills (`DC N plus`, cumulative percent, `+N bonus`, `-N penalty`) fill the tray and roll nothing.
- Keyboard: Tab and Enter or Space work in Reading view. In Live Preview, the command **Roll formula at cursor** works.
- Every test in the desktop sitting and the tablet sitting of the spike protocol (`git show spike-final:docs/spike-testing.md`) passed (2026-12-14 to 2026-12-17).

## Decisions to keep

- No user question is open in the requirements. Q44 (division rounding) is answered, see below. Q41 (`1d20-N+` for a penalty) and Q43 (remove the setting **Mobile notification behaviour**) are closed. Q42 (the notice stack may cover the sidebar toggle button) is moot, because B12 is withdrawn.
- Q36 (revised again, 2026-12-17): the plugin uses Obsidian's own notice on every platform. The user accepts the pile of Obsidian's notices on a tablet and a phone. Backlog B12 (a plugin-owned vertical stack) is withdrawn.
- Rounding (Q44, answered 2026-12-17, backlog B19): a division rounds down where it happens (floor: 28.5 gives 28, -3.5 gives -4). Every other fraction rounds half up (decision 1, Q40: `5*0.5` gives 3). `(8d8 + 16) ÷ 2` with dice summing to 41 shows `57/2`, then `28`. The user chose this until conclusive guidance says otherwise. Requirements: REC-08, RES-03, RES-04.
- Tray look (the user, 2026-12-17): the tray input matches the Search pane. A circled X clear button and **Roll** sit inside the box (B20). The tray DOM follows the Search pane, so Obsidian's search styles apply. The user gives the visual overrides after B20. The input row stays fixed at the top while only the log scrolls (TRY-01). The log shows each reduced group before the result (RES-04).
- Principle (the user, 2026-12-17): use Obsidian's native features. The user's own requirements apply only where no native feature exists. The reason is a smaller attack surface and a smaller maintenance surface.

## Product build plan

The plan is in [`docs/product-build-plan.md`](product-build-plan.md) (2026-12-17). The user's decisions below supersede its open-decision sections where they differ. It holds the open decisions D1 to D3 and O1 to O10, the milestones M0 to M5, the product test strategy and the first three tasks. Read it before you start the build.

## Decisions on the build plan (the user, 2026-12-17)

- D1: merge. Tag the last spike commit `spike-final`, then fast-forward `main` to `spike/prototype`. Remove the spike-only code in a separate commit.
- D2: remove all four spike-only items: the diagnostics modal, the console accessor `ttrpgDiagnostics()`, the cumulative tally and the setting **Enable formula recognition**. The support command was for testing only.
- D3: no automated Obsidian test harness now. Use the unit tests and a short manual regression pass. Check the plugin once by hand on a public Obsidian build. Revisit a harness if an Obsidian update breaks the plugin.
- O1: the roll history survives a restart (TRY-02 is now requested). This changes the data model before M3.
- O4: the user has a phone but rarely uses it for this, because the screen is small. Do not limit the plugin to a screen size. Keep phone testing small.
- O7: GitHub account `arnoesterhuizen`, repository `obsidian-ttrpg-dice`, public. The `gh` command line tool is installed and signed in. Creating and pushing the repository is a step of the release milestone. Confirm with the user before the first push.
- O2: accepted. Clear the input only after a successful typed roll. On an error or an unfinished formula, leave the input alone.
- O3: the B3 example list starts simple and adds complexity step by step, because new users may not know dice syntax. Start with `d20`, then `2d20`, and so on up to `2d6+3`, `4d6dl`, `2d20kh` and `1d20>=15`. The exact list and order are set in the M3 design step. A unit test evaluates each example.
- O5 (revised): remove the diagnostics modal and the event log. Keep no error record and do not log to the console. This follows the rule "No `console` in plugin code" in `AGENTS.md`. Isolate errors silently (REC-07). Add a record later only if a bug needs evidence.
- O6 (changed 2026-12-17): first version `0.1.0`. `minAppVersion` is `1.16.0`. The user did not run the load test HT-33 and accepted `1.16.0` as the minimum. HT-33 is retired. `manifest.json` and `versions.json` hold `1.16.0`.
- O10: release by hand first (`gh release create` or the web page). A workflow can follow later.
- O8 (revised): table lookup is a separate plugin, to be built. This plugin (0.1.0) never had it, so nothing stops working. The README states that this plugin does not do table lookup and points to the separate plugin once it exists. It is a departure from the old plugin, not a loss. O9: resolved by U-05. No open decisions remain.

## Next steps

1. Done 2026-12-17: task 1 of section 10 of the build plan, M0, the documentation baseline. Requirements revision 15 holds B1 to B5, B12, TRY-02 and TRY-03 as user-requested, and the decisions above. `AGENTS.md`, `CONTRIBUTING.md` and `README.md` name revision 15. A separate reviewer checks the edit, and the user reviews the working tree before the commit.
2. Done: task 2 (M1), the merge and the removal of the spike-only code, as D1 and D2 decide. The plugin has no diagnostics modal, no console accessor, no tally, no event log and no setting **Enable formula recognition**. Recognition is always on. The test count fell from 396 to 339. The span-count test moved to `test/recognise/test-note-counts.test.ts`. Manual test T49 (parts A and B) is still to do by hand, without the setting steps.
3. Closed: task 3 (M2), the vertical notice stack (B12). The user withdrew B12 on 2026-12-17. The plugin code, styles, tests and the tablet how-to guide for the stack are removed. Every platform uses Obsidian's notice. The setting **Mobile notification behaviour** stays removed (Q43). No device test T80 is needed. Next: task 4 (M3), the tray items B1 to B5.
4. Built on branch `feat/persist-history` (2026-12-17), now merged into `main`: the saved roll history (TRY-02, decision O1). The plugin saves the history in the key `history` of `data.json`, next to the settings, with `saveData` and `loadData`. The code is in `src/data-store.ts` and `src/roll/history-codec.ts`. The data model has no version field. The plugin writes after a roll (one second delay) and on unload, and it keeps at most 200 entries. A damaged saved history gives an empty history, with no error and no console output. `npm test` passes with 375 tests. ACCEPTED (the user, 2026-12-17): HT-03 (desktop restart: history and setting survive) and HT-22 (tablet: tap a formula, restart, history and setting survive) passed on the build from current `main`. TRY-02 is accepted. The results are in the ledger of [Run the manual tests](how-to/run-manual-tests.md). Obsidian Sync collisions of `data.json` are UNVERIFIED and the plugin does nothing about them. The control that clears the history is not built.
5. User decision, 2026-12-17: the history shows only in the tray log. The example list (B3) does not repeat it. The requirements (B3, B4, TRY-03) and the backlog say so. Next: task 4 (M3), the tray items B1 to B5. The tray log click (B4) and the example list (B3) are separate tasks.
6. Done 2026-12-17: the three stale device tests S47-11, S47-17 and S47-18 are closed in the requirements.
7. Fixed on branch `fix-first-run-click` (2026-12-17), now merged into `main`: backlog B13. After the user turned the plugin on in **Settings**, a click in Reading view did nothing. Cause: Obsidian 1.16.1 opens **Settings** in its own window, and `activeDocument` is that window's document while it is open. The plugin put its listeners and its live region there. The suspected cause, a missing `data.json`, was wrong. The fix in `src/features.ts` uses the main window document, and the document of every window that shows a note. `npm test` passes with 390 tests. The user confirmed the fix in the real app (commit `520824d`): every step of [Check a click after you turn the plugin on in Settings](how-to/verify-click-after-turning-plugin-on.md) passed except step 12.
8. Found 2026-12-17: backlog B14. In Reading view of a note that has properties, Tab does not reach a formula after a click. The cause is most likely native Obsidian behaviour. It is not proven. The plugin code does not stop Tab (see B14). No probe result exists yet, so the check on a note with no properties is UNVERIFIED. No workaround is built. The user decides between: accept and document, switch to Live Preview and use the command **Roll formula at cursor** (it needs an editor, so it does not work in Reading view), or a narrow change. Step 12 of the guide uses the console to focus `+9`.

9. Built on branch `ui-tweaks-trace-minver` (2026-12-17), not merged. HT-30 and HT-31 passed, so the example list is accepted as built. HT-33 is retired and `minAppVersion` is `1.16.0` (O6). Five changes follow the user's requests of 2026-12-17. (a) The tray input is Obsidian's `SearchComponent`. It gives the circled X inside the box. It meets the requirement, so no custom button exists. (b) The input row and the error line stay fixed at the top. Only the log scrolls. (c) The trace shows each reduced group, at most 4 lines. (d) `minAppVersion` is `1.16.0`. (e) A division rounds down (Q44, B19). Unit tests cover (a) to (c) and (e). The look and the scroll are UNVERIFIED in the app (happy-dom has no layout). Two new hand tests close this: HT-34 (desktop, 8 minutes) and HT-35 (tablet, 6 minutes). Both block the release. They also cover whether the example list still works on the new input element. Next: run HT-34 and HT-35, then merge the branch and continue with M4 (the corpus, the recogniser and the real-vault dry run).
10. Built on branch `tray-search-dom` (2026-12-17), not merged: backlog B20. The tray DOM matches the Search pane (TRY-01). The view holds `search-row`, the error line and `search-result-container`. **Roll** is a `div` inside the input box, as a right decorator, with the button role and Enter or Space. Each log entry is a `search-result`. The wrapper `ttrpg-tray-top` is gone. The plugin CSS that imitated the inherited classes is removed, and no new visual override exists. `npm test` passes with 473 tests. The look and the layout are UNVERIFIED (happy-dom has no layout). The inherited styles show three risks: text can run under **Roll**, the tray may have a double margin, and the **Roll** touch target is small. The report of the branch lists them with options. Next: the user gives the visual overrides, then run HT-34 and HT-35 on the build of commit `fd482f6` or later. A rebase changes that commit id, so update the id in the manual test guide.

## Lessons for the next agent

- Before you write any test plan, follow the skill `~/.kiro/skills/test-strategy-design.md` or the recipe `~/.kiro/workflows/design-test-strategy.workflow.json`. The protocol of this spike needed many rewrites because the strategy came after the tests.
- Every document follows Simplified Technical English (Tier 1 for steps, Tier 2 for notes) and the shared glossary. Put the rule text in each brief, because a sub-agent cannot read global steering.
- A protocol edit needs a separate reviewer. Do not let the author review its own edit.
- Do not edit `docs/how-to/run-manual-tests.md` while the user tests from it. Its reasons and the retired tests are in `docs/reference/test-coverage.md`.
- Do not register a listener or put an element on `activeDocument` in `onload`. The user may turn the plugin on from **Settings**, which is a separate window (B13).
- A guard test that models Obsidian can pass while the real app fails (the tally did). Check a test aid on the device before you depend on it.
