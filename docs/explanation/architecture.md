# Architecture

This document explains how the plugin is built and why. For build commands, file names and settings, see the [Project reference](../reference/project-reference.md). For terms, see the [Glossary](../glossary.md).

## Principle

The plugin reads note text and never changes it. A formula in plain text becomes clickable with no marker syntax. Turning the plugin off gives plain text again (PE-01, PE-02). The plugin uses Obsidian's native features first: `Notice`, `ItemView`, `SearchComponent`, `AbstractInputSuggest` and the declarative settings API. The reason is a smaller attack surface and a smaller maintenance surface.

## Data flow

A formula travels through four stages.

1. **Recognise.** One shared recogniser takes plain text and returns spans with offsets. It knows nothing about the DOM or the editor (ENV-01).
2. **Show.** Reading view and table cells wrap each span in an element. Live Preview draws a mark on each span. Source mode stays plain.
3. **Activate.** A click, or Enter or Space on a focused span, or the command **Roll formula at cursor**, sends a request to one activation function.
4. **Roll and report.** A roll span goes to the evaluator. The result goes to the roll history, to a notice and to a live region. A partial fill goes to the pending formula and rolls nothing.

## Module map

| Folder or file | Responsibility | Main requirement IDs |
|---|---|---|
| `src/main.ts` | Plugin lifecycle only. It loads the data, adds the settings tab and calls `registerFeatures`. | RES-07, TRY-02 |
| `src/features.ts` | Wires every feature to the plugin. Every listener goes through a `register*` helper, so unload is clean. | ENV-01, PE-02 |
| `src/command-ids.ts` | The ids of the two commands, in one object. The ids are stable after release. | TRY-01, INT-03 |
| `src/core/` | Evaluator: normalise, parse, roll, round and trace. Pure code with an injected random source. | REC-08, RES-03, RES-04 |
| `src/recognise/` | Shared recogniser: masks, formula runs, cue rules and the Markdown source-line adapter. Pure code. | REC-01 to REC-14, TBL-01, PE-05 |
| `src/reading/` | Reading view path: DOM map, wrapping, post-processor and click handling. | ENV-01, INT-01, INT-03 |
| `src/live-preview/` | Live Preview path: editor extension, marks, click handling, tree exclusions and the command **Roll formula at cursor**. | ENV-01, INT-02 |
| `src/interaction/` | What happens when a span is activated. | RES-01, REC-12 |
| `src/roll/` | Roll service, history, history codec, pending formula and the roll event emitter. | RES-01, TRY-02, TRY-04 |
| `src/notify/` | Notices, message text and the live region. | RES-03, RES-07, INT-03 |
| `src/ui/` | The tray view, its rendering, the example list, the open-tray command body and the settings tab. | TRY-01, TRY-03, RES-07 |
| `src/data-store.ts` | The single `data.json`: settings and roll history together. | TRY-02, RES-07 |
| `src/settings.ts` | Settings type, defaults and the merge of stored data. Pure code. | RES-07 |
| `scripts/` | The read-only vault dry run. It is not part of the bundle. | See [Run the vault dry run](../how-to/run-vault-dry-run.md) |

## Decisions that shape the code

- **Two recognition paths, one recogniser.** Live Preview draws body and callout text as editor lines, so marks work there. Live Preview draws plain table cells as widgets that editor decorations cannot reach, so the post-processor handles them. Both paths call the same recogniser (ENV-01, TBL-01).
- **A click never opens or focuses the tray** (RES-01). Only the command **Open dice tray** reveals the tray.
- **Listeners sit on every window document.** Obsidian opens **Settings** in its own window, and `activeDocument` is that window while it is open. The plugin therefore listens on the main window, on every open pop-out window and on each pop-out window that opens later (backlog item B13).
- **Errors are isolated and silent.** A failing rule, notice or save never stops the roll or the other matches (REC-07). The plugin keeps no error record and writes no console output.
- **One shared Live Preview decoration.** Every mark has the same class, so the extension reuses one decoration. The click resolves the mark by document position, so a mark carries no data attributes.
- **Division rounds down where it happens. Every other fraction rounds half up** (REC-08, Q40, Q44).

## Not verified

The unit tests use happy-dom, which has no layout. So the look of the tray and the cost of marks in Live Preview on a tablet are unverified in a running app. The [manual test guide](../how-to/run-manual-tests.md) holds the hand tests.
