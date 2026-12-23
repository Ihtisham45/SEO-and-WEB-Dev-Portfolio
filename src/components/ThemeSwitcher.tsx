import React, { useEffect, useState } from 'react';
import { Check, Palette, Pause, Play, X } from 'lucide-react';
import { SITE_THEMES, SiteTheme, ThemeId } from '../data/themes';

interface ThemeSwitcherProps {
  currentTheme: SiteTheme;
  autoCycle: boolean;
  cycleProgress: number;
  onSelectTheme: (id: ThemeId) => void;
  onToggleAutoCycle: () => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  currentTheme,
  autoCycle,
  cycleProgress,
  onSelectTheme,
  onToggleAutoCycle,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="fixed right-4 bottom-4 z-[160] flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label="Choose color palette"
          className="w-[276px] rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)] p-3.5 shadow-2xl backdrop-blur-md"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[var(--t-border)] pb-2.5">
            <div>
              <p className="font-display text-xs font-semibold text-[var(--t-text)]">
                Color Themes (3)
              </p>
              <p className="text-[11px] text-[var(--t-text-muted)]">
                {autoCycle ? 'Auto-switching every 12s' : 'Auto-switch paused'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close palette switcher"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[var(--t-border)] text-[var(--t-text-muted)] transition-colors hover:text-[var(--t-text)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-1.5">
            {SITE_THEMES.map((theme) => {
              const active = theme.id === currentTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectTheme(theme.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors ${
                    active
                      ? 'border-[var(--t-accent)] bg-[var(--t-hover-tint)]'
                      : 'border-transparent hover:border-[var(--t-border)] hover:bg-[var(--t-hover-tint)]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-[var(--t-text)]">
                      {theme.name}
                    </span>
                    <span className="block text-[11px] text-[var(--t-text-muted)]">
                      {theme.source}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    {theme.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                    ))}
                    {active && (
                      <Check
                        className="ml-1 h-3.5 w-3.5 text-[var(--t-accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3 border-t border-[var(--t-border)] pt-2.5">
            <button
              type="button"
              onClick={onToggleAutoCycle}
              className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] px-3 py-2 text-xs font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)]"
            >
              <span className="inline-flex items-center gap-2">
                {autoCycle ? (
                  <Pause className="h-3.5 w-3.5 text-[var(--t-accent)]" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-[var(--t-accent)]" aria-hidden="true" />
                )}
                <span>{autoCycle ? 'Pause auto-switch' : 'Resume auto-switch'}</span>
              </span>
              <span className="font-mono text-[10px] text-[var(--t-text-muted)]">
                12s
              </span>
            </button>

            <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-[var(--t-border)]">
              <div
                className="h-full origin-left bg-[var(--t-accent)] transition-transform duration-100 ease-linear"
                style={{ transform: `scaleX(${autoCycle ? cycleProgress : 0})` }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-1.5 rounded-full border border-[var(--t-border-strong)] bg-[var(--t-surface)] p-1 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={onToggleAutoCycle}
          aria-label={autoCycle ? 'Pause automatic color rotation' : 'Resume automatic color rotation'}
          title={autoCycle ? 'Pause auto-switch (12s)' : 'Resume auto-switch (12s)'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--t-accent)] transition-colors hover:bg-[var(--t-hover-tint)]"
        >
          {autoCycle ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Open color palette previewer"
          className="relative inline-flex h-9 cursor-pointer items-center gap-2 overflow-hidden rounded-full pr-3 pl-1 text-xs font-semibold text-[var(--t-text)] transition-colors hover:bg-[var(--t-hover-tint)]"
        >
          <Palette className="h-4 w-4 text-[var(--t-accent)]" aria-hidden="true" />
          <span className="whitespace-nowrap">Colors</span>
          <span className="flex items-center -space-x-1">
            {currentTheme.swatches.map((hex) => (
              <span
                key={hex}
                className="h-3 w-3 rounded-full border border-black/25"
                style={{ backgroundColor: hex }}
                aria-hidden="true"
              />
            ))}
          </span>
          {autoCycle && (
            <span
              aria-hidden="true"
              className="absolute right-2 bottom-0 left-1 h-[2px] origin-left rounded-full bg-[var(--t-accent)] transition-transform duration-100 ease-linear"
              style={{ transform: `scaleX(${cycleProgress})` }}
            />
          )}
        </button>
      </div>
    </div>
  );
};
