import { describe, expect, it } from "vitest";
import { parseSlides } from "./parse-slides";

describe("parseSlides", () => {
	it("returns empty array for empty input", () => {
		const result = parseSlides("");
		expect(result.slides).toEqual([]);
		expect(result.preamble).toBe("");
	});

	it("returns single slide when no <section> elements", () => {
		const html = "<h1>Hello</h1><p>World</p>";
		const result = parseSlides(html);
		expect(result.slides).toHaveLength(1);
		expect(result.slides[0]).toBe(html);
		expect(result.preamble).toBe("");
	});

	it("extracts multiple <section> elements as individual slides", () => {
		const html =
			"<section><h1>Slide 1</h1></section><section><h1>Slide 2</h1></section>";
		const result = parseSlides(html);
		expect(result.slides).toHaveLength(2);
		expect(result.slides[0]).toBe("<h1>Slide 1</h1>");
		expect(result.slides[1]).toBe("<h1>Slide 2</h1>");
	});

	it("extracts preamble from non-section top-level content", () => {
		const html =
			'<style>body { color: red; }</style><link href="https://fonts.googleapis.com/css2?family=Inter" rel="stylesheet"><section><h1>Slide</h1></section>';
		const result = parseSlides(html);
		expect(result.preamble).toContain("body { color: red; }");
		expect(result.preamble).toContain("fonts.googleapis.com");
		expect(result.slides).toHaveLength(1);
		expect(result.slides[0]).toBe("<h1>Slide</h1>");
	});

	it("handles sections with nested elements", () => {
		const html =
			"<section><div><h1>Title</h1><ul><li>Item</li></ul></div></section>";
		const result = parseSlides(html);
		expect(result.slides).toHaveLength(1);
		expect(result.slides[0]).toContain("<h1>Title</h1>");
		expect(result.slides[0]).toContain("<li>Item</li>");
	});
});
