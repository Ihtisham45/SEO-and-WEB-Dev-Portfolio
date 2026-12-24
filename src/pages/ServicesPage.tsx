import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import {
  Drawer,
  Exploded,
  Format,
  type HairlineProps,
  Hub,
  Laptop,
  Riffle,
  Slow,
  Stack,
} from '@lucasmarkes/hairline/react';
import {
  AUTHORITY_TRAJECTORY,
  BRAND,
  NICHES,
  RouteId,
  SERVICES,
  ServiceItem,
  TESTIMONIALS,
  WORKFLOW_STEPS,
  WritingMode,
} from '../data/siteData';
import { HairlineFigure } from '../components/HairlineFigure';
import { ScrollReveal } from '../components/ScrollReveal';

interface ServicesPageProps {
  onNavigate: (route: RouteId) => void;
  onSelectServiceModal: (service: ServiceItem) => void;
  onStartOrder: (serviceId?: string, mode?: WritingMode) => void;
}

const SERVICE_STATS = [
  { value: '5+ yrs', label: 'Direct Senior Execution', sub: 'Zero agency handoffs', accent: 'text-[var(--t-accent)]' },
  { value: 'DA 8 → 32', label: 'EMRChains Authority', sub: '12-month editorial scale', accent: 'text-[var(--t-text)]' },
  { value: '7s → 1.56s', label: 'Speed Turnaround', sub: '5 MB → 338 KB weight', accent: 'text-[var(--t-text)]' },
  { value: '100 / 90', label: 'Desktop / Mobile PSI', sub: 'Verified Google reports', accent: 'text-[var(--t-accent)]' },
];

type ServiceFilter = 'all' | 'content' | 'technical' | 'authority' | 'webdev';

const SERVICE_FILTER_TABS: { id: ServiceFilter; label: string }[] = [
  { id: 'all', label: 'All 7 Services' },
  { id: 'content', label: 'Content & Copy' },
  { id: 'technical', label: 'Technical & On-Page' },
  { id: 'authority', label: 'Authority & Links' },
  { id: 'webdev', label: 'Web Development' },
];

type EngagementTrackId = 'sprint' | 'retainer' | 'build';

const ENGAGEMENT_TRACKS: {
  id: EngagementTrackId;
  tab: string;
  title: string;
  price: string;
  timeline: string;
  bestFor: string;
  summary: string;
  included: string[];
  serviceId: string;
  mode: WritingMode;
  cta: string;
}[] = [
  {
    id: 'sprint',
    tab: '01. Audit & Speed Sprint',
    title: 'Fix hidden crawl & speed bottlenecks in 7 days',
    price: 'From $200 fixed sprint',
    timeline: '5-7 Days Delivery',
    bestFor: 'Sites with slow mobile load times, indexation drops, or weak CTR.',
    summary:
      'Start with a surgical technical diagnosis and speed remediation sprint before spending on content or ads. Includes WebP compression strategy, Core Web Vitals fixes, and JSON-LD schema.',
    included: [
      '42-point Screaming Frog & Google Search Console crawl diagnostic',
      'Core Web Vitals optimization plan targeting 90-100 PageSpeed',
      'Validated Organization, Article, LocalBusiness & FAQ JSON-LD schema',
      'Priority title tag & internal linking opportunity sheet',
    ],
    serviceId: 'technical-seo',
    mode: 'flexible',
    cta: 'Configure Audit Sprint',
  },
  {
    id: 'retainer',
    tab: '02. Monthly Growth Engine',
    title: 'Compound rankings with intent-led content & outreach',
    price: 'From $0.06 / word · $350+ outreach',
    timeline: '48-72 Hr Draft Cycle',
    bestFor: 'SaaS, healthcare, Web3 & B2B teams scaling organic revenue.',
    summary:
      'Consistent commercial publishing paired with white-hat authority building. You approve every SERP outline and every backlink domain upfront, with zero lock-in contracts.',
    included: [
      'Competitor SERP gap analysis & commercial keyword siloing',
      '100% human research prose or senior-edited AI sprint at your option',
      'Pre-vetted editorial guest post placements with real traffic',
      'Monthly impression, CTR & ranking gain review',
    ],
    serviceId: 'seo-blog',
    mode: 'human',
    cta: 'Configure Content Brief',
  },
  {
    id: 'build',
    tab: '03. SEO-First Web Build',
    title: 'Launch a fast website built to rank from day one',
    price: 'From $300 build',
    timeline: '5-14 Days Delivery',
    bestFor: 'Founders launching high-converting pages or replacing bloated WordPress themes.',
    summary:
      'Clean responsive HTML, Tailwind CSS, React, or streamlined WordPress websites built together with conversion copy, WebP media pipelines, caching, and Search Console tracking.',
    included: [
      'Responsive desktop & mobile build loading in under 2 seconds',
      'Conversion-focused H1-H3 copy hierarchy and clear CTA flows',
      'Automated WebP image optimization, minification & browser caching',
      'HTTPS verification, XML sitemap, robots.txt, GA4 & GSC setup',
    ],
    serviceId: 'web-development',
    mode: 'human',
    cta: 'Configure Web Build',
  },
];

function matchesFilter(service: ServiceItem, filter: ServiceFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'content') {
    return ['seo-blog', 'web-copy', 'website-rewrite'].includes(service.id);
  }
  if (filter === 'technical') {
    return ['on-page-seo', 'technical-seo'].includes(service.id);
  }
  if (filter === 'authority') {
    return service.id === 'link-building';
  }
  return service.id === 'web-development';
}

type HairlineComp = React.ForwardRefExoticComponent<
  HairlineProps & React.RefAttributes<HTMLDivElement>
>;

const SERVICE_FIGURES: Record<
  string,
  { Figure: HairlineComp; label: string; caption: string }
> = {
  'seo-blog': {
    Figure: Riffle,
    label: 'Interactive tray of ranking SEO articles',
    caption: 'SERP-Mapped Articles',
  },
  'web-copy': {
    Figure: Exploded,
    label: 'Layered wireframe conversion copy architecture',
    caption: 'Conversion Copy Hierarchy',
  },
  'on-page-seo': {
    Figure: Drawer,
    label: 'Structured on-page metadata and URL silo drawers',
    caption: 'Metadata & Silo Cleanup',
  },
  'technical-seo': {
    Figure: Slow,
    label: 'Controlled crawl throughput and Core Web Vitals speed gate',
    caption: '42-Point Crawl & Vitals',
  },
  'link-building': {
    Figure: Hub,
    label: 'Authority hub connected to editorial publication tiles',
    caption: 'White-Hat Editorial Links',
  },
  'website-rewrite': {
    Figure: Format,
    label: 'Crooked legacy lines snapping square under editorial formatting',
    caption: 'Tracked Content Overhaul',
  },
};

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectServiceModal,
  onStartOrder,
}) => {
  const [selectedQuarterId, setSelectedQuarterId] = useState('q4');
  const [openFaqKey, setOpenFaqKey] = useState<string | null>('seo-blog-0');
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');
  const [trackId, setTrackId] = useState<EngagementTrackId>('sprint');

  const activeQuarter =
    AUTHORITY_TRAJECTORY.find((q) => q.id === selectedQuarterId) ??
    AUTHORITY_TRAJECTORY[3];

  const activeTrack =
    ENGAGEMENT_TRACKS.find((t) => t.id === trackId) ?? ENGAGEMENT_TRACKS[0];

  const catalogServices = SERVICES.filter(
    (s) => s.id !== 'web-development' && matchesFilter(s, serviceFilter),
  );
  const showWebDevCard =
    serviceFilter === 'all' || serviceFilter === 'webdev';

  const serviceFaqs = SERVICES.flatMap((service) =>
    service.faqs.map((faq, idx) => ({
      key: `${service.id}-${idx}`,
      serviceTitle: service.title,
      ...faq,
    })),
  ).slice(0, 6);

  const toggleFaq = (key: string) => {
    setOpenFaqKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="animate-view-enter">
      {/* 1. Architectural Hero Split with Live Hairline Stack */}
      <section className="border-b border-[var(--t-border)] bg-transparent bg-subtle-grid pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="mb-3 text-xs font-medium text-[var(--t-accent)]">
                  SEO, Content Strategy & Web Development
                </p>
                <h1 className="mb-5 font-display text-[clamp(2.3rem,4.7vw,4.1rem)] leading-[1.05] font-semibold tracking-tight text-[var(--t-text)]">
                  Services engineered to{' '}
                  <span className="text-shimmer">rank, load fast & convert</span>
                </h1>
                <p className="mb-8 max-w-[64ch] text-base leading-relaxed text-[var(--t-text-soft)] sm:text-lg">
                  Every deliverable is built around clear search intent,
                  measurable speed gains, and straightforward execution. Start with a
                  7-day audit, a batch of SEO articles, or a fast website build,
                  working directly with the person doing the work.
                </p>

                <div className="mb-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onStartOrder('seo-blog', 'human')}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-6 py-3 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                  >
                    <span>Estimate Your Scope</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('work')}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-bg)]/85 px-6 py-3 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                  >
                    <span>Inspect Proof & PDFs</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-[var(--t-border)] pt-5 text-xs text-[var(--t-text-soft)] sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                  <span>Fixed scope & pricing upfront</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                  <span>No mandatory 6-month retainers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                  <span>Direct WhatsApp & Docs review</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)] lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[var(--t-border)] px-4 py-2.5 font-mono text-[11px] text-[var(--t-text-muted)]">
                <span className="text-[var(--t-text)]">Service Architecture Stack</span>
                <span>Hover to inspect layers</span>
              </div>
              <HairlineFigure
                Figure={Stack}
                label="Interactive call stack showing modular SEO, copy, speed, and web development layers"
                caption="Seven Modular Deliverables"
                surface="surface"
                intensity={0.65}
                play
                className="flex-1"
              />
            </div>
          </div>

          {/* Seamless Architectural Stat Strip */}
          <div className="mt-10 grid grid-cols-2 border-t border-l border-[var(--t-border)] lg:grid-cols-4">
            {SERVICE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-r border-b border-[var(--t-border)] bg-[var(--t-surface)]/80 px-5 py-5"
              >
                <span
                  className={`block font-mono text-2xl font-semibold tabular-nums sm:text-3xl ${stat.accent}`}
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

      {/* 2. Interactive Engagement Track Selector */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Choose Your Starting Point
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Three proven ways teams work with me
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Engagement track selector"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {ENGAGEMENT_TRACKS.map((track) => {
                const active = track.id === trackId;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTrackId(track.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs transition-colors ${
                      active
                        ? 'bg-[var(--t-accent)] font-semibold text-[var(--t-on-accent)]'
                        : 'text-[var(--t-text-soft)] hover:bg-[var(--t-hover-tint)] hover:text-[var(--t-text)]'
                    }`}
                  >
                    {track.tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7 lg:border-r lg:border-[var(--t-border)]">
              <div>
                <p className="mb-2 font-mono text-xs text-[var(--t-accent)]">
                  {activeTrack.price} · {activeTrack.timeline}
                </p>
                <h3 className="mb-3 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                  {activeTrack.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                  {activeTrack.summary}
                </p>
                <p className="text-xs leading-relaxed text-[var(--t-text-muted)]">
                  <strong className="font-semibold text-[var(--t-text)]">Ideal fit:</strong>{' '}
                  {activeTrack.bestFor}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[var(--t-border)] pt-5">
                <button
                  type="button"
                  onClick={() => onStartOrder(activeTrack.serviceId, activeTrack.mode)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                >
                  <span>{activeTrack.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={BRAND.whatsappBase}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--t-border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Ask via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-[var(--t-surface-deep)] p-7 sm:p-9 lg:col-span-5">
              <p className="mb-4 text-xs font-semibold text-[var(--t-text)]">
                Exact deliverables included
              </p>
              <ul className="space-y-3.5 text-sm text-[var(--t-text-soft)]">
                {activeTrack.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filterable Full-Spectrum Services Catalog + Flagship Web Dev Split */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Service Catalog
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Transparent scope, pricing & turnaround
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter services by discipline"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {SERVICE_FILTER_TABS.map((tab) => {
                const active = serviceFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setServiceFilter(tab.id)}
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

          {catalogServices.length > 0 && (
            <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] md:grid-cols-2 lg:grid-cols-3">
              {catalogServices.map((service) => {
                const fig = SERVICE_FIGURES[service.id] ?? SERVICE_FIGURES['seo-blog'];
                return (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] transition-colors hover:bg-[var(--t-surface)]/90"
                  >
                    <div>
                      <HairlineFigure
                        Figure={fig.Figure}
                        label={fig.label}
                        caption={fig.caption}
                        surface="deep"
                        compact
                        intensity={0.62}
                        play
                        className="border-b border-[var(--t-border)]"
                      />

                      <div className="p-6">
                        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                          <span className="font-medium text-[var(--t-accent)]">
                            {service.index}. {service.category}
                          </span>
                          <span className="text-[var(--t-text-muted)]">
                            {service.turnaround}
                          </span>
                        </div>

                        <h3 className="mb-1.5 font-display text-xl font-semibold text-[var(--t-text)]">
                          {service.title}
                        </h3>
                        <p className="mb-4 font-mono text-xs text-[var(--t-text-muted)]">
                          {service.pricingLabel}
                        </p>
                        <p className="mb-5 text-sm leading-relaxed text-[var(--t-text-soft)]">
                          {service.shortDesc}
                        </p>

                        <ul className="space-y-2 border-t border-[var(--t-border)] pt-4 text-xs text-[var(--t-text-soft)]">
                          {service.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--t-accent)]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[var(--t-border)] bg-[var(--t-surface-deep)] px-6 py-4 text-xs">
                      <button
                        type="button"
                        onClick={() => onSelectServiceModal(service)}
                        className="cursor-pointer font-medium text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-text)]"
                      >
                        Deliverables & FAQs
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartOrder(service.id, 'human')}
                        className="cursor-pointer font-semibold text-[var(--t-accent)] hover:underline"
                      >
                        Order brief →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Flagship Web Development Architectural Card with Live Hairline Laptop */}
          {showWebDevCard &&
            SERVICES.filter((s) => s.id === 'web-development').map((webService) => (
              <article
                key={webService.id}
                className="mt-7 grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--t-accent)]/45 bg-[var(--t-surface)] lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                  <div>
                    <p className="mb-2 font-mono text-xs font-medium text-[var(--t-accent)]">
                      {webService.index}. {webService.category} · Sub-2s Performance
                    </p>
                    <h3 className="mb-3 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                      {webService.title}
                    </h3>
                    <p className="mb-6 max-w-[62ch] text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                      {webService.fullDesc}
                    </p>

                    <ul className="mb-7 grid grid-cols-1 gap-2.5 border-t border-[var(--t-border)] pt-5 text-xs text-[var(--t-text-soft)] sm:grid-cols-2 sm:text-sm">
                      {webService.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--t-border)] pt-5 text-xs">
                    <span className="font-mono text-[var(--t-text-muted)]">
                      {webService.pricingLabel}
                    </span>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectServiceModal(webService)}
                        className="cursor-pointer font-semibold text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-text)]"
                      >
                        View deliverables
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartOrder(webService.id, 'human')}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--t-accent)] px-5 py-2 text-xs font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                      >
                        <span>Start Web Build</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t border-[var(--t-border)] bg-[var(--t-surface-deep)] lg:col-span-5 lg:border-t-0 lg:border-l">
                  <div className="flex items-center justify-between border-b border-[var(--t-border)] px-5 py-2.5 font-mono text-[11px] text-[var(--t-text-muted)]">
                    <span className="text-[var(--t-text)]">Frontend Build Preview</span>
                    <span>Move cursor vertically</span>
                  </div>
                  <HairlineFigure
                    Figure={Laptop}
                    label="Interactive thin laptop hinge responding smoothly to vertical pointer position"
                    caption="HTML5 · Tailwind · React · WordPress"
                    surface="deep"
                    compact
                    intensity={0.7}
                    play
                    className="flex-1"
                  />
                </div>
              </article>
            ))}

          {/* Unified Architectural Service FAQs Strip */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[var(--t-border)] pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Service Questions
              </p>
              <h3 className="mb-3 font-display text-2xl font-semibold text-[var(--t-text)]">
                Scope, tools & CMS answers
              </h3>
              <p className="text-sm leading-relaxed text-[var(--t-text-muted)]">
                Every service includes full deliverable ownership, direct revisions,
                and optional CMS upload.
              </p>
            </div>

            <div className="divide-y divide-[var(--t-border)] rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] lg:col-span-8">
              {serviceFaqs.map((faq) => {
                const isOpen = openFaqKey === faq.key;
                return (
                  <div key={faq.key}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(faq.key)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-[var(--t-text)] transition-colors hover:text-[var(--t-accent)]"
                    >
                      <span>
                        <span className="mr-2 font-mono text-xs text-[var(--t-accent)]">
                          {faq.serviceTitle} ·
                        </span>
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--t-accent)] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-[var(--t-text-soft)]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive 12-Month Authority Trajectory */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6 sm:p-8">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1.5 text-xs font-medium text-[var(--t-accent)]">
                  Case Metric Breakdown
                </p>
                <h2 className="font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                  12-month authority trajectory (EMRChains)
                </h2>
                <p className="mt-1 text-sm text-[var(--t-text-muted)]">
                  Click any quarter below to inspect Domain Authority progression and
                  publishing volume.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="cursor-pointer whitespace-nowrap text-xs font-semibold text-[var(--t-accent)] hover:underline"
              >
                Full EMRChains study →
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="grid h-56 grid-cols-4 items-end gap-4 border-b border-[var(--t-border)] pb-4 lg:col-span-7">
                {AUTHORITY_TRAJECTORY.map((q) => {
                  const active = q.id === activeQuarter.id;
                  const heightPercent = Math.round((q.da / 32) * 100);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedQuarterId(q.id)}
                      className="group flex h-full cursor-pointer flex-col items-center justify-end"
                    >
                      <span
                        className={`mb-2 font-mono text-xs tabular-nums transition-colors ${
                          active ? 'font-semibold text-[var(--t-accent)]' : 'text-[var(--t-text-muted)]'
                        }`}
                      >
                        DA {q.da}
                      </span>
                      <div
                        className={`w-full max-w-[72px] rounded-t-md transition-all duration-200 ${
                          active
                            ? 'bg-gradient-to-t from-[var(--t-text)] to-[var(--t-accent)]'
                            : 'bg-[var(--t-hover-tint)] group-hover:bg-[var(--t-text)]/30'
                        }`}
                        style={{ height: `${heightPercent}%` }}
                      />
                      <span
                        className={`mt-3 font-mono text-xs ${
                          active ? 'font-semibold text-[var(--t-text)]' : 'text-[var(--t-text-muted)]'
                        }`}
                      >
                        {q.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-6 lg:col-span-5">
                <p className="mb-1 font-mono text-xs text-[var(--t-accent)]">
                  {activeQuarter.label} · {activeQuarter.period}
                </p>
                <h3 className="mb-2 font-display text-lg font-semibold text-[var(--t-text)]">
                  {activeQuarter.focus}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[var(--t-text-soft)]">
                  {activeQuarter.summary}
                </p>
                <div className="grid grid-cols-3 gap-3 border-t border-[var(--t-border)] pt-4 font-mono tabular-nums">
                  <div>
                    <span className="block text-lg font-semibold text-[var(--t-accent)]">
                      {activeQuarter.da}
                    </span>
                    <span className="text-xs text-[var(--t-text-muted)]">Moz DA</span>
                  </div>
                  <div>
                    <span className="block text-lg font-semibold text-[var(--t-text)]">
                      {activeQuarter.articlesTotal}+
                    </span>
                    <span className="text-xs text-[var(--t-text-muted)]">Articles</span>
                  </div>
                  <div>
                    <span className="block text-lg font-semibold text-[var(--t-text)]">
                      {activeQuarter.impressionsIndex}%
                    </span>
                    <span className="text-xs text-[var(--t-text-muted)]">Index Peak</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Editorial Transparency Architectural Split */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
              Editorial Transparency
            </p>
            <h2 className="mb-3 font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
              You decide how your content is produced
            </h2>
            <p className="text-sm leading-relaxed text-[var(--t-text-muted)] sm:text-base">
              Pick the writing workflow that matches your editorial standards,
              publishing cadence, and per-word budget.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--t-border)] md:grid-cols-2">
            <div className="flex flex-col justify-between border-b border-[var(--t-border)] bg-[var(--t-surface)] p-7 sm:p-9 md:border-r md:border-b-0">
              <div>
                <p className="mb-3 text-xs font-semibold text-[var(--t-accent)]">
                  Option A · 100% Human Original
                </p>
                <h3 className="mb-3 font-display text-2xl font-semibold text-[var(--t-text)]">
                  Hand-researched prose. Zero AI.
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-[var(--t-text-soft)]">
                  Built for healthcare, legal, B2B SaaS, and high-trust finance
                  brands where accuracy and originality cannot be compromised.
                  Verified with Copyleaks and Originality.ai reports on request.
                </p>
                <ul className="mb-8 space-y-2.5 border-t border-[var(--t-border)] pt-5 text-sm text-[var(--t-text-soft)]">
                  {[
                    '100% manual research and human drafting',
                    'Primary sources, expert tone, and clean citations',
                    'Safe for strict YMYL and academic scrutiny',
                    'Plagiarism-free guarantee with detection reports',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[var(--t-border)] pt-5 text-xs">
                <span className="font-mono text-[var(--t-text-muted)]">From $0.06/word · 3-5 Days</span>
                <button
                  type="button"
                  onClick={() => onStartOrder('seo-blog', 'human')}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--t-accent)] hover:underline"
                >
                  <span>Request human brief</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between bg-[var(--t-surface-deep)] p-7 sm:p-9">
              <div>
                <p className="mb-3 text-xs font-semibold text-[var(--t-text)]">
                  Option B · AI-Augmented Sprints
                </p>
                <h3 className="mb-3 font-display text-2xl font-semibold text-[var(--t-text)]">
                  High-volume publishing velocity.
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-[var(--t-text-soft)]">
                  Ideal for affiliate catalogs, e-commerce collections, and
                  content-heavy growth pushes. Structured outlines and prompt
                  workflows layered with senior human fact-checking and polish.
                </p>
                <ul className="mb-8 space-y-2.5 border-t border-[var(--t-border)] pt-5 text-sm text-[var(--t-text-soft)]">
                  {[
                    '2× to 3× faster publishing at lower per-word cost',
                    'Human fact-checking and source verification',
                    'SurferSEO & NLP semantic entity alignment',
                    'Transparent workflow disclosed before kickoff',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-text)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[var(--t-border)] pt-5 text-xs">
                <span className="font-mono text-[var(--t-text-muted)]">From $0.035/word · 24-48 Hrs</span>
                <button
                  type="button"
                  onClick={() => onStartOrder('seo-blog', 'ai-assisted')}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--t-text)] hover:underline"
                >
                  <span>Request sprint brief</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Architectural Niche Grid & 4-Step Execution Grid */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-8 max-w-xl">
            <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
              Proven Niche Mastery
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
              Industries I have ranked in
            </h2>
          </div>

          <div className="mb-16 grid grid-cols-1 border-t border-l border-[var(--t-border)] sm:grid-cols-2 lg:grid-cols-4">
            {NICHES.map((niche, idx) => (
              <div
                key={niche.title}
                className="border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] p-6"
              >
                <p className="mb-2 font-mono text-xs text-[var(--t-accent)]">
                  0{idx + 1}.
                </p>
                <h3 className="font-display text-base font-semibold text-[var(--t-text)]">
                  {niche.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--t-text-muted)]">{niche.proof}</p>
              </div>
            ))}
          </div>

          <div className="mb-8 max-w-xl">
            <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
              Execution Process
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
              From brief to ranking in four steps
            </h2>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.step}
                className="border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] p-6"
              >
                <span className="mb-4 block font-mono text-2xl font-semibold tabular-nums text-[var(--t-accent)]">
                  {step.step}
                </span>
                <h3 className="mb-2 font-display text-base font-semibold text-[var(--t-text)]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--t-text-muted)]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials & Full-Width Proposal Banner */}
      <section className="bg-[var(--t-bg)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-14 grid grid-cols-1 border-t border-l border-[var(--t-border)] md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.company}
                className="flex flex-col justify-between border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] p-7"
              >
                <blockquote className="mb-6 text-sm leading-relaxed text-[var(--t-text-soft)]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="border-t border-[var(--t-border)] pt-4">
                  <span className="block text-sm font-semibold text-[var(--t-text)]">
                    {item.role}
                  </span>
                  <span className="text-xs text-[var(--t-text-muted)]">{item.company}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[var(--t-accent)]/45 bg-[var(--t-surface)] p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                24-Hour Scope & Quote
              </p>
              <h2 className="mb-2 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                Ready for a tailored SEO or web performance roadmap?
              </h2>
              <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                Share your website URL and growth target to receive a fixed quote,
                quick-win recommendations, and exact delivery timeline within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => onStartOrder('seo-blog', 'human')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--t-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
              >
                <span>Request Custom Proposal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={BRAND.whatsappBase}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--t-border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
