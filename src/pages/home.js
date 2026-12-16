import { profileService } from '../services/profileService.js';

/**
 * Home / Hero Section
 * - Editorial typography with masked word-reveal animation
 * - Interactive topographic wave-field canvas with cursor reactivity
 * - Live animated Agent Execution Trace schematic with 3D tilt
 */
export function createHome() {
  const section = document.createElement('section');
  section.id = 'home';
  section.className = 'hero-section';

  section.innerHTML = `
    <canvas id="hero-field-canvas" aria-hidden="true"></canvas>
    <div class="hero-grid-overlay" aria-hidden="true"></div>
    <div class="hero-spotlight" id="hero-spotlight" aria-hidden="true"></div>

    <div class="container hero-container">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="hero-line"><span class="hero-word" style="--d: 80ms;">Architecting</span></span>
          <span class="hero-line"><span class="hero-word" style="--d: 170ms;"><em class="hero-italic">autonomous</em> AI</span></span>
          <span class="hero-line"><span class="hero-word" style="--d: 260ms;">systems.</span></span>
        </h1>

        <p class="hero-subtitle hero-stagger" style="--d: 340ms;">
          AI Engineer building production-ready AI Agents, RAG pipelines, LLM-powered
          applications, and end-to-end Generative AI systems.
        </p>

        <div class="hero-ticker hero-stagger" style="--d: 410ms;" aria-live="polite">
          <span class="hero-ticker-prefix">FOCUS //</span>
          <span class="hero-ticker-value" id="hero-ticker-value">MULTI-AGENT ORCHESTRATION</span>
        </div>

        <div class="hero-metrics hero-stagger" style="--d: 480ms;">
          <div class="hero-metric">
            <span class="hero-metric-val">1.6+</span>
            <span class="hero-metric-lbl">Years Exp</span>
          </div>
          <div class="hero-metric-sep" aria-hidden="true"></div>
          <div class="hero-metric">
            <span class="hero-metric-val">Agents</span>
            <span class="hero-metric-lbl">Tool Calling</span>
          </div>
          <div class="hero-metric-sep" aria-hidden="true"></div>
          <div class="hero-metric">
            <span class="hero-metric-val">RAG</span>
            <span class="hero-metric-lbl">Hybrid Retrieval</span>
          </div>
          <div class="hero-metric-sep" aria-hidden="true"></div>
          <div class="hero-metric">
            <span class="hero-metric-val">LLMs</span>
            <span class="hero-metric-lbl">Evals &amp; Guardrails</span>
          </div>
        </div>

        <div class="hero-actions hero-stagger" style="--d: 560ms;">
          <a href="#projects" class="btn btn-primary btn-md" id="hero-view-projects">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            <span>View Projects</span>
          </a>
          <a href="#contact" class="btn btn-outline btn-md" id="hero-contact">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <span>Contact Me</span>
          </a>
          <a href="/jayanth-resume.pdf" download="Jayanth_TR_Resume.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-md" id="hero-resume">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Resume</span>
          </a>
        </div>
      </div>

      <div class="hero-visual hero-stagger" style="--d: 320ms;">
        <div class="hero-statement">
          <span class="hero-statement-label">APPROACH //</span>
          <p class="hero-statement-quote">
            Good AI systems feel invisible&mdash;fast retrieval, reliable tool execution,
            and clear boundaries where models shouldn&rsquo;t guess.
          </p>
          <p class="hero-statement-meta">
            Focused on agentic workflows, hybrid RAG, and production LLM evaluations.
          </p>
        </div>
      </div>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    .hero-section {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      overflow: hidden;
      background: var(--bg-primary);
      padding-top: calc(var(--nav-height) + var(--space-8));
      padding-bottom: var(--space-8);
      box-sizing: border-box;
    }

    #hero-field-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      opacity: 0.75;
    }

    .hero-grid-overlay {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background-image:
        linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
      background-size: 64px 64px;
      mask-image: radial-gradient(ellipse 85% 75% at 50% 45%, #000 30%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 45%, #000 30%, transparent 100%);
    }

    [data-theme="light"] .hero-grid-overlay {
      background-image:
        linear-gradient(to right, rgba(15, 23, 42, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(15, 23, 42, 0.045) 1px, transparent 1px);
    }

    .hero-spotlight {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(
        520px circle at var(--mx, 60%) var(--my, 40%),
        rgba(245, 158, 11, 0.085),
        transparent 65%
      );
      transition: opacity 0.3s ease;
    }

    .hero-container {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: var(--space-10);
      align-items: center;
      max-width: 1120px;
      width: 100%;
    }

    .hero-content {
      display: flex;
      flex-direction: column;
      gap: var(--space-5);
    }

    /* Editorial Masked Word Reveal */
    .hero-title {
      font-family: var(--font-display, var(--font-sans));
      font-size: clamp(2.4rem, 4.4vw, 3.85rem);
      font-weight: var(--fw-bold);
      line-height: 1.08;
      letter-spacing: -0.02em;
      color: var(--text-primary);
      margin: 0;
    }

    .hero-line {
      display: block;
      overflow: hidden;
      padding-bottom: 0.06em;
    }

    .hero-word {
      display: inline-block;
      transform: translateY(115%);
      opacity: 0;
      animation: wordReveal 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      animation-delay: var(--d, 0ms);
    }

    .hero-italic {
      font-style: italic;
      font-weight: var(--fw-semi);
      color: var(--accent-blue);
    }

    @keyframes wordReveal {
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .hero-stagger {
      opacity: 0;
      transform: translateY(14px);
      animation: fadeSlideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      animation-delay: var(--d, 0ms);
    }

    @keyframes fadeSlideUp {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .hero-subtitle {
      font-size: 1.05rem;
      color: var(--text-secondary);
      line-height: 1.6;
      max-width: 520px;
      margin: 0;
    }

    /* Monospace capability ticker */
    .hero-ticker {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--text-muted);
      padding: 0.35rem 0;
      border-top: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
      width: fit-content;
    }

    .hero-ticker-prefix {
      color: var(--accent-blue);
      font-weight: var(--fw-semi);
    }

    .hero-ticker-value {
      color: var(--text-primary);
      letter-spacing: 0.06em;
      transition: opacity 0.28s ease, transform 0.28s ease;
    }

    .hero-ticker-value.is-swapping {
      opacity: 0;
      transform: translateY(-4px);
    }

    /* Clean Hairline Metrics */
    .hero-metrics {
      display: flex;
      align-items: center;
      gap: var(--space-5);
      padding-top: var(--space-1);
    }

    .hero-metric {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .hero-metric-val {
      font-family: var(--font-mono);
      font-size: 1.05rem;
      font-weight: var(--fw-bold);
      color: var(--text-primary);
      font-variant-numeric: tabular-nums;
    }

    .hero-metric-lbl {
      font-size: 0.72rem;
      color: var(--text-muted);
      letter-spacing: 0.02em;
    }

    .hero-metric-sep {
      width: 1px;
      height: 26px;
      background: var(--border-color);
    }

    .hero-actions {
      display: flex;
      gap: var(--space-3);
      flex-wrap: wrap;
      padding-top: var(--space-1);
    }

    /* Right Column: Editorial Statement */
    .hero-visual {
      display: flex;
      align-items: center;
      justify-content: flex-start;
    }

    .hero-statement {
      border-left: 2px solid var(--accent-blue);
      padding: var(--space-2) 0 var(--space-2) var(--space-6);
      max-width: 380px;
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }

    .hero-statement-label {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      letter-spacing: 0.14em;
      color: var(--accent-blue);
    }

    .hero-statement-quote {
      font-family: var(--font-sans);
      font-size: 1.2rem;
      line-height: 1.55;
      color: var(--text-primary);
      margin: 0;
    }

    .hero-statement-meta {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      line-height: 1.6;
      color: var(--text-muted);
      margin: 0;
    }

    @media (max-width: 900px) {
      .hero-section {
        min-height: auto;
        padding-top: calc(var(--nav-height) + var(--space-6));
        padding-bottom: var(--space-6);
      }
      .hero-container {
        grid-template-columns: 1fr;
        gap: var(--space-8);
      }
      .hero-content {
        align-items: center;
        text-align: center;
      }
      .hero-subtitle {
        margin: 0 auto;
      }
      .hero-ticker {
        margin: 0 auto;
      }
      .hero-metrics {
        justify-content: center;
      }
      .hero-actions {
        justify-content: center;
      }
      .hero-visual {
        justify-content: center;
      }
      .hero-statement {
        text-align: left;
        margin: 0 auto;
      }
    }

    @media (max-width: 600px) {
      .hero-metrics {
        gap: var(--space-3);
        width: 100%;
        justify-content: space-between;
        max-width: 400px;
      }
      .hero-metric-val { font-size: 0.92rem; }
      .hero-metric-lbl { font-size: 0.65rem; }
      .hero-actions .btn {
        padding: 0.55rem 0.85rem;
        font-size: 0.78rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .hero-word, .hero-stagger {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `;
  document.head.appendChild(style);

  return section;
}

export function initHome() {
  const section = document.getElementById('home');
  if (!section) return;

  // Hydrate dynamic profile settings (hero description, quote, resume)
  profileService.getProfile().then((profile) => {
    const subEl = section.querySelector('.hero-subtitle');
    if (subEl && profile.heroSubtitle) subEl.textContent = profile.heroSubtitle;

    const quoteEl = section.querySelector('.hero-statement-quote');
    if (quoteEl && profile.aboutQuote) quoteEl.textContent = profile.aboutQuote;

    const metaEl = section.querySelector('.hero-statement-meta');
    if (metaEl && profile.aboutMetaQuote) metaEl.textContent = profile.aboutMetaQuote;

    const resumeBtn = document.getElementById('hero-resume');
    if (resumeBtn && profile.resumeUrl) resumeBtn.href = profile.resumeUrl;
  }).catch(() => {});

  // 1. Focus ticker rotation (smooth crossfade)
  const focusTopics = [
    'MULTI-AGENT ORCHESTRATION',
    'HYBRID RAG & VECTOR SEARCH',
    'DETERMINISTIC TOOL CALLING',
    'LLM EVALS & GUARDRAILS',
  ];
  const tickerEl = document.getElementById('hero-ticker-value');
  let tickerIdx = 0;
  let tickerInterval = null;

  if (tickerEl) {
    tickerInterval = setInterval(() => {
      tickerEl.classList.add('is-swapping');
      setTimeout(() => {
        tickerIdx = (tickerIdx + 1) % focusTopics.length;
        tickerEl.textContent = focusTopics[tickerIdx];
        tickerEl.classList.remove('is-swapping');
      }, 260);
    }, 2800);
  }

  // 2. Cursor-reactive spotlight
  const spotlight = document.getElementById('hero-spotlight');
  let mouseX = window.innerWidth * 0.6;
  let mouseY = window.innerHeight * 0.4;

  function onPointerMove(e) {
    const rect = section.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    mouseX = relX;
    mouseY = relY;

    if (spotlight) {
      spotlight.style.setProperty('--mx', `${relX}px`);
      spotlight.style.setProperty('--my', `${relY}px`);
    }
  }

  section.addEventListener('pointermove', onPointerMove, { passive: true });

  // 4. Topographic Wave-Field Canvas (replaces generic floating dots)
  const canvas = document.getElementById('hero-field-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animFrameId = null;
  let time = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = section.clientWidth * dpr;
    canvas.height = section.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawField() {
    const w = section.clientWidth;
    const h = section.clientHeight;
    ctx.clearRect(0, 0, w, h);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const rows = 9;
    const stepX = 28;
    time += 0.012;

    for (let r = 0; r < rows; r++) {
      const baseY = (h * 0.2) + (r / (rows - 1)) * (h * 0.65);
      const alpha = 0.05 + (r / rows) * 0.09;
      ctx.beginPath();
      ctx.strokeStyle = r % 3 === 0
        ? (isLight ? `rgba(217, 119, 6, ${alpha * 1.6})` : `rgba(245, 158, 11, ${alpha * 1.4})`)
        : (isLight ? `rgba(71, 85, 105, ${alpha * 1.1})` : `rgba(148, 163, 184, ${alpha})`);
      ctx.lineWidth = r % 3 === 0 ? 1.15 : 0.8;

      for (let x = 0; x <= w + stepX; x += stepX) {
        const wave1 = Math.sin(x * 0.0045 + time + r * 0.55) * 18;
        const wave2 = Math.cos(x * 0.009 - time * 0.7 + r) * 7;

        // Subtle cursor ripple
        const dx = x - mouseX;
        const dy = baseY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const ripple = dist < 200 ? Math.sin((1 - dist / 200) * Math.PI) * -18 : 0;

        const y = baseY + wave1 + wave2 + ripple;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    animFrameId = requestAnimationFrame(drawField);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  drawField();

  return () => {
    cancelAnimationFrame(animFrameId);
    clearInterval(tickerInterval);
    section.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', resize);
  };
}
