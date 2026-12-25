---
name: accessibility-audit
description: >-
  Audits and remediates WCAG 2.2 AA accessibility across React components,
  navigation, forms, modals, carousels, AI chat interfaces, color contrast,
  keyboard support, and motion preferences. Use when reviewing UI changes,
  building interactive components (Radix/shadcn), or checking portfolio
  accessibility before launch.
---

# Accessibility Audit (WCAG 2.2 AA)

Ensure every visitor — including keyboard, screen-reader, low-vision, and motion-sensitive users — can navigate, understand, and operate the entire portfolio.

## 1. Semantic Structure & Landmarks

- One `<h1>` per page with logical heading order (`h1` → `h2` → `h3`, never skip levels for visual styling).
- Use semantic landmarks: `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<footer>`, `<section aria-labelledby="...">`, `<article>`.
- Provide a visually hidden **Skip to content** link as the first focusable element.
- Set accurate `<html lang="en">` and descriptive, route-specific `<title>` values.

## 2. Keyboard Navigation & Focus Management

- Every interactive action uses native `<button type="button">` or `<a href="...">` — never clickable `<div>` or `<span>`.
- Verify full Tab/Shift+Tab flow with clear, high-contrast `:focus-visible` indicators (do not suppress outlines without a replacement).
- Mobile menus, drawers, modals, and AI chat panels must:
  - Move focus cleanly when opened and return focus to the trigger when closed.
  - Close on `Escape`.
  - Trap focus when modal (`aria-modal="true"`), preferably built on **Radix UI / shadcn/ui** primitives.
- Avoid hover-only content disclosure: Experience highlights, project actions, and tooltips must be reachable via focus and touch.

## 3. Color Contrast & Visual Cues

- Body text contrast `>= 4.5:1`; large text (`>= 18pt` or `14pt` bold) and UI components/borders/focus rings `>= 3:1` in **both light and dark themes**.
- Check muted text tokens (`text-gray-400`/`500` on light or dark backgrounds) and gradient text endpoints against background contrast.
- Never convey state (active nav item, form error, success, current role) by color alone — pair with text, icons, `aria-current`, or underline/indicator.

## 4. Images, Icons, Links & Forms

- Meaningful images have descriptive `alt` text; decorative shapes, blobs, and background SVGs use `aria-hidden="true"` or `alt=""`.
- Icon-only buttons (theme toggle, menu, social links, carousel arrows, chat close/send) have explicit `aria-label`s.
- External links opening in new tabs (`target="_blank"`) include `rel="noopener noreferrer"` and do not use dead `href="#"`.
- Every form control has an associated `<label htmlFor="...">`, clear required indication, inline accessible validation (`aria-invalid`, `aria-describedby`), and live status announcements (`role="status"` / `aria-live="polite"`).

## 5. Accessible AI Chat & Motion

- Streaming AI message containers use `role="log"` and `aria-live="polite"` (avoid spamming screen readers token-by-token — announce completion or debounce politely).
- Chat inputs, suggestion chips, and source citations are keyboard-reachable buttons with descriptive labels.
- Respect `prefers-reduced-motion: reduce` globally across CSS keyframes, Motion (`<MotionConfig reducedMotion="user">`), smooth scrolling, marquees, and any 3D/canvas scenes (offer pause control for continuous auto-motion).

## 6. Verification Checklist

- [ ] Keyboard-only pass completes navigation, theme toggle, project carousel/cards, AI drawer, and contact form submission without traps.
- [ ] All interactive controls have accessible names and visible `:focus-visible` states.
- [ ] Light and dark mode contrast checked for body text, muted labels, buttons, badges, and inputs.
- [ ] Zero missing `alt` attributes, duplicate IDs, or skipped heading levels.
- [ ] `Escape` closes drawers/modals and restores focus.
- [ ] Automated check (axe DevTools / Lighthouse Accessibility) reports no critical or serious violations.

