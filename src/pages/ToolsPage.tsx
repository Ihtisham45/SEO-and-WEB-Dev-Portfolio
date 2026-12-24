import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  Branches,
  Format,
  Hub,
  Loupe,
  Padlock,
  Query,
  Sieve,
  Slow,
  Stack,
  type HairlineProps,
} from '@lucasmarkes/hairline/react';
import { RouteId, WritingMode } from '../data/siteData';
import { HairlineFigure } from '../components/HairlineFigure';
import { ScrollReveal } from '../components/ScrollReveal';

interface ToolsPageProps {
  onNavigate: (route: RouteId) => void;
  onStartOrder: (serviceId?: string, mode?: WritingMode) => void;
  onNotify: (message: string) => void;
}

type ToolCategory = 'all' | 'speed' | 'content' | 'authority' | 'security';
type AnalyzerTab = 'serp' | 'copy' | 'quickfiles';
type HairlineComp = React.ForwardRefExoticComponent<
  HairlineProps & React.RefAttributes<HTMLDivElement>
>;

interface ParsedTarget {
  hasInput: boolean;
  isValid: boolean;
  displayHost: string;
  fullUrl: string;
  encodedUrl: string;
  encodedHost: string;
}

interface ThirdPartyTool {
  id: string;
  index: string;
  category: Exclude<ToolCategory, 'all'>;
  categoryLabel: string;
  title: string;
  provider: string;
  description: string;
  checks: string[];
  linkMode: 'prefilled' | 'paste';
  Figure: HairlineComp;
  figureLabel: string;
  figureCaption: string;
  primaryLabel: string;
  getPrimaryUrl: (target: ParsedTarget, device: 'mobile' | 'desktop') => string;
  secondaryLabel?: string;
  getSecondaryUrl?: (target: ParsedTarget) => string;
  serviceId: string;
}

const TOOL_FILTERS: { id: ToolCategory; label: string }[] = [
  { id: 'all', label: 'All Tools (8)' },
  { id: 'speed', label: 'Speed & Technical' },
  { id: 'content', label: 'Plagiarism & Copy' },
  { id: 'authority', label: 'Backlinks & Index' },
  { id: 'security', label: 'SSL & Code' },
];

const QUICK_SAMPLE_DOMAINS = [
  'carnivalcruisehub.com',
  'choosemaid.com',
  'example.com',
];

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'that',
  'this',
  'with',
  'from',
  'your',
  'you',
  'are',
  'was',
  'were',
  'have',
  'has',
  'had',
  'not',
  'but',
  'can',
  'will',
  'all',
  'any',
  'into',
  'over',
  'more',
  'most',
  'also',
  'than',
  'then',
  'they',
  'them',
  'their',
  'there',
  'what',
  'when',
  'where',
  'which',
  'while',
  'about',
  'after',
  'before',
  'between',
  'could',
  'should',
  'would',
  'only',
  'very',
  'just',
  'some',
  'such',
  'does',
  'been',
  'being',
  'each',
  'other',
  'both',
  'make',
  'made',
  'many',
  'like',
  'even',
  'here',
  'much',
  'our',
  'out',
  'how',
  'its',
  'one',
  'two',
]);

function parseTargetInput(raw: string): ParsedTarget {
  const trimmed = raw.trim();
  if (!trimmed) {
    const fallbackUrl = 'https://carnivalcruisehub.com';
    return {
      hasInput: false,
      isValid: true,
      displayHost: 'carnivalcruisehub.com',
      fullUrl: fallbackUrl,
      encodedUrl: encodeURIComponent(fallbackUrl),
      encodedHost: encodeURIComponent('carnivalcruisehub.com'),
    };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.replace(/^www\./i, '');
    if (!host || !host.includes('.')) {
      return {
        hasInput: true,
        isValid: false,
        displayHost: '',
        fullUrl: '',
        encodedUrl: '',
        encodedHost: '',
      };
    }
    const cleanUrl = `${parsed.protocol}//${parsed.host}${parsed.pathname === '/' ? '' : parsed.pathname}${parsed.search}`;
    return {
      hasInput: true,
      isValid: true,
      displayHost: host,
      fullUrl: cleanUrl,
      encodedUrl: encodeURIComponent(cleanUrl),
      encodedHost: encodeURIComponent(host),
    };
  } catch {
    return {
      hasInput: true,
      isValid: false,
      displayHost: '',
      fullUrl: '',
      encodedUrl: '',
      encodedHost: '',
    };
  }
}

const AUDIT_TOOLS: ThirdPartyTool[] = [
  {
    id: 'pagespeed',
    index: '01',
    category: 'speed',
    categoryLabel: 'Speed & Core Web Vitals',
    title: 'PageSpeed & Vitals Check',
    provider: 'Google PageSpeed Insights',
    description:
      'Measure real Lighthouse performance, Largest Contentful Paint, CLS, render-blocking scripts, and image savings on mobile or desktop.',
    checks: ['LCP, INP & CLS scores', 'Mobile vs Desktop breakdown', 'Image & JS savings'],
    linkMode: 'prefilled',
    Figure: Slow,
    figureLabel: 'Isometric throughput gate representing Core Web Vitals speed tuning',
    figureCaption: 'Auto-fills your URL',
    primaryLabel: 'Run PageSpeed Test',
    getPrimaryUrl: (target, device) =>
      `https://pagespeed.web.dev/analysis?url=${target.encodedUrl}&form_factor=${device}`,
    secondaryLabel: 'Open GTmetrix',
    getSecondaryUrl: () => 'https://gtmetrix.com/',
    serviceId: 'web-development',
  },
  {
    id: 'plagiarism',
    index: '02',
    category: 'content',
    categoryLabel: 'Originality & Duplicate Copy',
    title: 'Plagiarism Checker',
    provider: 'DupliChecker & Small SEO Tools',
    description:
      'Verify drafts and live pages for accidental duplicate phrasing before publishing. Copy your text from the analyzer below and paste straight in.',
    checks: ['Free web duplicate scan', 'Highlights matched URLs', 'Supports draft pasting'],
    linkMode: 'paste',
    Figure: Sieve,
    figureLabel: 'Interactive isometric sieve separating unique prose from duplicate matches',
    figureCaption: 'Paste draft or URL',
    primaryLabel: 'Open DupliChecker',
    getPrimaryUrl: () => 'https://www.duplichecker.com/',
    secondaryLabel: 'Small SEO Tools',
    getSecondaryUrl: () => 'https://smallseotools.com/plagiarism-checker/',
    serviceId: 'seo-blog',
  },
  {
    id: 'backlinks',
    index: '03',
    category: 'authority',
    categoryLabel: 'Backlinks & Domain Equity',
    title: 'Backlink Analyzer',
    provider: 'Ahrefs Free Backlink Checker',
    description:
      'Inspect Domain Rating, total referring domains, top linked pages, and anchor text distribution for your domain or a competing site.',
    checks: ['Domain Rating snapshot', 'Top 100 referring links', 'Anchor text preview'],
    linkMode: 'paste',
    Figure: Hub,
    figureLabel: 'Interactive hub showing incoming referring domains and backlink equity',
    figureCaption: 'Copy domain & scan',
    primaryLabel: 'Open Ahrefs Checker',
    getPrimaryUrl: () => 'https://ahrefs.com/backlink-checker/',
    secondaryLabel: 'Moz Domain Analysis',
    getSecondaryUrl: () => 'https://moz.com/domain-analysis',
    serviceId: 'link-building',
  },
  {
    id: 'schema',
    index: '04',
    category: 'speed',
    categoryLabel: 'Structured Data & Snippets',
    title: 'Schema & Rich Results Test',
    provider: 'Google Search Central',
    description:
      'Validate JSON-LD markup across Article, FAQ, Organization, Product, and LocalBusiness entities to catch errors blocking rich search snippets.',
    checks: ['Rich snippet eligibility', 'Syntax error line numbers', 'Schema.org validation'],
    linkMode: 'prefilled',
    Figure: Format,
    figureLabel: 'Interactive isometric formatter aligning structured JSON-LD markup',
    figureCaption: 'Auto-fills your URL',
    primaryLabel: 'Test Rich Results',
    getPrimaryUrl: (target) =>
      `https://search.google.com/test/rich-results?url=${target.encodedUrl}`,
    secondaryLabel: 'Schema.org Validator',
    getSecondaryUrl: (target) =>
      `https://validator.schema.org/#url=${target.encodedUrl}`,
    serviceId: 'technical-seo',
  },
  {
    id: 'indexation',
    index: '05',
    category: 'authority',
    categoryLabel: 'Crawl & SERP Visibility',
    title: 'Google Index Check',
    provider: 'Google Search Operator',
    description:
      'Check which URLs Google currently indexes on your domain, review live title snippets, and spot unwanted staging pages or thin archives.',
    checks: ['Indexed page preview', 'Live title & meta snippets', 'Duplicate URL spotting'],
    linkMode: 'prefilled',
    Figure: Query,
    figureLabel: 'Interactive query inspector revealing indexed search results',
    figureCaption: 'Live site: search',
    primaryLabel: 'Check Indexed Pages',
    getPrimaryUrl: (target) =>
      `https://www.google.com/search?q=site:${target.encodedHost}`,
    secondaryLabel: 'Wayback Snapshot',
    getSecondaryUrl: (target) =>
      `https://web.archive.org/web/*/${target.displayHost}`,
    serviceId: 'on-page-seo',
  },
  {
    id: 'broken-links',
    index: '06',
    category: 'security',
    categoryLabel: 'HTML & Link Hygiene',
    title: 'Broken Link & HTML Validator',
    provider: 'W3C Nu & Ahrefs',
    description:
      'Catch malformed HTML tags, broken outbound links, and dead 404 internal targets that waste crawl budget and hurt visitor trust.',
    checks: ['W3C HTML5 error scan', 'Outbound & internal 404s', 'Semantic tag validation'],
    linkMode: 'prefilled',
    Figure: Branches,
    figureLabel: 'Interactive branching tree showing healthy vs broken URL routes',
    figureCaption: 'W3C auto-fills URL',
    primaryLabel: 'Validate HTML (W3C)',
    getPrimaryUrl: (target) =>
      `https://validator.w3.org/nu/?doc=${target.encodedUrl}`,
    secondaryLabel: 'Broken Link Checker',
    getSecondaryUrl: () => 'https://ahrefs.com/broken-link-checker/',
    serviceId: 'technical-seo',
  },
  {
    id: 'ssl-security',
    index: '07',
    category: 'security',
    categoryLabel: 'HTTPS & Response Headers',
    title: 'SSL & Security Headers',
    provider: 'Qualys SSL Labs & SecurityHeaders',
    description:
      'Grade your HTTPS certificate chain, TLS protocol strength, HSTS, and Content Security Policy headers to keep browsers and rankings secure.',
    checks: ['SSL/TLS A+ to F grade', 'HSTS & CSP header check', 'Certificate expiry date'],
    linkMode: 'prefilled',
    Figure: Padlock,
    figureLabel: 'Interactive isometric padlock inspecting TLS encryption and headers',
    figureCaption: 'Auto-fills your host',
    primaryLabel: 'Run SSL Labs Test',
    getPrimaryUrl: (target) =>
      `https://www.ssllabs.com/ssltest/analyze.html?d=${target.encodedHost}`,
    secondaryLabel: 'SecurityHeaders Scan',
    getSecondaryUrl: (target) =>
      `https://securityheaders.com/?q=${target.encodedUrl}&followRedirects=on`,
    serviceId: 'technical-seo',
  },
  {
    id: 'tech-stack',
    index: '08',
    category: 'content',
    categoryLabel: 'Stack & Domain Profiling',
    title: 'Tech Stack & Whois Lookup',
    provider: 'BuiltWith & ICANN',
    description:
      'Identify the CMS, CDN, analytics scripts, and bloated plugins weighing down any site, plus check official domain registration details.',
    checks: ['CMS, CDN & script stack', 'Hosting & DNS clues', 'Official ICANN Whois'],
    linkMode: 'prefilled',
    Figure: Stack,
    figureLabel: 'Stacked architectural layers revealing CMS, CDN, and script footprint',
    figureCaption: 'Auto-fills your host',
    primaryLabel: 'Inspect Tech Stack',
    getPrimaryUrl: (target) => `https://builtwith.com/${target.encodedHost}`,
    secondaryLabel: 'ICANN Whois Lookup',
    getSecondaryUrl: (target) =>
      `https://lookup.icann.org/en/lookup?name=${target.encodedHost}`,
    serviceId: 'web-development',
  },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export const ToolsPage: React.FC<ToolsPageProps> = ({
  onNavigate,
  onStartOrder,
  onNotify,
}) => {
  const [domainInput, setDomainInput] = useState('');
  const [device, setDevice] = useState<'mobile' | 'desktop'>('mobile');
  const [category, setCategory] = useState<ToolCategory>('all');
  const [analyzerTab, setAnalyzerTab] = useState<AnalyzerTab>('serp');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // SERP Previewer state
  const [seoTitle, setSeoTitle] = useState(
    'Technical SEO & Speed Optimization | Faster Sites That Rank',
  );
  const [seoDesc, setSeoDesc] = useState(
    'Audit Core Web Vitals, convert bloated images to WebP, validate schema markup, and turn slow pages into compounding organic buyer leads.',
  );
  const [seoSlug, setSeoSlug] = useState('technical-seo-speed-audit');
  const [serpDevice, setSerpDevice] = useState<'desktop' | 'mobile'>('desktop');

  // Copy Analyzer state
  const [draftText, setDraftText] = useState(
    'Technical SEO starts with clean crawl architecture, fast Core Web Vitals, and clear search intent. When pages load under two seconds and answer buyer questions directly, search engines reward your domain with higher click-through rates and stronger conversions. Pair intent-led SEO articles with compressed WebP images, structured schema markup, and relevant editorial backlinks so organic traffic compounds month after month.',
  );

  const target = useMemo(() => parseTargetInput(domainInput), [domainInput]);

  const visibleTools = useMemo(
    () =>
      category === 'all'
        ? AUDIT_TOOLS
        : AUDIT_TOOLS.filter((tool) => tool.category === category),
    [category],
  );

  const copyText = async (text: string, key: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify(message);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify(text);
    }
  };

  // Real client-side SERP metrics (no mock scores)
  const cleanSlug = slugify(seoSlug || seoTitle) || 'your-page';
  const titleChars = seoTitle.trim().length;
  const descChars = seoDesc.trim().length;
  const titlePixels = Math.round(titleChars * 9.4);
  const descPixels = Math.round(descChars * 5.9);

  const titleStatus =
    titleChars === 0
      ? 'Add a title'
      : titleChars <= 60
        ? 'Optimal length'
        : 'May truncate';
  const descStatus =
    descChars === 0
      ? 'Add a description'
      : descChars >= 120 && descChars <= 160
        ? 'Optimal length'
        : descChars < 120
          ? 'Could be fuller'
          : 'May truncate';

  const metaSnippet = `<title>${seoTitle.trim()}</title>\n<meta name="description" content="${seoDesc.trim()}" />\n<link rel="canonical" href="https://${target.displayHost}/${cleanSlug}" />`;

  // Real client-side Copy Analysis
  const copyMetrics = useMemo(() => {
    const trimmed = draftText.trim();
    if (!trimmed) {
      return {
        words: 0,
        chars: 0,
        charsNoSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        readTimeMin: 0,
        avgSentenceWords: 0,
        topKeywords: [] as { term: string; count: number; density: string }[],
        topBigrams: [] as { term: string; count: number }[],
      };
    }

    const wordsArr = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9\s'-]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

    const words = wordsArr.length;
    const chars = trimmed.length;
    const charsNoSpaces = trimmed.replace(/\s+/g, '').length;
    const sentences = trimmed
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter(Boolean).length;
    const paragraphs = trimmed
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean).length;
    const readTimeMin = Math.max(1, Math.ceil(words / 220));
    const avgSentenceWords =
      sentences > 0 ? Math.round((words / sentences) * 10) / 10 : words;

    const freq = new Map<string, number>();
    for (const rawWord of wordsArr) {
      const w = rawWord.replace(/^['-]+|['-]+$/g, '');
      if (w.length < 3 || STOP_WORDS.has(w)) continue;
      freq.set(w, (freq.get(w) ?? 0) + 1);
    }

    const topKeywords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([term, count]) => ({
        term,
        count,
        density: words > 0 ? `${((count / words) * 100).toFixed(1)}%` : '0.0%',
      }));

    const biFreq = new Map<string, number>();
    for (let i = 0; i < wordsArr.length - 1; i++) {
      const a = wordsArr[i].replace(/^['-]+|['-]+$/g, '');
      const b = wordsArr[i + 1].replace(/^['-]+|['-]+$/g, '');
      if (a.length < 3 || b.length < 3) continue;
      if (STOP_WORDS.has(a) && STOP_WORDS.has(b)) continue;
      const phrase = `${a} ${b}`;
      biFreq.set(phrase, (biFreq.get(phrase) ?? 0) + 1);
    }

    const topBigrams = Array.from(biFreq.entries())
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6)
      .map(([term, count]) => ({ term, count }));

    return {
      words,
      chars,
      charsNoSpaces,
      sentences,
      paragraphs,
      readTimeMin,
      avgSentenceWords,
      topKeywords,
      topBigrams,
    };
  }, [draftText]);

  return (
    <div className="animate-view-enter">
      {/* 1. Architectural Hero + Unified Domain Audit Bar */}
      <section className="border-b border-[var(--t-border)] bg-transparent bg-subtle-grid pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="mb-3 text-xs font-medium text-[var(--t-accent)]">
                  Free Self-Service Audit Hub · 8 External Checks + 2 Live Analyzers
                </p>
                <h1 className="mb-5 font-display text-[clamp(2.25rem,4.6vw,4.05rem)] leading-[1.05] font-semibold tracking-tight text-[var(--t-text)]">
                  Audit your website speed,{' '}
                  <span className="text-shimmer">backlinks & copy for free</span>
                </h1>
                <p className="mb-7 max-w-[64ch] text-base leading-relaxed text-[var(--t-text-soft)] sm:text-lg">
                  Enter your domain once below to launch verified third-party checks
                  across Google PageSpeed, Rich Results, SSL Labs, SecurityHeaders,
                  W3C, Google Index, Ahrefs, and plagiarism checkers. Zero sign-ups,
                  zero inflated scores, and no data stored.
                </p>
              </div>

              {/* Unified Domain Input Panel */}
              <div className="rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)] p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="audit-domain-input"
                    className="text-xs font-semibold text-[var(--t-text)]"
                  >
                    Target Website URL
                  </label>
                  <div className="flex items-center gap-1 rounded-md border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-0.5">
                    {(['mobile', 'desktop'] as const).map((mode) => {
                      const active = device === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setDevice(mode)}
                          className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-[11px] font-medium capitalize transition-colors ${
                            active
                              ? 'bg-[var(--t-accent)] font-semibold text-[var(--t-on-accent)]'
                              : 'text-[var(--t-text-muted)] hover:text-[var(--t-text)]'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Globe
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--t-text-muted)]"
                      aria-hidden="true"
                    />
                    <input
                      id="audit-domain-input"
                      type="text"
                      value={domainInput}
                      onChange={(e) => setDomainInput(e.target.value)}
                      placeholder="yourdomain.com or https://yourdomain.com/page"
                      className="min-h-[46px] w-full rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface-deep)] py-2.5 pr-4 pl-10 font-mono text-sm text-[var(--t-text)] placeholder:text-[var(--t-text-muted)] focus:border-[var(--t-accent)] focus:outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        target.displayHost,
                        'hero-domain',
                        `Copied ${target.displayHost} for paste-in tools`,
                      )
                    }
                    disabled={!target.isValid}
                    className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface-deep)] px-4 py-2.5 text-xs font-semibold text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {copiedKey === 'hero-domain' ? (
                      <Check className="h-3.5 w-3.5 text-[var(--t-accent)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedKey === 'hero-domain' ? 'Copied' : 'Copy Domain'}</span>
                  </button>

                  {target.isValid ? (
                    <a
                      href={`https://pagespeed.web.dev/analysis?url=${target.encodedUrl}&form_factor=${device}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-5 py-2.5 text-xs font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                    >
                      <span>Run PageSpeed</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-lg border border-[var(--t-border)] px-5 py-2.5 text-xs text-[var(--t-text-muted)]">
                      Enter valid URL
                    </span>
                  )}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--t-text-muted)]">
                  {target.isValid ? (
                    <span className="font-mono">
                      {target.hasInput ? 'Active target: ' : 'Preview target: '}
                      <span className="text-[var(--t-text)]">{target.displayHost}</span>
                    </span>
                  ) : (
                    <span className="text-[var(--t-accent)]">
                      Please include a valid domain such as example.com
                    </span>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    <span>Try:</span>
                    {QUICK_SAMPLE_DOMAINS.map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setDomainInput(sample)}
                        className="cursor-pointer font-mono text-xs text-[var(--t-text-soft)] underline decoration-[var(--t-border-strong)] underline-offset-4 transition-colors hover:text-[var(--t-accent)] hover:decoration-[var(--t-accent)]"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)] lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[var(--t-border)] px-4 py-2.5 font-mono text-[11px] text-[var(--t-text-muted)]">
                <span className="text-[var(--t-text)]">Inspection Lens</span>
                <span>Move pointer to inspect</span>
              </div>
              <HairlineFigure
                Figure={Loupe}
                label="Interactive magnifying loupe scanning SEO health signals"
                caption="8 Third-Party Tools · Direct Official Links"
                surface="surface"
                intensity={0.65}
                play
                className="flex-1"
              />
              <dl className="grid grid-cols-2 divide-x divide-y divide-[var(--t-border)] border-t border-[var(--t-border)] bg-[var(--t-surface-deep)] font-mono tabular-nums">
                <div className="px-4 py-3">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">External Tools</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--t-accent)]">8 Free Scanners</dd>
                </div>
                <div className="px-4 py-3">
                  <dt className="text-[11px] text-[var(--t-text-muted)]">Live Built-In</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--t-text)]">SERP + Copy Lab</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Third-Party Tool Grid (Uniform Architectural Ledger) */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg-alt)] py-16 sm:py-20">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Third-Party Audit Directory
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Launch trusted free tools directly from one place
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter SEO audit tools"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {TOOL_FILTERS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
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

          <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] xl:grid-cols-2">
            {visibleTools.map((tool) => {
              const primaryUrl = target.isValid
                ? tool.getPrimaryUrl(target, device)
                : '#';
              const secondaryUrl =
                target.isValid && tool.getSecondaryUrl
                  ? tool.getSecondaryUrl(target)
                  : undefined;

              return (
                <article
                  key={tool.id}
                  className="grid grid-cols-1 border-r border-b border-[var(--t-border)] bg-[var(--t-surface)] transition-colors hover:bg-[var(--t-surface-deep)]/60 sm:grid-cols-12"
                >
                  {/* Left compact Hairline visual */}
                  <div className="flex flex-col justify-between border-b border-[var(--t-border)] bg-[var(--t-surface-deep)] sm:col-span-4 sm:border-r sm:border-b-0">
                    <div className="flex items-center justify-between border-b border-[var(--t-border)] px-3.5 py-2 font-mono text-[11px] text-[var(--t-text-muted)]">
                      <span className="text-[var(--t-accent)]">{tool.index}</span>
                      <span>
                        {tool.linkMode === 'prefilled' ? 'Auto-fill URL' : 'Paste input'}
                      </span>
                    </div>
                    <HairlineFigure
                      Figure={tool.Figure}
                      label={tool.figureLabel}
                      caption={tool.figureCaption}
                      surface="deep"
                      intensity={0.55}
                      play
                      compact
                      className="flex-1"
                    />
                  </div>

                  {/* Right tool details and actions */}
                  <div className="flex flex-col justify-between p-5 sm:col-span-8 sm:p-6">
                    <div>
                      <p className="mb-1.5 text-xs text-[var(--t-text-muted)]">
                        <span className="font-medium text-[var(--t-accent)]">
                          {tool.categoryLabel}
                        </span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{tool.provider}</span>
                      </p>

                      <h3 className="mb-2 font-display text-xl font-semibold tracking-tight text-[var(--t-text)]">
                        {tool.title}
                      </h3>

                      <p className="mb-4 text-sm leading-relaxed text-[var(--t-text-soft)]">
                        {tool.description}
                      </p>

                      <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--t-text-muted)]">
                        {tool.checks.map((item, idx) => (
                          <span key={item} className="inline-flex items-center gap-3">
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-[var(--t-border-strong)]">
                                ·
                              </span>
                            )}
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--t-border)] pt-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={primaryUrl}
                          target={target.isValid ? '_blank' : undefined}
                          rel={target.isValid ? 'noopener noreferrer' : undefined}
                          aria-disabled={!target.isValid}
                          onClick={(e) => {
                            if (!target.isValid) {
                              e.preventDefault();
                              onNotify('Enter a valid website domain above first.');
                            }
                          }}
                          className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-4 py-2 text-xs font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                        >
                          <span>{tool.primaryLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        {secondaryUrl && tool.secondaryLabel && (
                          <a
                            href={secondaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
                          >
                            <span>{tool.secondaryLabel}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      {tool.linkMode === 'paste' && (
                        <button
                          type="button"
                          onClick={() =>
                            copyText(
                              tool.id === 'plagiarism' ? draftText : target.displayHost,
                              tool.id,
                              tool.id === 'plagiarism'
                                ? 'Copied sample draft for plagiarism scan'
                                : `Copied ${target.displayHost} for backlink scan`,
                            )
                          }
                          className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap font-mono text-xs text-[var(--t-text-soft)] transition-colors hover:text-[var(--t-accent)]"
                        >
                          {copiedKey === tool.id ? (
                            <Check className="h-3.5 w-3.5 text-[var(--t-accent)]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {tool.id === 'plagiarism' ? 'Copy draft' : 'Copy domain'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-[var(--t-text-muted)]">
            Note: External tools open directly on their official sites in a new tab
            because providers block embedded iframes for security. Links marked
            Auto-fill URL automatically pass{' '}
            <span className="font-mono text-[var(--t-text-soft)]">{target.displayHost}</span>.
          </p>
        </ScrollReveal>
      </section>

      {/* 3. Built-In Client-Side Mini-Tools (Zero Backend, Real Math) */}
      <section className="border-b border-[var(--t-border)] bg-[var(--t-bg)] py-16 sm:py-20">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Built-In Live Analyzers · Runs 100% in Your Browser
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)] sm:text-4xl">
                Quick checks right here without leaving the page
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Choose built-in SEO analyzer"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5"
            >
              {(
                [
                  { id: 'serp', label: '01. SERP Snippet Previewer' },
                  { id: 'copy', label: '02. Copy & Keyword Analyzer' },
                  { id: 'quickfiles', label: '03. Crawl Files Launcher' },
                ] as { id: AnalyzerTab; label: string }[]
              ).map((tab) => {
                const active = analyzerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setAnalyzerTab(tab.id)}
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

          {analyzerTab === 'serp' && (
            <div className="grid grid-cols-1 gap-8 rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6 sm:p-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <label htmlFor="serp-title" className="font-semibold text-[var(--t-text)]">
                      SEO Title Tag
                    </label>
                    <span className="font-mono tabular-nums text-[var(--t-text-muted)]">
                      {titleChars}/60 chars · ~{titlePixels}px ·{' '}
                      <span
                        className={
                          titleChars > 60
                            ? 'text-amber-400'
                            : titleChars > 0
                              ? 'text-[var(--t-accent)]'
                              : ''
                        }
                      >
                        {titleStatus}
                      </span>
                    </span>
                  </div>
                  <input
                    id="serp-title"
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value)}
                    className="w-full rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface-deep)] px-3.5 py-2.5 text-sm text-[var(--t-text)] focus:border-[var(--t-accent)] focus:outline-none"
                  />
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[var(--t-border)]">
                    <div
                      className={`h-full transition-all duration-150 ${
                        titleChars > 60 ? 'bg-amber-400' : 'bg-[var(--t-accent)]'
                      }`}
                      style={{ width: `${Math.min(100, (titleChars / 60) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <label htmlFor="serp-desc" className="font-semibold text-[var(--t-text)]">
                      Meta Description
                    </label>
                    <span className="font-mono tabular-nums text-[var(--t-text-muted)]">
                      {descChars}/160 chars · ~{descPixels}px ·{' '}
                      <span
                        className={
                          descChars > 160
                            ? 'text-amber-400'
                            : descChars >= 120
                              ? 'text-[var(--t-accent)]'
                              : ''
                        }
                      >
                        {descStatus}
                      </span>
                    </span>
                  </div>
                  <textarea
                    id="serp-desc"
                    rows={3}
                    value={seoDesc}
                    onChange={(e) => setSeoDesc(e.target.value)}
                    className="w-full rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface-deep)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--t-text)] focus:border-[var(--t-accent)] focus:outline-none"
                  />
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[var(--t-border)]">
                    <div
                      className={`h-full transition-all duration-150 ${
                        descChars > 160 ? 'bg-amber-400' : 'bg-[var(--t-accent)]'
                      }`}
                      style={{ width: `${Math.min(100, (descChars / 160) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="serp-slug"
                    className="mb-1.5 block text-xs font-semibold text-[var(--t-text)]"
                  >
                    URL Slug
                  </label>
                  <div className="flex items-center overflow-hidden rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface-deep)]">
                    <span className="border-r border-[var(--t-border)] px-3 py-2.5 font-mono text-xs text-[var(--t-text-muted)]">
                      {target.displayHost}/
                    </span>
                    <input
                      id="serp-slug"
                      type="text"
                      value={seoSlug}
                      onChange={(e) => setSeoSlug(e.target.value)}
                      className="w-full bg-transparent px-3 py-2.5 font-mono text-xs text-[var(--t-text)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(metaSnippet, 'meta-tags', 'Copied HTML meta tags to clipboard')
                    }
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-4 py-2 text-xs font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
                  >
                    {copiedKey === 'meta-tags' ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>Copy HTML Meta Tags</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSeoTitle('');
                      setSeoDesc('');
                      setSeoSlug('');
                    }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] px-4 py-2 text-xs font-medium text-[var(--t-text-soft)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-text)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--t-text)]">
                      Live Search Snippet Preview
                    </span>
                    <div className="flex items-center gap-1 rounded-md border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-0.5">
                      {(['desktop', 'mobile'] as const).map((view) => (
                        <button
                          key={view}
                          type="button"
                          onClick={() => setSerpDevice(view)}
                          className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1 text-[11px] font-medium capitalize transition-colors ${
                            serpDevice === view
                              ? 'bg-[var(--t-accent)] font-semibold text-[var(--t-on-accent)]'
                              : 'text-[var(--t-text-muted)] hover:text-[var(--t-text)]'
                          }`}
                        >
                          {view}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-5 ${
                      serpDevice === 'mobile' ? 'max-w-[380px]' : 'w-full'
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-2 text-xs text-[var(--t-text-muted)]">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[var(--t-border-strong)] font-mono text-[10px] font-semibold text-[var(--t-text)]">
                        {target.displayHost.slice(0, 1).toUpperCase()}
                      </span>
                      <span className="truncate font-mono text-[11px]">
                        https://{target.displayHost} › {cleanSlug}
                      </span>
                    </div>
                    <p className="mb-1.5 line-clamp-2 text-lg leading-snug font-medium text-[#8ab4f8]">
                      {seoTitle.trim() || 'Your SEO Title Appears Here'}
                    </p>
                    <p className="line-clamp-3 text-sm leading-relaxed text-[var(--t-text-soft)]">
                      {seoDesc.trim() ||
                        'Your meta description appears here. Write 120 to 160 characters summarizing the page value and primary query.'}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-4">
                  <p className="mb-2 text-[11px] font-semibold text-[var(--t-text-muted)]">
                    Generated Head Markup
                  </p>
                  <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[var(--t-text-soft)]">
                    <code>{metaSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          {analyzerTab === 'copy' && (
            <div className="grid grid-cols-1 gap-8 rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6 sm:p-8 lg:grid-cols-12">
              <div className="flex flex-col lg:col-span-6">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label htmlFor="copy-draft" className="text-xs font-semibold text-[var(--t-text)]">
                    Paste Draft or Published Copy
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          draftText,
                          'draft-copy',
                          'Copied draft text. Paste into DupliChecker or Small SEO Tools.',
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--t-accent)] hover:underline"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy for plagiarism scan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraftText('')}
                      className="cursor-pointer text-xs text-[var(--t-text-muted)] hover:text-[var(--t-text)]"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <textarea
                  id="copy-draft"
                  rows={10}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder="Paste your article, service page, or product copy here to analyze word count, sentence pacing, and keyword density."
                  className="min-h-[260px] w-full flex-1 rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface-deep)] p-4 text-sm leading-relaxed text-[var(--t-text)] placeholder:text-[var(--t-text-muted)] focus:border-[var(--t-accent)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-5 lg:col-span-6">
                <dl className="grid grid-cols-2 border-t border-l border-[var(--t-border)] font-mono tabular-nums sm:grid-cols-3">
                  {[
                    ['Words', copyMetrics.words.toLocaleString()],
                    ['Characters', copyMetrics.chars.toLocaleString()],
                    ['Read Time', `${copyMetrics.readTimeMin} min`],
                    ['Sentences', copyMetrics.sentences.toLocaleString()],
                    ['Paragraphs', copyMetrics.paragraphs.toLocaleString()],
                    ['Avg Words / Sent', `${copyMetrics.avgSentenceWords}`],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      className="border-r border-b border-[var(--t-border)] bg-[var(--t-surface-deep)] p-4"
                    >
                      <dt className="text-[11px] text-[var(--t-text-muted)]">{label}</dt>
                      <dd className="mt-1 text-lg font-semibold text-[var(--t-text)]">{val}</dd>
                    </div>
                  ))}
                </dl>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-4">
                    <p className="mb-3 text-xs font-semibold text-[var(--t-text)]">
                      Top Single Keywords
                    </p>
                    {copyMetrics.topKeywords.length === 0 ? (
                      <p className="text-xs text-[var(--t-text-muted)]">
                        Add text on the left to inspect term frequency.
                      </p>
                    ) : (
                      <ul className="divide-y divide-[var(--t-border)] font-mono text-xs tabular-nums">
                        {copyMetrics.topKeywords.map((item) => (
                          <li
                            key={item.term}
                            className="flex items-center justify-between py-1.5"
                          >
                            <span className="truncate text-[var(--t-text)]">{item.term}</span>
                            <span className="shrink-0 text-[var(--t-text-muted)]">
                              {item.count}× ·{' '}
                              <span className="text-[var(--t-accent)]">{item.density}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-4">
                    <p className="mb-3 text-xs font-semibold text-[var(--t-text)]">
                      Repeated 2-Word Phrases
                    </p>
                    {copyMetrics.topBigrams.length === 0 ? (
                      <p className="text-xs text-[var(--t-text-muted)]">
                        No repeated 2-word phrases detected yet. Good natural variety.
                      </p>
                    ) : (
                      <ul className="divide-y divide-[var(--t-border)] font-mono text-xs tabular-nums">
                        {copyMetrics.topBigrams.map((item) => (
                          <li
                            key={item.term}
                            className="flex items-center justify-between py-1.5"
                          >
                            <span className="truncate text-[var(--t-text)]">{item.term}</span>
                            <span className="shrink-0 text-[var(--t-accent)]">
                              {item.count}×
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {analyzerTab === 'quickfiles' && (
            <div className="rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--t-text)]">
                    Direct Crawl Files & Side-by-Side Checks for{' '}
                    <span className="font-mono text-[var(--t-accent)]">
                      {target.displayHost}
                    </span>
                  </h3>
                  <p className="mt-1 text-xs text-[var(--t-text-muted)]">
                    Inspect essential technical endpoints and compare desktop vs mobile
                    speed directly in new tabs.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 border-t border-l border-[var(--t-border)] sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: 'robots.txt File',
                    path: `https://${target.displayHost}/robots.txt`,
                    desc: 'Confirm crawl rules do not accidentally block key pages or sitemaps.',
                  },
                  {
                    title: 'XML Sitemap',
                    path: `https://${target.displayHost}/sitemap.xml`,
                    desc: 'Verify active sitemap URLs return HTTP 200 without redirect loops.',
                  },
                  {
                    title: 'Sitemap Index (WordPress)',
                    path: `https://${target.displayHost}/sitemap_index.xml`,
                    desc: 'Standard endpoint used by Yoast, Rank Math, and AIOSEO.',
                  },
                  {
                    title: 'PageSpeed Mobile',
                    path: `https://pagespeed.web.dev/analysis?url=${target.encodedUrl}&form_factor=mobile`,
                    desc: 'Check mobile Core Web Vitals, which drive Google mobile-first indexing.',
                  },
                  {
                    title: 'PageSpeed Desktop',
                    path: `https://pagespeed.web.dev/analysis?url=${target.encodedUrl}&form_factor=desktop`,
                    desc: 'Compare desktop rendering against your mobile performance baseline.',
                  },
                  {
                    title: 'Google Index Search',
                    path: `https://www.google.com/search?q=site:${target.encodedHost}`,
                    desc: 'Review indexed pages and title snippets directly inside Google.',
                  },
                ].map((item) => (
                  <a
                    key={item.title}
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between border-r border-b border-[var(--t-border)] bg-[var(--t-surface-deep)] p-5 transition-colors hover:bg-[var(--t-hover-tint)]"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[var(--t-text)] group-hover:text-[var(--t-accent)]">
                          {item.title}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[var(--t-text-muted)] transition-colors group-hover:text-[var(--t-accent)]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mb-3 text-xs leading-relaxed text-[var(--t-text-soft)]">
                        {item.desc}
                      </p>
                    </div>
                    <span className="truncate font-mono text-[11px] text-[var(--t-text-muted)]">
                      {item.path}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </ScrollReveal>
      </section>

      {/* 4. Clean Conversion Handoff */}
      <section className="bg-[var(--t-bg-alt)] py-16 sm:py-20">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[var(--t-border-strong)] bg-[var(--t-surface)] p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
                Need Help Fixing What These Tools Flag?
              </p>
              <h2 className="mb-3 font-display text-2xl font-semibold tracking-tight text-[var(--t-text)] sm:text-3xl">
                Turn poor audit scores into fast load times and stronger rankings
              </h2>
              <p className="max-w-[64ch] text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
                Send me the URL you just tested. I will review your main speed,
                schema, content, and backlink issues directly and reply within 24
                hours with a clear priority list and fixed quote.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => onStartOrder('technical-seo', 'flexible')}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-6 py-3 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Request Full Audit</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] px-5 py-3 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
              >
                <span>See Proof PDFs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
