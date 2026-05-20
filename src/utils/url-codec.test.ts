import { describe, expect, it } from "vitest";
import { decodeFromHash, encodeToHash } from "./url-codec";

describe("url-codec", () => {
	describe("decodeFromHash", () => {
		it("decodes valid gzip+base64url input to string", async () => {
			const html = "<section><h1>Hello</h1></section>";
			const encoded = await encodeToHash(html);
			const decoded = await decodeFromHash(encoded);
			expect(decoded).toBe(html);
		});

		it("strips leading # and decodes correctly", async () => {
			const html = "<section><h1>Test</h1></section>";
			const encoded = await encodeToHash(html);
			const withHash = `#${encoded}`;
			const decoded = await decodeFromHash(withHash);
			expect(decoded).toBe(html);
		});

		it("returns null for empty string", async () => {
			const decoded = await decodeFromHash("");
			expect(decoded).toBeNull();
		});

		it("returns null for invalid base64", async () => {
			const decoded = await decodeFromHash("!!!invalidbase64");
			expect(decoded).toBeNull();
		});

		it("returns null for invalid gzip data (valid base64 but not gzip)", async () => {
			// "SGVsbG8=" is valid base64 but not gzip — should gracefully return null
			const result = await decodeFromHash("SGVsbG8=");
			expect(result).toBeNull();
		});
	});

	describe("encodeToHash", () => {
		it("encodes HTML string to base64url", async () => {
			const html = "<section><h1>Hello</h1></section>";
			const encoded = await encodeToHash(html);
			expect(typeof encoded).toBe("string");
			expect(encoded.length).toBeGreaterThan(0);
		});

		it("output contains only base64url characters", async () => {
			const html = "<section><h1>Hello</h1></section>";
			const encoded = await encodeToHash(html);
			// base64url uses A-Z, a-z, 0-9, -, _, and no padding (=)
			expect(/^[A-Za-z0-9_-]+$/.test(encoded)).toBe(true);
		});

		it("round-trip: decode(encode(html)) === html", async () => {
			const html = "<section><h1>Round trip test</h1></section>";
			const encoded = await encodeToHash(html);
			const decoded = await decodeFromHash(encoded);
			expect(decoded).toBe(html);
		});

		it("encodes empty string", async () => {
			const encoded = await encodeToHash("");
			expect(typeof encoded).toBe("string");
		});

		it("encodes large HTML", async () => {
			const largeHtml = "<section>".repeat(1000) + "</section>".repeat(1000);
			const encoded = await encodeToHash(largeHtml);
			const decoded = await decodeFromHash(encoded);
			expect(decoded).toBe(largeHtml);
		});
	});
});
