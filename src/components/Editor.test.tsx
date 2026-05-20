import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Editor from "./Editor";

function getTextarea(container: HTMLElement) {
	const textarea = container.querySelector(
		'textarea[data-testid="html-editor"]',
	);
	if (!textarea) throw new Error("textarea not found");
	return textarea as HTMLTextAreaElement;
}

describe("Editor", () => {
	beforeEach(() => {
		localStorage.clear();
	});

	afterEach(() => {
		localStorage.clear();
	});

	it("renders textarea and preview panel", () => {
		const { container } = render(<Editor />);
		expect(getTextarea(container)).toBeInTheDocument();
		expect(
			container.querySelector('[data-testid="preview-panel"]'),
		).toBeInTheDocument();
	});

	it("loads saved content from localStorage on mount", () => {
		localStorage.setItem(
			"slide-editor-content",
			"<section><h1>Saved</h1></section>",
		);
		const { container } = render(<Editor />);
		expect(getTextarea(container)).toHaveValue(
			"<section><h1>Saved</h1></section>",
		);
	});

	it("shows example content when no saved content exists", () => {
		const { container } = render(<Editor />);
		const value = getTextarea(container).value;
		expect(value).toContain("<section>");
		expect(value.length).toBeGreaterThan(0);
	});

	it("auto-saves to localStorage on change", async () => {
		vi.useFakeTimers({ shouldAdvanceTime: true });
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
		const { container } = render(<Editor />);
		await user.clear(getTextarea(container));
		await user.type(getTextarea(container), "test content");
		vi.advanceTimersByTime(350);
		await waitFor(() => {
			expect(localStorage.getItem("slide-editor-content")).toBe("test content");
		});
		vi.useRealTimers();
	});

	it("shows error banner when storage is full", async () => {
		vi.useFakeTimers({ shouldAdvanceTime: true });
		const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
		vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
			throw new DOMException("quota exceeded", "QuotaExceededError");
		});
		const { container } = render(<Editor />);
		await user.type(getTextarea(container), "x");
		vi.advanceTimersByTime(350);
		await waitFor(() => {
			expect(screen.getByTestId("error-banner")).toBeInTheDocument();
			expect(screen.getByTestId("error-banner")).toHaveTextContent(
				/storage is full/i,
			);
		});
		vi.useRealTimers();
	});

	it('"AI Prompt" button exists in header', () => {
		render(<Editor />);
		const buttons = screen.getAllByRole("button");
		const aiPromptButton = buttons.find((btn) =>
			btn.textContent?.includes("AI Prompt"),
		);
		expect(aiPromptButton).toBeInTheDocument();
	});

	it("clicking AI Prompt button opens the modal", async () => {
		const user = userEvent.setup();
		render(<Editor />);

		// Find and click the AI Prompt button
		const buttons = screen.getAllByRole("button");
		const aiPromptButton = buttons.find((btn) =>
			btn.textContent?.includes("AI Prompt"),
		);
		if (!aiPromptButton) throw new Error("AI Prompt button not found");

		await user.click(aiPromptButton);

		// Modal should be visible (check for modal content)
		expect(screen.getByText(/AI Prompt Template/i)).toBeInTheDocument();
		expect(screen.getByTestId("modal-overlay")).toBeInTheDocument();
	});

	it("modal can be dismissed with close button", async () => {
		const user = userEvent.setup();
		render(<Editor />);

		// Open modal
		const buttons = screen.getAllByRole("button");
		const aiPromptButton = buttons.find((btn) =>
			btn.textContent?.includes("AI Prompt"),
		);
		if (!aiPromptButton) throw new Error("AI Prompt button not found");

		await user.click(aiPromptButton);

		// Modal should be visible
		expect(screen.getByTestId("modal-overlay")).toBeInTheDocument();

		// Click close button (×)
		const allButtons = screen.getAllByRole("button");
		const closeButton = allButtons.find((btn) => btn.textContent === "×");
		if (!closeButton) throw new Error("Close button not found");

		await user.click(closeButton);

		// Modal should be gone
		expect(screen.queryByTestId("modal-overlay")).not.toBeInTheDocument();
	});

	it("modal can be dismissed with Escape key", async () => {
		const user = userEvent.setup();
		render(<Editor />);

		// Open modal
		const buttons = screen.getAllByRole("button");
		const aiPromptButton = buttons.find((btn) =>
			btn.textContent?.includes("AI Prompt"),
		);
		if (!aiPromptButton) throw new Error("AI Prompt button not found");

		await user.click(aiPromptButton);

		// Modal should be visible
		expect(screen.getByTestId("modal-overlay")).toBeInTheDocument();

		// Press Escape
		await user.keyboard("{Escape}");

		// Modal should be gone
		expect(screen.queryByTestId("modal-overlay")).not.toBeInTheDocument();
	});

	describe("Share button", () => {
		it("renders Share button in Editor header", () => {
			render(<Editor />);
			const buttons = screen.getAllByRole("button");
			const shareButton = buttons.find((btn) =>
				btn.textContent?.includes("Share"),
			);
			expect(shareButton).toBeInTheDocument();
		});
	});
});
