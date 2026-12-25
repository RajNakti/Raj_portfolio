import { useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { experience } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

export function Experience() {
  // First (current) role starts expanded for instant recruiter scannability
  const [expandedIds, setExpandedIds] = useState<string[]>(['logicloop']);

  const toggle = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Experience"
          title="Work history & engineering impact"
          description="Roles spanning production Gen AI engineering, freelance full-stack delivery, and machine learning pipelines."
        />

        <div className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-line md:before:left-[215px]">
          {experience.map((item) => {
            const isExpanded = expandedIds.includes(item.id);
            return (
              <article key={item.id} className="relative grid gap-3 pl-7 md:grid-cols-[200px_1fr] md:gap-10 md:pl-0">
                {/* Date column */}
                <div className="md:pt-5 md:pr-6 md:text-right">
                  <p className="font-mono text-xs font-medium text-ink-secondary tabular-nums">
                    {item.duration}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    {item.type}
                  </p>
                </div>

                {/* Timeline marker */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-[22px] left-0 h-[15px] w-[15px] rounded-full border-2 border-canvas md:left-[208px]',
                    item.active ? 'bg-accent' : 'bg-border-strong'
                  )}
                  style={{
                    backgroundColor: item.active ? 'var(--brand-accent)' : 'var(--border-strong)',
                  }}
                />

                {/* Card */}
                <div className="studio-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-semibold text-ink">{item.role}</h3>
                        {item.active ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-signal">
                            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                            Current
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-sm font-medium text-accent">{item.company}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`exp-details-${item.id}`}
                      className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-muted px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                    >
                      {isExpanded ? 'Hide details' : 'Show details'}
                      <ChevronDown
                        className={cn('h-3.5 w-3.5 transition-transform duration-200', isExpanded && 'rotate-180')}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{item.summary}</p>

                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <m.div
                        id={`exp-details-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-ink-secondary">
                          {item.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </m.div>
                    ) : null}
                  </AnimatePresence>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
