import Editor from "@/components/Editor";
import Presentation from "@/components/Presentation";
import { loadContent } from "@/utils/storage";
import { useCallback, useEffect, useState } from "react";

type Mode = "editor" | "presentation";

export default function App() {
	const [mode, setMode] = useState<Mode>("editor");
	const [presentHtml, setPresentHtml] = useState("");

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

	if (mode === "presentation") {
		return <Presentation html={presentHtml} onExit={handleExit} />;
	}

	return <Editor onPresent={handlePresent} />;
}
