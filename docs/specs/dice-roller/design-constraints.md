# Dice roller requirements: design constraints

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This part holds the technical constraints that bind the design, the results of the spikes, and the build and release decisions. It is not a set of user stories and it proposes no architecture. Section 10 of the old file held this material.

The spike reports were agent reports in an ignored folder. They are not in git. This file keeps their findings. The old requirements file at commit `eaabf15` holds the full text, with the list of manual tests of section 10.3. The [manual tests](../../how-to/run-manual-tests.md) guide holds the current manual tests.

## Constraints from the stories

- Progressive enhancement (PE-01 to PE-05): notes are plain text that reads like the book without the plugin. The plugin only adds convenience. Unrecognised or unparseable text stays plain.
- Formatting independence (PE-07): recognition keys on words and number shapes. It does not key on blockquote prefixes, line positions, or bold, italic, heading or list formatting. The one decided exception is the `Save` and `Mod` table row label (Q21).
- Mobile and tablet first (PE-06, ENV-02): everything works by touch. Nothing is hover-only. No API is desktop-only. `isDesktopOnly` stays `false`. Every touch target is inline text of at least one line height, with no overlay and no padding (Q37). On a tablet and a phone the plugin keeps Obsidian's own notices, and the user accepts the pile (Q36 revised, B12 withdrawn).
- Accessibility (INT-03): use the keyboard and accessibility features that Obsidian offers. Put no labels in the note text. Activating a rollable text does not open the tray by default and does not focus its input (RES-01). Reading mode and table widgets use Tab and Enter or Space. Live Preview editable lines use the command **Roll formula at cursor**. The plugin's own live region announces the result (unverified, S47-11).
- Thousands separators (REC-08): the plugin reads numbers in a formula correctly with any common separator. No setting names the separator of the vault.
- Notes never change (RES-02): results go to the tray and the notices only.

Facts from the scan that bear on progressive enhancement:

- The generator can write plain book text for the tag handlers that the author checked (code read). The analysis does not cover its switch setting or the current output mode of the vault.
- The old plugin could not see plain text. It processed only inline code spans that start with `dice` and a table header cell that starts with `dice:`.
- A recogniser that works on plain text needs cue words ([cue list](requirements-cues.md#cue-list)). Bare signed numbers are ambiguous. Frontmatter, block IDs and `^` shapes are excluded by decision.
- Plain text has no flags, so the `\|` escaping inside tables (16,249 escaped `|mod` markers in the old baseline) disappears.
- The generator can write a configurable thousands separator inside formulas. The default is the thin space U+2009. The plugin reads any common separator without being told (REC-08). The period is a decimal point only (revision 12).
- Hand-authored text, `Test.md` and `_templates` are not generated (inference). The user fixes the hand-authored markers by hand. The user rewrites the hand-authored character sheet tables to the expected format (Q24).
- Atlas VTT is an external reference only. The spec makes no statement about whether it is installed or enabled, because the user enables and disables it during testing.

Constraints found by the spikes (revision 12). They are facts that bound the design and not an architecture.

1. Reading mode: the cue and the number sit in different text nodes in common shapes. The plugin must flatten a text block to one string with a map back to the text nodes. Link text is readable as a cue and never clickable (S1).
2. Live Preview: body text and callout text are editor lines (mark decorations, no text change). Plain table cells are widgets that editor decorations do not reach. They go through the post-processor (S2).
3. Both paths share one recogniser. It works on plain text with offsets. It knows nothing about the DOM or the editor (S2).
4. The plugin uses only the typed Obsidian API. Every internal name found in the bundle is evidence and not an API (S1, S4).
5. A click must not create, reveal or focus the tray leaf (S5).
6. Obsidian's notice behaviour was read in 1.16.1. It is not a documented contract. Check it again after updates (S4).

## Spikes

The spikes are technical questions with a success test. The second audit proposed the list S1 to S9. SPIKE-EVAL is S3. The old file recorded the list in revision 11.

| Spike | Question | Status and verdict |
|---|---|---|
| SPIKE-EVAL and S3 evaluator and trace | Does the evaluator read a comparison against the whole arithmetic expression on its right? Does it accept an unfinished expression that ends with an operator? Can it produce the tray lines? | Done. Met with limits. SPIKE-EVAL is closed: met. |
| S8 corpus and pre-filter | How large is the corpus? Does a file-level gate pay off? | Done. 118 cases at revision 14. 133 cases after 2026-12-18. No file-level pre-filter in version 1. |
| S1 recognition in Reading mode | Can plain text be recognised across inline elements without changing the text? | Done. Feasible with limits. |
| S2 recognition in Live Preview | Can the plugin mark a recognised range in the editor without changing the document? | Done. Feasible for body and callout text. Plain table cells need the post-processor path. Q39 decided the click. |
| S4 notice behaviour | Do notices stack, dismiss on click, and stay until clicked for a duration of `0`? | Done. Feasible with limits. The mobile pile conflicted with RES-01 and RES-07. Q36 decided it. |
| S5 tray populate without focus | Can the plugin fill the tray input while the tray is closed, without revealing it or taking focus? | Done. Feasible (pull model). |
| S6 touch and caret | What does a tap on a formula do in Live Preview and in Reading mode? | Done. Feasible with limits. Two requirements were at risk (Q37, Q39). Both are decided. |
| S7 accessibility surface | Which keyboard and screen-reader features does Obsidian offer for non-link elements? | Done. Feasible with limits. INT-03 was not achievable as written in editable lines. Q38 decided it. |
| S9 reference plugin review | How does another plugin (Atlas VTT, an external reference only) detect and wrap plain die text? | Not run as a spike. The S1 report read it as a reference. It runs one post-processor per section. It walks text nodes and matches within one node only. So it misses `*Melee Weapon Attack*: +2` and `[[Dexterity]] +5`. Its spans have `role`, `tabindex` and an `aria-label` that differs from the visible text. Its licence is AGPL-3.0. This repository is AGPL-3.0-only by the user's choice, so the licence concern is smaller (inference, not re-checked). |

None of the spikes ran in Obsidian. They read the typings, the installed Obsidian 1.16.1 app bundle, plugin sources and the vault output, read-only. Every runtime claim is inferred or unverified.

### Evaluator results (S3)

Verified by the spike tests:

- Dice `NdN`, `dN`, and `kh kl dh dl` with an optional count.
- Operators `+ - * /`, unary signs and parentheses.
- Comparisons `>=` and `<=` only.
- Normalisation of `×`, `÷` and the sign look-alikes. The em dash and the horizontal bar are left out.
- Thousands separators by the exact rule "1 to 3 digits, then groups of exactly 3 digits", with the plain-space rule (decision 3).
- Results checked by hand calculation:
  - `1d20+5`, `4d6dl`, `(1d6 + 1) × 10` and `(8d8 + 16) ÷ 2`
  - `15d12 + 75` (dice summing to 98 give 173)
  - `2d20kh+5` (7 and 14 give 19)
  - `8d8 * 1,000` and eight separator variants of it (all 32,000)
  - `1d6>=5` rolled 4 (failed) and 5 (succeeded)
  - `1d100<=10` rolled 4 (succeeded) and 14 (failed)
  - `1d20>=15` rolled 12 (failed) and 15 and 17 (succeeded)
- Precedence: `1d20>=8+5` rolled 12 gives `12>=13`, failed, and exactly 8 of 20 faces succeed. `1d100<=10*2` has exactly 20 of 100 faces. `1d20>=8+`, `1d100<=10*` and `1d20+8+` return the status `incomplete` and not an error.
- The result type is a union (`ok`, `incomplete`, `error`). Invalid input never throws. The error codes are `empty`, `incomplete`, `unexpected-character`, `unexpected-token`, `unsupported-operator`, `invalid-dice`, `too-many-dice` and `division-by-zero`.

Unverified: the precedence of the old `dice-roller-lite` lexer. Nobody ran it, because the old repository is frozen and its licence was not assessed. Unverified: a recogniser check against the corpus spans. No such test existed at spike time.

Evaluator behaviours that did not match the revision 12 decisions at spike time (the code changed afterwards):

- It read a period as a thousands separator and rejected decimals. Decision 2 makes the period a decimal point only.
- It did not round. Decision 1 rounds half up.
- The corpus case for `Monster Manual - 2025/Introduction.md:354` carried a `conflict` flag. Decision 6 resolved it.
- The corpus held no case for decimals, rounding, `10 000 + 1d6` at the start of a formula or `(10 000 + 1d6)`.

Implementation defaults that the user has not decided (inference). Confirm only if you disagree. None blocks review.

- Zero dice: `0d6` evaluates to 0 with an empty dice list. `1d0` and `0d0` are `invalid-dice`.
- A guard of 10,000 dice (`too-many-dice`) is the spike's own limit and not a requirement. `1000d1000` rolls and traces.
- Dice-less formulas evaluate: `5+3` is 8. Recognition still needs a dice term (REC-10). `5–6` also evaluates to -1 after look-alike normalisation. The recogniser must keep a range out. The evaluator must not.
- `kh`, `kl`, `dh` and `dl` with no count default to 1. With a count (`kh2`) they keep or drop that many. Ties keep the earlier die.
- A lone die that is dropped (`1d6dl`) shows `~~4~~` and sums to 0. Zero dice show `[]`. A lone die shows bare. Several dice show in brackets.
- The first tray line keeps `×` as typed. The corpus tray strings keep the printed `×` and the look-alike signs (inferred).
- A comparison with a modifier (`1d20+5>=15`) shows `1d20+5>=15`, `9+5>=15`, `14>=15`.
- A soft line break inside a paragraph is a hard boundary for a formula (S1 F6). Math, `%%` comments, raw HTML and bare URLs are excluded like code (S2). The Reading-mode post-processor runs late (a high sort order) and returns no promise (S1). The plugin uses a delegated click handler per document and no `aria-label` (S1, S7).
- Division by zero is an error object and not an exception. `1,00` and `1,0000` are errors. A separator inside a face count (`1,000d6`) is an error. Space-like characters other than U+0020, U+2009, U+202F and U+00A0 are not separators.

### Corpus (S8)

- The corpus is `test/fixtures/corpus.json`. It holds excerpts only (78 KB at spike time). The spike built it with a script from a spec file. The script and the spec are removed. They stay in git history. A byte check found 0 mojibake sequences.
- At revision 14 it held 118 cases: roll 72, partial-fill 22, no-roll 24. By primary requirement: REC-02 23, REC-10 19, REC-05 14, REC-08 13, REC-12 12, REC-09 11, TBL-01 10, REC-04 8, PE-05 3, PE-07 2, REC-11 2, REC-03 1.
- 40 cases are marked inferred. 2 are constructed from the requirement text. 1 carried a `conflict`, which decision 6 resolved.
- Each case has an ID, a source (`file:line` or constructed), the text, the expected spans, the kind, the requirement and the expected tray text.
- Addendum of 2026-12-18 (B21, B23, B25): the corpus holds 133 cases: roll 78, partial-fill 26, no-roll 29. By primary requirement: REC-02 22, REC-10 19, REC-05 14, REC-08 13, REC-12 12, REC-09 11, TBL-01 9, REC-04 8, REC-13 7, REC-01 5, REC-14 5, PE-05 3, PE-07 2, REC-11 2, REC-03 1.
  - Two cases changed. `c006` (`creature/Aberrant Spirit.md:59`, REC-10 case l) expects the clickable text `1d10 + 3` as a partial fill with the tray `1d10+3+`. `c105` (`| d100 + Days | Result |`) expects a partial fill with the tray `d100+`. Both follow REC-14.
  - Fifteen cases are new (`c119` to `c133`). `c119` to `c125` test REC-13. `c126` to `c128` test REC-14. `c129` to `c133` test REC-01.
  - The user fixed the line of the case `leftover-marker-code-span` in the vault (B24). A full rebuild with the spike builder would give 132 cases and renumber them. The 15 new cases and the two changed cases were merged into `corpus.json` by ID. `test/fixtures/corpus.json` is the only copy.
  - The suite passes 110 cases exactly and pins the same 23 deviations.
- The vault holds the thousands separators as follows: U+2009 between digits 1,452 matches. U+202F, U+00A0 between digits and the apostrophe: 0. No comma occurs inside a dice formula. So the corpus holds thin-space formulas and a comma no-roll case (`(10,000 XP)`). Evaluator unit tests alone cover the other separators.
- Other findings: the apostrophe hazard `4'6"` (REC-08, corpus case `mustNotClick`). Two PE-05 hazards (a frontmatter `id: "NdN"` and `charges: "1d3"`) were not found in the folders searched (`item`, `creature`, `spell`, `table`). That search was partial and is no proof that they are gone.

### Pre-filter (S8)

No file-level gate in version 1. Measured over 13,350 notes (49 MB, median 1 KB, one machine, warm cache, Node v24):

- Gate G1 (a dice term) passes 7,232 notes (54.2 percent) in 23 ms and misses 468 notes that have a core cue.
- Gate G2 (dice term, `DC N`, `Recharge N`, percent chance or likely, `cumulative N`) passes 7,528 notes (56.4 percent) in 39 ms and misses 172.
- Gate G3 (G2 or any signed number) passes 7,889 notes (59.1 percent) in 53 to 73 ms and misses 0.
- Reading all notes from disk takes about 2.0 to 2.1 s. A stand-in scan with 12 cue regexes over all notes takes about 0.46 s. The slowest note takes 2.9 ms. With the G3 gate the scan takes about 0.36 s. The gate saves about 0.1 s.
- The largest note is `book/Ravenloft the Horrors Within/Chapter 2 - Domains of Ravenloft.md` (about 356 KB).
- Recommendation: no file-level gate in version 1. A narrower gate loses real cues, and PE-08 says a false negative costs more than extra work. Obsidian processes per section (Reading) and per viewport (Live Preview), so a per-file gate is the wrong unit. A digit check per text block is the cheap gate (S1, S2).
- Not measured: a tablet-class CPU (assumed 5 to 10 times slower, an assumption), the real recogniser, and the DOM walk cost.

### Reading mode (S1)

Feasible with limits.

1. Flatten each text block (`p`, `li` own text, `td`, `th`, headings, `dt`, `dd`, callout titles, loose text in a block quote) to one string with a node map. Wrap each match by splitting text nodes into inert spans. Never move nodes across element boundaries. Scanning each text node alone (the Atlas VTT approach) is not enough for this vault.
2. Enabling or disabling the plugin re-renders every open Reading view from cached HTML (verified in the bundle). Disabling gives a plain DOM with no leftover spans (PE-01).
3. A table is one section. Each cell is its own block. "A formula never spans cells" needs no code. The `Save` and `Mod` label is the first cell of `closest("tr")`. Unverified: that it is `td` and not `th`.
4. Embeds are post-processed in one call over the whole fragment. This has a cost per embed.
5. Text that other plugins inject after the pass is not seen.
6. `obsidian-definitionlist` rewrites paragraphs with line breaks into `dl`. Register late (a high sort order).
7. Gaps and infeasibilities: REC-11 needs the link-text clarification (done). The 44 by 44 target was infeasible for inline text (Q37 withdrew it). The 10 px scroll figure in INT-01 is unnecessary. REC-10 did not say whether a formula continues across a soft line break (default above).

### Live Preview (S2)

1. Body text, lists, headings and callout text: feasible with `Decoration.mark`. The text does not change. Source mode returns no decorations. Never use `Decoration.replace` for formulas. It hides the source and breaks editing (PE-01, INT-02).
2. Plain tables: a table is a widget and editor decorations do not reach inside it (verified, a forum bug report). Each cell goes through the post-processor. Tables use the Reading-mode path run per cell, without source offsets.
3. Unverified, and three forum sources conflict. The open point is whether the callout stat tables of the vault are pipe text lines (editor path) or a widget (post-processor path). The vault has 2,704 notes with a `> | Save |` or `> | Mod |` row, and 0 notes with an unquoted such row. Manual test S2-T1 decides it. The plugin needs both paths either way.
4. The syntax-tree token names (`inline-code`, `hmd-codeblock`, `hmd-frontmatter`, link tokens) come from other plugins' sources and not from Obsidian documentation. A debug dump is part of the prototype.
5. Click options in an editable line were Q39 (decided: roll on `click`, the editor places the caret).
6. Keyboard activation conflicts with editing (Q38: an editor command in editable lines).
7. Setup: add `@codemirror/language` and `@lezer/common` as type-only development dependencies at exact versions that match `@codemirror/view` 6.43.13 and `@codemirror/state` 6.7.6. `esbuild.config.mjs` already marks them external.

### UI surface (S4 to S7)

- Notice: duration `0` persists and a click dismisses it (verified, 1.16.1). The typings do not state the default. The bundle uses 4 seconds. A `DocumentFragment` message is accepted. `hide()` exists. The duration cannot change after construction, so read the setting at roll time. Desktop stacks notices as a column. Mobile stacks them as a pile (Q36). A notice has no `role` or `aria-live`.
- Tray: a dockable `ItemView`, opened from a command or a ribbon icon, which fits Q23. A deferred leaf has no live view object. The click path stores the pending formula in memory and the view reads it on open (pull). A click never calls `revealLeaf`, `focus()`, `setViewState` with active, `ensureSideLeaf` or `getRightLeaf`.
- Persistence of the history uses `saveData`, which is a whole-object write. So the settings and the history must be merged. Obsidian Sync collisions of `data.json` are unverified.
- The input has an Enter handler and an IME guard (`isComposing`).
- Touch: use `click`. Check that the selection is collapsed. Do not call `preventDefault` on `touchstart` or `pointerdown`.
- Keyboard: Obsidian's own pattern for non-link controls is `tabindex` 0, `role="button"`, Enter and Space. The focus ring uses the CSS variable `--background-modifier-border-focus`. A plugin command may open the tray and focus its input. Only a formula click may not focus it.

## Build and release constraints

These are the user's decisions on the product build plan (revision 15). The retired file `docs/product-build-plan.md` held the plan. The [plan](plan.md) holds the decisions. They bind the build and the release. No requirement ID covers them.

- Branch (D1): tag the last spike commit `spike-final`, then fast-forward `main` to `spike/prototype`. Remove the spike-only code in a separate commit. An agent does not merge or tag unless the user asks.
- Spike-only code (D2): remove the diagnostics modal, the console accessor `ttrpgDiagnostics()`, the cumulative tally and the setting **Enable formula recognition**. Done. The span-count test is now in `test/recognise/test-note-counts.test.ts`. It is the automated twin of the Reading click walks.
- Test method (D3): no automated Obsidian test harness now. Use the unit tests and a short manual regression pass. Check the plugin once by hand on a public Obsidian build. Revisit a harness if an Obsidian update breaks the plugin.
- Error record (O5): no error record, no event log and no console logging. The plugin isolates errors in silence (REC-07).
- Screen size (O4): the user has a phone but rarely uses it for this plugin, because the screen is small. The plugin has no screen-size limit. Phone testing stays small. If no phone test runs, the README says "tablet tested" (ENV-02).
- Version (O6, changed 2026-12-17): the first version is `0.1.0`. `minAppVersion` is `1.16.0`. The earlier decision was `1.13.0`, the first version with the declarative settings API that the settings tab uses, with a load test (HT-33). The user chose not to run HT-33 and accepted `1.16.0`, the version of the type definitions, as the minimum. HT-33 is retired. `isDesktopOnly` stays `false`.
- Repository (O7): the GitHub account is `arnoesterhuizen`. The repository is `obsidian-ttrpg-dice` and is public. Creating and pushing the repository is a step of the release milestone. Confirm with the user before the first push.
- Table lookup (O8): table lookup is a separate plugin, to be built (Q12, TBL-01). This plugin never had it, so nothing is lost. The README states the scope of this plugin.
- Release method (O10): release by hand first (`gh release create` or the web page). A release workflow can follow later.
- Atlas VTT (O9): the plan resolved it (U-05). The requirements make no claim on whether it is enabled.

## Not verified

- Anything about runtime behaviour that no one ran in Obsidian. This covers every "inferred" and "unverified" item in the requirement files.
- Counts described as "plain-mode equivalent" (revision 4 and earlier) come from marker positions and not from a plain text scan. The counts of revisions 9 to 11 are dated scans with the pattern named.
- Whether the roll log entries of the old plugin were testing or play. The author inferred this from matching `Test.md`.
- How another plugin (Atlas VTT) detects formulas in note text. Spike S9 was not run as a spike.
- Spike results: nothing ran in Obsidian. Not verified at spike time:
  - the runtime behaviour of the Reading-mode DOM shapes
  - Live Preview table and callout rendering (S2-T1)
  - tap and caret behaviour on a tablet
  - the mobile notice pile, and the native notice presenter on iOS or iPadOS
  - tray leaf states at startup
  - `data.json` under Obsidian Sync
  - screen-reader output
  - timing on a tablet-class device
  - the comparison precedence of the old lexer
  - a recogniser (none existed at spike time)
- The Obsidian behaviours that the spikes read from the 1.16.1 bundle are not a documented contract. Check them again after updates.
- The decisions of revision 13 are the user's. Device tests covered some of them: the mobile notice pile ran as T68 and T70 on 2026-12-17, after which Q36 was revised. The soft keyboard on a Live Preview tap (S47-17) is not applicable, because the user uses a hardware keyboard (T74). The live region announcement (S47-11) is optional, because the user does not use a screen reader (T47). Thumb hits on plain inline text (S47-18) are covered by the tablet touch pass T60 (passed on 2026-12-17).
- The REC-11 link-text clarification and the implementation defaults above are inference.
- The bare-signed classification is a heuristic (text before and after the number). The counts per class are exact for the patterns used. The class boundaries are not audited line by line. Years and version numbers were not scanned separately.
- The `.worktrees` checkouts and the second vault `fivetools-out` were not scanned.
- Whether the roll commands, Alt-click and Ctrl-click of the old plugin were used. No trace exists in notes or settings.
- The 5etools tag counts cover all source data and not only the sources in this vault: `{@dc}` 16,218, `{@damage}` 15,213, `{@dice}` 12,293, `{@hit}` 6,522, `{@recharge}` 846, `{@chance}` 418, `{@scaledamage}` 181, `{@scaledice}` 16, `{@d20}` 10, `{@coinflip}` 4 and `{@autodice}` 1.
