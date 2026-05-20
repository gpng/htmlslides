import Editor from "@/components/Editor";
import Presentation from "@/components/Presentation";
import { loadContent, saveContent } from "@/utils/storage";
import { decodeFromHash } from "@/utils/url-codec";
import { useCallback, useEffect, useState } from "react";

type Mode = "editor" | "presentation";

export default function App() {
	const [mode, setMode] = useState<Mode>("editor");
	const [presentHtml, setPresentHtml] = useState("");
	const [initialContent, setInitialContent] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	// Check for hash on mount and decode if present
	useEffect(() => {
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

	const handlePresent = useCallback(() => {
		const html = loadContent() ?? "";
		if (!html.trim()) return;
		setPresentHtml(html);
		setMode("presentation");
		document.documentElement.requestFullscreen?.();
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

	if (isLoading) {
		return null;
	}

	if (mode === "presentation") {
		return <Presentation html={presentHtml} onExit={handleExit} />;
	}

	return <Editor onPresent={handlePresent} initialContent={initialContent} />;
}
