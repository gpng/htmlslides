# URL Sharing — Tasks

**Plan:** specs/plans/02-url-sharing-plan.md
**Specs:** specs/features/url-sharing.md, specs/features/prompt-template.md

---

## Convention

### Task naming

`[ID] [P?] Description`

- `[P]` marks tasks that can run in parallel with other `[P]` tasks in the same phase
- Tasks within a phase are blocked by the completion of all tasks in the previous phase
- Tests must be written and confirmed failing (red) before the corresponding implementation tasks begin

---

## Phase 1 — URL codec utility

- [ ] 1.1 [P] Write tests for `decodeFromHash` — confirm failing
  - Valid gzip+base64url input → returns decoded string
  - Input with leading `#` → strips and decodes
  - Empty string → returns null
  - Invalid base64 → returns null (no throw)
  - Invalid gzip data → returns null (no throw)
  - Follow patterns in `src/utils/storage.test.ts`
- [ ] 1.2 [P] Write tests for `encodeToHash` — confirm failing
  - HTML string → returns base64url string (no `#` prefix, no padding chars)
  - Output contains only `[A-Za-z0-9_-]` characters
  - Round-trip: `decodeFromHash(await encodeToHash(html))` === html
- [ ] 1.3 Implement `src/utils/url-codec.ts`
  - `decodeFromHash` and `encodeToHash` as specified in plan Area 1
  - Critical: fire-and-forget writer pattern (no await on write/close)
  - Depends on 1.1 and 1.2
- [ ] 1.4 Verify: `pnpm typecheck` and `pnpm test` pass

---

## Phase 2 — App integration (hash detection on load)

- [ ] 2.1 Write tests for App hash loading — confirm failing
  - App renders Editor when no hash present (existing behaviour preserved)
  - App decodes hash and passes content to Editor when hash present
  - App clears hash from URL after successful decode
  - App renders normally when hash decode fails (invalid data)
  - Follow patterns in `src/App.test.tsx`
- [ ] 2.2 Implement App.tsx changes
  - Add `initialContent` state, `isLoading` state
  - `useEffect` on mount: decode hash → save to localStorage → pass to Editor
  - `try/finally` to guarantee `isLoading` resolves
  - Clear hash via `history.replaceState`
  - Add `initialContent` prop to Editor component
  - Depends on 2.1
- [ ] 2.3 Update Editor to accept `initialContent` prop
  - Add to `EditorProps` interface: `initialContent?: string | null`
  - State init: `initialContent ?? loadContent() ?? PLACEHOLDER_HTML`
- [ ] 2.4 Verify: `pnpm typecheck` and `pnpm test` pass

---

## Phase 3 — Share button

- [ ] 3.1 Write tests for Share button — confirm failing
  - "Share" button renders in Editor header
  - Clicking Share calls `encodeToHash` and `copyToClipboard` with full URL
  - Button text changes to "Copied!" on success (reverts after 2s)
  - Button text changes to "Copy failed" on clipboard failure
  - Button text changes to "Too large" when HTML exceeds 150KB
  - Follow patterns in `src/components/Editor.test.tsx`
- [ ] 3.2 Implement Share button in Editor
  - Add `shareButtonText` state
  - Size check (150KB threshold)
  - Encode → build URL → copy to clipboard
  - Feedback states with 2s timeout
  - Depends on 3.1
- [ ] 3.3 Verify: `pnpm typecheck` and `pnpm test` pass

---

## Phase 4 — Prompt template update

- [ ] 4.1 Update `src/utils/prompt-template.ts`
  - Convert `PROMPT_TEMPLATE` constant to `getPromptTemplate(origin: string): string` function
  - Interpolate `origin` into URL sharing section (dynamic domain)
  - Update import site in modal component to call `getPromptTemplate(window.location.origin)`
  - Append "Sharing via URL" section covering all points from `specs/features/prompt-template.md` → "URL sharing":
    - Explain shareable URL opens editor with slides pre-loaded
    - Encoding method (gzip → base64url)
    - URL format using interpolated origin
    - Shell heredoc command
    - Instruct AI to output URL after generating slides
    - Size constraint note (150KB)
- [ ] 4.2 Update prompt template tests
  - Verify `getPromptTemplate` returns string containing URL sharing instructions
  - Verify origin is interpolated into output (pass test origin, assert it appears in result)
  - Update any existing tests that import `PROMPT_TEMPLATE` constant
- [ ] 4.3 Verify: `pnpm typecheck` and `pnpm test` pass

---

## Phase 5 — Final verification

- [ ] 5.1 Run drift detection: compare implementation against spec
- [ ] 5.2 Manual smoke test: encode via shell → open URL → verify slides load
- [ ] 5.3 Manual smoke test: load slides → click Share → open URL in new tab → verify round-trip
