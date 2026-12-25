import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, Calendar, Check, Mail } from 'lucide-react';
import { freelanceServices, profile } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function FreelancingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    timeline: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const selectService = (title: string) => {
    setFormData((prev) => ({ ...prev, service: title }));
    document.getElementById('project-inquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch(profile.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'freelancing-page' }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          service: '',
          timeline: '',
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="pt-24 pb-20">
      <section className="border-b border-line pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink-secondary">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              <span>Select freelance &amp; advisory engagements</span>
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Production AI &amp; full-stack engineering for your team.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Scoping pragmatic LLM agents, RAG workflows, async OCR backends, and full-stack web platforms — with clear architecture, real error handling, and clean handoff documentation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#project-inquiry"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Start a Project Inquiry
              </a>
              <a
                href={profile.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a 30-min call
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            index="01"
            eyebrow="Capabilities"
            title="How I can help"
            description="Every engagement is scoped after a short technical discovery call rather than fixed cookie-cutter pricing."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {freelanceServices.map((service) => (
              <article key={service.id} className="studio-card flex flex-col p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-ink">{service.title}</h2>
                  <span className="rounded border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                    {service.engagement}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary">{service.summary}</p>
                <ul className="mt-4 flex-1 space-y-2 border-t border-line pt-4 text-sm text-ink-secondary">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => selectService(service.title)}
                  className="mt-6 inline-flex h-10 w-fit items-center gap-2 rounded-md border border-line-strong bg-surface-muted px-4 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Request scope for this
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="project-inquiry" className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            index="02"
            eyebrow="Inquiry"
            title="Share your project details"
            description="Describe what you're building, target timeline, and existing stack. Submissions go directly to my inbox."
          />

          <form onSubmit={handleSubmit} className="studio-card space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fl-name" className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                  Name *
                </label>
                <input
                  id="fl-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  className="h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-sm text-ink focus:border-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="fl-email" className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                  Email *
                </label>
                <input
                  id="fl-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  className="h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-sm text-ink focus:border-accent"
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fl-company" className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                  Company / Team
                </label>
                <input
                  id="fl-company"
                  value={formData.company}
                  onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                  className="h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-sm text-ink focus:border-accent"
                  placeholder="Optional"
                />
              </div>
              <div>
                <label htmlFor="fl-service" className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                  Focus Area
                </label>
                <select
                  id="fl-service"
                  value={formData.service}
                  onChange={(e) => setFormData((prev) => ({ ...prev, service: e.target.value }))}
                  className="h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-sm text-ink focus:border-accent"
                >
                  <option value="">Select scope</option>
                  {freelanceServices.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="fl-timeline" className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                Target Timeline
              </label>
              <select
                id="fl-timeline"
                value={formData.timeline}
                onChange={(e) => setFormData((prev) => ({ ...prev, timeline: e.target.value }))}
                className="h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-sm text-ink focus:border-accent"
              >
                <option value="">Select timeline</option>
                <option value="ASAP">ASAP</option>
                <option value="Within 1 month">Within 1 month</option>
                <option value="2-3 months">2–3 months</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>

            <div>
              <label htmlFor="fl-message" className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                Project Summary *
              </label>
              <textarea
                id="fl-message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                className="w-full resize-y rounded-md border border-line bg-canvas px-3.5 py-3 text-sm text-ink focus:border-accent"
                placeholder="Goals, technical constraints, and desired deliverables..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-6 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
            </button>

            <div role="status" aria-live="polite" className="min-h-[1.5rem]">
              {status === 'success' ? (
                <p className="inline-flex items-center gap-2 rounded-md bg-signal-soft px-3 py-2 text-sm text-signal">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Inquiry sent. Thanks — I&apos;ll respond via email.
                </p>
              ) : status === 'error' ? (
                <p className="inline-flex items-center gap-2 rounded-md bg-danger-soft px-3 py-2 text-sm text-danger">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Submission failed. Please email {profile.email} directly.
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
