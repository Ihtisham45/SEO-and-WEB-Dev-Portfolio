import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, FileText } from 'lucide-react';
import {
  Branches,
  type HairlineProps,
  Loupe,
  Plot,
  Relay,
  Sieve,
  Slow,
  Vault,
} from '@lucasmarkes/hairline/react';
import {
  BRAND,
  CASE_STUDIES,
  SAMPLE_DOCS,
  SampleDoc,
  WritingMode,
} from '../data/siteData';
import { HairlineFigure } from '../components/HairlineFigure';
import { ScrollReveal } from '../components/ScrollReveal';

interface WorkPageProps {
  onOpenSample: (sample: SampleDoc) => void;
  onStartOrder: (serviceId?: string, mode?: WritingMode) => void;
}

type CaseFilter = 'all' | 'content' | 'technical' | 'growth';
type SampleFilter = 'all' | 'web3' | 'medical' | 'tech';

type HairlineComp = React.ForwardRefExoticComponent<
  HairlineProps & React.RefAttributes<HTMLDivElement>
>;

const CASE_FIGURES: Record<
  string,
  { Figure: HairlineComp; label: string; caption: string }
> = {
  emrchains: {
    Figure: Branches,
    label: 'Interactive commit graph illustrating compounding authority growth',
    caption: 'DA 8 → 32 · +150% Visibility',
  },
  carnivalcruisehub: {
    Figure: Slow,
    label: 'Interactive throughput gate visualizing 7s to 1.56s load time reduction',
    caption: '7s → 1.56s · 5 MB → 338 KB',
  },
  noortips: {
    Figure: Vault,
    label: 'Interactive vault dial representing a built, ranked, and exited digital asset',
    caption: 'Built, Monetized & Sold',
  },
  campiffy: {
    Figure: Sieve,
    label: 'Stacked sieves filtering high-intent commercial affiliate queries',
    caption: 'Commercial Intent Filtering',
  },
  technopixelss: {
    Figure: Plot,
    label: 'Interactive uplift bar chart reflecting CTR and affiliate commission growth',
    caption: '+15% CTR · +45% Commissions',
  },
  choosemaid: {
    Figure: Relay,
    label: 'Interactive local network relay lighting regional search touchpoints',
    caption: 'Month 1 UAE Local SEO',
  },
};

const FILTER_TABS: { id: CaseFilter; label: string }[] = [
  { id: 'all', label: 'All 6 Studies' },
  { id: 'content', label: 'Content & Authority' },
  { id: 'technical', label: 'Technical, Speed & Local' },
  { id: 'growth', label: 'Revenue & Exits' },
];

const SAMPLE_FILTER_TABS: { id: SampleFilter; label: string }[] = [
  { id: 'all', label: 'All 8 Samples' },
  { id: 'web3', label: 'Web3 & Whitepapers' },
  { id: 'medical', label: 'Healthcare & YMYL' },
  { id: 'tech', label: 'SaaS, Tech & Audits' },
];

const WORK_BENCHMARKS = [
  { value: '7s → 1.56s', label: 'Page Load Turnaround', sub: 'CarnivalCruiseHub · 5 MB → 338 KB' },
  { value: '100 / 90', label: 'Desktop / Mobile PSI', sub: '0.5s Desktop LCP · Automated WebP' },
  { value: 'DA 8 → 32', label: 'Domain Authority Scale', sub: 'EMRChains · +150% search visibility' },
  { value: '29 / Mo 1', label: 'GBP Local Actions', sub: 'ChooseMaid UAE · ~90% profile score' },
];

const PROBLEM_SOLUTIONS = [
  {
    symptom: '“Our site takes 5+ seconds on mobile and fails Core Web Vitals.”',
    blueprint: 'CarnivalCruiseHub Speed Overhaul',
    outcome: '7s → 1.56s load · ~5,000 images converted to WebP · 100 Desktop PSI',
    serviceId: 'web-development',
    studyId: 'carnivalcruisehub',
  },
  {
    symptom: '“We have a brand-new local business and zero Google Maps visibility.”',
    blueprint: 'ChooseMaid UAE Month 1 Launch',
    outcome: '0-30 KD keyword map · 4 competitors audited · 29 GBP interactions in Dec',
    serviceId: 'technical-seo',
    studyId: 'choosemaid',
  },
  {
    symptom: '“We publish articles every month, yet Domain Authority stays flat.”',
    blueprint: 'EMRChains Authority Engine',
    outcome: '80+ pillar/cluster articles · manual editorial links · DA 8 → DA 32 in 12 mo',
    serviceId: 'link-building',
    studyId: 'emrchains',
  },
  {
    symptom: '“Our product reviews get impressions, not affiliate clicks or buyers.”',
    blueprint: 'Techno Pixelss Conversion Rewrite',
    outcome: '18+ commercial guides · snippet optimization · +15% CTR & +45% commissions',
    serviceId: 'website-rewrite',
    studyId: 'technopixelss',
  },
];

function matchSampleFilter(doc: SampleDoc, filter: SampleFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'web3') return ['stablecoins', 'indx-whitepaper'].includes(doc.id);
  if (filter === 'medical') return ['cosmetic-clinic', 'ayuda-health'].includes(doc.id);
  return ['aioseo-review', 'cloud-services', 'power-supply-manual', 'technical-seo-audit'].includes(doc.id);
}

export const WorkPage: React.FC<WorkPageProps> = ({
  onOpenSample,
  onStartOrder,
}) => {
  const [filter, setFilter] = useState<CaseFilter>('all');
  const [sampleFilter, setSampleFilter] = useState<SampleFilter>('all');
  const [spotlightId, setSpotlightId] = useState<string>('carnivalcruisehub');

  const visibleStudies =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.filterGroup === filter);

  const visibleSamples = SAMPLE_DOCS.filter((d) =>
    matchSampleFilter(d, sampleFilter),
  );

  const spotlightStudy =
    CASE_STUDIES.find((c) => c.id === spotlightId) ?? CASE_STUDIES[1];
  const spotlightFig =
    CASE_FIGURES[spotlightStudy.id] ?? CASE_FIGURES.carnivalcruisehub;

  const inspectInSpotlight = (studyId: string) => {
    setSpotlightId(studyId);
    const el = document.getElementById('audit-spotlight');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="animate-view-enter">
      {/* 1. Architectural Hero + Audited Metric Strip */}
      <section className="border-b border-[var(--t-border)] bg-transparent bg-subtle-grid pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="mb-3 text-xs font-medium text-[var(--t-accent)]">
                  Audited SEO, Speed & Local Growth Results
                </p>
                <h1 className="mb-5 font-display text-[clamp(2.3rem,4.7vw,4.1rem)] leading-[1.05] font-semibold tracking-tight text-[var(--t-text)]">
                  Case studies,{' '}
                  <span className="text-shimmer">PDF reports & live samples</span>
                </h1>
                <p className="mb-8 max-w-[66ch] text-base leading-relaxed text-[var(--t-text-soft)] sm:text-lg">
                  Every metric below comes from real client sprints and downloadable
                  audit reports, including a 7s to 1.56s speed turnaround (5 MB → 338 KB),
                  a DA 8 to DA 32 authority climb, a Month 1 UAE Local SEO launch, and
                  8 full writing previews.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--t-border)] pt-5">
                <a
                  href="/assets/aistudio/Carnivalcruisehub_Website_Performance_Optimization_Report_b1bdd048.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--t-accent)] px-4 py-2 text-xs font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CarnivalCruiseHub Speed PDF</span>
                </a>
                <a
                  href="/assets/aistudio/Choose_Maid_Monthly_Report__December__21343eda.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface)] px-4 py-2 text-xs font-semibold text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>ChooseMaid December PDF</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)] lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[var(--t-border)] px-4 py-2.5 font-mono text-[11px] text-[var(--t-text-muted)]">
                <span className="text-[var(--t-text)]">Audit Inspection Loupe</span>
                <span>Drag pointer across sheet</span>
              </div>
              <HairlineFigure
                Figure={Loupe}
                label="Interactive stand loupe magnifying ruled audit sheets as your pointer moves"
                caption="Audited Benchmarks & Deliverables"
                surface="surface"
                intensity={0.68}
                play
                className="flex-1"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 border-t border-l border-[var(--t-border)] lg:grid-cols-4">
            {WORK_BENCHMARKS.map((stat, idx) => (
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

      {/* 2. Interactive Case Study Deep-Dive Inspector */}
      <section
        id="audit-spotlight"
        className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22"
      >
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Interactive Audit Spotlight
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
                Inspect challenge, execution & outcome side by side
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select spotlight case study"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {CASE_STUDIES.map((cs) => {
                const active = cs.id === spotlightStudy.id;
                return (
                  <button
                    key={cs.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSpotlightId(cs.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs transition-colors ${
                      active
                        ? 'bg-[var(--t-accent)] font-semibold text-[var(--t-on-accent)]'
                        : 'text-[var(--t-text-soft)] hover:bg-[var(--t-hover-tint)] hover:text-[var(--t-text)]'
                    }`}
                  >
                    {cs.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7 lg:border-r lg:border-[var(--t-border)]">
              <div>
                <p className="mb-2 text-xs text-[var(--t-text-muted)]">
                  <span className="font-medium text-[var(--t-accent)]">
                    {spotlightStudy.category}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="font-mono tabular-nums">{spotlightStudy.resultBadge}</span>
                </p>

                <h3 className="mb-2 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                  {spotlightStudy.title}
                </h3>
                <p className="mb-5 text-sm font-medium text-[var(--t-accent)]">
                  {spotlightStudy.headlineMetric}
                </p>

                <div className="mb-5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-4">
                  <p className="mb-1 text-xs font-semibold text-[var(--t-text)]">
                    Starting Bottleneck
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--t-text-soft)]">
                    {spotlightStudy.challenge}
                  </p>
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold text-[var(--t-text)]">
                    What Was Executed
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--t-text-soft)]">
                    {spotlightStudy.execution.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--t-border)] pt-5">
                {spotlightStudy.reportUrl && (
                  <a
                    href={spotlightStudy.reportUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--t-accent)] px-5 py-2 text-xs font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{spotlightStudy.reportLabel}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onStartOrder(
                      spotlightStudy.id === 'carnivalcruisehub'
                        ? 'web-development'
                        : spotlightStudy.filterGroup === 'technical'
                          ? 'technical-seo'
                          : 'seo-blog',
                      'human',
                    )
                  }
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--t-border-strong)] px-5 py-2 text-xs font-semibold text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                >
                  <span>Request a similar sprint</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between bg-[var(--t-surface-deep)] lg:col-span-5">
              <HairlineFigure
                Figure={spotlightFig.Figure}
                label={spotlightFig.label}
                caption={spotlightFig.caption}
                surface="deep"
                compact
                intensity={0.68}
                play
                className="border-b border-[var(--t-border)]"
              />

              <div className="p-6">
                <div className="grid grid-cols-3 gap-3 border-b border-[var(--t-border)] pb-5 font-mono tabular-nums">
                  {spotlightStudy.stats.map((st) => (
                    <div key={st.label}>
                      <span className="block text-lg font-semibold text-[var(--t-text)]">
                        {st.value}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[var(--t-text-muted)]">
                        {st.label}
                      </span>
                    </div>
                  ))}
                </div>

                {spotlightStudy.beforeAfter ? (
                  <div className="mt-5 space-y-2 font-mono text-xs tabular-nums">
                    <p className="font-sans text-xs font-semibold text-[var(--t-text)]">
                      Before → After Snapshot
                    </p>
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {spotlightStudy.beforeAfter.map((b) => (
                        <div
                          key={b.label}
                          className="rounded-lg border border-[var(--t-border)] bg-[var(--t-surface)] p-3"
                        >
                          <span className="block text-[10px] text-[var(--t-text-muted)]">
                            {b.label}
                          </span>
                          <span className="block text-[var(--t-text-muted)] line-through opacity-75">
                            {b.before}
                          </span>
                          <span className="block font-semibold text-[var(--t-accent)]">
                            {b.after}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="mt-5 text-xs leading-relaxed text-[var(--t-text-muted)]">
                    {spotlightStudy.summary}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Architectural 2-Column Case Study Ledger (Zero Stock Clutter, Zero Mismatched Heights) */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Complete Portfolio Ledger
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
                Six audited client outcomes at a glance
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter case studies"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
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

          <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] xl:grid-cols-2">
            {visibleStudies.map((study) => {
              const fig = CASE_FIGURES[study.id] ?? CASE_FIGURES.emrchains;
              const isSelected = spotlightId === study.id;
              return (
                <article
                  key={study.id}
                  className={`flex flex-col border-r border-b border-[var(--t-border)] transition-colors sm:flex-row ${
                    isSelected
                      ? 'bg-[var(--t-surface)]'
                      : 'bg-[var(--t-surface)]/80 hover:bg-[var(--t-surface)]'
                  }`}
                >
                  {/* Left Hairline Visual Column */}
                  <div className="flex shrink-0 flex-col justify-between border-b border-[var(--t-border)] bg-[var(--t-surface-deep)] sm:w-[235px] sm:border-r sm:border-b-0">
                    <HairlineFigure
                      Figure={fig.Figure}
                      label={fig.label}
                      caption={fig.caption}
                      surface="deep"
                      compact
                      intensity={0.62}
                      play
                      className="h-full"
                    />
                  </div>

                  {/* Right Content Column */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="mb-1.5 text-xs text-[var(--t-text-muted)]">
                        <span className="font-medium text-[var(--t-accent)]">
                          {study.category}
                        </span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-mono tabular-nums">
                          {study.resultBadge}
                        </span>
                      </p>

                      <h3 className="mb-1 font-display text-xl font-semibold text-[var(--t-text)]">
                        {study.title}
                      </h3>
                      <p className="mb-3 text-sm font-medium text-[var(--t-text-soft)]">
                        {study.headlineMetric}
                      </p>
                      <p className="mb-5 text-sm leading-relaxed text-[var(--t-text-muted)]">
                        {study.summary}
                      </p>
                    </div>

                    <div>
                      <div className="mb-4 grid grid-cols-3 gap-3 border-t border-[var(--t-border)] pt-4 font-mono tabular-nums">
                        {study.stats.map((stat) => (
                          <div key={stat.label}>
                            <span className="block text-sm font-semibold text-[var(--t-text)]">
                              {stat.value}
                            </span>
                            <span className="block text-[11px] text-[var(--t-text-muted)]">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--t-border)] pt-4 text-xs">
                        <button
                          type="button"
                          onClick={() => inspectInSpotlight(study.id)}
                          className="cursor-pointer font-semibold text-[var(--t-accent)] hover:underline"
                        >
                          {isSelected ? 'Viewing in spotlight ↑' : 'Inspect full breakdown ↑'}
                        </button>

                        <div className="flex items-center gap-4">
                          {study.reportUrl && (
                            <a
                              href={study.reportUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[var(--t-text-soft)] hover:text-[var(--t-accent)]"
                            >
                              <span>PDF</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              onStartOrder(
                                study.id === 'carnivalcruisehub'
                                  ? 'web-development'
                                  : study.filterGroup === 'technical'
                                    ? 'technical-seo'
                                    : study.filterGroup === 'growth'
                                      ? 'link-building'
                                      : 'seo-blog',
                                study.id === 'carnivalcruisehub' ? 'flexible' : 'human',
                              )
                            }
                            className="cursor-pointer text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-text)]"
                          >
                            Start similar →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Filterable Sample Library */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-18 sm:py-22">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Sample Deliverables
              </p>
              <h2 className="mb-2 font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
                Read published writing & audit previews
              </h2>
              <p className="text-sm leading-relaxed text-[var(--t-text-muted)] sm:text-base">
                Click any sample below to inspect the structured H1-H4 outline,
                live excerpt, target search intent, and markdown download.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter writing samples"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {SAMPLE_FILTER_TABS.map((tab) => {
                const active = sampleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSampleFilter(tab.id)}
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

          <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] sm:grid-cols-2 lg:grid-cols-4">
            {visibleSamples.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => onOpenSample(doc)}
                className="group flex cursor-pointer flex-col justify-between border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] p-6 text-left transition-colors duration-150 hover:bg-[var(--t-surface-deep)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--t-accent)]">
                      {doc.category}
                    </span>
                    <FileText
                      className="h-4 w-4 text-[var(--t-text-muted)] transition-colors group-hover:text-[var(--t-accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mb-2 font-display text-base font-semibold text-[var(--t-text)]">
                    {doc.title}
                  </h3>
                  <p className="mb-5 text-xs leading-relaxed text-[var(--t-text-muted)]">
                    {doc.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--t-border)] pt-3 font-mono text-xs">
                  <span className="tabular-nums text-[var(--t-text-muted)]">
                    {doc.wordCount}
                  </span>
                  <span className="font-semibold text-[var(--t-accent)]">
                    Read sample →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Problem-to-Blueprint Matcher + Bottom CTA */}
      <section className="bg-[var(--t-bg)] py-18 sm:py-22">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
              Match Your Situation
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
              Which bottleneck sounds closest to your website?
            </h2>
          </div>

          <div className="mb-14 grid grid-cols-1 border-t border-l border-[var(--t-border)] md:grid-cols-2">
            {PROBLEM_SOLUTIONS.map((item) => (
              <div
                key={item.blueprint}
                className="flex flex-col justify-between border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] p-6 sm:p-7"
              >
                <div>
                  <p className="mb-2 text-sm font-medium text-[var(--t-text)]">
                    {item.symptom}
                  </p>
                  <p className="mb-1 font-display text-lg font-semibold text-[var(--t-accent)]">
                    {item.blueprint}
                  </p>
                  <p className="mb-5 font-mono text-xs text-[var(--t-text-muted)]">
                    {item.outcome}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--t-border)] pt-4 text-xs">
                  <button
                    type="button"
                    onClick={() => inspectInSpotlight(item.studyId)}
                    className="cursor-pointer text-[var(--t-text-soft)] hover:text-[var(--t-text)]"
                  >
                    Inspect proof ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartOrder(item.serviceId, 'human')}
                    className="cursor-pointer font-semibold text-[var(--t-accent)] hover:underline"
                  >
                    Fix this for my site →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[var(--t-accent)]/45 bg-[var(--t-surface)] p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="mb-2 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl">
                Ready for measurable results like these?
              </h2>
              <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                Whether you need authority content, a Core Web Vitals speed fix,
                or a complete site-wide SEO overhaul, send your URL for a direct audit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => onStartOrder('seo-blog', 'human')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--t-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
              >
                <span>Start Your Case Study</span>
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
