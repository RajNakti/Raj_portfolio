import { useMemo, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import {
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GithubIcon } from '@/components/ui/BrandIcons';
import { cn } from '@/lib/utils';

const FILTERS: readonly ('All' | ProjectCategory)[] = [
  'All',
  'AI Agents',
  'Voice & Realtime',
  'RAG & OCR',
  'Full-Stack',
  'IoT & ML',
];

interface ProjectsProps {
  selectedSkillFilter?: string | null;
  onClearSkillFilter?: () => void;
}

export function Projects({ selectedSkillFilter, onClearSkillFilter }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    return projects.filter((project) => {
      const categoryMatch =
        activeCategory === 'All' || project.categories.includes(activeCategory);
      const skillMatch =
        !selectedSkillFilter ||
        project.technologies.some(
          (t) => t.toLowerCase() === selectedSkillFilter.toLowerCase()
        );
      return categoryMatch && skillMatch;
    });
  }, [activeCategory, selectedSkillFilter]);

  return (
    <section id="projects" className="border-b border-line bg-surface-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Selected Work"
          title="Featured AI & full-stack systems"
          description="Each case study covers the real problem, backend architecture, and trade-offs — verified directly against deployed systems and repositories."
        />

        {/* Category & active skill filter bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by category">
            {FILTERS.map((filter) => {
              const isActive = activeCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveCategory(filter)}
                  aria-pressed={isActive}
                  className={cn(
                    'rounded-md border px-3 py-1.5 font-mono text-xs transition-colors',
                    isActive
                      ? 'border-accent bg-accent text-accent-fg'
                      : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {selectedSkillFilter ? (
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-accent-fg"
            >
              <span>Skill: {selectedSkillFilter}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {visibleProjects.length === 0 ? (
          <div className="studio-card p-10 text-center">
            <p className="text-sm text-ink-secondary">
              No projects match this filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                onClearSkillFilter?.();
              }}
              className="mt-4 rounded-md border border-line bg-surface-muted px-4 py-2 text-xs font-medium text-ink hover:border-line-strong"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.slug}
                className="studio-card flex h-full flex-col p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px]',
                      project.status === 'Production'
                        ? 'bg-signal-soft text-signal'
                        : 'border border-line bg-surface-muted text-ink-muted'
                    )}
                  >
                    {project.status === 'Production' ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    ) : null}
                    {project.status}
                  </span>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {project.year}
                  </span>
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-accent">{project.subtitle}</p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 ? (
                    <span className="rounded border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-muted tabular-nums">
                      +{project.technologies.length - 5}
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Case study
                  </button>

                  <div className="flex items-center gap-3">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary transition-colors hover:text-ink"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        Code
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Accessible Case Study Drawer / Modal */}
        <Dialog.Root
          open={activeProject !== null}
          onOpenChange={(open) => {
            if (!open) setActiveProject(null);
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
            <Dialog.Content className="fixed inset-x-4 top-1/2 z-50 mx-auto max-h-[88dvh] max-w-2xl -translate-y-1/2 overflow-y-auto rounded-xl border border-line bg-canvas p-6 shadow-2xl focus:outline-none sm:p-8">
              {activeProject ? (
                <>
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted tabular-nums">
                        {activeProject.status} · {activeProject.year}
                      </p>
                      <Dialog.Title className="mt-1 text-2xl font-semibold text-ink">
                        {activeProject.title}
                      </Dialog.Title>
                      <Dialog.Description className="mt-1 text-sm text-accent">
                        {activeProject.subtitle}
                      </Dialog.Description>
                    </div>

                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close case study"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:text-ink"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <div className="mt-6 space-y-5 text-sm leading-relaxed">
                    <div>
                      <h4 className="mb-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                        Problem
                      </h4>
                      <p className="text-ink-secondary">{activeProject.problem}</p>
                    </div>

                    <div>
                      <h4 className="mb-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                        Architecture
                      </h4>
                      <p className="text-ink-secondary">{activeProject.architecture}</p>
                    </div>

                    <div>
                      <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                        Key Implementation Details
                      </h4>
                      <ul className="space-y-2 text-ink-secondary">
                        {activeProject.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-line bg-surface-muted px-2.5 py-1 font-mono text-xs text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                    {activeProject.liveUrl ? (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                      >
                        Visit Live Site
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    {activeProject.githubUrl ? (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-md border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
                      >
                        <GithubIcon className="h-4 w-4" />
                        View Repository
                      </a>
                    ) : null}
                  </div>
                </>
              ) : null}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
}
