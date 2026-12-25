import { m } from 'motion/react';
import { Check, MapPin } from 'lucide-react';
import { profile } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function About() {
  return (
    <section id="about" className="border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Applied AI engineering with full-stack discipline"
          description="Turning open-source models, retrieval workflows, and APIs into dependable software products."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="studio-card overflow-hidden">
              <div className="architectural-grid relative flex aspect-[4/4.4] items-end justify-center bg-surface-muted px-6 pt-8">
                <img
                  src="/aboutlogo.png"
                  alt="Portrait of Raj Nakti"
                  width={460}
                  height={480}
                  loading="lazy"
                  className="max-h-full w-auto object-contain object-bottom"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line px-5 py-3.5 text-xs">
                <span className="font-medium text-ink">{profile.name}</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-ink-muted">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.shortLocation}
                </span>
              </div>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="studio-card p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                Engineering Principles
              </h3>
              <ul className="space-y-3">
                {profile.principles.map((principle) => (
                  <li key={principle} className="flex items-start gap-3 text-sm text-ink-secondary">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="studio-card p-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Current Role
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink">Logicloop</dd>
              </div>
              <div className="studio-card p-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Degree
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink tabular-nums">
                  B.E. IT · 8.71 CGPA
                </dd>
              </div>
              <div className="studio-card col-span-2 p-4 sm:col-span-1">
                <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Primary Stack
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink">Python · FastAPI · React</dd>
              </div>
            </dl>
          </m.div>
        </div>
      </div>
    </section>
  );
}
