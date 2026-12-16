import { profileService } from '../services/profileService.js';

export function createAbout() {
  const section = document.createElement('section');
  section.id = 'about';
  section.className = 'section section-alt';

  section.innerHTML = `
    <div class="container about-container">
      <div class="about-layout">
        <!-- Left Column: Portrait & Metadata -->
        <aside class="about-aside reveal-left">
          <div class="about-portrait-frame">
            <img
              src="/profile.jpg"
              alt="Jayanth T R — AI Engineer"
              class="about-portrait-img"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="about-portrait-fallback">JTR</div>
          </div>

          <dl class="about-meta-list">
            <div class="about-meta-row">
              <dt>Role</dt>
              <dd>AI Engineer</dd>
            </div>
            <div class="about-meta-row">
              <dt>Location</dt>
              <dd>Bengaluru, India</dd>
            </div>
            <div class="about-meta-row">
              <dt>Experience</dt>
              <dd>1.6+ Years</dd>
            </div>
            <div class="about-meta-row">
              <dt>Email</dt>
              <dd><a href="mailto:jayanthtr67@gmail.com">jayanthtr67@gmail.com</a></dd>
            </div>
            <div class="about-meta-row">
              <dt>Phone</dt>
              <dd><a href="tel:+919342160653">+91 93421 60653</a></dd>
            </div>
          </dl>
        </aside>

        <!-- Right Column: Editorial Bio & Core Capabilities -->
        <div class="about-main reveal-right">
          <div class="about-header">
            <div class="section-label"><span class="dot"></span>About</div>
            <h2 class="about-heading">
              Turning AI research into <span>reliable systems.</span>
            </h2>
          </div>

          <div class="about-bio">
            <p>
              I'm <strong>Jayanth T R</strong>, an AI Engineer based in Bengaluru with
              <strong>1.6+ years of hands-on experience</strong> building production AI applications
              from prototype to deployment.
            </p>
            <p>
              My work focuses on <strong>AI Agents</strong>, <strong>Advanced RAG</strong>, and
              <strong>Prompt Engineering</strong>—designing systems that dynamically select tools,
              combine dense semantic search with sparse keyword matching via <strong>Hybrid Search</strong>,
              and ground LLM responses using <strong>ChromaDB</strong>, <strong>Python</strong>, and <strong>FastAPI</strong>.
            </p>
          </div>

          <div class="about-pillars stagger-children">
            <div class="about-pillar">
              <span class="about-pillar-num">01</span>
              <h3 class="about-pillar-title">AI Agents &amp; Tool Calling</h3>
              <p class="about-pillar-desc">Dynamic tool selection, function calling, and multi-step agentic workflows.</p>
            </div>
            <div class="about-pillar">
              <span class="about-pillar-num">02</span>
              <h3 class="about-pillar-title">Advanced RAG &amp; Hybrid Search</h3>
              <p class="about-pillar-desc">Dense + BM25 hybrid retrieval, re-ranking, chunking strategies, and ChromaDB vector search.</p>
            </div>
            <div class="about-pillar">
              <span class="about-pillar-num">03</span>
              <h3 class="about-pillar-title">Prompt Engineering</h3>
              <p class="about-pillar-desc">Structured outputs, few-shot &amp; chain-of-thought prompting, and reliable guardrails.</p>
            </div>
            <div class="about-pillar">
              <span class="about-pillar-num">04</span>
              <h3 class="about-pillar-title">LLM Ecosystems &amp; APIs</h3>
              <p class="about-pillar-desc">Production integrations with OpenAI, Google Gemini, Hugging Face, Python, and FastAPI.</p>
            </div>
          </div>

          <div class="about-actions">
            <a href="#projects" class="btn btn-primary btn-md">View Projects</a>
            <a href="/jayanth-resume.pdf" id="about-resume-btn" download="Jayanth_TR_Resume.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-md">Download Resume</a>
          </div>
        </div>
      </div>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    #about {
      padding: var(--space-20) 0;
      position: relative;
    }

    .about-container {
      max-width: 1080px;
    }

    .about-layout {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: var(--space-12);
      align-items: start;
    }

    /* ── Left Column: Portrait & Metadata ───────────────── */
    .about-aside {
      display: flex;
      flex-direction: column;
      gap: var(--space-6);
    }

    .about-portrait-frame {
      width: 100%;
      aspect-ratio: 4 / 4.4;
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--border-color);
      background: var(--bg-card);
      position: relative;
    }

    .about-portrait-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
      transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .about-portrait-frame:hover .about-portrait-img {
      transform: scale(1.03);
    }

    .about-portrait-fallback {
      display: none;
      width: 100%;
      height: 100%;
      align-items: center;
      justify-content: center;
      background: var(--bg-card);
      font-family: var(--font-display, var(--font-sans));
      font-size: 2.5rem;
      font-weight: var(--fw-bold);
      color: var(--accent-blue);
      letter-spacing: 0.04em;
    }

    .about-meta-list {
      margin: 0;
      border-top: 1px solid var(--border-color);
    }

    .about-meta-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: var(--space-3);
      padding: 0.65rem 0;
      border-bottom: 1px solid var(--border-color);
      font-size: var(--fs-xs);
    }

    .about-meta-row dt {
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
      flex-shrink: 0;
    }

    .about-meta-row dd {
      margin: 0;
      color: var(--text-primary);
      font-weight: var(--fw-medium);
      text-align: right;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .about-meta-row dd a {
      color: var(--text-primary);
      text-decoration: none;
      transition: color var(--transition-fast);
    }

    .about-meta-row dd a:hover {
      color: var(--accent-blue);
    }

    /* ── Right Column: Editorial Bio & Pillars ──────────── */
    .about-main {
      display: flex;
      flex-direction: column;
      gap: var(--space-6);
    }

    .about-header .section-label {
      margin-bottom: var(--space-2);
    }

    .about-heading {
      font-family: var(--font-display, var(--font-sans));
      font-size: clamp(1.85rem, 3.2vw, 2.5rem);
      font-weight: var(--fw-bold);
      line-height: 1.15;
      letter-spacing: -0.02em;
      color: var(--text-primary);
      margin: 0;
    }

    .about-heading span {
      color: var(--accent-blue);
    }

    .about-bio {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .about-bio p {
      font-size: var(--fs-base);
      line-height: 1.75;
      color: var(--text-secondary);
      margin: 0;
    }

    .about-bio strong {
      color: var(--text-primary);
      font-weight: var(--fw-semi);
    }

    /* 2x2 Hairline Capability Grid */
    .about-pillars {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--space-6) var(--space-8);
      padding-top: var(--space-2);
    }

    .about-pillar {
      border-top: 1px solid var(--border-color);
      padding-top: var(--space-4);
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
      transition: border-color var(--transition-fast);
    }

    .about-pillar:hover {
      border-top-color: var(--accent-blue);
    }

    .about-pillar-num {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--accent-blue);
      letter-spacing: 0.1em;
    }

    .about-pillar-title {
      font-family: var(--font-display, var(--font-sans));
      font-size: var(--fs-base);
      font-weight: var(--fw-semi);
      color: var(--text-primary);
      margin: 0;
    }

    .about-pillar-desc {
      font-size: var(--fs-sm);
      line-height: 1.55;
      color: var(--text-muted);
      margin: 0;
    }

    .about-actions {
      display: flex;
      gap: var(--space-3);
      flex-wrap: wrap;
      padding-top: var(--space-2);
    }

    @media (max-width: 900px) {
      .about-layout {
        grid-template-columns: 1fr;
        gap: var(--space-8);
      }
      .about-aside {
        max-width: 340px;
        margin: 0 auto;
        width: 100%;
      }
    }

    @media (max-width: 600px) {
      #about {
        padding: var(--space-12) 0;
      }
      .about-pillars {
        grid-template-columns: 1fr;
        gap: var(--space-5);
      }
    }
  `;
  document.head.appendChild(style);

  // Hydrate dynamic profile photo, resume, bio, and metadata
  profileService.getProfile().then((profile) => {
    const img = section.querySelector('.about-portrait-img');
    const fallback = section.querySelector('.about-portrait-fallback');
    if (img && profile.profilePhoto) {
      img.style.display = 'block';
      if (fallback) fallback.style.display = 'none';
      img.src = profile.profilePhoto;
    }

    const resumeBtn = section.querySelector('#about-resume-btn');
    if (resumeBtn && profile.resumeUrl) resumeBtn.href = profile.resumeUrl;

    const bioPs = section.querySelectorAll('.about-bio p');
    if (bioPs[0] && profile.aboutBio1) bioPs[0].textContent = profile.aboutBio1;
    if (bioPs[1] && profile.aboutBio2) bioPs[1].textContent = profile.aboutBio2;

    const metaValues = section.querySelectorAll('.about-meta-row dd');
    if (metaValues[0] && profile.role) metaValues[0].textContent = profile.role;
    if (metaValues[1] && profile.location) metaValues[1].textContent = profile.location;
    if (metaValues[2] && profile.experience) metaValues[2].textContent = profile.experience;
    if (metaValues[3] && profile.email) {
      const a = metaValues[3].querySelector('a');
      if (a) { a.href = `mailto:${profile.email}`; a.textContent = profile.email; }
    }
    if (metaValues[4] && profile.phone) {
      const a = metaValues[4].querySelector('a');
      if (a) { a.href = `tel:${profile.phone.replace(/\s+/g, '')}`; a.textContent = profile.phone; }
    }
  }).catch(() => {});

  return section;
}
