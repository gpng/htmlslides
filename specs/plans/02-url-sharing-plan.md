# URL Sharing — Implementation Plan

**Specs:**
- specs/features/url-sharing.md (primary — encoding format, user flows, edge cases)
- specs/features/prompt-template.md (secondary — "URL sharing" section under Template content)

---

## Context

- **Why**: Users generate slides via AI CLI tools (Claude Code, Codex, Gemini CLI). Currently the only input path is manual copy-paste. URL sharing lets AI tools output a clickable link that opens the editor with slides pre-loaded. It also enables deck sharing between users via URL — no backend required.
- **What's changing**: Adding a `url-codec` utility (gzip + base64url encode/decode using native browser APIs), hooking URL hash detection into App mount, and adding a "Share" button to the Editor header. No new dependencies. No backend. All client-side.

---

## Constitution check

| Article | Status | Notes |
|---|---|---|
| I — Test-First | Pass | Tests written before implementation for url-codec and integration |
| II — No Backend | Pass | Entirely client-side. Hash fragment never sent to server |
| III — Minimal Dependencies | Pass | Zero new dependencies — uses native CompressionStream/DecompressionStream |

---

## Technical approach

Use the browser's native `CompressionStream('gzip')` / `DecompressionStream('gzip')` APIs paired with base64url encoding to pack slide HTML into URL hash fragments. On page load, detect hash → decode → populate editor. On share, encode editor content → copy URL to clipboard. Validated in spike: 15KB HTML compresses to 4.3KB URL, round-trip is lossless, native APIs work without polyfills.

---

## Data model

No new persistent storage. Decoded content is saved to the existing localStorage key (`slide-editor-content`). URL hash is ephemeral — cleared after decode.

---

## Technical design

### Area 1 — URL codec utility (`src/utils/url-codec.ts`)

Two async functions:

**`decodeFromHash(hash: string): Promise<string | null>`**
- Input: raw `window.location.hash` (with or without leading `#`)
- Strip `#`, bail if empty → return `null`
- Convert base64url → base64: replace `-` → `+`, `_` → `/`, re-pad with `=`
- `atob()` → `Uint8Array`
- Decompress via `new DecompressionStream('gzip')`:
  - Do NOT await `writer.write()` / `writer.close()` (causes deadlock)
  - Fire-and-forget write, then consume via `new Response(ds.readable).arrayBuffer()`
- `TextDecoder.decode()` → return HTML string
- Wrap entire body in try/catch → return `null` on any failure

**`encodeToHash(html: string): Promise<string>`**
- Input: raw HTML string
- `TextEncoder.encode()` → `Uint8Array`
- Compress via `new CompressionStream('gzip')`:
  - Same fire-and-forget pattern as decode
  - `new Response(cs.readable).arrayBuffer()` → `Uint8Array`
- `String.fromCharCode(...bytes)` → `btoa()` → base64
- Convert base64 → base64url: replace `+` → `-`, `/` → `_`, strip trailing `=`
- Return encoded string (no `#` prefix)

**Critical implementation note**: Do NOT `await` the `writer.write()` or `writer.close()` calls. The writable side blocks if the readable side isn't being consumed. Use fire-and-forget writes, then consume readable via `Response`. This was validated in the spike — awaiting causes a deadlock in the browser.

### Area 2 — App integration (`src/App.tsx`)

On mount, before rendering Editor:
1. Read `window.location.hash`
2. If non-empty, call `decodeFromHash(hash)`
3. If decoded successfully:
   - Save to localStorage via existing `saveContent()`
   - Pass decoded HTML to Editor as `initialContent` prop
   - Clear hash: `history.replaceState(null, "", window.location.pathname)`
4. If decode fails or hash is empty, continue with normal flow (load from localStorage)

State additions:
- `initialContent: string | null` — passed to Editor when hash decode succeeds
- `isLoading: boolean` — gates render until async decode completes (returns `null` during load)

The `handleHashLoad` function must wrap its body in `try/finally` with `setIsLoading(false)` in the `finally` block to guarantee the app never gets stuck in a loading state.

### Area 3 — Editor changes (`src/components/Editor.tsx`)

**New prop**: `initialContent?: string | null`

**State initialization**: `useState(() => initialContent ?? loadContent() ?? PLACEHOLDER_HTML)`

**Share button** in header (between "AI Prompt" and "Present"):
- On click:
  1. Check HTML length. If > 150KB raw, show "Too large" for 2s, bail
  2. Call `encodeToHash(html)`
  3. Build URL: `${window.location.origin}${window.location.pathname}#${encoded}`
  4. Call existing `copyToClipboard(url)`
  5. On success: button text → "Copied!" for 2s
  6. On failure: button text → "Copy failed" for 2s
- State: `shareButtonText: string` — "Share" | "Copied!" | "Copy failed" | "Too large"
- Uses existing `copyToClipboard` from `src/utils/clipboard.ts`

### Area 4 — Prompt template update (`src/utils/prompt-template.ts`)

**Spec reference:** `specs/features/prompt-template.md` → "URL sharing" section under Template content.

**Breaking change:** Convert `PROMPT_TEMPLATE` from a `const string` export to a function:

```ts
export function getPromptTemplate(origin: string): string
```

- `origin` = `window.location.origin` (e.g. `https://htmlslides.com` or `http://localhost:5173`)
- Interpolate origin into the URL sharing section of the template
- Keep backward compat: export `PROMPT_TEMPLATE` as deprecated alias calling `getPromptTemplate(window.location.origin)` if needed, OR update all import sites (modal component only — one call site)

Append a "Sharing via URL" section to the template output. Must cover all points from the spec:

- Explain that AI can produce a shareable URL that opens the editor with slides pre-loaded
- Encoding method: gzip compress → base64url-encode (replace `+`→`-`, `/`→`_`, strip `=`)
- URL format: `${origin}/#<encoded-result>` (dynamic)
- Shell command: `cat << 'SLIDES' | gzip -9 | base64 | tr '+/' '-_' | tr -d '='`
- Instruct AI to output the shareable URL after generating slides
- Note size constraint: only encode if raw HTML is under 150KB

---

## Dependencies

| Dependency | Type | Status |
|---|---|---|
| CompressionStream / DecompressionStream | Browser API | Available in all modern browsers (Chrome 80+, Firefox 113+, Safari 16.4+) |
| copyToClipboard utility | Internal | Already exists at `src/utils/clipboard.ts` |

---

## Performance targets

| Concern | Spec target | Notes |
|---|---|---|
| Hash decode time | <500ms for 50KB compressed payloads | Native gzip decompression is fast |
| Encode time (Share) | <500ms for 150KB raw HTML | Native gzip compression |
| URL size | 15KB raw HTML → ~4.3KB URL | Validated in spike |

---

## Open technical questions

None. All validated in spike.
