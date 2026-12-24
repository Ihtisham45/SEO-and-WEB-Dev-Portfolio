import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  Exploded,
  Format,
  Hub,
  Relay,
  Riffle,
  Router,
  Terrain,
} from '@lucasmarkes/hairline/react';
import {
  AUTHORITY_TRAJECTORY,
  BRAND,
  CASE_STUDIES,
  COMPARISON_ROWS,
  HOME_FAQS,
  IMAGES,
  MARQUEE_METRICS,
  NICHES,
  RouteId,
  SPRINT_ROADMAP,
  TESTIMONIALS,
  WritingMode,
} from '../data/siteData';
import { HairlineFigure } from '../components/HairlineFigure';
import { SafeImage } from '../components/SafeImage';
import { OrderConfigurator } from '../components/OrderConfigurator';
import { MatrixBackdrop } from '../components/MatrixBackdrop';
import { ScrollReveal } from '../components/ScrollReveal';
import { SiteTheme } from '../data/themes';

interface HomePageProps {
  theme: SiteTheme;
  onNavigate: (route: RouteId) => void;
  onStartOrder: (serviceId?: string, mode?: WritingMode) => void;
  onNotify: (message: string) => void;
}

const HERO_REELS = [
  {
    id: 'reel-1',
    image: IMAGES.heroWorkspace,
    alt: 'Executive SEO strategy studio workspace',
    caption: 'Search Intent Strategy',
  },
  {
    id: 'reel-2',
    image: IMAGES.techAnalytics,
    alt: 'Precision technical performance architecture',
    caption: 'Core Web Vitals · 1.56s LCP',
  },
  {
    id: 'reel-3',
    image: IMAGES.emrchains,
    alt: 'Healthcare authority growth visual',
    caption: 'Authority Scaling · DA 8 → 32',
  },
];

const CORE_CAPABILITIES = [
  {
    index: '01',
    serviceId: 'seo-blog',
    area: 'Content Strategy',
    title: 'Intent-Led SEO Articles',
    Figure: Riffle,
    figureLabel: 'Interactive tray of ranking SEO articles',
    figureCaption: 'SERP-mapped pages',
    whoFor: 'SaaS, healthcare, Web3 & affiliate sites needing steady Page 1 traffic.',
    desc: 'Stop publishing filler nobody searches for. Every piece reverses the top-ranking SERPs, answers buyer questions directly, and funnels readers to commercial pages.',
    deliverables: [
      'Competitor SERP gap brief & approved H1-H4 outline',
      '100% human prose or senior-edited AI sprint',
      'Meta tags, internal link anchors & conversion CTAs',
    ],
    pricing: 'From $0.06 / word',
    turnaround: '48-72 hrs',
  },
  {
    index: '02',
    serviceId: 'technical-seo',
    area: 'Technical SEO',
    title: 'Speed, Schema & Vitals',
    Figure: Exploded,
    figureLabel: 'Exploded four-layer web architecture showing DOM, schema, caching, and vitals',
    figureCaption: 'Layered site audit',
    whoFor: 'Sites losing mobile visitors to slow loads, crawl errors, or page-two plateaus.',
    desc: 'Fix the hidden structural flaws dragging rankings down. I audit 42 technical checkpoints, ship validated JSON-LD schema, and eliminate Core Web Vitals bottlenecks.',
    deliverables: [
      '42-point Screaming Frog & Search Console crawl audit',
      'JSON-LD schema (Org, LocalBusiness, Article, FAQ)',
      'Core Web Vitals fix list targeting 90-100 PageSpeed',
    ],
    pricing: 'From $200 audit',
    turnaround: '5-7 days',
  },
  {
    index: '03',
    serviceId: 'link-building',
    area: 'Authority Growth',
    title: 'Editorial Outreach & Links',
    Figure: Hub,
    figureLabel: 'Domain authority hub connected to eight vetted publication tiles',
    figureCaption: 'Authority network',
    whoFor: 'Growth teams stuck behind higher-DR competitors in commercial search.',
    desc: 'Build real domain equity without risky PBNs or spam links. Every publication is vetted for live organic traffic and approved by you before outreach begins.',
    deliverables: [
      'Backlink gap analysis & anchor diversification map',
      'Pre-vetted editorial sites approved before pitching',
      'Monthly live placement sheet & authority tracking',
    ],
    pricing: 'From $350 / mo',
    turnaround: 'Monthly sprint',
  },
  {
    index: '04',
    serviceId: 'web-development',
    area: 'Web Development',
    title: 'SEO-First Builds & Speed',
    Figure: Format,
    figureLabel: 'Interactive code formatter aligning crooked markup into clean semantic structure',
    figureCaption: 'Semantic build & WebP',
    whoFor: 'Founders launching fast landing pages or rescuing bloated WordPress sites.',
    desc: 'Great SEO fails on sluggish templates. I build responsive HTML, Tailwind CSS, React, and WordPress websites designed from the ground up to load in under two seconds and index cleanly in search.',
    deliverables: [
      'Mobile-first responsive frontend or WordPress build',
      'Automated WebP image pipeline & server caching',
      'Minified CSS/JS/HTML, HTTPS, sitemap & GA4 setup',
    ],
    pricing: 'From $300 build',
    turnaround: '5-14 days',
  },
];

const KEY_STATS = [
  { value: '5+ yrs', label: 'Direct Senior SEO & Web Dev', accent: 'text-[var(--t-accent)]' },
  { value: 'DA 8 → 32', label: 'EMRChains Authority (12 mo)', accent: 'text-[var(--t-text)]' },
  { value: '7s → 1.56s', label: 'CarnivalCruiseHub Load Time', accent: 'text-[var(--t-text)]' },
  { value: '100 / 90', label: 'Desktop / Mobile PageSpeed', accent: 'text-[var(--t-accent)]' },
  { value: '5 MB → 338 KB', label: '93% Lighter Page Weight', accent: 'text-[var(--t-text)]' },
];

type ProofTabId = 'carnivalcruisehub' | 'emrchains' | 'choosemaid';

const PROOF_TABS: { id: ProofTabId; label: string; tag: string }[] = [
  { id: 'carnivalcruisehub', label: 'CarnivalCruiseHub', tag: '7s → 1.56s Speed' },
  { id: 'emrchains', label: 'EMRChains', tag: 'DA 8 → 32 Authority' },
  { id: 'choosemaid', label: 'ChooseMaid', tag: 'Month 1 Local SEO' },
];

const REEL_DURATION_MS = 6000;

export const HomePage: React.FC<HomePageProps> = ({
  theme,
  onNavigate,
  onStartOrder,
  onNotify,
}) => {
  const [activeReel, setActiveReel] = useState(0);
  const [reelProgress, setReelProgress] = useState(0);
  const [proofTab, setProofTab] = useState<ProofTabId>('carnivalcruisehub');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredCases = [
    CASE_STUDIES.find((c) => c.id === 'emrchains'),
    CASE_STUDIES.find((c) => c.id === 'carnivalcruisehub'),
    CASE_STUDIES.find((c) => c.id === 'choosemaid'),
  ].filter(Boolean) as typeof CASE_STUDIES;

  const activeProofStudy =
    CASE_STUDIES.find((c) => c.id === proofTab) ?? CASE_STUDIES[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      setReelProgress(1);
      return;
    }

    let rafId = 0;
    let start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / REEL_DURATION_MS);
      setReelProgress(ratio);

      if (ratio >= 1) {
        setActiveReel((prev) => (prev + 1) % HERO_REELS.length);
        start = now;
        setReelProgress(0);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeReel]);

  const goReel = (nextIndex: number) => {
    setActiveReel((nextIndex + HERO_REELS.length) % HERO_REELS.length);
    setReelProgress(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      onNotify('Email copied to clipboard');
    } catch {
      onNotify(BRAND.email);
    }
  };

  return (
    <div className="animate-view-enter">
      {/* 1. Architectural Full-Width Hero with Live Hairline Terrain Figure */}
      <section className="relative overflow-hidden border-b border-[var(--t-border)] bg-[var(--t-bg)]">
        <div className="pointer-events-none absolute inset-0">
          {HERO_REELS.map((reel, idx) => (
            <div
              key={reel.id}
              className={`absolute inset-0 transition-all duration-[1100ms] ease-out ${
                idx === activeReel ? 'scale-100 opacity-35' : 'scale-[1.04] opacity-0'
              }`}
            >
              <SafeImage
                src={reel.image}
                alt={reel.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, var(--t-bg) 0%, color-mix(in srgb, var(--t-bg) 88%, transparent) 52%, color-mix(in srgb, var(--t-bg) 72%, transparent) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, var(--t-bg) 0%, transparent 50%, color-mix(in srgb, var(--t-bg) 68%, transparent) 100%)',
            }}
          />
        </div>

        <MatrixBackdrop theme={theme} />

        <div className="relative z-10 w-full px-5 pt-16 pb-10 sm:px-8 sm:pt-22 sm:pb-12 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="mb-5 text-xs font-medium text-[var(--t-text-soft)] sm:text-sm">
                  <span className="text-[var(--t-accent)]">{BRAND.role}</span>
                  <span aria-hidden="true" className="mx-2 text-[var(--t-text-muted)]">·</span>
                  <span>Technical SEO & Local Growth</span>
                  <span aria-hidden="true" className="mx-2 text-[var(--t-text-muted)]">·</span>
                  <span>{BRAND.availability}</span>
                </p>

                <h1 className="mb-6 font-display text-[clamp(2.45rem,4.9vw,4.6rem)] leading-[1.03] font-semibold tracking-tight text-[var(--t-text)]">
                  Turn slow websites and low search traffic into{' '}
                  <span className="text-shimmer">consistent leads.</span>
                </h1>

                <p className="mb-7 max-w-[64ch] text-base leading-relaxed text-[var(--t-text-soft)] sm:text-lg">
                  Most businesses waste months paying an agency for vague reports,
                  a writer who misses search intent, and a developer who slows
                  down Core Web Vitals. I handle all three directly, delivering
                  search-focused content, stronger domain authority (DA 8 to 32),
                  and fast websites loading in under 2 seconds, all backed by real
                  PDF reports.
                </p>

                <div className="mb-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onStartOrder('seo-blog', 'human')}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-6 py-3 text-sm font-semibold text-[var(--t-on-accent)] transition-colors duration-150 hover:bg-[var(--t-accent-hover)]"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('work')}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-bg)]/85 px-6 py-3 text-sm font-medium text-[var(--t-text)] backdrop-blur-sm transition-colors duration-150 hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                  >
                    <span>Inspect Audited PDFs</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Unboxed conversion assurance row */}
              <div className="grid grid-cols-1 gap-3 border-t border-[var(--t-border)] pt-5 text-xs text-[var(--t-text-soft)] sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                  <span>Direct reply under 3 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                  <span>No lock-in 6-month retainers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                  <span>100% senior execution, zero outsourcing</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Hairline Architectural Panel */}
            <aside className="flex flex-col overflow-hidden rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)]/95 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[var(--t-border)] px-4 py-2.5 font-mono text-[11px] text-[var(--t-text-muted)]">
                <span className="text-[var(--t-text)]">Search Velocity Field</span>
                <span>Move pointer to interact</span>
              </div>

              <HairlineFigure
                Figure={Terrain}
                label="Interactive isometric terrain showing rising search rankings around your pointer"
                caption="Audited Client Impact Matrix"
                surface="surface"
                intensity={0.68}
                play
                className="flex-1"
              />

              <dl className="grid grid-cols-2 divide-x divide-y divide-[var(--t-border)] border-t border-[var(--t-border)] font-mono tabular-nums">
                <div className="bg-[var(--t-surface-deep)] px-4 py-3">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">Load Time</dt>
                  <dd className="mt-0.5 text-base font-semibold text-[var(--t-accent)]">7s → 1.56s</dd>
                </div>
                <div className="bg-[var(--t-surface-deep)] px-4 py-3">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">Page Size</dt>
                  <dd className="mt-0.5 text-base font-semibold text-[var(--t-text)]">5 MB → 338 KB</dd>
                </div>
                <div className="bg-[var(--t-surface-deep)] px-4 py-3">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">PageSpeed PSI</dt>
                  <dd className="mt-0.5 text-base font-semibold text-[var(--t-text)]">100 / 90</dd>
                </div>
                <div className="bg-[var(--t-surface-deep)] px-4 py-3">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">Authority Scale</dt>
                  <dd className="mt-0.5 text-base font-semibold text-[var(--t-accent)]">DA 8 → 32</dd>
                </div>
              </dl>

              <div className="flex items-center justify-between gap-3 border-t border-[var(--t-border)] bg-[var(--t-surface)] px-4 py-2.5 text-xs">
                <span className="truncate text-[var(--t-text-muted)]">
                  CarnivalCruiseHub · EMRChains · ChooseMaid
                </span>
                <a
                  href="/assets/aistudio/Carnivalcruisehub_Website_Performance_Optimization_Report_b1bdd048.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-[var(--t-accent)] hover:underline"
                >
                  <span>Speed PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>

          {/* 3-Reel Controller Bar */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--t-border)] pt-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2" aria-label="Reel indicators">
                {HERO_REELS.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    aria-label={`Switch to ${reel.caption}`}
                    onClick={() => goReel(idx)}
                    className="h-[4px] w-12 cursor-pointer overflow-hidden rounded-full bg-[var(--t-hover-tint)] sm:w-16"
                  >
                    <span
                      className="block h-full origin-left bg-[var(--t-accent)] transition-transform duration-100 ease-linear"
                      style={{
                        transform: `scaleX(${
                          idx < activeReel ? 1 : idx === activeReel ? reelProgress : 0
                        })`,
                      }}
                    />
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs text-[var(--t-text-soft)]">
                {HERO_REELS[activeReel].caption}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => goReel(activeReel - 1)}
                className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-bg)]/85 px-3.5 py-1.5 text-xs font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => goReel(activeReel + 1)}
                className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-bg)]/85 px-3.5 py-1.5 text-xs font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Full-width Architectural Proof Strip */}
          <div className="mt-8 grid grid-cols-2 border-t border-l border-[var(--t-border)] sm:grid-cols-3 lg:grid-cols-5">
            {KEY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-r border-b border-[var(--t-border)] bg-[var(--t-bg)]/60 px-5 py-5"
              >
                <span
                  className={`block font-mono text-2xl font-semibold tracking-tight tabular-nums xl:text-3xl ${stat.accent}`}
                >
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs text-[var(--t-text-muted)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Proof Ribbon Marquee */}
      <section
        aria-label="Campaign proof metrics"
        className="overflow-hidden border-b border-[var(--t-border)] bg-[var(--t-surface-deep)] py-6"
      >
        <div className="marquee-container overflow-hidden">
          <div className="marquee-track flex gap-4 pr-4">
            {[...MARQUEE_METRICS, ...MARQUEE_METRICS].map((item, idx) => (
              <div
                key={`${item.headline}-${idx}`}
                className="w-[300px] shrink-0 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface)] px-5 py-4"
              >
                <p className="mb-1 text-xs font-medium text-[var(--t-accent)]">
                  {item.category}
                </p>
                <p className="mb-0.5 font-display text-base font-semibold tabular-nums text-[var(--t-text)]">
                  {item.headline}
                </p>
                <p className="text-xs text-[var(--t-text-muted)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Direct Comparison Matrix: Why Hiring Separate Vendors Fails */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-2.5 text-xs font-medium text-[var(--t-accent)]">
                Why Organic Growth Stalls
              </p>
              <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Stop paying three different people to blame each other for weak rankings.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base lg:col-span-5">
              Compare how typical agencies and raw AI freelancers operate against
              having one senior specialist own strategy, speed, content, and code.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--t-border)]">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--t-border)] bg-[var(--t-surface-deep)]">
                  <th className="w-[20%] px-5 py-4 text-xs font-semibold text-[var(--t-text-muted)]">
                    What Matters
                  </th>
                  <th className="w-[26%] border-l border-[var(--t-border)] px-5 py-4 text-xs font-semibold text-[var(--t-text-muted)]">
                    Typical SEO Agency
                  </th>
                  <th className="w-[25%] border-l border-[var(--t-border)] px-5 py-4 text-xs font-semibold text-[var(--t-text-muted)]">
                    Raw AI / Cheap Freelancers
                  </th>
                  <th className="w-[29%] border-l border-[var(--t-accent)]/40 bg-[var(--t-surface)] px-5 py-4 text-xs font-semibold text-[var(--t-accent)]">
                    Direct with Muhammad Ihtisham
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--t-border)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criteria} className="align-top">
                    <td className="px-5 py-4 font-medium text-[var(--t-text)]">
                      {row.criteria}
                    </td>
                    <td className="border-l border-[var(--t-border)] px-5 py-4 text-[var(--t-text-muted)]">
                      {row.agency}
                    </td>
                    <td className="border-l border-[var(--t-border)] px-5 py-4 text-[var(--t-text-muted)]">
                      {row.cheapAi}
                    </td>
                    <td className="border-l border-[var(--t-accent)]/40 bg-[var(--t-surface)]/80 px-5 py-4 font-medium text-[var(--t-text)]">
                      <span className="inline-flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent)]"
                          aria-hidden="true"
                        />
                        <span>{row.direct}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Full-Bleed Architectural 4-Column Capabilities Grid with Live Hairline Figures */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="mb-2.5 text-xs font-medium text-[var(--t-accent)]">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Four connected disciplines built to turn search traffic into revenue
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--t-accent)] hover:underline"
            >
              <span>Full pricing & all 7 services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] md:grid-cols-2 xl:grid-cols-4">
            {CORE_CAPABILITIES.map((cap) => (
              <article
                key={cap.index}
                className="flex flex-col justify-between border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] transition-colors hover:bg-[var(--t-surface)]/90"
              >
                <div>
                  <HairlineFigure
                    Figure={cap.Figure}
                    label={cap.figureLabel}
                    caption={cap.figureCaption}
                    surface="deep"
                    intensity={0.58}
                    play
                    className="border-b border-[var(--t-border)]"
                  />

                  <div className="p-6">
                    <p className="mb-2 font-mono text-xs text-[var(--t-accent)]">
                      {cap.index}. {cap.area}
                    </p>
                    <h3 className="mb-3 font-display text-xl font-semibold text-[var(--t-text)]">
                      {cap.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-[var(--t-text-soft)]">
                      {cap.desc}
                    </p>
                    <p className="mb-4 text-xs leading-relaxed text-[var(--t-text-muted)]">
                      <strong className="font-semibold text-[var(--t-text)]">Best for:</strong>{' '}
                      {cap.whoFor}
                    </p>

                    <ul className="space-y-2 border-t border-[var(--t-border)] pt-4 text-xs text-[var(--t-text-soft)]">
                      {cap.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[var(--t-border)] bg-[var(--t-surface-deep)] px-6 py-4">
                  <div className="mb-3 flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                    <span className="font-semibold text-[var(--t-text)]">{cap.pricing}</span>
                    <span className="text-[var(--t-text-muted)]">{cap.turnaround}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartOrder(cap.serviceId, 'human')}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface)] px-4 py-2 text-xs font-semibold text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                  >
                    <span>Configure scope</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Interactive Audited Proof Deep-Dive (Before/After + PDF Downloads) */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-2.5 text-xs font-medium text-[var(--t-accent)]">
                Audited Client Results
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Don’t take claims on faith. Inspect the exact reports and numbers.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Inspect client case study"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {PROOF_TABS.map((tab) => {
                const active = proofTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setProofTab(tab.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs transition-colors ${
                      active
                        ? 'bg-[var(--t-accent)] font-semibold text-[var(--t-on-accent)]'
                        : 'text-[var(--t-text-soft)] hover:bg-[var(--t-hover-tint)] hover:text-[var(--t-text)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] lg:grid-cols-12">
            {/* Left Analysis */}
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 lg:border-r lg:border-[var(--t-border)]">
              <div>
                <p className="mb-2 text-xs text-[var(--t-text-muted)]">
                  <span className="font-medium text-[var(--t-accent)]">
                    {activeProofStudy.category}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="font-mono tabular-nums">{activeProofStudy.resultBadge}</span>
                </p>

                <h3 className="mb-2 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                  {activeProofStudy.title}
                </h3>
                <p className="mb-5 text-sm font-medium text-[var(--t-accent)]">
                  {activeProofStudy.headlineMetric}
                </p>

                <div className="mb-6">
                  <p className="mb-1.5 text-xs font-semibold text-[var(--t-text)]">
                    The bottleneck
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--t-text-soft)]">
                    {activeProofStudy.challenge}
                  </p>
                </div>

                <div className="mb-8">
                  <p className="mb-3 text-xs font-semibold text-[var(--t-text)]">
                    Exact actions executed
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--t-text-soft)]">
                    {activeProofStudy.execution.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--t-border)] pt-5">
                {activeProofStudy.reportUrl && (
                  <a
                    href={activeProofStudy.reportUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-5 py-2 text-xs font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{activeProofStudy.reportLabel ?? 'Open PDF Report'}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] px-5 py-2 text-xs font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                >
                  <span>Explore all 6 case studies</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Quantitative Proof Board */}
            <div className="flex flex-col justify-between bg-[var(--t-surface-deep)] p-7 sm:p-9 lg:col-span-6">
              <div>
                <div className="mb-5 grid grid-cols-3 gap-3 border-b border-[var(--t-border)] pb-5 font-mono tabular-nums">
                  {activeProofStudy.stats.map((st) => (
                    <div key={st.label}>
                      <span className="block text-xl font-semibold text-[var(--t-text)] sm:text-2xl">
                        {st.value}
                      </span>
                      <span className="mt-1 block text-[11px] text-[var(--t-text-muted)]">
                        {st.label}
                      </span>
                    </div>
                  ))}
                </div>

                {proofTab === 'carnivalcruisehub' && (
                  <div className="space-y-5">
                    <p className="text-xs font-semibold text-[var(--t-text)]">
                      Before vs. After Optimization Table
                    </p>
                    <div className="overflow-hidden rounded-lg border border-[var(--t-border)]">
                      <table className="w-full border-collapse text-left text-xs font-mono tabular-nums">
                        <thead>
                          <tr className="border-b border-[var(--t-border)] bg-[var(--t-surface)]">
                            <th className="px-4 py-3 text-[var(--t-text-muted)]">Metric</th>
                            <th className="px-4 py-3 text-[var(--t-text-muted)]">Before</th>
                            <th className="px-4 py-3 text-[var(--t-accent)]">After</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--t-border)]">
                          <tr>
                            <td className="px-4 py-3 text-[var(--t-text)]">Full Load Time</td>
                            <td className="px-4 py-3 text-[var(--t-text-muted)]">7.0s</td>
                            <td className="px-4 py-3 font-semibold text-[var(--t-accent)]">1.56s</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 text-[var(--t-text)]">Total Page Size</td>
                            <td className="px-4 py-3 text-[var(--t-text-muted)]">5 MB</td>
                            <td className="px-4 py-3 font-semibold text-[var(--t-accent)]">338 KB (~93% lighter)</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 text-[var(--t-text)]">Avg Image (~5,000 files)</td>
                            <td className="px-4 py-3 text-[var(--t-text-muted)]">1.5 MB</td>
                            <td className="px-4 py-3 font-semibold text-[var(--t-accent)]">&lt;100 KB (WebP)</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 text-[var(--t-text)]">Desktop PSI (LCP 0.5s)</td>
                            <td className="px-4 py-3 text-[var(--t-text-muted)]">Legacy</td>
                            <td className="px-4 py-3 font-semibold text-[var(--t-text)]">100 / 84 / 100 / 100</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 text-[var(--t-text)]">Mobile PSI (LCP 2.7s)</td>
                            <td className="px-4 py-3 text-[var(--t-text-muted)]">Legacy</td>
                            <td className="px-4 py-3 font-semibold text-[var(--t-text)]">90 / 84 / 96 / 100</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {proofTab === 'emrchains' && (
                  <div className="space-y-4">
                    <p className="text-xs font-semibold text-[var(--t-text)]">
                      12-Month Domain Authority Progression (DA 8 → DA 32)
                    </p>
                    <div className="space-y-3.5 pt-1">
                      {AUTHORITY_TRAJECTORY.map((q) => (
                        <div key={q.id}>
                          <div className="mb-1.5 flex items-baseline justify-between gap-2 text-xs">
                            <span className="font-medium text-[var(--t-text)]">
                              {q.label} · {q.focus}
                            </span>
                            <span className="font-mono tabular-nums text-[var(--t-accent)]">
                              DA {q.da} · {q.articlesTotal} articles
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--t-surface)]">
                            <div
                              className="h-full rounded-full bg-[var(--t-accent)] transition-all duration-500"
                              style={{ width: `${(q.da / 32) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="pt-2 text-xs leading-relaxed text-[var(--t-text-muted)]">
                      Built through disciplined pillar/cluster architecture, technical
                      citations, and white-hat editorial backlinks across 12 months.
                    </p>
                  </div>
                )}

                {proofTab === 'choosemaid' && (
                  <div className="space-y-4">
                    <p className="text-xs font-semibold text-[var(--t-text)]">
                      Month 1 UAE Local SEO & Technical Checklist
                    </p>
                    <ul className="divide-y divide-[var(--t-border)] rounded-lg border border-[var(--t-border)] text-xs">
                      {[
                        ['Competitors Audited', '4 UAE domains (maidfinder.ae, pickmymaid.com, etc.)'],
                        ['Keyword Difficulty Tiers', '0-10 KD quick wins & 15-30 KD core terms'],
                        ['Google Business Profile', 'Launched & optimized to ~90% strength'],
                        ['Month 1 GBP Interactions', '29 actions · 28 direction requests · 1 site click'],
                        ['Technical Setup', 'JSON-LD schema, XML sitemap, robots.txt, HTTPS, GA4 & GSC'],
                      ].map(([k, v]) => (
                        <li key={k} className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center">
                          <span className="text-[var(--t-text-muted)]">{k}</span>
                          <span className="font-mono text-[var(--t-text)] sm:text-right">{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--t-border)] pt-4 text-xs text-[var(--t-text-muted)]">
                <span>Want the same audit run on your domain?</span>
                <button
                  type="button"
                  onClick={() => onStartOrder('technical-seo', 'human')}
                  className="cursor-pointer font-semibold text-[var(--t-accent)] hover:underline"
                >
                  Book an audit →
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. Direct Strategist Blueprint (Interactive Hairline Router + Spec Ledger) */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <ScrollReveal className="grid w-full grid-cols-1 items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10 xl:gap-14 xl:px-14 2xl:px-20">
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--t-border)] px-5 py-3 font-mono text-[11px] text-[var(--t-text-muted)]">
                <span className="text-[var(--t-text)]">Direct Execution Line</span>
                <span>Zero Agency Handoff</span>
              </div>

              <HairlineFigure
                Figure={Router}
                label="Interactive isometric router illustrating direct communication and execution flow"
                caption="1-on-1 Strategy, Copy & Code"
                surface="surface"
                intensity={0.62}
                play
                className="flex-1"
              />

              <dl className="grid grid-cols-2 divide-x divide-y divide-[var(--t-border)] border-t border-[var(--t-border)] bg-[var(--t-surface-deep)] font-mono tabular-nums">
                <div className="p-4">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">Lead Strategist</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--t-text)]">{BRAND.name}</dd>
                </div>
                <div className="p-4">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">Track Record</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--t-accent)]">5+ Years Direct</dd>
                </div>
                <div className="p-4">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">Response Time</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--t-text)]">Under 3 Hours</dd>
                </div>
                <div className="p-4">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">Coverage</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--t-text)]">US, UK, UAE & Global</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-3 text-xs font-medium text-[var(--t-accent)]">
              Direct Senior Ownership
            </p>
            <h2 className="mb-5 font-display text-3xl leading-tight font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
              Your site deserves one strategist who actually touches the drafts, the
              Search Console, and the code.
            </h2>
            <p className="mb-4 max-w-[66ch] text-base leading-relaxed text-[var(--t-text-soft)]">
              I have spent the past five years building, auditing, writing for, and
              scaling websites across healthcare, Web3, SaaS, affiliate publishing,
              and local service markets in the US, UK, and UAE. I even built, ranked,
              monetized, and exited my own site (Noortips.com), so every recommendation
              I give is grounded in real commercial ROI, never textbook theory.
            </p>
            <p className="mb-7 max-w-[66ch] text-base leading-relaxed text-[var(--t-text-muted)]">
              You never chase an account manager or wonder who wrote your article.
              Every outline, Core Web Vitals optimization, WebP pipeline, and backlink
              prospect is handled directly by me and delivered with tracked changes and
              clear proof.
            </p>

            <div className="mb-8 grid grid-cols-1 gap-4 border-t border-b border-[var(--t-border)] py-6 sm:grid-cols-2">
              <div>
                <p className="mb-1.5 text-xs font-semibold text-[var(--t-accent)]">
                  Option A · 100% Human Original
                </p>
                <p className="text-sm leading-relaxed text-[var(--t-text-soft)]">
                  Researched and written manually for strict medical, legal, B2B, or
                  editorial brands. Copyleaks / Originality.ai reports on request.
                </p>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-semibold text-[var(--t-text)]">
                  Option B · Senior-Edited AI Sprint
                </p>
                <p className="text-sm leading-relaxed text-[var(--t-text-soft)]">
                  Faster publishing velocity at lower per-word cost, paired with human
                  SERP strategy, fact-checking, NLP polish, and conversion CTAs.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-text)] px-5 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent)]"
              >
                <span>Read Full Bio & Toolkit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
              >
                <span>Browse Writing Samples</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 7. 30-Day Execution Roadmap (Hairline Relay + Weekly Deliverables) */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-2.5 text-xs font-medium text-[var(--t-accent)]">
                How We Ship
              </p>
              <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                From initial site audit to steady ranking growth in four weeks
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                Every engagement follows a transparent weekly rhythm so you always
                know what shipped, why it matters, and what is next.
              </p>

              <div className="overflow-hidden rounded-xl border border-[var(--t-border)]">
                <HairlineFigure
                  Figure={Relay}
                  label="Interactive relay network lighting the execution path hop by hop"
                  caption="Audit → Fix → Publish → Authority"
                  surface="surface"
                  intensity={0.62}
                  play
                />
              </div>
            </div>

            <div className="divide-y divide-[var(--t-border)] rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] lg:col-span-7">
              {SPRINT_ROADMAP.map((item) => (
                <div key={item.week} className="p-6 sm:p-7">
                  <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[var(--t-text)] sm:text-xl">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs font-medium text-[var(--t-accent)]">
                      {item.week}
                    </span>
                  </div>
                  <p className="mb-4 text-sm text-[var(--t-text-soft)]">{item.outcome}</p>
                  <ul className="space-y-1.5 text-xs text-[var(--t-text-muted)]">
                    {item.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 8. Featured Case Studies + Niches Strip */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2.5 text-xs font-medium text-[var(--t-accent)]">
                Selected Client Work
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Featured case studies
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--t-accent)] hover:underline"
            >
              <span>View all 6 studies & samples</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredCases.map((study) => (
              <article
                key={study.id}
                onClick={() => onNavigate('work')}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--t-accent)]/50"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--t-border)] bg-[var(--t-surface-deep)]">
                  <SafeImage
                    src={study.image}
                    alt={`${study.title} case study preview`}
                    fallbackTitle={study.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="mb-2 text-xs text-[var(--t-text-muted)]">
                      <span className="font-medium text-[var(--t-accent)]">{study.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="font-mono tabular-nums">{study.resultBadge}</span>
                    </p>
                    <h3 className="mb-1.5 font-display text-xl font-semibold text-[var(--t-text)]">
                      {study.title}
                    </h3>
                    <p className="mb-3 text-sm font-medium text-[var(--t-text-soft)]">
                      {study.headlineMetric}
                    </p>
                    <p className="mb-5 text-sm leading-relaxed text-[var(--t-text-muted)]">
                      {study.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--t-border)] pt-4 text-xs">
                    {study.reportUrl ? (
                      <a
                        href={study.reportUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-[var(--t-text-soft)] hover:text-[var(--t-accent)]"
                      >
                        <span>PDF Report</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono tabular-nums text-[var(--t-text-muted)]">
                        {study.stats[0].value} {study.stats[0].label}
                      </span>
                    )}
                    <span className="font-semibold text-[var(--t-accent)]">
                      Read study →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Industries strip */}
          <div className="mt-10 grid grid-cols-2 border-t border-l border-[var(--t-border)] sm:grid-cols-4">
            {NICHES.map((niche) => (
              <div
                key={niche.title}
                className="border-r border-b border-[var(--t-border)] bg-[var(--t-surface-deep)] px-5 py-4"
              >
                <p className="text-sm font-semibold text-[var(--t-text)]">{niche.title}</p>
                <p className="mt-0.5 text-xs text-[var(--t-text-muted)]">{niche.proof}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 9. Client Endorsements */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2.5 text-xs font-medium text-[var(--t-accent)]">
              Client Endorsements
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
              What founders and publishers say after launch
            </h2>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.company}
                className="flex flex-col justify-between border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] p-7"
              >
                <blockquote className="mb-6 text-sm leading-relaxed text-[var(--t-text-soft)]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-[var(--t-border)] pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface-deep)] font-mono text-xs font-semibold text-[var(--t-accent)]">
                    {item.initials}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[var(--t-text)]">{item.role}</div>
                    <div className="text-xs text-[var(--t-text-muted)]">{item.company}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 10. Buyer Objections FAQ Accordion */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-2.5 text-xs font-medium text-[var(--t-accent)]">
                Before You Hire
              </p>
              <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Straight answers to common questions
              </h2>
              <p className="text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                Clear scope, transparent timelines, and zero lock-in contracts.
                Still have a specific site question? Message me directly on WhatsApp.
              </p>
            </div>

            <div className="divide-y divide-[var(--t-border)] rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] lg:col-span-8">
              {HOME_FAQS.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-[var(--t-text)] transition-colors hover:text-[var(--t-accent)] sm:text-base"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--t-accent)] transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {open && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-[var(--t-text-soft)]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 11. Direct Conversion Hub & Embedded Scope Estimator */}
      <section className="bg-[var(--t-bg)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-2.5 text-xs font-medium text-[var(--t-accent)]">
                Ready to Fix Rankings & Speed?
              </p>
              <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Get a tailored roadmap and fixed quote within 24 hours.
              </h2>
              <p className="mb-7 text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                Configure your brief on the right for an instant estimate, or skip the
                form and message me directly on WhatsApp or email with your URL.
              </p>

              <div className="mb-7 flex flex-col gap-3">
                <a
                  href={`${BRAND.whatsappBase}?text=${encodeURIComponent(
                    'Hi Muhammad, I would like a quick SEO / Web Dev review for my website.',
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp ({BRAND.phoneDisplay})</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface)] px-5 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="truncate">{BRAND.email}</span>
                  <Copy className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3 border-t border-[var(--t-border)] pt-5 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--t-text-muted)]">Typical reply</span>
                  <span className="font-mono font-semibold text-[var(--t-text)]">Under 3 hours</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--t-text-muted)]">Audited speed record</span>
                  <span className="font-mono font-semibold text-[var(--t-accent)]">7s → 1.56s</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--t-text-muted)]">Authority growth</span>
                  <span className="font-mono font-semibold text-[var(--t-text)]">DA 8 → DA 32</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--t-text-muted)]">Time zone overlap</span>
                  <span className="font-mono font-semibold text-[var(--t-text)]">US · UK · UAE · AU</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <OrderConfigurator compact onNotify={onNotify} />
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
