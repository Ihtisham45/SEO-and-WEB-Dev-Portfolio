import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_ITEMS, RouteId } from '../data/siteData';

interface NavbarProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNav = (route: RouteId) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--t-border)] bg-[var(--t-nav-bg)] backdrop-blur-md">
      <div className="flex h-16 w-full items-center justify-between gap-8 px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
        {/* Zone 1: Single-line geometric wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-base font-semibold tracking-tight text-[var(--t-text)] transition-colors hover:text-[var(--t-accent)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--t-border-strong)] bg-[var(--t-accent)] font-mono text-[11px] font-bold text-[var(--t-on-accent)]">
            {BRAND.shortMark}
          </span>
          <span>{BRAND.name}</span>
        </button>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 border-b py-1 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'border-[var(--t-accent)] text-[var(--t-text)]'
                    : 'border-transparent text-[var(--t-text-soft)] hover:border-[var(--t-border-strong)] hover:text-[var(--t-text)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[var(--t-accent)] px-4 py-2 text-sm font-semibold text-[var(--t-on-accent)] transition-colors duration-150 hover:bg-[var(--t-accent-hover)] md:inline-flex"
          >
            Start a Project
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--t-border)] text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--t-border)] bg-[var(--t-surface-deep)] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[var(--t-hover-tint)] text-[var(--t-accent)]'
                      : 'text-[var(--t-text-soft)] hover:bg-[var(--t-hover-tint)] hover:text-[var(--t-text)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[var(--t-accent)] px-4 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
            >
              Start a Project
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
