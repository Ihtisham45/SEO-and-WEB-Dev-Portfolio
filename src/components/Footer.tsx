import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BRAND, RouteId, SAMPLE_DOCS, SampleDoc } from '../data/siteData';

interface FooterProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  onOpenSample: (sample: SampleDoc) => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentRoute,
  onNavigate,
  onOpenSample,
  onReplayIntro,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { id: RouteId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services & Pricing' },
    { id: 'work', label: 'Case Studies & Samples' },
    { id: 'tools', label: 'Free Audit Tools' },
    { id: 'about', label: 'About & Framework' },
    { id: 'contact', label: 'Start a Project' },
  ];

  return (
    <footer className="border-t border-[var(--t-border)] bg-[var(--t-footer-bg)] text-[var(--t-text-soft)]">
      <div className="w-full px-5 py-16 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
        <p className="mb-12 font-display text-2xl font-light tracking-tight text-[var(--t-text)] sm:text-3xl">
          Content that ranks, sites that load fast, engineered end to end.
        </p>

        <div className="grid grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand summary */}
          <div>
            <p className="mb-3 text-xs font-medium text-[var(--t-accent)]">
              {BRAND.role}
            </p>
            <h3 className="mb-2 font-display text-base font-semibold text-[var(--t-text)]">
              {BRAND.name}
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-[var(--t-text-muted)]">
              SEO strategy, Core Web Vitals optimization, conversion copywriting,
              and SEO-first web development for global brands.
            </p>
            <div className="space-y-1.5 font-mono text-xs text-[var(--t-text-soft)]">
              <div>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="transition-colors hover:text-[var(--t-accent)]"
                >
                  {BRAND.email}
                </a>
              </div>
              <div>
                <a
                  href={BRAND.whatsappBase}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--t-accent)]"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <div className="text-[var(--t-text-muted)]">
                {BRAND.location} · {BRAND.availability}
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <p className="mb-3 text-xs font-medium text-[var(--t-text-muted)]">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className={`cursor-pointer transition-colors hover:text-[var(--t-accent)] ${
                      currentRoute === link.id
                        ? 'font-medium text-[var(--t-accent)]'
                        : 'text-[var(--t-text-soft)]'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sample Previews */}
          <div>
            <p className="mb-3 text-xs font-medium text-[var(--t-text-muted)]">
              Sample Previews
            </p>
            <ul className="space-y-2.5 text-sm">
              {SAMPLE_DOCS.slice(0, 4).map((doc) => (
                <li key={doc.id}>
                  <button
                    type="button"
                    onClick={() => onOpenSample(doc)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-accent)]"
                  >
                    <span className="truncate">{doc.title}</span>
                    <span className="shrink-0 font-mono text-xs text-[var(--t-text-muted)]">
                      Read
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Channels & Reports */}
          <div>
            <p className="mb-3 text-xs font-medium text-[var(--t-text-muted)]">
              Channels & Reports
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BRAND.whatsappBase}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-accent)]"
                >
                  <span>WhatsApp Chat</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-1.5 text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-accent)]"
                >
                  <span>Direct Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/assets/aistudio/Carnivalcruisehub_Website_Performance_Optimization_Report_b1bdd048.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-accent)]"
                >
                  <span>Speed Report (PDF)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/assets/aistudio/Choose_Maid_Monthly_Report__December__21343eda.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-accent)]"
                >
                  <span>Local SEO Report (PDF)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-[var(--t-border)] pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--t-accent)] font-display text-lg font-bold text-[var(--t-on-accent)] select-none">
              {BRAND.shortMark}
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-[var(--t-text)]">
              {BRAND.wordmark}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[var(--t-text-muted)]">
            <span>© 2026 {BRAND.name}. All rights reserved.</span>
            <button
              type="button"
              onClick={onReplayIntro}
              className="cursor-pointer text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-accent)]"
            >
              Replay intro
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-1 text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-accent)]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
