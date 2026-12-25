import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

const EXPLORABLE_PROJECTS = projects.filter(
  (p) => p.architectureNodes && p.architectureNodes.length > 0
);

export function ArchitectureExplorer() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    EXPLORABLE_PROJECTS[0]?.slug ?? ''
  );
  const [activeNodeBySlug, setActiveNodeBySlug] = useState<Record<string, string>>({});

  return (
    <section id="architecture" className="border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Architecture Explorer"
          title="Inspect how the systems fit together"
          description="Select a system and click any pipeline node to see its responsibility, stack choices, and engineering trade-off."
        />

        <Tabs.Root value={selectedSlug} onValueChange={setSelectedSlug}>
          <Tabs.List
            aria-label="Select system architecture"
            className="mb-6 flex flex-wrap gap-2"
          >
            {EXPLORABLE_PROJECTS.map((project) => (
              <Tabs.Trigger
                key={project.slug}
                value={project.slug}
                className={cn(
                  'rounded-md border px-4 py-2 font-mono text-xs transition-colors',
                  selectedSlug === project.slug
                    ? 'border-accent bg-accent-soft font-medium text-accent'
                    : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
                )}
              >
                {project.title}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {EXPLORABLE_PROJECTS.map((project) => {
            const nodes = project.architectureNodes ?? [];
            const selectedNodeId = activeNodeBySlug[project.slug] ?? nodes[0]?.id;
            const activeNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];

            return (
              <Tabs.Content key={project.slug} value={project.slug} className="focus:outline-none">
                <div className="studio-card p-5 sm:p-8">
                  {/* Interactive pipeline nodes */}
                  <div className="grid gap-3 md:grid-cols-4 md:items-stretch">
                    {nodes.map((node, index) => {
                      const isActive = node.id === activeNode?.id;
                      return (
                        <div key={node.id} className="relative flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveNodeBySlug((prev) => ({
                                ...prev,
                                [project.slug]: node.id,
                              }))
                            }
                            aria-pressed={isActive}
                            className={cn(
                              'flex h-full w-full flex-col rounded-lg border p-4 text-left transition-colors',
                              isActive
                                ? 'border-accent bg-accent-soft/70'
                                : 'border-line bg-surface-muted/60 hover:border-line-strong'
                            )}
                          >
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted tabular-nums">
                              0{index + 1} · {node.layer}
                            </span>
                            <span className="mt-1.5 text-sm font-semibold text-ink">
                              {node.label}
                            </span>
                            <span className="mt-1 font-mono text-[11px] text-accent">
                              {node.tech}
                            </span>
                          </button>

                          {index < nodes.length - 1 ? (
                            <ArrowRight
                              className="hidden h-4 w-4 shrink-0 text-ink-muted md:block"
                              aria-hidden="true"
                            />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>

                  {/* Selected node details */}
                  {activeNode ? (
                    <div className="mt-6 grid gap-5 rounded-lg border border-line bg-canvas p-5 md:grid-cols-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                          Component Role — {activeNode.label}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {activeNode.detail}
                        </p>
                      </div>
                      <div className="border-t border-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                          Key Trade-Off
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {activeNode.tradeoff}
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>
              </Tabs.Content>
            );
          })}
        </Tabs.Root>
      </div>
    </section>
  );
}
