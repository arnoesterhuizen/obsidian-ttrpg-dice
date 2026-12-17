// The decoration of one Live Preview mark.
//
// Requirement IDs: ENV-01, PE-01 (a mark is a class and data attributes on the
// text: no widget, no document change).
//
// The class `ttrpg-roll ttrpg-roll-lp` is what styles and click guards use.
// The data attributes are a prototype-only test aid (spike-final:docs/spike-testing.md,
// Part 2.4): `data-ttrpg-kind` (`roll` or `partial-fill`), `data-ttrpg-tray`
// (the tray text) and `data-ttrpg-pos` (the document offset of the mark). They
// do not take part in clicking. Never use the name `data-ttrpg-roll` here: it
// marks Reading-mode spans and the click guard and the counts key on it.

import { Decoration } from "@codemirror/view";
import type { LineMark } from "./line-scan";

export function markDecoration(mark: LineMark): Decoration {
	return Decoration.mark({
		class: "ttrpg-roll ttrpg-roll-lp",
		attributes: {
			"data-ttrpg-kind": mark.span.kind,
			"data-ttrpg-tray": mark.span.tray,
			"data-ttrpg-pos": String(mark.from),
		},
	});
}
