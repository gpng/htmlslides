const STORAGE_KEY = "slide-editor-content";

export function saveContent(html: string): void {
	try {
		localStorage.setItem(STORAGE_KEY, html);
	} catch (e) {
		if (e instanceof DOMException && e.name === "QuotaExceededError") {
			throw new Error("Storage is full. Unable to save content.");
		}
		throw e;
	}
}

export function loadContent(): string | null {
	return localStorage.getItem(STORAGE_KEY);
}
