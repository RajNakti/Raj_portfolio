---
name: visual-regression-testing
description: >-
  Guides multi-viewport screenshot capture, visual diff checks, layout/overflow
  verification, dark/light theme parity, interaction checks, and console/network
  hygiene before shipping portfolio updates. Use when verifying a redesign,
  auditing responsive breakpoints, or validating PRs against visual regressions.
---

# Visual Regression Testing

Systematically verify visual polish, responsive integrity, and runtime stability across viewports and themes before declaring UI work complete.

## 1. Test Matrix

Capture and inspect every route (`/` and `/freelancing`, plus any new routes) across:

| Viewport | Size | Focus |
| --- | --- | --- |
| Desktop Wide | `1440 x 900` | Above-the-fold composition, max-width rhythm, nav spacing, hover/focus |
| Laptop | `1280 x 720` | Hero fold fit without clipping CTA or primary headline |
| Tablet | `768 x 1024` | Grid reflow, header breakpoint transition, carousel/tab behavior |
| Mobile | `390 x 844` | Zero horizontal overflow, touch targets, drawer menus, typography scale |

Run each critical check in both **light mode** and **dark mode**, and test one pass with **reduced motion** (`prefers-reduced-motion: reduce`).

## 2. Capture & Inspection Procedure

1. Start a clean local preview (`npm run build` → `npm run preview`, or inspect the Netlify deploy preview URL).
2. Capture full-page and section-level screenshots (wait for fonts and entrance animations to settle — do not screenshot mid-fade).
3. Inspect for:
   - Horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Clipped text, overlapping sticky header / anchor targets, broken `object-fit` image framing.
   - Inconsistent spacing, misaligned card footers, orphaned buttons, jagged badge wrapping.
   - Contrast drops when switching between light and dark themes.
   - Flash of unstyled content, preloader lag, or sudden layout shifts (CLS).

## 3. Runtime & Interaction Checks

Verify zero unexpected issues during real user flows:
- Console errors and React warnings (zero duplicate key warnings, zero `<style jsx>` warnings, zero hydration/router errors).
- Network requests (zero `404`/`500` responses for images, fonts, PDFs, favicon, or API calls).
- Interactive flows:
  - Header navigation (same-page scroll + cross-route return + active highlight).
  - Mobile menu open/close + `Escape`.
  - Theme toggle persists across reload.
  - Project filters/details/carousel controls + external links (`rel`, no `#` with `_blank`).
  - Contact/freelancing form validation and error/success state rendering (mock or test endpoint — never spam production inbox).
  - AI assistant drawer open/close, keyboard focus, citation link jump, and error/rate-limit UI.

## 4. Diffing & Optional Tooling

- When keeping changes lightweight, capture before/after screenshots with a browser subagent or Playwright against the preview server.
- Only add Playwright (`@playwright/test`) as a `devDependency` if the team wants automated CI visual snapshot diffs (`toHaveScreenshot()`), keeping it out of the production bundle.

## 5. Verification Checklist

- [ ] Desktop, laptop, tablet, and mobile captures reviewed in both light and dark modes.
- [ ] `scrollWidth <= innerWidth` verified on every tested viewport.
- [ ] Zero console errors, zero React warnings, zero failed asset requests.
- [ ] Reduced-motion capture confirms readable final state (nothing stuck at `opacity: 0`).
- [ ] Every before/after change documented with exact file and viewport notes.

