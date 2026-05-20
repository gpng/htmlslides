# URL Sharing

## Context

Users generate slides using AI CLI tools (Claude Code, Codex, Gemini CLI, Claude Desktop). Currently, the only way to get AI-generated HTML into the editor is manual copy-paste. URL sharing enables a frictionless flow where AI tools compress the slide HTML into a URL that opens the editor with slides pre-loaded — no paste step required. It also enables users to share decks with others via a single link.

---

## Success criteria

- [ ] User can open a URL containing gzip+base64url-encoded HTML in the hash fragment and see slides rendered in the editor
- [ ] Decoded content from URL persists to localStorage on load
- [ ] URL hash is cleared after successful decode (browser back button does not re-trigger decode)
- [ ] User can generate a shareable URL from current editor content via a "Share" button
- [ ] Share button copies the generated URL to clipboard with visual feedback
- [ ] Round-trip fidelity: encode(html) → URL → decode → identical html
- [ ] No external dependencies — uses native CompressionStream/DecompressionStream and base64url only
- [ ] Slides up to 50KB raw HTML encode to URLs under 64KB (within safe browser limits)
- [ ] Invalid or corrupted hash data does not crash the app — falls back to normal editor load

---

## User flows

### Opening a shared URL

1. User receives or generates a URL with encoded slides in the hash fragment
2. User opens URL in browser
3. App decodes hash → decompresses gzip → renders HTML in editor with live preview
4. Hash is cleared from URL bar
5. Content is saved to localStorage (persists on refresh)

### Sharing current slides

1. User has slides loaded in editor
2. User clicks "Share" button in header
3. App compresses HTML → encodes to base64url → builds full URL
4. URL is copied to clipboard
5. Button shows "Copied!" feedback for 2 seconds

### AI CLI tool flow

1. User copies prompt template (which includes encoding instructions) into AI CLI tool
2. AI generates slide HTML
3. AI runs shell command: `cat <<'SLIDES' | gzip -9 | base64 | tr '+/' '-_' | tr -d '=' ... SLIDES`
4. AI outputs URL: `https://domain.com/#<encoded-result>`
5. User clicks/opens URL → slides load in editor

### Edge cases

**Corrupted hash data**
Trigger: Hash fragment contains invalid base64 or data that fails gzip decompression
Behaviour: App logs error to console, ignores hash, loads normally from localStorage (or empty state)

**Hash too long (exceeds browser URL limit)**
Trigger: Slide HTML is extremely large (>150KB raw), producing a URL beyond browser limits
Behaviour: Share button shows "Too large" feedback for 2 seconds. Encoding is not attempted beyond a size threshold.

**Empty hash**
Trigger: URL has `#` but nothing after it
Behaviour: App treats as no hash — loads from localStorage normally

**Clipboard write fails**
Trigger: Browser blocks clipboard access (permissions, non-HTTPS context)
Behaviour: Falls back to execCommand('copy'). If both fail, button shows "Copy failed" for 2 seconds

---

## UI states

| State | Trigger | Description |
|---|---|---|
| Normal editor | No hash in URL | Standard load from localStorage |
| Hash loading | URL has valid hash | Brief async decode, then editor renders with decoded content |
| Hash decode failed | Invalid/corrupted hash | Console error, falls back to normal editor load |
| Share idle | Default | "Share" button in header |
| Share success | User clicks Share, clipboard write succeeds | Button text shows "Copied!" for 2 seconds |
| Share failed | Clipboard write fails | Button text shows "Copy failed" for 2 seconds |
| Share too large | HTML exceeds size threshold | Button text shows "Too large" for 2 seconds |

---

## Data and constraints

### Data inputs

| Field | Type | Source | Constraints |
|---|---|---|---|
| URL hash fragment | String (base64url-encoded gzip) | Browser URL bar | Max ~64KB safe cross-browser |
| Editor HTML content | String (HTML) | Editor state | Limited by localStorage quota (~5-10MB) |

### Data outputs

| Field | Type | Destination | Notes |
|---|---|---|---|
| Decoded HTML | String | Editor state + localStorage | Saved on successful decode |
| Encoded URL | String | System clipboard | Full URL with hash fragment |

### Performance constraints

- Hash decode must complete in <500ms for payloads up to 50KB compressed
- Share button encoding must complete in <500ms for payloads up to 150KB raw HTML
- No visible loading state needed for typical decks (<20KB raw)

### Security and access constraints

- No data leaves the browser (encoding/decoding is entirely client-side)
- No server involvement — hash fragment is never sent to any server
- Clipboard access requires user gesture (button click)

### Dependencies

- Native `CompressionStream` / `DecompressionStream` API (supported in all modern browsers since 2023)
- Native `atob` / `btoa` for base64 conversion
- Existing `copyToClipboard` utility for clipboard access

---

## Encoding format

### Specification

| Component | Value |
|---|---|
| Compression | gzip (RFC 1952) |
| Binary encoding | base64url (RFC 4648 §5) — no padding |
| URL placement | Hash fragment (after `#`) |
| Delimiter/prefix | None — entire hash is the encoded payload |

### Encoding steps (producing a URL)

1. UTF-8 encode the HTML string to bytes
2. Compress bytes with gzip
3. Encode compressed bytes to base64
4. Convert base64 to base64url: replace `+` → `-`, `/` → `_`, strip trailing `=`
5. Append as URL hash: `https://domain.com/#<result>`

### Decoding steps (consuming a URL)

1. Read hash fragment, strip leading `#`
2. Convert base64url to base64: replace `-` → `+`, `_` → `/`, re-pad with `=`
3. Decode base64 to bytes via `atob`
4. Decompress gzip bytes to raw bytes
5. UTF-8 decode bytes to HTML string

### Shell equivalent (for AI tool prompt templates)

```bash
cat << 'SLIDES' | gzip -9 | base64 | tr '+/' '-_' | tr -d '='
<section>...</section>
SLIDES
```

---

## Out of scope

- Server-side URL shortening
- URL versioning or format migration
- Streaming decode for very large payloads
- Partial/incremental updates via URL
- Password-protecting shared URLs
- Analytics or tracking of shared URLs
- Fallback for browsers without CompressionStream (pre-2023)

---

## Open questions

None.
