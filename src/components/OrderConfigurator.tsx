import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { BRAND, ORDER_OPTIONS, WritingMode } from '../data/siteData';

interface OrderConfiguratorProps {
  initialServiceId?: string;
  initialMode?: WritingMode;
  compact?: boolean;
  onNotify: (message: string) => void;
}

const MODE_OPTIONS: {
  id: WritingMode;
  label: string;
  multiplier: number;
  note: string;
}[] = [
  {
    id: 'human',
    label: '100% Human Craft',
    multiplier: 1,
    note: 'Zero AI, manual research & Copyleaks verification',
  },
  {
    id: 'ai-assisted',
    label: 'AI-Assisted Sprint',
    multiplier: 0.65,
    note: 'Higher velocity + senior human fact-checking & NLP polish',
  },
  {
    id: 'flexible',
    label: 'Flexible Advice',
    multiplier: 0.85,
    note: 'Recommended approach matched to your target SERP',
  },
];

const WEB_BUILD_MODES: {
  id: WritingMode;
  label: string;
  base: number;
  perPage: number;
  note: string;
}[] = [
  {
    id: 'human',
    label: 'Custom Frontend',
    base: 300,
    perPage: 90,
    note: 'Clean HTML, Tailwind CSS, JavaScript or React built for 95+ PageSpeed',
  },
  {
    id: 'ai-assisted',
    label: 'WordPress Build',
    base: 240,
    perPage: 65,
    note: 'Lightweight WordPress setup with SEO schema, caching & automated WebP',
  },
  {
    id: 'flexible',
    label: 'Speed Optimization',
    base: 180,
    perPage: 35,
    note: 'WebP conversion, minification, caching & Core Web Vitals fixes',
  },
];

const TIMELINES: { id: string; label: string; multiplier: number }[] = [
  { id: '48-72 Hours', label: 'Standard (48-72 Hours)', multiplier: 1 },
  { id: '24 Hours Priority', label: 'Express Rush (24 Hours)', multiplier: 1.25 },
  { id: '1-2 Weeks', label: 'Sprint (1-2 Weeks)', multiplier: 0.95 },
  { id: 'Monthly Retainer', label: 'Monthly Retainer', multiplier: 0.9 },
];

export const OrderConfigurator: React.FC<OrderConfiguratorProps> = ({
  initialServiceId = 'seo-blog',
  initialMode = 'human',
  compact = false,
  onNotify,
}) => {
  const [serviceId, setServiceId] = useState(initialServiceId);
  const [niche, setNiche] = useState('');
  const [mode, setMode] = useState<WritingMode>(initialMode);
  const [words, setWords] = useState(1500);
  const [pages, setPages] = useState(4);
  const [timeline, setTimeline] = useState('48-72 Hours');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const isWebDev = serviceId === 'web-development';

  const selectedService = useMemo(
    () => ORDER_OPTIONS.find((item) => item.id === serviceId) ?? ORDER_OPTIONS[0],
    [serviceId],
  );
  const selectedMode = useMemo(
    () => MODE_OPTIONS.find((item) => item.id === mode) ?? MODE_OPTIONS[0],
    [mode],
  );
  const selectedWebMode = useMemo(
    () => WEB_BUILD_MODES.find((item) => item.id === mode) ?? WEB_BUILD_MODES[0],
    [mode],
  );
  const selectedTimeline = useMemo(
    () => TIMELINES.find((item) => item.id === timeline) ?? TIMELINES[0],
    [timeline],
  );

  const estimatedPrice = useMemo(() => {
    const raw = isWebDev
      ? (selectedWebMode.base + pages * selectedWebMode.perPage) *
        selectedTimeline.multiplier
      : (selectedService.baseFee + words * selectedService.ratePerWord) *
        selectedMode.multiplier *
        selectedTimeline.multiplier;
    return Math.max(40, Math.round(raw / 5) * 5);
  }, [
    isWebDev,
    selectedWebMode,
    pages,
    selectedService,
    words,
    selectedMode,
    selectedTimeline,
  ]);

  const buildBriefText = () => {
    return [
      `Project Brief for ${BRAND.name}`,
      `Deliverable: ${selectedService.title}`,
      isWebDev
        ? `Build Type: ${selectedWebMode.label}`
        : `Writing Mode: ${selectedMode.label}`,
      isWebDev
        ? `Estimated Scope: ${pages} ${pages === 1 ? 'page' : 'pages'}`
        : `Estimated Scope: ${words.toLocaleString()} words`,
      `Turnaround: ${selectedTimeline.label}`,
      `Industry / Market: ${niche.trim() || 'Not specified'}`,
      `Website URL / Notes: ${notes.trim() || 'Not specified'}`,
      `Estimated Investment: $${estimatedPrice.toLocaleString()}`,
    ].join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      onNotify('Project brief copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Unable to copy automatically. Please use Email or WhatsApp.');
    }
  };

  const emailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `${isWebDev ? 'Web Dev' : 'SEO'} Project Brief | ${selectedService.title}`,
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const whatsappHref = `${BRAND.whatsappBase}?text=${encodeURIComponent(
    buildBriefText(),
  )}`;

  const activeModes = isWebDev ? WEB_BUILD_MODES : MODE_OPTIONS;

  return (
    <div
      className={`card-shimmer rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] text-left ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor={compact ? 'home-calc-service' : 'contact-calc-service'}
            className="mb-2 block text-xs font-medium text-[var(--t-text-soft)]"
          >
            Deliverable
          </label>
          <select
            id={compact ? 'home-calc-service' : 'contact-calc-service'}
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="w-full cursor-pointer rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] px-3.5 py-3 text-sm text-[var(--t-text)] transition-colors focus:border-[var(--t-accent)] focus:outline-none"
          >
            {ORDER_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={compact ? 'home-calc-niche' : 'contact-calc-niche'}
            className="mb-2 block text-xs font-medium text-[var(--t-text-soft)]"
          >
            Industry or Target Market
          </label>
          <input
            id={compact ? 'home-calc-niche' : 'contact-calc-niche'}
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g. SaaS, Healthcare, Web3, E-commerce"
            className="w-full rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] px-3.5 py-3 text-sm text-[var(--t-text)] placeholder:text-[var(--t-text-muted)] transition-colors focus:border-[var(--t-accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Interactive segmented selector */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--t-text-soft)]">
            {isWebDev
              ? 'Development Track'
              : 'Writing Mode & Editorial Standard'}
          </span>
          <span className="text-xs text-[var(--t-accent)]">
            {isWebDev ? 'SEO baked in' : 'Client dictated'}
          </span>
        </div>
        <div
          role="radiogroup"
          aria-label={isWebDev ? 'Development track' : 'Writing mode'}
          className="grid grid-cols-1 gap-2 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-1.5 sm:grid-cols-3"
        >
          {activeModes.map((opt) => {
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMode(opt.id)}
                className={`cursor-pointer rounded-md px-3 py-2.5 text-center text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'bg-[var(--t-accent)] text-[var(--t-on-accent)] font-semibold'
                    : 'text-[var(--t-text-soft)] hover:bg-[var(--t-hover-tint)] hover:text-[var(--t-text)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[var(--t-text-muted)]">
          {isWebDev ? selectedWebMode.note : selectedMode.note}
        </p>
      </div>

      {/* Dynamic Scope Range (Pages for Web Dev, Words for Content) */}
      <div className="mt-6">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <label
            htmlFor={compact ? 'home-calc-words' : 'contact-calc-words'}
            className="text-xs font-medium text-[var(--t-text-soft)]"
          >
            {isWebDev ? 'Estimated Pages / Key Templates' : 'Target Scope / Word Count'}
          </label>
          <span className="font-mono text-sm font-semibold tabular-nums text-[var(--t-accent)]">
            {isWebDev
              ? `${pages} ${pages === 1 ? 'page' : 'pages'}`
              : `${words.toLocaleString()} words`}
          </span>
        </div>
        {isWebDev ? (
          <>
            <input
              id={compact ? 'home-calc-words' : 'contact-calc-words'}
              type="range"
              min={1}
              max={12}
              step={1}
              value={pages}
              onChange={(e) => setPages(Number(e.target.value))}
              className="brand-slider w-full"
            />
            <div className="mt-2 flex justify-between text-xs text-[var(--t-text-muted)]">
              <span>1 landing page</span>
              <span>5 pages</span>
              <span>12 pages</span>
            </div>
          </>
        ) : (
          <>
            <input
              id={compact ? 'home-calc-words' : 'contact-calc-words'}
              type="range"
              min={500}
              max={15000}
              step={250}
              value={words}
              onChange={(e) => setWords(Number(e.target.value))}
              className="brand-slider w-full"
            />
            <div className="mt-2 flex justify-between text-xs text-[var(--t-text-muted)]">
              <span>500 words</span>
              <span>3,000 words</span>
              <span>15,000 words</span>
            </div>
          </>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor={compact ? 'home-calc-timeline' : 'contact-calc-timeline'}
            className="mb-2 block text-xs font-medium text-[var(--t-text-soft)]"
          >
            Turnaround Timeline
          </label>
          <select
            id={compact ? 'home-calc-timeline' : 'contact-calc-timeline'}
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full cursor-pointer rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] px-3.5 py-3 text-sm text-[var(--t-text)] transition-colors focus:border-[var(--t-accent)] focus:outline-none"
          >
            {TIMELINES.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={compact ? 'home-calc-notes' : 'contact-calc-notes'}
            className="mb-2 block text-xs font-medium text-[var(--t-text-soft)]"
          >
            Website URL or Target Keyword
          </label>
          <input
            id={compact ? 'home-calc-notes' : 'contact-calc-notes'}
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="https://yoursite.com or brief notes"
            className="w-full rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] px-3.5 py-3 text-sm text-[var(--t-text)] placeholder:text-[var(--t-text-muted)] transition-colors focus:border-[var(--t-accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Estimate & Actions */}
      <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[var(--t-border)] pt-6 lg:flex-row lg:items-center">
        <div>
          <span className="block text-xs text-[var(--t-text-muted)]">
            Estimated Investment
          </span>
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-3xl font-semibold tabular-nums text-[var(--t-accent)]">
              ${estimatedPrice.toLocaleString()}
            </span>
            <span className="text-xs text-[var(--t-text-muted)]">
              Confirmed quote within 24h
            </span>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto">
          <a
            href={emailHref}
            onClick={() => onNotify('Opening your email app with the project brief.')}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)] sm:flex-initial"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send via Email</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => onNotify('Opening WhatsApp with your project summary.')}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)] sm:flex-initial"
          >
            <span>WhatsApp Chat</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border)] px-4 py-2.5 text-sm font-medium text-[var(--t-text-soft)] transition-colors hover:border-[var(--t-border-strong)] hover:text-[var(--t-text)]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[var(--t-accent)]" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied' : 'Copy Brief'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
