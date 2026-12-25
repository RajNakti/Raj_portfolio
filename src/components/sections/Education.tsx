import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Education() {
  return (
    <section id="education" className="border-b border-line bg-surface-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Education & Certifications"
          title="Academic foundation"
          description="Formal training in Information Technology paired with cloud, DSA, and JavaScript certifications."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {education.map((item) => (
              <article key={item.degree} className="studio-card h-full p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface-muted text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-line bg-surface-muted px-3 py-1 font-mono text-xs text-ink-secondary tabular-nums">
                    {item.duration}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-ink">{item.degree}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{item.institution}</p>
                <p className="mt-1 font-mono text-xs text-ink-muted tabular-nums">
                  {item.location} · {item.score}
                </p>

                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ink-secondary">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {certifications.map((cert) => (
              <article key={cert.title} className="studio-card flex flex-1 flex-col justify-between p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface-muted text-ink-secondary">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{cert.title}</h3>
                      <p className="mt-0.5 font-mono text-xs text-accent">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">{cert.year}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {cert.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
