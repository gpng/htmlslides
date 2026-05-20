import { copyToClipboard } from "@/utils/clipboard";
import { PROMPT_TEMPLATE } from "@/utils/prompt-template";
import { useEffect, useState } from "react";

interface PromptTemplateModalProps {
	open: boolean;
	onClose: () => void;
}

export default function PromptTemplateModal({
	open,
	onClose,
}: PromptTemplateModalProps) {
	const [buttonText, setButtonText] = useState("Copy to Clipboard");

	// Handle Escape key
	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				onClose();
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, onClose]);

	// Handle backdrop click - only if clicking on the overlay itself, not content
	const handleBackdropClick = (
		e: React.MouseEvent<HTMLDivElement, MouseEvent>,
	) => {
		if (e.target === e.currentTarget) {
			onClose();
		}
	};

	// Handle backdrop keyboard - Escape is handled globally via useEffect
	const handleBackdropKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
		// Only respond to Escape here (though it's also handled by useEffect)
		// This satisfies the a11y rule about onClick needing a keyboard counterpart
		if (e.key === "Escape") {
			onClose();
		}
	};

	// Handle copy button click
	const handleCopy = async () => {
		const success = await copyToClipboard(PROMPT_TEMPLATE);
		setButtonText(success ? "Copied!" : "Copy failed");
		setTimeout(() => setButtonText("Copy to Clipboard"), 2000);
	};

	// Return null when closed (unmounted, not hidden)
	if (!open) {
		return null;
	}

	return (
		<div
			data-testid="modal-overlay"
			className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
			onClick={handleBackdropClick}
			onKeyDown={handleBackdropKeyDown}
		>
			<div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] flex flex-col">
				{/* Header */}
				<div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
					<h2 className="text-lg font-semibold text-gray-900">
						AI Prompt Template
					</h2>
					<button
						type="button"
						onClick={onClose}
						className="text-2xl leading-none text-gray-500 hover:text-gray-700 font-light"
						aria-label="Close modal"
					>
						×
					</button>
				</div>

				{/* Content */}
				<div className="flex-1 overflow-y-auto px-6 py-4">
					<pre
						data-testid="template-content"
						className="text-sm leading-relaxed text-gray-800 whitespace-pre-wrap break-words font-mono bg-gray-50 p-4 rounded border border-gray-200"
					>
						{PROMPT_TEMPLATE}
					</pre>
				</div>

				{/* Footer */}
				<div className="px-6 py-4 border-t border-gray-200 flex justify-end">
					<button
						type="button"
						onClick={handleCopy}
						className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
					>
						{buttonText}
					</button>
				</div>
			</div>
		</div>
	);
}
