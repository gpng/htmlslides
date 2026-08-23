import PromptTemplateModal from "@/components/PromptTemplateModal";
import SlideList from "@/components/SlideList";
import { copyToClipboard } from "@/utils/clipboard";
import { PLACEHOLDER_HTML } from "@/utils/placeholder";
import { loadContent, saveContent } from "@/utils/storage";
import { encodeToHash } from "@/utils/url-codec";
import { useCallback, useEffect, useRef, useState } from "react";

interface EditorProps {
	onPresent?: (html: string, presenterMode: boolean) => void;
	initialContent?: string | null;
}

export default function Editor({ onPresent, initialContent }: EditorProps) {
	const [html, setHtml] = useState(
		() => initialContent || loadContent() || PLACEHOLDER_HTML,
	);
	const [shareButtonText, setShareButtonText] = useState("Share");
	const [error, setError] = useState<string | null>(null);
	const [showPrompt, setShowPrompt] = useState(false);
	const saveTimeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
	const [leftWidth, setLeftWidth] = useState(() => {
		const saved = localStorage.getItem("editor-panel-width");
		return saved ? Number(saved) : 50;
	});
	const isDragging = useRef(false);
	const containerRef = useRef<HTMLDivElement>(null);

	const handleMouseDown = useCallback(() => {
		isDragging.current = true;
		document.body.style.cursor = "col-resize";
		document.body.style.userSelect = "none";
	}, []);

	useEffect(() => {
		localStorage.setItem("editor-panel-width", String(leftWidth));
	}, [leftWidth]);

	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			if (!isDragging.current || !containerRef.current) return;
			const rect = containerRef.current.getBoundingClientRect();
			const pct = ((e.clientX - rect.left) / rect.width) * 100;
			setLeftWidth(Math.min(Math.max(pct, 20), 80));
		};
		const handleMouseUp = () => {
			if (isDragging.current) {
				isDragging.current = false;
				document.body.style.cursor = "";
				document.body.style.userSelect = "";
			}
		};
		document.addEventListener("mousemove", handleMouseMove);
		document.addEventListener("mouseup", handleMouseUp);
		return () => {
			document.removeEventListener("mousemove", handleMouseMove);
			document.removeEventListener("mouseup", handleMouseUp);
		};
	}, []);

	const handleShare = async () => {
		if (new Blob([html]).size > 150_000) {
			setShareButtonText("Too large");
			setTimeout(() => setShareButtonText("Share"), 2000);
			return;
		}

		try {
			const encoded = await encodeToHash(html);
			const url = `${window.location.origin}${window.location.pathname}#${encoded}`;
			await copyToClipboard(url);
			setShareButtonText("Copied!");
			setTimeout(() => setShareButtonText("Share"), 2000);
		} catch {
			setShareButtonText("Copy failed");
			setTimeout(() => setShareButtonText("Share"), 2000);
		}
	};

	useEffect(() => {
		return () => {
			if (saveTimeoutRef.current) {
				clearTimeout(saveTimeoutRef.current);
			}
		};
	}, []);

	const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		const value = e.target.value;
		setHtml(value);
		setError(null);

		if (saveTimeoutRef.current) {
			clearTimeout(saveTimeoutRef.current);
		}
		saveTimeoutRef.current = setTimeout(() => {
			try {
				saveContent(value);
			} catch (err) {
				setError(
					err instanceof Error ? err.message : "Failed to save content.",
				);
			}
		}, 300);
	};

	return (
		<div className="flex flex-col h-screen">
			<header className="flex items-center justify-between px-4 py-2 border-b border-gray-700 bg-gray-900">
				<h1 className="text-sm font-medium text-gray-300">Slide Editor</h1>
				<div className="flex gap-2">
					<button
						type="button"
						onClick={() => setShowPrompt(true)}
						className="px-3 py-1 text-sm bg-gray-700 text-gray-200 rounded hover:bg-gray-600 transition-colors"
					>
						AI Prompt
					</button>
					<button
						type="button"
						onClick={handleShare}
						className="px-3 py-1 text-sm bg-gray-700 text-gray-200 rounded hover:bg-gray-600 transition-colors"
					>
						{shareButtonText}
					</button>
					{onPresent && (
						<>
							<button
								type="button"
								onClick={() => onPresent(html, true)}
								className="px-3 py-1 text-sm bg-gray-700 text-gray-200 rounded hover:bg-gray-600 transition-colors"
							>
								Presenter View
							</button>
							<button
								type="button"
								onClick={() => onPresent(html, false)}
								className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-500"
							>
								Present
							</button>
						</>
					)}
				</div>
			</header>
			{error && (
				<div
					className="px-4 py-2 bg-red-900 text-red-200 text-sm"
					data-testid="error-banner"
				>
					{error}
				</div>
			)}
			<div ref={containerRef} className="flex flex-1 min-h-0">
				<div className="flex flex-col" style={{ width: `${leftWidth}%` }}>
					<textarea
						data-testid="html-editor"
						className="flex-1 resize-none p-4 font-mono text-sm bg-gray-900 text-gray-100 outline-none"
						value={html}
						onChange={handleChange}
						placeholder="Paste your HTML here..."
					/>
				</div>
				<div
					onMouseDown={handleMouseDown}
					className="w-1 cursor-col-resize bg-gray-700 hover:bg-blue-500 transition-colors"
				/>
				<div
					className="flex-1 border-l border-gray-700 bg-gray-800 min-w-0"
					data-testid="preview-panel"
				>
					<SlideList html={html} />
				</div>
			</div>
			<PromptTemplateModal
				open={showPrompt}
				onClose={() => setShowPrompt(false)}
			/>
		</div>
	);
}
