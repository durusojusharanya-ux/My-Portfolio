/**
 * script.js — Premium Portfolio Interactions
 * Durusoju Sharanya · Portfolio
 *
 * Features:
 *  1. Dark/light theme (default dark, localStorage persistence)
 *  2. Mobile navigation (accessible, keyboard-trapped)
 *  3. Reading progress bar
 *  4. Active nav link (IntersectionObserver)
 *  5. Scroll reveal animations
 *  6. Typewriter effect (reduced-motion safe)
 *  7. Project rendering, filter, and search
 *  8. Project detail modal (focus-managed)
 *  9. Copy email with toast feedback
 * 10. Back-to-top button
 * 11. Smooth scroll with header offset
 * 12. Resume PDF availability check
 * 13. Footer year
 */

'use strict';

/* Mark JS availability so CSS can fail-safe reveal animations */
document.documentElement.setAttribute('data-js', '');

/* ============================================================
   CONFIG — EDIT PERSONAL DETAILS HERE
   ============================================================ */
const CONFIG = {
  email:          'durusojusharanya@gmail.com',
  resumePath:     'assets/resume/Sharanya-Resume.pdf',
  showPhone:      false,
  phone:          '',
  githubUrl:      'https://github.com/durusojusharanya-ux',
  linkedinUrl:    'https://in.linkedin.com/in/durusoju-sharanya-827880354',
};

/* ============================================================
   PROJECT DATA
   ============================================================ */
const PROJECTS = [
  {
    id: 'eventra',
    title: 'Eventra',
    subtitle: 'Event Management Platform',
    categories: ['web'],
    status: { label: 'Active', cls: 'status-active' },
    image: 'assets/project-images/eventra.png',
    cover: 'eventra',
    coverEmoji: '📅',
    shortDesc: 'A team-built event management platform for discovering events, registering as a participant, and managing event workflows through a clean, responsive interface.',
    overview: 'Eventra is a full-stack event management web application built to simplify how users discover, create, and manage events. It supports two primary roles — Organizers who create and publish events with custom parameters, and Attendees who browse schedules, register, and track attendance status.',
    purpose:  'To eliminate the friction in event discovery and registration by giving both event creators and participants a single, intuitive platform tailored to their needs.',
    solution: 'Developed a responsive React front-end connected to a Node.js/Express back-end with MongoDB for persistent storage. Implemented role-based dashboards, authentication, and an event feed with categorized search.',
    myContrib:'Contributed to the front-end component architecture using React, helped design the UI and user flows, integrated REST API endpoints, and crafted the responsive layout and styling with Tailwind CSS.',
    challenges:'Managing real-time state across two user roles without a WebSocket layer, and ensuring the UI remained consistent across breakpoints and device types.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Git', 'GitHub'],
    github: 'https://github.com/durusojusharanya-ux/Eventra',
    demo: null,
    note: null,
  },
  {
    id: 'shield',
    title: 'S.H.I.E.L.D.',
    subtitle: 'Space Hazard Identification & Environmental Logistics Device',
    categories: ['ai', 'hackathon'],
    status: { label: 'Active', cls: 'status-active' },
    image: 'assets/project-images/shield.png',
    cover: 'shield',
    coverEmoji: '🛡️',
    shortDesc: 'A lunar rover simulation and command-centre prototype built for NASA Space Apps Challenge 2026 — our team reached the Top 10 Pre-Qualifier stage.',
    overview: 'S.H.I.E.L.D. is a hackathon prototype exploring a lunar rover command-and-control dashboard. It visualizes telemetry data including rover system health, battery reserves, thermal sensor readings, and simulated environmental hazard alerts — coupled with a fallback-mode concept for handling communication signal disruption.',
    purpose:  'To prototype an accessible mission-control interface that demonstrates how ground operators might monitor and respond to lunar rover telemetry, hazard alerts, and emergency resilience scenarios.',
    solution: 'Built an interactive simulation dashboard featuring Recharts-powered telemetry graphs, animated status indicators using Framer Motion, and a fallback UI state for simulated signal loss. Backed by a Node.js/Express API serving simulated lunar sensor feeds.',
    myContrib:'Led the front-end component development and data visualization layer; built the telemetry chart components using Recharts, implemented UI animations, worked on the fallback-mode UI logic, and contributed to overall visual design.',
    challenges:'Representing multi-dimensional telemetry data clearly in a compact UI within a tight hackathon timeline, while also building a graceful degradation state for simulated connectivity failure.',
    technologies: ['React', 'Vite', 'Framer Motion', 'Recharts', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/durusojusharanya-ux/S.H.I.E.L.D',
    demo: null,
    note: 'S.H.I.E.L.D. is an active lunar command-centre hackathon prototype repository hosted at github.com/durusojusharanya-ux/S.H.I.E.L.D.',
  },
  {
    id: 'talentlens',
    title: 'TalentLens AI',
    subtitle: 'AI-Powered Resume Screening & Recruitment Intelligence Platform',
    categories: ['ai', 'web'],
    status: { label: 'Active', cls: 'status-active' },
    image: 'assets/project-images/talentlens.png',
    cover: 'talentlens',
    coverEmoji: '🎯',
    shortDesc: 'An explainable, privacy-first AI resume screening and recruitment intelligence SaaS platform built with FastAPI, scikit-learn TF-IDF, React 19, and TypeScript.',
    overview: 'TalentLens AI is an end-to-end recruitment intelligence and candidate ranking platform engineered for hiring teams and engineering managers. It eliminates recruiter fatigue while solving cloud AI privacy risks by running an explainable mathematical matching engine (TF-IDF vector overlap + cosine similarity) with high-fidelity PDF extraction entirely locally with 100% data sovereignty.',
    purpose:  'To provide defensible, ethical, and evidence-backed candidate screening that delivers instant clarity into skill matching while guaranteeing candidate PII privacy through zero cloud API dependencies.',
    solution: 'Built a high-performance FastAPI backend with scikit-learn for TF-IDF n-gram vectorization and PyMuPDF for resume parsing, combined with a modern React 19 / TypeScript single-page application featuring side-by-side comparison for up to 4 candidates, a 6-stage recruitment funnel, interview workspace, and auditable markdown report generation.',
    myContrib:'Architected the full-stack system and matching pipeline: implemented the mathematical TF-IDF scoring algorithm with boundary-safe skill extraction, developed FastAPI REST endpoints, and built the responsive colorful AI SaaS dashboard in React 19 with candidate comparison matrices and activity timelines.',
    challenges:'Eliminating false-positive skill matches without relying on costly third-party cloud LLMs, parsing unstructured multi-page PDF resume layouts reliably, and engineering a transparent multi-candidate comparison matrix with granular evidence citations.',
    technologies: ['FastAPI', 'Python', 'scikit-learn', 'TF-IDF', 'React 19', 'TypeScript', 'Vite', 'PyMuPDF'],
    github: 'https://github.com/durusojusharanya-ux/TalentLens-Ai',
    demo: null,
    note: 'TalentLens AI is an active public open-source project hosted at github.com/durusojusharanya-ux/TalentLens-Ai featuring 100% private local execution with zero cloud AI API fees.',
  },
];

/* ============================================================
   UTILITY
   ============================================================ */
function $(id)  { return document.getElementById(id); }
function $$(sel){ return document.querySelectorAll(sel); }

function safeLS(action, key, value) {
  try {
    if (action === 'get') return localStorage.getItem(key);
    if (action === 'set') localStorage.setItem(key, value);
  } catch (_) { /* storage unavailable */ }
  return null;
}

/* ============================================================
   THEME TOGGLE
   ============================================================ */
const THEME_KEY = 'sharanya-theme';

function getInitialTheme() {
  const stored = safeLS('get', THEME_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  // Requirement: at first the portfolio should always open in dark theme
  return 'dark';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';

  const moonIcon = $('icon-moon');
  const sunIcon  = $('icon-sun');
  const themeBtn = $('theme-toggle');

  if (moonIcon) moonIcon.style.display = isDark ? 'block' : 'none';
  if (sunIcon)  sunIcon.style.display  = isDark ? 'none'  : 'block';
  if (themeBtn) themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');

  safeLS('set', THEME_KEY, theme);
}

// Apply theme before paint to avoid flash
applyTheme(getInitialTheme());

document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = $('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
});

/* ============================================================
   MOBILE NAVIGATION
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn   = $('mobile-menu-btn');
  const primaryNav= $('primary-nav');
  const overlay   = $('mobile-overlay');
  let   navOpen   = false;

  if (!menuBtn || !primaryNav || !overlay) return;

  function openNav() {
    navOpen = true;
    primaryNav.classList.add('open');
    overlay.classList.add('active');
    overlay.removeAttribute('aria-hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close navigation menu');
    document.body.style.overflow = 'hidden';
    const firstLink = primaryNav.querySelector('.nav-link');
    if (firstLink) firstLink.focus();
  }

  function closeNav() {
    navOpen = false;
    primaryNav.classList.remove('open');
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
    menuBtn.focus();
  }

  menuBtn.addEventListener('click', () => navOpen ? closeNav() : openNav());
  overlay.addEventListener('click', closeNav);

  // Close on nav link click
  primaryNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => { if (navOpen) closeNav(); });
  });

  // Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navOpen) closeNav();
  });

  // Focus trap inside mobile nav
  document.addEventListener('keydown', e => {
    if (!navOpen || e.key !== 'Tab') return;
    const focusable = [...primaryNav.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Close on viewport widen past breakpoint
  const mq = window.matchMedia('(min-width: 901px)');
  const handleMQ = e => { if (e.matches && navOpen) closeNav(); };
  if (mq.addEventListener) mq.addEventListener('change', handleMQ);
  else mq.addListener(handleMQ);
});

/* ============================================================
   HEADER SCROLL EFFECT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const header = $('site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
});

/* ============================================================
   READING PROGRESS BAR
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const bar = $('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const doc  = document.documentElement;
    const scrolled = doc.scrollTop || document.body.scrollTop;
    const total = doc.scrollHeight - doc.clientHeight;
    bar.style.width = total > 0 ? (scrolled / total * 100) + '%' : '0%';
  }, { passive: true });
});

/* ============================================================
   ACTIVE NAV LINK (IntersectionObserver)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link[data-section]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const active = link.dataset.section === id;
          link.classList.toggle('active', active);
          link.setAttribute('aria-current', active ? 'page' : 'false');
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));
});

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
let revealObserver = null;

function observeReveal(el) {
  if (!el || el.classList.contains('visible')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.classList.add('visible');
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }
  revealObserver.observe(el);
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  $$('.reveal').forEach(observeReveal);

  // Failsafe: if anything remains hidden after load + settle, reveal it
  window.setTimeout(() => {
    $$('.reveal:not(.visible)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) el.classList.add('visible');
    });
  }, 2500);
});

/* ============================================================
   TYPEWRITER EFFECT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const el = $('typewriter');
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = 'AI & Machine Learning';
    return;
  }

  const phrases = [
    'AI & Machine Learning',
    'Full-Stack Development',
    'App Development',
    'Data-Driven Solutions',
  ];

  let phraseIdx = 0, charIdx = 0, deleting = false;
  const SPEED_TYPE = 65, SPEED_DEL = 35, PAUSE_END = 2200, PAUSE_START = 450;

  function type() {
    const phrase = phrases[phraseIdx];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++charIdx);
      if (charIdx === phrase.length) {
        deleting = true;
        setTimeout(type, PAUSE_END);
        return;
      }
      setTimeout(type, SPEED_TYPE);
    } else {
      el.textContent = phrase.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(type, PAUSE_START);
        return;
      }
      setTimeout(type, SPEED_DEL);
    }
  }
  setTimeout(type, 1000);
});

/* ============================================================
   TOAST
   ============================================================ */
function showToast(message, type = 'success') {
  const container = $('toast-container');
  if (!container) return;

  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    error:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = (icons[type] || '') + message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    // If animation doesn't fire (reduced motion), remove after small delay
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 500);
  }, 2800);
}

/* ============================================================
   COPY EMAIL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const btn        = $('copy-email-btn');
  const liveRegion = $('copy-live-region');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      showToast('Email copied to clipboard!', 'success');
      if (liveRegion) liveRegion.textContent = 'Email copied to clipboard.';
    } catch (_) {
      // Fallback: select the text manually
      const range = document.createRange();
      const el = $('email-value');
      if (el) {
        range.selectNodeContents(el);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
        showToast('Select & copy: ' + CONFIG.email, 'error');
        if (liveRegion) liveRegion.textContent = 'Could not copy automatically. Please copy manually.';
      } else {
        showToast('Cannot access clipboard', 'error');
      }
    }
  });
});

/* ============================================================
   SMOOTH SCROLL (offset for sticky header)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      if (prefersReduced) {
        target.scrollIntoView();
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

/* ============================================================
   BACK TO TOP
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const btn = $('scroll-top-btn');
  if (!btn) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 450);
  }, { passive: true });

  btn.addEventListener('click', () => {
    if (prefersReduced) window.scrollTo(0, 0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/* ============================================================
   FOOTER YEAR
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const el = $('footer-year');
  if (el) el.textContent = new Date().getFullYear();
});

/* ============================================================
   RESUME AVAILABILITY CHECK
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const resumeBtn = $('hero-resume');
  if (!resumeBtn) return;

  const candidatePaths = [
    'assets/Sharanya-Resume.pdf',
    'assets/resume/Sharanya-Resume.pdf',
    CONFIG.resumePath
  ];

  async function checkCandidates() {
    for (const p of candidatePaths) {
      try {
        const res = await fetch(p, { method: 'HEAD' });
        if (res.ok) {
          resumeBtn.href = p;
          resumeBtn.style.display = 'inline-flex';
          return;
        }
      } catch (_) {}
    }
  }

  checkCandidates();
});

/* ============================================================
   PROJECT RENDERING
   ============================================================ */
function githubIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.6-4.04-1.6-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4 11.5 11.5 0 0 1 3 .4c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z"/>
  </svg>`;
}

function externalIconSVG() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>`;
}

function buildProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card reveal';
  card.setAttribute('data-id', project.id);
  card.setAttribute('data-cats', project.categories.join(' '));
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `View details for ${project.title}`);

  const githubBtn = project.github
    ? `<a href="${project.github}" class="project-link link-github" target="_blank" rel="noopener noreferrer" aria-label="${project.title} on GitHub (opens in new tab)" onclick="event.stopPropagation()">${githubIconSVG()} GitHub</a>`
    : `<span class="project-link link-placeholder">Repo coming soon</span>`;

  const demoBtn = project.demo
    ? `<a href="${project.demo}" class="project-link link-demo" target="_blank" rel="noopener noreferrer" aria-label="Live demo (opens in new tab)" onclick="event.stopPropagation()">${externalIconSVG()} Demo</a>`
    : '';

  const coverMedia = project.image
    ? `<div class="project-cover project-cover-img" aria-hidden="true">
        <img src="${project.image}" alt="${project.title} Interface Preview" class="project-img" loading="lazy" />
        <div class="project-cover-overlay">
          <span class="project-overlay-badge">${project.title}</span>
        </div>
      </div>`
    : `<div class="project-cover project-cover-${project.cover}" aria-hidden="true">
        <div class="cover-art">
          <div class="cover-circle"></div>
          <div class="cover-circle"></div>
          <div class="cover-circle"></div>
        </div>
        <div class="cover-title-wrap">
          <span class="cover-emoji">${project.coverEmoji}</span>
          <span class="cover-name">${project.title}</span>
        </div>
      </div>`;

  card.innerHTML = `
    ${coverMedia}
    <div class="project-body">
      <div class="project-header">
        <div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-subtitle">${project.subtitle}</p>
        </div>
        <span class="status-badge ${project.status.cls}">${project.status.label}</span>
      </div>
      <p class="project-desc">${project.shortDesc}</p>
      <div class="project-tech">
        ${project.technologies.slice(0, 5).map(t => `<span class="tech-tag">${t}</span>`).join('')}
        ${project.technologies.length > 5 ? `<span class="tech-tag">+${project.technologies.length - 5}</span>` : ''}
      </div>
      <div class="project-footer">
        <div class="project-links">
          ${githubBtn}
          ${demoBtn}
        </div>
        <button class="view-details-btn" type="button" aria-label="View full details for ${project.title}">
          Details
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  // Open modal on card click or Enter/Space
  function handleOpen(e) {
    if (e.target.closest('a') || e.target.closest('.view-details-btn')) {
      if (!e.target.closest('.view-details-btn')) return; // let links handle themselves
    }
    openModal(project.id);
  }
  card.addEventListener('click', handleOpen);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(project.id); }
  });
  card.querySelector('.view-details-btn')?.addEventListener('click', e => {
    e.stopPropagation();
    openModal(project.id);
  });

  return card;
}

function renderProjects(filter = 'all', query = '') {
  const grid = $('projects-grid');
  const empty = $('no-projects');
  if (!grid) return;

  const q = query.trim().toLowerCase();
  let visible = 0;

  // Remove existing cards
  [...grid.children].forEach(c => c.remove());

  PROJECTS.forEach(project => {
    const catMatch = filter === 'all' || project.categories.includes(filter);
    const qMatch   = !q ||
      project.title.toLowerCase().includes(q) ||
      project.subtitle.toLowerCase().includes(q) ||
      project.technologies.some(t => t.toLowerCase().includes(q));

    if (catMatch && qMatch) {
      grid.appendChild(buildProjectCard(project));
      visible++;
    }
  });

  // Trigger reveal for new cards (reuse shared observer)
  requestAnimationFrame(() => {
    $$('#projects-grid .reveal').forEach((el, i) => {
      el.style.transitionDelay = `${i * 80}ms`;
      observeReveal(el);
    });
  });

  if (empty) empty.classList.toggle('visible', visible === 0);
}

/* ============================================================
   PROJECT FILTERS & SEARCH
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  let currentFilter = 'all';
  let currentSearch = '';

  renderProjects(currentFilter, currentSearch);

  // Filter buttons
  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter || 'all';
      renderProjects(currentFilter, currentSearch);
    });
  });

  // Search
  const searchInput = $('project-search');
  if (searchInput) {
    let searchTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        currentSearch = searchInput.value;
        renderProjects(currentFilter, currentSearch);
      }, 200);
    });
  }
});

/* ============================================================
   PROJECT MODAL
   ============================================================ */
let previouslyFocused = null;

function openModal(projectId) {
  if (projectId === 'campusconnect') projectId = 'talentlens';
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project) return;

  const modal   = $('project-modal');
  const content = $('modal-content');
  if (!modal || !content) return;

  previouslyFocused = document.activeElement;

  const githubBtn = project.github
    ? `<a href="${project.github}" class="btn btn-primary" target="_blank" rel="noopener noreferrer" aria-label="View on GitHub (opens in new tab)">${githubIconSVG()} View on GitHub</a>`
    : '<span class="btn btn-ghost" style="opacity:0.5;cursor:default">Repository Coming Soon</span>';
  const demoBtn = project.demo
    ? `<a href="${project.demo}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer">${externalIconSVG()} Live Demo</a>`
    : '';

  const noteHTML = project.note
    ? `<div class="modal-note" role="note">${project.note}</div>`
    : '';

  const modalCover = project.image
    ? `<div class="modal-cover modal-cover-img" aria-hidden="true">
        <img src="${project.image}" alt="${project.title} Interface Preview" class="modal-cover-full-img" />
        <div class="modal-cover-overlay"></div>
      </div>`
    : `<div class="modal-cover project-cover-${project.cover}" aria-hidden="true">
        <div class="cover-art">
          <div class="cover-circle"></div><div class="cover-circle"></div><div class="cover-circle"></div>
        </div>
        <div class="cover-title-wrap">
          <span class="cover-emoji" style="font-size:3rem">${project.coverEmoji}</span>
          <span class="cover-name" style="font-size:1.5rem">${project.title}</span>
        </div>
      </div>`;

  content.innerHTML = `
    ${modalCover}
    <div class="modal-body">
      <div class="modal-meta">
        <span class="status-badge ${project.status.cls}">${project.status.label}</span>
        ${project.categories.map(c => `<span class="section-label" style="font-size:0.65rem;padding:2px 8px;margin:0">${c.toUpperCase()}</span>`).join('')}
      </div>
      <h2 class="modal-title" id="modal-title-text">${project.title}</h2>
      <p class="modal-subtitle">${project.subtitle}</p>

      <div class="modal-section-title">Overview</div>
      <p class="modal-text">${project.overview}</p>

      <div class="modal-section-title">Purpose</div>
      <p class="modal-text">${project.purpose}</p>

      <div class="modal-section-title">Solution</div>
      <p class="modal-text">${project.solution}</p>

      <div class="modal-section-title">My Contribution</div>
      <p class="modal-text">${project.myContrib}</p>

      <div class="modal-section-title">Challenges &amp; Learning</div>
      <p class="modal-text">${project.challenges}</p>

      <div class="modal-section-title">Tech Stack</div>
      <div class="modal-tech">
        ${project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>

      ${noteHTML}

      <div class="modal-actions">
        ${githubBtn}
        ${demoBtn}
      </div>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  requestAnimationFrame(() => {
    const panel = $('modal-panel');
    if (panel) panel.focus();
  });
}

function closeModal() {
  const modal = $('project-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (previouslyFocused) {
    previouslyFocused.focus();
    previouslyFocused = null;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = $('modal-close');
  const overlay  = $('modal-overlay');
  const panel    = $('modal-panel');

  if (closeBtn)  closeBtn.addEventListener('click', closeModal);
  if (overlay)   overlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const modal = $('project-modal');
      if (modal && modal.classList.contains('open')) closeModal();
    }
  });

  // Focus trap inside modal
  if (panel) {
    panel.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const modal = $('project-modal');
      if (!modal?.classList.contains('open')) return;
      const focusable = [...panel.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )].filter(el => !el.closest('[aria-hidden="true"]'));
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
});

/* ============================================================
   INTERACTIVE DEVELOPER TERMINAL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const form      = $('terminal-form');
  const input     = $('terminal-input');
  const body      = $('terminal-body');
  const quickBtns = $$('.term-quick-btn');

  if (!form || !input || !body) return;

  const history = [];
  let historyIdx = -1;

  const COMMANDS = {
    help: () => `
<div class="term-line"><span class="term-accent">AVAILABLE COMMANDS:</span></div>
<div class="term-line">  <span class="term-highlight">help</span>       - Display this list of available shell commands</div>
<div class="term-line">  <span class="term-highlight">about</span>      - View academic standing, specialization, and engineering focus</div>
<div class="term-line">  <span class="term-highlight">skills</span>     - List verified technical tools, languages, and frameworks</div>
<div class="term-line">  <span class="term-highlight">projects</span>   - Overview of active projects (Eventra, S.H.I.E.L.D., TalentLens AI)</div>
<div class="term-line">  <span class="term-highlight">contact</span>    - Display direct contact channels, GitHub, and LinkedIn</div>
<div class="term-line">  <span class="term-highlight">clear</span>      - Clear the current terminal buffer</div>
`,

    about: () => `
<div class="term-line"><span class="term-accent">DURUSOJU SHARANYA</span></div>
<div class="term-line">--------------------------------------------------</div>
<div class="term-line"><span class="term-highlight">Role:</span>         B.Tech 3rd-Year Student in Artificial Intelligence &amp; Machine Learning</div>
<div class="term-line"><span class="term-highlight">Institution:</span>  Guru Nanak University, Hyderabad, Telangana (2024–2028, ongoing)</div>
<div class="term-line"><span class="term-highlight">Standing:</span>     SGPA: 8.00 | Intermediate: 94.3% | SSC: 92%</div>
<div class="term-line"><span class="term-highlight">Interests:</span>    AI/ML Solutions, Full-Stack Web Dev, Mobile Development (Flutter), UI/UX Design Thinking</div>
<div class="term-line"><span class="term-highlight">Bio:</span>          "I'm passionate about building modern web applications, exploring AI-driven solutions, and creating intuitive digital experiences. I enjoy turning ideas into practical projects while continuously improving my development and design skills."</div>
`,

    skills: () => `
<div class="term-line"><span class="term-accent">VERIFIED TECHNICAL TOOLKIT:</span></div>
<div class="term-line">--------------------------------------------------</div>
<div class="term-line">• <span class="term-highlight">Programming:</span>       Python, Java, C, JavaScript</div>
<div class="term-line">• <span class="term-highlight">Web Development:</span>   HTML, CSS, React.js</div>
<div class="term-line">• <span class="term-highlight">App Development:</span>   Flutter</div>
<div class="term-line">• <span class="term-highlight">Tools &amp; Tech:</span>      VS Code, Cursor, Firebase, Antigravity, Git, GitHub</div>
<div class="term-line">• <span class="term-highlight">Computer Science:</span>  Data Structures and Algorithms, Operating Systems</div>
<div class="term-line">• <span class="term-highlight">Productivity:</span>      UI/UX Design, Design Thinking, Canva, MS Word, MS Excel</div>
`,

    projects: () => `
<div class="term-line"><span class="term-accent">PROJECT PORTFOLIO:</span></div>
<div class="term-line">--------------------------------------------------</div>
<div class="term-line">1. <span class="term-highlight">EVENTRA</span> [Web Development]</div>
<div class="term-line">   - Full-stack event management platform (React, Tailwind CSS, Node.js, Express, MongoDB).</div>
<div class="term-line">   - Public Repo: https://github.com/durusojusharanya-ux/Eventra</div>
<div class="term-line">2. <span class="term-highlight">S.H.I.E.L.D.</span> [AI / Hackathon]</div>
<div class="term-line">   - Space Hazard Identification and Environmental Logistics Device.</div>
<div class="term-line">   - Lunar rover telemetry &amp; hazard simulation dashboard.</div>
<div class="term-line">   - NASA Space Apps Challenge 2026 Top 10 Pre-Qualification Finalist.</div>
<div class="term-line">   - Tech: React, Vite, Framer Motion, Recharts, Node.js, Express, MongoDB.</div>
<div class="term-line">3. <span class="term-highlight">TALENTLENS AI</span> [AI &amp; Machine Learning / Web Development]</div>
<div class="term-line">   - Explainable AI resume screening &amp; recruitment intelligence SaaS platform.</div>
<div class="term-line">   - Tech: FastAPI, Python, scikit-learn (TF-IDF), React 19, TypeScript, PyMuPDF.</div>
<div class="term-line">   - Public Repo: https://github.com/durusojusharanya-ux/TalentLens-Ai</div>
`,

    contact: () => `
<div class="term-line"><span class="term-accent">GET IN TOUCH:</span></div>
<div class="term-line">--------------------------------------------------</div>
<div class="term-line">• <span class="term-highlight">Email:</span>    durusojusharanya@gmail.com</div>
<div class="term-line">• <span class="term-highlight">LinkedIn:</span> https://in.linkedin.com/in/durusoju-sharanya-827880354</div>
<div class="term-line">• <span class="term-highlight">GitHub:</span>   https://github.com/durusojusharanya-ux</div>
<div class="term-line">• <span class="term-highlight">Location:</span> Hyderabad, Telangana, India</div>
`,
  };

  function executeCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    history.push(raw);
    historyIdx = history.length;

    // Echo command line
    const echoLine = document.createElement('div');
    echoLine.className = 'term-line';
    echoLine.innerHTML = `<span class="prompt-user">sharanya</span><span class="prompt-sep">@</span><span class="prompt-host">dev-env</span><span class="prompt-sym">:~$</span> <span class="term-cmd-echo">${escapeHTML(raw)}</span>`;
    body.appendChild(echoLine);

    if (cmd === 'clear') {
      body.innerHTML = `
        <div class="term-line welcome-line"><span class="term-accent">Terminal cleared. Ready for input.</span></div>
        <div class="term-line help-hint">Type <span class="term-highlight">'help'</span> to view available commands.</div>
      `;
      return;
    }

    const outputLine = document.createElement('div');
    outputLine.className = 'term-output-block';

    if (COMMANDS[cmd]) {
      outputLine.innerHTML = COMMANDS[cmd]();
    } else {
      outputLine.innerHTML = `<div class="term-line term-err">zsh: command not found: "${escapeHTML(raw)}". Type <span class="term-highlight">'help'</span> to see valid commands.</div>`;
    }

    body.appendChild(outputLine);
    body.scrollTop = body.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag] || tag));
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    executeCommand(val);
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp') {
      if (historyIdx > 0) {
        historyIdx--;
        input.value = history[historyIdx] || '';
      }
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      if (historyIdx < history.length - 1) {
        historyIdx++;
        input.value = history[historyIdx] || '';
      } else {
        historyIdx = history.length;
        input.value = '';
      }
      e.preventDefault();
    }
  });

  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd;
      if (cmd) {
        input.value = '';
        executeCommand(cmd);
        body.scrollTop = body.scrollHeight;
      }
    });
  });
});

/* ============================================================
   PREMIUM 3D PROJECT CARD TILT & GLOW
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!finePointer.matches || prefersReduced.matches) return;

  const grid = $('projects-grid');
  if (!grid) return;

  grid.addEventListener('pointermove', e => {
    const card = e.target.closest('.project-card');
    if (!card || !grid.contains(card)) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPct = (x / rect.width) - 0.5;
    const yPct = (y / rect.height) - 0.5;

    card.style.setProperty('--glow-x', `${x}px`);
    card.style.setProperty('--glow-y', `${y}px`);
    card.style.transform = `perspective(1000px) rotateX(${-yPct * 12}deg) rotateY(${xPct * 12}deg) translateY(-8px)`;
  });

  grid.addEventListener('pointerleave', e => {
    const card = e.target.closest('.project-card');
    if (card) {
      card.style.transform = '';
    }
  }, true);
});

/* ============================================================
   KEYBOARD COMMAND PALETTE (Ctrl+K / Cmd+K)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const paletteModal = $('command-palette');
  const paletteInput = $('palette-input');
  const paletteList  = $('palette-results');
  const triggerBtn   = $('command-palette-btn');
  const closeBtn     = $('palette-close-btn');
  const overlay      = $('palette-overlay');
  const panel        = $('palette-panel');

  if (!paletteModal || !paletteInput || !paletteList) return;

  let activeIndex = 0;
  let filteredActions = [];
  let prevFocus = null;

  const ACTIONS = [
    // Navigation
    { id: 'nav-hero', group: 'Navigation', icon: '🏠', title: 'Home', desc: 'Return to introduction', action: () => scrollToId('hero') },
    { id: 'nav-terminal', group: 'Navigation', icon: '💻', title: 'Developer Terminal', desc: 'Interactive shell commands', action: () => scrollToId('terminal') },
    { id: 'nav-about', group: 'Navigation', icon: '👤', title: 'About Me', desc: 'Background & bento cards', action: () => scrollToId('about') },
    { id: 'nav-skills', group: 'Navigation', icon: '⚡', title: 'Skills Toolkit', desc: 'Languages, frameworks, tools', action: () => scrollToId('skills') },
    { id: 'nav-projects', group: 'Navigation', icon: '📂', title: 'Selected Projects', desc: 'Explore all project showcases', action: () => scrollToId('projects') },
    { id: 'nav-education', group: 'Navigation', icon: '🎓', title: 'Academic Journey', desc: 'B.Tech, Class XII, Class X', action: () => scrollToId('education') },
    { id: 'nav-achievements', group: 'Navigation', icon: '🏆', title: 'Achievements', desc: 'NASA Space Apps Top 10 Finalist', action: () => scrollToId('achievements') },
    { id: 'nav-certifications', group: 'Navigation', icon: '📜', title: 'Certifications', desc: 'GenAI & Space Apps workshops', action: () => scrollToId('certifications') },
    { id: 'nav-contact', group: 'Navigation', icon: '✉️', title: 'Contact', desc: 'Email, GitHub, LinkedIn', action: () => scrollToId('contact') },

    // Projects
    { id: 'proj-eventra', group: 'Projects', icon: '📅', title: 'Eventra', desc: 'Event Management Platform (React, Node, Mongo)', action: () => openModal('eventra') },
    { id: 'proj-shield', group: 'Projects', icon: '🛡️', title: 'S.H.I.E.L.D.', desc: 'NASA Space Apps Top 10 Finalist Lunar Rover', action: () => openModal('shield') },
    { id: 'proj-talentlens', group: 'Projects', icon: '🎯', title: 'TalentLens AI', desc: 'AI-Powered Resume Screening & Recruitment Intelligence (FastAPI, React 19)', action: () => openModal('talentlens') },

    // Quick Actions
    { id: 'act-email', group: 'Actions', icon: '📋', title: 'Copy Email Address', desc: 'durusojusharanya@gmail.com', action: () => { $('copy-email-btn')?.click(); } },
    { id: 'act-theme', group: 'Actions', icon: '🌓', title: 'Toggle Color Theme', desc: 'Switch between Dark and Light theme', action: () => { $('theme-toggle')?.click(); } },
    { id: 'act-github', group: 'Actions', icon: '🐙', title: 'Open GitHub Profile', desc: 'durusojusharanya-ux', action: () => window.open(CONFIG.githubUrl, '_blank') },
    { id: 'act-linkedin', group: 'Actions', icon: '💼', title: 'Open LinkedIn Profile', desc: 'durusoju-sharanya', action: () => window.open(CONFIG.linkedinUrl, '_blank') },
  ];

  function scrollToId(id) {
    const el = $(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function renderPaletteItems(items) {
    paletteList.innerHTML = '';
    filteredActions = items;

    if (!items.length) {
      paletteList.innerHTML = `
        <div style="text-align:center;padding:var(--sp-6);color:var(--text-muted);font-size:0.9rem">
          No matching commands or projects found.
        </div>
      `;
      return;
    }

    let currentGroup = '';
    items.forEach((item, idx) => {
      if (item.group !== currentGroup) {
        currentGroup = item.group;
        const groupEl = document.createElement('div');
        groupEl.className = 'palette-group-title';
        groupEl.textContent = currentGroup;
        paletteList.appendChild(groupEl);
      }

      const itemEl = document.createElement('div');
      itemEl.className = `palette-item ${idx === activeIndex ? 'active' : ''}`;
      itemEl.setAttribute('role', 'option');
      itemEl.setAttribute('aria-selected', idx === activeIndex ? 'true' : 'false');

      itemEl.innerHTML = `
        <div class="palette-item-left">
          <div class="palette-item-icon" aria-hidden="true">${item.icon}</div>
          <div>
            <span class="palette-item-title">${item.title}</span>
            <span class="palette-item-desc">${item.desc}</span>
          </div>
        </div>
        <span class="palette-item-badge">${item.group}</span>
      `;

      itemEl.addEventListener('click', () => {
        closePalette();
        item.action();
      });

      itemEl.addEventListener('mouseenter', () => {
        activeIndex = idx;
        updateActiveItem();
      });

      paletteList.appendChild(itemEl);
    });
  }

  function updateActiveItem() {
    const items = paletteList.querySelectorAll('.palette-item');
    items.forEach((el, idx) => {
      const active = idx === activeIndex;
      el.classList.toggle('active', active);
      el.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function filterActions(query) {
    const q = query.trim().toLowerCase();
    activeIndex = 0;
    if (!q) {
      renderPaletteItems(ACTIONS);
      return;
    }
    const filtered = ACTIONS.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.desc.toLowerCase().includes(q) ||
      a.group.toLowerCase().includes(q)
    );
    renderPaletteItems(filtered);
  }

  function openPalette() {
    prevFocus = document.activeElement;
    paletteModal.classList.add('open');
    paletteModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    paletteInput.value = '';
    filterActions('');
    requestAnimationFrame(() => paletteInput.focus());
  }

  function closePalette() {
    paletteModal.classList.remove('open');
    paletteModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (prevFocus) {
      prevFocus.focus();
      prevFocus = null;
    }
  }

  // Global Ctrl+K / Cmd+K listener
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteModal.classList.contains('open')) {
        closePalette();
      } else {
        openPalette();
      }
    } else if (e.key === 'Escape' && paletteModal.classList.contains('open')) {
      closePalette();
    }
  });

  if (triggerBtn) triggerBtn.addEventListener('click', openPalette);
  if (closeBtn)   closeBtn.addEventListener('click', closePalette);
  if (overlay)    overlay.addEventListener('click', closePalette);

  paletteInput.addEventListener('input', () => filterActions(paletteInput.value));

  paletteInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredActions.length) {
        activeIndex = (activeIndex + 1) % filteredActions.length;
        updateActiveItem();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredActions.length) {
        activeIndex = (activeIndex - 1 + filteredActions.length) % filteredActions.length;
        updateActiveItem();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredActions[activeIndex]) {
        const action = filteredActions[activeIndex].action;
        closePalette();
        action();
      }
    }
  });
});

/* ============================================================
   CONSOLE GREETING
   ============================================================ */
console.log(
  '%c🚀 Durusoju Sharanya — Premium Interactive Developer Portfolio',
  'font-size:16px;font-weight:800;color:#6366f1;'
);
console.log(
  '%cB.Tech 3rd-Year Student in AI & ML | Full-Stack & App Developer\nPress Ctrl+K or Cmd+K to launch the Command Palette.',
  'font-size:12px;color:#38bdf8;'
);

