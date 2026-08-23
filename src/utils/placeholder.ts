export const PLACEHOLDER_HTML = `<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');

  section {
    font-family: 'Inter', sans-serif;
    color: #1e293b;
    position: relative;
    overflow: hidden;
  }

  .slide-content {
    padding: 60px 80px;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .title-main {
    font-size: 72px;
    font-weight: 700;
    letter-spacing: -2px;
    margin: 0 0 16px;
  }

  .title-sub {
    font-size: 36px;
    font-weight: 300;
    color: #64748b;
    margin: 0;
  }

  .heading {
    font-size: 48px;
    font-weight: 700;
    margin: 0 0 32px;
    color: #0f172a;
  }

  .body {
    font-size: 28px;
    line-height: 1.7;
    color: #475569;
  }

  .caption {
    font-size: 20px;
    color: #94a3b8;
  }

  .center-layout {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    height: 100%;
    padding: 60px 80px;
    box-sizing: border-box;
  }

  .badge {
    display: inline-block;
    padding: 8px 20px;
    border-radius: 24px;
    font-size: 20px;
    font-weight: 600;
    background: #eff6ff;
    color: #2563eb;
    margin-bottom: 24px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
    margin-top: 24px;
  }

  .grid-3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 24px;
    margin-top: 24px;
  }

  .card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 32px;
    text-align: left;
  }

  .card-title {
    font-size: 24px;
    font-weight: 600;
    margin: 0 0 8px;
    color: #0f172a;
  }

  .card-body {
    font-size: 20px;
    color: #64748b;
    margin: 0;
    line-height: 1.5;
  }

  .accent-bar {
    width: 60px;
    height: 5px;
    background: #2563eb;
    border-radius: 3px;
    margin-bottom: 28px;
  }

  .shape-circle {
    position: absolute;
    border-radius: 50%;
    opacity: 0.07;
  }

  .feature-item {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    margin-bottom: 24px;
  }

  .feature-icon {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
  }

  .feature-text {
    font-size: 26px;
    color: #334155;
    line-height: 1.5;
  }

  .footer {
    position: absolute;
    bottom: 28px;
    left: 80px;
    right: 80px;
    display: flex;
    justify-content: space-between;
    font-size: 18px;
    color: #94a3b8;
  }
</style>

<section data-background-gradient="linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)">
  <div class="shape-circle" style="width:500px;height:500px;background:#3b82f6;top:-150px;right:-100px;opacity:0.12;"></div>
  <div class="shape-circle" style="width:300px;height:300px;background:#8b5cf6;bottom:-80px;left:-60px;opacity:0.1;"></div>
  <div class="center-layout">
    <svg width="64" height="64" viewBox="0 0 64 64" style="margin-bottom:24px;">
      <rect x="8" y="12" width="48" height="36" rx="4" fill="none" stroke="#60a5fa" stroke-width="3"/>
      <rect x="16" y="20" width="20" height="4" rx="2" fill="#60a5fa"/>
      <rect x="16" y="28" width="32" height="3" rx="1.5" fill="#60a5fa" opacity="0.5"/>
      <rect x="16" y="34" width="28" height="3" rx="1.5" fill="#60a5fa" opacity="0.3"/>
      <circle cx="44" cy="56" r="6" fill="#3b82f6"/>
      <polyline points="42,56 44,58 47,54" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    </svg>
    <div class="title-main" style="color:#fff;">Slide Editor</div>
    <p class="title-sub" style="color:#94a3b8;">AI-powered presentations in your browser</p>
    <p style="font-size:22px;color:#64748b;margin-top:32px;">No sign-up · No backend · Works offline</p>
  </div>
  <aside class="notes">Welcome slide. Introduce this as a slide editor that runs entirely in the browser — no accounts, no server, nothing to install. Set expectations: everything from here on is generated and edited as plain HTML.</aside>
</section>

<section>
  <div class="shape-circle" style="width:400px;height:400px;background:#2563eb;top:-120px;right:-100px;"></div>
  <div class="slide-content">
    <div class="accent-bar"></div>
    <div class="heading">What It Does</div>
    <div class="body" style="max-width:900px;">
      <div class="feature-item">
        <svg class="feature-icon" viewBox="0 0 48 48"><rect x="4" y="8" width="40" height="32" rx="3" fill="none" stroke="#2563eb" stroke-width="2.5"/><path d="M14 24l6 6 14-14" stroke="#2563eb" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span class="feature-text"><strong>Describe your deck in plain language</strong> — AI generates styled HTML slides instantly</span>
      </div>
      <div class="feature-item">
        <svg class="feature-icon" viewBox="0 0 48 48"><rect x="6" y="6" width="16" height="12" rx="2" fill="#2563eb" opacity="0.3"/><rect x="26" y="6" width="16" height="12" rx="2" fill="#2563eb" opacity="0.3"/><rect x="6" y="22" width="16" height="12" rx="2" fill="#2563eb" opacity="0.3"/><rect x="26" y="22" width="16" height="12" rx="2" fill="#2563eb" opacity="0.3"/><path d="M12 38h24" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/></svg>
        <span class="feature-text"><strong>Visual editor with live preview</strong> — see every slide rendered as you edit</span>
      </div>
      <div class="feature-item">
        <svg class="feature-icon" viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="4" fill="none" stroke="#2563eb" stroke-width="2.5"/><path d="M16 24h16M24 16v16" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/></svg>
        <span class="feature-text"><strong>Present fullscreen</strong> — keyboard, click, and touch navigation</span>
      </div>
      <div class="feature-item">
        <svg class="feature-icon" viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="24" rx="3" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="14" y1="18" x2="30" y2="18" stroke="#2563eb" stroke-width="2" stroke-linecap="round" opacity="0.6"/><line x1="14" y1="24" x2="34" y2="24" stroke="#2563eb" stroke-width="2" stroke-linecap="round" opacity="0.3"/></svg>
        <span class="feature-text"><strong>Speaker notes</strong> — press <code>S</code> for a presenter view with notes, next-slide preview, and timer</span>
      </div>
    </div>
  </div>
  <aside class="notes">Four core capabilities: (1) describe-to-generate via AI, (2) live visual editor, (3) fullscreen presenting, (4) speaker notes via presenter view. Emphasize the loop is fast — describe, see it rendered immediately, present. No separate export step. For the speaker notes point specifically: press S during presentation to pop open a separate presenter window — it's native reveal.js, no extra setup.</aside>
</section>

<section>
  <div class="slide-content">
    <div class="accent-bar"></div>
    <div class="heading">Why HTML?</div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Full Creative Control</div>
        <p class="card-body">CSS gradients, animations, SVG diagrams, custom fonts — no theme limitations or proprietary formats</p>
      </div>
      <div class="card">
        <div class="card-title">AI-Native Format</div>
        <p class="card-body">LLMs produce HTML fluently — no plugins, no conversion steps, just paste and present</p>
      </div>
      <div class="card">
        <div class="card-title">Zero Lock-in</div>
        <p class="card-body">Plain text you own forever — version control, copy-paste, inspect, edit anywhere</p>
      </div>
      <div class="card">
        <div class="card-title">Web-Native</div>
        <p class="card-body">Runs in any browser — no installs, no export, share via URL</p>
      </div>
    </div>
  </div>
  <aside class="notes">Why HTML as the slide format instead of a proprietary format: full CSS/SVG control, AI models already write HTML fluently, content is plain text you own, and it's inherently web-native — shareable by URL.</aside>
</section>

<section data-background-color="#f8fafc">
  <div class="slide-content">
    <div class="accent-bar"></div>
    <div class="heading">How It Works</div>
    <div style="display:flex;align-items:center;justify-content:center;gap:48px;margin-top:40px;">
      <div style="display:flex;flex-direction:column;align-items:center;width:160px;">
        <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="28" y="35" text-anchor="middle" font-size="22" font-weight="700" fill="#2563eb">1</text></svg>
        <p style="font-size:22px;margin:12px 0 0;color:#334155;font-weight:600;text-align:center;">Describe</p>
        <p style="font-size:18px;color:#64748b;margin:4px 0 0;text-align:center;">Type what you want</p>
      </div>
      <svg width="32" height="32" viewBox="0 0 32 32"><path d="M8 16h16M20 10l6 6-6 6" stroke="#cbd5e1" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div style="display:flex;flex-direction:column;align-items:center;width:160px;">
        <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="28" y="35" text-anchor="middle" font-size="22" font-weight="700" fill="#2563eb">2</text></svg>
        <p style="font-size:22px;margin:12px 0 0;color:#334155;font-weight:600;text-align:center;">Generate</p>
        <p style="font-size:18px;color:#64748b;margin:4px 0 0;text-align:center;">AI creates slides</p>
      </div>
      <svg width="32" height="32" viewBox="0 0 32 32"><path d="M8 16h16M20 10l6 6-6 6" stroke="#cbd5e1" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div style="display:flex;flex-direction:column;align-items:center;width:160px;">
        <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><text x="28" y="35" text-anchor="middle" font-size="22" font-weight="700" fill="#2563eb">3</text></svg>
        <p style="font-size:22px;margin:12px 0 0;color:#334155;font-weight:600;text-align:center;">Present</p>
        <p style="font-size:18px;color:#64748b;margin:4px 0 0;text-align:center;">Go fullscreen</p>
      </div>
    </div>
    <p style="text-align:center;font-size:22px;color:#64748b;margin-top:48px;">All data stays in your browser — nothing leaves your machine</p>
  </div>
  <aside class="notes">Walk through the 3-step flow: describe what you want, AI generates the HTML, you present fullscreen. Reinforce the privacy angle — everything stays local, nothing is sent to a server.</aside>
</section>

<section>
  <div class="slide-content">
  <div class="accent-bar"></div>
  <div class="heading">Styling Capabilities</div>
  <div class="grid-3">
    <div class="card">
      <svg width="32" height="32" viewBox="0 0 32 32" style="margin-bottom:12px;"><circle cx="16" cy="16" r="12" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="16" cy="16" r="6" fill="#2563eb" opacity="0.3"/></svg>
      <div class="card-title">Custom Fonts</div>
      <p class="card-body">Google Fonts via @import</p>
    </div>
    <div class="card">
      <svg width="32" height="32" viewBox="0 0 32 32" style="margin-bottom:12px;"><rect x="4" y="4" width="24" height="24" rx="4" fill="url(#grad1)"/><defs><linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#3b82f6"/><stop offset="100%" style="stop-color:#8b5cf6"/></linearGradient></defs></svg>
      <div class="card-title">Gradients</div>
      <p class="card-body">CSS & background gradients</p>
    </div>
    <div class="card">
      <svg width="32" height="32" viewBox="0 0 32 32" style="margin-bottom:12px;"><polygon points="16,4 28,28 4,28" fill="none" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="20" r="3" fill="#2563eb" opacity="0.4"/></svg>
      <div class="card-title">Inline SVG</div>
      <p class="card-body">Diagrams, icons, charts</p>
    </div>
    <div class="card">
      <svg width="32" height="32" viewBox="0 0 32 32" style="margin-bottom:12px;"><rect x="4" y="12" width="24" height="12" rx="2" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="8" y="16" width="6" height="4" rx="1" fill="#2563eb" opacity="0.4"/><rect x="18" y="16" width="6" height="4" rx="1" fill="#2563eb" opacity="0.2"/></svg>
      <div class="card-title">Grid Layouts</div>
      <p class="card-body">CSS Grid & Flexbox</p>
    </div>
    <div class="card">
      <svg width="32" height="32" viewBox="0 0 32 32" style="margin-bottom:12px;"><circle cx="10" cy="16" r="4" fill="#2563eb" opacity="0.3"/><circle cx="16" cy="16" r="4" fill="#2563eb" opacity="0.5"/><circle cx="22" cy="16" r="4" fill="#2563eb" opacity="0.8"/></svg>
      <div class="card-title">Fragments</div>
      <p class="card-body">Step-by-step reveals</p>
    </div>
    <div class="card">
      <svg width="32" height="32" viewBox="0 0 32 32" style="margin-bottom:12px;"><path d="M6 16h6l4-8 4 16 4-8h6" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div class="card-title">Animations</div>
      <p class="card-body">CSS transitions & keyframes</p>
    </div>
  </div>
  </div>
  <aside class="notes">If pressed on customization: anything CSS/SVG can do is fair game — fonts, gradients, inline diagrams, grid layouts, fragment-based reveals, and animations. This is the pitch for power users who find template-based tools limiting.</aside>
</section>

<section data-background-gradient="linear-gradient(135deg, #1e293b 0%, #0f172a 100%)" data-transition="zoom">
  <div class="center-layout">
    <div style="font-size:48px;font-weight:700;color:#fff;margin-bottom:16px;">Built With</div>
    <div style="display:flex;gap:32px;margin-top:32px;flex-wrap:wrap;justify-content:center;">
      <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px 32px;text-align:center;min-width:180px;display:flex;flex-direction:column;align-items:center;">
        <svg width="40" height="40" viewBox="0 0 40 40" style="margin-bottom:12px;"><circle cx="20" cy="20" r="8" fill="none" stroke="#60a5fa" stroke-width="2"/><ellipse cx="20" cy="20" rx="18" ry="7" fill="none" stroke="#60a5fa" stroke-width="1.5" transform="rotate(0 20 20)"/><ellipse cx="20" cy="20" rx="18" ry="7" fill="none" stroke="#60a5fa" stroke-width="1.5" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="18" ry="7" fill="none" stroke="#60a5fa" stroke-width="1.5" transform="rotate(120 20 20)"/></svg>
        <div style="font-size:24px;font-weight:600;color:#60a5fa;">React 19</div>
        <div style="font-size:18px;color:#94a3b8;margin-top:4px;">UI Framework</div>
      </div>
      <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px 32px;text-align:center;min-width:180px;display:flex;flex-direction:column;align-items:center;">
        <svg width="40" height="40" viewBox="0 0 40 40" style="margin-bottom:12px;"><rect x="6" y="10" width="28" height="20" rx="3" fill="none" stroke="#60a5fa" stroke-width="1.5"/><path d="M12 18l4 4-4 4" stroke="#60a5fa" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><line x1="20" y1="26" x2="28" y2="26" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/></svg>
        <div style="font-size:24px;font-weight:600;color:#60a5fa;">reveal.js</div>
        <div style="font-size:18px;color:#94a3b8;margin-top:4px;">Slide Engine</div>
      </div>
      <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px 32px;text-align:center;min-width:180px;display:flex;flex-direction:column;align-items:center;">
        <svg width="40" height="40" viewBox="0 0 40 40" style="margin-bottom:12px;"><polygon points="20,4 36,30 4,30" fill="none" stroke="#60a5fa" stroke-width="1.5" stroke-linejoin="round"/><line x1="20" y1="14" x2="20" y2="22" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="26" r="1.5" fill="#60a5fa"/></svg>
        <div style="font-size:24px;font-weight:600;color:#60a5fa;">Vite</div>
        <div style="font-size:18px;color:#94a3b8;margin-top:4px;">Build Tool</div>
      </div>
      <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px 32px;text-align:center;min-width:180px;display:flex;flex-direction:column;align-items:center;">
        <svg width="40" height="40" viewBox="0 0 40 40" style="margin-bottom:12px;"><rect x="8" y="12" width="24" height="18" rx="3" fill="none" stroke="#60a5fa" stroke-width="1.5"/><path d="M8 18h24" stroke="#60a5fa" stroke-width="1.5"/><circle cx="12" cy="15" r="1" fill="#60a5fa"/><circle cx="16" cy="15" r="1" fill="#60a5fa"/><rect x="12" y="22" width="16" height="4" rx="1" fill="#60a5fa" opacity="0.3"/></svg>
        <div style="font-size:24px;font-weight:600;color:#60a5fa;">localStorage</div>
        <div style="font-size:18px;color:#94a3b8;margin-top:4px;">Persistence</div>
      </div>
    </div>
    <p style="font-size:20px;color:#64748b;margin-top:40px;">No backend · No accounts · Fully offline-capable</p>
  </div>
  <aside class="notes">Tech stack slide — keep brief unless audience is technical. Key point either way: localStorage means persistence without any backend infrastructure.</aside>
</section>

<section data-background-gradient="linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)">
  <div class="center-layout">
    <div style="font-size:56px;font-weight:700;color:#fff;margin-bottom:16px;">Get Started</div>
    <p style="font-size:28px;color:rgba(255,255,255,0.8);margin:0 0 40px;">Click <strong>"AI Prompt"</strong> in the top-right corner, copy the prompt, and paste it into your AI</p>
    <div style="display:inline-flex;align-items:center;gap:12px;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.25);border-radius:12px;padding:16px 32px;">
      <svg width="24" height="24" viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="9" y="3" width="6" height="4" rx="1" stroke="#fff" stroke-width="2" fill="none"/></svg>
      <span style="font-size:24px;color:#fff;font-weight:500;">AI Prompt → Copy → Paste into AI</span>
    </div>
    <p style="font-size:20px;color:rgba(255,255,255,0.5);margin-top:32px;">Then paste the generated HTML back into the editor on the left</p>
  </div>
  <aside class="notes">Closing call-to-action. Point directly at the "AI Prompt" button — that's the actual next step for anyone watching who wants to try this themselves.</aside>
</section>`;
