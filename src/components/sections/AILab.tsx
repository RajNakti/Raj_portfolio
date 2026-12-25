import { useMemo, useState } from 'react';
import { FlaskConical, Search } from 'lucide-react';
import { buildPortfolioKnowledgeDocs, labEntries } from '@/data/portfolioData';
import { chunkDocuments, retrieveChunks } from '@/lib/ragCore';
import { SectionHeading } from '@/components/ui/SectionHeading';

const DEMO_QUERIES = [
  'ACP v1 JSON-RPC Steel browser',
  'Pipecat Deepgram pgvector voice',
  'LoRA QLoRA Unsloth fine-tuning',
  'Runpod Serverless vLLM OCR',
];

export function AILab() {
  const [query, setQuery] = useState(DEMO_QUERIES[0]);
  const [chunkSize, setChunkSize] = useState(380);
  const [overlap, setOverlap] = useState(70);

  const docs = useMemo(() => buildPortfolioKnowledgeDocs(), []);
  const chunks = useMemo(
    () => chunkDocuments(docs, chunkSize, overlap),
    [docs, chunkSize, overlap]
  );
  const results = useMemo(() => retrieveChunks(query, chunks, 3), [query, chunks]);

  return (
    <section id="lab" className="border-b border-line bg-surface-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="AI Engineering Lab"
          title="Experiments, patterns & live RAG sandbox"
          description="Techniques applied in real systems — plus a zero-key client-side visualizer running the exact chunking and lexical-IDF retriever powering the Digital Twin."
        />

        {/* Lab engineering notes */}
        <div className="mb-10 grid gap-5 md:grid-cols-2">
          {labEntries.map((entry) => (
            <article key={entry.id} className="studio-card p-6">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  {entry.tag}
                </span>
              </div>
              <h3 className="text-base font-semibold text-ink">{entry.title}</h3>
              <p className="mt-1 font-mono text-xs text-ink-muted">{entry.focus}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {entry.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {entry.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Client-side RAG Playground */}
        <div className="studio-card p-5 sm:p-8">
          <div className="mb-6 flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Interactive Playground · Runs 100% locally in browser
              </p>
              <h3 className="mt-1 text-xl font-semibold text-ink">
                RAG Chunking &amp; Retrieval Inspector
              </h3>
            </div>
            <p className="font-mono text-xs text-ink-muted tabular-nums">
              {docs.length} docs → {chunks.length} chunks
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <label
                  htmlFor="rag-query"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted"
                >
                  Retrieval Query
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="rag-query"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try: MCP OAuth, Bedrock, OCR..."
                    className="h-10 w-full rounded-md border border-line bg-canvas pr-3 pl-9 text-sm text-ink focus:border-accent"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {DEMO_QUERIES.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => setQuery(sample)}
                      className="rounded border border-line bg-surface-muted px-2 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 rounded-lg border border-line bg-canvas p-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                    <label htmlFor="chunk-size" className="text-ink-muted">
                      Chunk size
                    </label>
                    <span className="text-ink tabular-nums">{chunkSize} chars</span>
                  </div>
                  <input
                    id="chunk-size"
                    type="range"
                    min={180}
                    max={640}
                    step={20}
                    value={chunkSize}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setChunkSize(next);
                      if (overlap >= next - 40) {
                        setOverlap(Math.max(0, next - 60));
                      }
                    }}
                    className="w-full accent-[var(--brand-accent)]"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                    <label htmlFor="chunk-overlap" className="text-ink-muted">
                      Overlap
                    </label>
                    <span className="text-ink tabular-nums">{overlap} chars</span>
                  </div>
                  <input
                    id="chunk-overlap"
                    type="range"
                    min={0}
                    max={Math.min(180, chunkSize - 60)}
                    step={10}
                    value={overlap}
                    onChange={(e) => setOverlap(Number(e.target.value))}
                    className="w-full accent-[var(--brand-accent)]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7" aria-live="polite">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                Top {results.length} Retrieved Chunks
              </p>

              {results.length === 0 ? (
                <div className="rounded-lg border border-dashed border-line-strong bg-canvas p-6 text-sm text-ink-muted">
                  No matching chunks for that query. Try keywords like &ldquo;FastAPI&rdquo;, &ldquo;LoRA&rdquo;, &ldquo;OAuth&rdquo;, or &ldquo;PostgreSQL&rdquo;.
                </div>
              ) : (
                results.map((chunk, idx) => (
                  <div
                    key={chunk.id}
                    className="rounded-lg border border-line bg-canvas p-4"
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-ink">
                        #{idx + 1} · {chunk.source}
                      </span>
                      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent tabular-nums">
                        score {chunk.score.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-ink-secondary">
                      {chunk.content}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {chunk.matchedTokens.map((token) => (
                        <span
                          key={token}
                          className="rounded bg-signal-soft px-1.5 py-0.5 font-mono text-[10px] text-signal"
                        >
                          {token}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
