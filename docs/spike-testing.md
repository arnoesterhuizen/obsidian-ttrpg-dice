# TTRPG Dice spike prototype: install and test protocol

Revision 9 (2026-12-17). Revision 9 records the results of the desktop sitting and the tablet sitting, and the revised decision on Q36. Revision 8 applies a review to the remaining tests. Revision 7 recorded the results of T40 and T41, rewrote the protocol in Simplified Technical English (STE), and prepared the remaining tests. The previous revision retired T76 and shortened T77. This protocol replaces the first protocol (S1-A1, S2-T1, S47-12 and so on). Part 6 holds the crosswalk from the old test IDs to the new IDs (T01 to T79). It also holds the map from the old note sections to the new note sections.

Terms and abbreviations are defined in the [glossary](glossary.md). Each abbreviation and project term of this protocol has an entry there.

Status: the prototype was built and unit tested outside Obsidian. The agent that wrote this protocol cannot run Obsidian. Every expected result that depends on Obsidian is UNVERIFIED until you run it. The console steps (Part 2.4 and Part 4.6) were checked another way. A test in the repository extracts every snippet of Part 4.6 from this file. The test runs each snippet as the console would, against a snapshot that the snapshot code of the plugin builds from the recogniser output over the text of the note. The test does not prove how Obsidian draws each section. A difference there is a finding. The results already obtained are carried over below. "Could not confirm" and "contradicted" are valid, useful results. Report them as they are. Do not adjust a test to make it pass.

Baseline: `docs/dice-roller-requirements.md`, revision 14. Section 10.3 of that file holds the fuller wording of each old test.

Work only in a scratch vault. Never test in your real vault.

## Changes in revision 9

| Tests | Change | Reason |
|---|---|---|
| T77, T32 (steps 5 and 6), T38 (steps 4, 6 and 7), T44, T56, T68, T70, T59, T60, T73, T66, T67, T01 (tablet) | Results recorded | Your reports of 2026-12-17. Every test passed. Part 1 and the Result line of each test hold the details. The desktop sitting and the tablet sitting are complete. |
| T32, T68 | Observations logged | The click on `+4` in LP opens the cell for editing (backlog B10). A notice covers the sidebar toggle button on the tablet (backlog B11). |
| T68, T70 | Q36 decision revised | Your decision (2026-12-17): notices stack vertically on a tablet and a phone, like the desktop stack. Backlog B12 holds the follow-up. The user answered Q42 on 2026-12-17: the stack may cover the sidebar toggle button. |

## Changes in revision 8

| Tests | Change | Reason |
|---|---|---|
| T44 | One action per step, and the Expected list is keyed by step. Added the requirement ID RES-07 and a restore line under "If it fails". Retired the settings-event check and the hover check. | Review of the remaining tests. Your decision (2026-12-17): the settings event repeats what the steps already show, and the hover tests Obsidian, not the plugin. |
| T56 | Retired the stopwatch time. The test now checks for stalls and one notice near the end of the note. Added the S8 requirement and two delete steps. | Your decision (2026-12-17): the requirements set no time limit, so no time can fail. |
| T59 | Retired the on-screen keyboard observation. | Your decision (2026-12-17): you use a hardware keyboard (see T74). |
| T57 | Retired (Part 4.7). Part 2.1 has no hash steps now. | Your decision (2026-12-17): the test is weak. T34 already hashed the edit note across typing, and `src/` has no call that writes a note. |
| T51 | Result completed: the modal opened in the new window, and the `roll [reading]` line for `1d4` was in the events. | Your report (2026-12-17). |
| T59 | One action per step. The diagnostics check reads the end of the event list, not a count. | Review. A count of lines depends on the other events in the log. |
| T60 | One action per step. Each section has a scroll step. The two tap counts read the diagnostics text with no clock baseline. | Review. A count that compares two clock times is hard to read and could mislead. |
| T66 | One action per step, a keyed Expected list, and a stop step when the Tab key does not move the focus. | Review. The old step held nine actions and named two other tests. |
| T67 | Retired the stopwatch time. The test now checks for stutter and one notice near the end of the note. Added the delete step for the copy. | Your decision (2026-12-17): no time limit exists, so no time can fail. |
| T68 | You write down the numbers in the notice and match them to the `result:` values of the diagnostics. Added the steps that set the duration back to 5. | The notice shows only the total, so the old question about the visible result could not be answered. The old test left the duration at 0. |
| T70 | You write down each number that shows and match the numbers to the `result:` values. Removed the dependency on T68. | Same reason as T68. |
| T73 | One action per step. Added the tray cleanup and the TRY-04 requirement. The Device line names the hardware keyboard. | Review. Ctrl+A needs a hardware keyboard. |
| T77 | Retired steps 5 to 10 (Sections 16 and 17). Section 2 stays. The heading is now "Live Preview spans in a body section". The guard test now checks 3 T77 snippets, not 7. | Your decision (2026-12-17): T32, T37 and T78 cover the plain table and the callout. |
| T01 (tablet) | Retired the mode checks in Reading, LP and Source. The test keeps the text, the `Platform:` line and **Copy diagnostics**. The Device line names the hardware keyboard. | Your decision (2026-12-17): mode detection does not depend on the device, and the desktop run showed all three modes. |
| Glossary | Added Drawer, Hash, Long-press, Modal, Path, Pile, Section, Selection handle and Tray input. | The tests use these terms. |

## Changes in revision 7

| Change | Tests | Reason |
|---|---|---|
| Result recorded | T40, T41 | You reported pass for both on 2026-12-16 (desktop). T41 also covers the folded T42 and the folded steps 5 and 6 of T45. |
| Rewritten in STE | All text except recorded results | The documentation standard requires Tier 1 for procedures and Tier 2 for reference and notes. The glossary is now one shared file. |
| Fixed before the run | T44, T49, T50, T51, T56, T57, T68, T70, T59, T60, T73, T66, T67, T01 (tablet) | A fresh-eyes walk against the note and the plugin source found ambiguous steps, missing cleanup and results that the tester cannot see. |

## Changes in revision 6

Revision 6 applies your decision (option A) after the T76 re-run of 2026-12-16 on the new build. The cumulative tally (`seen`, `seenTotals`, `resetSeen`) did not work on the device. No test depends on it now. The tally code stays in the plugin and Part 2.4 marks it as unreliable. The backlog items B7 and B8 hold the follow-up (`docs/backlog.md`).

| Change | Tests | Goes to | Reason |
|---|---|---|---|
| Retired | T76 | T02 to T35 | Every section was clicked in the Reading walks T02 to T35, and all passed. The tally printed `undefined` and `{"sections":0,"spans":0}` after a reload and a slow scroll. The row stays in Part 4.6 with the record of both runs. |
| Rewritten | T77 | | T77 is a short Live Preview check. It reads the mode, then `sectionPaths` and the span texts of Section 2 (body text), Section 16 (plain table) and Section 17 (callout). It uses the live fields `spans`, `sectionPaths` and `mode` only. |
| Marked unreliable | `seen`, `seenTotals`, `resetSeen` | | Part 2.4 says so. No test may depend on them. |
| Done | T78 | | Pass on 2026-12-16 (Part 4.6 and the Results table). The wording of steps 5 to 7 now says they are clicks and that the result is a notice. |
| Note | T39 | T45 | T39 was retired into T76. It now rests on the Tab pass of T45 (all twenty Section 18 spans reached) and on the old-build tally of 2026-12-16 (Section 18: `reading` 20). |

## Changes in revision 5

Revision 5 applies the redundancy review (`.agents/tasks/protocol-redundancy-risk.md`). No test row was deleted and no ID was renumbered. A retired or folded test keeps its row, with the reason in its Result cell. The steps and Expect lines of a folded test now sit in the receiving test, renumbered there. Each coverage claim was checked against the rows above it and the unit tests that it names before it was applied.

| Change | Tests | Goes to | Reason |
|---|---|---|---|
| Retired | T39 | T76 | T76 steps 5 to 7 print the tally and the live span count of every section (Section 18: 20). T45 reached all twenty spans by Tab. |
| Retired | T58 | T34, T25, T57 | T34 hashes the edit note across a cell edit. T25 types and deletes in LP. T57 hashes the shared note last. `rg` finds no `vault.modify`, `vault.process`, `vault.create` or `.dispatch(` in `src/`. |
| Retired | T79 | T01, T76 step 2 | T01 step 3 reported the mode in all three modes. T76 step 2 and T77 step 1 print `reading` and `live preview`. Not covered any more: the value `none` on the Dice tray tab. Nothing rides on it. |
| Retired | T55 | T08, a unit test | T08 covers copy and paste with the plugin on. `test/reading/post-processor.test.ts` ("textContent is identical before and after") covers PE-01 text unchanged. Not covered any more: a paste after the plugin is switched off, because no unit test of `unwrapAll` exists. |
| Folded | T42 | T41 | Same invariant: the tray fills with no focus or tab change while its view is not shown. T41 holds both the other-tab case and the collapsed-sidebar case. |
| Folded | T45 steps 5 and 6 | T41 steps 9 and 10 | Space does not scroll, the focus ring stays, and the tray does not take the focus. This is the same tray session as T41. T45 steps 1 to 4 stay. |
| Added | one typed formula | T41 step 11 | The protocol never typed a formula into the tray (review, uncertainty 15). |
| Folded | T48 | T49 part B | The setting-off path repeats the plugin-off path of T49. It stays as a desktop-only part, so no step is lost. |
| Folded | T43 | T44 steps 8 to 10 | Same duration setting and same section. T44 now also holds the stack and hover cases. |
| Folded | T38 steps 1 and 2 | T32 steps 5 and 6 | A click in a plain table in LP. T32 now covers Section 15 and Section 16. |
| Folded | T38 steps 3, 5, 8, 9, 10 | T78 steps 5 to 8 | T78 reads the same table and callout states in the console. The clicks and the event lines join it. T38 steps 4, 6 and 7 stay in T38. |
| Folded | T61, T62, T63 (remaining steps), T64, T75 | T60 steps 6 to 17 | One tablet Reading touch pass, no new row. Same device, same mode. T63 keeps its 2026-12-14 partial result. |
| Folded | T72, T69 | T68 steps 3 to 10 | T72 (where the notice sits) and T69 (duration 0, option c) use the same setting as T68. |
| Folded | T71 | T70 steps 5 to 11 | Duration 0, option a, in the same settings session as T70. T68 steps 6 to 10 and T70 steps 5 to 9 are the duration-0 pass. |
| Reduced | T66 | step 1 only | Step 2 was dropped. The command palette does not differ by device, and T46 is done on desktop. |
| Reduced | T34, T37 step 4, T38 | tablet legs dropped | The T32 tablet result (2026-12-16) covers them. The tables stay drawn, no pipe text shows, and the cell is editable. |
| Optional | T52, T53, T54 | out of the run order | No requirement rides on them. The review found canvas, PDF and popover only in the test list of the requirements file. Do T52 only if you use embeds. |
| Optional | T47, T65 | out of the run order | These are screen reader tests. Do them only if you use a screen reader. The announcement (INT-03) is UNVERIFIED. No other requirement rides on them. T28 and T74 were already optional. |
| Kept last | T57 | last desktop step | The hash check across the whole session. |
| Added | T76 step 5, T77 step 4 | | A one-line snippet that printed the cumulative tally per section and path. Revision 6 removed it. |

Retired, folded and optional tests are not in the run order below.

Tests still to do are written as headings, one block per test, in the part where each belongs. The IDs in the tables below link to them. Tests that are done, retired, folded or optional stay in the tables of Parts 2 to 5.

## Run order

The desktop sitting and the tablet sitting are both complete, and every test in them passed (your reports of 2026-12-17).

Work through the two sittings below. They are the primary way to use this protocol. Parts 2 to 8 hold the setup, the test text and the crosswalk. The minutes are estimates from the review. Nobody timed them. Do not repeat a test that is done. Do Part 2 (setup) first. Do the desktop sitting first, because T77 and T78 need the console.

### Desktop sitting (about 44 minutes, estimate)

| Order | Tests, in order | Minutes (estimate) | What it settles |
|---|---|---|---|
| 1 | [T77](#t77-live-preview-spans-in-a-body-section). One console session in LP, on Section 2. Done 2026-12-17 (pass). Do not repeat. | 0 (done) | The live LP spans in a body section: mode, path, span texts. |
| 2 | [T32](#t32-steps-5-and-6-row-label-in-a-plain-table) steps 5 and 6 (from [T38](#t38-callout-table-with-the-caret-inside) steps 1 and 2). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | The row label in a plain table in LP. |
| 3 | [T78](#t78-section-17-marks-and-widget) is done 2026-12-16 (pass). Do not repeat it. [T38](#t38-callout-table-with-the-caret-inside) (its steps 4, 6 and 7) is done 2026-12-17 (pass). Do not repeat it. | 0 (done) | Marks and widget in both caret states, and a click inside a callout table. |
| 4 | [T40](#t40-tray-fills-while-its-tab-is-closed) and [T41](#t41-tray-pull-model-focus-and-a-typed-formula). Done 2026-12-16 (pass). T41 holds T42, [T45](#t45-reading-keyboard) steps 5 and 6, and one typed formula in the tray. Do not repeat. | 0 (done) | The tray pull model, the focus, the typed-formula path. |
| 5 | [T49](#t49-plugin-off-on-and-restart), parts A and B. T48 is part B. Done 2026-12-16 (pass). Do not repeat. | 0 (done) | Clean unload, and exactly one roll after re-enable and restart. |
| 6 | [T50](#t50-split-pane), then [T51](#t51-pop-out-window). Done 2026-12-16 (pass). Do not repeat. | 0 (done) | Split pane and pop-out window. |
| 7 | [T44](#t44-notice-duration-stacking-and-hover). T43 is folded in. Done 2026-12-17 (pass). Do not repeat. | 0 (done) | Notice duration, stacking and dismissal. |
| 8 | [T56](#t56-performance-on-the-largest-note-desktop). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | Desktop performance on the largest note. |

### Tablet sitting (about 46 minutes, estimate)

Preparation: install the same plugin build. Sync the notes. Attach a hardware keyboard.

| Order | Tests, in order | Minutes (estimate) | What it settles |
|---|---|---|---|
| 1 | [T68](#t68-notice-default-newest-in-front) (T72 and T69 are folded in), then [T70](#t70-notice-default-obsidian-default) (T71 is folded in, and the test puts the settings back). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | Q36: which notice behaviour is the default. Your revised decision (2026-12-17): notices stack vertically. |
| 2 | [T59](#t59-taps-and-caret-in-live-preview). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | Q39 on a device: taps and caret in LP. |
| 3 | [T60](#t60-reading-touch-pass), the Reading touch pass (T61, T62, T63, T64 and T75 are folded in). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | Tap, double tap, swipe, long press, tap near a link, tables, heading, and the tap hit rate. |
| 4 | [T73](#t73-tray-fills-with-the-drawer-closed). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | The tray fills with the drawer closed. |
| 5 | [T49](#t49-plugin-off-on-and-restart), part A only. Done 2026-12-16 (pass). Do not repeat. | 0 (done) | The lifecycle on the tablet. |
| 6 | [T66](#t66-hardware-keyboard). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | Tab, Enter and Space on a hardware keyboard. |
| 7 | [T67](#t67-largest-note-tablet). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | Scrolling the largest note on the tablet, with no stutter. |
| 8 | [T01](#t01-on-the-tablet-diagnostics-and-the-build). Done 2026-12-17 (pass). Do not repeat. | 0 (done) | Diagnostics and the build on the tablet. |

## 0. How to use this protocol

1. Do Part 2 (setup) once.
2. Use the Run order above as the working order. Open `spike-test-note.md` for every test.
3. Read the block of a test before you start it. Each block names the note section and the mode to use. A test that needs an earlier result says so.
4. Do not work in ID order. The Run order puts the tests in the order that needs the fewest changes of mode and note.
5. Do Part 5 (tablet) last, on the tablet.
6. Fill the Result cell of each test. Write `pass`, `fail`, `could not confirm` or `contradicted`, then one short remark.
7. Do not repeat a test whose result is filled in. Do only the part that the result says remains. For a test that is a heading, write the result on its `Result:` line.
8. If a test fails or surprises you, paste what its last column says.
9. When the last column says DIAG, run the command **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.
10. To change mode, select the book or pencil button at the top right of the note. You can also run the Obsidian commands **Toggle reading view** and **Toggle Live Preview/Source mode**.
11. To check the current mode, read the line "Mode of the active note" in the diagnostics text.

Notes on terms used in the tests:

- A "roll" is a click or tap on a formula. It shows a notice with the total. A check shows `N - failed` or `N - succeeded`. The range in the Expect line of the note is the lowest and highest total. A roll does not change the note text.
- To "settle" a note in Reading, scroll from the top to the end of the note, then back to the section that you name. The reader draws a section only when the section comes near the screen. The "Reading mode" count in the diagnostics (and `ttrpgDiagnostics().spans.length`) is comparable only between two moments that follow a settle.
- The live counts hold only what the view keeps drawn. Scroll the section that you test fully into view first.
- Do not use the cumulative tally (`seen`, `seenTotals`) for any check. It is unreliable on the device (Part 2.4).
- A "fill" is a click on a partial formula such as `DC 8`. A fill rolls nothing and shows the notice `Formula waiting in the tray`.
- "Newest notice in front" is the default of **Mobile notification behaviour**. It changes only how notices pile up on a tablet. On a tablet, only the newest notice is visible. To count rolls on a tablet, run **Show spike diagnostics** and count the `roll` lines in "Last 20 events". The log keeps only the last 20 events.
- DevTools on desktop opens with **Ctrl+Shift+I**. Most tests use its **Elements** panel or nothing at all. T77 and T78 (Part 4.6) use its **Console** panel with the accessor of Part 2.4. The tablet tests need no DevTools. The tablet has no console. Every tablet result is on screen, in a notice, in the tray, or in the diagnostics text.
- Q36, Q37, Q38 and Q39 are question numbers of `docs/dice-roller-requirements.md` (decisions 8 to 11 of revision 13). Q36 is how notices pile up on a tablet (option (c) newest in front, option (a) the Obsidian default pile). You revised Q36 on 2026-12-17: notices stack vertically on a tablet, like the desktop stack. Q37 is the touch target (the text itself, no padding). Q38 is the keyboard path in editable lines (the command **Roll formula at cursor**). Q39 is click and caret in Live Preview (roll on click, the editor places the caret).

## 1. Results so far

Every carried-over result below comes from your reported observations. Your diagnostics events show one session on 2026-12-14 (15:47 to 17:19), so each is dated 2026-12-14. Change a date where it is wrong. The same result also sits in the Result cell of its test. If the two ever differ, this table is the record.

Obsidian version: 1.16.1 (API version in your diagnostics). Plugin version 0.0.1.

| Test | Date | Device | Outcome | Note |
|---|---|---|---|---|
| T01 diagnostics sanity | 2026-12-14 | D | done | Version 0.0.1, API 1.16.1, platform desktop, mode reported correctly in reading, live preview and source; span counts per path; last 20 events; node names (now including `blockid` and `HyperMD-codeblock`). Tablet not run. |
| T05 Section 2 walk | 2026-12-15 | D | done | `+5` (first quote) rolled `1d20+5` (16) on 2026-12-14. On 2026-12-15 all seven clicks of step 1 showed a notice. |
| T17 Section 9 walk | 2026-12-15 | D | done | `DC 24` rolled `1d20>=24` (7, 10, 11, 16, each `failed`); `3d6 × 10` rolled 90; `DC 17` rolled `1d20>=17` (5 `failed`, 19 `succeeded`) on 2026-12-14. On 2026-12-15 steps 1 to 6 met expectations. |
| T23 mode toggling | 2026-12-15 | D | done | 2026-12-14: marks in LP (18 in another session, see the T37 row), Source mode 0 marks, mode reported correctly. 2026-12-15: B = 15, source 0, Reading count 17, one notice, step 5 marks 14. Step 5 expected equal to B; 14 is not larger than B, and the count depends on what is on screen, so the protocol now says "not larger than B". Supplement 2026-12-16: running Show spike diagnostics repeatedly shows a stable count. |
| T24 click and caret in LP | 2026-12-16 | D | done | All steps match. 2026-12-14: done in an editable callout: a click on a formula rolls and shows the result; if the caret is already inside the formula it stays; if the caret is elsewhere it moves into the formula where you clicked. Accepted (Q39 option a). Tablet not tested. |
| T25 LP selection, caret and typing | 2026-12-16 | D | done | All steps match; performed on `spike-edit-note`. |
| T26 Section 14 exclusions in Reading | 2026-12-16 | D | done | All steps pass in `spike-test-note` in Reading mode. |
| T27 `0d7` hits in Reading | 2026-12-16 | D | done | First run: 3 hits (hidden source-view editor, properties view, hidden properties editor view); the block id marker does not render in Reading. After scrolling to Section 14: 2 hits (properties block and body), as expected. No hit is a dice roll element or inside `span.ttrpg-roll`. |
| T28 `magic-item-price` | 2026-12-16 | D | done | No instance of `magic-item-price` found; the `Asking Price` header has a `sup` that shows the footnote text on hover. |
| T29 exclusions and node names | 2026-12-16 | D | done | Steps 1 and 2: no highlight and no notice for every excluded item. Step 3: 57 node names in this session (includes `inline-code`, `hmd-codeblock`, `HyperMD-codeblock_HyperMD-codeblock-bg`, `blockid`, `string_url`, `hmd-internal-link_link-alias`); identical in all six pastes because it is a running set. Step 4: `2d6 + 3`, `15d12 + 75` and the heading `1d20` highlight on hover. Earlier (2026-12-14): 81 node names recorded. |
| T30 Section 15 header and cell walk | 2026-12-16 | D | done | All steps as described. |
| T31 Eladrin table | 2026-12-16 | D | done | All steps as described. |
| T32 table click in LP | 2026-12-16 | D, T | done | Desktop and tablet. Steps 1 to 3: the click rolls and moves the caret, the table stays drawn (no pipe text). Step 4: the cell is editable, no pipe text; plain tables show pipes only in Source mode (a callout with the caret inside shows pipe text, see T37 and T38 step 7). Covers the tablet steps of T32. 2026-12-14: `1d6+2` rolled three times through the table-cell path (`post-processor-cell`). |
| T33 Section 16 Reading walk | 2026-12-16 | D | done | Steps 1 and 2 match. |
| T34 edit a table cell, hash | 2026-12-16 | D | done | All results match. SHA-256 of `spike-edit-note.md` identical in both runs: 61E96E4533A29B19AACABD3A36F9C2A06F789843CCAD86FEB335873DE61F3E94. Tablet steps not run here. Revision 5: the tablet leg is dropped (covered by the T32 tablet result). |
| T35 Section 17 Reading walk | 2026-12-16 | D | done | Pass, all results as expected. |
| T36 cell tags in Reading | 2026-12-16 | D | done | Section 16: the `Mod` cell is a `td`, with no callout above it (chain ends `div:nth-child(15) > table > tbody > tr:nth-child(2) > td:nth-child(2)`). Section 17: the `Mod` cell is a `td` inside `div.el-div > div.callout > div.callout-content > table > tbody > tr:nth-child(2) > td:nth-child(2)` (the middle `div` is `.callout`, confirmed by you). The full chains are in the Result cell. |
| T37 table story in LP | 2026-12-14 | D | done | Plain table: `div.cm-embed-block.cm-table-widget.markdown-rendered > div.table-wrapper > table.table-editor` (rendered widget). Callout table: real `table` inside `div.cm-embed-block.cm-callout > div.markdown-rendered > ... > div.callout-content`; callout text lines are `p` in `div.callout-content`, not `.cm-line`. Caret inside the callout: editable lines, pipes visible as text, formulas still marked (including `6d6`, `+2` in `12 (+2)`, the `Mod` and `Save` cells; `Score` row not marked), from a screenshot only (switching to DevTools re-renders the callout, so the DOM could not be inspected in that state). Diagnostics in LP, from your paste taken with the caret outside the callout: Reading mode 4, Table cells (post-processor) 72, Live Preview marks (last rebuild) 18. Other pastes show other counts (for example Reading mode 30, Table cells 0, marks 27 in your earlier paste, taken with the Live Preview note in another state), because these three numbers are the values of the last run, which depends on the note, the mode and what is on screen; they are not a fixed expectation. Tablet pipe visibility (T37 step 4) not recorded separately; you marked the test done. The caret-inside observations (pipes, marked cells) now sit under T38 step 7. Step 4 (tablet) is done by the T32 tablet result 2026-12-16: both tables stay drawn, no pipe text, the cell is editable. |
| T38 row label | 2026-12-14 | D | partial | The `Mod` and `Save` cells are marked and `Score` is not, seen in the callout in LP, caret inside. This is step 7 of T38 (caret inside the callout), mapped from your screenshot-only observation. Also covered by your report that tables work (see T32). Remaining: steps 1 to 5 with the caret outside the table (the widget path), the event lines (`formula: 1d20+4`), and steps 6, 8, 9 and 10 (caret inside the callout: the clicks and the event line). Revision 5 (supersedes that list): steps 1 and 2 moved to T32 (steps 5, 6), steps 3, 5, 8, 9 and 10 to T78 (steps 5 to 8), the tablet leg is dropped; step 4 and step 6 are left in T38. |
| T40 tray fills while its tab is closed | 2026-12-16 | D | done | Pass. Steps 1 to 3 as expected (your report). |
| T41 tray pull model, focus and a typed formula | 2026-12-16 | D | done | Pass. Steps 1 to 11 match the expected results (your report). This run covers T42 (steps 5 to 8) and steps 5 and 6 of T45 (steps 9 and 10), which are folded into T41. |
| T45 Reading keyboard | 2026-12-14 | D | partial | Tab moves the focus ring through the spans, order equals text order, all twenty Section 18 spans reached; Enter and Space each roll once; focusing a span rolls nothing. Rolls `1d4` (1, 2) and `4d10` (27) observed. Remaining: steps 5 and 6 (Space does not scroll the page; focus does not move to the tray); in revision 5 they moved to T41 steps 9 and 10. |
| T46 LP keyboard | 2026-12-14 | D | done | Tab does not reach a span in LP. With the caret inside `2d6 + 3` the command **Roll formula at cursor** rolled it (event path `command`, `2d6 + 3`, 9, seen in your diagnostics, which is step 4). With the caret in plain text the command is not offered in the command palette, which is better than the old expected result ("does nothing"). |
| T49 plugin off, on and restart | 2026-12-16 | D, T | done | Pass. Part A on the tablet and on the desktop: all results match. The note did not need a reopen when the plugin was switched on again (step 9), on either device. No click gave a double notice. Part B (the folded T48) on the desktop: all results match. |
| T50 split pane | 2026-12-16 | D | done | Pass. All results as expected: one notice per click in the Reading pane and the LP pane, the typed `z` shows in both panes, and one notice after the right pane closes. |
| T51 pop-out window | 2026-12-16 | D | done | Pass. One notice, in the new window. No error line in the events. When the new window closes, the note closes and does not return to the main window. One notice in the main window after the note is opened again. The diagnostics modal opened in the new window, and the `roll [reading]` line for `1d4` was in the events. |
| T63 tablet table tap, Reading | 2026-12-14 | T | partial | You report tables work in Reading on the tablet, mapped here as the nearest test. Remaining: confirm no zoom and no cell editing on tap. Revision 5: folded into T60 (steps 10 and 11). |
| T76 console, Reading | 2026-12-16 | D | retired | Retired 2026-12-16 (option A): covered by T02 to T35 (all sections clicked and passed); the cumulative tally was unreliable on the device. Both runs are recorded under the table in Part 4.6. |
| T78 Section 17 marks and widget | 2026-12-16 | D | done | Pass. Step 1 `{"reading":2,"post-processor-cell":12}`; step 2 `1d20+4,1d20+4,1d20+4`; step 3 (caret inside the callout) `{"live-preview":14} / 1d20+4,1d20+4,1d20+4 / 6d6,+2,+4,+1,+4,+3,+2,+3,+2,+0,+1,+1,+2,+4`; step 4 (caret outside again) `{"reading":2,"post-processor-cell":12} / 1d20+4,1d20+4,1d20+4 / `. All four match the expected lines exactly: moving the caret in and out leaves no stale or doubled marks, and the row label holds in both paths. Steps 5 to 7: you pasted the snippet state, not the notices (step 5 the outside state, steps 6 and 7 the inside state). Step 8 events: `14:36:07.174 roll [post-processor-cell] formula: 1d20+4 result: 6` (step 5) and `14:37:17.849 roll [live-preview] formula: 1d20+4 result: 11` (step 6); no event after the click on `15` (step 7: the `Score` row did not roll). The notices of steps 5 and 6 are INFERRED from these events (6 and 11 are in 5 to 24); you did not report them. An earlier `14:18:40.697` post-processor-cell event predates the steps. |
| T74 soft keyboard on tap | 2026-12-14 | T | not applicable to this user | You use the tablet with an attached keyboard almost exclusively, and in LP the soft keyboard is always open anyway. The test stays here, optional, for other users. |
| T77 live preview spans in a body section | 2026-12-17 | D | done | Pass. The results match the expected values (your report). |
| T32 steps 5 and 6 row label in a plain table | 2026-12-17 | D | done | Pass. The results match. Observation: after a click on `+4` in the `Mod` row of Section 16 in LP, a notice shows, then the caret moves between `+` and `4`, then `+4` no longer shows as a formula and the cell opens for editing. Logged as backlog B10. |
| T38 callout table with the caret inside | 2026-12-17 | D | done | Pass for steps 4, 6 and 7. This completes the partial T38 row above. |
| T44 notice duration, stacking and hover | 2026-12-17 | D | done | Pass. The results match. |
| T56 performance on the largest note, desktop | 2026-12-17 | D | done | Pass. The results match. You saw no significant stutter or stall. |
| T68 notice default, newest in front | 2026-12-17 | T | done | Pass on its expected results, with observations. Step 2: one notice shows, and the edge of a second notice is not visible. Step 11: a notice covers the sidebar toggle button. Step 12: the notice is dismissed, and the sidebar opens only after every notice is dismissed. A swipe does not dismiss a notice. The other steps match. Logged as backlog B11. |
| T70 notice default, Obsidian default | 2026-12-17 | T | done | Pass. Step 10: the oldest notice is in front, and about 10 percent of the newer notices is visible at the bottom. The other steps match. |
| T59 taps and caret in Live Preview | 2026-12-17 | T | done | Pass. Step 1: the caret lands between `+` and `7`. Steps 2 to 5: no notice. Step 3 shows the system selection. Step 8 is as expected. |
| T60 Reading touch pass | 2026-12-17 | T | done | Pass. All results match. You remark that the test is convoluted and poorly structured. The test is not restructured, because it will not be rerun. |
| T73 tray fills with the drawer closed | 2026-12-17 | T | done | Pass. The results match. |
| T66 hardware keyboard | 2026-12-17 | T | done | Pass. The results match. |
| T67 largest note, tablet | 2026-12-17 | T | done | Pass. The results match. |
| T01 diagnostics sanity (tablet) | 2026-12-17 | T | done | Pass. The result matches. This completes the tablet leg that the desktop T01 row above left open. |

One observed roll has no matching test. It is a live-preview roll of `1d20>=11` (11 `succeeded`, 15:50:43). The note has no matching fixture. You saw it in a different note, so it is not mapped.

These rolls from your diagnostics confirm that the paths work:

- reading: `1d4`, `4d10`, `1d20>=17`
- live-preview: `1d20+2`, `6d6`, `1d20`
- table-cell post-processor: `1d6+2`
- command: `2d6 + 3`

Block status. Update it as you go:

| Block | Where | Status |
|---|---|---|
| Diagnostics check | Part 2.2 | done (desktop) |
| Blocks 1 to 18 | Part 3, one per note section | Blocks 1 to 12 done (T02 to T20). Block 13 done (T21 to T25). Block 14 done (T26 to T29, T28 optional and done). Block 15 done (T30 to T32, T32 on desktop and tablet, T32 steps 5 and 6 done 2026-12-17). Block 16 done (T33 and T34, the T34 tablet leg was dropped in revision 5). Block 17 done (T35, T36 and T37 done, T38 steps 4, 6 and 7 done 2026-12-17, the rest moved to T32 and T78). Block 18 retired (T39, T76 no longer covers it, see its row, T45 reached all twenty spans by Tab) |
| Tray and notices | Part 4.1 | done (T40 and T41 done 2026-12-16, T44 done 2026-12-17, T42 folded into T41, T43 folded into T44) |
| Keyboard and accessibility | Part 4.2 | partial (T45 steps 1 to 4 done 2026-12-14, T45 steps 5 and 6 moved to T41 and passed there 2026-12-16, T46 done, T47 optional) |
| Settings and plugin switch | Part 4.3 | done (T49 done 2026-12-16 on desktop and tablet, T48 folded into T49 part B) |
| Other surfaces | Part 4.4 | not started (T52 to T54 optional, T55 retired) |
| Performance | Part 4.5 | done (T56 done 2026-12-17) |
| Console inventory | Part 4.6 | done (T76 retired 2026-12-16 and covered by T02 to T35, T78 done 2026-12-16, T77 done 2026-12-17, T79 retired) |
| Hash check | Part 4.7 | retired (T57 retired 2026-12-17, T58 retired 2026-12-16) |
| Tablet | Part 5 | done (T68, T70, T59, T60, T73, T66, T67 and T01 done 2026-12-17, T63 partial and folded into T60, T74 not applicable, T61, T62, T64, T69, T71, T72 and T75 folded, T65 optional) |

For the tablet run list, see the Tablet sitting in the Run order at the top. T32 is done on the tablet (2026-12-16). Do not repeat it.

Counts (revision 7). A script computed the revision 5 counts from the rows. Revision 6 changed them by one retirement (T76), adjusted by hand. Revision 7 changes no count.

- There are 79 tests in 27 blocks: 1 diagnostics check, 18 note blocks, 7 cross-cutting blocks and 1 tablet block.
- Retired: 5 (T39, T55, T58, T76, T79).
- Folded into another test: 11 (T42, T43, T48, T61, T62, T63, T64, T69, T71, T72, T75).
- Active: 63. Of these, 7 are optional (T28, T47, T52, T53, T54, T65, T74) and 56 are in the run order or done.
- Reduced scope: 4 (T34, T37, T38, T66). T38 also gave steps to T32 and T78.
- By device, all 79 rows: desktop only 59, tablet only 17 (T59 to T75), desktop and tablet 3 (T01, T32, T49).
- By device, the 63 active rows: desktop only 51, tablet only 9 (T59, T60, T65 to T68, T70, T73, T74), desktop and tablet 3.
- Done in the ledger on 2026-12-16: T78, T40, T41, T49, T50, T51.
- Done in the ledger on 2026-12-17: T77, T32 (steps 5 and 6), T38 (steps 4, 6 and 7), T44, T56, T68, T70, T59, T60, T73, T66, T67, T01 (tablet).
- Set-up steps are not counted as tests.

## 2. One-time setup

### 2.1 Install

1. In `c:\Users\arnoe\GitHub\obsidian-ttrpg-dice`, run `npm run build`.
   - The command writes `main.js` beside `manifest.json` and `styles.css`.
   - The plugin id is `ttrpg-dice`. The name is "TTRPG Dice". The version is `0.0.1`. The `minAppVersion` is `1.13.0`. The plugin works on desktop and mobile.
2. Create the plugin folder in the scratch vault. The folder name must stay `ttrpg-dice`. Use your own vault path:

   ```powershell
   New-Item -ItemType Directory -Force 'C:\path\to\ScratchVault\.obsidian\plugins\ttrpg-dice'
   ```

3. Copy the three files into that folder:

   ```powershell
   Copy-Item c:\Users\arnoe\GitHub\obsidian-ttrpg-dice\main.js, c:\Users\arnoe\GitHub\obsidian-ttrpg-dice\manifest.json, c:\Users\arnoe\GitHub\obsidian-ttrpg-dice\styles.css -Destination 'C:\path\to\ScratchVault\.obsidian\plugins\ttrpg-dice\' -Force
   ```

4. Copy `c:\Users\arnoe\GitHub\obsidian-ttrpg-dice\docs\spike-test-note.md` into the scratch vault root twice, under two names:
   - `spike-test-note.md` is the note that you click in. Never type in it.
   - `spike-edit-note.md` is a copy for the tests that type (T25, T34 and T50).
5. Replace both copies if you copied revision 1 of the note before. The sections are renumbered (Part 6.1 maps old to new).
6. Create one empty note named `spike-paste` in the scratch vault root. Select **New note**, name it, and leave it empty. T08 pastes into it.
7. Open **Settings → Community plugins**.
8. If community plugins are off ("Restricted mode"), turn them on. The button wording in 1.16.1 is not checked.
9. Enable **TTRPG Dice**.
10. Open **Settings → TTRPG Dice**.
11. Set **Enable formula recognition** to on.
12. Set **Notification duration** to 5.
13. Set **Mobile notification behaviour** to **Show the newest notice in front** (the default).
14. Close the **Dice tray** tab if it is open in the right sidebar. Keep it closed until the tray tests (Part 4.1). Every earlier test uses the notices, not the tray.
15. Write down the Obsidian version (**Settings → General**) and the device with every result.

Every expected result is visible in one of these places:

- a notice
- the tray
- the diagnostics text
- the page itself
- a PowerShell hash
- the DevTools **Elements** panel (a few desktop tests)
- the DevTools **Console** (T77 and T78 only, Part 2.4)

The "Manual tests" lines at the end of the diagnostics text point to this document.

### 2.2 Diagnostics sanity check

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T01 | D,T | Reading, LP, Source | Precondition: `spike-test-note.md` is open and the plugin is enabled.<br>1. Open the command palette (Ctrl+P). On a tablet, use the keyboard Ctrl+P or the command palette button. Run **Show spike diagnostics**.<br>2. Read the text.<br>3. Switch the note to Reading, then LP, then Source. Run the command in each mode.<br>4. Select **Copy diagnostics**. | The modal title is "TTRPG Dice diagnostics". The text starts `TTRPG Dice spike diagnostics`. Then come `Plugin version: 0.0.1`, an `Obsidian API version:` line, a `Platform:` line (desktop: `desktop, desktop app`), and `Mode of the active note:` with the values `reading`, `live preview` and `source` in the three modes. The lists "Recognised spans in the active note", "Last N events" and "Syntax-tree node names seen" are present. After step 4, the text `Copied` shows beside the button and a notice `Diagnostics copied` appears. | done 2026-12-14 (D). Tablet not run. | the whole text |

If the command is missing, the plugin did not load. Open **Settings → Community plugins**. **TTRPG Dice** must be in the list and switched on. If it is in the list and on, report that the command is missing, and report the device.

### 2.3 Reload after you copy new files

Desktop, most reliable:

1. Open the command palette.
2. Run **Reload app without saving**.

Desktop, without a restart:

1. Open **Settings → Community plugins**.
2. Switch **TTRPG Dice** off, then on.
3. Close the note tab.
4. Open the note again.

Tablet:

1. Open **Settings → Community plugins**.
2. Switch **TTRPG Dice** off, then on.
3. Open the note again.

If the tablet does not pick up the new files, close the app fully. Swipe it away. Then open it again. This always works.

Getting the files onto the tablet is outside this plugin. Use Obsidian Sync with community plugin syncing on, a synced folder, or a file copy. On iPadOS the `.obsidian` folder is hidden in the Files app, so a sync tool is easier. This was not checked here. Get the notes onto the tablet by the same route as the plugin files. The tablet tests need `spike-test-note.md` and `spike-edit-note.md` (T01, T32, T49 and T59 to T75). They also need the copy of your largest note that T67 uses. The empty `spike-paste` note is desktop only.

### 2.4 The console accessor (prototype-only, desktop)

The plugin adds one function to the app window when it loads. T77 and T78 use the function to read counts and attributes, instead of reading the diagnostics text. The function is a test aid, marked PROTOTYPE-ONLY in the code. It changes nothing in the note or the plugin. The plugin removes it when the plugin unloads.

- **Where to open the console.** Select the note tab, so that the note is the active tab. The accessor reads the active note. It reports `none` when the active tab is not a note, for example the Dice tray. Press **Ctrl+Shift+I**. DevTools opens (UNVERIFIED: it may open docked or in its own window). Select its **Console** tab. Select the input line (the `>` at the bottom).
- **How to paste.** Paste one snippet, press Enter, and read the printed line. If the console refuses the paste and tells you to type `allow pasting`, type `allow pasting`, press Enter, and paste again. A recent DevTools asks for this and an older one does not (not checked here). Every snippet is one line.
- **How the output looks.** A string prints in quotation marks (`"reading"`). A number prints bare. The quotation marks are not part of the value. Every snippet prints a string or a number, so you can compare it character for character.
- **The function.** `ttrpgDiagnostics()` returns a fresh snapshot at each call. The fields are listed below.
  - `pluginVersion`, `obsidianApiVersion`, `settings` and `counts` (`reading`, `tableCell`, `livePreview`) hold the same values as the diagnostics text.
  - `mode` is `reading`, `live preview`, `source` or `none`.
  - `spans` holds one record per recognised formula in the active note, in document order. Each record has `path`, `kind`, `tray`, `text`, `section` and `offset`.
  - `path` is `reading` (a Reading-mode span), `post-processor-cell` (a span inside a table cell) or `live-preview` (an editor mark).
  - `kind` is `roll` or `partial-fill`. `tray` is the text that the tray would receive. `text` is the visible text.
  - `section` is the nearest `##` heading above the span, shortened to `Section 13`. `offset` is the document offset in Live Preview, and `null` otherwise.
  - `sectionCounts` holds the number of spans per section. `sectionPaths` holds the same numbers per section and path. These fields, like `spans`, are live. They cover only what is drawn when you call the function. The tests use `mode`, `spans` and `sectionPaths`. These fields worked on the device (2026-12-16).
  - **UNRELIABLE: do not use `seen`, `seenTotals` or `resetSeen`; no test may depend on them.** On the device (2026-12-16, Obsidian 1.16.1, desktop, new build), a Reading pass after a reload and `resetSeen()` left `Object.values(seen)[0]` as `undefined` and left `seenTotals` at `{"sections":0,"spans":0}`. A later pass recorded `live-preview` and `post-processor-cell` entries only, with no `reading` entry. The cause is not known. The suspected cause is that the section lookup fails at draw time, because the block is not attached when the post-processor runs (UNVERIFIED). The code stays in place. The backlog item B8 says to fix or remove it before the product. The next two bullets say what the code is meant to do, not what it did on the device.
  - `seen` is the cumulative tally, `{ "<note path>": { "Section 1": { "reading": 14 } } }`. For each note, section and path (`reading`, `post-processor-cell`, `live-preview`), it holds the number of distinct spans drawn since the plugin loaded or since the last reset. The shape is unchanged. Before 2026-12-16 the number was the largest single drawn block, and T76 showed that this is not the section total. The tally counts each span once, however often its block is drawn again or leaves the DOM. A Reading span is identified by the source lines of its block (`getSectionInfo`), its tray and visible text, and the number of the occurrence of that pair in the block. A Live Preview mark is identified by its document offset. An edit during a pass moves the identities, so reset first and do not edit.
  - `seenTotals` is `{"sections":S,"spans":N}` for the active note. `S` is the number of sections seen. `N` is the sum over sections of the distinct spans of the section. In a section, `reading` and `post-processor-cell` spans are different spans and add up. A `live-preview` mark is the same span as a Reading span of the other view. The count of the section is therefore the larger of `reading` + `post-processor-cell` and `live-preview` + `post-processor-cell`. `ttrpgDiagnostics.resetSeen()` clears the tally and prints `undefined`. Both fields come from `src/diagnostics/seen.ts`. The Live Preview tally skips an editor that is not on screen (the source editor that Obsidian keeps behind the Reading view) and an editor that is not in Live Preview.
  - `events` holds the last 20 events, oldest first. Each event has `clock`, `kind`, `path`, `formula`, `result` and `error`.
- **What the spans contain.** In Reading mode, the spans are every span in the DOM now. These are only the sections that the Reading view keeps drawn. Sections far from the screen are not in the DOM. T76 on 2026-12-16 showed Sections 1 and 2 only. In Live Preview, the spans are every span drawn now. These are the marks of the lines on screen and the spans inside rendered widgets (a table, or a callout with a table, when the caret is outside it). The editor draws only the lines near the screen. For Live Preview, scroll the section that you test fully into view first. Source mode has no spans.
- **Clickable elements.** Every Reading-mode span is an element with the class `ttrpg-roll` and the attributes `data-ttrpg-roll` (an id), `data-ttrpg-kind` and `data-ttrpg-tray`. Every Live Preview mark is an element with the classes `ttrpg-roll ttrpg-roll-lp` and the attributes `data-ttrpg-kind`, `data-ttrpg-tray` and `data-ttrpg-pos` (the document offset). In the **Elements** panel, search for `ttrpg-roll` to find them.
- **A tablet** has no console unless you attach one (Safari Web Inspector from a Mac for an iPad, `chrome://inspect` for Android). No test needs a console. The tablet tests use the diagnostics text.

How each console step was checked (in this repository, not in Obsidian):

- `src/diagnostics/snapshot.ts` and `src/diagnostics/collect.ts` build the function and its fields. `src/diagnostics/console-accessor.ts` installs it. `test/diagnostics/snapshot.test.ts` runs the same functions on DOM fixtures (the span list, the section lookup, the counts, the JSON output, install and remove).
- The numbers in T77 and T78 (and in T76 and T79, which are retired) come from running the recogniser over every line of `spike-test-note.md`. The numbers were compared with the `Expect` lines of each section. The two agree for all 18 sections (192 spans, 20 of them fills).
- The same test file extracts every snippet of Part 4.6 from this document and runs it as the console would (Node `vm`, with a stub `ttrpgDiagnostics`). It compares the printed value with the Expect list for T77 and T78. T76 and T79 are retired. Their snippets are gone from this document, and their unit tests were removed in revision 6.
- For the delayed snippet of T78, the test fires the timer at once and captures `console.log`. The real 15 second wait is not tested.
- The test checks the T77 values of Section 2, Section 16 and Section 17, and the Section 17 tray texts and mark list of T78. The T77 values for Sections 16 and 17 in LP assume the split of paths that T78 step 1 showed for Section 17 on the device, and that T37 reported for plain tables. The test builds that split by hand. It does not prove how Obsidian draws the sections.
- No snippet of this document reads the tally (`seen`, `seenTotals`, `resetSeen`) any more, because the tally is unreliable. The tests of `src/diagnostics/seen.ts` use DOM fixtures (`test/diagnostics/seen.test.ts`). These tests passed while the tally failed on the device, so they do not show that the tally works in Obsidian.
- `test/diagnostics/snapshot.test.ts` also draws the whole note through the real post-processor and tally, the way Obsidian calls them. It makes one call per top-level block with its source lines. Some blocks are drawn twice and some are dropped from the DOM. The test asserts the exact per-section counts, 192 in all, with no `live-preview` key in a Reading pass. `test/live-preview/extension.test.ts` runs the editor extension with a hidden and a visible editor.
- These tests assume three facts that they cannot show. Obsidian calls the post-processor once per top-level block with `getSectionInfo` set. `getSectionInfo(...).text` is the whole note (the typings say "the text of the section", and the section labels printed in the 2026-12-16 run were all resolved, which fits the whole note). A hidden editor has no client rects.
- Not checked: how Obsidian draws each section (T77 and T78 say what is expected and what a difference means). Also not checked: the CodeMirror copy that Obsidian bundles. In this repository, `posAtDOM` returns the start of the mark for a mark element, and the start of the widget for a node inside a widget (read from `@codemirror/view`, `posFromDOM`). happy-dom does not draw CodeMirror decorations. Only T77 and T78 check the drawn attributes.

## 3. Note blocks, in note order

Each block uses one section of `spike-test-note.md`. "Walk" tests click every formula named in that section's Expect lines. In a walk, a "bystander" is anything the Expect lines do not name.

### Block 1: Section 1, Attack lines (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T02 | D | Reading | Precondition: Section 1 in view.<br>1. Click each formula named in Section 1's Expect lines (`+4`, `1d4 + 2`, `+3`, `2d6 + 3`, `2d6`, `+9`, `1d6 + 5`, `+10`, `2d6 + 5`, `1d10 + 3`, `+6`, `3d10`, `+8`, `DC 13`).<br>2. Click the bystanders (`5 ft.`, `10`, `7`, `16`, `1 minute`). | Each named formula shows a notice with a total inside the range in its Expect line. `DC 13` shows `N - failed` or `N - succeeded`. The bystanders show no notice. The pointer looks like a link over a formula. | pass 2026-12-15 | DIAG |
| T03 | D | Reading | Precondition: Section 1, third paragraph (`Melee Weapon Attack: +9 to hit`).<br>1. Press Ctrl+Shift+I, open **Elements**.<br>2. Use the pick-element arrow (top left of DevTools) and click `+9`.<br>3. With the span selected in **Elements**, open the DevTools **Console** and run `$0.textContent`, then `$0.className`. (`$0` is a DevTools Console variable: the element currently selected in **Elements**.) | An `em` holds `Melee Weapon Attack`. The next text node starts `: `. `+9` is inside a `span` with class `ttrpg-roll`. Step 3: `textContent` is `+9` and `className` is `ttrpg-roll`. The parent chain (copy selector) is optional context only: it drops class names when it falls back to `nth-child`, so it cannot confirm the class. | pass 2026-12-15. Step 3: textContent `+9`, className `ttrpg-roll`. Parent chain: `...div.markdown-reading-view > div > div > div:nth-child(14) > p > span:nth-child(4)`. | the console output |
| T04 | D | Reading | Precondition: Section 1, first quote (`Club`).<br>1. DevTools **Elements**, pick-element arrow, click `Club`. | Write down how `em` and `strong` nest around `Club` (for example `strong > em`). No plugin span is around `Club`. | pass 2026-12-15. Chain: `...div.markdown-reading-view > div > div > div:nth-child(10) > blockquote > p > strong > em`. No plugin span around `Club`. | the nesting |

### Block 2: Section 2, Saves with wikilinks (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T05 | D | Reading | Precondition: Section 2 in view.<br>1. Click `+5` and `+6` (first quote), `+7`, `+11`, `+8` and `+5` (the `Stealth` one) (second quote), then `+10` (the `Initiative` quote). | Each of the seven clicks shows a notice with a total inside the range in the Expect line of its fixture. | pass 2026-12-15. All seven clicks showed a notice (2026-12-14: first-quote `+5` rolled 16). | DIAG |
| T06 | D | Reading | Precondition: Section 2, first quote (`Dexterity +5`).<br>1. DevTools **Elements**, pick-element arrow, click `+5`.<br>2. With the span selected in **Elements**, open the DevTools **Console** and run `$0.textContent`, then `$0.className`. (`$0` is a DevTools Console variable: the element currently selected in **Elements**.) | `Dexterity` is inside `a.internal-link`. `+5` is a separate text node after the link, inside `span.ttrpg-roll`. Step 2: `textContent` is `+5` and `className` is `ttrpg-roll`. The parent chain (copy selector) is optional context only: it drops class names when it falls back to `nth-child`, so it cannot confirm the class. | pass 2026-12-15. Step 2: textContent `+5`, className `ttrpg-roll`. Parent chain: `...div:nth-child(17) > blockquote > p > span:nth-child(2)`. | the console output |
| T07 | D | Reading | Precondition: Section 2 in view.<br>1. Click the link text `Dexterity` (first quote).<br>2. Go back to the test note (the back arrow at the top left of the tab).<br>3. Click the link text `History` (second quote). | Steps 1 and 3: the linked note opens, or Obsidian offers to create it (expected). No roll notice appears. | pass 2026-12-15. Result matches the description. | DIAG |
| T08 | D | Reading | Precondition: Section 2, second quote (`History +7, Perception +11 ...`).<br>1. Click `+11` once.<br>2. Press the mouse button before `Perception`, drag to the end of `+11`, release over `+11`.<br>3. Press Ctrl+C, open the note `spike-paste` (created in Part 2.1 step 6) and press Ctrl+V. Then return to `spike-test-note.md`. | Step 1: one notice. Step 2: no notice. The selection stays. Step 3: the pasted text is the plain text (`Perception +11`), with no extra characters. `Perception` is a wikilink. A paste that shows link markup around it (for example `[Perception](...)`) is the copy behaviour of Obsidian and not a defect. A stray character or space around `+11` is a finding. Write down what the paste looked like. | pass 2026-12-15. Pasted text: `[Perception](app://obsidian.md/skill/Perception) +11`, no stray spaces; `+11` is a clickable formula. | DIAG |

### Block 3: Section 3, Ability score shape (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T09 | D | Reading | Precondition: Section 3 in view.<br>1. Click each of the six bracketed values in the table (`+2`, `+2`, `+2`, `-1`, `+0`, `+0`), then `+4` and `-5` in the two quotes.<br>2. Click the bare scores (`15`, `14`, `8`, `10`, `19`, `50`). | Steps 1: a notice each, inside the Expect ranges (for example `-1` in 0 to 19, `-5` in -4 to 15). Step 2: no notice. | pass 2026-12-15. The six bracketed values, `+4` and `-5` rolled in range; the bare scores gave no notice. | DIAG |

### Block 4: Section 4, Hit point formulas (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T10 | D | Reading | Precondition: Section 4 in view.<br>1. Click `15d12 + 75`.<br>2. Click `(8d8 + 16) ÷ 2`.<br>3. Click `135` and `26`. | Step 1: a total in 90 to 255. Step 2: a total in 12 to 40. Step 3: no notice. | pass 2026-12-15. Steps 1 to 3. | DIAG |
| T11 | D | Reading | Precondition: Section 4, first quote (`Hit Points` then `: 135 ...`).<br>1. DevTools **Elements**, pick-element arrow, click `Hit Points`.<br>2. If you have the community plugin `obsidian-definitionlist`, switch it off in **Settings → Community plugins**, reopen the note and repeat.<br>3. Switch `obsidian-definitionlist` back on (only if you switched it off in step 2). | Write down whether Obsidian draws one `p` with a `br`, or a `dl` with `dt` and `dd`, with and without that plugin. | done 2026-12-15. (a) With `obsidian-definitionlist` active: `Hit Points` is inside blockquote > dl > dt > strong; `135 (` is inside blockquote > dl > dd > p. (b) With it inactive: `Hit Points` is inside blockquote > p > strong, followed by `<br>`, then `: 135 (`. Note: label and value can sit in different blocks (dt and dd), so a recogniser must not assume a cue and its number share one paragraph (PE-07). | the element names |
| T12 | D | Reading | Precondition: Section 4 in view, DevTools **Elements** open on `Hit Points`.<br>1. Open **Settings → Editor** and toggle **Strict line breaks**.<br>2. Return to the note and inspect `Hit Points` again. Switch **Strict line breaks** back. | Write down whether `br` elements appear between `Hit Points` and `: 135 ...`, or whether the line break stays as a newline in the text node. | done 2026-12-15. With Strict line breaks on: `<strong>Hit Points</strong> : 135 (` followed by a `span.ttrpg-roll`; no `br`. | the element names |

### Block 5: Section 5, Recharge (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T13 | D | Reading | Precondition: Section 5 in view.<br>1. Click `Recharge 5–6`, `DC 18`, `10d8`, `Recharge 5-6`, `DC 13`, `4d12`, `Recharge 4–6`, `DC 12`, `Recharge 6`, `DC 13` and the last `Recharge 5–6`.<br>2. Click the two bold lines starting `Recharge X–Y.` and `Recharge after a Short or Long Rest.`. | Step 1: a notice each. Every `Recharge` and every `DC` is a check, so its notice reads `N - failed` or `N - succeeded`, with N from 1 to 6 for `Recharge` and from 1 to 20 for `DC`. `10d8` and `4d12` show a plain total inside the Expect range. The dash in the notice is an ASCII hyphen (U+002D, see `src/notify/messages.ts`), not an en dash. Step 2: no notice. | pass 2026-12-15. Every named formula rolled in range; Recharge and DC notices read `N - failed` / `N - succeeded` (the dash looks wider in the font but is an ASCII hyphen). The two bold lines did nothing. | DIAG |

### Block 6: Section 6, DC and DC with a plus (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T14 | D | Reading | Precondition: Section 6 in view, the tray tab closed.<br>1. Click `+4`, `2d6 + 2`, the `DC 12`, `DC 10`, `DC 15` and `2d6` (in the "The target must succeed" paragraph).<br>2. Click each `DC 8` and `DC 5` fill.<br>3. Click `DC` in the last two paragraphs ("Cunning Strike" and "If the effect requires"). | Step 1: a notice each (DC shows `N - failed` or `N - succeeded`). Step 2: the notice `Formula waiting in the tray`, nothing is rolled. Step 3: no notice. | pass 2026-12-15. Steps 1 to 3 match. | DIAG |

### Block 7: Section 7, Percent chance (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T15 | D | Reading | Precondition: Section 7 in view.<br>1. Click each formula the Expect lines say rolls: `30 percent chance`, `5 percent chance`, `75 percent likely`, `10 percent likely`, `1d4`, `1d6 + 6` and `20 percent chance` in the "noncumulative" line.<br>2. Click each one the Expect lines say fills: `20 percent chance` in the "cumulative 20 percent" line, both `10 percent cumulative chance`, both `25 percent chance`, and `-1 penalty`.<br>3. Click `20 percent discount`. | Step 1: a notice each. Each `percent` formula is a check (`1d100<=N`). Its notice reads `N - failed` or `N - succeeded`, with the rolled number from 1 to 100. `1d4` and `1d6 + 6` show a plain total inside the Expect range. Step 2: the notice `Formula waiting in the tray`. Step 3: no notice. | pass 2026-12-15. Steps 1 to 3 match. | DIAG |

### Block 8: Section 8, Plus N bonus (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T16 | D | Reading | Precondition: Section 8 in view.<br>1. Click each `+N bonus` and `-10 penalty` (all fill).<br>2. Click `1d10`. | Step 1: the notice `Formula waiting in the tray` for both `bonus` and `penalty`. Step 2: a total in 1 to 10. | pass 2026-12-15. The penalty tray text `1d20-N+` matches what the user wants (answers Q41). | DIAG |

### Block 9: Section 9, Multiplication, division, units (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T17 | D | Reading | Precondition: Section 9 in view.<br>1. In the table with the headings `Rarity` and `Cost` click `(1d6 + 1) × 10` and `(1d4 + 1) × 10 000`. Then in the table with the headings `d100` and `Effects (lasts 1d10 × 10 hours)` click `d100` and `1d10 × 10`.<br>2. In the quote click `DC 24`, `3d6 × 10` and `1d6`.<br>3. Click `2d12 × (1d4)`, then `2d6` (line `10 gp + 2d6`), then `d8` (`Wager` table, row `7:1`).<br>4. In the row `1d6 x 10 GP and 2d4 guards` click `1d6`, then `2d4`.<br>5. Click `8d6 × 1 000`, `6d6 × 10 000`, `8d8 × 1 000` and its `1d4` (Treasure table), then `4d6 × 1 000`, `5d6 × 100`, `3d6` and `1d6` (line `Plunder its hoard`), then `2d6 × 100` and `1d6` (line `Each giant has a sack`), then `DC 17`.<br>6. Click what must not roll: `5 ft. × 7 ft.`, `2 ×`, `×4`, `Wager ÷ 7`, `Speed ÷ 10`, `10 500`, `4 100`, `10,000 XP`. | Steps 1 to 3 and 5: a notice each with a total inside the Expect range (`DC` shows `N - failed` or `N - succeeded`). Step 4: `1d6` rolls alone (1 to 6) and `2d4` rolls alone (2 to 8). Step 6: no notice. | pass 2026-12-15. Steps 1 to 6. Earlier (2026-12-14): `DC 24` (`1d20>=24`; 7, 10, 11, 16, each failed), `3d6 × 10` (90) and `DC 17` (5 failed, 19 succeeded). | DIAG |

### Block 10: Section 10, Sign look-alikes (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T18 | D | Reading | Precondition: Section 10 in view.<br>1. Click each `rolls` formula in the Expect lines (`1d4 + 2`, `−1`, `–4`, `–2`, `–5`, `+3`, `−5`, `1d4−1` in the "drow slay the demon" line, `1d6–1` twice, and `1d4−1` in the "+5 bonus" line).<br>2. Click each `fills` (`+5 bonus`, `−5 penalty`).<br>3. Click `–35000 DR`. | Step 1: totals inside the Expect ranges. Step 2: the notice `Formula waiting in the tray`. Step 3: no notice. | pass 2026-12-15. Steps 1 to 3. | DIAG |

### Block 11: Section 11, Two formulas and boundaries (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T19 | D | Reading | Precondition: Section 11 in view.<br>1. Click all six formulas (`2d8`, `2d12`, `3d8`, `3d12`, `4d8`, `4d12`).<br>2. Click `5`, `11` and `17`. | Step 1: a notice each, inside the Expect ranges. Step 2: no notice. | pass 2026-12-15 | DIAG |

### Block 12: Section 12, No-roll cases (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T20 | D | Reading | Precondition: Section 12 in view.<br>1. Click `+5`, `+2`, `+1 Weapon`, `-5 ft.`, `-2` (table), `+2` (ASI line).<br>2. Click `−2 penalty` in the "Reduced Threat" quote. | Step 1: no notice. Step 2: the notice `Formula waiting in the tray`. | pass 2026-12-15 | DIAG |

### Block 13: Section 13, Heading, callout title and body line (Reading, then LP; T23 runs LP, Source, Reading, LP)

All typing in this block is done in `spike-edit-note.md`, which has the same Section 13. Clicks can be done in either note.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T21 | D | Reading | Precondition: Section 13 in view.<br>1. Click `2d8 + 2` in the callout text (`Callout text 2d8 + 2.`).<br>2. In the line `Hit for 2d6 + 3 damage, DC 15 Dexterity, +7 to hit, 135 (15d12 + 75).` click `2d6 + 3`, `DC 15`, `+7` and `15d12 + 75`. | A notice for each click with a total inside the Expect range (`DC 15` shows `N - failed` or `N - succeeded`). | pass 2026-12-15 | DIAG |
| T22 | D | Reading | Precondition: Section 13 in view, the callout open.<br>1. Click `1d20` in the heading `Heading 1d20`.<br>2. Look at the heading.<br>3. Click `1d20` in the callout title `Callout title 1d20`.<br>4. Look at the callout. | Steps 1 and 3: a notice with a total in 1 to 20. Steps 2 and 4: the heading and the callout did not fold or unfold. | pass 2026-12-15. `1d20` in the heading and in the callout title rolls without folding or unfolding. | DIAG |
| T23 | D | LP, Source, Reading | Precondition: the note in LP, Section 13 body line in view, the caret in plain text (click the word `Hit`). Do not scroll between steps 1 and 5 except where a step says so.<br>1. Run **Show spike diagnostics**. Write down "Live Preview marks (last rebuild)" as the baseline B, and close the modal.<br>2. Switch to Source. Run **Show spike diagnostics**. Hover and click `2d6 + 3`.<br>3. Switch to Reading. Click `2d6 + 3`. Run **Show spike diagnostics**.<br>4. Switch back to LP and scroll the Section 13 body line into view again. Click the word `Hit`, then click `2d6 + 3` once.<br>5. Click the word `Hit` again (caret in plain text, as in step 1). Run **Show spike diagnostics**. | Step 1: B is above 0. Step 2: mode `source`, marks `0`, no notice on click. Step 3: one notice, mode `reading`, and "Reading mode" above 0. Step 4: one notice (not two). Step 5: mode `live preview` and marks not larger than B. The count depends on what is on screen. A difference of one or two after scrolling is normal. Compare with B from this run, not with an earlier session. The count is the value of the last rebuild. It depends on the note, the mode and what is on screen. | pass 2026-12-15 with a note. B = 15 (step 1); source mode marks 0 (step 2); Reading mode count 17 (step 3); one notice (step 4); step 5 marks 14. Step 5 expected equal to B; 14 is not larger than B (no marks accumulated), and the count is the last-rebuild value that depends on what is on screen, so a one-mark difference after scrolling is not a loss. Earlier (2026-12-14): marks 18 in another session, source 0. Supplement 2026-12-16: running Show spike diagnostics repeatedly shows a stable count. | DIAG after each step |
| T24 | D | LP, caret inside the element (steps 2 and 3) | Precondition: `spike-test-note.md` in LP, Section 13 body line `Hit for 2d6 + 3 damage ...` in view.<br>1. Click the plain word `Hit` at the start of that line.<br>2. Click the middle of `+7`.<br>3. Click the middle of `+7` again. | Step 1: no notice (a word is not a formula) and the caret is where you clicked. Step 2: a notice with a total in 8 to 27, and the caret is now inside `+7` (Q39 option a, accepted). Step 3: a notice with a total in 8 to 27, and the caret stays where it is. | pass 2026-12-16, all steps match. Earlier (2026-12-14, partial): observed in an editable callout (caret elsewhere: it moves into the formula where you clicked; caret already inside: it stays). | DIAG |
| T25 | D | LP, caret inside the element (steps 3 to 8) | Precondition: `spike-edit-note.md` in LP, Section 13 body line `Hit for 2d6 + 3 damage ...` in view.<br>1. Press the mouse button before `Hit`, drag to after `damage`, release.<br>2. Double-click `2d6`.<br>3. Click the middle of `2d6`.<br>4. Press the Right arrow key once.<br>5. Press End.<br>6. Type `x` and wait 2 seconds.<br>7. Hover `+7` with the pointer.<br>8. Press Backspace. | Step 1: no notice on release. The selection stays. Step 2 (UNVERIFIED): one notice and `2d6` is selected. Write down if you see two notices. Step 3: one notice. Step 4: no further notice. The caret moves one character inside the formula. Step 5: the caret is at the end of the line. Step 6: the line ends with `x`. Step 7: `+7` still shows the highlight and the link-style pointer. Step 8: the `x` is gone. | pass 2026-12-16, all steps match; performed on `spike-edit-note`. | DIAG |

### Block 14: Section 14, Code spans, links, URLs, fenced code, block id and properties (Reading, then LP)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T26 | D | Reading | Precondition: Section 14 in view.<br>1. Click `+6` in the first bullet.<br>2. Click the inline code `1d6`.<br>3. Click the wikilink text `link 1d8`, then go back to the note.<br>4. Click the Markdown link text `link 1d8`, then close the browser tab it opens.<br>5. Click the URL `https://example.com/1d10`, then close the browser tab it opens.<br>6. Click `1d4` and then `DC 15` in the code block.<br>7. Click the words `Block id line`. | Step 1: a notice with a total in 7 to 26. Steps 2 to 7: no roll notice (steps 3 to 5 only open or offer a link). `^6d7` is not drawn in Reading, so there is nothing to click on it. | pass 2026-12-16, all steps pass in `spike-test-note` in Reading mode. | DIAG |
| T27 | D | Reading | Precondition: the top of the note in Reading, the properties block shown.<br>1. Scroll to Section 14 first. Reading mode draws sections lazily, so the body hit exists only once Section 14 is drawn.<br>2. DevTools **Elements**. Press Ctrl+F in the panel and search for `0d7`.<br>3. Step through the hits with Enter and select each hit's element. A hit inside a hidden editor DOM (a hidden source-view editor, a hidden properties editor) is to be ignored: list it, do not count it. | Two hits are expected. One is inside the properties block (class `metadata-container`). One is in the body, in the text of the Section 14 note line (`id: "0d7"`, shown as inline code, class `markdown-preview-section`). No hit sits inside `span.ttrpg-roll`, and the text `0d7` is not underlined or clickable in either place. A third hit, or a hit inside `span.ttrpg-roll`, is a finding. Ignore a hit whose element is inside a `style` or `script` element or outside the note page (for example the editor DOM of Obsidian that is hidden in Reading). Say what you ignored. | pass 2026-12-16. First run (before scrolling): 3 hits (one inside a hidden source-view editor instance, one inside the properties view, one inside a hidden properties editor view); the block id marker does not render in Reading. After scrolling to Section 14 and repeating the search: 2 hits, one in the properties block and one in the body, as expected. None of the hits is a dice roll element and none sits inside `span.ttrpg-roll`. | the element path of each hit |
| T28 | D | Reading | Precondition: optional, skip it if you do not have a copy of `variant-rule/Downtime Activity Buying a Magic Item.md` (from the generated vault) in the scratch vault.<br>1. Open that copy in Reading.<br>2. DevTools **Elements**: press Ctrl+F in the panel and search for `magic-item-price`. | The header `Asking Price` renders a `sup`. The text `^magic-item-price` is neither visible on the page nor in the Elements text. | pass 2026-12-16. No instance of `magic-item-price` found; the `Asking Price` header has a `sup` that shows the footnote text on hover. | what you saw |
| T29 | D | LP | Precondition: the note in LP, the caret in Section 13 (so Section 14 is not being edited).<br>1. Hover each excluded item: `1d6` in backticks, `1d8` in link text, `1d10` in the URL, `1d4` in the fenced block, `^6d7`, and `0d7` in the properties block.<br>2. Click each of them.<br>3. Run **Show spike diagnostics** one time (after steps 1 and 2) and copy the "Syntax-tree node names seen" list once. The list is a running set for the session and cannot show which context an item was in, so one list per excluded item adds nothing.<br>4. Scroll to Section 13. Hover `2d6 + 3`, `15d12 + 75` and the heading `1d20`. | Steps 1 and 2: no highlight, no notice, for every excluded item. Step 3: the list includes names such as `inline-code`, `hmd-codeblock` and `HyperMD-codeblock_HyperMD-codeblock-bg`. Copy the whole list. Step 4: all three highlight. | pass 2026-12-16. Steps 1 and 2: no highlight and no notice for every excluded item. Step 3: syntax-tree node names seen (57 in this session; includes `inline-code`, `hmd-codeblock`, `HyperMD-codeblock_HyperMD-codeblock-bg`, `blockid`, `string_url`, `hmd-internal-link_link-alias`); the list was identical in all six pastes because it is a running set for the session. Step 4: `2d6 + 3`, `15d12 + 75` and the heading `1d20` all highlight on hover. Earlier (2026-12-14, partial): node names recorded (81, including `blockid`, `hmd-codeblock`, `inline-code`, `string_url`). | DIAG |

### Block 15: Section 15, Tables (Reading, then LP)

Tests here ([T32](#t32-steps-5-and-6-row-label-in-a-plain-table), done 2026-12-17) are written as headings after the table, one block per test. Tests that are done, retired, folded or optional stay in the table.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T30 | D | Reading | Precondition: Section 15 in view.<br>1. Click `d6` in the header of the first table (`d6`, `Circumstance`).<br>2. Click each of the four `d100` in the header row of the `Wyrmling d100` table.<br>3. Click `d100` in the header `d100 + Days`, then `d100` in the header `d100 +`.<br>4. Click `1d100` in the header `Cursed Item Chance (1d100)`, then `d20` in the header of the `A strange hum` table.<br>5. Click `1d6 × 10` (row `01–50`), then `1d6+2` (row `Handaxe`).<br>6. In the table with `1d6 visiting dignitaries` click the header `d6`, then `1d6` and `2d4` in row 1, `1d6` and `1d4` in row 2, and `d6` and `d8` in row 3.<br>7. In the table with repeated `Roll` and `Effect` columns click `1d10` (`5 (1d10)`), then `2d10` (`11 (2d10)`).<br>8. Click `97–00`, `97-00`, and `36–40` (row `Goblins`). | Steps 1 to 7: a notice each, with a total in the Expect range of that fixture. Step 8: no notice. | pass 2026-12-16, all steps as described. | DIAG |
| T31 | D | Reading | Precondition: Section 15, the `Eladrin` table.<br>1. Click `2d12` in the cell `+2d12`.<br>2. Click `1d4` in the cell `×(1d4) lb.`. | Step 1: a total in 2 to 24. Step 2: a total in 1 to 4. | pass 2026-12-16, all steps as described. | DIAG |
| T32 | D,T | LP, caret outside the table (steps 1 to 3); inside a cell after step 4 | Precondition: LP, the table with `1d6 visiting dignitaries` in view, the caret outside it (click the text of the Section 15 heading first).<br>1. Click `1d6` in the cell `1d6 visiting dignitaries`.<br>2. Click `2d4` in the same cell.<br>3. Click `d6` in the header of this table.<br>4. Click the word `visiting`.<br>5. (D only, from T38 step 1) With the caret outside the table (click the Section 16 heading text first), click `+4` under `STR` in the `Mod` row of Section 16.<br>6. (D only, from T38 step 2) Click `15` in the `Score` row of Section 16. | Steps 1 to 3: a notice each and the cell does not turn into an editor (the table stays drawn, no pipe text). Step 4: the cell opens for editing (a text cursor shows). Plain tables never show pipe text in LP. Pipes show only in Source mode. (A callout with the caret inside it shows its table as pipe text. See T37 and T38 step 7.) Only the plain `click` variant is built. Step 5 (from T38 step 1): a notice with a total in 5 to 24. Run **Show spike diagnostics** afterwards: the events list shows `roll [post-processor-cell]` with `formula: 1d20+4`. If the row label is not known to the table-cell path there is no notice and no event: report it. Step 6 (from T38 step 2): no notice. | pass 2026-12-16 on desktop AND tablet (this also covers the tablet steps). Steps 1 to 3: clicking the formula rolls a result and moves the caret, the table stays drawn (no pipe text). Step 4: the cell is editable (text cursor), no pipe text; plain tables show pipes only in Source mode (a callout with the caret inside shows its table as pipe text, see T37 and T38 step 7). Earlier (2026-12-14, partial): formulas in a table cell rolled in LP through the table-cell path (`1d6+2`, three rolls). Steps 5 and 6 were added in revision 5 (from T38 steps 1 and 2, desktop only) and are not yet run. | DIAG |

#### T32 steps 5 and 6: Row label in a plain table

**Device**: desktop only. **Mode**: LP, caret outside the table. **Requirement or decision**: run order row 2, the row label in a plain table in LP (Part 7 lists T32 under Q39). **Folded in**: T38 steps 1 and 2.

**Before you start**:

- Steps 1 to 4 of T32 are done. The T32 row above keeps their result.
- Open `spike-test-note.md` in LP.
- Make sure the plugin is on.
- The step numbers 5 and 6 stay as they were, so references stay valid.

**Steps**

5. Click `+4` under `STR` in the `Mod` row of Section 16 (desktop only, from T38 step 1):
   - Click the text of the Section 16 heading first, so that the caret is outside the table.
   - Click the `+4`.
6. Click `15` in the `Score` row of Section 16 (desktop only, from T38 step 2).
7. Run **Show spike diagnostics**.
8. Read the events list.
9. Close the modal.

**Expected**

5. A notice with a total in 5 to 24.
6. No notice.
7. The modal opens.
8. The events list shows `roll [post-processor-cell]` with `formula: 1d20+4`.
9. The modal closes.

**Notes**: if the table-cell path does not know the row label, step 5 gives no notice and no event. Report it. Steps 7 to 9 are new numbers for the old step 7. They only split one old step into single actions.

**If it fails**: run **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.

Result: pass 2026-12-17 (desktop, your report). Steps 5 and 6: the results match. Observation: after a click on `+4` in the `Mod` row of Section 16 in LP, a notice shows, then the caret moves between `+` and `4`, then `+4` no longer shows as a formula and the cell opens for editing. Logged as backlog B10.

### Block 16: Section 16, Pipe-table stat block (Reading, then LP)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T33 | D | Reading | Precondition: Section 16 in view.<br>1. Click each value in the `Mod` and `Save` rows (12 cells).<br>2. Click the numbers in the `Score` row. | Step 1: a total in the Expect ranges (a `+4` rolls 5 to 24). Step 2: no notice. | pass 2026-12-16, steps 1 and 2 match. | DIAG |
| T34 | D | LP, caret inside the table cell (steps 2 and 5), outside it otherwise | Precondition: `spike-edit-note.md` in LP, the Section 16 table in view. Steps 1 and 4 use PowerShell. Revision 5: the tablet leg is dropped (covered by the T32 tablet result).<br>1. (D) Hash `spike-edit-note.md` with `Get-FileHash`. Write it down.<br>2. Click the cell `Score`.<br>3. Click the text of the Section 16 heading line.<br>4. (D) Hash the file again, then run **Show spike diagnostics**.<br>5. Click `Score` again, press End, type `5`.<br>6. Click the text of the Section 16 heading line.<br>7. Click `+4` in the `Mod` row.<br>8. Undo your typing: click `Score5`, press End, press Backspace, then click the text of the Section 16 heading line. | Step 2: the cell opens for editing. Step 3: the table is drawn again. Step 4: the two hashes are identical and the events list has no event of kind `error`. Step 5: the cell reads `Score5`. Step 6: the table is drawn again and shows `Score5`. Step 7: one notice (5 to 24). Step 8: the cell reads `Score` again (so later tests see the original note). | pass 2026-12-16, all results match. SHA-256 of `spike-edit-note.md` is identical in both runs: 61E96E4533A29B19AACABD3A36F9C2A06F789843CCAD86FEB335873DE61F3E94. Tablet leg dropped in revision 5 (covered by the T32 tablet result). | DIAG, the hashes |

### Block 17: Section 17, Callout stat block (Reading, LP, then LP with the caret inside)

Tests here ([T38](#t38-callout-table-with-the-caret-inside), done 2026-12-17) are written as headings after the table, one block per test. Tests that are done, retired, folded or optional stay in the table.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T35 | D | Reading | Precondition: Section 17 in view.<br>1. Click `6d6`, the `+2` after `Initiative`, then each `Mod` and `Save` value.<br>2. Click the `Score` row numbers. | Step 1: a notice each in the Expect ranges. Step 2: no notice. | pass 2026-12-16, all results as expected. | DIAG |
| T36 | D | Reading | Precondition: Sections 16 and 17 in view.<br>1. DevTools **Elements**, pick-element arrow, click a value in the `Mod` row of Section 16 (for example `+4`) and write down the tag of its cell (`td` or `th`).<br>2. Do the same in Section 17. Write down the ancestors up to the callout. | Write down `td` or `th` for each, and the callout ancestors (for example `div.callout`, `blockquote`). | done 2026-12-16. Section 16: the `Mod` cell is a `td`, with no callout above it. Chain: `body > div.app-container > div.horizontal-main-container > div > div.workspace-split.mod-vertical.mod-root > div > div.workspace-tab-container > div.workspace-leaf.mod-active > div > div.view-content > div.markdown-reading-view > div > div > div:nth-child(15) > table > tbody > tr:nth-child(2) > td:nth-child(2)`. Section 17: the `Mod` cell is a `td` inside a callout. Chain: `body > div.app-container > div.horizontal-main-container > div > div.workspace-split.mod-vertical.mod-root > div > div.workspace-tab-container > div.workspace-leaf.mod-active > div > div.view-content > div.markdown-reading-view > div > div > div.el-div > div > div.callout-content > table > tbody > tr:nth-child(2) > td:nth-child(2)`; the middle `div` is `.callout` (confirmed by you). | the tags and ancestors |
| T37 | D | LP | Precondition: LP, caret outside every table (click a heading line first), and scroll so the table you pick is in view.<br>1. (D) In DevTools **Elements**, pick-element arrow, click a plain table cell of Section 16. Write down the chain from `div.cm-embed-block`.<br>2. (D) Pick a cell of Section 17. Write down the chain.<br>3. (D) Pick a callout text line (`Small humanoid, neutral evil`). Write down whether it is a `div.cm-line` or a `p`.<br>4. (T only. Reduced in revision 5 and answered by the T32 tablet result.) Look at both tables and write down whether pipe characters are visible. The tablet run was this step only. | Write down three answers. (a) Is the plain table inside `.cm-embed-block.cm-table-widget`? (b) Is the callout table a `table` element? The caret is outside the callout, so no pipes are expected. T38 steps 6 to 10 test the caret-inside view. (c) Are the callout text lines `.cm-line` or `p`? | done 2026-12-14 (D); see Part 1 for the recorded DOM shapes. Tablet pipe visibility not recorded; you marked the test done. Step 4 (tablet) done by the T32 tablet result 2026-12-16: the tables stay drawn, no pipe text, the cell is editable. Revision 5: the tablet leg is reduced away. | the recorded shapes |

#### T38: Callout table with the caret inside

**Device**: desktop. **Mode**: LP with the caret outside the callout (step 4). LP with the caret inside the callout (steps 6 and 7). **Requirement or decision**: run order row 3, marks and widget in both caret states, and a click inside a callout table. **Folded in**: none. Steps 1, 2, 3, 5, 8, 9 and 10 of revision 4 moved to T32 and T78.

**Before you start**:

- T37 is done.
- Open `spike-test-note.md` in LP.
- Scroll until Section 17 is in view.
- The old step numbers 4, 6 and 7 stay, so references stay valid. Steps 1 to 3, 5 and 8 to 10 are in T32 and T78.

**Steps**

4. Click `+2` under `STR` in the `Save` row of Section 17 (LP, caret outside the callout).
6. Click the text `Small humanoid, neutral evil` in Section 17, so that the caret is inside the callout.
7. Look at the Section 17 table. This step was done on 2026-12-14 from a screenshot. Do not repeat it.

**Expected**

4. A notice with a total in 3 to 22.
6. The caret is inside the callout.
7. The table shows as pipe text. The values in the `Mod` and `Save` rows are marked (underlined). The numbers in the `Score` row are not marked.

**Notes**: for step 4, run **Show spike diagnostics**. The event is `roll [post-processor-cell]` with `formula: 1d20+2`. The Expect lines of the moved steps went with them.

**If it fails**: run **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.

Result so far: partial 2026-12-14: step 7 observed (caret inside: pipes shown, `Mod` and `Save` cells marked, `Score` not; mapped here from your screenshot-only observation). Remaining: steps 1 to 5, 6, and 8 to 10 (a click on a formula in an editable callout is also covered by T24, which you did, but not on this table). Revision 5: steps 1 and 2 moved to T32 (steps 5, 6), steps 3, 5, 8, 9 and 10 to T78 (steps 5 to 8); the tablet leg is dropped (covered by the T32 tablet result). This replaces the Remaining list above: what is left here is step 4 and step 6 (step 7 is done).

Result (2026-12-17, desktop, your report): pass. Steps 4, 6 and 7: the results match. This completes the partial result above.

### Block 18: Section 18, Twenty spans (Reading)

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T39 | D | Reading | Retired: see T45 (T76, which took it over, is itself retired in revision 6). | (Retired 2026-12-16. This is the original expectation, kept for the record. T76 steps 5 to 7 print the tally and the live span count of every section (Section 18: 20). T45 reached all twenty spans by Tab.) Step 1: a notice each, in the Expect ranges. Step 2: "Reading mode" is 20 or more. This section alone has twenty, and the other sections add more. | retired 2026-12-16: covered by T76; revision 6: T76 retired, so T45 (all twenty spans reached by Tab) and the old-build tally (Section 18: `reading` 20) are the evidence | DIAG |

## 4. Cross-cutting tests

### 4.1 Tray and notices (Sections 6 and 18, Reading)

The tests [T40](#t40-tray-fills-while-its-tab-is-closed) and [T41](#t41-tray-pull-model-focus-and-a-typed-formula) are done (pass 2026-12-16). T44 ([T44](#t44-notice-duration-stacking-and-hover)) is done (pass 2026-12-17). Each of these tests is a heading after the table, one block per test. Tests that are done, retired, folded or optional stay in the table, or keep their heading with the result.

Fixture for T40 and T41 (T42 is folded into T41): Section 6, the paragraph that starts "The target must succeed on a Dexterity saving throw". Its `DC 8` fills the tray with `1d20>=8+`. The tray is the tab called "Dice tray" in the right sidebar. The command **Open dice tray** opens it.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T42 | D | Reading | Folded into T41 (its steps 5 to 8). | Folded: see T41 Expect (steps 7 and 8). | folded into T41 | DIAG |
| T43 | D | Reading | Folded into T44. | Folded: see T44 Expected. | folded into T44 | DIAG |

#### T40: Tray fills while its tab is closed

**Device**: desktop. **Mode**: Reading. **Requirement or decision**: run order row 4, the tray pull model. **Folded in**: none.

**Before you start**:

- Run **Reload app without saving**.
- Open `spike-test-note.md` in Reading, with Section 6 in view.
- Open the right sidebar on a tab other than Dice tray (for example Outline).
- Make sure the Dice tray tab is closed.

**Steps**

1. Click `DC 8`.
2. Look at the right sidebar.
3. Run **Open dice tray**.

**Expected**

1. The notice `Formula waiting in the tray` shows.
2. The sidebar still shows the same tab.
3. The sidebar shows the tab "Dice tray". Its input holds `1d20>=8+`, and the input has the text cursor.

**If it fails**: run **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.

Result: pass 2026-12-16 (desktop, your report). Steps 1 to 3 as expected.

#### T41: Tray pull model, focus and a typed formula

**Device**: desktop. **Mode**: Reading. **Requirement or decision**: run order row 4, the tray pull model, the focus and the typed-formula path. **Folded in**: T42 (steps 5 to 8), T45 steps 5 and 6 (steps 9 and 10), and one new typed formula (step 11).

**Before you start**:

- T40 is done.
- The Dice tray tab is open in the right sidebar.
- Section 6 is in view.

**Steps**

1. Clear the tray input:
   - Click the tray input.
   - Press Ctrl+A.
   - Press Delete.
2. Click another tab of the right sidebar (for example Outline).
3. Click `DC 8`.
4. Click the Dice tray tab.
5. (from T42) Clear the tray input: click it, press Ctrl+A, then press Delete.
6. (from T42) Collapse the right sidebar with the toggle at the top right.
7. (from T42) Click `DC 8`.
8. (from T42) Expand the right sidebar, with the Dice tray tab showing.
9. (from T45 step 5) Press Space on a focused formula:
   - Click the text of the Section 6 heading.
   - Press Tab until a formula in Section 6 (for example `+4`) has the focus ring.
   - Press Space and watch the page.
10. (from T45 step 6) After the roll, look at the focus ring.
11. (new, typed formula) Roll a typed formula in the tray:
    - Click the tray input.
    - Press Ctrl+A.
    - Type `2d6+3`.
    - Press Enter.

**Expected**

1. Nothing to check.
2. Nothing to check.
3. The notice shows. The sidebar still shows the other tab.
4. The tray input holds `1d20>=8+`.
5. Nothing to check.
6. Nothing to check.
7. The notice shows. The sidebar stays collapsed.
8. The tray input holds `1d20>=8+`.
9. One notice shows. The page does not scroll.
10. The focus ring stays on the formula. The tray input does not take the focus (no text cursor in it).
11. The tray shows a result for `2d6+3` with a total in 5 to 15. The input keeps its text (UNVERIFIED: write down what shows).

**Notes**: T40 covers the case of a click before the first open after a reload. This test does not repeat it.

**If it fails**: run **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.

Result: pass 2026-12-16 (desktop, your report). Steps 1 to 11 match the expected results. This run covers T42 (steps 5 to 8) and steps 5 and 6 of T45 (steps 9 and 10), which are folded into T41.

#### T44: Notice duration, stacking and hover

**Device**: desktop. **Mode**: Reading. **Requirement or decision**: RES-07, notification dismissal setting and stacking (run order row 7). **Folded in**: T43.

**Before you start**:

- Open `spike-test-note.md` in Reading.
- Scroll until Section 18 is in view.
- Make sure **Notification duration** is 5.

**Steps**

1. Open **Settings → TTRPG Dice**.
2. Set **Notification duration** to 0.
3. Close Settings.
4. Click `1d4`, `1d6` and `1d8`.
5. Click one of the three notices.
6. Click each of the two other notices, one at a time.
7. Open **Settings → TTRPG Dice**.
8. Set **Notification duration** to 5.
9. Close Settings.
10. Click `1d4`, `1d6` and `1d8` within about two seconds.

**Expected**

- Step 2: the setting shows 0.
- Step 4: three notices show and stay.
- Step 5: only the clicked notice goes. Two notices stay.
- Step 6: each click removes the clicked notice. After the last click, no notice is on the screen.
- Step 8: the setting shows 5.
- Step 10: three stacked notices show at the top right. Each notice goes 4 to 6 seconds after it appears.

**Notes**: step 10 also shows that the plugin reads the new duration at once, without a reload.

**If it fails**: run **Show spike diagnostics**. Select **Copy diagnostics**. Paste the text. Set **Notification duration** to 5 again.

Result: pass 2026-12-17 (desktop, your report). The results match.

### 4.2 Keyboard and accessibility

[T45](#t45-reading-keyboard) is still to do in part. It is written as a heading after the table. Tests that are done, retired, folded or optional stay in the table.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T46 | D | LP, caret inside the element (steps 2 and 4) | Precondition: `spike-edit-note.md` (not `spike-test-note.md`, because step 1 can type into the note) is open in LP, at the Section 13 body line.<br>1. Press Tab with the caret near `2d6 + 3`. If a tab character appears in the line, press Ctrl+Z to remove it.<br>2. Put the caret inside `2d6 + 3`, open the command palette and run **Roll formula at cursor**.<br>3. Put the caret in plain text (for example on the word `damage`), open the command palette and type `Roll formula at cursor`.<br>4. Run **Show spike diagnostics** and find the last `roll [command]` line. | Step 1: the focus does not reach the formula (no focus ring on it). An inserted tab character is the normal behaviour of the editor (UNVERIFIED) and not a plugin fault. Step 2: a notice with a total in 5 to 15. Step 3: the command is not available (the list does not offer it). Step 4: the line shows `formula: 2d6 + 3`. | done 2026-12-14 (D); the `roll [command]` line with `2d6 + 3` (9) is in your diagnostics. | DIAG |
| T47 | D | Reading | Precondition: optional. Skip it if you do not use a screen reader. NVDA or Narrator runs, and the first quote of Section 1 is in view.<br>1. Move the screen reader to `+4`. Write down what it announces.<br>2. Press Enter on it. Write down what it announces.<br>3. Write down whether it reads the result once or twice. | The announced name equals the visible text (`+4`). Write down whether the screen reader announces the notice text and the hidden status text (the live region of the plugin), and whether once or twice. | optional (no requirement rides on it except the UNVERIFIED screen reader announcement, INT-03; run only if you use a screen reader) | what you heard, DIAG |

#### T45: Reading keyboard

**Device**: desktop. **Mode**: Reading. **Requirement or decision**: Q38 (Part 7 lists T45), the keyboard path. **Folded in**: steps 5 and 6 moved to T41 steps 9 and 10. T41 passed on 2026-12-16, so those steps are covered.

**Before you start**:

- Open `spike-test-note.md` in Reading.
- Scroll until Section 18 is in view.
- Open the Dice tray tab in the right sidebar: run **Open dice tray**, then click in the note text.
- Steps 1 to 4 are done (2026-12-14). Do not repeat them.

**Steps**

1. Click the text of the Section 18 heading. Press Tab repeatedly.
2. When a formula has the focus ring, press Enter.
3. Press Tab to the next formula. Press Space.
4. Press Tab until the end of the list.
5. Folded into T41 step 9.
6. Folded into T41 step 10.

**Expected**

1. The focus ring moves through the formulas in text order.
2. One notice shows for the press. Moving the focus alone shows none.
3. One notice shows for the press. Moving the focus alone shows none.
4. The focus ring reaches all twenty formulas, in order.
5. Moved to T41 (step 9).
6. Moved to T41 (step 10).

**If it fails**: run **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.

Result so far: partial 2026-12-14: steps 1 to 4 done. Remaining: steps 5 and 6. Revision 5: steps 5 and 6 moved to T41 steps 9 and 10.

### 4.3 Settings and plugin switch

[T49](#t49-plugin-off-on-and-restart) is still to do. It is written as a heading after the table. Tests that are done, retired, folded or optional stay in the table.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T48 | D | Reading, LP | Folded into T49 (part B). | Folded: see T49, expected results of part B. | folded into T49 | DIAG |

#### T49: Plugin off, on and restart

**Device**: part A on the desktop and on the tablet. Part B on the desktop only. **Mode**: Reading, then Live Preview (LP). **Requirement or decision**: run order row 5. The plugin unloads cleanly. After you switch it on again, and after a restart, one click gives exactly one roll. **Folded in**: T48 (part B).

**Before you start**:

- Open `spike-test-note.md` in Reading.
- Scroll until Section 18 is on the screen.
- "Link style" means the colour and the underline of a link. A formula that the plugin does not recognise looks like plain text.

**Part A: switch the plugin off and on, then restart (desktop and tablet)**

1. Open **Settings → Community plugins**.
2. Switch **TTRPG Dice** off.
3. Close Settings.
4. Look at `1d4` in Section 18.
5. Click `1d4`.
6. Open **Settings → Community plugins**.
7. Switch **TTRPG Dice** on.
8. Close Settings.
9. Look at `1d4`. If it shows no link style, close the note tab, open the note again in Reading, and write down that you had to do this.
10. Click `1d4`.
11. Switch the note to LP.
12. Scroll until the Section 13 body line `Hit for 2d6 + 3 damage` is on the screen.
13. Do steps 1 to 3 again (switch the plugin off).
14. Look at `2d6 + 3`.
15. Do steps 6 to 8 again (switch the plugin on).
16. Look at `2d6 + 3`. Then click `2d6 + 3`.
17. Restart Obsidian. On the desktop, run the command **Reload app without saving**. On the tablet, close the app fully and open it again.
18. Open `spike-test-note.md` in LP.
19. Scroll until the Section 13 body line is on the screen.
20. Click `2d6 + 3`.

**Expected, part A**

- Step 4: `1d4` shows no link style.
- Step 5: no notice shows.
- Step 9: `1d4` shows link style. Write down if you had to reopen the note.
- Step 10: exactly one notice shows.
- Step 14: `2d6 + 3` shows no link style.
- Step 16: `2d6 + 3` shows link style. The click gives exactly one notice.
- Step 20: exactly one notice shows.

**Part B: switch formula recognition off and on (desktop only)**

1. Switch the note to Reading.
2. Scroll until Section 18 is on the screen.
3. Open **Settings → TTRPG Dice**.
4. Switch **Enable formula recognition** off.
5. Close Settings.
6. Look at `1d4`. Then click `1d4`.
7. Run **Show spike diagnostics**. Read "Reading mode". Close the modal.
8. Switch the note to LP.
9. Scroll until the Section 13 body line is on the screen.
10. Look at `2d6 + 3`. Then click `2d6 + 3`.
11. Open **Settings → TTRPG Dice**.
12. Switch **Enable formula recognition** on.
13. Close Settings.
14. Look at `2d6 + 3`. Then click `2d6 + 3`.
15. Switch the note to Reading.
16. Scroll until Section 18 is on the screen.
17. Look at `1d4`. Then click `1d4`.

**Expected, part B**

- Step 6: `1d4` shows no link style. The click shows no notice.
- Step 7: "Reading mode" is 0.
- Step 10: `2d6 + 3` shows no link style. The click shows no notice.
- Step 14: `2d6 + 3` shows link style. The click gives exactly one notice.
- Step 17: `1d4` shows link style. The click gives exactly one notice.

**Notes**: "Exactly one notice" is the main check. Two notices from one click mean that a listener stayed behind after the plugin or the setting was switched off. An earlier version compared "Reading mode" counts before and after. That check is removed, because the count depends on what is on the screen (see T23). The step 7 check of part B stays, because 0 does not depend on the screen. Step 9 of part A records whether Obsidian redraws an open note when you switch the plugin on. The spike read of the Obsidian bundle says that it does (UNVERIFIED on the device).

**If it fails**: run **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.

Result: pass 2026-12-16 (your report). Part A on the tablet and on the desktop: all results match. The note did not need a reopen on either device (step 9). No click gave a double notice. Part B on the desktop: all results match. This run covers T48 (part B).

### 4.4 Other surfaces

[T50](#t50-split-pane) and [T51](#t51-pop-out-window) are still to do. Each is a heading after the table, one block per test. Tests that are done, retired, folded or optional stay in the table.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T52 | D | Reading | Precondition: the core plugin **Page preview** is on (**Settings → Core plugins**), because step 2 needs it. A new note `spike-embed` holds `![[spike-test-note]]` and, on its own line, `[[spike-test-note]]`.<br>1. Open `spike-embed` in Reading. Click `+4` inside the embedded Section 1.<br>2. Hold Ctrl and hover over the link `spike-test-note`. In the popover, scroll down until `+4` shows (about 25 lines into the note). Click `+4`. | Each click shows a notice. Write down if either click does not. | optional (no requirement rides on it) | what you saw |
| T53 | D | Canvas card | Precondition: the core plugin **Canvas** is on (**Settings → Core plugins**).<br>1. Run the command **Canvas: Create new canvas**.<br>2. Double-click an empty spot to add a card.<br>3. Type `Melee Weapon Attack: +4 to hit, reach 5 ft.` in the card.<br>4. Click an empty part of the canvas to leave editing.<br>5. Click `+4` in the card. | Step 5: write down whether a notice with a total in 5 to 24 appears. | optional (no requirement rides on it) | what you saw |
| T54 | D | Reading | Precondition: the test note is open in Reading.<br>1. Open the command palette and run **Export to PDF** (the command of Obsidian).<br>2. Open the PDF. | Write down any visible difference from the Reading view (expected: none). | optional (no requirement rides on it) | what you saw |
| T55 | D | Reading | Retired: see T08 and the text-unchanged unit test. | (Retired 2026-12-16. This is the original expectation, kept for the record. T08 covers copy and paste with the plugin on. test/reading/post-processor.test.ts checks textContent before and after. Not covered any more: a paste after the plugin is switched off, because no unit test of unwrapAll exists.) Both pastes read exactly `Each ballista has a +6 bonus to hit and deals 16 (3d10) piercing damage on a hit.`: the same text with the plugin on and off, with no extra or missing characters. | retired 2026-12-16: covered by T08 and the text-unchanged unit test | both pastes |

#### T50: Split pane

**Device**: desktop. **Mode**: Reading in the left pane, Live Preview (LP) in the right pane. **Requirement or decision**: run order row 6. Two views of one note each roll once, and an edit in one view does not break the other. **Folded in**: none.

**Before you start**:

- Open `spike-edit-note.md` in Reading, in the only pane of the main window. Use the edit copy, never `spike-test-note.md`, because step 7 types into the note.
- Scroll until Section 1 is on the screen.

**Steps**

1. Right-click the note tab. Select **Split right**.
2. In the right pane, select the book or pencil button at the top right.
3. Click in the right pane.
4. Run **Show spike diagnostics**. Read the line "Mode of the active note". Close the modal.
5. If the line reads `source`, run **Toggle Live Preview/Source mode**. Then do step 4 again.
6. In the right pane, scroll until Section 1 is on the screen.
7. Click `+4` in Section 1 of the right pane.
8. In the right pane, scroll until Section 12 is on the screen.
9. Click the word `One` at the start of the line `One nonmagical weapon in your possession ...`.
10. Press Home.
11. Type `z`.
12. In the left pane, scroll until Section 12 is on the screen.
13. In the left pane, scroll until Section 1 is on the screen.
14. Click `+4` in Section 1 of the left pane.
15. In the right pane, click the word `zOne`.
16. Press Home. Press the Right arrow key once.
17. Press Backspace once.
18. Right-click the tab of the right pane. Select **Close**.
19. Click `+4` in Section 1.
20. Close the tab of `spike-edit-note.md`.

**Expected**

- Step 4: the line reads `Mode of the active note: live preview`.
- Step 7: exactly one notice shows.
- Step 11: the right pane shows `zOne`.
- Step 12: the left pane also shows `zOne`.
- Step 14: exactly one notice shows.
- Step 17: the `z` is gone. The line reads `One nonmagical weapon ...` again.
- Step 18: one pane is left. It shows the note in Reading.
- Step 19: exactly one notice shows.

**Notes**: two notices from one click mean that the two views share a listener.

**If it fails**: run **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.

Result: pass 2026-12-16 (desktop, your report). All results as expected.

#### T51: Pop-out window

**Device**: desktop. **Mode**: Reading. **Requirement or decision**: run order row 6, pop-out window. **Folded in**: none.

**Before you start**:

- Make sure the main window has one pane. Close every other pane.
- Open `spike-test-note.md` in Reading in that pane.
- Scroll until Section 18 is on the screen.

**Steps**

1. Right-click the note tab. Select **Move to new window**.
2. In the new window, click `1d4` once.
3. In the new window, run **Show spike diagnostics**.
4. Write down in which window the modal opens.
5. Read the list under "Last N events". Close the modal.
6. Close the new window with its close button.
7. When the note is not open in the main window, open `spike-test-note.md` there in Reading.
8. Scroll until Section 18 is on the screen.
9. Click `1d4`.

**Expected**

- Step 2: exactly one notice shows. Write down in which window the notice appears.
- Step 5: the list has a line `roll [reading]` with `formula: 1d4`. The list has no line that starts with `error`.
- Step 6: write down whether the note went back to the main window or closed.
- Step 9: exactly one notice shows.

**Notes**: when you close the new window, the note closes. It does not return to the main window (seen on the desktop, 2026-12-16).

**If it fails**: run **Show spike diagnostics**, select **Copy diagnostics**, and paste the text.

Result: pass 2026-12-16 (desktop, your report). Step 2: one notice, in the new window. Step 5: no error line. Step 6: the note closed (it did not return to the main window). Step 9: one notice. Step 4: the modal opened in the new window. Step 5: the `roll [reading]` line for `1d4` was in the list. All other points matched (your report, 2026-12-16).

### 4.5 Performance

[T56](#t56-performance-on-the-largest-note-desktop) is done (pass 2026-12-17). It is written as a heading. The table is gone, because T56 was its only row.

#### T56: Performance on the largest note, desktop

**Device**: desktop. **Mode**: Reading. **Requirement or decision**: S8 performance (section 10 of `docs/dice-roller-requirements.md`). The requirements set no time limit, so the test checks for stalls only. **Folded in**: none.

**Before you start**:

- Find the largest note in your vault. Write down its name and its size.
- Copy that note into the scratch vault.
- Create a note `spike-embed-large`. Put one line in it that embeds the copy, such as `![[Chapter 2 - Domains of Ravenloft]]`.

**Steps**

1. Open the copy of the largest note in Reading.
2. Scroll to the end of the note quickly.
3. Click a formula near the end of the note.
4. Open `spike-embed-large` in Reading.
5. Scroll to the end of the note quickly.
6. Delete the note `spike-embed-large`.
7. Delete the copy of the largest note.

**Expected**

- Step 2: the page scrolls with no stall. Write down any stall that you see.
- Step 3: exactly one notice shows.
- Step 5: the page scrolls with no stall. Write down any stall that you see.

**If it fails**: paste what you saw.

Result: pass 2026-12-17 (desktop, your report). The results match. You saw no significant stutter or stall.

### 4.6 Console inventory (desktop, uses the accessor of Part 2.4)

[T77](#t77-live-preview-spans-in-a-body-section) is done (pass 2026-12-17). [T78](#t78-section-17-marks-and-widget) is done (pass 2026-12-16) and keeps its steps. Each is a heading after the table, one block per test. Tests that are done, retired, folded or optional stay in the table.

These tests (T77 and T78) compare what the editor drew with what the note says is clickable. T76 and T79 are retired. See their rows. The editor draws only the parts near the screen. Each test therefore scrolls the section that it checks fully into view. Each test reads only the live fields (`mode`, `spans`, `sectionPaths`). The tests do not read the cumulative tally, which is unreliable (Part 2.4).

Each snippet is one line. Paste it, press Enter, and compare the printed value with the Expected list. In a snippet, `s` is only the name of each span. The sections are those of `spike-test-note.md`. The count per section is the number of `rolls` and `fills` entries in the `Expect` lines of that section. A test in the repository checks that the recogniser finds exactly that many in the text of the note.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T76 | D | Reading | Retired: see T02 to T35 and the record below the table. | (Retired 2026-12-16. This is the original expectation, kept for the record. Steps 3 to 7 reset the cumulative tally, scrolled through the note in Reading and printed `seen` and `seenTotals`: 18 sections, 192 spans, `reading` and `post-processor-cell` only, no `live-preview` key.) | retired 2026-12-16: covered by T02 to T35 (all sections clicked and passed); the cumulative tally was unreliable on the device | the printed values |
| T79 | D | Reading, LP, Source | Retired: see T01 and T76 step 2. | (Retired 2026-12-16. This is the original expectation, kept for the record. T01 step 3 reported the mode in all three modes. T77 step 1 prints the LP mode. Not covered any more: the value `none` on the Dice tray tab. Nothing rides on it.) Step 1: `"reading"`. Step 2: `"live preview"`. Step 3: `"source"` and `0`. Step 4: `"none"` (the active tab is not a note). Step 5: the note shows in Reading and the mode reads `"reading"` again. | retired 2026-12-16: covered by T01 and T76 step 2 | the printed values |

**Record of T76 (retired 2026-12-16).** Run 1 (old build): steps 1 and 2 passed (`function`, `reading`). The tally measured the largest block, not the section total, and counted a hidden editor: all 18 sections were drawn, there was no `(no section)` key, block-level counts were consistent (11, 12, 14, 16, 17 and 18 exact), and Sections 1 and 2 had `live-preview` counts during Reading (hidden editor, suspected). Step 5 printed `{"Section 1":{"live-preview":14,"reading":3},"Section 2":{"live-preview":7,"reading":4},"Section 3":{"post-processor-cell":6,"reading":1},"Section 4":{"reading":1},"Section 5":{"reading":3},"Section 6":{"reading":3},"Section 7":{"reading":2},"Section 8":{"reading":2},"Section 9":{"post-processor-cell":2,"reading":4},"Section 10":{"post-processor-cell":2,"reading":3},"Section 11":{"reading":6},"Section 12":{"reading":1},"Section 13":{"reading":4},"Section 14":{"reading":1},"Section 15":{"post-processor-cell":7},"Section 16":{"post-processor-cell":12},"Section 17":{"reading":2,"post-processor-cell":12},"Section 18":{"reading":20}}` and step 6 printed `{"sections":18,"spans":108}` (expected 192). The live-DOM steps before that (superseded) held only Sections 1 and 2 (`{"Section 1":14,"Section 2":6}`), and Section 2 fully on screen gave `+5,+6,+7,+11,+8,+5,+10` (7 of 7). The code was changed the same day (distinct-span tally, hidden-editor gate). Run 2 (new build, installed, Obsidian reloaded, steps 3 to 7 with a slow scroll): step 5 printed `undefined` and step 6 printed `{"sections":0,"spans":0}`. Follow-up checks on the device: the live `spans.length` was 25 (Reading wraps formulas, so spans were drawn); after `resetSeen()`, a Source to Reading switch and a scroll, `seen` held `{"spike-test-note.md":{"Section 7":{"live-preview":13},"Section 8":{"live-preview":8},"Section 9":{"live-preview":4},"(no section)":{"post-processor-cell":4}}}` (no `reading` entry at all, and `live-preview` entries recorded around the Source and Reading switch); `app.workspace.activeLeaf.view.previewMode.renderer.sections.length` was 226. Reading: the tally recorded no Reading pass although Reading drew spans, so the fault is in the tally, not in the recogniser. The cause is not known (suspected: the section lookup fails at draw time because the block is not attached when the post-processor runs; UNVERIFIED). Decision (option A): retired, covered by T02 to T35, where every section was clicked and passed; nothing depends on the tally. Backlog: 'Cumulative tally unreliable on device' and 'Live Preview extension may run or record outside Live Preview'.

#### T77: Live Preview spans in a body section

**Device**: desktop. **Mode**: LP, caret outside every table and callout. **Requirement or decision**: ENV-01, formulas clickable in Live Preview (run order row 1). The test reads the path of each formula. **Folded in**: none.

**Before you start**:

- Make `spike-test-note.md` the active tab, in Live Preview (not Reading, not Source).
- Make sure the plugin is on.
- Click the text of the `Section 12` heading line. The caret then sits in plain text.
- Open the DevTools **Console** (Part 2.4).
- During the steps, scroll with the wheel or the scroll bar. Do not click in the note.

**Steps**

1. Paste this line and press Enter:

   ```js
   ttrpgDiagnostics().mode
   ```

2. Scroll until Section 2 is fully on screen, from its heading to the line `20 (+10)`.
3. Paste this line and press Enter:

   ```js
   JSON.stringify(ttrpgDiagnostics().sectionPaths["Section 2"])
   ```

4. Paste this line and press Enter:

   ```js
   ttrpgDiagnostics().spans.filter(s => s.section === "Section 2").map(s => s.text).join(",")
   ```

**Expected**

- Step 1: `"live preview"`.
- Step 3: `'{"live-preview":7}'`: seven editor marks, and no other key.
- Step 4: `"+5,+6,+7,+11,+8,+5,+10"`.

**Notes**: a snippet that prints `undefined` (without quotation marks) found no span for that section. The section is not fully on screen. Scroll it into view and paste the snippet again. A different path or a different set of items is a finding. The plain table (Section 16) and the callout (Section 17) are not in this test, because T32, T37 and T78 cover them.

**If it fails**: paste the printed text of the failing step.

Result: pass 2026-12-17 (desktop, your report). The results match the expected values.

#### T78: Section 17 marks and widget

**Device**: desktop. **Mode**: LP with the caret outside, then inside the callout, then outside. **Requirement or decision**: run order row 3, marks and widget in both caret states, and a click inside a callout table. **Folded in**: T38 steps 3, 5, 8, 9 and 10 (steps 5 to 8 here).

**Before you start**:

- T77 is done.
- Open the note in LP, with Section 17 fully in view.
- Click the text of the `Section 17` heading, so that the caret is outside the callout.
- Open the console.

**Steps**

1. Paste this line and press Enter:

   ```js
   JSON.stringify(ttrpgDiagnostics().sectionPaths["Section 17"])
   ```

2. Paste this line and press Enter:

   ```js
   ttrpgDiagnostics().spans.filter(s => s.section === "Section 17" && s.text === "+4").map(s => s.tray).join(",")
   ```

3. Paste the delayed snippet and press Enter:

   ```js
   setTimeout(() => { const d = ttrpgDiagnostics(); console.log(JSON.stringify(d.sectionPaths["Section 17"]) + " / " + d.spans.filter(s => s.section === "Section 17" && s.text === "+4").map(s => s.tray).join(",") + " / " + d.spans.filter(s => s.section === "Section 17" && s.path === "live-preview").map(s => s.text).join(",")) }, 15000)
   ```

   - The console prints a number (the timer id). Ignore it.
   - Within 15 seconds, click the text `Small humanoid, neutral evil` in the callout, so that the caret is inside it.
   - Then leave the mouse and the keyboard alone until a line appears in the console (about 15 seconds after Enter).
4. Paste the same delayed snippet again and press Enter:
   - Within 15 seconds, click the `Section 17` heading text, so that the caret is outside again.
   - Leave everything alone until the line appears.
5. (from T38 step 3) Do not paste anything for steps 5 to 7. These steps are clicks in the note. Read the result as the notice on the screen. Click the `Section 17` heading text, so that the caret is outside the callout. Click `+4` under `STR` in the `Mod` row of Section 17. Read the notice.
6. (from T38 steps 6 and 8) Click the text `Small humanoid, neutral evil`, so that the caret is inside the callout. Click `+4` under `STR` in the `Mod` row of Section 17. Read the notice.
7. (from T38 step 9) Click `15` in the `Score` row of Section 17. Check that no notice appears.
8. (from T38 steps 5 and 10) Run **Show spike diagnostics**. Read the last events. Close the modal.

**Expected**

1. `'{"reading":2,"post-processor-cell":12}'`.
2. `"1d20+4,1d20+4,1d20+4"`: the three `+4` cells are `Mod` under `STR`, `Mod` under `CON` and `Save` under `CHA`. This proves that the table-cell path knows the row label (T38).
3. The printed line is below. It has no quotation marks, because `console.log` prints a string as it is. It has three parts joined by ` / `: the paths of Section 17, the trays of its three `+4` marks, and its 14 marks in document order. The `Score` row has no marks.

   ```text
   {"live-preview":14} / 1d20+4,1d20+4,1d20+4 / 6d6,+2,+4,+1,+4,+3,+2,+3,+2,+0,+1,+1,+2,+4
   ```

4. The printed line is below. The third part is empty, so the line ends with ` / `.

   ```text
   {"reading":2,"post-processor-cell":12} / 1d20+4,1d20+4,1d20+4 / 
   ```

5. A notice with a total in 5 to 24 shows on the screen (not in the console).
6. A notice with a total in 5 to 24 shows on the screen (not in the console).
7. No notice shows.
8. The events list shows `roll [post-processor-cell]` with `formula: 1d20+4` for step 5. It shows a new line `roll [live-preview]` with `formula: 1d20+4` for step 6.

**Notes**: the delay exists for this reason. A click in the console moves the focus out of the note. Part 1 (T37) records that a switch to DevTools re-rendered the callout. A snippet pasted after the click could then read the callout in the wrong state (UNVERIFIED either way). A different printed line is a finding. Report it, and report what the table looked like (pipes shown or table drawn). If the table-cell path does not know the row label, step 5 gives no notice and no event. Report it.

**If it fails**: paste the printed text.

Result: pass 2026-12-16 (desktop, Obsidian 1.16.1, new build). Steps 1 to 4 match the expected lines exactly. Steps 5 to 7: the snippet state was pasted instead of the notices; the notices of steps 5 and 6 are inferred from the step 8 events (`14:36:07.174 roll [post-processor-cell] | formula: 1d20+4 | result: 6` and `14:37:17.849 roll [live-preview] | formula: 1d20+4 | result: 11`), and no event follows the click on `15` (step 7). Full record in Part 1.

### 4.7 Hash check (the note is never changed)

Every test of this part is retired. T34 already shows that the plugin does not change a note.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T57 | D | any | Retired: see T34. | (Retired 2026-12-17. This is the original expectation, kept for the record.) The hash of `spike-test-note.md` after the desktop sitting equals its hash before the sitting. | retired 2026-12-17: weak, dropped by you. T34 hashed the edit note across typing (identical), and `src/` has no call that writes a note (`vault.modify`, `vault.process`, `vault.create`). | both hashes |
| T58 | D | LP | Retired: see T34 and T25. | (Retired 2026-12-16. This is the original expectation, kept for the record. T34 hashes the edit note across a cell edit. T25 types and deletes in LP.) The two hashes are identical. | retired 2026-12-16: covered by T34, T25, T57. T57 is retired on 2026-12-17, so T34 and T25 are the evidence. | both hashes |

## 5. Tablet-only tests

[T68](#t68-notice-default-newest-in-front), [T70](#t70-notice-default-obsidian-default), [T59](#t59-taps-and-caret-in-live-preview), [T60](#t60-reading-touch-pass), [T73](#t73-tray-fills-with-the-drawer-closed), [T66](#t66-hardware-keyboard), [T67](#t67-largest-note-tablet) and [T01](#t01-on-the-tablet-diagnostics-and-the-build) are done (pass 2026-12-17). Each is a heading after the table, one block per test. T01 is the tablet leg of Part 2.2. Tests that are done, retired, folded or optional stay in the table.

Everything above Part 5 is desktop, or desktop and tablet. The tests below are tablet only. Use the Tablet sitting of the Run order at the top. T32 is already done on the tablet (2026-12-16). Do not repeat it. Retired and folded tests keep their rows below. Their steps are in the receiving test. The fixtures are the same sections as on desktop. You type with an attached keyboard, so shortcuts such as Ctrl+P work.

The tablet has no console. Every expected result of a tablet test is on the screen, in a notice, in the tray, or in the diagnostics text.

| ID | Dev | Mode | Precondition and steps | Expect | Result | If it fails, paste |
|---|---|---|---|---|---|---|
| T61 | T | Reading | Folded into T60. | Folded: see T60 Expect. | folded into T60 | what happened |
| T62 | T | Reading | Folded into T60. | Folded: see T60 Expect. | folded into T60 | what happened |
| T63 | T | Reading | Folded into T60. | Folded: see T60 Expect. | folded into T60. Earlier result, kept: partial 2026-12-14: you report tables work in Reading on the tablet. Remaining: confirm no zoom and no cell editing. | what happened |
| T64 | T | Reading | Folded into T60. | Folded: see T60 Expect. | folded into T60 | what happened |
| T65 | T | Reading | Precondition: optional. Skip it if you do not use a screen reader. VoiceOver or TalkBack is on, and Section 1 is in view.<br>1. Swipe through the first paragraph with a formula.<br>2. Double-tap a formula. | Write down in words how the screen reader announces the formula. The word "button" in the middle of a sentence is a decision for you: the plugin uses `role="button"`, and `role="link"` is the alternative. Write down what the screen reader reads on the double-tap. | optional (no requirement rides on it except the UNVERIFIED screen reader announcement, INT-03; run only if you use a screen reader) | what you heard |
| T69 | T | Reading | Folded into T68. This is the duration-0 pass for option c. | Folded: see T68 Expected. | folded into T68 | DIAG |
| T71 | T | Reading | Folded into T70. This is the duration-0 pass for option a. | Folded: see T70 Expected. | folded into T70 | DIAG |
| T72 | T | Reading | Folded into T68. | Folded: see T68 Expected. | folded into T68 | what you saw |
| T74 | T | LP | Optional. Precondition: no hardware keyboard is attached, the note is in LP, and the Section 13 body line is in view.<br>1. Tap `+7`. | Write down whether the on-screen keyboard opens and where the caret goes. Report a result that makes the tablet unusable. Do not fix it here. | not applicable to this user 2026-12-14 | DIAG |
| T75 | T | Reading | Folded into T60. | Folded: see T60 Expect. | folded into T60 | the counts |

#### T68: Notice default, newest in front

**Device**: tablet. **Mode**: Reading. **Requirement or decision**: Q36, option (c) newest in front (run order, tablet row 1). **Folded in**: T72 and T69.

**Before you start**:

- Open `spike-test-note.md` in Reading.
- Scroll until Section 18 is in view.
- Make sure **Mobile notification behaviour** is **Show the newest notice in front**.
- Make sure **Notification duration** is 5.
- Keep a clock in view, or count seconds aloud.

**Steps**

1. Tap `1d4`, `1d6` and `1d8`, about one second apart.
2. Write down the number in the notice at once.
3. Wait 3 seconds.
4. Write down the number in the notice.
5. Wait 7 seconds more.
6. Look at the screen.
7. Run **Show spike diagnostics**.
8. Write down the `result:` value of each of the last three `roll` lines.
9. Close the modal.
10. Tap `1d4`.
11. Look at where the notice appears.
12. While the notice shows, tap the sidebar toggle button at the top right of the note.
13. Tap the sidebar toggle button again.
14. Open **Settings → TTRPG Dice**.
15. Set **Notification duration** to 0.
16. Close Settings.
17. Tap `1d4`, `1d6` and `1d8` quickly.
18. Tap the notice that is in front.
19. Tap `1d4`, `1d6` and `1d8` quickly again.
20. Swipe the notice that is in front.
21. Tap any notice that is still on the screen.
22. Open **Settings → TTRPG Dice**.
23. Set **Notification duration** to 5.
24. Close Settings.

**Expected**

- Step 2: one notice shows. Write down whether the edge of a second notice shows behind it.
- Step 4: one notice shows.
- Step 6: no notice is on the screen.
- Step 8: the numbers of steps 2 and 4 equal the `result:` value of the `1d8` line (expected from the code, UNVERIFIED).
- Step 11: write down which buttons or text the notice covers. Obsidian on a tablet has no status bar to cover, so this checks the top bar instead (UNVERIFIED).
- Step 12: the right sidebar opens or closes, so the tap reached the button. If the sidebar does not react, write down what the notice covered.
- Step 13: the right sidebar returns to its state before step 12.
- Step 17: one notice stays (duration 0, option c). This is expected from the code (UNVERIFIED).
- Step 18: the tap dismisses the notice. No notice is on the screen.
- Step 19: one notice shows.
- Step 20: write down whether the swipe dismisses the notice.
- Step 21: no notice is on the screen.
- Step 23: the setting shows 5.

**Notes**: the notice shows only the total, not the formula. The test therefore matches the number in the notice to the `result:` value in the diagnostics. A notice with duration 0 stays until you tap it.

**If it fails**: run **Show spike diagnostics**. Select **Copy diagnostics**. Paste the text. Set **Notification duration** to 5 again.

Result: pass 2026-12-17 (tablet, your report). The results match the expected results, with these observations. Step 2: one notice shows, and the edge of a second notice is not visible. Step 11: a notice covers the sidebar toggle button. Step 12: the notice is dismissed, and the sidebar opens only after every notice is dismissed. A swipe does not dismiss a notice. The other steps match. Logged as backlog B11.

#### T70: Notice default, Obsidian default

**Device**: tablet. **Mode**: Reading. **Requirement or decision**: Q36, option (a) the Obsidian default pile (run order, tablet row 1). **Folded in**: T71.

**Before you start**:

- Open `spike-test-note.md` in Reading.
- Scroll until Section 18 is in view.
- Keep a clock in view, or count seconds aloud.

**Steps**

1. Open **Settings → TTRPG Dice**.
2. Set **Notification duration** to 5.
3. Set **Mobile notification behaviour** to **Obsidian default**.
4. Close Settings.
5. Tap `1d4`, `1d6` and `1d8`, about one second apart.
6. Write down the number in the notice at once.
7. When the number in the notice changes, write down the new number.
8. Repeat step 7 until no notice shows.
9. Run **Show spike diagnostics**.
10. Write down the `result:` value of each of the last three `roll` lines.
11. Close the modal.
12. Open **Settings → TTRPG Dice**.
13. Set **Notification duration** to 0.
14. Close Settings.
15. Tap `1d4`, `1d6` and `1d8` quickly.
16. Tap the notice that is in front.
17. Tap `1d4`, `1d6` and `1d8` quickly again.
18. Swipe the notice that is in front.
19. Tap each notice until none shows.
20. Open **Settings → TTRPG Dice**.
21. Set **Notification duration** to 5.
22. Set **Mobile notification behaviour** to **Show the newest notice in front**.
23. Close Settings.

**Expected**

- Step 8: no notice is on the screen.
- Step 10: the numbers of steps 6 and 7 equal the `result:` values of the `1d4`, `1d6` and `1d8` lines, in that order. The pile of Obsidian shows the oldest notice first (expected from the requirements, UNVERIFIED).
- Step 16: the tap shows the next notice (duration 0, option a). This is expected (UNVERIFIED).
- Step 18: the swipe dismisses the notice.
- Step 19: no notice is on the screen.
- Step 21: the setting shows 5.
- Step 22: the setting shows **Show the newest notice in front**.

**Notes**: the notice shows only the total, not the formula. The test therefore matches the numbers that you write down to the `result:` values in the diagnostics. After the test, compare your results with the test of **Show the newest notice in front**. Then name the behaviour that you want as the default.

**If it fails**: run **Show spike diagnostics**. Select **Copy diagnostics**. Paste the text. Set **Notification duration** to 5 again.

Result: pass 2026-12-17 (tablet, your report). Step 10: the oldest notice is in front, and about 10 percent of the newer notices is visible at the bottom. The other steps match.

#### T59: Taps and caret in Live Preview

**Device**: tablet. **Mode**: LP. **Requirement or decision**: Q39, click and caret in Live Preview (run order, tablet row 2). **Folded in**: none.

**Before you start**:

- Open `spike-test-note.md` in LP.
- Scroll until the Section 13 body line is in view.
- Make sure **Mobile notification behaviour** is **Show the newest notice in front**.

**Steps**

1. Tap `+7`.
2. Drag one finger sideways across `2d6 + 3`, from its start to its end.
3. Long-press `DC 15`.
4. Long-press `Hit`.
5. Drag the selection handle into `2d6 + 3`.
6. Tap `+7` twice quickly.
7. Run **Show spike diagnostics**.
8. Read the lines at the end of the list under `Last N events`.
9. Close the modal.

**Expected**

- Step 1: a notice with a total in 8 to 27 shows. Write down where the caret is, and whether selection handles show.
- Step 2: no notice shows.
- Step 3: the system text selection shows. Write down whether a notice also showed.
- Step 5: no notice shows.
- Step 8: the last two lines are `roll [live-preview]` with `formula: 1d20+7`. The line before them is a `roll` line with `formula: 1d20+7`, or with `formula: 1d20>=15` if step 3 rolled. The lines hold no roll for `2d6 + 3` or `Hit`.

**If it fails**: run **Show spike diagnostics**. Select **Copy diagnostics**. Paste the text.

Result: pass 2026-12-17 (tablet, your report). Step 1: the caret lands between `+` and `7`. Steps 2 to 5: no notice. Step 3 shows the system selection. Step 8 is as expected.

#### T60: Reading touch pass

**Device**: tablet. **Mode**: Reading. **Requirement or decision**: Q37, the touch target (run order, tablet row 3: tap, double tap, swipe, long press, tap near a link, tables, heading, the tap hit rate). **Folded in**: T61, T62, T63, T64 and T75.

**Before you start**:

- Open `spike-test-note.md` in Reading.
- Scroll until Section 18 is in view.
- Make sure **Mobile notification behaviour** is **Show the newest notice in front**.
- Make sure **Notification duration** is 5.

**Steps**

1. Tap `1d4`.
2. Tap `1d4` again.
3. Swipe from `1d6` to scroll the page.
4. Double-tap `1d8`.
5. Run **Show spike diagnostics**.
6. Read the lines at the end of the list under `Last N events`.
7. Close the modal.
8. Scroll to Section 2.
9. Tap `Wisdom` in the first quote, `Dexterity +5, Wisdom +6`.
10. If a note opens, select the back arrow at the top left.
11. If the tap created a new note, delete that note.
12. Scroll to the first quote of Section 2.
13. Tap `+6`.
14. Tap the comma between `+5` and `Wisdom`.
15. Scroll to Section 1.
16. Long-press `+4`.
17. Release your finger.
18. Scroll to Section 15.
19. Tap `1d6 × 10` in the row `01–50`.
20. Tap `d100` in the header `Wyrmling d100`.
21. Scroll to Section 13.
22. Tap `1d20` in the heading.
23. Scroll to Section 2.
24. Tap `+5` in the first quote fifteen times.
25. Run **Show spike diagnostics**.
26. Count the lines that hold `formula: 1d20+5`.
27. Close the modal.
28. Scroll to Section 16.
29. Tap `+4` under `STR` in the `Mod` row fifteen times.
30. Run **Show spike diagnostics**.
31. Count the lines that hold `formula: 1d20+4`.
32. Close the modal.

**Expected**

- Step 1: a notice shows. No caret, no selection and no page jump show.
- Step 2: a notice shows. No caret, no selection and no page jump show.
- Step 3: the page scrolls. No notice shows.
- Step 4: the page does not zoom.
- Step 6: the last four lines show two `roll` lines for `1d4`, none for `1d6`, and two for `1d8`.
- Step 9: the link opens, or Obsidian offers to create the note.
- Step 13: a notice shows.
- Step 14: no notice shows (INFERRED: the comma is outside the span). A notice here is a wrong hit. Write down its number.
- Step 16: the system text selection and menu show.
- Step 17: no notice shows.
- Step 19: a notice shows. The page does not zoom. The cell does not open for editing.
- Step 20: a notice shows. The page does not zoom. The cell does not open for editing.
- Step 22: a notice shows. The heading does not fold.
- Step 26: the count is 15. A lower count means that taps did not roll. Write down the count.
- Step 31: the count is 15. A lower count means that taps did not roll. Write down the count.

**Notes**: the log keeps only the last 20 events, and 15 new lines fit.

**If it fails**: run **Show spike diagnostics**. Select **Copy diagnostics**. Paste the text.

Result: pass 2026-12-17 (tablet, your report). All results match. You remark that the test is convoluted and poorly structured. The test is not restructured, because it will not be rerun.

#### T73: Tray fills with the drawer closed

**Device**: tablet with a hardware keyboard. **Mode**: Reading. **Requirement or decision**: TRY-04, the tray receives a clicked formula, with RES-01 and Q23 (run order, tablet row 4). **Folded in**: none.

**Before you start**:

- Open `spike-test-note.md` in Reading.
- Scroll until Section 6 is in view.
- Find the paragraph "The target must succeed on a Dexterity saving throw". Its `DC 8` fills the tray.

**Steps**

1. Run **Open dice tray**.
2. Tap the tray input.
3. Press Ctrl+A.
4. Press Delete.
5. Tap the sidebar toggle button at the top right.
6. If the drawer stays open, tap the note outside the drawer.
7. Tap `DC 8` in the note.
8. Tap the sidebar toggle button.
9. Look at the tab and the tray input.
10. Tap the tray input.
11. Press Ctrl+A.
12. Press Delete.

**Expected**

- Step 1: the right sidebar shows the tab "Dice tray".
- Step 4: the tray input is empty.
- Step 6: the drawer is closed.
- Step 7: the notice `Formula waiting in the tray` shows. The right sidebar stays closed.
- Step 9: the tab "Dice tray" shows. The tray input holds `1d20>=8+`.
- Step 12: the tray input is empty.

**Notes**: the drawer is defined in the [Glossary](glossary.md).

**If it fails**: run **Show spike diagnostics**. Select **Copy diagnostics**. Paste the text.

Result: pass 2026-12-17 (tablet, your report). The results match.

#### T66: Hardware keyboard

**Device**: tablet. **Mode**: Reading. **Requirement or decision**: Q38, the keyboard path (run order, tablet row 6). **Folded in**: none.

**Before you start**:

- Attach a hardware keyboard.
- Open `spike-test-note.md` in Reading.
- Run **Open dice tray**.
- Tap the note outside the drawer. The drawer closes and the tray stays open in the sidebar.

**Steps**

1. Scroll to Section 18.
2. Tap the text of the Section 18 heading.
3. Press Tab.
4. If the focus ring does not move, write down the tablet model and stop the test.
5. When a formula has the focus ring, press Enter.
6. Press Tab.
7. Press Space.
8. Press Tab until the focus ring reaches the end of the list.
9. Scroll to Section 6.
10. Tap the text of the Section 6 heading.
11. Press Tab until `+4` has the focus ring.
12. Press Space.
13. Open the right sidebar.

**Expected**

- Step 3: the focus ring moves to a formula, in text order.
- Step 5: one notice shows.
- Step 6: no notice shows.
- Step 7: one notice shows.
- Step 8: the focus ring reaches all twenty formulas, in order.
- Step 12: one notice shows. The page does not scroll. The focus ring stays on `+4`.
- Step 13: the tray input has no text cursor.

**Notes**: the test checks that a tablet with a hardware keyboard reaches and rolls each formula by key. The tray input check replaces the desktop check that the tray does not take the focus.

**If it fails**: run **Show spike diagnostics**. Select **Copy diagnostics**. Paste the text.

Result: pass 2026-12-17 (tablet, your report). The results match.

#### T67: Largest note, tablet

**Device**: tablet. **Mode**: Reading. **Requirement or decision**: S8 performance (section 10 of `docs/dice-roller-requirements.md`). The requirements set no time limit, so the test checks for stutter only. **Folded in**: none.

**Before you start**:

- Put a copy of the largest note of your vault on the tablet. Write down its name and its size.

**Steps**

1. Open the note in Reading.
2. Scroll to the end of the note fast.
3. Tap a formula near the end of the note.
4. Delete the copy of the largest note.

**Expected**

- Step 2: the page scrolls with no stutter. Write down any stutter.
- Step 3: exactly one notice shows.

**If it fails**: paste what you saw.

Result: pass 2026-12-17 (tablet, your report). The results match.

#### T01 on the tablet: Diagnostics and the build

**Device**: tablet with a hardware keyboard. **Mode**: LP. **Requirement or decision**: run order, tablet row 8, diagnostics and the build on the tablet. **Folded in**: none.

**Before you start**:

- Open `spike-test-note.md` in LP.
- Make sure the plugin is enabled.

**Steps**

1. Press Ctrl+P.
2. Run **Show spike diagnostics**.
3. Read the text.
4. Select **Copy diagnostics**.
5. Close the modal.

**Expected**

- Step 2: the modal title is "TTRPG Dice diagnostics".
- Step 3: the text starts `TTRPG Dice spike diagnostics`. Then come `Plugin version: 0.0.1`, an `Obsidian API version:` line, and a `Platform:` line. The `Platform:` line reads `mobile, tablet` (INFERRED from the report code). Write down the line if it reads otherwise. The lists "Recognised spans in the active note", "Last N events" and "Syntax-tree node names seen" are present.
- Step 4: the text `Copied` shows beside the button. A notice `Diagnostics copied` shows.

**Notes**: the mode checks in Reading, LP and Source are not repeated on the tablet. Mode detection does not depend on the device, and the desktop run of T01 showed all three modes.

**If it fails**: paste the whole text.

Result so far (desktop, from the T01 row): done 2026-12-14 (D). Tablet not run.

Result (tablet): pass 2026-12-17 (tablet, your report). The result matches the expected results.

## 6. Crosswalks

### 6.1 Old to new note sections

The fixtures are unchanged (the 18 thin spaces of Section 9 are kept). The order, the section numbers and the headings of Sections 13 and 18 changed. Your vault copy needs this re-sync. Copy the new note over it. Never edit your real vault.

| Old section | New section |
|---|---|
| 1 | 1 |
| 2 | 2 |
| 3 | 3 |
| 4 | 4 |
| 5 | 5 |
| 6 | 6 |
| 7 | 7 |
| 8 | 8 |
| 9 | 9 |
| 10 | 10 |
| 11 | 11 |
| 12 (tables) | 15 |
| 13 (callout stat block) | 17 |
| 14 (pipe-table stat block) | 16 |
| 15 (no-roll cases) | 12 |
| 16 (code, links) | 14 |
| 17 (heading, callout title, body line) | 13 |
| 18 (twenty spans) | 18 |

### 6.2 Old test ID to new ID

| Old ID | New ID | Note |
|---|---|---|
| S1-A1 | T06 | |
| S1-A2 | T11 | |
| S1-A3 | T36 | |
| S1-A4 | T03 | |
| S1-A5 | T04 | |
| S1-A6 | T28 | optional |
| S1-A7 | T27 | |
| S1-A8 | T12 | |
| S1-B1 | T02, T05, T09, T10, T13, T14, T15, T16, T17, T18, T19, T20, T21, T26, T30, T33, T35, T39 | split into one walk per note section |
| S1-B2 | T55 | now a copy-and-paste comparison with the plugin on and off, no console |
| S1-B3 | T49 | merged with S2-T7 and S1-C9 |
| S1-B4 | T50 | |
| S1-B5 | T05, T07 | split: the formula clicks (T05) and the link clicks (T07) |
| S1-B6 | T08 | merged with S47-7 |
| S1-B7 | T45 | merged with S47-9 |
| S1-B8 | T31 | the Eladrin row only. The other table formulas are in T30 |
| S1-B9 | T21, T22 | the clicks (T21) and the no-fold check (T22) |
| S1-B10 | T52 | |
| S1-B11 | T56 | |
| S1-B12 | T54 | |
| S1-B13 | T53 | |
| S1-C1 | T60 | merged with S1-C2 and S47-16 |
| S1-C2 | T60 | |
| S1-C3 | T61 | |
| S1-C4 | T62 | |
| S1-C5 | T63 | |
| S1-C6 | T64 | |
| S1-C7 | T65 | merged with the screen reader part of S47-19 |
| S1-C8 | T67 | merged with S2-T12 |
| S1-C9 | T49 | |
| S2-T1 | T37 | |
| S2-T2 | T23 | |
| S2-T3 | T32 | |
| S2-T4 | T24, T25 | split: the click and caret (T24), then selection and typing (T25) |
| S2-T5 | T59 | |
| S2-T6 | T38 | |
| S2-T7 | T49 | |
| S2-T8 | T29 | |
| S2-T9 | T34 | |
| S2-T10 | T57, T58 | split: the shared note, then the edit copy |
| S2-T11 | T51 | |
| S2-T12 | T67 | |
| S47-1 | T43 | |
| S47-2 | T44 | |
| S47-3 | not scheduled | cannot be tested. The prototype has no command that calls `hide()` by itself; the mobile newest-in-front setting exercises `hide()` in T68 and T69 |
| S47-4 | T40 | |
| S47-5 | T41 | |
| S47-6 | T42 | |
| S47-7 | T08 | |
| S47-8 | T24 | |
| S47-9 | T45 | |
| S47-10 | T46 | |
| S47-11 | T47 | |
| S47-12 | T68 (option c), T70 (option a) | |
| S47-13 | T69 (option c), T71 (option a) | |
| S47-14 | T72 | |
| S47-15 | T73 | |
| S47-16 | T60 | |
| S47-17 | T74 | |
| S47-18 | T75 | |
| S47-19 | T65 (screen reader), T66 (hardware keyboard) | |
| (new) | T01 | diagnostics sanity, from old install step 5 |
| (new) | T48 | the **Enable formula recognition** setting, never tested in revision 1 |
| (new) | T76, T77, T78, T79 | the console inventory (Part 4.6): span counts per section and path, mode detection (T76 and T79 retired, T77 is the short Live Preview check since revision 6) |

## 7. How to report

For each test, send these items:

1. The test ID.
2. The device.
3. The Obsidian version.
4. The result: `pass`, `fail`, `could not confirm` or `contradicted`.
5. What you saw.
6. The paste that the last column names.

"Could not confirm" and "contradicted" are findings. They are not failures of the testing.

Close with the three decisions that the tests feed:

1. Q36: option (c) or option (a) as the default (T68 to T71).
2. Q39: whether option (a) holds in Live Preview (T24, T25, T32, T59, T74).
3. Q38: whether the command is enough as the keyboard path in editable lines (T45, T46, T66).

## 8. Known limitations of the prototype

These limitations are stated here, so that you do not report them as new findings.

- Live Preview editable lines cannot take Enter or Space. The command **Roll formula at cursor** replaces them (Q38 option a). The command works in Live Preview only. The command is not offered when the caret is not inside a formula.
- Source mode has no recognition.
- Turning **Enable formula recognition** off removes spans from open Reading views. Turning it on again needs the note to be reopened.
- A partial fill overwrites any text typed in the tray input.
- A click on a formula that cannot be rolled shows no notice. It is an `error` event in the diagnostics.
- The tray keeps typed text after a roll (Enter re-rolls). It keeps up to 50 history entries in memory. The history is not saved.
- Reading mode has one tab stop per formula. A long stat block has many.
- On a tablet, Obsidian reports `isMobile` as true, so the newest-in-front option applies there too.
- Click variants B, C and D of the old S2-T3 are not built. The widget variants of the old S47-8 and S47-17 are not built. There is no `hide()` test command and no timing instrumentation.
- The command **Show spike diagnostics** is for this prototype only. It is not a requirement.
- `10 000 + 1d6` with a plain space at the start is not read as ten thousand. The letter `x` is not a multiplication sign. Use `×`.
- The corpus lists 118 cases. 95 pass exactly. 23 differ, because the corpus lists only the span under test (full list in `.agents/tasks/prototype/core-results.md`). The three earlier contradictions (c029, c085, c093) were resolved in revision 14.
- The Phase B tests were written after the code, not before it.
- The tests leave extra files in the scratch vault: notes created by clicking links (T07 and T26), `spike-embed` (T52), `spike-embed-large` (T56), a canvas (T53), a PDF (T54) and `spike-paste` (T08, because T55 is retired). These files are harmless in a scratch vault. Delete the vault when you finish.
