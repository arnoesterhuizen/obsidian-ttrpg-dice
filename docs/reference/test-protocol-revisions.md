# Manual test protocol: revision record

This record is history for the person who maintains [Run the manual tests](../how-to/run-manual-tests.md). Skip it when you run the tests. The current reasons and the retired tests are in [Manual test coverage](test-coverage.md). For terms, see the [Glossary](../glossary.md).

The file was `docs/spike-testing-revisions.md` before 2026-12-17. The entries below name steps and tests as they were when each change was made.

## Tray follow-up tests (2026-12-17, later)

1. HT-30 and HT-31 passed. HT-33 was retired before any run, because the user chose `1.16.0` as `minAppVersion`. The steps of the three tests are in `git show 988f75e:docs/how-to/run-manual-tests.md`.
2. The tray input became Obsidian's search box, and the input row became fixed (backlog items B16 and B17). The log shows reduction lines (B18). A division rounds down (B19, Q44, answered by the user); other fractions round half up. The new input element makes the steps of HT-30 and HT-31 stale: they name an x icon outside the box.
3. Two new tests replace them: HT-34 (desktop, 8 minutes) and HT-35 (tablet, 6 minutes). Each answers a question that the unit tests and the mock cannot answer: the look of the native circle with an X, the scroll of the log, and the tap on a 28 pixel target. Both block the release. Neither blocks development.
4. The guide has 2 sittings and about 26 minutes. The author walked the new tests against the checklist. A fresh-eyes review and a first run are still to do.
5. The review of the docs found two faults. Step 12 of HT-35 named no target entry, and several steps had more than one Expected line. HT-35 now taps the lowest `2d6+3` entry. Every step of HT-34 and HT-35 has one Expected line, so HT-34 had 33 steps and HT-35 has 20. The step numbers in [Manual test coverage](test-coverage.md) follow the new numbers.
6. The tray DOM changed to match the Search pane (backlog item B20, branch `tray-search-dom`). **Roll** moved inside the input box as a right decorator. Steps 11 and 34 of HT-34 and step 6 of HT-35 check the new layout. A review found that step 34 had no observable result and that two failure items had no step. Step 11 now asks for the order of **Roll** and the circle. Step 34 checks the left edge of the entries. Steps 35 and 36 add a long formula next to **Roll**. HT-34 has 36 steps. The minutes stay 8 and 6. The traces now include B20.

## Tray feature tests (2026-12-17)

1. The tray features B1 to B5 are built (commits `aa4a0ef` and `e239cc6`). Three hand tests are new: HT-30 (example list, desktop), HT-31 (tray input by touch, tablet) and HT-33 (Obsidian 1.13.0, desktop). Each answers a question that the mock of Obsidian cannot answer. HT-32 (tap on a log entry, tablet) was planned and retired on review before any run. Its tap is step 11 of HT-31.
2. The tests are ranked and marked for blocking. No test blocks development. HT-30, HT-31 and HT-33 block the release. The reasons and the checklist walk are in [Manual test coverage](test-coverage.md).
3. HT-03 and HT-22 are not run again. The tray features changed no code that saves or loads the tray log. Ledger rule 2 now says that a different build ID alone does not make a passed test run again.
4. The guide has 3 sittings and about 40 minutes. HT-33 is 17 of them and runs last, because it replaces the installed Obsidian.
5. The list of known faults in the guide is now one line. The faults of backlog item B1 are fixed. The build check names commit `e239cc6`. The skip steps run `npm run build` first, because the hash must match the new build.
6. A review of the first draft found three faults, and the draft was changed. HT-32 was folded into HT-31. Each Goal is one question. The steps of HT-33 are written out in full, and a step that moves a newer Obsidian app file `obsidian-*.asar` to a scratch folder was added (UNVERIFIED, with a restore in Cleanup).
7. A fresh-eyes review found one fault in HT-31. The check for no notice came before the wait for the notice, and **Clear** puts the focus in the input, so the list or the keyboard can cover the tray log. HT-31 now has 13 steps: the wait is step 6, the close of the list and keyboard is step 10, the log tap is step 11 and **Clear** is step 12.

## Restructure (2026-12-17)

1. HT-03 and HT-22 passed on 2026-12-17. The user accepted TRY-02. The results are in the ledger of the how-to guide.
2. The protocol moved from `docs/spike-testing.md` to `docs/how-to/run-manual-tests.md`. The guide now holds only the procedure: preparation, the two tests, the trace table and the results ledger.
3. The explanation moved to [Manual test coverage](test-coverage.md): what changed since the spike, gates, blocking, retired tests, cut steps and the questions that no hand test covers.
4. Each Goal is one question. Conditions come before commands. The uncertainty IDs (U-nn) are gone from the guide, because their register is untracked.

## Cut to changed behaviour (2026-12-17)

The protocol had 20 active tests and 81 minutes. It now has 3 active tests and about 26 minutes. The cut compared the code of the tag `spike-final` with `main`. The spike passed every test on desktop and on tablet, so only changed code needs a hand test.

1. Kept: HT-02 (the click listener moved to the main window, fix `520824d`), HT-03 (the tray log is saved in `data.json`, new since the spike) and HT-22 (the same on the tablet, reduced to the tap, the typed roll, the restart and the setting).
2. Retired, with a reason against each ID in the protocol: HT-04, HT-06 to HT-09, HT-11 to HT-16, HT-19 to HT-21 and HT-23 to HT-25. The code that they check did not change since the spike, or the test had priority C.
3. HT-03 was marked blocking for the next development step. HT-02 and HT-22 were not blocking. The review fixes of 2026-12-17 changed this (see below).
4. The sentinel entry rule now covers an empty tray log. Prepare the vault deletes the plugin folder, so a new vault starts with an empty tray log.
5. The phone sitting is gone. HT-23 is retired.
6. The ledger records that HT-04 ran on the tablet in the pilot and passed. The pilot record names the build as `0.1.0`, HEAD `03d127e` plus uncommitted changes.
7. The change analysis is in `.agents/tasks/test-plan-cut/analysis.md` (untracked).

## Review fixes (2026-12-17)

The protocol now has 2 active tests (HT-03 and HT-22) and about 25 minutes, or about 20 minutes with the skip steps. The source is the test strategy review of the protocol (untracked, in `.agents/tasks/`).

1. HT-02 is retired. The click guide run of 2026-12-17 is the evidence. It is in the results ledger.
2. A failure of one test no longer stops the other tests.
3. HT-22 uses the tapped `1d20+9` entry as the restart marker. The typed roll `1d1+3` is cut. Step "Leave the field" is now "Tap a blank area of the settings tab". HT-03 and HT-22 compare the calculation lines of the top entry after the restart. Entries have no expand control, so the check reads the lines that always show.
4. The Build column reference, the unobservable "or a later commit" check, the tablet step numbering and the term "cold start" are fixed.
5. The column Blocking is now Gates. HT-03 gates acceptance of TRY-02. The Sync overwrite of `data.json` is a conditional report to the maintainer. Backlog item B15 holds the shape version question.
6. README and protocol say that the cause of the Tab limit is not proven. Backlog item B14 holds the T45 evidence.
7. Prepare the vault has skip steps for a desktop that still runs the click guide build.

## Quality gate pass 1 changes

1. HT-07 no longer clicks a block ID in Reading view. Reading view does not draw a block ID.
2. HT-14 now counts tray entries, so a roll from the earlier click cannot hide a command that does nothing.
3. HT-05 and HT-15 now open the note and switch to Reading view in their steps.
4. HT-20 records the counts and has no pass limit.
5. The ledger has a Build column. A test runs again when the build ID is different.
6. The terms callout, stat block, command palette, Properties panel, fenced block and block ID are in the glossary. The protocol now says caret and not text cursor.
7. The command `Open dice tray` has its own section, Open the tray.

These changes belong to tests that are now retired. They stay here as history.

## Pilot changes

The pilot (HT-01 to HT-05) changed the template and the tests in these ways:

1. Each test now gives one expected result for each step that needs one.
2. A step that depends on a state now says what to write down first.
3. Every test counts new tray entries from a sentinel entry. The tray log now survives a restart, so it is never empty after the first run and its length never says how many rolls you made.
4. Every On failure line asks what you did to recover.
5. Every Result line has a Device field. The pilot did not say if HT-04 ran on the tablet. The user later confirmed that it ran on the tablet and passed.
6. HT-03 checks that the setting **Notification duration** survives the restart.
7. The list of features that are not built stays short.
8. The sittings have a priority for each test.
