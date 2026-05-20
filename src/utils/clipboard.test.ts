import { afterEach, describe, expect, it, vi } from "vitest";
import { copyToClipboard } from "./clipboard";

describe("clipboard", () => {
	afterEach(() => {
		vi.clearAllMocks();
	});

	describe("copyToClipboard", () => {
		it("returns true when navigator.clipboard.writeText resolves", async () => {
			const writeTextMock = vi.fn().mockResolvedValue(undefined);
			Object.assign(navigator, {
				clipboard: { writeText: writeTextMock },
			});

			const result = await copyToClipboard("test text");

			expect(result).toBe(true);
			expect(writeTextMock).toHaveBeenCalledWith("test text");
		});

		it("falls back to document.execCommand('copy') when writeText rejects, returns true", async () => {
			const writeTextMock = vi
				.fn()
				.mockRejectedValue(new Error("Clipboard API failed"));
			const execCommandMock = vi.fn().mockReturnValue(true);

			Object.assign(navigator, {
				clipboard: { writeText: writeTextMock },
			});
			Object.assign(document, { execCommand: execCommandMock });

			const result = await copyToClipboard("fallback text");

			expect(result).toBe(true);
			expect(writeTextMock).toHaveBeenCalledWith("fallback text");
			expect(execCommandMock).toHaveBeenCalledWith("copy");
		});

		it("returns false when both methods fail", async () => {
			const writeTextMock = vi
				.fn()
				.mockRejectedValue(new Error("Clipboard API failed"));
			const execCommandMock = vi.fn().mockReturnValue(false);

			Object.assign(navigator, {
				clipboard: { writeText: writeTextMock },
			});
			Object.assign(document, { execCommand: execCommandMock });

			const result = await copyToClipboard("failed text");

			expect(result).toBe(false);
			expect(writeTextMock).toHaveBeenCalledWith("failed text");
			expect(execCommandMock).toHaveBeenCalledWith("copy");
		});
	});
});
