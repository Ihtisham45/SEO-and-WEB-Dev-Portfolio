import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RouteId } from '../data/siteData';
import { SiteTheme } from '../data/themes';

interface IntroGateProps {
  visible: boolean;
  theme: SiteTheme;
  onEnter: (route?: RouteId) => void;
}

interface Walker {
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  stride: number;
}

const CAPABILITIES = [
  'Keyword Intent',
  'Conversion Copy',
  'DA Scaling (8 → 32)',
  'Web Development',
];

export const IntroGate: React.FC<IntroGateProps> = ({
  visible,
  theme,
  onEnter,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const exitedRef = useRef(false);

  const triggerEnter = (target?: RouteId) => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onEnter(target);
      setExiting(false);
      setProgress(0);
      exitedRef.current = false;
    }, 520);
  };

  useEffect(() => {
    if (!visible) return;
    exitedRef.current = false;
    let frame = 0;
    const start = performance.now();
    const duration = 2000;

    const step = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setProgress(ratio);
      if (ratio < 1) {
        frame = requestAnimationFrame(step);
      } else {
        triggerEnter('home');
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        triggerEnter('home');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let walkers: Walker[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(34, Math.max(16, Math.floor(width / 46)));
      walkers = Array.from({ length: count }, () => {
        const dir = Math.random() > 0.45 ? 1 : -1;
        const speed = 0.3 + Math.random() * 0.6;
        return {
          x: Math.random() * (width + 200) - 100,
          y: Math.random() * (height + 160) - 80,
          vx: dir * speed * (0.65 + Math.random() * 0.6),
          vy: (Math.random() - 0.5) * speed * 0.9,
          scale: 0.72 + Math.random() * 0.65,
          stride: Math.random() * Math.PI * 2,
        };
      });
    };

    const draw = () => {
      const t = themeRef.current;
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, t.canvas.bgTop);
      bg.addColorStop(0.52, t.canvas.bgMid);
      bg.addColorStop(1, t.canvas.bgBot);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = t.vars.gridLine;
      ctx.lineWidth = 1;
      const gap = 88;
      for (let x = 0; x < width; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gap) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (const w of walkers) {
        if (!prefersReduced) {
          w.x += w.vx;
          w.y += w.vy;
          w.stride += 0.05;
          if (w.x < -120) w.x = width + 100;
          if (w.x > width + 120) w.x = -100;
          if (w.y < -120) w.y = height + 100;
          if (w.y > height + 120) w.y = -100;
        }

        const angle = Math.atan2(w.vy, w.vx);
        const swing = Math.sin(w.stride) * 4 * w.scale;

        ctx.save();
        ctx.translate(w.x, w.y);
        ctx.rotate(angle);

        const shadow = ctx.createLinearGradient(0, 0, -48 * w.scale, 34 * w.scale);
        shadow.addColorStop(0, t.canvas.shadowA);
        shadow.addColorStop(0.5, t.canvas.shadowB);
        shadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = shadow;
        ctx.beginPath();
        ctx.ellipse(-20 * w.scale, 14 * w.scale, 28 * w.scale, 8 * w.scale, -0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = t.canvas.figure;
        ctx.beginPath();
        ctx.ellipse(swing * 0.3, 0, 8 * w.scale, 15 * w.scale, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = t.vars.text;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.arc(2 * w.scale, 0, 5 * w.scale, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      id="gate-splash"
      role="region"
      aria-label="Portfolio Introduction"
      className={`fixed inset-0 z-[150] flex flex-col justify-between overflow-hidden bg-[var(--t-bg)] text-[var(--t-text)] transition-all duration-500 ease-out ${
        exiting ? 'scale-105 opacity-0 blur-md pointer-events-none' : 'scale-100 opacity-100 blur-0'
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div
        aria-hidden="true"
        className="anim-orb pointer-events-none absolute -top-28 -left-28 h-[420px] w-[420px] rounded-full blur-[110px]"
        style={{ backgroundColor: theme.vars.orbA }}
      />
      <div
        aria-hidden="true"
        className="anim-orb-alt pointer-events-none absolute -right-24 bottom-12 h-[380px] w-[380px] rounded-full blur-[110px]"
        style={{ backgroundColor: theme.vars.orbB }}
      />

      {/* Gate Top Row */}
      <div className="relative z-10 flex w-full items-center justify-between gap-4 px-5 pt-6 sm:px-8 sm:pt-7">
        <button
          type="button"
          onClick={() => triggerEnter('home')}
          title="Click to enter site"
          className="cursor-pointer transition-transform duration-200 hover:scale-105"
        >
          <svg
            viewBox="0 0 31.5 48.5"
            className="h-10 w-auto sm:h-11"
            aria-label="Muhammad Ihtisham monogram"
          >
            <defs>
              <linearGradient
                id="gate-monogram-grad"
                x1="8"
                y1="0"
                x2="34.1"
                y2="28.9"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor={theme.vars.accent} />
                <stop offset="0.55" stopColor={theme.vars.text} />
                <stop offset="1" stopColor={theme.vars.surface} />
              </linearGradient>
            </defs>
            <path
              d="M21.5 0 L21.5 19.5 L31.5 19.5 L31.5 29 L10 48.5 L10 28.5 L0.5 28.5 L0.5 18.5 Z"
              fill="url(#gate-monogram-grad)"
            />
            <rect x="0.5" y="18.5" width="9" height="10" fill={theme.vars.text} />
            <rect x="22" y="19.5" width="9.5" height="9.5" fill={theme.vars.text} />
          </svg>
        </button>

        <nav
          aria-label="Intro quick links"
          className="hidden items-center gap-2.5 md:flex"
        >
          {(
            [
              { id: 'services', label: 'Services' },
              { id: 'work', label: 'Case Studies' },
              { id: 'tools', label: 'Tools' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Order' },
            ] as { id: RouteId; label: string }[]
          ).map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => triggerEnter(link.id)}
              className="cursor-pointer whitespace-nowrap rounded-full border border-[var(--t-border-strong)] bg-[var(--t-surface)]/75 px-4 py-1.5 text-xs font-medium tracking-wide text-[var(--t-text)] backdrop-blur-md transition-all duration-150 hover:border-[var(--t-accent)]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => triggerEnter('home')}
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[var(--t-accent)] px-5 py-2 text-xs font-semibold tracking-wide text-[var(--t-on-accent)] transition-colors duration-200 hover:bg-[var(--t-accent-hover)]"
        >
          <span>Enter Site</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Center Gate Hero */}
      <div className="relative z-10 w-full px-5 sm:px-8">
        <div className="max-w-3xl">
          <h1 className="mb-5 font-display text-[clamp(3rem,8vw,6.2rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
            <span className="text-shimmer block">Ihtisham.</span>
            <span className="mt-1 block text-[clamp(1.9rem,4.6vw,3.6rem)] font-light tracking-[-0.03em] text-[var(--t-text-soft)]">
              SEO, Content & Web Dev.
            </span>
          </h1>

          <p className="mb-9 max-w-xl text-base leading-relaxed text-[var(--t-text-soft)] sm:text-lg">
            High-ranking content that converts search traffic into revenue,
            executed by one senior specialist. Zero agency fluff.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => triggerEnter('home')}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[var(--t-accent)] px-7 py-3 text-sm font-semibold text-[var(--t-on-accent)] transition-colors duration-200 hover:bg-[var(--t-accent-hover)]"
            >
              <span>Enter Portfolio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => triggerEnter('home')}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[var(--t-border-strong)] bg-[var(--t-surface)]/75 px-6 py-3 text-sm font-medium text-[var(--t-text)] backdrop-blur-md transition-colors duration-200 hover:border-[var(--t-accent)]"
            >
              Skip Intro
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Capability Strip + 2-second Progress Bar */}
      <div className="relative z-10 w-full">
        <div className="flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-[var(--t-border)] px-5 py-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20 text-xs font-medium tracking-wide text-[var(--t-text)] sm:px-8 sm:text-sm">
          {CAPABILITIES.map((label, idx) => (
            <div key={label} className="flex items-center gap-2.5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 ${
                  idx % 2 === 0 ? 'text-[var(--t-accent)]' : 'text-[var(--t-text)]'
                }`}
              >
                {idx === 0 && (
                  <>
                    <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2.2" />
                    <circle cx="12" cy="12" r="3" fill="currentColor" />
                  </>
                )}
                {idx === 1 && (
                  <>
                    <rect x="3" y="4" width="5" height="16" rx="2.5" fill="currentColor" />
                    <path d="M11 12a7 7 0 0 1 7-7v14a7 7 0 0 1-7-7Z" fill="currentColor" />
                  </>
                )}
                {idx === 2 && (
                  <>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.2" />
                    <path d="M7 14c2-4 5 1 9-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </>
                )}
                {idx === 3 && (
                  <path d="M3 13c3-7 8-7 10-3s5 5 8-1v7H3Z" fill="currentColor" />
                )}
              </svg>
              <span className="whitespace-nowrap">{label}</span>
            </div>
          ))}
        </div>

        <div className="h-[3px] w-full bg-[var(--t-border)]">
          <div
            className="h-full origin-left bg-[var(--t-accent)] transition-transform duration-75 ease-linear"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>
    </div>
  );
};
