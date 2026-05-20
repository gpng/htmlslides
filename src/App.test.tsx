import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

vi.mock("@/utils/url-codec");

describe("App", () => {
	let originalHash: string;
	let replaceStateSpy: ReturnType<typeof vi.spyOn>;

	beforeEach(() => {
		localStorage.clear();
		vi.clearAllMocks();
		cleanup();
		originalHash = window.location.hash;
		replaceStateSpy = vi.spyOn(window.history, "replaceState");
	});

	afterEach(() => {
		localStorage.clear();
		cleanup();
		if (replaceStateSpy) {
			replaceStateSpy.mockRestore();
		}
		// Restore original hash
		window.history.replaceState(null, "", originalHash || "/");
	});

	it("renders app with editor when no hash present", () => {
		window.history.replaceState(null, "", "/");
		render(<App />);
		expect(screen.getByTestId("html-editor")).toBeInTheDocument();
		expect(screen.getByTestId("preview-panel")).toBeInTheDocument();
	});

	it("decodes hash and passes content to Editor when hash present", async () => {
		const { decodeFromHash } = await import("@/utils/url-codec");
		const testContent = "<section><h1>From URL</h1></section>";
		vi.mocked(decodeFromHash).mockResolvedValueOnce(testContent);

		// Set hash before render
		window.history.replaceState(null, "", "/#ABC123");

		render(<App />);

		// Wait for async hash decode and check localStorage was saved
		await waitFor(() => {
			expect(localStorage.getItem("slide-editor-content")).toBe(testContent);
		});

		// Check textarea shows content
		const textareas = screen.getAllByTestId("html-editor");
		const textarea = textareas[0] as HTMLTextAreaElement;
		expect(textarea.value).toContain("From URL");
	});

	it("clears hash from URL after successful decode", async () => {
		const { decodeFromHash } = await import("@/utils/url-codec");
		const testContent = "<section><h1>Test</h1></section>";
		vi.mocked(decodeFromHash).mockResolvedValueOnce(testContent);

		// Set hash before render
		window.history.replaceState(null, "", "/#ABC123");

		render(<App />);

		// Wait for replaceState to be called to clear hash
		await waitFor(() => {
			expect(replaceStateSpy).toHaveBeenCalledWith(
				null,
				"",
				window.location.pathname,
			);
		});
	});

	it("renders normally when hash decode fails (invalid data)", async () => {
		const { decodeFromHash } = await import("@/utils/url-codec");
		vi.mocked(decodeFromHash).mockResolvedValueOnce(null);

		// Set garbage hash before render
		window.history.replaceState(null, "", "/#GARBAGE_DATA");

		render(<App />);

		// App should still render normally with placeholder/localStorage content
		// Use waitFor to ensure component has rendered
		await waitFor(() => {
			const textareas = screen.queryAllByTestId("html-editor");
			expect(textareas.length).toBeGreaterThan(0);
		});
	});
});
