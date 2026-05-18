# Slide Editor — Tasks

**Plan:** specs/plans/00-slide-editor-plan.md

---

## Convention

### Task naming

`[ID] [P?] Description`

- `[P]` marks tasks that can run in parallel with other `[P]` tasks in the same phase
- Tasks within a phase are blocked by the completion of all tasks in the previous phase
- Tests must be written and confirmed failing (red) before the corresponding implementation tasks begin

---

## Phase 1 — Project scaffolding

- [ ] 1.1 Initialize Vite + React + TypeScript project with pnpm
- [ ] 1.2 Configure Tailwind CSS v4
- [ ] 1.3 Configure Biome (formatter/linter) + Husky + lint-staged
- [ ] 1.4 Configure Vitest + Testing Library + jsdom
- [ ] 1.5 Configure `@/` path alias in `tsconfig.json` and `vite.config.ts`
- [ ] 1.6 Verify: `pnpm dev`, `pnpm build`, `pnpm typecheck`, `pnpm test`, `pnpm lint` all pass

---

## Phase 2 — Slide parsing utility

- [ ] 2.1 Write tests for `parseSlides` — confirm failing
  - Extracts `<section>` elements as individual slides
  - Returns preamble (non-section top-level content: `<style>`, `<link>`)
  - Empty input returns empty array
  - HTML with no `<section>` returns single slide with all content
  - Multiple `<section>` elements return multiple slides
- [ ] 2.2 Implement `src/utils/parse-slides.ts`
- [ ] 2.3 Verify: `pnpm test` and `pnpm typecheck` pass

---

## Phase 3 — Persistence utility

- [ ] 3.1 Write tests for `saveContent` and `loadContent` — confirm failing
  - `saveContent` stores HTML string at key `slide-editor-content`
  - `loadContent` returns stored string or null
  - `saveContent` catches `QuotaExceededError` and throws descriptive error
- [ ] 3.2 Implement `src/utils/storage.ts`
- [ ] 3.3 Verify: `pnpm test` and `pnpm typecheck` pass

---

## Phase 4 — Editor component

- [ ] 4.1 Write tests for Editor component — confirm failing
  - Renders textarea and preview panel
  - Loads saved content from localStorage on mount
  - Shows placeholder when no saved content exists
  - Updates preview when textarea content changes
  - Auto-saves to localStorage on change (debounced)
- [ ] 4.2 Implement `src/components/Editor.tsx`
  - Left panel: `<textarea>` for HTML input
  - Right panel: live preview (iframe-based for style isolation)
  - Debounced save (300ms)
  - Load from localStorage on mount
- [ ] 4.3 Wire Editor into `src/App.tsx` as default view
- [ ] 4.4 Verify: `pnpm test` and `pnpm typecheck` pass
- [ ] 4.5 Manual verification: dev server shows editor, preview updates, content persists across reload

---

## Phase 5 — Presentation mode

- [ ] 5.1 Write tests for Presentation component — confirm failing
  - Renders single slide at a time
  - Navigates forward/backward with keyboard arrows
  - Does not navigate past first/last slide
  - Injects preamble styles into presentation container
- [ ] 5.2 Implement `src/components/Presentation.tsx`
  - 16:9 aspect ratio container, scaled to fill viewport
  - Keyboard navigation (ArrowLeft, ArrowRight, Escape)
  - Click navigation (left/right regions)
  - Touch swipe navigation
  - Fullscreen API integration
  - Preamble injection for fonts/styles
- [ ] 5.3 Add "Present" button to Editor, wire mode switching in App.tsx
- [ ] 5.4 Handle fullscreen exit → return to editor mode
- [ ] 5.5 Verify: `pnpm test` and `pnpm typecheck` pass
- [ ] 5.6 Manual verification: presentation enters fullscreen, navigation works, fonts load, exit returns to editor

---

## Phase 6 — Iframe sandboxing & error handling

- [ ] 6.1 [P] Add `sandbox` attribute processing to iframe elements in rendered slides
- [ ] 6.2 [P] Add storage-full error UI (banner/toast when save fails)
- [ ] 6.3 Verify: `pnpm test` and `pnpm typecheck` pass
- [ ] 6.4 Manual verification: iframe embeds work sandboxed, storage full error displays

---

## Phase 7 — Final verification

- [ ] 7.1 Run drift detection: compare implementation against spec
- [ ] 7.2 Full manual test: paste complex HTML with SVG + iframes + Google Fonts, present, navigate, reload
- [ ] 7.3 `pnpm build` succeeds (production build)
