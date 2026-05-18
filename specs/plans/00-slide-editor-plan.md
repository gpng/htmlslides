# Slide Editor — Implementation Plan

**Spec:** specs/features/slide-editor.md

---

## Context

- **Why**: User needs a personal webapp to create and present AI-generated slides. Content is authored externally by AI tools and pasted as HTML. No backend — all data lives in the browser.
- **What's changing**: Greenfield project. Building a Vite + React SPA with an HTML editor, live preview, localStorage persistence, and a fullscreen presentation mode.

---

## Constitution check

| Article | Status | Notes |
|---|---|---|
| I — Test-First | Pass | Will write tests before implementation |
| II — No Backend | Pass | localStorage only, no server |
| III — Minimal Dependencies | Pass | React + Vite + Tailwind + Vitest, no extras |

---

## Technical approach

Vite + React SPA. Single-page app with two modes: editor and presentation. Editor uses a plain `<textarea>` for HTML input with a live preview panel showing all slides stacked vertically as thumbnails. Both editor preview and presentation use reveal.js as the rendering engine (1280x720 canvas, auto-scaled) to guarantee identical output. Presentation mode uses the Fullscreen API. Content auto-saves to localStorage on change (debounced). Each `<section>` element in the HTML defines one slide.

---

## Data model

| Entity | Key fields | Notes |
|---|---|---|
| Slide content | `html: string` | Single localStorage key. Raw HTML string containing `<section>` elements |

---

## Technical design

### Project scaffolding

- `vite.config.ts` — React plugin, base config
- `src/main.tsx` — App entry
- `src/App.tsx` — Root component, mode switching (editor/presentation)
- `package.json` — React 19, Vite, Tailwind CSS v4, Vitest, Testing Library

### Editor (`src/components/Editor.tsx`)

- Left panel: `<textarea>` for raw HTML input
- Right panel: live preview of all slides as vertically stacked thumbnails (`SlideList` → `SlideThumbnail`)
- Each thumbnail is an embedded reveal.js instance (single slide, 1280x720, scaled to fit)
- Debounced auto-save to localStorage (300ms after last keystroke)
- On mount: load saved content from localStorage, or show placeholder example deck
- Error boundary around preview to catch rendering issues

### Slide parsing (`src/utils/parse-slides.ts`)

- Input: raw HTML string
- Output: array of HTML strings (one per `<section>`)
- Logic: parse HTML, extract top-level `<section>` elements as individual slides
- Non-`<section>` content at top level treated as preamble (styles, font imports) applied globally

### Shared slide renderer (`src/components/SlidePreview.tsx`)

- Single reveal.js-based component used by both editor thumbnails and presentation
- Configures reveal.js with 1280x720 canvas, auto-scales to container
- Injects base reset CSS (white background, left-aligned text) + user preamble
- Presentation mode: controls, progress bar, slide transitions enabled
- Editor thumbnails: embedded mode, no controls, no transitions, keyboard/touch disabled

### Presentation mode (`src/components/Presentation.tsx`)

- Triggered by "Present" button — enters Fullscreen API
- Uses `SlidePreview` in non-embedded mode (full reveal.js deck)
- Navigation: Arrow keys, spacebar, click, touch (handled by reveal.js)
- Escape exits → returns to editor
- Fullscreen exit also returns to editor via `fullscreenchange` listener

### Persistence (`src/utils/storage.ts`)

- `saveContent(html: string): void` — saves to localStorage key `slide-editor-content`
- `loadContent(): string | null` — reads from localStorage
- Error handling: catch `QuotaExceededError` on save, surface error to user via toast/banner

### Style isolation

- reveal.js renders slide content inside its own container with scoped CSS
- Base reset (`.reveal .slides section { background: #fff; color: #000; text-align: left; }`) prevents system dark mode from affecting slides
- No reveal.js theme loaded — user preamble styles are the sole visual authority

### Google Fonts support

- Preamble content (non-`<section>` top-level elements like `<style>`, `<link>`) extracted and injected into both preview and presentation
- `@import` rules in `<style>` tags and `<link>` elements pointing to fonts.googleapis.com load normally

---

## Dependencies

| Dependency | Type | Status |
|---|---|---|
| React 19 | Runtime | Available |
| reveal.js v5 | Slide rendering/scaling | Available |
| Vite | Build tool | Available |
| Tailwind CSS v4 | Styling | Available |
| Vitest + Testing Library | Testing | Available |

---

## Performance targets

| Concern | Spec target | Notes |
|---|---|---|
| Slide navigation | <100ms between slides | Pre-parsed slide array, no reflow needed |
| Editor preview update | <500ms after edit | Debounced re-render, no heavy parsing |

---

## Open technical questions

None.
