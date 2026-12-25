---
name: portfolio-research
description: >-
  Conducts evidence-based audits of existing portfolio websites, benchmarks
  real AI/ML and creative-developer portfolios, and evaluates modern frontend
  and AI libraries before implementation. Use when auditing a live portfolio,
  researching design directions, comparing libraries, or producing a redesign
  research report and implementation plan.
---

# Portfolio Research

Follow this structured, evidence-first workflow before writing or modifying portfolio application code. Never fabricate metrics, qualifications, clients, URLs, or library specs.

## 1. Existing Portfolio & Codebase Audit

1. Inspect the live deployed site (via browser subagent or Playwright) across:
   - Desktop (`1440x900`), tablet (`768x1024`), and mobile (`390x844`).
   - Every route and section (hero, about, education, experience, skills, projects, contact, footer, plus secondary routes like `/freelancing`).
   - Initial load, preloader duration, dark/light toggle, scrollspy, hover states, carousels, drawers, and forms.
2. Record verifiable defects only:
   - Browser console errors/warnings and failed network requests (`4xx`/`5xx`, missing assets).
   - Horizontal overflow, clipping, contrast issues, broken links, malformed URLs (e.g., trailing whitespace, `href="#"` with `target="_blank"`).
   - Content mismatches between UI, resume PDFs, SEO meta tags, and AI knowledge bases.
3. Audit source code and deployment config:
   - `package.json`, lockfile diff, unused dependencies, lint errors, production build chunk sizes.
   - CSS architecture, animation library usage, asset integrity (verify MIME/file headers — catch renamed text/SVG files posing as `.pdf`/`.jpg`).
   - Hosting/redirect config (`netlify.toml`, `_redirects`, environment variables, serverless functions).

## 2. Technology Evaluation Matrix

For every candidate library or platform feature, verify against official documentation, npm registry, or MDN/Can I Use and record:

| Criterion | Required Evidence |
| --- | --- |
| Purpose & relevance | Concrete problem it solves in *this* portfolio |
| Current stable version | Exact major/minor from official docs or npm |
| Browser compatibility | Baseline status or minimum Chrome/Safari/Firefox versions |
| Performance & bundle cost | Minified+gzipped KB, main-thread/GPU impact, tree-shaking notes |
| License | MIT / Apache-2.0 / proprietary constraints |
| Verdict | `Adopt`, `Optional (lazy)`, `Defer`, or `Reject` with rationale |

Prefer CSS-first solutions and small, well-maintained packages over trending libraries.

## 3. Competitive & Reference Portfolio Benchmarking

Evaluate at least 10 live, working portfolios spanning:
- AI / ML engineers & researchers
- Full-stack product engineers
- Creative / interactive 3D developers
- AI research studios

For each reference, document:
- Working URL and visual capture (or verified description from live inspection)
- Layout, typography, color, and navigation characteristics
- Standout interactions and why they serve comprehension (not novelty)
- Verifiable stack clues (headers, bundle signatures, public case studies)
- What to **adapt** and what to **avoid copying**

Synthesize findings into 3 distinct design directions (e.g., Engineering Studio, Research Lab, Editorial Minimalist), score them against recruiter clarity, technical signal, mobile speed, and maintainability, and recommend one.

## 4. Authentic Content Inventory

- Extract verified roles, dates, degrees, certifications, projects, links, and metrics strictly from the user's resume, repository history, and live project docs.
- Flag every inconsistency (e.g., swapped descriptions, outdated emails, duplicated entries, placeholder pricing/stats) for user confirmation before rewriting.

## 5. Verification Checklist

- [ ] Every URL, version number, and compatibility claim is cited to a verified source.
- [ ] Facts observed in code/browser are separated from subjective design recommendations.
- [ ] No application files were modified during the research phase.
- [ ] Priority matrix categorizes items into Must Have, Should Have, Nice to Have, and Avoid.
- [ ] Git strategy preserves history (separate feature branch before implementation).

