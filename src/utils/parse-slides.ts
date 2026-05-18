export interface ParseResult {
	slides: string[];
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
		return { slides: [html], preamble: "" };
	}

	const preambleParts: string[] = [];
	const slides: string[] = [];

	for (const child of body.children) {
		if (child.tagName === "SECTION") {
			slides.push(child.innerHTML);
		} else {
			preambleParts.push(child.outerHTML);
		}
	}

	const headPreamble = doc.head.innerHTML.trim();
	const preamble = [headPreamble, ...preambleParts].filter(Boolean).join("\n");

	return { slides, preamble };
}
