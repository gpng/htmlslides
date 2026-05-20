import { describe, expect, it } from "vitest";
import { PROMPT_TEMPLATE, getPromptTemplate } from "./prompt-template";

describe("getPromptTemplate", () => {
	it("returns string containing 'Sharing via URL'", () => {
		const template = getPromptTemplate("https://example.com");
		expect(template).toContain("Sharing via URL");
	});

	it("interpolates origin in the output", () => {
		const origin = "https://test.app";
		const template = getPromptTemplate(origin);
		expect(template).toContain(`${origin}/#`);
	});

	it("contains shell command reference with gzip -9", () => {
		const template = getPromptTemplate("https://example.com");
		expect(template).toContain("gzip -9");
	});

	it("contains size constraint mention of 150KB", () => {
		const template = getPromptTemplate("https://example.com");
		expect(template).toContain("150KB");
	});

	it("still contains existing content like reveal.js and canvas dimensions", () => {
		const template = getPromptTemplate("https://example.com");
		expect(template).toContain("reveal.js");
		expect(template).toContain("1280");
		expect(template).toContain("720");
	});

	it("includes instructions to output the shareable URL after generating slides", () => {
		const template = getPromptTemplate("https://example.com");
		expect(template).toContain("Always output the shareable URL");
	});
});

describe("PROMPT_TEMPLATE constant", () => {
	it("is a string", () => {
		expect(typeof PROMPT_TEMPLATE).toBe("string");
	});

	it("contains Sharing via URL section", () => {
		expect(PROMPT_TEMPLATE).toContain("Sharing via URL");
	});
});
