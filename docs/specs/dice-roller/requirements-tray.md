# Dice roller requirements: tray

This file is part of the dice-roller requirements baseline. The [index](requirements.md) lists all parts and the labels that this file uses. See the [Glossary](../../glossary.md) for terms and abbreviations.

This part says how the dice tray and its roll log work. The [results](requirements-results.md) part says what each roll shows.

## Requirements

**TRY-01 Roll a typed formula, with keep and drop notation**

As a DM or player, I want an input box in the tray where I type a formula with `kh`, `kl`, `dh`, `dl` and similar notation. I then adjust a clicked formula for advantage, disadvantage or anything else. Source: user decision.

Behaviour:

- The tray is where the formula is adjusted. The plugin never reads note text for advantage.
- The old plugin ignored a non-dice or invalid typed formula in silence. The new plugin must not fail silently. The feedback for an invalid typed formula is a design detail and not a user decision.
- Notation beyond `kh kl dh dl`, parentheses, `+ - * /` and the comparison operators `>=` and `<=` is out of scope (accepted by the user). `kh` and the other keep and drop modifiers take an optional count (`kh2`). With no count they default to 1. Ties keep the earlier die. Inference: this is a spike default.
- The typed input accepts and translates `×` and `÷` (`×` to `*`, `÷` to `/`). It does the same for the sign look-alikes of REC-08, like a formula read from a note (A2-04, revision 11). Acceptance: typing `2d6 × 10` rolls like `2d6 * 10`. Typing `(8d8 + 16) ÷ 2` rolls like `(8d8 + 16) / 2`. Typing `1d4−1` rolls like `1d4-1`.
- The input can hold a partial formula that a click left in it. Examples are `1d20>=8+`, `1d100<=10*`, `1d20+8+` and `1d8+3+` (REC-09, REC-05, REC-12, REC-14). The tray does not evaluate it and shows no error until the user finishes it. SPIKE-EVAL (closed: met) shows that the evaluator can do this. An unfinished expression returns the status `incomplete`, which is not an error. `1d20>=`, `(1d6+`, `2d` and an empty input are incomplete too. Every partial-fill tray text of the 18 corpus cases evaluates once one digit is typed.

Comparison operators (decision 5, revision 12, noted by the user as a documented limitation):

- Only `>=` and `<=` are supported.
- `1d20>14`, `1d20<14`, `1d20=14` and any other comparison cannot be typed in the tray. The tray rejects them and nothing rolls. The evaluator returns the error code `unsupported-operator`. The visible feedback follows the rule "must not fail silently".
- A strict comparison is written with the supported ones. `1d20>=15` means "more than 14".
- A formula has at most one comparison. The evaluator evaluates it last (SPIKE-EVAL). The comparison is at the top level only and not inside parentheses.
- The user requested no workaround. The user may revisit.

Tray pending formula (spike S5, revision 12, verified by reading, unverified on a device):

- A click must not create, reveal or focus the tray leaf. It must not change the active tab of the sidebar.
- The formula waits in the memory of the plugin. It is not stored in `data.json` (RES-01). The tray reads it when it opens. A tray that is already loaded is updated in place.
- Defaults that the user did not state (inference, not blocking): the last click wins. A click overwrites text that the user typed in an open tray, because RES-01 says a click populates the tray. The plugin clears the pending formula once the user rolls it.
- A hidden leaf may be deferred. It holds no live view object. The plugin pulls the formula when the view opens and does not push it into the view.

**Roll and Clear buttons** (backlog B2, revision 15, user decision).

- The input has a **Roll** button. It does the same as the Enter key.
- A **Clear** button shows only while the input holds text. It empties the input and rolls nothing.
- The pattern is Obsidian's own search box: a search icon at the left, and a circled X clear button inside the box at the right once text is typed.
- Acceptance: with an empty input, no Clear button shows. After one character is typed, the Clear button shows. After Clear, the input is empty and the Clear button is gone. **Roll** on `2d6+3` rolls once and adds one log entry. Both buttons work by touch (ENV-02).
- Built, native (changed 2026-12-17):
  - **Roll** is a `div` inside the input box (changed by B20, see "Tray DOM matches the Search pane" below). It is a right decorator with the classes `input-right-decorator` and `clickable-icon`, the icon `dices`, the role `button`, a tab stop and an `aria-label`. Enter and Space roll. It has no minimum size of its own. The touch size is unverified.
  - The input is Obsidian's `SearchComponent`, the box of the Search pane. Obsidian's own style draws the search icon at the left. It also draws the **Clear** button inside the box at the right edge, as a circle with an X (classes `search-input-container` and `search-input-clear-button`). The plugin read them in a copy of the app style sheet `app.css`. The Obsidian version of that copy is not recorded.
  - Obsidian's style hides the Clear button while the input shows its placeholder, that is while the input is empty. The plugin keeps a placeholder for this reason.
  - The plugin adds to the native Clear button, which is a `div`, the `aria-label` **Clear**, `role="button"`, `tabindex="0"`, and Enter or Space (INT-03).
  - Unverified in the app: the look, and the touch size of the Clear button on a tablet. The native width is 28 px.

**A list of syntax examples on focus** (backlog B3 and O3, revision 15, user decision).

- When the input has keyboard focus, the tray shows a list of example formulas. A new user sees which syntax exists.
- The list is ordered by die size and count, not from simple to complex (user decision of 2026-12-17, which replaces the progressive order of decision O3). The reason: the native filter makes a sorted list easy to scan.
- Rules:
  1. Every example in the list is a formula that the evaluator accepts. A unit test evaluates each one.
  2. The only comparisons in an example are `>=` and `<=`.
  3. The list shows only on focus of the input. A click on a note formula never shows it, because a click does not focus the input (RES-01, Q23).
  4. The example list holds no history. The roll history shows only in the tray log. It is not repeated under the example list (user decision of 2026-12-17, amendment to revision 15).
- The "History" section of Obsidian's search box is not copied.
- Inference: the design decides what happens when the user selects an example (insert it or only show it).

The example list (user decision of 2026-12-17, which replaces the progressive order of O3 and the result of the design step M3):

- The user approved these 22 examples in this order: `d20`, `1d2`, `1d3`, `1d4`, `1d4+1`, `1d6`, `1d8`, `1d10`, `1d12`, `1d20`, `1d20+5`, `1d20>=15`, `1d100`, `2d6`, `2d6×10`, `2d6*10`, `2d20kh`, `2d20kl`, `3d6`, `4d6dh`, `4d6dl`, `8d8+16`.
- The user added `2d6*10` on 2026-12-17, directly below `2d6×10`, because `×` is hard to type on a keyboard. The hint of `2d6*10` is `Multiply with * (easier to type)`. The orchestrator drafted it. The hint of `2d6×10` does not change. Both formulas give the same range: 20 to 120, a multiple of ten.
- The order is by die size, then by dice count. The evidence is the dice usage count in the 5etools data.
- Each example has a short hint in sentence case. The user asked for the hints and the orchestrator drafted them.
- The filter searches the hint text. Selecting an example puts its formula in the input and rolls nothing.
- Typed text narrows the list to the examples whose formula or hint contains it, ignoring case. This is a user decision of 2026-12-17. It replaces the earlier rule that the filter did not search the hint. The rows stay in list order. A formula match does not rank above a hint match.
- Examples of the filter:
  - `coin` shows `1d2`.
  - `hit points` shows `8d8+16`.
  - `advantage` shows `2d20kh` then `2d20kl`, because the hint of `2d20kl` is "Disadvantage: ...".
  - `disadvantage` shows `2d20kl` only.
  - The formula queries `kh`, `d20` and `2d6` give the same rows as before, because no hint contains them.
- Correction: the orchestrator first said that `advantage` shows `2d20kh` only. That was its own wrong inference and not a user requirement.
- The code is `src/ui/examples.ts`. A unit test checks the list, the order and the hints. A unit test also evaluates every example, with a range for each, and checks that the only comparisons are `>=` and `<=`. HT-34 checks the list in the app.
- Native or custom (the user's principle: prefer Obsidian's native features): the list uses Obsidian's own `AbstractInputSuggest` (typings 1.16.0, since 1.4.10), the popover that Obsidian shows under a text input. It meets the requirement, so no custom list exists. The plugin draws only the two lines of one row (the formula and the hint). The popover opens on focus of the input, so a click on a note formula never shows it.
- Unverified in the app: that the popover opens on focus when the input is empty, and how it looks on a tablet. If it does not open on focus, no native fix is known. The user decides. Do not build a custom list without asking.

**Input row fixed at the top** (user decision, 2026-12-17).

- The input row (the box and **Roll**) and the error line stay at the top of the tray. Only the tray log scrolls, as in the Search pane.
- The reason: after a click on an earlier log entry, the user must see the input to check that it holds the formula.
- Built as the search row and the error line before the log, which has its own scroll. Unverified in the app: the scroll and the height of the view.
- Acceptance: with a tray log taller than the tray, scroll the log to its end. The input row is still in view. A click on an entry at the bottom of the log shows its formula in the input with no scroll.

**Tray DOM matches the Search pane** (user decision, 2026-12-17, which replaces "Roll stays outside, to the right"). The tray uses the DOM of the Search pane, so Obsidian's own search styles apply to it. The user decided the points below before the build.

- Structure: the view holds three parts in this order: the search row (`search-row`), the error line, and the history container (`search-result-container`). The wrapper `ttrpg-tray-top` is removed.
- Roll: **Roll** is inside the input box, as a right decorator (`input-right-decorator clickable-icon`), like the **Match case** control of the Search pane. It is a `div` with `role="button"` and `tabindex="0"`. Enter or Space on it rolls.
- History: the history container holds one `search-results-children` element. Each log entry is a `search-result` element.
- Decision 1: the input keeps `enterkeyhint="go"`. A browser ignores the value `Roll`, because it is not a valid value.
- Decision 2: the class name is `search-result-container`, with the singular "result", as Obsidian spells it. The plural spelling in the user's snippet was a typo. The singular spelling makes Obsidian's styles apply.
- Decision 3: the tray has no empty spacer `div`. The spacer belongs to the virtual list of the Search pane, and the tray does not use that list.
- Decision 4: the plugin adds no new visual override in this change. The plugin removes its own CSS that only imitated what the inherited classes now give. The user gives the overrides later.
- Acceptance: the behaviours above do not change. They are the example list on focus, the clear after a typed roll and the refill by a click on an entry. They are also the fixed input row and no focus on a note click. Unverified in the app: the look and the layout.

**Tray styling decisions** (user decision, 2026-12-17, which replaces "no new visual override", Decision 4). The user decided the six open points of the inherited-style findings before the build. They are built on branch `tray-styling` (2026-12-17), with unit tests for the class only. The look is unverified in the app until HT-34 and HT-35 pass.

- Style 1, long formulas: the input box has the class `global-search-input-container`, as the Search pane has. Obsidian's style then keeps the text away from **Roll**. Plugin CSS that this class makes redundant is removed.
- Style 2, order of the buttons: while the input holds text, Obsidian draws **Roll** to the left of the circled X. The user accepts this, as in the Search pane. With an empty input, **Roll** is at the right edge and the circled X is hidden. The plugin does not change this.
- Style 3, indent: the view has no padding of its own, so the tray does not indent twice. The rule is `.workspace-leaf-content[data-type="ttrpg-dice-tray"] .view-content { padding: 0; }`.
- Style 4, touch size of Roll: the user accepts the size as it is. **Roll** is not the primary interface. The plugin does not change it.
- Style 5, log entries: each log entry has the font size `--nav-item-size`, the line height `--line-height-tight`, the font weight `--nav-item-weight` and the font family `--font-interface`. The rule applies to the whole entry (the header and the calculation lines). It replaces the monospace font that entries had. **Open, the user decides:** whether a plugin rule that is more specific than the entry rule may still override this font.
- Style 6, scroll of the log: the plugin keeps its own scroll rule. The class `mod-global-search` is not added.

**Clear after a roll** (built, O2): the plugin empties the input only when the typed roll succeeded. An error or an unfinished formula leaves the input and the Clear button as they were.

**A typed roll joins the log and clears the input** (backlog B5 and O2, accepted in revision 15, user decision).

- Rolling a typed formula adds the roll to the tray log (TRY-02) and then empties the input.
- The plugin clears the input only after a successful typed roll. After an error or an unfinished formula (`incomplete`), the input keeps its text and nothing is added to the log.
- A partial fill from a note click leaves its partial formula in the input and rolls nothing (REC-05, REC-09, REC-12, REC-14).
- A formula that the user put back from the log (TRY-03) and then rolled is a typed roll. The input is cleared.
- Acceptance:
  - Type `2d6+3` and roll. The log holds one more entry and the input is empty.
  - Type `2d6+` and press Enter. The input still reads `2d6+` and the log does not change.
  - Type `1d20>14` and roll. The user sees the rejection feedback. The input still reads `1d20>14` and the log does not change.

**Error feedback and records** (O5, revision 15, user decision). The tray shows the feedback for an invalid typed formula to the user. The plugin keeps no record of the error. It does not write to the console and keeps no event log (see the [design constraints](design-constraints.md)).

**TRY-02 Roll history that survives restart**

As a DM, I want a list of recent rolls (formula, result, breakdown, time) that survives a restart and can be cleared, so that I can settle a dispute. Source: user decision (O1, revision 15).

Behaviour:

- The old plugin showed the newest roll first, kept 50 entries, saved them in `data.json` and cleared them by a button. In the first prototype of this repository the history lived in memory only (`src/roll/history.ts`). Revision 15 requires the persistence, so the stored data changes. The history and the settings share `data.json`. How they merge is a design detail. Obsidian Sync collisions are unverified.
- Status: accepted by the user on 2026-12-17. HT-03 (desktop restart: history and setting survive) and HT-22 (tablet: tap a formula, restart, history and setting survive) passed on the build from `main`. No hand test covers Obsidian Sync collisions of `data.json` or a roll made less than one second before you close the app.
- The user decided on 2026-12-17 that the history survives a restart. The label "carried, not requested" (A2-19) and the keep or drop line K1 are retired.
- The history shows only in the tray log. It is not repeated under the example list (B3, amendment of 2026-12-17).

Built on branch `feat/persist-history` (2026-12-17), with unit tests:

- The plugin saves the history with Obsidian's `saveData` and loads it with `loadData`. The key is `history` in `data.json`, next to the settings. Every save writes the settings and the history together.
- The plugin writes after a roll, with a delay of one second so that a burst of rolls is one write. It also writes on unload. It writes nothing at load.
- The plugin saves for each entry only what the tray shows (the formula, the total, the outcome and the calculation lines), the entry number and the time.
- A saved history that is missing, old, damaged or of the wrong shape gives an empty history, with no error and no console output. An entry that does not fit is dropped.
- The limit of 200 entries applies.
- The plugin also saves a clear of the history. The control that clears it is not built.
- The saved data has no version field. Decision B15 (2026-12-17): no version field now.
  - B1 (no repeated formula) is done when the tray draws an entry and not when the plugin saves the entry. The saved shape does not change. The saved lines keep the formula line. Old and new saved entries have the same shape. Every saved entry still passes the check in `decodeHistory`.
  - Reason 1: a version field with nothing to migrate is code and a data change for no benefit.
  - Reason 2: the decoder already checks each field and drops an entry that does not fit. It never throws and never writes to the console. An unreadable or foreign entry is ignored in silence.
  - Reason 3: a version can be added later with no loss, because a saved list with no version is read as version 1.
  - Rule for the future: add a version in the same change that first alters the saved shape. The shape changes with a new field, a changed field, or lines that the tray cannot draw from the old shape.
  - A unit test (`history-codec.test.ts`) loads an entry saved with the formula line and shows the formula once.
- The history lives only in `data.json` in the vault. Obsidian Sync collisions of `data.json` are unverified. The plugin does nothing about them.

Acceptance (A2-20): after a restart of Obsidian, the entries rolled before it are listed in the same order, newest first, with the same formula and result. The clear action leaves 0 entries. A partial-fill click adds none (REC-05, REC-09, REC-12, REC-14). A typed roll adds one entry (TRY-01, B5). The cap on the number of entries (50 in the old plugin, 200 in the prototype) is not a decision (inference).

**TRY-03 Reuse a past roll**

As a DM, I want to click an entry of the tray log to put its formula back in the input. With this, I can edit it and roll it again. Source: user decision (backlog B4, revision 15).

Behaviour:

- The label "carried, not requested" (A2-19) and the keep or drop line K2 are retired. The user asked for this in manual testing on 2026-12-15 (B4). The first prototype did nothing on a click of a log entry.
- Scope (amendment of 2026-12-17 to revision 15): the tray log is the only place where past rolls show. This click works there only. The example list (B3) shows no past roll and offers no refill from history.

Acceptance (A2-20):

- A click or tap on any entry of the tray log leaves exactly that entry's formula in the tray input. The whole entry is the target, not only a part of it. The formula replaces the text that was there. It does not roll and does not change the history.
- The user can then edit the formula and roll it (TRY-01). A roll clears the input (B5).
- The tap on the dice-listed line of an entry still expands the dice list (RES-04, Q29). That tap does not refill the input. Inference: the interplay is a design detail for M3. Verify it in the design step.
- Whether the input takes focus after the refill is a design detail (inference). Q23 forbids focus only for a click on a note formula.

Built on branch `tray-features-release-prep` (2026-12-17), with unit tests. Unverified in the app.

- A click or tap anywhere on a log entry calls `setInputValue` with the formula of the entry.
- The head of the entry is the keyboard control. It has `role="button"`, `tabindex="0"` and an `aria-label`. Enter or Space on it does the same.
- The dice-listed line stops its own click. A tap on it only expands the list and leaves the input alone.
- The click does not move focus to the input, so the example list does not open over the log. It does not roll and does not change the history.
- The formula that the click leaves in the input is rolled like a typed formula, so the roll clears the input (B5).
- A click on the body of an entry also fills the input, but only the head is reachable by keyboard. This avoids a button inside a button.
- Unverified: how this feels on a tablet next to the scroll gesture of the log.

**TRY-04 Receive a clicked formula**

As a player, I want a click on a note formula to put that formula in the tray input, ready to adjust and roll again. Source: user decision.

Behaviour:

- Examples: `1d20+5`, `1d6>=5`, `1d20>=15`.
- For `DC N plus ...` and `DC N + ...` the tray input receives the partial formula `1d20>=N+`, and the user types the rest (REC-09, Q22).
- For a cumulative percent chance (`a cumulative 20 percent chance`, `a 10 percent cumulative chance`) the tray input receives `1d100<=N*`, and the user types the occurrence number (REC-05, Q26).
- For a `+N bonus` phrase the tray input receives `1d20+N+`, and the user types the next value (REC-12).
- In all of these cases the input is not focused on click and the tray does not open by default. The user opens the tray and selects the input, and types the missing number or bonus at the end (Q23, Q32 option A). The plugin places no caret.
