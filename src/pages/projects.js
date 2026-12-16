import { createProjectCard } from '../components/projectCard.js';
import { projectService } from '../services/projectService.js';
import { observeReveal } from '../utils/scrollReveal.js';

// Seed projects shown when backend is unavailable
const SEED_PROJECTS = [
  {
    _id: 'seed-1',
    title: 'AI Workspace',
    description: 'Production-ready AI platform for business productivity and event management, powered by LLM-based agents and dynamic tool calling. Implemented LLM-based tool calling that dynamically selects and executes appropriate tools based on user intent, enabling automated multi-step workflows across RAG, web search, document generation, and AI services.',
    features: [
      'AI Chat with dynamic tool selection',
      'RAG Knowledge Assistant',
      'Web Search integration',
      'AI Estimate Generator',
      'AI File Generator',
      'Event Image Enhancer',
      'File Management System',
    ],
    technologies: ['AI Agents', 'OpenAI', 'RAG', 'ChromaDB', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS'],
    githubUrl: '',
    demoUrl: '',
    imageUrl: '',
    featured: true,
    published: true,
    category: 'AI Agent Platform',
    order: 0,
  },
  {
    _id: 'seed-2',
    title: 'AI Time Travel Photobooth',
    description: 'Generative AI photobooth application that transforms user photos into different historical eras and futuristic time periods using advanced image generation and prompt engineering.',
    features: [
      'Historical time-period photo transformations',
      'Futuristic era transformations',
      'Gemini-powered image generation',
      'Advanced prompt engineering pipeline',
      'AI image processing workflow',
    ],
    technologies: ['Generative AI', 'Google Gemini', 'Image Generation', 'Prompt Engineering', 'FastAPI', 'Python'],
    githubUrl: '',
    demoUrl: '',
    imageUrl: '',
    featured: false,
    published: true,
    category: 'Generative AI',
    order: 1,
  },
];

export function createProjects() {
  const section = document.createElement('section');
  section.id = 'projects';
  section.className = 'projects-section-100vh';

  section.innerHTML = `
    <div class="container projects-shell">
      <div class="projects-topbar">
        <div class="projects-heading">
          <div class="section-label reveal"><span class="dot"></span>Projects</div>
          <h2 class="section-title reveal" style="margin-bottom:0;">AI-Powered <span>Work</span></h2>
        </div>

        <div class="projects-controls" id="projects-controls">
          <span class="projects-counter" id="projects-counter">01 / 01</span>
          <div class="projects-nav-btns">
            <button type="button" class="projects-nav-btn" id="projects-prev" aria-label="Previous project">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <button type="button" class="projects-nav-btn" id="projects-next" aria-label="Next project">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div class="projects-viewport" id="projects-viewport" tabindex="0" aria-label="Projects horizontal slider">
        <div id="projects-grid" class="projects-track">
          <div class="projects-loading" id="projects-loading">
            <div class="spinner"></div>
            <span>Loading projects...</span>
          </div>
        </div>
      </div>

      <div class="projects-dots" id="projects-dots" aria-label="Project slide indicators"></div>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    .projects-section-100vh {
      height: 100vh;
      min-height: 100vh;
      max-height: 100vh;
      overflow: hidden;
      display: flex;
      align-items: stretch;
      padding-top: calc(var(--nav-height) + var(--space-3));
      padding-bottom: var(--space-3);
      box-sizing: border-box;
      position: relative;
    }

    .projects-shell {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: var(--space-3);
      height: 100%;
      max-width: 1240px;
      width: 100%;
    }

    .projects-topbar {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--space-4);
      flex-shrink: 0;
    }

    .projects-heading .section-label {
      margin-bottom: var(--space-1);
    }

    .projects-controls {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }

    .projects-counter {
      font-family: var(--font-mono);
      font-size: var(--fs-sm);
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.06em;
    }

    .projects-nav-btns {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }

    .projects-nav-btn {
      width: 38px;
      height: 38px;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-color);
      background: var(--bg-card);
      color: var(--text-primary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color var(--transition-fast), color var(--transition-fast), background var(--transition-fast);
    }

    .projects-nav-btn:hover:not(:disabled) {
      border-color: var(--accent-blue);
      color: var(--accent-blue);
    }

    .projects-nav-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    /* Horizontal Snap Viewport */
    .projects-viewport {
      width: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;
      scrollbar-width: none;
      -ms-overflow-style: none;
      outline: none;
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
    }

    .projects-viewport::-webkit-scrollbar {
      display: none;
    }

    .projects-track {
      display: flex;
      width: 100%;
      height: 100%;
      align-items: center;
    }

    .project-slide {
      flex: 0 0 100%;
      width: 100%;
      scroll-snap-align: center;
      scroll-snap-stop: always;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: var(--space-1);
      box-sizing: border-box;
      height: 100%;
    }

    /* Frame each card cleanly inside the exact remaining viewport height */
    .project-slide .project-card {
      width: 100%;
      max-width: 1180px;
      height: 100%;
      max-height: 620px;
      display: grid;
      grid-template-columns: 1.05fr 1.15fr;
      overflow: hidden;
    }

    .project-slide .project-card__image {
      height: 100%;
      min-height: 0;
      max-height: 100%;
    }

    .project-slide .project-card__body {
      overflow-y: auto;
      scrollbar-width: thin;
      padding: var(--space-5) var(--space-6);
      gap: var(--space-2);
      justify-content: flex-start;
    }

    .project-slide .project-card__title {
      font-size: clamp(1.25rem, 1.8vw, 1.6rem);
      margin: 0;
    }

    .project-slide .project-card__desc {
      font-size: var(--fs-sm);
      line-height: 1.5;
      margin: 0;
    }

    .project-slide .project-card__features {
      gap: 3px;
      font-size: var(--fs-xs);
      margin: 0;
    }

    .project-slide .project-card__tech {
      gap: 6px;
    }

    .project-slide .project-card__tech .badge {
      font-size: 0.7rem;
      padding: 0.2rem 0.55rem;
    }

    .projects-dots {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .projects-dot {
      width: 8px;
      height: 8px;
      border-radius: 9999px;
      border: none;
      padding: 0;
      background: var(--border-color);
      cursor: pointer;
      transition: width var(--transition-normal), background var(--transition-fast);
    }

    .projects-dot.is-active {
      width: 24px;
      background: var(--accent-blue);
    }

    .projects-loading,
    .projects-empty {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--space-3);
      padding: var(--space-12);
      color: var(--text-muted);
      font-size: var(--fs-sm);
      text-align: center;
    }

    .projects-empty h3 {
      font-size: var(--fs-xl);
      color: var(--text-secondary);
      margin-bottom: var(--space-2);
    }

    @media (max-width: 768px) {
      .projects-section-100vh {
        padding-bottom: 78px;
      }

      .projects-shell {
        gap: var(--space-3);
        max-height: calc(100vh - var(--nav-height) - 86px);
      }

      .projects-topbar {
        align-items: center;
      }

      .project-slide .project-card {
        grid-template-columns: 1fr;
        height: 100%;
        min-height: 0;
        max-height: 100%;
      }

      .project-slide .project-card__image {
        height: 190px;
        min-height: 190px;
        max-height: 190px;
      }

      .project-slide .project-card__body {
        padding: var(--space-4);
      }

      .project-slide .project-card__features {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);

  return section;
}

export async function initProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  try {
    const data = await projectService.getPublishedProjects();
    const projects = data.data && data.data.length > 0 ? data.data : SEED_PROJECTS;
    renderProjects(grid, projects);
  } catch {
    renderProjects(grid, SEED_PROJECTS);
  }
}

function renderProjects(grid, projects) {
  grid.innerHTML = '';

  const dotsContainer = document.getElementById('projects-dots');
  const counterEl = document.getElementById('projects-counter');
  const prevBtn = document.getElementById('projects-prev');
  const nextBtn = document.getElementById('projects-next');
  const viewport = document.getElementById('projects-viewport');

  if (!projects || projects.length === 0) {
    grid.innerHTML = `
      <div class="projects-empty">
        <h3>No Projects Yet</h3>
        <p>Projects will appear here once added via the admin panel.</p>
      </div>`;
    if (counterEl) counterEl.textContent = '00 / 00';
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
    if (dotsContainer) dotsContainer.innerHTML = '';
    return;
  }

  // Featured first
  const featured = projects.filter(p => p.featured);
  const rest = projects.filter(p => !p.featured);
  const ordered = [...featured, ...rest];

  ordered.forEach((project) => {
    const slide = document.createElement('div');
    slide.className = 'project-slide';
    const card = createProjectCard(project, false);
    slide.appendChild(card);
    grid.appendChild(slide);
  });

  observeReveal(grid);

  const total = ordered.length;
  let currentIndex = 0;
  let autoSlideTimer = null;
  let isPaused = false;

  if (dotsContainer) {
    dotsContainer.innerHTML = ordered
      .map((_, i) => `<button type="button" class="projects-dot ${i === 0 ? 'is-active' : ''}" data-slide="${i}" aria-label="Go to project ${i + 1}"></button>`)
      .join('');
  }

  function formatNum(n) {
    return String(n).padStart(2, '0');
  }

  function updateUI(index) {
    currentIndex = Math.max(0, Math.min(total - 1, index));
    if (counterEl) counterEl.textContent = `${formatNum(currentIndex + 1)} / ${formatNum(total)}`;
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === total - 1;
    if (dotsContainer) {
      dotsContainer.querySelectorAll('.projects-dot').forEach((dot, i) => {
        dot.classList.toggle('is-active', i === currentIndex);
      });
    }
  }

  function startAutoSlide() {
    clearInterval(autoSlideTimer);
    if (total <= 1) return;
    autoSlideTimer = setInterval(() => {
      if (!isPaused) {
        goToSlide((currentIndex + 1) % total, false);
      }
    }, 8000);
  }

  function goToSlide(index, resetTimer = true) {
    if (!viewport) return;
    const clamped = Math.max(0, Math.min(total - 1, index));
    viewport.scrollTo({
      left: clamped * viewport.clientWidth,
      behavior: 'smooth',
    });
    updateUI(clamped);
    if (resetTimer) startAutoSlide();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  if (dotsContainer) {
    dotsContainer.querySelectorAll('.projects-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide));
      });
    });
  }

  if (viewport) {
    let scrollTimeout = null;
    viewport.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const w = viewport.clientWidth || 1;
        const idx = Math.round(viewport.scrollLeft / w);
        updateUI(idx);
      }, 60);
    }, { passive: true });

    viewport.addEventListener('pointerenter', () => { isPaused = true; });
    viewport.addEventListener('pointerleave', () => { isPaused = false; });

    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(currentIndex - 1);
      }
    });
  }

  updateUI(0);
  startAutoSlide();
}
