import { useState, type FormEvent } from 'react';
import { Check, AlertCircle, Calendar, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '@/data/portfolioData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch(profile.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Let's build something reliable"
          description="Open to AI engineering discussions, collaborations, and interesting technical problems."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${profile.email}`}
              className="studio-card flex items-center gap-4 p-4 transition-colors hover:bg-surface-muted/60"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface-muted text-accent">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Email
                </p>
                <p className="truncate text-sm font-medium text-ink">{profile.email}</p>
              </div>
            </a>

            <a
              href={profile.phoneHref}
              className="studio-card flex items-center gap-4 p-4 transition-colors hover:bg-surface-muted/60"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface-muted text-accent">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Phone
                </p>
                <p className="text-sm font-medium text-ink tabular-nums">{profile.phone}</p>
              </div>
            </a>

            <div className="studio-card flex items-center gap-4 p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface-muted text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Location
                </p>
                <p className="text-sm font-medium text-ink">{profile.location}</p>
              </div>
            </div>

            <div className="studio-card flex flex-wrap items-center gap-3 p-4">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface-muted px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface-muted px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profile.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface-muted px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book 30-min call
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="studio-card space-y-5 p-6 sm:p-8 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Your name"
                  className="h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="h-11 w-full rounded-md border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-ink-muted"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tell me about the role, system, or idea you'd like to discuss."
                className="w-full resize-y rounded-md border border-line bg-canvas px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            <div role="status" aria-live="polite" className="min-h-[1.5rem]">
              {status === 'success' ? (
                <p className="inline-flex items-center gap-2 rounded-md bg-signal-soft px-3 py-2 text-sm text-signal">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Message sent. I&apos;ll get back to you soon.
                </p>
              ) : status === 'error' ? (
                <p className="inline-flex items-center gap-2 rounded-md bg-danger-soft px-3 py-2 text-sm text-danger">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  Could not send right now. Please email {profile.email} directly.
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
