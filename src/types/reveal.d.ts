declare module "reveal.js" {
	interface RevealOptions {
		embedded?: boolean;
		hash?: boolean;
		controls?: boolean;
		progress?: boolean;
		center?: boolean;
		transition?: string;
		keyboard?: boolean;
		touch?: boolean;
		width?: number;
		height?: number;
		margin?: number;
		minScale?: number;
		maxScale?: number;
	}

	class Reveal {
		constructor(element: HTMLElement, options?: RevealOptions);
		initialize(): Promise<void>;
		destroy(): void;
		slide(indexh: number, indexv?: number): void;
	}

	export default Reveal;
}

declare module "reveal.js/dist/reveal.css";
