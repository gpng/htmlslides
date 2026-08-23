import Editor from "@/components/Editor";
import Presentation from "@/components/Presentation";
import SlidePreview from "@/components/SlidePreview";
import { loadContent, saveContent } from "@/utils/storage";
import { decodeFromHash } from "@/utils/url-codec";
import { useCallback, useEffect, useState } from "react";

type Mode = "editor" | "presentation";

// reveal.js's Notes plugin opens hidden iframes pointed at this same URL
// with a `receiver` query flag to render a controllable, read-only copy of
// the deck inside the speaker view popup. Render just the deck for those.
const isReceiverWindow = new URLSearchParams(window.location.search).has(
	"receiver",
);

export default function App() {
	const [mode, setMode] = useState<Mode>("editor");
	const [presentHtml, setPresentHtml] = useState("");
	const [presenterMode, setPresenterMode] = useState(false);
	const [initialContent, setInitialContent] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(!isReceiverWindow);

	// Check for hash on mount and decode if present
	useEffect(() => {
		if (isReceiverWindow) return;
		const handleHashLoad = async () => {
			try {
				const hash = window.location.hash;
				if (hash) {
					const decoded = await decodeFromHash(hash);
					if (decoded) {
						// Save decoded content to localStorage
						saveContent(decoded);
						// Set as initial content
						setInitialContent(decoded);
						// Clear hash from URL
						window.history.replaceState(null, "", window.location.pathname);
					}
				}
			} finally {
				setIsLoading(false);
			}
		};

		handleHashLoad();
	}, []);

	const handlePresent = useCallback((html: string, presenter: boolean) => {
		if (!html.trim()) return;
		setPresentHtml(html);
		setPresenterMode(presenter);
		setMode("presentation");
		if (!presenter) {
			document.documentElement.requestFullscreen?.();
		}
	}, []);

	const handleExit = useCallback(() => {
		setMode("editor");
		if (document.fullscreenElement) {
			document.exitFullscreen();
		}
	}, []);

	useEffect(() => {
		const onFullscreenChange = () => {
			if (!document.fullscreenElement && mode === "presentation") {
				setMode("editor");
			}
		};
		document.addEventListener("fullscreenchange", onFullscreenChange);
		return () =>
			document.removeEventListener("fullscreenchange", onFullscreenChange);
	}, [mode]);

	if (isReceiverWindow) {
		return (
			<div className="fixed inset-0 bg-white">
				<SlidePreview html={loadContent() || ""} embedded={false} />
			</div>
		);
	}

	if (isLoading) {
		return null;
	}

	if (mode === "presentation") {
		return (
			<Presentation
				html={presentHtml}
				onExit={handleExit}
				presenterMode={presenterMode}
			/>
		);
	}

	return <Editor onPresent={handlePresent} initialContent={initialContent} />;
}
