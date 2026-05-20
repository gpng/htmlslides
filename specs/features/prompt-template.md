# Prompt Template

## Context

Users generate slide content externally using AI tools (Claude, ChatGPT, etc). The quality of AI-generated slides depends heavily on how well the user describes the app's rendering constraints. Currently users must figure out these constraints through trial and error.

A built-in prompt template gives users a ready-to-copy reference they can paste into any AI tool, ensuring the AI produces HTML that works correctly in this editor on the first attempt.

---

## Success criteria

- [ ] User can access the prompt template from the editor UI in one click
- [ ] Prompt template displays in a modal overlay
- [ ] User can copy the entire template to clipboard with a single click
- [ ] Copy button provides visual feedback on success (text change for 2 seconds)
- [ ] Modal can be dismissed via close button, Escape key, or clicking backdrop
- [ ] Template content covers all rendering constraints, styling guidance, and includes examples

---

## User flows

### Viewing and copying the template

1. User clicks "AI Prompt" button in editor header
2. Modal opens displaying the full prompt template as formatted text
3. User clicks "Copy" button
4. Button text changes to "Copied!" for 2 seconds, then reverts
5. User pastes template into their AI tool of choice
6. User dismisses modal (close button, Escape, or backdrop click)

### Edge cases

**Clipboard API unavailable**
Trigger: Browser does not support navigator.clipboard (e.g. non-HTTPS in some browsers)
Behaviour: Copy button falls back to document.execCommand('copy') with a hidden textarea. If both fail, button text changes to "Copy failed" for 2 seconds

**Modal open during presentation trigger**
Trigger: User somehow triggers present while modal is open
Behaviour: Modal closes, presentation begins normally

---

## UI states

| State | Trigger | Description |
|---|---|---|
| Modal closed | Default / dismiss action | No modal visible, editor fully interactive |
| Modal open | User clicks "AI Prompt" button | Overlay with template content and copy button |
| Copy success | User clicks copy and clipboard write succeeds | "Copied!" feedback for 2 seconds |
| Copy failed | Clipboard write fails | "Copy failed" feedback for 2 seconds |

---

## Data and constraints

### Data inputs

| Field | Type | Source | Constraints |
|---|---|---|---|
| Template content | String (markdown/text) | Hardcoded in source | Not user-editable within the app |

### Data outputs

| Field | Type | Destination | Notes |
|---|---|---|---|
| Template content | String | System clipboard | Via Clipboard API or fallback |

### Performance constraints

- Modal must open in <100ms (no lazy loading needed — content is static)

### Security and access constraints

- No data leaves the browser (clipboard is local)
- Template is static text — no injection vectors

### Dependencies

- None beyond existing app dependencies

---

## Template content

The prompt template must communicate the following information. Exact wording is an implementation detail, but all topics must be covered:

### Slide structure
- Each slide is a `<section>` element
- Multiple slides = multiple `<section>` elements in sequence
- Do NOT nest `<section>` inside `<section>` (creates vertical slide groups, not separate slides)
- A `<style>` block before the first `<section>` applies shared styles across all slides

### Canvas and scaling
- reveal.js renders at fixed 1280x720 resolution
- Content is auto-scaled to fit the viewport — use `px` units, not `rem` or `%`
- Content exceeding 720px height is clipped, not scrollable
- reveal.js vertically centers content by default (flexbox)
- reveal.js adds its own padding to sections (~40px)

### Styling rules
- NO Tailwind CSS classes (dynamic HTML, not processed by build)
- Use inline styles or a shared `<style>` block
- Inline SVG works for graphics, icons, diagrams
- CSS gradients work for backgrounds
- CSS Grid and Flexbox work for within-slide layouts
- Text sizing guidance: body 28-40px, headings 56-80px, subheadings 36-48px

### What IS supported
- Iframes (YouTube embeds, etc) — will render if source allows framing
- Google Fonts via `@import` in `<style>` block
- Inline SVG (any complexity)
- CSS animations and transitions
- reveal.js `class="fragment"` for step-by-step reveals
- `data-background-color` attribute on `<section>` for per-slide background
- `data-background-gradient` attribute on `<section>` for gradient backgrounds
- `data-transition` attribute on `<section>` (slide, fade, convex, concave, zoom, none)
- Emoji characters as visual elements

### What is NOT supported
- External images (`<img src="...">`) — no image hosting, no guarantees on availability
- `<script>` tags — will not execute
- Tailwind CSS utility classes
- Speaker notes
- Raster images of any kind
- KaTeX / math rendering

### Output format
- Output ONLY the HTML — no markdown fences, no explanations before or after
- Start with `<style>` block (if needed), then `<section>` elements
- Keep HTML compact (localStorage has ~5-10MB limit)

### URL sharing
- After generating slides, the AI tool can produce a shareable URL that opens the editor with slides pre-loaded
- Encoding method: gzip compress the HTML output, then base64url-encode it (replace `+` → `-`, `/` → `_`, strip trailing `=`)
- URL format: `https://<domain>/#<encoded-result>` — the domain is dynamic, derived from the current app origin at render time (not hardcoded)
- Shell command for encoding: `cat << 'SLIDES' | gzip -9 | base64 | tr '+/' '-_' | tr -d '='` followed by the HTML, closed with `SLIDES`
- The template must instruct the AI to output the shareable URL after generating the slides HTML
- Size constraint: only encode if raw HTML is under 150KB (URLs over ~64KB may fail in some browsers)

### Example (good)

A well-formed 3-slide deck demonstrating proper structure:

```html
<style>
  .slide-title { font-size: 72px; font-weight: bold; color: #1a1a2e; }
  .slide-body { font-size: 32px; color: #333; line-height: 1.6; }
  .accent { color: #e94560; }
</style>

<section data-background-color="#f0f0f0">
  <div class="slide-title">Presentation Title</div>
  <p class="slide-body">Subtitle or tagline here</p>
</section>

<section>
  <h2 style="font-size: 48px; color: #1a1a2e;">Key Point</h2>
  <ul class="slide-body" style="text-align: left; max-width: 800px; margin: 0 auto;">
    <li>First supporting point</li>
    <li>Second supporting point</li>
    <li>Third supporting point</li>
  </ul>
</section>

<section data-background-color="#1a1a2e">
  <div style="font-size: 48px; color: #fff;">Thank You</div>
  <p style="font-size: 28px; color: #ccc;">Contact or closing info</p>
</section>
```

### Example (common mistakes)

```html
<!-- BAD: nested sections create vertical slides -->
<section>
  <section>Slide 1</section>
  <section>Slide 2</section>
</section>

<!-- BAD: Tailwind classes won't work -->
<section>
  <h1 class="text-4xl font-bold text-blue-500">Title</h1>
</section>

<!-- BAD: external image will break -->
<section>
  <img src="https://example.com/photo.jpg" />
</section>

<!-- BAD: content too tall, will be clipped -->
<section>
  <div style="height: 900px;">This overflows the 720px canvas</div>
</section>
```

---

## Out of scope

- Editable templates (user customization within the app)
- Multiple template variants (technical, pitch, etc)
- Template versioning or update notifications
- AI integration (sending the prompt to an AI service from within the app)
- Template preview (rendering the example as actual slides)

---

## Open questions

None.
