import type { SlideEntry } from "@/utils/parse-slides";
import { useEffect, useRef } from "react";
import Reveal from "reveal.js";
import "reveal.js/dist/reveal.css";

interface SlideThumbnailProps {
	slide: SlideEntry;
	preamble: string;
	index: number;
}

export default function SlideThumbnail({
	slide,
	preamble,
	index,
}: SlideThumbnailProps) {
	const deckRef = useRef<HTMLDivElement>(null);
	const revealRef = useRef<Reveal | null>(null);

	useEffect(() => {
		if (!deckRef.current) return;

		const slidesContainer = deckRef.current.querySelector(".slides");
		if (!slidesContainer) return;

		slidesContainer.innerHTML = `<style>.reveal .slides section { text-align: left; height: 100%; }${preamble}</style><section ${slide.attributes}>${slide.content}</section>`;

		if (revealRef.current) {
			revealRef.current.destroy();
			revealRef.current = null;
		}

		const deck = new Reveal(deckRef.current, {
			embedded: true,
			hash: false,
			controls: false,
			progress: false,
			center: false,
			transition: "none",
			keyboard: false,
			touch: false,
			width: 1280,
			height: 720,
			margin: 0,
			minScale: 0.1,
			maxScale: 2.0,
		});

		deck.initialize().then(() => {
			revealRef.current = deck;
		});

		return () => {
			deck.destroy();
			revealRef.current = null;
		};
	}, [slide, preamble]);

	useEffect(() => {
		if (!deckRef.current) return;
		const observer = new ResizeObserver(() => {
			(revealRef.current as unknown as { layout?: () => void })?.layout?.();
		});
		observer.observe(deckRef.current);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			className="relative shrink-0 border border-gray-600 rounded shadow-sm overflow-hidden"
			style={{ aspectRatio: "16/9" }}
		>
			<div
				ref={deckRef}
				className="reveal"
				style={{ width: "100%", height: "100%" }}
			>
				<div className="slides" />
			</div>
			<div className="absolute bottom-1 right-2 text-xs text-gray-400 bg-gray-900/70 px-1.5 py-0.5 rounded">
				{index + 1}
			</div>
		</div>
	);
}
