import { afterEach, describe, expect, it, vi } from "vitest";
import { loadContent, saveContent } from "./storage";

describe("storage", () => {
	afterEach(() => {
		localStorage.clear();
	});

	describe("saveContent", () => {
		it("stores HTML string at key slide-editor-content", () => {
			saveContent("<section><h1>Test</h1></section>");
			expect(localStorage.getItem("slide-editor-content")).toBe(
				"<section><h1>Test</h1></section>",
			);
		});

		it("throws descriptive error on QuotaExceededError", () => {
			const setItemMock = vi.spyOn(Storage.prototype, "setItem");
			setItemMock.mockImplementation(() => {
				throw new DOMException("quota exceeded", "QuotaExceededError");
			});

			expect(() => saveContent("data")).toThrow(
				"Storage is full. Unable to save content.",
			);

			setItemMock.mockRestore();
		});
	});

	describe("loadContent", () => {
		it("returns stored string", () => {
			localStorage.setItem("slide-editor-content", "<h1>Hello</h1>");
			expect(loadContent()).toBe("<h1>Hello</h1>");
		});

		it("returns null when no content stored", () => {
			expect(loadContent()).toBeNull();
		});
	});
});
