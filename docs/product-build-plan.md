# TTRPG Dice: product build plan

Tier 2 document. Terms follow [the glossary](glossary.md). Requirement IDs refer to [the requirements](dice-roller-requirements.md) (revision 15, which contains the amendment of 2026-12-17; the plan was written against the previous revision). Backlog IDs refer to [the backlog](backlog.md).

Labels: VERIFIED means I read it from a file or a command output in this investigation. INFERRED means it follows from verified facts and nobody ran it. UNVERIFIED means nobody checked it.

This investigation was read-only. I ran `npm test` (it passed, 396 tests) and `git` read commands. I wrote only this file.

Status (2026-12-20): this plan is history. It was written on 2026-12-17, before the first release on 2026-12-18. The milestones M1 to M5 are done or closed, and the branches that it names as current are merged. The current state is in [the handover](handover.md). Text below that describes the spike branch as current describes the state of 2026-12-17. The user decides whether to keep this file (decision D2 of the cleanup report).

Update of 2026-12-17: the user withdrew B12 (the plugin-owned vertical notice stack). The plugin uses Obsidian's own notice on every platform, and the user accepts the mobile pile. Principle: the user prefers Obsidian's native features, and their own requirements apply only where no native feature exists. Every text below that asks for the stack (B12, M2, T80, U-01) is history. Milestone M2 is closed with no work. The sections are kept so that the record stays whole.

## 1. Summary

1. The prototype is close to a product. It meets every requirement except the backlog tray items B1 to B5. (When written, B12 was a second gap. The user withdrew B12.) [VERIFIED by the spike ledger and the source]
2. All 63 active spike tests passed on a desktop and a tablet. No other requirement failed on a device. [VERIFIED, `spike-final:docs/spike-testing.md`, Part 1]
3. The first release needs five work blocks: remove the spike-only code, (B12 stack: withdrawn) build the tray items, align the corpus and the recogniser with the baseline, and release the build. A sixth block is the cut-over in the user's vault.
4. (Withdrawn.) The riskiest block was B12. The user chose Obsidian's own notices and accepts the mobile pile, so this risk is gone.
5. The biggest unmeasured risk is the Obsidian build. Every device test ran on Obsidian 1.16.1, which has no public release. The latest public release is 1.15.1. [VERIFIED, `desktop-test-tooling.md`, section 2]
6. Three decisions are open and belong to the user: D1 (merge or rebuild), D2 (spike-only code), D3 (test harness). My recommendations are in section 2. Six smaller points are in section 9.

## 2. Open user decisions

I do not decide these. Each has options, consequences and a recommendation.

### D1. Merge the prototype into `main`, or keep it as reference and rebuild

State: `main` is at `306face`, the scaffold. `spike/prototype` is six commits ahead. `git merge-base` returns `306face`, so a fast-forward merge is possible. [VERIFIED] The handover says four commits. The branch has six, because two documentation commits came after the handover text. [VERIFIED, `git log main..spike/prototype`]

Option A: fast-forward `main` to `spike/prototype`, then evolve the prototype into the product.
- Consequence: the 396 tests, the 118-case corpus and every device result stay valid for the same code. [VERIFIED for the tests]
- Consequence: the spike history stays in `main`. The spike-only code leaves in a separate commit (milestone M1).
- Consequence: the module boundaries already match `CONTRIBUTING.md`. `src/main.ts` has 23 lines. Pure modules are `src/core`, `src/recognise` and `src/settings.ts`. [VERIFIED]
- Risk: spike shortcuts survive unseen. Milestone M1 and the review in milestone M4 reduce this.

Option B: keep the branch as reference and rebuild clean modules on `main`.
- Consequence: every device result stops applying to the new code. The manual regression set (section 6.4) would have to carry the full 63-test weight again. [INFERRED]
- Consequence: the subtle behaviour is re-earned: the Reading text flatten with its node map, the Live Preview table-cell path, and the tray pull model. These cost the spike most of its effort. [INFERRED from the S1, S2 and S5 reports]
- Benefit: a clean history and no spike residue.

Recommendation: Option A. The code is device-verified, and the spike-only parts are separable (they carry the label PROTOTYPE-ONLY in `src/features.ts`). Tag the final spike commit (`spike-final`) before the removal so the reference stays. The user must ask for the merge. `CONTRIBUTING.md` forbids an agent to switch branches or merge unasked.

### D2. What happens to the spike-only code

Four items. The modules and the size are in the table.

| Item | Where | Size | Product requirement behind it |
|---|---|---|---|
| Diagnostics modal | `src/ui/diagnostics-modal.ts`, `src/diagnostics/report.ts`, `collect.ts`, `snapshot.ts`, `counts.ts` | about 540 source lines (five files, summed from line counts) | None. The label in `features.ts` is REC-07, but REC-07 asks only that one bad formula leaves the others clickable. |
| Console accessor `ttrpgDiagnostics()` | `src/diagnostics/console-accessor.ts` and the wiring in `src/features.ts` | 23 lines | None |
| Cumulative tally | `src/diagnostics/seen.ts` | 235 lines | None. Backlog B8 removed it as irrelevant. |
| Setting **Enable formula recognition** | `src/settings.ts`, `src/ui/settings-tab.ts`, and the `isEnabled` parameter in 8 modules | small, but threaded widely | PE-02 asks that enabling or disabling the plugin changes no note. Obsidian's own plugin switch does that. The T49 test passed it. [VERIFIED] Backlog B9 removed the setting as a test aid. |

Source for the module list: `rg` for `isEnabled` and `enableRecognition` across `src` and `test`. [VERIFIED]

Test impact of full removal: `test/diagnostics/seen.test.ts` (26 tests), `snapshot.test.ts` (24) and `event-log.test.ts` (7) leave. That is 57 of 396 tests. [VERIFIED]

Two hidden dependencies must survive the removal:
- `test/diagnostics/snapshot.test.ts` holds the test "the test note and the per-section counts the protocol quotes". It proves that the recogniser finds 192 spans and 22 fills in `docs/spike-test-note.md` (20 fills before the word operand rule REC-14 added two). It is the automated twin of every Reading click walk. Move it to `test/recognise/` before you delete the diagnostics module. [VERIFIED by `protocol-redundancy-risk.md`, section 2.2]
- `EventLog` is also the place where failures are recorded (`pushError` in `src/notify/notices.ts`). Whether a product keeps any error record is open point O5.

Option A: remove all four items from the product.
- Consequence: the tester loses the tablet event log. The tablet needed it only because the old newest-in-front mode hid notices (`spike-final:docs/spike-testing.md`, Part 0). B12 is withdrawn, so on a tablet the mobile pile can still hide a notice. The tray holds every roll. [INFERRED]
- Consequence: tests T01, T23, T51, T77 and T78 use the modal or the accessor, so they need new steps (section 6.4).

Option B: keep the modal and the event log as a user-facing support command.
- Consequence: this adds a surface no requirement asks for. `CONTRIBUTING.md` says to stop and ask when no requirement ID fits. It needs copy, a glossary entry and maintenance.

Option C: keep all four behind a development build flag, and remove them from the release bundle.
- Consequence: you test one bundle and ship another. The manual regression pass must then run on the release bundle, so the aids would help only during development.

Recommendation: Option A for the tally, the accessor and the setting. For the modal, Option A as well, unless the user wants a support command (then Option B with a requirement ID). Reason: the user's verdicts in the backlog already call the tally and the setting irrelevant, and the tray holds every roll, so the tablet does not need the event log (B12 is withdrawn).

### D3. An automated Obsidian test harness now, or unit tests plus a short manual pass

State: unit tests run in Vitest with happy-dom and a mock of the `obsidian` package (`test/mocks/obsidian.ts`, 59 lines). No test uses a real `EditorView`. [VERIFIED by `protocol-redundancy-risk.md`] `desktop-test-tooling.md` finds that an agent could run about 39 of 63 spike steps through an isolated Obsidian instance. All tablet steps stay manual. [VERIFIED, section 5 and section 7 of that report]

Option A: no harness for the first release. Use the unit tests and the short manual regression set (section 6.4).
- Consequence: the release depends on one manual desktop sitting and one manual tablet sitting.
- Consequence: a regression after an Obsidian update shows up only when you test again.

Option B: build a harness now. The report names three routes: the installed `Obsidian.exe` with `--user-data-dir` and `--remote-debugging-port` (plan B), `obsidian-integration-testing` (plan C), or `wdio-obsidian-service` (plan C). None was run. [UNVERIFIED]
- Consequence: it needs new dev dependencies and a sandbox outside the repository. The trial of plan B is a short experiment. The suite costs more.
- Consequence: the libraries download public builds. They would test 1.15.1, not the insider 1.16.1. [VERIFIED, section 3 of that report]
- Consequence: the open risks of the first release are device behaviours (taps, and Obsidian's notice pile on a tablet). A harness cannot resolve them. [INFERRED]

Option C: no harness now. After the first release, run the plan B trial as a timeboxed experiment and decide again.

Recommendation: Option C. The uncertainties that decide the first release are tablet-only. The desktop paths already passed. The one place a harness helps is uncertainty U-03 (the plugin on a public Obsidian build). Install the public build by hand for that single check. Revisit the harness if an Obsidian update breaks the plugin.

## 3. Evidence

### 3.1 State of the prototype

| Fact | Evidence |
|---|---|
| 396 tests in 21 files pass | `npm test` run during this investigation [VERIFIED] |
| Plugin id `ttrpg-dice`, version `0.0.1`, `minAppVersion` 1.13.0 (changed to 1.16.0 on 2026-12-17, decision O6), `isDesktopOnly` false | `manifest.json`, `versions.json` [VERIFIED] |
| `1.13.0` is the first version with the declarative settings API that `src/ui/settings-tab.ts` uses | `@since 1.13.0` on `getSettingDefinitions` in `node_modules/obsidian/obsidian.d.ts` [VERIFIED] |
| The corpus had 118 cases when this plan was written (133 after REC-13 and REC-14), with 23 pinned deviations | `test/fixtures/corpus.json` and `known-deviations.json` [VERIFIED] |
| The evaluator rounds half up and treats the period as a decimal point | `describe` blocks "decimals" and "round half up" in `test/core/evaluate.test.ts` [VERIFIED] |
| The roll history lives in memory (limit 200) and nothing persists it | `src/roll/history.ts` header comment [VERIFIED] |
| The tray shows step lines and expands the dice-listed line on tap or Enter | `src/ui/tray-render.ts` [VERIFIED] |
| The tray has no Roll button, no Clear button, no syntax list, and a click on a history entry does nothing | `src/ui/tray-view.ts`, `tray-render.ts` [VERIFIED] |
| Mobile notices use "newest in front" (hide older) or "Obsidian default", chosen by a setting | `src/notify/notices.ts`, `src/settings.ts` [VERIFIED] |
| `styles.css` uses `--link-color` and `--cursor-link` | `styles.css` lines 14, 17, 21, 102 [VERIFIED] |
| The Live Preview extension has no `EditorView` test | `protocol-redundancy-risk.md` [VERIFIED] |
| The two corpus files are byte-identical today | SHA-256 `6F7ADB55...54B27E` for both [VERIFIED] |

### 3.2 Findings that need action

1. Before M0, `CONTRIBUTING.md` named revision 11 of the requirements, `AGENTS.md` named the previous revision, and `README.md` named revision 11 and said "skeleton, not usable yet". M0 set all three names to revision 15. [VERIFIED when written] Requirement section 10.4 item 10 already lists the first.
2. The corpus exists twice: `spikes/corpus.json` (built by `spikes/scripts/build-corpus.mjs`) and `test/fixtures/corpus.json` (the copy the tests read). They matched then. Later update: the spike copy and its builder are removed, and `test/fixtures/corpus.json` is the only copy.
3. The repository has no git remote and no `.github` folder. Nothing is pushed and no release workflow exists. [VERIFIED, `git remote -v` printed nothing, `git ls-tree` shows no `.github`]
4. Every device result is for Obsidian 1.16.1. The installer is 1.15.0. The user's `obsidian.json` has `"insider": true`. GitHub has no `v1.16.1` release. [VERIFIED, `desktop-test-tooling.md`, section 2]
5. The real vault `out` already had `ttrpg-dice` in `community-plugins.json`, with a `main.js` equal to the repository build, at the time of that report. [VERIFIED by that report, may have changed]
6. The generator config `fivetools-md.yaml` reads `dice_roller: false` at line 377 today. [VERIFIED] Whether `out` was written with that value is UNVERIFIED. The requirements make no claim about it (header of 1.3).
7. The submission route changed. The Obsidian developer docs now describe the Community directory at community.obsidian.md, not a pull request to `obsidian-releases`. [VERIFIED, fetched `Submit your plugin.md` from `obsidian-developer-docs`] `AGENTS.md` still says only "follow the process".
8. The spike measured one phone behaviour: none. All device tests ran on a tablet. [VERIFIED, device column of Part 1]

## 4. Scope of the first release

Release values: first release, later, out of scope. The user's verdicts decide where they exist. Where they do not, I say INFERRED.

### 4.1 Requirements

| ID | Release | Reason |
|---|---|---|
| PE-01 to PE-08 | First release | Binding constraints. The prototype meets them. T49, T26 to T29 passed. |
| REC-01 to REC-05, REC-07 to REC-12 | First release | Implemented. Pinned by the 133-case corpus and the recogniser unit tests. REC-06 stays retired. |
| REC-13, REC-14 | First release [INFERRED from the merge order] | The user decided them on 2026-12-18 and did not name a release. The branch `recogniser-cues-b21-b24` merges into `main` before the first release. The handover next step is the merge and then the release. Pinned by the 133-case corpus and the recogniser unit tests. |
| TBL-01 | First release | Implemented through the post-processor path. T30, T31, T32, T36 to T38 passed. |
| RES-01 | First release | B12 is withdrawn. Obsidian's own notice is used on every platform, and the mobile pile is accepted. |
| RES-02 to RES-04 | First release | Implemented. B1 changes the tray line display only. |
| RES-05 | First release | Keep K5. `styles.css` uses the theme link colour. Acceptance in the light and dark theme is not yet tested (U-12). |
| RES-07 | First release | The duration setting stays. The setting **Mobile notification behaviour** goes (Q43). |
| INT-01, INT-02 | First release | Keep K3 and K4. T24, T25, T34 passed. |
| INT-03 | First release | Reading keyboard (T45, T66) and the command **Roll formula at cursor** (T46) passed. The live-region announcement is UNVERIFIED (U-06). |
| TRY-01 | First release | Implemented. B2 and B3 extend it. |
| TRY-02 | First release if the user keeps K1 (open point O1) | Baseline says Keep until the user says drop. Persistence is not built. |
| TRY-03 | First release | The user requested it through B4. The requirement label changes to [USER] in the next revision. |
| TRY-04 | First release | Implemented. T40, T41, T73 passed. |
| ENV-01 | First release | T23, T37, T77, T78 passed. |
| ENV-02 | First release for the tablet. Phone UNVERIFIED | No phone test exists. See U-02. |
| TBL-02, TBL-03, REC-06, RES-06 | Out of scope | Retired by user decision (Q12 and others). |

### 4.2 Backlog

| ID | Release | Reason |
|---|---|---|
| B1 | First release | User request. It removes a duplicate line in the tray. Suspected fix site is `src/ui/tray-render.ts`, verify first. |
| B2 | First release | User request. Roll and Clear buttons in the tray input. |
| B3 | First release | User request. The example list must match the evaluator (only `>=` and `<=`). The History section of the search-box pattern is not in scope. |
| B4 | First release | User request. It makes TRY-03 a user request. |
| B5 | First release | User request. See open point O2 for the interplay. |
| B12 | Withdrawn | User decision of 2026-12-17: keep Obsidian's own notices. |
| B6 | Done | `AGENTS.md` names revision 15. |
| B7 to B11 | Out of scope | Removed by the user as irrelevant or not a problem. |

### 4.3 Items outside the requirements

| Item | Release | Reason |
|---|---|---|
| Tablet verification on the public Obsidian build | First release | It is a release gate (U-03). |
| Phone verification | Later, unless the user tests on a phone | No device evidence. The README must say "tablet tested" if the phone stays untested. |
| Screen reader announcement test (S47-11, S47-19) | Later or never | The user does not use a screen reader (T47). |
| Fallback (c) for taps in Live Preview | Out of scope | Not built. Q39 and T74 settle it for this user. |
| Test harness (D3) | Later | Recommendation in D3. |
| Table lookup and roll plugin | Out of scope | Q12 moved it to a separate plugin. This repository has no plan for it. [UNVERIFIED] |
| Advantage scanning in note text, other comparison operators, hover information | Out of scope | Retired or decided in the requirements. |

## 5. Milestones

The order puts the highest risk first among independent work, and then moves toward the release. Each milestone leaves `npm run build`, `npm run lint` and `npm test` green.

### M0. Decision gate and housekeeping

Covers: requirement 10.4 item 10 and the acceptance of B1 to B5 and B12 into the baseline.

Work:
- The user answers D1, D2 and D3 and the points in section 9 that block M1 to M3.
- Write revision 15 of the requirements: accept B1 to B5 and B12, label TRY-03 as [USER], record the decisions, close Q-numbers if any open.
- Correct the stale revision numbers in `CONTRIBUTING.md` and `README.md`. Update `docs/handover.md`.
- Decide where the corpus lives. Done: `test/fixtures/corpus.json` is the only copy, and the `spikes/` folder is removed.

Reuses: all prototype modules unchanged. Replaces: nothing.

Risks:
- The handover lesson says a document edit needs a separate reviewer. [VERIFIED, handover]
- The `spikes/` folder held untracked throwaway files. It is removed.

Done check:
- `main` holds the prototype if D1 is Option A. `npm test`, `npm run lint` and `npm run build` pass.
- `CONTRIBUTING.md` and `README.md` name the same revision as `AGENTS.md`. A reviewer who did not write the edit confirms.

### M1. Remove the spike-only code

Covers: D2 outcome. Requirements touched: PE-02 (kept by Obsidian's own switch), REC-07.

Reuses: `src/recognise/*`, `src/reading/*`, `src/live-preview/*`, `src/roll/*`, `src/core/*`, `src/ui/tray-*`.

Replaces (under D2 Option A):
- Delete `src/diagnostics/*`, `src/ui/diagnostics-modal.ts`, and the wiring in `src/features.ts` (log, counts, seen, accessor, modal command, `onSettingsChanged` branch).
- Delete the setting `enableRecognition` and remove the `isEnabled` parameter from `src/reading/click.ts`, `post-processor.ts`, `src/live-preview/*`, `src/interaction/activate.ts`. Keep the cleanup on unload that calls `unwrapAll`.
- Move the per-section span-count test from `test/diagnostics/snapshot.test.ts` to `test/recognise/`.
- Remove the matching tests (57 of 396) and the matching glossary entries (Accessor, Tally, DIAG, Event log, Diagnostics text, PROTOTYPE-ONLY).

Risks:
- The per-section count test is the automated twin of the Reading walks. Losing it removes the cheapest guard. [VERIFIED]
- Removing `isEnabled` touches 8 modules. A missed call site fails the type check, which is the safety net. [INFERRED]
- Live Preview marks and the Reading click handler must still stop on unload. T49 covers it.

Done check:
- `npm run build`, `npm run lint` and `npm test` pass.
- The test count drops by the removed tests only, and the moved span-count test still passes.
- Manual check T49 (parts A and B) passes on a desktop: off, on and restart give one roll and no double notice.

### M2. B12 vertical notice stack on a tablet and a phone (WITHDRAWN)

Status: the user withdrew B12 on 2026-12-17. The plugin uses Obsidian's own notice on every platform. The code, styles, tests and the tablet how-to guide for the stack are removed. The setting **Mobile notification behaviour** stays removed (Q43). No device test T80 is needed. The text below is history.

Covers: B12, RES-01, RES-07, Q36 (revised), Q42, Q43, ENV-02.

Reuses: `src/notify/messages.ts` (the notice text and the outcome words), `src/notify/live-region.ts`, the duration parser in `src/settings.ts`.

Replaces: `src/notify/notices.ts` (the `Notifier` class with options (a) and (c)), the setting `mobileNotificationBehaviour` in `src/settings.ts` and `src/ui/settings-tab.ts`.

Known facts for the design:
- On a tablet and a phone Obsidian draws a pile. Only the first notice runs its timer, and depth 3 and beyond are hidden. [VERIFIED in the 1.16.1 bundle by the S4 report, effect INFERRED]
- Option (c) showed one notice with no edge visible. Option (a) showed about 10 percent of the newer notices. [VERIFIED, T68 and T70]
- The stack may sit where Obsidian shows its notices and may cover the sidebar toggle button. [VERIFIED, Q42]
- Duration 0 means "until clicked". A click or tap dismisses. Desktop stays on Obsidian's default (Q15b). [VERIFIED, RES-07]
- A swipe does not dismiss an Obsidian notice (T68). The user did not ask for swipe dismissal. [VERIFIED]
- History note: a stack was built and then removed on the same day (the user withdrew B12). `Notifier` now calls Obsidian's notice on every platform. [VERIFIED by unit tests]

Risks:
- Notice internals are not an Obsidian API contract. The spike read the 1.16.1 bundle only. A plugin-drawn stack avoids that dependency but adds its own DOM, theme styling and layering against the mobile drawer and the status bar. [INFERRED]
- Drawn on the wrong layer, the stack could sit under the sidebar drawer or the keyboard. [UNVERIFIED]
- No cap on notices (Q15a). A long stack on a small screen can fill the display. [INFERRED]
- The phone is untested (U-02).

Done check:
- A pure model of the stack (add, dismiss on tap, timed dismissal, duration 0) has unit tests that run in Vitest.
- A DOM test shows that three rapid rolls give three visible notices and that a tap removes one.
- A new manual tablet test (next free ID T80) passes: three rapid rolls show three notices at the same time, each tap dismisses one, and the tray holds all three. The desktop test T44 still passes.
- The build passes with the setting and its settings-tab entry removed. The settings tab on the tablet no longer lists **Mobile notification behaviour**.

### M3. Tray features B1 to B5 and the history decision

Covers: B1 to B5, TRY-01, TRY-02 if kept (K1), TRY-03, TRY-04, RES-04.

Reuses: `src/ui/tray-view.ts`, `src/ui/tray-render.ts`, `src/roll/history.ts`, `src/roll/pending.ts`, `src/interaction/activate.ts`, `styles.css`.

Replaces: nothing. It extends the tray view and the render module.

Work (outcome level):
- B1: the first calculation line no longer repeats the entry header.
- B2: the input has a Roll button and a Clear button that shows only while text is present.
- B3: focus on the input shows syntax examples that the evaluator accepts.
- B4: a click on a history entry puts its formula in the input.
- B5: a typed roll lands in the log and clears the input.
- If K1 stays: history persists through `saveData` and `loadData`, merged with the settings.

Risks:
- RES-01 and Q23 forbid a click on a note formula to focus the input or reveal the tray. The B3 list appears on focus, so it must not appear on a fill. [VERIFIED requirement, INFERRED interaction]
- A click on a note formula overwrites typed text by default. B5 and B4 add two more writers to the input (open point O2). [VERIFIED for the default in TRY-01]
- `saveData` writes the whole object. History and settings must merge. Obsidian Sync collisions of `data.json` are UNVERIFIED (S4 to S7 report).
- B3 must stay in step with the evaluator. Evaluate each shown example in a unit test.
- Tablet focus and the on-screen keyboard behave differently from desktop. T41 and T73 passed for the existing input only.

Done check:
- DOM tests in `test/ui/` cover B1 to B5, including a test that every B3 example evaluates without an error.
- If K1 stays, a settings test covers the merge of settings and history.
- Manual T40, T41 (desktop) and T73 (tablet) pass again, with the new controls present.

### M4. Corpus, recogniser and real-vault dry run

Covers: REC-01 to REC-05, REC-08 to REC-14, PE-03, PE-05, PE-07, PE-08, TBL-01.

Reuses: `test/recognise/*`, `test/fixtures/corpus.json`, `known-deviations.json`, `src/recognise/*`.

Work:
- Confirm the corpus covers decisions 2, 3, 6 and 7 of revision 12. Six lines of the corpus name `Aberrant Spirit`, `Introduction.md` or `conflict`. [VERIFIED count, content UNVERIFIED]
- Review the 23 pinned deviations once more. Each is a span the requirements make clickable and the corpus case did not list. [VERIFIED, `known-deviations.json` header]
- After the user regenerates a plain-mode copy of the vault (cut-over step 4), run the recogniser read-only over it. Report spans per rule. Compare with the dated scans: 10,651 `DC N` matches, 704 `Recharge` matches, about 2,770 `N (+M)` matches. [VERIFIED for the scan figures, from the requirements]

Risks:
- The scan figures describe the vault on 2026-12-13. They move when the vault is regenerated. A mismatch is not automatically a defect.
- The old requirements scan counted text, not recogniser spans. Compare by rule, not by total.

Done check:
- `npm test` passes with the corpus guard.
- A written report lists spans per rule on the plain-mode copy and names any rule that finds a number far from its scan. The user reads it.

### M5. Release candidate and release

Covers: release mechanics (section 7), RES-05 acceptance, U-03, U-11, U-12.

Work: bump version, write `versions.json`, write the README, build, run the release checklist (section 6.5), create the release, submit.

Risks: no remote and no CI exist (section 3.2). The first push and the release need the user's account. The unique plugin id is UNVERIFIED.

Done check: the release checklist in section 6.5 passes, and the GitHub release holds the three assets.

### M6. Cut-over in the user's vault

Covers: the cut-over of section 8. The user runs it. An agent prepares lists and runs read-only scans.

Done check: the three smoke tests in section 8 pass in the real vault, and `dice-roller-lite` is disabled.

### Dependencies

M0 first. M1 after D1 and D2. M2 and M3 are independent of each other and can follow M1 in either order. Do M2 first because it carries the highest risk. M4 follows M3 for the unit work, and its real-vault part waits for cut-over step 4. M5 needs M1 to M4. M6 needs M5.

## 6. Test strategy

Method: the skill `test-strategy-design.md`. Order: register, level split, testability, ranking, pilot, standard, gate, redundancy, ledger.

### 6.1 Uncertainty register (A)

Likelihood figures are my estimates.

| ID | Uncertainty | Rides on | Cost if wrong | Likelihood | Resolving test |
|---|---|---|---|---|---|
| U-01 (withdrawn with B12) | Does a plugin-drawn stack show three or more notices in full on the tablet, dismiss on tap, and honour duration 0? | B12, RES-01, RES-07 | High: the only failing requirement | Medium: new DOM and layering | Level 2 (stack model, DOM test) then level 5 (new tablet test, T80) |
| U-02 | Does the plugin work on a phone, with Obsidian's own notice pile accepted (B12 withdrawn)? | ENV-02, PE-06 | Medium | Medium | Level 5 on a phone if the user has one. Otherwise report: no feasible test, README says "tablet tested". |
| U-03 | Does the plugin work on the public Obsidian build (1.15.1 or newer), not only on insider 1.16.1? | Release, `minAppVersion` | High: users run public builds | Low to medium | Level 5, one desktop smoke pass on a public build. Level 4 only if D3 chooses a harness. |
| U-04 | Does the recogniser's count per rule agree with the dated scans on a plain-mode vault? | PE-03, PE-08, cut-over | Medium | Medium | Level 3 (read-only script over a regenerated copy) |
| U-05 | Do the other plugins in the real vault (definition list, Atlas VTT, dnd-ui-toolkit) double-wrap or hide formulas? | Cut-over | Medium | Medium. S1 found that the definition list plugin rewrites paragraphs, and Atlas VTT wraps plain dice text. | Level 5 in the real vault copy, plus a DOM check for nested spans (desktop DevTools) |
| U-06 | Does a screen reader announce the live region? | INT-03 | Low for this user | Unknown | No feasible test for this user. Report it as a finding. |
| U-07 | Do the Live Preview exclusion names (`inline-code`, `hmd-codeblock`, `blockid`) hold after an Obsidian update? | PE-05, ENV-01 | Medium | Medium over time. The names come from other plugins' sources. | Level 2 (`test/live-preview/line-scan.test.ts`), then level 5 after each update (T29 shape) |
| U-08 | Does persisted history merge cleanly with settings, and survive restart and Sync? | TRY-02 (K1) | Low to medium | Low | Level 2 (settings merge), level 5 (T49 part B shape). Sync is UNVERIFIED and has no feasible test here. |
| U-09 | Does the B1 fix belong in `tray-render.ts` or in the trace module? | B1 | Low | Medium | Level 2 (`test/ui/tray-render.test.ts`, `test/core/evaluate.test.ts`). Verify before editing. |
| U-10 | Do all B3 examples evaluate? | B3, TRY-01 | Low | Low | Level 2 (one test over the list) |
| U-11 | Does a clean install from the release assets work on the tablet? | Release | High | Low | Level 5 (install steps of the spike protocol, Part 2.1) |
| U-12 | Does a formula show the theme link colour in light and dark themes and with the user's snippet? | RES-05 | Low | Low | Level 5, two minutes |

Settled by the spike, no new test: Reading and Live Preview recognition, the table-cell path, the tray pull model, off and on and restart, split pane and pop-out, the performance of the largest note on a desktop and a tablet, taps and caret on the tablet, the hardware keyboard. [VERIFIED, Part 1 of `spike-final:docs/spike-testing.md`]

### 6.2 Level split (B)

| Level | What it answers | Existing coverage (VERIFIED) | New work |
|---|---|---|---|
| 1. Static | Types, lint | `npm run build` (`tsc`), `npm run lint` (ESLint with `eslint-plugin-obsidianmd`) | None |
| 2. Unit | Logic | `test/core/evaluate.test.ts` (104), `normalise` (12), `cues` (38), `formula-run` (32), `source-line` (16), `mask` (11), `settings` (9), `roll/*` (28), `notify/messages` (16) | Tray history merge (M3). B3 examples. |
| 3. Corpus | Which spans the recogniser finds | `test/recognise/corpus.test.ts` (9 tests, 133 cases, 23 pinned deviations) | Real-vault dry run (M4), a script, not a suite |
| 4. DOM (happy-dom) | Wrapping and rendering logic | `test/reading/*` (40), `test/live-preview/*` (24), `test/ui/tray-render.test.ts` (6) | Tray controls (M3). Per-section count test (moved in M1). |
| 5. Harness | Real Obsidian behaviour with trusted input | None | None by default (D3, recommendation C) |
| 6. Manual | Device, feel, theme, install | Spike protocol, 63 active tests | Regression set (section 6.4), new tests for M3 |

The 396 tests split by file as listed. Level 4 has no real `EditorView` test. That gap stays, and manual tests T77 and T78 cover it. [VERIFIED for the gap]

### 6.3 Testability (C)

Proposals and costs. The user approves them before I change anything.

1. Observation points that stay after D2 Option A: the DOM selectors `[data-ttrpg-roll]`, `.ttrpg-roll-lp`, `.ttrpg-live-region[role=status]`, `.ttrpg-tray-input` (B12 is withdrawn, so there is no notice container to observe). [VERIFIED for the first four, `desktop-test-tooling.md`, section 2] Cost: low.
2. A desktop tester counts spans with DevTools (Ctrl+Shift+I). A tablet tester judges by sight. Every expected result in the regression set must be visible in the notice, the tray or a highlight. Cost: tests T01, T51, T77 and T78 are rewritten.
3. (Withdrawn with B12.) The plan asked for an injectable clock in a notice stack. No stack exists, so the item has no work.
4. A read-only recogniser script over a vault copy for M4. It needs no change to the plugin because the recogniser is a pure function in `src/recognise/index.ts`. [INFERRED from `features.ts` and the module list]

### 6.4 Manual regression set (D, F)

The set is small. Each test resolves a named uncertainty or guards a verified behaviour that M1 to M3 can break. Estimated time is mine. Nobody timed it.

Desktop sitting, about 30 minutes (estimate):

| Spike test | Reuse | Guards | Needs rewrite after D2 Option A |
|---|---|---|---|
| T78 | Section 17 marks and widget, both caret states | ENV-01, TBL-01, REC-02 row label, U-07 | Yes. It uses the console accessor. Use a DevTools count. |
| T77 | Live Preview spans in a body section | ENV-01 | Yes. Same reason. |
| T38 steps 4, 6, 7 | Callout table with the caret inside | TBL-01, Q21 | No |
| T32 steps 5, 6 | Row label in a plain table in Live Preview | REC-02, Q21 | No |
| T40, T41 | Tray fills while closed. Pull model, focus, typed formula | RES-01, TRY-01, TRY-04, Q23, M3 | Extend for B2, B4, B5 |
| T49 parts A and B | Off, on, restart. One roll, no double notice | PE-01, PE-02, M1 | Remove the setting steps. Keep Obsidian's plugin switch. |
| T50, T51 | Split pane and pop-out window | Multi-window | T51 uses diagnostics. Rewrite its check as a notice and the tray. |
| T44 | Notice duration, stacking, hover (desktop) | RES-07 | No |
| T45 steps 5, 6 and T46 | Reading keyboard. Roll formula at cursor | INT-03 | No |
| T56 | Performance on the largest note | S8 risk | No |

Tablet sitting, about 30 minutes (estimate):

| Spike test | Reuse | Guards | Needs rewrite |
|---|---|---|---|
| T80 (withdrawn with B12; the ID is not reused) | Replaces T68 and T70. Three rapid rolls, tap dismissal, duration 0 | B12, U-01 | New test. Pilot first. |
| T59 | Taps and caret in Live Preview | Q39 | No |
| T60 | Reading touch pass | ENV-02, Q37 | The user called it convoluted. Write a shorter version under a new ID. |
| T73 | Tray fills with the drawer closed | RES-01 | Extend for B2 and B4 |
| T66 | Hardware keyboard | INT-03 | No |
| T67 | Largest note, scrolling | S8 risk | No |
| T49 part A | Off, on, restart on the tablet | PE-01 | Remove the setting steps |
| T01 (rewrite) | Build and plugin version visible | Release | Now reads the version from **Settings → Community plugins** |

New tests start at T80, because the protocol holds T01 to T79 and IDs are never reused. [VERIFIED, count in Part 1] Write the product protocol as a new file (`docs/release-testing.md`) so the spike protocol stays frozen as history.

Order of the tester's path: start with the desktop sitting in the order above, because T40 and T41 need a settled tray. Then do the tablet sitting.

Run the pilot first (step E): write three tests (T40 extended, T73 extended, T49 revised; T80 is withdrawn with B12), have the user run them, then write the rest.

### 6.5 Release checklist (Tier 1)

Run each step on the release build, not on a development build.

1. Run `npm run build`. Confirm it passes.
2. Run `npm run lint`. Confirm it passes.
3. Run `npm test`. Confirm it passes.
4. Confirm `manifest.json` and `package.json` show the same version.
5. Confirm `versions.json` maps that version to the `minAppVersion` in the manifest.
6. Copy `main.js`, `manifest.json` and `styles.css` into a scratch vault plugin folder named `ttrpg-dice`.
7. If a public Obsidian build is not installed, install one. Record the Obsidian version.
8. Run the desktop regression sitting. Record each result.
9. Run the tablet regression sitting. Record each result.
10. Check the formula colour in the light theme and the dark theme.
11. Confirm the README states the tested devices and the unverified items.
12. Confirm the README states that the plugin makes no network call and has no telemetry.
13. Confirm that `git status` shows no `main.js` and no `node_modules` staged.
14. Create the GitHub release with a tag equal to the manifest version.
15. Attach the three files to the release.
16. Install from the release assets on the tablet. Confirm one roll works.

## 7. Release mechanics

Facts from the Obsidian developer docs. [VERIFIED, fetched `Submit your plugin.md`]
- The repository root needs `README.md`, `LICENSE` and `manifest.json`. `LICENSE` and `manifest.json` exist. [VERIFIED] The README needs a rewrite (finding 1).
- `version` follows `x.y.z`. The release tag must equal it. Obsidian downloads `main.js`, `manifest.json` and `styles.css` from the release with that tag.
- The directory reads `manifest.json` at the head of the default branch. The `id` must be unique across published plugins and cannot contain `obsidian`. `ttrpg-dice` has no `obsidian`. Uniqueness is UNVERIFIED.
- Submission goes through community.obsidian.md with a linked GitHub account. An automated review runs. Fixes need a new release with a higher version.

Facts from the repository rules. [VERIFIED, `AGENTS.md`, `CONTRIBUTING.md`]
- No leading `v` in the tag (the sample `AGENTS.md` rule).
- `main.js` stays out of git. `.gitignore` lists it.
- `id` never changes after release. Command ids stay stable. Current ids: `open-dice-tray`, `roll-formula-at-cursor`. `show-spike-diagnostics` goes with D2.
- Bump `version` in `manifest.json` and add the mapping in `versions.json`. Pin dependencies exactly.
- An agent does not push, switch branches or open pull requests unless asked.

Decisions the mechanics need:

| Item | Proposal | Who |
|---|---|---|
| First version number | `1.0.0` (the example in the Obsidian docs) or `0.1.0` if the user wants a beta label. Open point O6. | User |
| `minAppVersion` | Keep 1.13.0 if the declarative settings API is the floor. The lowest build tested is the insider 1.16.1. Raise to the lowest build you test, or test 1.13.0. Open point O6. **Decided 2026-12-17: `1.16.0`, no load test of 1.13.0 (HT-33 retired).** | User decides, agent tests |
| GitHub repository | Create a public repository and add a remote. No remote exists today. | User |
| Release upload | Manual upload with `gh release create` or the web page, for the first release. No CI exists. A workflow can follow later. | User pushes and creates. Agent may prepare the commands. |
| Submission | Through community.obsidian.md. Fix review feedback with a new release. | User |

## 8. Cut-over from `dice-roller-lite`

Context. The old plugin reads inline code spans that start with `dice:`. The new plugin ignores inline code and reads plain text. [VERIFIED, requirements 3.3 and PE-01] The generator switch is `dice_roller`. Today `fivetools-md.yaml` line 377 reads `false`. [VERIFIED] With `false`, formulas keep the thousands separator. [VERIFIED, config comment lines 380 to 382] Pre-scan of 2026-12-13: the literal `` `dice: `` has 236 matches on 148 lines in 32 notes. The areas are `_templates/` (9 notes), `character/` (3), `Test.md`, `campaign/` (15) and `table/` (4). [VERIFIED, requirements header]

Cross-note table rolls (1,928 references in the baseline vault) have no replacement in this plugin. They belong to a separate table plugin (Q12). The user accepted that. [VERIFIED] This plugin never had this feature. The old plugin's table rolls have no counterpart until that plugin exists (open point O8).

Procedure. Tier 1. Each step names who acts.

1. User: confirm the release checklist (section 6.5) passed.
2. User: copy the vault folder `fivetools-md\out` to a backup location.
3. User: open `fivetools-md.yaml`. Confirm `dice_roller` is `false`.
4. User: regenerate the vault output in plain mode, into a separate folder if the generator allows it.
5. Agent: scan the regenerated output, read-only, for the literal `` `dice: ``. List every note.
6. Agent: run the M4 dry run over the regenerated output. Report spans per rule.
7. User: read the M4 report. Decide whether any rule needs a change.
8. User: rewrite the hand-authored sheets to the expected plain format (Q24). Agent may draft a list of lines, read-only.
9. User: copy `main.js`, `manifest.json` and `styles.css` into `.obsidian\plugins\ttrpg-dice\` of the vault. Use the release assets.
10. User: open **Settings → Community plugins**. Disable `dice-roller-lite`.
11. User: reload Obsidian.
12. User: run three smoke tests in the vault. Roll `DC 15` in a statblock. Roll a table header die. Open the tray and roll `2d20kh+5`.
13. User: keep the `dice-roller-lite` folder for a rollback period. Do not delete it yet.

Rollback. Re-enable `dice-roller-lite` and restore the backup of step 2. [INFERRED]

Agents never delete files in output folders. The user owns steps 2, 4, 8 and 13. [VERIFIED, `AGENTS.md`]

## 9. Other open points

The evidence leaves these undecided. I did not decide any of them.

| ID | Point | Options and recommendation |
|---|---|---|
| O1 | K1: persist the roll history across restart (TRY-02). Baseline says Keep until the user says drop. The prototype keeps history in memory only. | Keep (small `saveData` work, U-08) or drop. Recommend a decision before M3, because it changes the data model. |
| O2 | B5 with B4 and partial fills. A typed roll clears the input. A history click fills it. A note click overwrites typed text by default. | Recommend: clear only after a successful typed roll. Leave the input alone on an error or an unfinished formula. Confirm in the M3 design step. |
| O3 | B3 example list content and layout. | The user supplied a screenshot pattern. Only the contents need approval. Examples: `2d6+3`, `4d6dl`, `2d20kh`, `1d20>=15`. |
| O4 | Does the user have a phone to test? | If no, ship with "tablet tested" and keep U-02 open. |
| O5 | Does the product keep an error record after D2? REC-07 needs error isolation, not a log. | Recommend: no persistent log. Isolate errors silently. Revisit if a bug needs evidence. |
| O6 | First version number and `minAppVersion`. | See section 7. |
| O7 | GitHub repository name, owner and visibility. `manifest.json` names `github.com/arnoesterhuizen`. Whether it is the right account is UNVERIFIED. | User. |
| O8 | Table lookup at cut-over. | Decided: a separate plugin, to be built. This plugin never had the feature, so nothing is lost. State the scope in the README. |
| O9 | Does Atlas VTT overlap with this plugin in the real vault? | Resolved by U-05. The requirements make no claim on whether it is enabled. |
| O10 | Release automation. | Manual first, workflow later. User choice. |

## 10. The first three tasks

Each is sized for one workflow. They are ranked by what they unblock.

1. M0 documentation baseline (docs only, no code).
   - Write revision 15: accept B1 to B5 and B12, set TRY-03 to [USER], record the answers to D1 to D3 and the open points that block M1 to M3.
   - Fix the stale revision numbers in `CONTRIBUTING.md` and `README.md`. Update `docs/handover.md`.
   - Needs: the user's answers to D1 to D3 and O1. A separate reviewer checks the edit. Reason first: every later change must trace to a requirement ID, and B12 and B1 to B5 have none yet.

2. M1 merge and removal of the spike-only code (code, test-first where behaviour changes).
   - After the user asks for the merge, fast-forward `main` and tag `spike-final`. Remove the spike-only code as D2 decides. Move the per-section count test.
   - Verify: `npm run build`, `npm run lint`, `npm test`, and manual T49.
   - Reason second: it shrinks the code that M2 and M3 must change.

3. M2 B12 stack: withdrawn by the user (2026-12-17). Skip.
   - History: the plan asked for a plugin-drawn notice stack. The user chose Obsidian's own notices on every platform and accepts the mobile pile. The setting **Mobile notification behaviour** stays removed. No device test T80 is needed.

## 11. Conclusions

- The first release is a finishing job, not a build from scratch. The remaining product code is B1 to B5 (B12 is withdrawn).
- Most of the risk sits outside the code: the insider-only test build (U-03), the untested phone (U-02), and the cut-over in a vault that runs other plugins (U-05).
- My recommendations: D1 Option A, D2 Option A, D3 Option C. They are recommendations only.
- Nothing in the evidence contradicts a user claim. One discrepancy: the handover says four commits and the branch has six (section 2, D1).

## Sources

- `docs/handover.md`, `docs/dice-roller-requirements.md`, `docs/backlog.md`, `docs/how-to/run-manual-tests.md`, `docs/glossary.md`, `AGENTS.md`, `CONTRIBUTING.md`, `README.md`, `manifest.json`, `package.json`, `versions.json`.
- `src/main.ts`, `src/features.ts`, `src/settings.ts`, `src/notify/notices.ts`, `src/ui/settings-tab.ts`, `src/ui/tray-view.ts`, `src/ui/tray-render.ts`, `src/roll/history.ts`, `test/fixtures/known-deviations.json`.
- `.agents/tasks/desktop-test-tooling.md`, `.agents/tasks/protocol-redundancy-risk.md`.
- `c:\Users\arnoe\GitHub\fivetools-md\fivetools-md.yaml` (lines 376 to 382).
- Obsidian developer docs, "Submit your plugin" (fetched from `obsidianmd/obsidian-developer-docs`).
- `c:\Users\arnoe\.kiro\skills\test-strategy-design.md`.
