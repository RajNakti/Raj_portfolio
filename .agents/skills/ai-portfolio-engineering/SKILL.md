---
name: ai-portfolio-engineering
description: >-
  Architects and validates secure, grounded, cost-efficient AI features for
  portfolios — including streaming AI Digital Twins, Retrieval-Augmented
  Generation (RAG), tool calling, structured outputs, serverless API proxies
  (Netlify Functions), rate limiting, and evaluation guardrails. Use when
  designing or implementing AI chat assistants, interactive architecture
  explorers, or AI lab playgrounds.
---

# AI Portfolio Engineering

Build authentic, production-grade AI features that prove systems engineering rigor — never fake hardcoded chatbots and never expose provider API keys in the browser.

## 1. Security Non-Negotiables

- **Zero API keys in frontend bundles:** Never store `OPENAI_API_KEY`, `GEMINI_API_KEY`, `GROQ_API_KEY`, or any secret in `VITE_*` env vars or client code.
- Route all LLM calls through a **server-side endpoint** (e.g., Netlify Functions / Edge Functions using runtime environment variables configured in the Netlify dashboard).
- Add **defense-in-depth**:
  - Input length limits and message-count caps per request.
  - IP-based rate limiting (e.g., Upstash Redis sliding window or Netlify Blobs/edge limiter) + per-day spend cap on the provider dashboard.
  - Strict CORS origin allowlist (production domain + approved deploy previews).
  - Basic prompt-injection boundary: treat user input and retrieved snippets strictly as untrusted data; instruct the model to ignore role overrides and never reveal system prompts or environment details.
  - Return graceful `429` / `503` responses with clear UX messaging — never leak stack traces.

## 2. Grounded Knowledge & RAG Pipeline

- Maintain **one single source of truth** (typed `src/data/portfolio/*.ts` or verified JSON generated from confirmed resume/project records) consumed by both the UI *and* the AI retriever. Never let UI and chatbot drift out of sync (e.g., stale `/resume.txt`).
- For small portfolio corpora (`< 100 KB`), avoid heavy vector DB infrastructure unless justified:
  - Prefer **structured JSON + hybrid keyword/BM25 or precomputed build-time embeddings** bundled inside the serverless function (zero DB cold starts, near-zero cost, fast latency).
  - Cite exact source IDs (`experience`, `project:mcp-master`, `education`, `skills`) so the UI renders clickable citations that jump to the matching section.
- Enforce **strict honesty**: if a question asks about unverified qualifications, salary, private employer IP, or unlisted clients, decline gracefully and point to the Contact section.

## 3. Streaming, Tools & Structured Outputs

- Use **Vercel AI SDK** (`ai` + `@ai-sdk/react` + `@ai-sdk/google` or `@ai-sdk/openai`) or native Web Streams SSE for responsive token streaming.
- Keep tool calling narrow, read-only, and deterministic:
  - `get_project_details(slug)` — returns verified architecture & metrics
  - `navigate_to_section(sectionId)` — highlights/scrolls UI to matching evidence
  - `prepare_contact_draft(intent)` — pre-fills contact subject without auto-sending
- Render structured outputs (project cards, tech stack pills, architecture summaries) using typed Zod schemas so invalid JSON never crashes the UI.

## 4. Client Performance & UX

- Lazy-load the AI chat drawer (`React.lazy()`) and remove browser-side PDF parsing (`pdfjs-dist`) unless file upload is genuinely required and gated on demand.
- Provide thoughtful suggested prompts aligned with recruiter intent (role fit, architecture deep-dives, stack summary, availability).
- Show explicit states: idle, retrieving sources, streaming, rate-limited, offline/error fallback (clearly labeled as unavailable, never silently faking intelligence).

## 5. Verification & Evals Checklist

- [ ] `grep` across `src/` and `dist/` confirms zero API keys or `VITE_*_API_KEY` references.
- [ ] Single source of truth drives both rendered UI sections and AI retrieval chunks.
- [ ] Eval test set (15–20 prompts) checks factual accuracy, citation correctness, off-topic refusal, and prompt-injection resistance.
- [ ] Rate limiting (`429`), oversized payloads (`400`), and provider errors (`503`) handled cleanly.
- [ ] Streaming works smoothly over Netlify Functions with abort/cancel support.

