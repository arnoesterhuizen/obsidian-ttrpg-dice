# Manual test protocol: revision record

This note is for the person who maintains the [manual test protocol](spike-testing.md). Skip it when you run the tests. The terms are in the [glossary](glossary.md).

## Pilot changes

The pilot (HT-01 to HT-05) changed the template and the tests in these ways:

1. Each test now gives one expected result for each step that needs one. The pilot tests grouped 2 or 3 results in one line.
2. A step that depends on a state now says what to write down first. In the pilot, HT-02 failed once and nobody had written down if `+9` had link style.
3. Every test counts new tray entries from a sentinel entry. The tray log now survives a restart, so it is never empty and its length never says how many rolls you made.
4. Every On failure line asks what you did to recover. The pilot result "fail, then pass after a reload" did not say which reload.
5. Every Result line has a Device field. The pilot did not say if HT-04 ran on the tablet.
6. HT-03 had fewer than 3 entries in a new vault, but it asked for the top 3. It now rolls a third entry first. It also checks that the setting **Notification duration** survives the restart.
7. HT-01 and HT-04 now name the view mode. HT-04 now says how to open the command palette on a tablet.
8. HT-05 now also checks that a formula is plain text after the plugin is turned off.
9. The list of features that are not built stays short. It names only what a tester could wrongly look for.
10. The sittings now have a priority for each test, so you can drop the lowest priority first.

## Quality gate pass 1 changes

1. HT-07 no longer clicks a block ID in Reading view. Reading view does not draw a block ID. HT-11 checks the block ID in Live Preview.
2. HT-14 now counts tray entries, so a roll from the earlier click cannot hide a command that does nothing.
3. HT-05 and HT-15 now open the note and switch to Reading view in their steps.
4. HT-20 records the counts and has no pass limit.
5. The ledger has a Build column. A test runs again when the build ID is different.
6. The terms callout, stat block, command palette, Properties panel, fenced block and block ID are in the glossary. The protocol now says caret and not text cursor.
7. The command `Open dice tray` has its own section, Open the tray.

The pilot results are in the results ledger of the protocol. HT-04 is open. HT-05 was not run. HT-03 changed, so run it again.
