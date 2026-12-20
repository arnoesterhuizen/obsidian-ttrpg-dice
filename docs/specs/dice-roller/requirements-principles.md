# Dice roller requirements: principles and actors

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

Section 2 of the old file held the guiding principle (PE-01 to PE-08). Section 5 held the actors. Both are here.

## Guiding principle: progressive enhancement

Every requirement in the other parts follows this principle. A formula is ordinary readable text in an ordinary paragraph. The note makes sense without the plugin. The plugin adds convenience and is never needed to read the note. The note never changes after a click. The text reads the same before and after (RES-02).

The second principle is tablet first. The user reads the vault on a tablet and may look things up on a phone. Every story works by touch. No information is hover-only. No API is desktop-only (ENV-02).

Marker syntax is not a requirement of the plugin. The old file mentions it only as the behaviour of the old plugin.

## Actors

| ID | Actor | Description |
|---|---|---|
| A1 | Player | Reads a note (a character sheet or a handout) and clicks formulas. Uses a tablet. May use a phone. |
| A2 | DM | Does what A1 does. Also uses the tray during play. |
| A3 | Note author | Writes notes by hand (`_templates`, `character/`, `Test.md`). |
| A4 | Vault generator | The program `fivetools-md` writes the text. The program `ttrpg-convert-cli` is out of scope. |
| A6 | Reader without the plugin | Opens the note with the plugin off, in Source mode, or in another viewer. |

The IDs A5 and A7 are retired. The actors "other plugin or script author" and "assistive-technology user" had no usage evidence. INT-03 covers keyboard access.

## Requirements

**PE-01 Text stays text without the plugin**

As a reader with the plugin disabled (or in another viewer, in Source mode, or on a printout), I want the note to read like the printed book. Nothing looks like code and nothing needs an explanation.

Acceptance:

- No inline code span, no `dice:` text, no `|flag` text and no raw roll reference appears in the text that reads as a formula.
- The words shown are the words of the book: `135 (15d12 + 75)`, `+7 to hit`, `Recharge 5-6`, `DC 15`, and `d20` in a table header.
- Selecting and copying the text works as for any paragraph.

Note: the old plugin showed every marker as inline code with visible flags when the plugin was off. The new plugin reads plain text only. Source: user decision.

**PE-02 Plugin on makes formulas clickable**

As a player or DM with the plugin enabled, I want a formula written as ordinary text to become clickable with no action from the author. Rolling is then one click or tap.

Acceptance:

- Enabling or disabling the plugin changes no note content.
- A formula in a paragraph, a list, a table cell, a callout, a statblock row or a heading is clickable.
- A formula inside link text or code is not clickable (REC-11).
- Frontmatter, block IDs and `^` shapes are excluded (PE-05).

**PE-03 The text carries the meaning, not a marker**

As an author, I want the printed words around a number to decide how it rolls. I never write a marker.

Acceptance (examples):

- `+7` after `Attack:` or before `to hit` is a d20 roll with that bonus.
- `Recharge 5-6` is a d6 that succeeds on 5 or 6.
- `DC 15` in `DC 15 Dexterity saving throw` is a d20 against 15.
- `2d6 + 3` is a dice formula.

The cue words in scope are the keywords of the [cue list](requirements-cues.md#cue-list). The user accepted the cue list and the grouping of bare signed numbers in the [roll and no-roll contexts](requirements-cues.md#signed-number-contexts).

**PE-04 Failure is plain text, never an error**

As a reader, I want any text that the plugin does not recognise or cannot evaluate to stay plain text. A note never shows a broken widget and never hides other formulas.

Acceptance:

- One unparseable formula does not stop the other formulas in the same block. The old plugin stopped them, because `processor.ts` used `return` where `continue` was right.
- A formula with `summonSpellLevel`, `PB`, `floor(...)` or a prompt placeholder is not evaluated. It stays plain. The user fixes these in the converter. About 80 such formulas existed in the old vault output.

**PE-05 Scope exclusions**

As the vault owner, I want the plugin to ignore frontmatter values, block IDs and formula shapes that start with `^`. These never need an escape mechanism. Source: user decision.

Acceptance:

- The plugin does not recognise a formula in a frontmatter value, in a block ID or in a `^` shape.
- No opt-in setting and no opt-out setting exists. A generic escape for false positives has no evidence of need beyond these exclusions.

Evidence of the hazards in the vault (old scan): 1,898 block IDs shaped like dice (`^6d7`), 29 frontmatter values `id: "0d7"` and 8 values `charges: "1d3"`. The scan also found 1,570 frontmatter lines with a signed number (`bonus_weapon: "+1"`, `title: "+1 Firearm Bullet"`).

**PE-06 Tablet and touch first**

As a reader on a tablet, I want the same behaviour as on a desktop, so that I can use the vault where I read it. ENV-02 holds the acceptance. Source: user decision.

**PE-07 Recognition keys on words and number shapes, not on formatting**

Source: user constraint, revision 4.

As the vault owner, I want recognition to depend only on words and number shapes. The markdown comes from templates that may change.

Rules:

- Recognition does not depend on a blockquote prefix (`> `), a line position, bold, italic, heading or list formatting, or a table layout where a text cue exists.
- A line position is an example: an `Initiative` line followed by a `> : 20 (+10)` line. For this reason the initiative has no cue of its own. The shape `\d+ \([+-]\d+\)` is the cue (Q34).
- Markup between the cue words and the number does not stop recognition. Example: in `*Melee Weapon Attack*:` the colon is outside the italic text. Matching ignores emphasis characters.
- Where no formatting-independent form exists, the cue list flags the cue and leaves the choice to the user.

Acceptance: the same formula is recognised, with the same result, with or without a blockquote, bold, italic, list or heading prefix. Test inputs: `> Melee Attack: +5`, `Melee Attack: +5`, `- **Melee Attack:** +5`, `*Melee Weapon Attack*: +9 to hit`, `> : 20 (+10)`, `: 20 (+10)` and `20 (+10)`. The `+10` rolls in each of the last three. The old inputs `> : +10 (20)` and `+10 (20)` are withdrawn, because the vault output writes `20 (+10)` (Q34).

Decided exception (Q21, option A): in the stat table, the row label `Save` or `Mod` in the first cell is the cue for the cells of that row. This is the only cue that reads table layout. The cue is still a word (the row label). It does not depend on bold, italic, a prefix or a line position.

One other rule touches table layout. It is a boundary and not a cue. A formula never spans table cells (Q30, Q33), so the cell edge cuts a run (REC-10). The cell edge adds no recognition. It limits only where a formula can end.

**PE-08 Prefer simple rules that accept false positives**

Source: user decision, revision 11, with Q35.

As the vault owner, I want a rule that cannot separate a roll from a look-alike by words alone to stay simple and to accept the false positives. An extra clickable formula is harmless. A missing one is not.

Rules:

- A false positive only offers an extra dice roll or an extra tray fill. It destroys nothing. A false negative takes away a roll that the reader needs. Where words alone cannot separate the two, the simple rule wins over a more complex rule that creates false negatives.
- First application: every `+N bonus` fills the tray (REC-12, Q35 option C). This includes `+1 bonus to attack and damage rolls`.
- Second application (revision 14, corpus case c029): every `-N penalty` fills the tray in the same way.
- Third application (2026-12-18, REC-14): every formula followed by `+` or `plus` and a word fills the tray, whatever the word is. The user did not choose a more complex rule that reads the word.
- Scope limit: the principle applies where no explicit user decision exists. It does not reopen the explicit exclusions: `5 ft. × 7 ft.`, `2 × your proficiency`, a bare `N percent`, frontmatter, block IDs, `^` shapes and the other decided exclusions in the [decision ledger](decisions.md).
- Other rules exclude look-alikes by a more complex rule that was not an explicit user decision. The [candidate list](decisions.md#candidates-for-the-user-to-confirm) names them. The user may keep each rule or replace it with a simpler one.
