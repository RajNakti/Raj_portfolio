import { projects, skillGroups } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

interface SkillsMapProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function SkillsMap({ selectedSkill, onSelectSkill }: SkillsMapProps) {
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

  return (
    <section id="skills" className="border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Technology Map"
          title="Skills linked to shipped work"
          description="Click any highlighted skill to filter the Featured Projects section to systems built with it."
        />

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
                              ? 'bg-white/20 text-accent-fg'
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
      </div>
    </section>
  );
}
