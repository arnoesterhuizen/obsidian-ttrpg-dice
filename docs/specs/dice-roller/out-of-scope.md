# Dice roller requirements: out of scope

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This part lists what the plugin does not do, and why. Nothing here binds the plugin as a requirement. The user may promote any item to a requirement. Sections 7, 8 and 12 of the old file held this material.

## Explicit exclusions and decisions with no requirement

| Item | Decision | Source |
|---|---|---|
| Table and list lookups: roll a table from a note, a section or a link (`[[Note#^id]]`), pick the result row, read it from the table, nested replacement in the picked row, a roll log entry for a table result, a source-change warning | Out of scope. They belong to a separate plugin that nobody has designed yet. This plugin only rolls a formula in a table cell, header or body (TBL-01). The reference below is for the author of that plugin. | User decision (Q12) |
| Maximum stack size for notices | None. The user can stack as many as they like. | User decision (Q15a) |
| Custom notice position or behaviour | None. Obsidian's default is preferred. | User decision (Q15b) |
| Handling a notice hard cap | Not needed. Address it only if it ever happens. | User decision (Q15c) |
| Localisation and non-English cue words | Deferred. English only. Add localisation once a practical example exists. | User decision (Q17) |
| Minimum spacing between rolls, and a confirmation step for accidental taps | Not needed. | User decision (Q19) |
| An interface or event that tells another plugin about rolls (a roll event, a replacement of `window.DiceRoller`) | None now. The author of the table plugin adds one when it exists and needs it. | User decision (Q25, option A) |
| Support for hand-authored character sheet table layouts (skill tables, Saving Throws rows with a tick, `Acrobatics \| DEX \| +2`) | None. The user rewrites the sheets to the expected format. | User decision (Q24) |
| Comparison operators other than `>=` and `<=` in the tray (`>`, `<`, `=`, `!=`) | Not supported. This is a documented limitation. No workaround is requested. | User decision (revision 12, decision 5) |
| Opening the tray, or focusing its input, as a side effect of a click | The tray does not open by default and its input is not focused on click, for any click. This includes the partial fills of `DC N plus`, the cumulative percent chance, `+N bonus`, `-N penalty` and the word operand. No setting to change this is required now. The plugin places no caret either. The user selects the input and types (Q32, option A). | User decision (Q11, Q23, Q32) |

## Capabilities of the old plugin with no observed use

These are capabilities of the old plugin or ideas from earlier drafts. They do not bind the replacement. A count of 0 means that the pattern was searched in the whole vault output (markdown, excluding `.obsidian`) and in the generator code, and not found. The first-draft IDs carry the prefix `D1-`. They are retired.

Syntax and notation:

- The prefixes `dice+:` and `dice-:`, fenced `dice` blocks and `dice-mod:` (0 markers).
- The flags `|none`, `|signed`, `|round`, `|noround`, `|ceil`, `|floor`, `|form`, `|noform`, `|paren` and `|lookup=` (0 uses, except `|form` once in `Test.md`).
- The flags `|nodice` (48) and `|noparens` (14). The user removed them.
- `|check=N` and the coin flip (0 vault markers, and 4 `{@coinflip}` in the source data). `|check` as a D&D DC marker (3 markers, all in `Test.md`). Rolling a DC is now a text-recognition requirement (REC-09).
- Exploding dice (`!`, `!!`), rerolls (`r`), sort (`s`), unique (`u`), success-count conditions, percentile `d%` and `XdY%`, Fudge `dF`, stunt `1dS`, custom faces and ranges, and the exponent `^` (0). `1d6>=5` in the user's decisions is a pass or fail check and not a count (RES-03).
- Omitted counts and faces (`2d`, `d`) and the setting "Default face". The user called it over-engineering.
- Max and min markers (`is-max`, `is-min`). No CSS uses them.
- Narrative dice, Dataview fields and tag rollers. The fork removed them.
- Advantage and disadvantage text recognition. The user does not want it. The tray handles it (TRY-01).
- Frontmatter parsing, block-ID parsing and formula shapes that start with `^`. The user does not want them (PE-05).
- Rounding settings and the modifier-calculation exception. The user called them unused and over-engineered. The behaviour is now fixed (REC-08).
- Carry-over of changed settings (`defaultFace`, `round`, `displayFormulaAfter`). The user dropped it.
- Compatibility with the old `dice:` marker syntax. The user does not want it.

Rollers other than dice and tables (all 0 uses):

- The section roller `[[Note]]` and the block-type filters, the line roller `|line`, the column selection `|Header`, the count prefix `3[[..]]`, the bare `^block` roller, and the markdown-link form `[text](Note)`.
- The embedded display and copy-button settings (both at default).
- The 2D table roll `|xy` and the list rollers.
- Nested rollers inside table cells. 2,757 table rows hold a marker in a result row. This is not a table feature any more. A formula in a cell is an ordinary clickable formula (TBL-01, REC-11).

Interaction, commands and API:

- Alt-click to reset and Ctrl-click to show the formula, the command "Apply dice rolls permanently", and the command "Re-roll Dice". No hotkeys exist. Nobody asked for them.
- Click-to-open source note on section and table results. Copy of a dice result. Nobody asked for them.
- `window.DiceRoller`, `getRoller`, `parseDice`, `registerSource`, and the events `new-result`, `loaded` and `unloaded`. No note and no enabled vault plugin references them. Table lookups moved to a separate plugin, so this plugin tells it nothing now (Q25, option A).
- The plugin id `obsidian-dice-roller` compatibility (0 references). Fantasy Statblocks (not in the plugin list of the vault).
- Log grouping by day, collapsible groups and per-entry tooltips. The removed tray buttons (d20 set, advantage buttons, saved formulas). The ribbon icon for the tray (all ribbon items are hidden in the vault).
- The dead settings "Show lookup table roll", `position` and `defaultRoll`.
- The second generator `ttrpg-convert-cli` (`useDiceRoller`). The user put it out of scope.

## First-draft IDs

The first draft numbered the capabilities above with IDs that carry the prefix `D1-`. The IDs are retired. The prefix keeps them apart from live IDs with the same number. For example, live TRY-03 is not `D1-TRY-03`, and live INT-02 is not `D1-INT-02`.

| Group | First-draft IDs |
|---|---|
| Prefixes, fenced blocks, Fantasy Statblocks | D1-FRM-02, D1-FRM-03, D1-FRM-06 |
| Flags and generator notes | D1-PAR-02, D1-PAR-04, D1-PAR-06, D1-PAR-07, D1-PAR-08, D1-PAR-09, D1-PAR-10, D1-PAR-11, D1-GEN-01 |
| Dice notation | D1-DIC-01, D1-DIC-02, D1-DIC-03, D1-DIC-04, D1-DIC-06, D1-DIC-07, D1-DIC-08, D1-DIC-09, D1-DIC-10, D1-DIC-11, D1-DIC-12, D1-DIC-13, D1-DIC-14 |
| Settings | D1-SET-01, D1-SET-07, D1-SET-08, D1-SET-09 |
| Section and line rollers | D1-SEC-01, D1-SEC-02, D1-SEC-03, D1-SEC-04, D1-SEC-05, D1-LIN-01 |
| Table rollers | D1-TBL-02, D1-TBL-03, D1-TBL-04, D1-TBL-06, D1-TBL-07, D1-TBL-08 |
| Interaction and commands | D1-INT-02, D1-INT-04, D1-INT-06, D1-INT-07, D1-CMD-01, D1-CMD-02 |
| Roller API | D1-API-01 to D1-API-05 |
| Tray | D1-TRY-01, D1-TRY-02, D1-TRY-03, D1-TRY-05, D1-TRY-06 |

## What the fork removed from the upstream plugin

The old plugin was a fork of upstream Dice Roller 11.4.2. The fork removed 3D graphical dice, Dataview inline fields, tag rollers, saved formulas, narrative dice (Genesys and SWRPG) and the d20, advantage and modifier buttons of the tray. It replaced `dice-mod:` by a command. It stopped persisting results through `dice+:` and `dice-:`. It removed the dice icon next to results. The fork added `check`, `mod` and the Modifier display, the bare `^block-id` roller and the persisted roll log. The old file cited the commits. Git history of the old repository holds them.

## Reference for the separate table plugin

This reference is for whoever designs the table plugin. None of it is a requirement of the dice roller. The only table behaviour of this plugin is TBL-01.

What the old plugin did:

- It rolled a table or a list by reference `[[Note#^block-id]]` (also `[text](Note#^id)` and a bare `^id`). It read the block through the metadata cache and the file. It threw "Could not read file cache" when the block ID was missing.
- A dice-column lookup table: if the first header cell contained `dice:<formula>`, the plugin rolled the formula and selected the row whose range contained the result. The range cell parsed with `(\d+)(?:[^\d]+?(\d+))?`, so any separator between two numbers worked.
- A random row (no dice header) and list items: a uniform random choice.
- The picked row rendered as Markdown into a result span, so links in it worked. A tooltip showed the trace.
- Any `` `dice:...` `` marker in the picked cell rolled and was replaced by its result.
- A roll log entry for the result. Unverified: whether a table entry read sensibly in the tray log.
- Not features: clicking the header die, highlighting the picked row, linking a roll to a row. The header cell `dice: d20` was plain text. The marker `` `dice:[[Page#^id]]` `` above the table started the roll.

Two defects of the old code that matter if someone copies the logic (found by reading the code):

- Only the second column returned. A table with three or more columns returned only the second cell. The vault had 124 such header cells in 116 notes.
- A range ending in `00` never matched. `97-00` parsed as 97 to 0, so rolls of 97 to 100 selected nothing. The vault had `00`-ending ranges in 173 notes.

What the vault used (scan of 2026-12-13):

- 2,185 first-column header cells with a dice formula in 1,608 notes.
- 1,928 roll references `` `dice:[[Note#^id]]` `` in 1,465 notes. Most sit above their own table.
- 83 hand-authored cross-note rolls in 4 `_templates` notes. They target 13 `_templates/_ref/*.md` tables. This is the only use that has no printed-book form.
- 2,757 rows with formulas inside the result row.
- 124 headers with three or more columns in 116 notes.
- Ranges ending in `00` in 173 notes.

In the plain text form (inference): the header becomes `| d6 | Circumstance |`, a bare die. The roll line does not exist and the `dice:` prefix is gone. The block ID `^thassas-favor` remains.

What still works in the dice plugin alone: a click on a bare die in a header (`d6`, `d20`, `2d6`) is a dice expression (REC-01). The tray gets `d6` and the notice shows `4`. The reader finds the row by eye. Every formula inside a result row is ordinary clickable text. The tray, the history and the notices do not depend on tables.

What the table plugin would have to do by itself (Q25, option A: the dice plugin exposes nothing):

| Capability | Need |
|---|---|
| Header die click picks the row | The table plugin detects the header itself. Listening for a roll on the header would need an event from the dice plugin, which Q25 decided not to add now. |
| Tray rolls a formula, then a table plugin uses the number | Not a feature today. It would need an event or an API from the dice plugin. The old roller API had 0 users. |
| Result shown in the tray and the notice | The table plugin needs its own display, or it hands the picked row text to the notice of the dice plugin. |
| Row picked and linked to the roll | A new capability. The text of the note stays unchanged by RES-02, so the plugin shows it in a notice. |
| Cross-note rolls (83) | A marker or a command is unavoidable. There is no printed-book form. This is the PE-01 conflict. A separate plugin can accept a marker without breaking the principle of the dice plugin. |
| `00`-ending ranges and three-column tables | Handle them in new code. |
| Roll log entry for a table roll | The table plugin sends its own entry. |
| Installing and updating two plugins on a tablet | Two plugins, two settings, one more plugin to disable on mobile. |

Pre-decision analysis (superseded by Q12 and Q25). The old file recommended a small roll event as the seam between the two plugins. The user chose the split (Q12) and no interface now (Q25, option A). Reasons that the analysis gave: the old table code is the only part that cannot follow PE-01. It had two known defects. The header die click is already covered by REC-01. The alternative was to keep tables in the dice plugin. That avoids the seam but keeps file reading, block IDs and markers, which is the scope creep that started this project. Unverified: how a plugin can read another plugin's click event. Nobody measured the cost of a table plugin.
