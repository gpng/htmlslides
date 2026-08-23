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
		// biome-ignore lint/suspicious/noExplicitAny: plugin shape varies
		plugins?: any[];
	}

	class Reveal {
		constructor(element: HTMLElement, options?: RevealOptions);
		initialize(): Promise<void>;
		destroy(): void;
		slide(indexh: number, indexv?: number): void;
		getPlugin(id: string): { open?: () => void } | undefined;
	}

	export default Reveal;
}

declare module "reveal.js/dist/reveal.css";
declare module "reveal.js/plugin/notes/notes.esm.js" {
	// biome-ignore lint/suspicious/noExplicitAny: plugin factory shape
	const Notes: any;
	export default Notes;
}
