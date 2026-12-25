import { m } from 'motion/react';
import { ArrowDownRight, Download, Mail, Sparkles } from 'lucide-react';
import { profile } from '@/data/portfolioData';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';

interface HeroProps {
  onOpenAgent: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const SYSTEM_NODES = [
  { label: 'ACP / WS', sub: 'JSON-RPC · FastAPI · Nest', x: 16, y: 24, accent: 'signal' },
  { label: 'Memory & RAG', sub: 'pgvector · Docling · Tavily', x: 236, y: 24, accent: 'signal' },
  { label: 'Voice / Queue', sub: 'Pipecat · Celery · Redis', x: 16, y: 126, accent: 'signal' },
  { label: 'Models', sub: 'vLLM · Bedrock · QLoRA', x: 236, y: 126, accent: 'accent' },
  { label: 'Tools & Browser', sub: 'MCP · Steel · Playwright', x: 126, y: 228, accent: 'signal' },
] as const;

const NODE_W = 188;
const NODE_H = 62;

export function Hero({ onOpenAgent }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center overflow-x-clip border-b border-line pt-24 pb-16"
    >
      {/* Subtle architectural grid background fading out cleanly */}
      <div
        className="architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_35%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink-secondary">
            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            <span>{profile.availabilityLabel}</span>
          </div>

          <h1 className="text-[clamp(2.4rem,5.5vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
            {profile.name}
          </h1>

          <p className="mt-4 max-w-2xl text-[clamp(1.2rem,2.4vw,1.65rem)] font-medium leading-[1.3] tracking-[-0.015em] text-ink-secondary">
            {profile.headline}
          </p>

          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted">
            {profile.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenAgent}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
            >
              <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
              Ask AI Twin
            </button>

            <a
              href={profile.resumePath}
              download
              className="inline-flex h-11 items-center gap-2 rounded-md border border-line bg-transparent px-4 text-sm font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume PDF
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-line pt-6 text-sm text-ink-muted">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
          </div>
        </m.div>

        {/* Crisp architectural system blueprint panel — zero WebGL overhead */}
        <m.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="studio-card overflow-hidden p-5">
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Production AI Stack
              </span>
              <span className="font-mono text-[11px] text-signal tabular-nums">
                Navi Mumbai · IN
              </span>
            </div>

            <svg
              viewBox="0 0 440 314"
              className="h-auto w-full"
              role="img"
              aria-label="Schematic diagram connecting ACP / WS, Memory & RAG, Voice / Queue, Models, and Tools & Browser"
            >
              <g stroke="var(--border-strong)" strokeWidth="1.25" fill="none" strokeLinejoin="round">
                {/* Row 1 horizontal */}
                <path d="M 204 55 L 236 55" />
                {/* Vertical left & right */}
                <path d="M 110 86 L 110 126" />
                <path d="M 330 86 L 330 126" />
                {/* Row 2 horizontal */}
                <path d="M 204 157 L 236 157" />
                {/* Clean orthogonal routing into Tools & Browser */}
                <path d="M 110 188 L 110 259 L 126 259" />
                <path d="M 330 188 L 330 259 L 314 259" />
              </g>
              {SYSTEM_NODES.map((node) => (
                <g key={node.label} transform={`translate(${node.x}, ${node.y})`}>
                  <rect
                    width={NODE_W}
                    height={NODE_H}
                    rx="8"
                    fill="var(--bg-surface-muted)"
                    stroke="var(--border-subtle)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="16"
                    cy="22"
                    r="3.5"
                    fill={
                      node.accent === 'accent'
                        ? 'var(--brand-accent)'
                        : 'var(--semantic-signal)'
                    }
                  />
                  <text
                    x="28"
                    y="26"
                    fill="var(--fg-primary)"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="var(--font-sans)"
                  >
                    {node.label}
                  </text>
                  <text
                    x="14"
                    y="45"
                    fill="var(--fg-muted)"
                    fontSize="9.25"
                    fontFamily="var(--font-mono)"
                    textLength={node.sub.length > 24 ? NODE_W - 28 : undefined}
                    lengthAdjust={node.sub.length > 24 ? 'spacingAndGlyphs' : undefined}
                  >
                    {node.sub}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4 font-mono text-[11px]">
              <div>
                <p className="text-ink-muted">Protocols</p>
                <p className="mt-0.5 font-medium text-ink">ACP v1 · MCP</p>
              </div>
              <div>
                <p className="text-ink-muted">Voice &amp; RAG</p>
                <p className="mt-0.5 font-medium text-ink">Pipecat · pgvector</p>
              </div>
              <div>
                <p className="text-ink-muted">Fine-Tuning</p>
                <p className="mt-0.5 font-medium text-ink">LoRA · QLoRA</p>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
