# Slide Editor

## Context

Users want a personal webapp to create, store, and present AI-generated slides. Content is generated externally by AI tools and pasted into the app. No backend or accounts — all data lives in the browser.

---

## Success criteria

- [ ] User can paste or type HTML into the editor and see a live slide preview
- [ ] Editor content persists across browser sessions (auto-save to localStorage)
- [ ] User can define multiple slides within a single HTML document, with clear visual separation in the editor
- [ ] User can present slides in fullscreen at 16:9 aspect ratio
- [ ] User can navigate slides horizontally (keyboard, click, or swipe)
- [ ] Inline SVG renders correctly within slides
- [ ] Iframes (e.g. YouTube embeds) render and function within slides
- [ ] Google Fonts load when referenced via @import or <link> in slide HTML

---

## User flows

### Editing

1. User opens app — sees editor with last saved content (or empty on first visit)
2. User pastes or types HTML into editor
3. Live preview updates as content changes
4. Content auto-saves to localStorage

### Presenting

1. User clicks present button
2. Slides display fullscreen at 16:9 aspect ratio, one slide at a time
3. User navigates forward/backward between slides
4. User exits fullscreen to return to editor

### Edge cases

**localStorage full**
Trigger: Content exceeds remaining localStorage quota on auto-save
Behaviour: App shows error indicating storage is full

**Invalid HTML paste**
Trigger: User pastes content that is not valid slide HTML
Behaviour: App renders whatever is pasted as-is; no validation gate. User sees result in preview

**Iframe blocked**
Trigger: Embedded iframe content blocked by source's X-Frame-Options
Behaviour: Iframe area shows browser's default blocked message; other slides unaffected

---

## UI states

| State | Trigger | Description |
|---|---|---|
| Editor — empty | First visit | Editor with placeholder/example content |
| Editor — content | Has saved content | Editor with last saved HTML and live preview |
| Presentation | User clicks present | Fullscreen, single slide, 16:9, navigation controls |
| Error — storage full | localStorage quota exceeded on auto-save | Error message with guidance |

---

## Data and constraints

### Data inputs

| Field | Type | Source | Constraints |
|---|---|---|---|
| Slide HTML content | String (HTML) | User paste / editor | No max enforced; limited by localStorage quota |

### Data outputs

| Field | Type | Destination | Notes |
|---|---|---|---|
| Slide HTML content | String | localStorage | Single key, auto-saved |

### Performance constraints

- Slide navigation must feel instant (<100ms between slides)
- Editor preview must update within 500ms of edit

### Security and access constraints

- Iframes sandboxed appropriately (no access to parent app state)
- No user data leaves the browser

### Dependencies

- reveal.js v5 (slide rendering and scaling in both editor preview and presentation mode)
- No backend or external services required at runtime

---

## Out of scope

- Backend / database
- User accounts or authentication
- AI generation within the app
- Multiple saved decks / deck management
- Export / import
- Raster images (photos, PNGs, JPGs)
- Code syntax highlighting
- Speaker notes / presenter mode
- Collaborative editing
- Theming system or templates
- Math equation rendering (KaTeX)

---

## Open questions

None.
