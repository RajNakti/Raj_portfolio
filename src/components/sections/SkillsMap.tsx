import { useMemo, useState } from 'react';
import { LayoutGrid, Network } from 'lucide-react';
import { projects, skillGroups } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

interface SkillsMapProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

const CONSTELLATION_SKILLS = [
  'ACP',
  'MCP',
  'RAG',
  'Pipecat',
  'pgvector',
  'FastAPI',
  'Python',
  'React.js',
  'TypeScript',
  'PostgreSQL',
  'vLLM',
  'Docker',
];

export function SkillsMap({ selectedSkill, onSelectSkill }: SkillsMapProps) {
  const [view, setView] = useState<'matrix' | 'constellation'>('matrix');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const countProjectsForSkill = (skillName: string) =>
    projects.filter((project) =>
      project.technologies.some((t) => t.toLowerCase() === skillName.toLowerCase())
    ).length;

  const handleClick = (skillName: string, count: number) => {
    if (count === 0) return;
    const next = selectedSkill === skillName ? null : skillName;
    onSelectSkill(next);
    if (next) {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Precompute bipartite constellation layout connecting top skills ↔ featured projects
  const graph = useMemo(() => {
    const featured = projects.slice(0, 6);
    const leftNodes = CONSTELLATION_SKILLS.map((name, i) => ({
      name,
      x: 110,
      y: 34 + i * 31,
    }));
    const rightNodes = featured.map((p, i) => ({
      slug: p.slug,
      title: p.title.length > 26 ? `${p.title.slice(0, 24)}…` : p.title,
      technologies: p.technologies,
      x: 560,
      y: 66 + i * 62,
    }));
    const edges: { skill: string; slug: string; x1: number; y1: number; x2: number; y2: number }[] =
      [];

    for (const s of leftNodes) {
      for (const p of rightNodes) {
        if (p.technologies.some((t) => t.toLowerCase() === s.name.toLowerCase())) {
          edges.push({
            skill: s.name,
            slug: p.slug,
            x1: s.x + 56,
            y1: s.y,
            x2: p.x - 110,
            y2: p.y,
          });
        }
      }
    }

    return { leftNodes, rightNodes, edges };
  }, []);

  return (
    <section id="skills" className="border-b border-line bg-surface-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Technology Map"
          title="Skills linked to shipped work"
          description="Switch between the Matrix and interactive Constellation graph — click any skill to filter matching projects."
          action={
            <div className="inline-flex rounded-md border border-line bg-surface p-0.5 font-mono text-xs">
              <button
                type="button"
                onClick={() => setView('matrix')}
                aria-pressed={view === 'matrix'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded px-3 py-1.5 transition-colors',
                  view === 'matrix'
                    ? 'bg-accent text-accent-fg'
                    : 'text-ink-secondary hover:text-ink'
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Matrix
              </button>
              <button
                type="button"
                onClick={() => setView('constellation')}
                aria-pressed={view === 'constellation'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded px-3 py-1.5 transition-colors',
                  view === 'constellation'
                    ? 'bg-accent text-accent-fg'
                    : 'text-ink-secondary hover:text-ink'
                )}
              >
                <Network className="h-3.5 w-3.5" aria-hidden="true" />
                Constellation
              </button>
            </div>
          }
        />

        {view === 'constellation' ? (
          <div className="studio-card overflow-x-auto p-4 sm:p-6">
            <svg
              viewBox="0 0 700 415"
              className="mx-auto h-auto min-w-[620px] max-w-4xl"
              role="img"
              aria-label="Interactive graph connecting core AI engineering skills to shipped projects"
            >
              {/* Connection curves */}
              <g fill="none">
                {graph.edges.map((e) => {
                  const active =
                    hoveredNode === e.skill ||
                    hoveredNode === e.slug ||
                    selectedSkill === e.skill;
                  const dimmed = hoveredNode !== null && !active;
                  const midX = (e.x1 + e.x2) / 2;
                  return (
                    <path
                      key={`${e.skill}-${e.slug}`}
                      d={`M ${e.x1} ${e.y1} C ${midX} ${e.y1}, ${midX} ${e.y2}, ${e.x2} ${e.y2}`}
                      stroke={active ? 'var(--brand-accent)' : 'var(--border-strong)'}
                      strokeWidth={active ? 1.8 : 1}
                      opacity={dimmed ? 0.14 : active ? 0.95 : 0.48}
                    />
                  );
                })}
              </g>

              {/* Skill nodes */}
              {graph.leftNodes.map((node) => {
                const count = countProjectsForSkill(node.name);
                const active = hoveredNode === node.name || selectedSkill === node.name;
                return (
                  <g
                    key={node.name}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode(node.name)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => handleClick(node.name, count)}
                  >
                    <rect
                      x={node.x - 56}
                      y={node.y - 12}
                      width="112"
                      height="24"
                      rx="5"
                      fill={active ? 'var(--brand-accent-soft)' : 'var(--bg-surface-muted)'}
                      stroke={active ? 'var(--brand-accent)' : 'var(--border-subtle)'}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill={active ? 'var(--brand-accent)' : 'var(--fg-primary)'}
                      fontSize="10.5"
                      fontFamily="var(--font-mono)"
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}

              {/* Project nodes */}
              {graph.rightNodes.map((node) => {
                const active = hoveredNode === node.slug;
                return (
                  <g
                    key={node.slug}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode(node.slug)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() =>
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    <rect
                      x={node.x - 110}
                      y={node.y - 17}
                      width="220"
                      height="34"
                      rx="7"
                      fill={active ? 'var(--semantic-signal-soft)' : 'var(--bg-surface)'}
                      stroke={active ? 'var(--semantic-signal)' : 'var(--border-subtle)'}
                    />
                    <circle
                      cx={node.x - 95}
                      cy={node.y}
                      r="3"
                      fill={active ? 'var(--semantic-signal)' : 'var(--brand-accent)'}
                    />
                    <text
                      x={node.x - 84}
                      y={node.y + 4}
                      fill="var(--fg-primary)"
                      fontSize="11"
                      fontWeight="500"
                      fontFamily="var(--font-sans)"
                    >
                      {node.title}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="mt-3 text-center font-mono text-[11px] text-ink-muted">
              Hover any skill or project to trace links · Click a skill to filter Projects
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.id} className="studio-card p-6">
                <div className="mb-4">
                  <h3 className="text-base font-semibold text-ink">{group.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{group.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const count = countProjectsForSkill(skill.name);
                    const isActive = selectedSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        disabled={count === 0}
                        onClick={() => handleClick(skill.name, count)}
                        title={
                          count > 0
                            ? `${skill.note} — filter ${count} matching project${count > 1 ? 's' : ''}`
                            : skill.note
                        }
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors',
                          isActive
                            ? 'border-accent bg-accent text-accent-fg'
                            : count > 0
                              ? 'cursor-pointer border-line bg-surface-muted text-ink hover:border-accent hover:text-accent'
                              : 'cursor-default border-line/70 bg-canvas text-ink-secondary'
                        )}
                      >
                        <span className="font-medium">{skill.name}</span>
                        {count > 0 ? (
                          <span
                            className={cn(
                              'rounded px-1 font-mono text-[10px] tabular-nums',
                              isActive
                                ? 'bg-accent-fg/15 text-accent-fg'
                                : 'bg-surface text-ink-muted'
                            )}
                          >
                            {count}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
