import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { Keyboard, Rebuild, Settle, Terminal } from '@lucasmarkes/hairline/react';
import {
  BRAND,
  CAREER_MILESTONES,
  RouteId,
  TOOLKIT,
} from '../data/siteData';
import { HairlineFigure } from '../components/HairlineFigure';

interface AboutPageProps {
  onNavigate: (route: RouteId) => void;
  onNotify?: (message: string) => void;
}

const ABOUT_STRIP = [
  { value: '2021 to Now', label: '5+ Years Active Execution', sub: 'US, UK, UAE, EU & AU accounts' },
  { value: 'DA 8 → 32', label: 'Authority Compounding', sub: '80+ medical/Web3 articles' },
  { value: '7s → 1.56s', label: 'Speed & Code Ownership', sub: '93% lighter page architecture' },
  { value: '100% Direct', label: 'No Middlemen', sub: 'Strategist = writer = builder' },
];

type PrincipleTab = 'ownership' | 'policy' | 'engineering';

const OPERATING_PRINCIPLES: Record<
  PrincipleTab,
  {
    tab: string;
    heading: string;
    body: string[];
    bullets: string[];
  }
> = {
  ownership: {
    tab: '01. Direct Senior Ownership',
    heading: 'Why modern SEO requires one accountable specialist, not an agency chain',
    body: [
      'When you hire a traditional agency, senior partners pitch your account before passing execution to rotating junior contractors who rely on generic templates.',
      'With me, I personally handle competitor gap teardowns, H1-H4 SERP outlines, Core Web Vitals optimization, conversion copy, and editorial link outreach from kickoff to ranking.',
    ],
    bullets: [
      'Direct communication via WhatsApp & email (<3 hr reply)',
      'Outlines and backlink prospects approved before execution',
      'Built, ranked, monetized & exited Noortips.com firsthand',
    ],
  },
  policy: {
    tab: '02. Client-Directed AI Policy',
    heading: '100% human research when accuracy counts, or senior-edited speed sprints',
    body: [
      'Your editorial standards control the workflow on every brief. High-scrutiny medical, legal, and B2B pages are researched and drafted manually word by word.',
      'For high-volume affiliate or catalog launches requiring velocity, I run AI-assisted drafting paired with senior human fact-checking, SERP structuring, and conversion CTAs.',
    ],
    bullets: [
      'Copyleaks & Originality.ai verification on 100% human briefs',
      'Primary source citations and SME-level tone across YMYL niches',
      'Tracked-changes Google Doc or direct WordPress/Webflow upload',
    ],
  },
  engineering: {
    tab: '03. SEO + Code Together',
    heading: 'Content cannot outrank slow code or broken crawl architecture',
    body: [
      'Too many writers ignore Core Web Vitals while developers ship bloated templates packed with unoptimized PNGs and unused JavaScript.',
      'Because I write clean HTML, Tailwind CSS, JavaScript/React, and optimized WordPress setups alongside SEO strategy, every build launches fast (90-100 PSI) and search-ready.',
    ],
    bullets: [
      'Automated WebP image compression pipelines (<100 KB average)',
      'Validated JSON-LD Schema, XML sitemaps & clean robots.txt',
      'Browser/server caching + minified assets cutting 7s loads to 1.56s',
    ],
  },
};

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onNotify }) => {
  const [principle, setPrinciple] = useState<PrincipleTab>('ownership');
  const [selectedMilestoneIdx, setSelectedMilestoneIdx] = useState<number>(1);
  const [toolkitFilter, setToolkitFilter] = useState<'all' | 'seo' | 'dev'>('all');

  const activePrinciple = OPERATING_PRINCIPLES[principle];
  const activeMilestone = CAREER_MILESTONES[selectedMilestoneIdx] ?? CAREER_MILESTONES[0];

  const visibleTools =
    toolkitFilter === 'all'
      ? TOOLKIT
      : toolkitFilter === 'seo'
        ? TOOLKIT.slice(0, 4)
        : TOOLKIT.slice(4);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      onNotify?.('Email copied to clipboard');
    } catch {
      onNotify?.(BRAND.email);
    }
  };

  return (
    <div className="animate-view-enter">
      {/* 1. Architectural Hero with Live Hairline Settle */}
      <section className="border-b border-[var(--t-border)] bg-transparent bg-subtle-grid pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="mb-3 text-xs font-medium text-[var(--t-accent)]">
                  About {BRAND.name} · {BRAND.role}
                </p>
                <h1 className="mb-6 font-display text-[clamp(2.25rem,4.6vw,3.9rem)] leading-[1.06] font-semibold tracking-tight text-[var(--t-text)]">
                  Bridging the gap between{' '}
                  <span className="text-shimmer">search algorithms</span>, sub-2s
                  code, and human conversions.
                </h1>
                <p className="mb-8 max-w-[64ch] text-base leading-relaxed text-[var(--t-text-soft)] sm:text-lg">
                  Five years of hands-on organic search execution and SEO-first web
                  development across healthcare, SaaS, Web3, and local service brands.
                  Zero agency fluff, just deliberate growth engineering from one person
                  accountable for the outcome.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-[var(--t-border)] pt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--t-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                >
                  <span>Start a Strategy Discussion</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface)] px-5 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                >
                  <span>Inspect Case Studies</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)] lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[var(--t-border)] px-4 py-2.5 font-mono text-[11px] text-[var(--t-text-muted)]">
                <span className="text-[var(--t-text)]">Topical Architecture Tree</span>
                <span>Approach hub to organize</span>
              </div>
              <HairlineFigure
                Figure={Settle}
                label="Interactive scattered tiles settling into a connected SEO architecture tree"
                caption="Structured Systems Over Guesswork"
                surface="surface"
                intensity={0.65}
                play
                className="flex-1"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 border-t border-l border-[var(--t-border)] lg:grid-cols-4">
            {ABOUT_STRIP.map((stat, idx) => (
              <div
                key={stat.label}
                className="border-r border-b border-[var(--t-border)] bg-[var(--t-surface)]/80 px-5 py-5"
              >
                <span
                  className={`block font-mono text-2xl font-semibold tabular-nums sm:text-3xl ${
                    idx % 3 === 0 ? 'text-[var(--t-accent)]' : 'text-[var(--t-text)]'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="mt-1 block text-sm font-medium text-[var(--t-text)]">
                  {stat.label}
                </span>
                <span className="mt-0.5 block text-xs text-[var(--t-text-muted)]">
                  {stat.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Principal Execution Dossier + Interactive Operating Philosophy Switcher */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <div className="grid w-full grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10 xl:gap-14 xl:px-14 2xl:px-20">
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="overflow-hidden rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--t-border)] px-5 py-3 font-mono text-[11px] text-[var(--t-text-muted)]">
                <span className="text-[var(--t-text)]">Principal Execution Model</span>
                <span>Strategy → Code</span>
              </div>

              <HairlineFigure
                Figure={Rebuild}
                label="Interactive isometric blueprint transforming fragmented parts into one cohesive system"
                caption="Full-Stack SEO & Web Engineering"
                surface="surface"
                intensity={0.62}
                play
              />

              <div className="border-t border-[var(--t-border)] bg-[var(--t-surface-deep)] p-5">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display text-base font-semibold text-[var(--t-text)]">
                      {BRAND.name}
                    </h2>
                    <p className="text-xs text-[var(--t-accent)]">{BRAND.role}</p>
                  </div>
                  <div className="text-right font-mono text-xs tabular-nums">
                    <span className="block font-semibold text-[var(--t-text)]">5+ Years</span>
                    <span className="text-[var(--t-text-muted)]">Direct SEO</span>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-3 border-t border-[var(--t-border)] pt-3.5 font-mono text-[11px] tabular-nums">
                  <div>
                    <dt className="text-[var(--t-text-muted)]">Home Base</dt>
                    <dd className="mt-0.5 font-medium text-[var(--t-text)]">{BRAND.location}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--t-text-muted)]">Draft Cycle</dt>
                    <dd className="mt-0.5 font-medium text-[var(--t-accent)]">48-72 Hours</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[var(--t-text-muted)]">Client Markets</dt>
                    <dd className="mt-0.5 font-medium text-[var(--t-text)]">US, UK, UAE, EU, AU & Worldwide</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 xl:col-span-8">
            <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
              Operating Philosophy
            </p>

            <div
              role="tablist"
              aria-label="Operating principles"
              className="mb-6 inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {(Object.keys(OPERATING_PRINCIPLES) as PrincipleTab[]).map((key) => {
                const active = principle === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPrinciple(key)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs transition-colors ${
                      active
                        ? 'bg-[var(--t-accent)] font-semibold text-[var(--t-on-accent)]'
                        : 'text-[var(--t-text-soft)] hover:bg-[var(--t-hover-tint)] hover:text-[var(--t-text)]'
                    }`}
                  >
                    {OPERATING_PRINCIPLES[key].tab}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-7 sm:p-9">
              <h2 className="mb-4 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                {activePrinciple.heading}
              </h2>

              <div className="mb-6 space-y-4">
                {activePrinciple.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-[66ch] text-base leading-relaxed text-[var(--t-text-soft)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <ul className="mb-7 space-y-2.5 border-t border-[var(--t-border)] pt-5 text-sm text-[var(--t-text-soft)]">
                {activePrinciple.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 border-t border-[var(--t-border)] pt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                >
                  <span>Start Project Scope</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--t-border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                >
                  <span>Explore Services & Pricing</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive Career Timeline Selector */}
            <div className="mt-8 rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[var(--t-accent)]">
                  Career Trajectory (2021 to Present)
                </p>
                <span className="font-mono text-xs text-[var(--t-text-muted)]">
                  Click a milestone to inspect
                </span>
              </div>

              <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {CAREER_MILESTONES.map((item, idx) => {
                  const active = idx === selectedMilestoneIdx;
                  return (
                    <button
                      key={item.role}
                      type="button"
                      onClick={() => setSelectedMilestoneIdx(idx)}
                      className={`cursor-pointer rounded-lg border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-[var(--t-accent)] bg-[var(--t-surface-deep)]'
                          : 'border-[var(--t-border)] bg-transparent hover:border-[var(--t-border-strong)]'
                      }`}
                    >
                      <span className="block font-mono text-[11px] text-[var(--t-accent)]">
                        {item.period}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-[var(--t-text)]">
                        {item.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[var(--t-border)] pt-4">
                <p className="font-mono text-xs text-[var(--t-text-muted)]">
                  {activeMilestone.period} · {activeMilestone.tag}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[var(--t-text)]">
                  {activeMilestone.role}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--t-text-soft)]">
                  {activeMilestone.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SEO & Web Engineering Stack with Live Hairline Terminal & Keyboard */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Daily Production Stack
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
                SEO diagnostics meets clean frontend engineering
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter toolkit"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {[
                { id: 'all', label: 'All 6 Disciplines' },
                { id: 'seo', label: 'SEO & Content Tools' },
                { id: 'dev', label: 'Web Dev & Speed' },
              ].map((t) => {
                const active = toolkitFilter === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setToolkitFilter(t.id as 'all' | 'seo' | 'dev')}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs transition-colors ${
                      active
                        ? 'bg-[var(--t-accent)] font-semibold text-[var(--t-on-accent)]'
                        : 'text-[var(--t-text-soft)] hover:bg-[var(--t-hover-tint)] hover:text-[var(--t-text)]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] sm:grid-cols-2 lg:col-span-8">
              {visibleTools.map((tool) => (
                <div
                  key={tool.name}
                  className="border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] p-6"
                >
                  <p className="mb-2 font-mono text-xs text-[var(--t-accent)]">
                    {tool.area}
                  </p>
                  <h3 className="mb-2 font-display text-lg font-semibold text-[var(--t-text)]">
                    {tool.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--t-text-muted)]">
                    {tool.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-6 lg:col-span-4">
              <div className="overflow-hidden rounded-xl border border-[var(--t-border)]">
                <HairlineFigure
                  Figure={Keyboard}
                  label="Interactive sixty-key keyboard responding to pointer movement"
                  caption="100% Human Editorial Craft"
                  surface="surface"
                  intensity={0.62}
                  play
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-[var(--t-border)]">
                <HairlineFigure
                  Figure={Terminal}
                  label="Interactive terminal window scrolling history rows under the pointer"
                  caption="Technical Audits · Speed & Schema"
                  surface="surface"
                  intensity={0.62}
                  play
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Direct Conversion Banner */}
      <section className="bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[var(--t-accent)]/45 bg-[var(--t-surface)] p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Work Directly Together
              </p>
              <h2 className="mb-2 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                Ready to build search traffic and site speed that convert?
              </h2>
              <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                Send your URL directly. I will review your organic footprint, Core Web
                Vitals, and competitor gaps and reply with a concrete action plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
              >
                <span>Start Project Discussion</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={BRAND.whatsappBase}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--t-border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--t-border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Copy Email</span>
                <Copy className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
