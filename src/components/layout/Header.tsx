import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { profile } from '@/data/portfolioData';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/lib/utils';

interface HeaderProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenAgent: () => void;
}

const HOME_SECTION_IDS = [
  'home',
  'about',
  'projects',
  'architecture',
  'lab',
  'github',
  'skills',
  'experience',
  'contact',
] as const;

const NAV_ITEMS = [
  { label: 'About', href: '#about', type: 'scroll' as const, id: 'about' },
  { label: 'Projects', href: '#projects', type: 'scroll' as const, id: 'projects' },
  { label: 'Architecture', href: '#architecture', type: 'scroll' as const, id: 'architecture' },
  { label: 'AI Lab', href: '#lab', type: 'scroll' as const, id: 'lab' },
  { label: 'Experience', href: '#experience', type: 'scroll' as const, id: 'experience' },
  { label: 'Freelancing', href: '/freelancing', type: 'route' as const, id: 'freelancing' },
  { label: 'Contact', href: '#contact', type: 'scroll' as const, id: 'contact' },
];

export function Header({ darkMode, onToggleTheme, onOpenAgent }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(HOME_SECTION_IDS, isHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileOpen(false);
    if (item.type === 'route') {
      navigate(item.href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (!isHome) {
      navigate(`/${item.href}`);
      window.setTimeout(() => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const isItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.type === 'route') return location.pathname === item.href;
    return isHome && activeSection === item.id;
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-200',
        scrolled
          ? 'border-b border-line bg-canvas/85 backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/60 backdrop-blur-sm'
      )}
    >
      {/* Progressive CSS scroll progress hairline */}
      <div
        className="scroll-progress-bar pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-accent/70"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface font-mono text-[11px] font-semibold text-ink">
            RN
          </span>
          <span>{profile.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                aria-current={active ? (item.type === 'route' ? 'page' : 'true') : undefined}
                className={cn(
                  'relative rounded-md px-3 py-1.5 text-sm transition-colors',
                  active
                    ? 'font-medium text-ink'
                    : 'text-ink-muted hover:text-ink'
                )}
              >
                {item.label}
                {active ? (
                  <span
                    className="absolute inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-accent"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAgent}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-muted"
            aria-label="Open Ask Raj AI assistant"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {darkMode ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col border-l border-line bg-canvas p-6 shadow-2xl focus:outline-none">
                <div className="mb-8 flex items-center justify-between">
                  <Dialog.Title className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Navigation
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:text-ink"
                      aria-label="Close navigation menu"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <Dialog.Description className="sr-only">
                  Site navigation links for Raj Nakti&apos;s portfolio.
                </Dialog.Description>

                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const active = isItemActive(item);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item)}
                        aria-current={active ? 'true' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-md px-3 py-2.5 text-left text-base transition-colors',
                          active
                            ? 'bg-accent-soft font-medium text-accent'
                            : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                        )}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        ) : null}
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-auto border-t border-line pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAgent();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Ask AI Digital Twin
                  </button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
