import { PROMPT_TEMPLATE } from "@/utils/prompt-template";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PromptTemplateModal from "./PromptTemplateModal";

// Mock the clipboard utility
vi.mock("@/utils/clipboard", () => ({
	copyToClipboard: vi.fn(),
}));

import { copyToClipboard } from "@/utils/clipboard";

describe("PromptTemplateModal", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	afterEach(() => {
		// Clean up: unmount all modals
		const overlays = screen.queryAllByTestId("modal-overlay");
		for (const overlay of overlays) {
			overlay.remove();
		}
	});

	it("renders nothing when open={false}", () => {
		const { container } = render(
			<PromptTemplateModal open={false} onClose={vi.fn()} />,
		);
		// Modal should not be in the document
		expect(
			container.querySelector('[data-testid="modal-overlay"]'),
		).not.toBeInTheDocument();
	});

	it("renders template content when open={true}", () => {
		render(<PromptTemplateModal open={true} onClose={vi.fn()} />);
		// Modal overlay should exist
		expect(screen.getByTestId("modal-overlay")).toBeInTheDocument();
		// Template content should be visible
		expect(screen.getByText(/AI Prompt Template/i)).toBeInTheDocument();
		// Template text should contain expected content (check first 50 chars to avoid newline issues)
		const templateContent = screen.getByTestId("template-content");
		expect(templateContent).toBeInTheDocument();
		expect(templateContent.textContent).toContain("Slide Generation Prompt");
	});

	it("calls onClose on backdrop click", async () => {
		const onClose = vi.fn();
		render(<PromptTemplateModal open={true} onClose={onClose} />);
		const backdrop = screen.getByTestId("modal-overlay");
		await userEvent.click(backdrop);
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("calls onClose on Escape key", async () => {
		const onClose = vi.fn();
		const user = userEvent.setup();
		render(<PromptTemplateModal open={true} onClose={onClose} />);
		await user.keyboard("{Escape}");
		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("copy button triggers clipboard write and shows 'Copied!' feedback", async () => {
		const user = userEvent.setup({ delay: null });
		vi.mocked(copyToClipboard).mockResolvedValue(true);

		render(<PromptTemplateModal open={true} onClose={vi.fn()} />);

		const buttons = screen.getAllByRole("button");
		const copyButton = buttons.find((btn) =>
			btn.textContent?.includes("Copy to Clipboard"),
		);

		if (!copyButton) throw new Error("Copy button not found");

		// Click the button
		await user.click(copyButton);

		// Verify clipboard was called with template content
		expect(copyToClipboard).toHaveBeenCalledWith(PROMPT_TEMPLATE);
		expect(copyToClipboard).toHaveBeenCalledTimes(1);

		// Check for "Copied!" feedback
		await waitFor(() => {
			expect(copyButton).toHaveTextContent("Copied!");
		});

		// Wait for it to revert after 2 seconds (use real timers)
		await waitFor(
			() => {
				expect(copyButton).toHaveTextContent("Copy to Clipboard");
			},
			{ timeout: 3000 },
		);
	});

	it("shows 'Copy failed' on clipboard failure", async () => {
		const user = userEvent.setup({ delay: null });
		vi.mocked(copyToClipboard).mockResolvedValue(false);

		render(<PromptTemplateModal open={true} onClose={vi.fn()} />);

		const buttons = screen.getAllByRole("button");
		const copyButton = buttons.find((btn) =>
			btn.textContent?.includes("Copy to Clipboard"),
		);

		if (!copyButton) throw new Error("Copy button not found");

		await user.click(copyButton);

		// Check for "Copy failed" feedback
		await waitFor(() => {
			expect(copyButton).toHaveTextContent("Copy failed");
		});

		// Wait for it to revert after 2 seconds (use real timers)
		await waitFor(
			() => {
				expect(copyButton).toHaveTextContent("Copy to Clipboard");
			},
			{ timeout: 3000 },
		);
	});

	it("calls onClose when close button is clicked", async () => {
		const user = userEvent.setup();
		const onClose = vi.fn();

		render(<PromptTemplateModal open={true} onClose={onClose} />);

		const buttons = screen.getAllByRole("button");
		const closeButton = buttons.find((btn) => btn.textContent === "×");

		if (!closeButton) throw new Error("Close button not found");

		await user.click(closeButton);

		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("does not render when open transitions from true to false", async () => {
		const onClose = vi.fn();

		const { rerender } = render(
			<PromptTemplateModal open={true} onClose={onClose} />,
		);

		// Modal should be mounted
		expect(screen.getByTestId("modal-overlay")).toBeInTheDocument();

		// Change to closed
		rerender(<PromptTemplateModal open={false} onClose={onClose} />);

		// Modal should no longer be in document
		expect(screen.queryByTestId("modal-overlay")).not.toBeInTheDocument();
	});
});
