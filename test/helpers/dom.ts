// Test support: build a DOM subtree from an HTML string without assigning
// `innerHTML` (the lint rules forbid it). Not shipped in main.js.

/** A `div` holding the parsed body content of `html`. */
export function domFrom(html: string): HTMLElement {
	const el = document.createElement("div");
	const parsed = new DOMParser().parseFromString(html, "text/html");
	el.append(...Array.from(parsed.body.childNodes));
	return el;
}
