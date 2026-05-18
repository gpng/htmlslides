export const PLACEHOLDER_HTML = `<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');

  body {
    font-family: 'Inter', sans-serif;
    margin: 0;
    padding: 0;
    color: #1e293b;
  }

  section {
    position: relative;
    padding: 60px 80px;
    overflow: hidden;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
  }

  h1 {
    font-size: 3.2em;
    font-weight: 700;
    margin: 0 0 16px;
    letter-spacing: -1px;
  }

  h2 {
    font-size: 2.2em;
    font-weight: 600;
    margin: 0 0 32px;
    color: #0f172a;
  }

  p {
    font-size: 1.4em;
    line-height: 1.6;
    color: #475569;
    margin: 0 0 16px;
  }

  ul {
    font-size: 1.3em;
    line-height: 2.2;
    color: #334155;
    padding-left: 24px;
  }

  .subtitle {
    font-size: 1.6em;
    font-weight: 300;
    color: #64748b;
  }

  .badge {
    display: inline-block;
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 0.9em;
    font-weight: 600;
    background: #eff6ff;
    color: #2563eb;
    margin-bottom: 24px;
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    margin-top: 24px;
  }

  .card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 28px;
  }

  .card h3 {
    font-size: 1.2em;
    font-weight: 600;
    margin: 0 0 8px;
    color: #0f172a;
  }

  .card p {
    font-size: 1em;
    margin: 0;
  }

  .shape-circle {
    position: absolute;
    border-radius: 50%;
    opacity: 0.08;
  }

  .shape-rect {
    position: absolute;
    border-radius: 24px;
    opacity: 0.06;
    transform: rotate(-12deg);
  }

  .accent-bar {
    width: 60px;
    height: 5px;
    background: #2563eb;
    border-radius: 3px;
    margin-bottom: 24px;
  }

  .center {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    height: 100%;
  }

  .bottom-label {
    position: absolute;
    bottom: 32px;
    left: 80px;
    font-size: 0.85em;
    color: #94a3b8;
  }
</style>

<section>
  <div class="shape-circle" style="width:500px;height:500px;background:#2563eb;top:-150px;right:-100px;"></div>
  <div class="shape-circle" style="width:300px;height:300px;background:#7c3aed;bottom:-100px;left:-80px;"></div>
  <div class="center">
    <div class="badge">Q3 2025 Strategy</div>
    <h1>Product Roadmap</h1>
    <p class="subtitle">Scaling infrastructure & expanding market reach</p>
    <svg width="48" height="48" viewBox="0 0 48 48" style="margin-top:40px;opacity:0.3;">
      <polyline points="24,8 24,40" stroke="#2563eb" stroke-width="2" fill="none"/>
      <polyline points="16,32 24,40 32,32" stroke="#2563eb" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>
  <div class="bottom-label">Confidential — Internal Use Only</div>
</section>

<section>
  <div class="shape-rect" style="width:400px;height:400px;background:#2563eb;top:-80px;right:-120px;"></div>
  <div class="accent-bar"></div>
  <h2>Key Objectives</h2>
  <ul>
    <li>Launch v2.0 platform with real-time collaboration</li>
    <li>Expand to 3 new international markets</li>
    <li>Reduce infrastructure costs by 30%</li>
    <li>Grow active user base to 500K monthly</li>
  </ul>
  <div class="bottom-label">Page 2</div>
</section>

<section>
  <div class="shape-circle" style="width:350px;height:350px;background:#7c3aed;bottom:-120px;right:-80px;"></div>
  <div class="accent-bar"></div>
  <h2>Strategic Pillars</h2>
  <div class="grid">
    <div class="card">
      <h3>Performance</h3>
      <p>Sub-100ms response times across all API endpoints with edge caching</p>
    </div>
    <div class="card">
      <h3>Scale</h3>
      <p>Horizontal auto-scaling to handle 10x traffic spikes</p>
    </div>
    <div class="card">
      <h3>Security</h3>
      <p>SOC 2 Type II compliance and end-to-end encryption</p>
    </div>
    <div class="card">
      <h3>Experience</h3>
      <p>Redesigned onboarding reducing time-to-value by 60%</p>
    </div>
  </div>
  <div class="bottom-label">Page 3</div>
</section>

<section>
  <div class="shape-rect" style="width:500px;height:300px;background:#2563eb;top:-60px;left:-150px;"></div>
  <div class="accent-bar"></div>
  <h2>Timeline</h2>
  <svg width="700" height="120" viewBox="0 0 700 120" style="margin-top:24px;">
    <line x1="50" y1="60" x2="650" y2="60" stroke="#e2e8f0" stroke-width="3"/>
    <circle cx="50" cy="60" r="12" fill="#2563eb"/>
    <circle cx="250" cy="60" r="12" fill="#2563eb"/>
    <circle cx="450" cy="60" r="12" fill="#7c3aed"/>
    <circle cx="650" cy="60" r="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
    <text x="50" y="95" text-anchor="middle" font-size="13" fill="#475569">Jul — Research</text>
    <text x="250" y="95" text-anchor="middle" font-size="13" fill="#475569">Aug — Build</text>
    <text x="450" y="95" text-anchor="middle" font-size="13" fill="#475569">Sep — Beta</text>
    <text x="650" y="95" text-anchor="middle" font-size="13" fill="#475569">Oct — Launch</text>
  </svg>
  <p style="margin-top:32px;">Milestones reviewed bi-weekly with stakeholder sign-off at each gate.</p>
  <div class="bottom-label">Page 4</div>
</section>

<section>
  <div class="shape-circle" style="width:600px;height:600px;background:#2563eb;top:-200px;left:-200px;"></div>
  <div class="center">
    <h1>Thank You</h1>
    <p class="subtitle">Questions & Discussion</p>
    <svg width="64" height="64" viewBox="0 0 64 64" style="margin-top:32px;">
      <circle cx="32" cy="32" r="28" fill="none" stroke="#2563eb" stroke-width="3"/>
      <text x="32" y="40" text-anchor="middle" font-size="24" fill="#2563eb">?</text>
    </svg>
  </div>
  <div class="bottom-label">Confidential — Internal Use Only</div>
</section>`;
