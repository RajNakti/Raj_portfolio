# Raj Nakti — AI Engineering Studio Portfolio

Personal portfolio of **Raj Nakti**, Gen AI Software Engineer building production AI agents, RAG pipelines, fine-tuned open-source LLMs, OCR backends, and full-stack systems.

Live site: [raj-nakti-portfolio.netlify.app](https://raj-nakti-portfolio.netlify.app/)

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 7
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`) with OKLCH light/dark design tokens, self-hosted variable fonts (`Geist Variable` & `JetBrains Mono Variable`)
- **UI & Motion:** Radix UI primitives (Dialog, Tabs), `lucide-react`, Motion (`LazyMotion` + `reducedMotion="user"`)
- **AI Digital Twin (Serverless):** Netlify Functions + Vercel AI SDK (`ai`, `@ai-sdk/react`, `@ai-sdk/google`, `@ai-sdk/openai`) + Upstash Redis rate limiting (`@upstash/ratelimit`)
- **Data Architecture:** Single source of truth in `src/data/portfolioData.ts` driving the UI, client-side RAG playground, and serverless AI retriever

---

## Key Features

- **Architectural Hero & About:** Crisp light/dark studio aesthetic with zero preloader delay and an inline system schematic.
- **Filterable Projects & Case Study Drawers:** Filter by category (`AI Agents`, `RAG & OCR`, `Full-Stack`, `IoT & ML`) or by clicking a skill in the Technology Map.
- **Interactive Architecture Explorer:** Click through pipeline nodes and trade-offs for **Venue OCR Service**, **MCP Master**, and **Email Agent**.
- **AI Engineering Lab & Live RAG Sandbox:** Runs the shared chunking & lexical-IDF retriever (`src/lib/ragCore.ts`) directly in the browser with live chunk size and overlap controls.
- **Grounded AI Digital Twin (`⌘K` / `Ctrl+K`):** Lazy-loaded streaming assistant backed by a secure serverless Netlify Function — zero API keys in frontend bundles.
- **Freelancing Inquiry Page (`/freelancing`):** Connected to Getform with scope pre-selection and accessible live status feedback.

---

## Local Development

```bash
npm install
npm run dev
```

*(On Windows PowerShell environments where `npm.ps1` is restricted, run `npm.cmd` instead.)*

### Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run preview
```

---

## Environment Variables (Server-Side Only)

Copy `.env.example` to `.env` for local Netlify CLI testing (`netlify dev`) and set variables in the **Netlify Dashboard** for production. **Never prefix API keys with `VITE_`.**

| Variable | Purpose |
| --- | --- |
| `AI_PROVIDER` | `gemini` (default) or `openai` |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Gemini API key (server-side only) |
| `GOOGLE_GENERATIVE_AI_MODEL` | Optional model override (default `gemini-2.5-flash`) |
| `OPENAI_API_KEY` | Optional OpenAI API key |
| `OPENAI_MODEL` | Optional model override (default `gpt-4o-mini`) |
| `UPSTASH_REDIS_REST_URL` | Optional Upstash Redis URL for IP rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Optional Upstash Redis token |
| `ALLOWED_ORIGINS` | Comma-separated CORS allowlist |

---

## Deployment (Netlify)

Configured via `netlify.toml` (Node 22, `dist` publish directory, esbuild-bundled functions in `netlify/functions`, `/api/chat` rewrite, SPA fallback redirect for `/freelancing`, and security/cache headers).

---

## Project Structure

```text
├── .agents/skills/          # Six workspace Agent Skills
├── netlify/functions/
│   └── chat.ts              # Secure streaming AI Digital Twin endpoint
├── netlify.toml             # Build, redirects, functions & headers
├── public/
│   ├── aboutlogo.png        # Portrait cutout
│   ├── favicon.svg          # RN studio favicon
│   ├── og-image.svg         # Social preview graphic
│   └── Raj-Nakti-Resume.pdf # Canonical 2-page resume
└── src/
    ├── components/
    │   ├── ai/              # Lazy-loaded DigitalTwinDrawer
    │   ├── layout/          # SkipLink, Header, Footer
    │   ├── sections/        # Hero, About, Projects, ArchitectureExplorer,
    │   │                    # AILab, SkillsMap, Experience, Education, Contact
    │   └── ui/              # BrandIcons, SectionHeading
    ├── data/
    │   └── portfolioData.ts # Single source of truth (UI + AI corpus)
    ├── hooks/               # useTheme, useActiveSection
    ├── lib/                 # ragCore.ts, utils.ts
    └── pages/               # FreelancingPage.tsx
```
