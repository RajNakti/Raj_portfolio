---
name: react-performance
description: >-
  Audits and optimizes React 19, TypeScript, Vite, Motion, and optional 3D
  (Three.js / React Three Fiber) portfolio bundles for fast load times, low
  JavaScript payloads, smooth 60fps interactions, and strong Core Web Vitals.
  Use when diagnosing slow loads, oversized chunks, janky animations, asset
  bloat, or reviewing code before deployment.
---

# React Performance

Optimize for fast initial paint and smooth mobile responsiveness first — an AI engineer's portfolio should feel instantaneously engineered.

## 1. Targets & Performance Budget

| Metric | Target |
| --- | --- |
| LCP (mobile 4G) | `<= 2.5s` |
| INP | `<= 200ms` |
| CLS | `<= 0.1` |
| Initial JS (gzipped, excl. lazy 3D/AI) | `<= 150 KB` |
| Single JS chunk warning | No unsplit chunks `> 500 KB` minified |
| Preloader / artificial delay | `0ms` (never delay mount with `setTimeout`) |

## 2. Bundle & Dependency Hygiene

1. Run production build (`npm run build` — use `npm.cmd run build` on restricted PowerShell) and inspect every emitted asset in `dist/assets/`.
2. Check for **dead/unused dependencies** in `package.json` and remove unused libraries (e.g., unused scroll/form/animation packages).
3. **Never statically import heavy optional features** (PDF parsers like `pdfjs-dist`, Three.js/R3F, syntax highlighters, or chat widgets) in `App.tsx`. Use `React.lazy()` + `<Suspense>` and trigger loading only on user intent or viewport intersection.
4. Use Motion's `<LazyMotion features={domAnimation}>` + `m.*` components when possible to minimize initial animation payload.
5. Configure Vite `build.rollupOptions.output.manualChunks` only where it measurably improves caching (do not over-fragment).

## 3. React Rendering & Scroll Performance

- Avoid attaching unthrottled `scroll` listeners that trigger React state updates on every pixel; prefer `IntersectionObserver` for section scrollspy and reveal triggers.
- Stabilize React `key` values with guaranteed unique IDs — never duplicate keys or array indices on reorderable lists.
- Avoid creating new objects/functions or inline `<style>` tags inside hot loops.
- Memoize (`useMemo`/`useCallback`) only when profiling shows real benefit or passing stable references to memoized children / effects.
- Clean up every timer, event listener, observer, and WebGL/audio resource on unmount.

## 4. Images, Fonts & Assets

- Audit `public/` for oversized, mislabeled, or unused files (e.g., raw PNGs > 200KB, duplicate PDFs, text files named `.pdf`, SVG data-URIs named `.jpg`).
- Convert raster images to **AVIF/WebP**, set explicit `width` and `height` (or `aspect-*`) to prevent CLS, use `loading="lazy"` below the fold, and `fetchpriority="high"` on the hero visual if raster.
- Subset or self-host fonts and avoid unused icon packs / barrel imports where tree-shaking suffers.

## 5. Optional 3D / Canvas Guardrails

If introducing Three.js / React Three Fiber or custom WebGL shaders:
- Gate behind `React.lazy()`, viewport visibility (`IntersectionObserver`), and a GPU/reduced-motion check.
- Cap DPR (`dpr={[1, 1.5]}` on mobile), use `frameloop="demand"` when idle, dispose geometries/materials/textures, and pause loops when tab is hidden (`visibilitychange`).
- Provide a crisp static CSS/SVG fallback on low-power devices, WebGL context loss, or `prefers-reduced-motion: reduce`.

## 6. Verification Checklist

- [ ] `npm run build` produces clean chunks with no unexplained `> 500 KB` bundles.
- [ ] Disabled or secondary features (`PortfolioAgent`, `pdfjs-dist`, 3D scene) emit zero bytes into the initial entry chunk.
- [ ] Scrollspy uses `IntersectionObserver` instead of per-pixel state updates.
- [ ] Images have verified MIME types, compressed formats, and explicit dimensions.
- [ ] Zero artificial loading delays blocking LCP.
- [ ] Re-test Lighthouse / Core Web Vitals on desktop and throttled mobile after changes.

