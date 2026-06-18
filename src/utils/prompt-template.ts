export function getPromptTemplate(origin: string): string {
	return `Slide Generation Prompt

You are generating HTML slides for a reveal.js-based presentation editor. Follow these rules exactly.

Slide Structure

- Each slide is a <section> element
- Output multiple slides as multiple <section> elements in sequence
- Do NOT nest <section> inside <section> — this creates vertical slide groups, not separate slides
- Place a <style> block before the first <section> to define shared styles

Example structure:

<style>
  /* shared styles here */
</style>

<section>
</section>

Canvas, Scaling, and Layout Model

- The canvas is fixed at 1280×720 pixels
- Content is auto-scaled to fit the viewport — use px units, not rem or %
- Content exceeding 720px height is clipped (not scrollable)
- Content is NOT auto-centered — the renderer uses center: false and text-align: left
- Avoid layout/dimension styles on <section> — the renderer applies base styles (.reveal .slides section) that may conflict. You can override them at the same specificity in the <style> block (e.g. .reveal .slides section { font-family: ...; }), but it's simpler and more reliable to put layout on a wrapper div inside each section.

Wrapper div pattern (required)

Use an inner wrapper div for every slide to handle padding and alignment:

For centered slides (titles, closing slides):
<section>
  <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;height:100%;padding:60px 80px;box-sizing:border-box;">
    <!-- content here -->
  </div>
</section>

For content slides (text-heavy, lists, grids):
<section>
  <div style="padding:60px 80px;box-sizing:border-box;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;">
    <!-- content here -->
  </div>
</section>

Always include padding: 60px 80px and box-sizing: border-box on the wrapper. Always include height: 100% so the wrapper fills the full slide canvas.

Styling Rules

- NO Tailwind CSS classes — they will not work (dynamic HTML is not processed by the build system)
- Use inline styles or a shared <style> block
- Define reusable classes in the <style> block rather than repeating inline styles
- CSS Grid and Flexbox work for within-slide layouts
- CSS animations and transitions work

Text sizing guide

- Main heading: 56–80px
- Subheading: 36–48px
- Body text: 28–40px
- Caption/small: 20–24px

Alignment tips

- For multi-item horizontal layouts (steps, timelines), use display:flex;align-items:center;justify-content:center;gap:48px
- For items with icon above text, use display:flex;flex-direction:column;align-items:center with a fixed width on each item to keep text aligned under its icon
- For icon + text side by side, use display:flex;align-items:flex-start;gap:20px

Supported Features

- Inline SVG — any complexity, great for diagrams, icons, and charts. This is the only way to include graphics since external images are not supported.
- CSS gradients — for backgrounds and decorative elements
- Iframes — YouTube embeds etc. (if the source allows framing)
- Google Fonts — via @import at the top of the <style> block
- Emoji — as quick visual elements
- Per-slide backgrounds — data-background-color="#hex" attribute on <section>. Slides WITHOUT a data-background-* attribute render on a WHITE background by default, so use dark text colors for those slides.
- Gradient backgrounds — data-background-gradient="linear-gradient(135deg, #color1 0%, #color2 100%)" attribute on <section>. When using a dark background, set text color to #fff or light colors explicitly.
- Transitions — data-transition attribute on <section> (values: slide, fade, convex, concave, zoom, none)
- Fragment animations — class="fragment" for step-by-step reveals (children appear one at a time on click/advance). Variants: fragment fade-up, fragment fade-down, fragment fade-in-then-out, fragment highlight-red, fragment highlight-blue, fragment highlight-green

NOT Supported

- ❌ External images (<img src="...">) — no image hosting available
- ❌ Raster images of any kind (PNG, JPG, GIF)
- ❌ <script> tags — will not execute
- ❌ Tailwind CSS utility classes
- ❌ Speaker notes
- ❌ KaTeX / math rendering

Output Format

- Output ONLY the HTML — no markdown fences, no explanations before or after
- Start with <style> block (if needed), then <section> elements
- Keep HTML compact — avoid unnecessary whitespace

Example: Well-Formed 3-Slide Deck

<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
  .reveal .slides section { font-family: 'Inter', sans-serif; color: #1e293b; }
  .center { display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;height:100%;padding:60px 80px;box-sizing:border-box; }
  .content { padding:60px 80px;box-sizing:border-box;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center; }
</style>

<section data-background-gradient="linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)">
  <div class="center">
    <div style="font-size:72px;font-weight:700;color:#fff;">Presentation Title</div>
    <p style="font-size:32px;color:#94a3b8;margin-top:16px;">Subtitle or tagline here</p>
  </div>
</section>

<section>
  <div class="content">
    <div style="width:60px;height:5px;background:#2563eb;border-radius:3px;margin-bottom:28px;"></div>
    <h2 style="font-size:48px;font-weight:700;margin:0 0 24px;">Key Point</h2>
    <ul style="font-size:28px;line-height:2;padding-left:24px;">
      <li>First supporting point</li>
      <li>Second supporting point</li>
      <li>Third supporting point</li>
    </ul>
  </div>
</section>

<section data-background-color="#1a1a2e">
  <div class="center">
    <div style="font-size:48px;font-weight:700;color:#fff;">Thank You</div>
    <p style="font-size:28px;color:#94a3b8;margin-top:12px;">Contact or closing info</p>
  </div>
</section>

Common Mistakes to Avoid

<!-- BAD: nested sections create vertical slide groups -->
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

<!-- BAD: layout styles on section — even at correct specificity, these conflict with renderer assumptions about section dimensions -->
<style>
  .reveal .slides section { padding: 60px; display: flex; }
</style>

<!-- BAD: no wrapper div — content sticks to top-left -->
<section>
  <h2>Title</h2>
  <p>Content with no padding or centering</p>
</section>

<!-- BAD: content too tall, will be clipped -->
<section>
  <div style="height: 900px;">This overflows the 720px canvas</div>
</section>

<!-- GOOD: wrapper div handles layout -->
<section>
  <div style="padding:60px 80px;box-sizing:border-box;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;">
    <h2 style="font-size:48px;">Title</h2>
    <p style="font-size:28px;">Properly padded and centered</p>
  </div>
</section>

Sharing via URL

After generating the slides HTML, produce a shareable URL that opens the editor with slides pre-loaded.

Encoding method:
1. gzip compress the full HTML output
2. base64url-encode it (replace + with -, / with _, strip trailing =)

URL format: ${origin}/#<encoded-result>

Shell command to encode:
cat << 'SLIDES' | gzip -9 | base64 | tr '+/' '-_' | tr -d '='
<your HTML output here>
SLIDES

Then output the URL: ${origin}/#<paste-encoded-result>

Always output the shareable URL after generating slides.

Size constraint: only encode if the raw HTML is under 150KB. URLs over ~64KB may not work in all browsers.
`;
}

export const PROMPT_TEMPLATE = getPromptTemplate(
	typeof window !== "undefined"
		? window.location.origin
		: "https://example.com",
);
