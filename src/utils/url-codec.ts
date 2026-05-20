/**
 * Decode slide HTML from a URL hash using gzip decompression + base64url decoding
 * @param hash - The hash string (with or without leading #)
 * @returns Decoded HTML string, or null if decoding fails
 */
export async function decodeFromHash(hash: string): Promise<string | null> {
	try {
		// Strip leading # if present
		const encoded = hash.startsWith("#") ? hash.slice(1) : hash;
		if (!encoded) {
			return null;
		}

		// Convert base64url to base64
		// Replace - with +, _ with /, and re-pad with =
		let base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
		// Add padding
		const padding = (4 - (base64.length % 4)) % 4;
		base64 += "=".repeat(padding);
		// Decode base64 to bytes
		const binaryString = atob(base64);
		const bytes = new Uint8Array(binaryString.length);
		for (let i = 0; i < binaryString.length; i++) {
			bytes[i] = binaryString.charCodeAt(i);
		}
		// Decompress using gzip
		const decompressed = await decompressGzip(bytes);

		// Convert back to string
		const decoder = new TextDecoder();
		return decoder.decode(decompressed);
	} catch (err) {
		console.error("decodeFromHash failed:", err);
		return null;
	}
}

/**
 * Encode slide HTML to a URL hash using gzip compression + base64url encoding
 * @param html - The HTML string to encode
 * @returns Encoded string suitable for URL hash (without # prefix)
 */
export async function encodeToHash(html: string): Promise<string> {
	// Encode string to bytes
	const encoder = new TextEncoder();
	const bytes = encoder.encode(html);

	// Compress using gzip
	const compressed = await compressGzip(bytes);

	// Convert to base64
	let binary = "";
	for (let i = 0; i < compressed.length; i++) {
		const byte = compressed[i];
		if (byte !== undefined) {
			binary += String.fromCharCode(byte);
		}
	}
	const base64 = btoa(binary);

	// Convert to base64url (no padding)
	const base64url = base64
		.replace(/\+/g, "-")
		.replace(/\//g, "_")
		.replace(/=/g, "");

	return base64url;
}

/**
 * Helper to compress data using native gzip CompressionStream
 */
async function compressGzip(data: Uint8Array): Promise<Uint8Array> {
	const cs = new CompressionStream("gzip");
	const writer = cs.writable.getWriter();
	writer.write(new Uint8Array(data));
	writer.close();
	const buffer = await new Response(cs.readable).arrayBuffer();
	return new Uint8Array(buffer);
}

/**
 * Helper to decompress data using native gzip DecompressionStream
 */
async function decompressGzip(data: Uint8Array): Promise<Uint8Array> {
	return new Promise((resolve, reject) => {
		const ds = new DecompressionStream("gzip");
		const writer = ds.writable.getWriter();
		writer.write(new Uint8Array(data));
		writer.close().catch(reject);
		new Response(ds.readable)
			.arrayBuffer()
			.then((buffer) => resolve(new Uint8Array(buffer)))
			.catch(reject);
	});
}
