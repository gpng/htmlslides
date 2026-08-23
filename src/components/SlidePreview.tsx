import { parseSlides } from "@/utils/parse-slides";
import { useEffect, useRef } from "react";
import Reveal from "reveal.js";
import Notes from "reveal.js/plugin/notes/notes.esm.js";
import "reveal.js/dist/reveal.css";

interface SlidePreviewProps {
	html: string;
	startSlide?: number;
	embedded?: boolean;
	onExit?: () => void;
	openNotesOnReady?: boolean;
}

export default function SlidePreview({
	html,
	startSlide = 0,
	embedded = true,
	onExit,
	openNotesOnReady = false,
}: SlidePreviewProps) {
	const deckRef = useRef<HTMLDivElement>(null);
	const revealRef = useRef<Reveal | null>(null);

	useEffect(() => {
		if (!deckRef.current) return;

		const { slides, preamble } = parseSlides(html);
		if (slides.length === 0) return;

		const slidesContainer = deckRef.current.querySelector(".slides");
		if (!slidesContainer) return;

		slidesContainer.innerHTML = `<style>.reveal .slides section { text-align: left; height: 100%; }${preamble}</style>${slides.map((s) => `<section ${s.attributes}>${s.content}</section>`).join("")}`;

		if (revealRef.current) {
			revealRef.current.destroy();
			revealRef.current = null;
		}

		const deck = new Reveal(deckRef.current, {
			embedded,
			hash: false,
			controls: !embedded,
			progress: !embedded,
			center: false,
			transition: embedded ? "none" : "slide",
			width: 1280,
			height: 720,
			margin: 0,
			minScale: 0.2,
			maxScale: 2.0,
			plugins: embedded ? [] : [Notes],
		});

		let cancelled = false;

		deck.initialize().then(() => {
			if (cancelled) return;
			revealRef.current = deck;
			if (startSlide > 0) {
				deck.slide(startSlide);
			}
			if (openNotesOnReady) {
				deck.getPlugin("notes")?.open?.();
			}
		});

		return () => {
			cancelled = true;
			deck.destroy();
			revealRef.current = null;
		};
	}, [html, embedded, startSlide, openNotesOnReady]);

	useEffect(() => {
		if (!deckRef.current) return;
		const observer = new ResizeObserver(() => {
			(revealRef.current as unknown as { layout?: () => void })?.layout?.();
		});
		observer.observe(deckRef.current);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!onExit) return;
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onExit();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onExit]);

	return (
		<div
			ref={deckRef}
			className="reveal"
			style={{ width: "100%", height: "100%" }}
		>
			<div className="slides" />
		</div>
	);
}
