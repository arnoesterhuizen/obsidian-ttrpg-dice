// The decoration of a Live Preview mark.
//
// Requirement IDs: ENV-01, PE-01 (a mark is a class on the text: no widget, no
// document change).
//
// The class `ttrpg-roll ttrpg-roll-lp` is what styles and click guards use. The
// click is resolved by document position, so a mark carries no data attributes.
// Never add the attribute `data-ttrpg-roll` here: it marks Reading-mode spans
// and the click guard and the counts key on it.

import { Decoration } from "@codemirror/view";

/** One shared decoration: every mark looks the same. */
export const MARK_DECORATION = Decoration.mark({ class: "ttrpg-roll ttrpg-roll-lp" });
