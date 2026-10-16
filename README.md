# Durusoju Sharanya — Developer Portfolio

<p align="center">
  <img src="assets/images/profile.jpg" alt="Durusoju Sharanya" width="160" height="160" style="border-radius: 50%; box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);" />
</p>

<p align="center">
  <strong>B.Tech 3rd-Year · Artificial Intelligence &amp; Machine Learning</strong><br />
  Guru Nanak University (UIEMT), Hyderabad, Telangana
</p>

<p align="center">
  <a href="https://durusojusharanya-ux.github.io/My-Portfolio/"><img src="https://img.shields.io/badge/Live_Portfolio-6366f1?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Portfolio" /></a>
  <a href="https://github.com/durusojusharanya-ux"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://in.linkedin.com/in/durusoju-sharanya-827880354"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="mailto:durusojusharanya@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

---

## ✨ Overview

A handcrafted, framework-free personal portfolio built with pure HTML5, CSS3, and Vanilla JavaScript — zero dependencies, zero build tools. Designed with dark-first aesthetics, electric-blue/violet glassmorphism, responsive bento grids, and interactive developer tooling.

---

## 🗂 File Structure

```
portfolio/
├── index.html          # All 8 sections (Hero, Terminal, About, Skills, Projects, Education, Achievements, Certifications, Contact)
├── styles.css          # Complete design system — tokens, glassmorphism, responsive, animations
├── script.js           # All interactions — theme, nav, terminal, command palette, projects, modal
├── favicon.svg         # Custom SVG favicon ("DS" monogram on indigo gradient)
├── CERTIFICATES-INVENTORY.md # Verified audit log of all certificates, issuers, dates, and preview paths
├── README.md           # This file
├── assets/
│   ├── Sharanya-Resume.pdf # Place resume PDF here
│   ├── images/
│   │   └── profile.jpg     # Official portrait profile photo
│   ├── project-images/ # Genuine application interface screenshots
│   │   ├── eventra.png # Eventra full-stack management platform screenshot
│   │   ├── shield.png  # S.H.I.E.L.D. lunar command-centre interface screenshot
│   │   └── talentlens.png # TalentLens AI resume screening SaaS platform screenshot
│   └── certificates/   # Official credentials and high-res image previews
│       ├── certifications/
│       │   └── generative-ai-mastermind.pdf
│       ├── workshops/
│       │   └── nasa-space-apps-ai-workshop.pdf
│       ├── achievements/
│       │   └── nasa-space-apps-top-10-finalist.pdf
│       └── previews/
│           ├── generative-ai-mastermind.jpg
│           ├── nasa-space-apps-ai-workshop.jpg
│           └── nasa-space-apps-top-10-finalist.jpg
```

---

## 🚀 Local Preview

### Option A — Node.js (recommended)
```bash
npx serve . --listen 8000
# Open http://localhost:8000
```

### Option B — VS Code Live Server
Install the **Live Server** extension → right-click `index.html` → **Open with Live Server**

### Option C — Python
```bash
python -m http.server 8000
# Open http://localhost:8000
```

> ⚠️ Do **not** open `index.html` directly as a `file://` URL — some browser security restrictions block clipboard, fetch, and module APIs.

---

## 🎨 Features

### Visual
- Dark-first theme (default) with equally polished light theme
- Persistent theme preference via `localStorage`
- Respects `prefers-color-scheme` on first visit
- Reading progress bar (gradient, top of page)
- Animated floating orb hero visual (CSS-only)
- Grid dot pattern hero background
- Scroll-reveal animations (IntersectionObserver)
- Staggered card entrance animations
- Typewriter effect cycling through interests
- Smooth gradient text on name
- Hover microinteractions on all interactive elements

### Navigation
- Sticky glassmorphism header with blur
- Active section indicator (scroll-spy)
- Smooth scroll with header offset
- Mobile hamburger drawer with focus trap + Escape key
- Closes on link click or viewport resize past breakpoint

### Sections
| Section | Highlights |
|---------|------------|
| **Hero** | Cinematic typography, watermark, profile portrait with orbital apparatus, typewriter, entrance animations, social links |
| **Terminal** | "DEVELOPER TERMINAL" — Interactive shell with real commands (`help`, `about`, `skills`, `projects`, `contact`, `clear`) |
| **About** | "Building at the Intersection of Code, Creativity & AI" + bento info cards |
| **Skills** | "MY TOOLKIT" — 6 categorised domains (Programming, Web, App, Tools, CS, Design) |
| **Projects** | "SELECTED WORK" — Real application screenshots, 5 category filters, 3D pointer tilt, live search, detail modal |
| **Education** | Academic Journey timeline (Guru Nanak University B.Tech AIML ongoing SGPA 8.00, Class XII 94.3%, Class X 92%) |
| **Achievements** | NASA Space Apps Challenge 2026 Top 10 Finalist with official certificate preview, PDF download, and S.H.I.E.L.D. repository link |
| **Certifications** | Generative AI MasterMind (Outskill) & NASA 3-Day AI Workshop with image previews, PDF viewers, and download buttons |
| **Contact** | "LET'S CONNECT" — Email copy with toast feedback, LinkedIn, GitHub |
| **Footer** | Monogram brand, 8-section navigation bar, minimalist layout |

### Interactive Superpowers
- **Interactive Developer Terminal**: Fully functional client-side interactive shell supporting real commands (`help`, `about`, `skills`, `projects`, `contact`, `clear`), command history (`↑` and `↓`), and quick suggestion buttons.
- **Keyboard Command Palette (`Ctrl+K` / `⌘K`)**: Instant search and navigation modal supporting keyboard traversal (`↑↓`, `Enter`, `Esc`), section jumping, project launches, theme toggling, and contact actions.
- **Real Project Screenshots**: Genuine application interfaces for Eventra, S.H.I.E.L.D. lunar command centre, and TalentLens AI resume screening platform with hover zoom, ambient blue/violet overlays, and status badges.
- **Verified Credentials Showcase**: In-line high-resolution certificate previews, "View Certificate" (opens PDF in tab), "Download PDF", and link to the central [Certificates GitHub Repository](https://github.com/durusojusharanya-ux/Certificates).
- **3D Project Cards with Pointer Tilt**: Hardware-accelerated perspective tilt tracking cursor coordinates, animated glow rings, and responsive showcase.
- **Project Category Filters**: Live switching across `All Projects`, `Web Development`, `AI / ML`, `App Development`, and `Hackathons`.
- **Live Instant Search**: Filter projects in real-time across title, subtitle, and tech stack.
- **Accessible Detail Modals**: Comprehensive case studies with focus trapping and keyboard dismissal.
- **Email Copy with Toast**: One-click clipboard copy with animated toast notification and screen reader feedback.
- **Reading Progress & Scroll-to-Top**: Dynamic top progress bar and smooth return-to-top button.
- **Resume Auto-Detection**: Dynamic HEAD fetch verification ensuring no broken download links.

### Verified Projects & Repositories
1. **Eventra** — Full-stack event management platform (`https://github.com/durusojusharanya-ux/Eventra`). Real application interface screenshot saved in `assets/project-images/eventra.png`.
2. **S.H.I.E.L.D.** — Lunar rover command-centre and telemetry dashboard prototype; NASA Space Apps 2026 Top 10 Pre-Qualifier (`https://github.com/durusojusharanya-ux/S.H.I.E.L.D`). Real interface screenshot saved in `assets/project-images/shield.png`.
3. **TalentLens AI** — AI-powered resume screening & recruitment intelligence SaaS platform (`https://github.com/durusojusharanya-ux/TalentLens-Ai`). Built with FastAPI, scikit-learn TF-IDF, React 19, and TypeScript with 100% private local execution. Interface screenshot saved in `assets/project-images/talentlens.png`.

---

## 📋 Project Status & Verification Checklist

| Item | Status | Notes |
|------|--------|-------|
| Eventra Repo | ✅ Verified & Linked | `https://github.com/durusojusharanya-ux/Eventra` |
| S.H.I.E.L.D. Repo | ✅ Verified & Linked | `https://github.com/durusojusharanya-ux/S.H.I.E.L.D` |
| TalentLens AI Repo | ✅ Verified & Linked | `https://github.com/durusojusharanya-ux/TalentLens-Ai` (FastAPI, TF-IDF, React 19) |
| Certificates Repo | ✅ Verified & Linked | `https://github.com/durusojusharanya-ux/Certificates` |
| Institution | ✅ Verified | Guru Nanak University (UIEMT), Hyderabad, Telangana |
| Academic Records | ✅ Verified | B.Tech AIML (2024–2028, ongoing, SGPA 8.00), Class XII (94.3%), Class X (92%) |
| Certificates & Previews | ✅ Verified | 3 official PDFs & 3 extracted high-res previews in `assets/certificates/` |
| Project Screenshots | ✅ Verified | 3 real screenshot assets in `assets/project-images/` |
| Resume PDF | ⚠️ Action Required | Place `Sharanya-Resume.pdf` in `assets/` or `assets/resume/` to auto-activate download button |
| Academic Records | ✅ Verified | B.Tech AIML (2024–2028, ongoing, SGPA 8.00), Class XII (94.3%), Class X (92%) |
| Achievements & Certs | ✅ Verified | NASA Space Apps 2026 Top 10 Finalist, Outskill GenAI, NASA 3-Day Workshop |
| Legacy Artifact Audit | ✅ Verified | Completely eliminated all unverified project references |

---

## 🌐 GitHub Pages Deployment

1. Create a public repository (e.g. `portfolio`)
2. Push all files:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git remote add origin https://github.com/durusojusharanya-ux/My-Portfolio.git
   git push -u origin main
   ```
3. In repository **Settings → Pages**, set Source to `main` branch, `/ (root)`
4. Your site will be live at:
   `https://durusojusharanya-ux.github.io/My-Portfolio/`

Add an optional `404.html` that redirects to `index.html` for single-page GitHub Pages compatibility.

---

## 🛠 Technology Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 (semantic) |
| Styling | CSS3 — custom properties, Grid, Flexbox, `@keyframes` |
| Logic | Vanilla JavaScript (ES2020) — IntersectionObserver, Clipboard API |
| Fonts | Google Fonts — Plus Jakarta Sans, Inter, JetBrains Mono |
| Icons | Inline SVG (zero dependencies) |
| Hosting | GitHub Pages (static, no build step) |

**No frameworks. No build tools. No dependencies.**

---

## 📄 License

Personal portfolio project — all rights reserved. Code structure may be reused with attribution.
