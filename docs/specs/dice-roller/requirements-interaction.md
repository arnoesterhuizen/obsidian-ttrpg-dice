# Dice roller requirements: interaction and environment

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This part says how a user activates a formula, and where and on which devices the plugin works.

## Interaction

**INT-01 Click or tap to roll, and again to re-roll**

As a player, I want one click or tap to roll and another to re-roll, so that rolling is quick.

Behaviour:

- Selecting text must still work (PE-01).
- No minimum spacing between rolls and no confirmation step for an accidental tap are needed (Q19). This is a decision and not a requirement ([out of scope](out-of-scope.md)).
- The earlier proposal also said that a scroll or a drag does not roll, and that a tap that ends a text selection does not roll. The user's answer covers spacing and confirmation only. The scroll and drag points and the selection-end point are inference and not decisions.
- Status: carried, not requested (A2-19). The click and re-roll behaviour comes from the old plugin. Keep or drop: K3.

Live Preview (decision Q39, revision 13):

- In Live Preview editable lines, start with option (a). The roll fires on `click`, and the editor places the caret as it normally does.
- The plugin does not intercept the pointer or mouse events. It does not call `preventDefault` or `stopPropagation` on them.
- Selecting and editing work as usual (PE-01, INT-02).
- Unverified (inference): on a tablet the soft keyboard may open on every roll.
- Fallback (c) is: roll on `mouseup` only if the pointer barely moved and the selection is empty, and restore the previous selection. Consider it only if device test S47-17 shows a problem. **The plugin does not build (c).**
- The user did not choose option (b), which rolls on `mousedown` with the editor's handling stopped.
- Reading mode is unaffected.

Spike findings (S1, S2, S6, revision 12). These are evidence and not decisions.

- Reading mode: a delegated `click` handler does not fire after a scroll swipe. A click that ends a text selection is skipped by checking that the selection is collapsed. This meets "a scroll or drag does not roll" without a number. Inference: the 10 px figure in the acceptance below is not needed, because browsers handle it.
- Live Preview: a tap on a formula in an editable line is a tap on editable text. The browser places the caret there. On a tablet it may raise the soft keyboard (inferred, unverified on a device).
- A tap without a caret is possible only by stopping the editor's own mouse handling. That prevents starting a text selection or an edit by tap inside the formula. The other way is to replace the text with a widget, as the old plugin did. That costs editing (INT-02, PE-01). The options were put to the user as Q39.

Acceptance (A2-20): a single tap or click on a formula rolls once. A second tap rolls again. A pointer or touch movement of more than 10 CSS px before release does not roll. Inference: the 10 px figure is the author's. Nobody checked a user or platform value. Releasing the pointer at the end of a text selection does not roll.

**INT-02 Editing text is unaffected**

As an author, I want to edit a note with formulas in it exactly as I edit text, so that a formula never captures the cursor.

Status: carried, not requested (A2-19). It comes from the old plugin. No user request and no usage evidence exist. Keep or drop: K4.

Acceptance (A2-20): typing, deleting and selecting across a line that holds 3 formulas gives byte-identical file content with the plugin enabled and with it disabled. This holds in Live Preview and in Source mode.

**INT-03 Keyboard and accessibility through Obsidian's own features**

As a keyboard or assistive-technology user, I want rollable text to be reachable and activatable with the keyboard. I want to use the accessibility and keyboard-navigation features that Obsidian offers. Source: user decision.

Behaviour:

- The plugin generates no labels in the note text.
- DOM attributes on the clickable element are allowed. Examples are `role`, `tabindex` and an accessible name. They are not text in the note (A2-18, revision 11). Inference: the user's words "use whatever Obsidian offers" include them.
- Decision Q38, option (a), revision 13. It replaces the revision 11 acceptance "Obsidian's keyboard navigation reaches each rollable text, and Enter or Space activates it like a click" as written for every context. Two paths exist.
  - Reading mode and table widgets: each rollable text carries `tabindex="0"` and a `role`. The plugin adds both itself and adds no text to the note. Tab reaches the text. Enter or Space activates it like a click.
  - Live Preview editable lines (body text and callout text lines): an editor command **Roll formula at cursor** rolls the formula under the caret. The command has a stable command ID that the plugin does not rename after release. The user can bind it to a hotkey. It is an editor command, so it is available only where an editor has the caret. Tab and Enter keep their editing meaning there.
- The plugin has its own live region (an element with `aria-live`) that announces the result of a roll. An Obsidian notice has no `role` and no `aria-live`. Unverified: whether a screen reader announces the live region (test S47-11). The live region is not part of the note text.

Consistency with RES-01 (Q23):

- A click or tap does not open the tray by default and does not focus its input. This holds for the partial-fill clicks too (`DC N plus`, the cumulative percent chance, the `+N bonus` fill of REC-12 and the word operand fill of REC-14). The user then selects the input themselves (Q32, option A, revision 9).
- Inference: keyboard activation behaves the same way, so a keyboard user stays at their place in the note. The user's answer covers a click. Extending it to the keyboard is the author's reading.
- The user reaches the tray and its input through Obsidian's own navigation: the sidebar, the command palette and hotkeys.
- The plugin announces the result through its own live region (unverified, S47-11), because the notice has no `aria-live`.
- Making the tray readable to assistive technology is a design task that uses what Obsidian offers.

Acceptance (A2-20, revision 13):

- In Reading mode and in a table widget, Tab reaches each rollable text. Enter or Space rolls it once. Space does not scroll the page. Focus does not move into the tray. Inference: the key names are the usual convention.
- In a Live Preview editable line, the command **Roll formula at cursor** with the caret inside a formula rolls it. With the caret outside any formula it rolls nothing and changes nothing (inference).
- The accessible name of the element equals its visible text.
- The note text and the file do not change because of the attributes or the live region.
- Unverified: whether a screen reader announces the result. A device check settles it (S47-11, S47-19).

Spike findings (S1, S2, S7, revision 12). These are evidence and not decisions. The decision on them is Q38. The revision 11 acceptance could not be met as written in three places.

- "Obsidian's keyboard navigation reaches each rollable text": Obsidian has no keyboard navigation for arbitrary spans to reuse. Its own pattern for a non-link control is `tabindex` 0, `role="button"`, a click handler, and Enter and Space handlers (verified in the 1.16.1 bundle). The plugin adds `tabindex` and `role` itself. In Reading mode and in table widgets this works. A long statblock gives dozens of tab stops. That is a cost and not a blocker.
- "Enter or Space activates it like a click" in an editable line: Enter inserts a newline and Tab indents. A focusable span inside the editor is unlikely to be reachable by Tab (unverified). The editor keeps Enter and Space for editing. The nearest achievable behaviour is an editor command, "Roll formula at cursor", that the user can bind to a hotkey. The user chose it in revision 13 (Q38, option (a)).
- "The result is announced through the notice": an Obsidian notice has no `role` and no `aria-live`, so nothing announces it. The nearest behaviour is the plugin's own live region. Whether it announces is unverified (S47-11 and S47-19). The user accepted it as part of Q38.
- Accessible name (inference): with `role="button"` the name comes from the visible text. It equals the visible text only if the plugin adds no `aria-label`. An `aria-label` that differs from the text fails the acceptance line. A screen reader announces "button" in the middle of a sentence. The role `link` is the alternative. The design decides the role after the screen-reader test (S1-C7). The user did not ask for it now.

## Environment

**ENV-01 Reading view and Live Preview**

As a player, I want formulas clickable in Reading view and in Live Preview, and plain in Source mode.

Acceptance (A2-20): each positive acceptance case of REC-01 to REC-05 and REC-07 to REC-14 gives the same clickable text in Reading view and in Live Preview. In Source mode, 0 elements are clickable and the text does not change. How Live Preview marks the text is a design question (spike S2).

Spike findings (S1 and S2, revision 12). These are evidence and not decisions.

- Reading mode is feasible with limits. Post-processing sees one section at a time. The plugin must flatten the text of a block to one string with a map back to the text nodes. The cue and the number sit in different text nodes in common shapes. Examples: `*Melee Weapon Attack*: +2 to hit` and `[[ability/Dexterity|Dexterity]] +5`. The text content of the note stays identical.
- Enabling or disabling the plugin re-renders open Reading views from cached HTML. Disabling leaves plain text with no leftover spans (verified in the 1.16.1 bundle). This supports PE-01.
- Live Preview: body text, lists, headings and callout text lines are feasible with mark decorations. The text does not change. Source mode stays plain, because the extension returns no decorations outside Live Preview.
- Plain table cells in Live Preview are the exception. They need the Reading-mode post-processor path (TBL-01).
- So "the same clickable text in Reading view and Live Preview" needs two paths that share one recogniser. A parity check runs the REC-02 and REC-10 cases against both paths.
- The `Save` and `Mod` row label may not be visible from one cell in the per-cell path (spike risk R3).
- Unverified: whether the callout stat tables are pipe lines or widgets (manual test S2-T1).

**ENV-02 Mobile and tablet are first-class**

As a player on a tablet or phone, I want every behaviour to work by touch, so that I can use the vault where I read it. Source: user decision.

Touch target (decision Q37, option (a), revision 13). It replaces the revision 11 acceptance "a rollable text has a touch target of at least 44 by 44 CSS px". It also replaces the revision 12 finding that the figure could not be met.

- Every touch target is inline text, even inside tables on a tablet. The 44 by 44 px guideline is not relevant.
- The target is the text itself. It is at least one full line height. It has no overlay, no padding and no negative-margin technique.
- A formula that is the whole content of a table cell is the same inline text and gets no larger target.

Acceptance (A2-20, revision 13):

- The rollable element is an inline element that wraps exactly the recognised text and nothing else. Its hit area is the box of the text.
- Its rendered height is at least one full line height of the surrounding text. The check is that the element's rendered height is not less than the computed line height of its parent. Inference: the phrase "one full line height" is the user's. The exact check is a design detail.
- The element has no `padding`, no negative `margin`, no pseudo-element overlay and no enlarged hit area.
- Two adjacent formulas, or a formula next to a link (`Dexterity +5, Wisdom +7`), do not overlap.
- Every acceptance case in this spec can be done with touch only.
- `manifest.json` keeps `isDesktopOnly` as `false`.

Other rules:

- No information is hover-only. The tray and the notice replace the tooltip breakdown (RES-04).
- No desktop-only API is used. `isDesktopOnly` stays `false`. The plugin uses no Node or Electron API.
- No screen-size limit (decision O4, revision 15). The plugin does not refuse or change behaviour by screen size. The user rarely uses a phone for this plugin, because the screen is small. Phone testing stays small. The tablet is the tested touch device (see the [design constraints](design-constraints.md)).
- The tray works on a tablet. A mobile workspace with a dice leaf exists (`workspace-mobile.json`).

Evidence (spike S1 and S6, revision 12, unchanged):

- An inline element's height is the line box (about 24 px at 16 px text and a 1.5 line height, an estimate). Its width is the text. In the vault, `Dexterity +5, Wisdom +7` has adjacent targets closer than 44 px.
- WCAG 2.2 SC 2.5.5 exempts targets inside a sentence or block of text (verified on the W3C page).
- These facts are why the user chose option (a) over the padding technique. They are no longer a requirement.
- Unverified: how reliably a thumb hits a 2-character span on a tablet. Tests S47-18 and S1-C3 measure it. The tablet touch pass T60 passed on 2026-12-17. A bad result is reported to the user and not fixed with padding, because the user decided no overlay and no padding.
