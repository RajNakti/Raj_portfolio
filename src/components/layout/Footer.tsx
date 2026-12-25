import { ArrowUp, Mail } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile } from '@/data/portfolioData';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-canvas font-mono text-[11px]">
                RN
              </span>
              <span>{profile.name}</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">
              {profile.role} focused on production AI agents, RAG pipelines, fine-tuned LLMs, and full-stack software.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-canvas text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-canvas text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email Raj Nakti"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-canvas text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Sections
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 text-sm text-ink-secondary">
              {['about', 'projects', 'architecture', 'lab', 'skills', 'experience', 'contact'].map(
                (id) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(id)}
                      className="capitalize transition-colors hover:text-ink"
                    >
                      {id === 'lab' ? 'AI Lab' : id}
                    </button>
                  </li>
                )
              )}
              <li>
                <Link to="/freelancing" className="transition-colors hover:text-ink">
                  Freelancing
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Contact
            </h3>
            <div className="space-y-1.5 text-sm text-ink-secondary">
              <p>
                <a href={`mailto:${profile.email}`} className="hover:text-ink">
                  {profile.email}
                </a>
              </p>
              <p>
                <a href={profile.phoneHref} className="tabular-nums hover:text-ink">
                  {profile.phone}
                </a>
              </p>
              <p>{profile.shortLocation}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {currentYear} {profile.name}. Built with React, TypeScript, Vite &amp; Tailwind CSS 4.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:text-ink"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
