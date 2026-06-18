export interface SlideEntry {
	content: string;
	attributes: string;
}

export interface ParseResult {
	slides: SlideEntry[];
	preamble: string;
}

export function parseSlides(html: string): ParseResult {
	if (!html.trim()) {
		return { slides: [], preamble: "" };
	}

	const parser = new DOMParser();
	const doc = parser.parseFromString(html, "text/html");
	const body = doc.body;

	const sections = body.querySelectorAll(":scope > section");

	if (sections.length === 0) {
		return { slides: [{ content: html, attributes: "" }], preamble: "" };
	}

	const preambleParts: string[] = [];
	const slides: SlideEntry[] = [];

	for (const child of body.children) {
		if (child.tagName === "SECTION") {
			const attrs = Array.from(child.attributes)
				.map((a) => `${a.name}="${a.value}"`)
				.join(" ");
			slides.push({ content: child.innerHTML, attributes: attrs });
		} else {
			preambleParts.push(child.outerHTML);
		}
	}

	const headPreamble = doc.head.innerHTML.trim();
	const preamble = [headPreamble, ...preambleParts].filter(Boolean).join("\n");

	return { slides, preamble };
}
