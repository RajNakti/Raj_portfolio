---
name: premium-frontend-design
description: >-
  Guides distinctive, high-craft UI architecture, design tokens, typography,
  layout rhythm, responsive styling, and restrained motion for AI engineer
  portfolios built with React, TypeScript, Vite, Tailwind CSS 4, and Motion.
  Use when designing design systems, building sections, refining visual polish,
  or upgrading CSS and animation systems.
---

# Premium Frontend Design

Create a distinctive, authoritative AI engineering interface that avoids generic SaaS templates, gratuitous neon glows, and noisy gradient-border clichés.

## 1. Visual Identity & Anti-Cliché Rules

- Commit to **one clear aesthetic direction** (typography, surface hierarchy, accent restraint, motion temperament) before writing component styles.
- **One primary accent + one functional semantic accent** over neutral architectural surfaces (avoid rainbow pill tags and blue-to-purple-to-pink gradients on every heading).
- Replace generic glowing cards and blob backgrounds with crisp borders, subtle surface elevation, typographic scale, hairline dividers, and intentional whitespace.
- Ensure both **light and dark modes** are deliberately designed using semantic CSS custom properties (OKLCH tokens via Tailwind v4 `@theme`), never naive `invert` or accidental low-contrast grays.

## 2. Typography & Content Hierarchy

- Pair at most two variable fonts (e.g., a crisp grotesque or editorial display face + a readable body sans, plus a monospace accent for metrics, code, and system labels).
- Self-host or load only needed weights/subsets with `font-display: swap` and metric-matched fallbacks to prevent layout shift (CLS).
- Maintain a fluid type scale with `clamp()`, readable body measure (`60ch–72ch`), `tabular-nums` for dates/metrics/benchmarks, and crisp line-heights (`1.05–1.15` display, `1.5–1.65` body).

## 3. Modern CSS & Tailwind CSS 4 Architecture

- Use CSS-first configuration (`@import "tailwindcss";` + `@theme`) with design tokens for colors, spacing, radii, typography, and motion curves.
- Leverage Baseline modern CSS where appropriate: container queries (`@container`), `color-mix()`, CSS Grid subgrid, `:has()`, `scroll-margin-top` for anchored sections, `dvh` instead of `100vh` on mobile heroes, and `@starting-style` for lightweight transitions.
- Avoid global element rules that break layouts on mobile (such as forcing `min-width: 44px; min-height: 44px` on every inline `<a>` and `<button>`). Scope touch-target padding to interactive controls.
- Avoid Next.js-only `<style jsx>` blocks in Vite apps.

## 4. Restrained, Purposeful Motion

- Animate **only GPU-composited properties** (`transform`, `opacity`, `clip-path`). Avoid animating `width`, `height`, `top`, `left`, or large `filter: blur()` values continuously.
- Wrap the app in `<MotionConfig reducedMotion="user">` (Motion for React) and provide CSS `@media (prefers-reduced-motion: reduce)` fallbacks.
- Prefer **short, crisp, physics-grounded curves** (e.g., `[0.22, 1, 0.36, 1]`, 180–500ms) over bouncy gimmicks or infinite floating shapes.
- Never hide critical content (like job highlights or project descriptions) solely behind desktop hover states; ensure tap/keyboard access and scannable defaults.
- Do not add artificial multi-second preloaders that block First Contentful Paint.

## 5. Responsive Layout & SEO Polish

- Design mobile-first across `390px`, `768px`, `1024px`, `1280px`, and `1440px+` with zero horizontal overflow.
- Keep `index.html` metadata complete: accurate title, description, canonical URL, Open Graph image (verified existing asset in `public/`), Twitter card, theme color, and JSON-LD `Person` schema with real links only.
- Use bespoke project visuals (clean architecture diagrams, interactive previews, or optimized WebP/AVIF captures) instead of generic icon boxes or broken placeholders.

## 6. Verification Checklist

- [ ] Aesthetic feels unmistakably tailored to an AI systems engineer — no template clichés.
- [ ] Light and dark themes both pass contrast checks with consistent tokens.
- [ ] All sections work cleanly with zero horizontal overflow at `390px`, `768px`, and `1440px`.
- [ ] Reduced-motion mode disables non-essential motion cleanly.
- [ ] Typography loads without noticeable flash or CLS.
- [ ] All SEO meta tags reference verified live URLs and real assets.

