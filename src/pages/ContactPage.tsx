import React, { useState } from 'react';
import { ChevronDown, Globe, Mail, MessageCircle } from 'lucide-react';
import { Plot } from '@lucasmarkes/hairline/react';
import { HairlineFigure } from '../components/HairlineFigure';
import { BRAND, GENERAL_FAQS, WritingMode } from '../data/siteData';
import { OrderConfigurator } from '../components/OrderConfigurator';

interface ContactPageProps {
  initialServiceId?: string;
  initialMode?: WritingMode;
  onNotify: (message: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialServiceId,
  initialMode,
  onNotify,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="animate-view-enter">
      {/* Header + Widescreen 12-Col Configurator & Direct Channels */}
      <section className="border-b border-[var(--t-border)] bg-transparent bg-subtle-grid pt-16 pb-20 sm:pt-20">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-xs font-medium text-[var(--t-accent)]">
              Start an SEO or Web Dev Project
            </p>
            <h1 className="mb-4 font-display text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[1.08] font-semibold tracking-tight text-[var(--t-text)]">
              Turn your website into a{' '}
              <span className="gradient-brand-text">faster ranking engine</span>
            </h1>
            <p className="max-w-[66ch] text-base leading-relaxed text-[var(--t-text-soft)] sm:text-lg">
              Configure your deliverable below or message directly on WhatsApp.
              You receive a clear technical roadmap, timeline, and fixed quote
              within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <OrderConfigurator
                key={`${initialServiceId ?? 'seo-blog'}-${initialMode ?? 'human'}`}
                initialServiceId={initialServiceId}
                initialMode={initialMode}
                onNotify={onNotify}
              />
            </div>

            <aside className="space-y-4 lg:col-span-4">
              <div className="overflow-hidden rounded-xl border border-[var(--t-border-strong)]">
                <HairlineFigure
                  Figure={Plot}
                  label="Interactive bar chart whose tabs lift under your pointer representing compounding growth"
                  caption="Compounding Growth Focus"
                  surface="surface"
                  intensity={0.62}
                  play
                />
              </div>

              <a
                href={`mailto:${BRAND.email}`}
                className="card-shimmer block rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6 transition-colors hover:border-[var(--t-accent)]/50"
              >
                <Mail className="mb-3 h-5 w-5 text-[var(--t-accent)]" aria-hidden="true" />
                <p className="mb-1 text-xs font-medium text-[var(--t-accent)]">
                  Direct Email
                </p>
                <p className="break-all text-sm font-semibold text-[var(--t-text)]">
                  {BRAND.email}
                </p>
                <p className="mt-1.5 text-xs text-[var(--t-text-muted)]">
                  Typical reply in under 3 hours.
                </p>
              </a>

              <a
                href={BRAND.whatsappBase}
                target="_blank"
                rel="noreferrer"
                className="card-shimmer block rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6 transition-colors hover:border-[var(--t-border-strong)]"
              >
                <MessageCircle
                  className="mb-3 h-5 w-5 text-[var(--t-text)]"
                  aria-hidden="true"
                />
                <p className="mb-1 text-xs font-medium text-[var(--t-text)]">
                  Instant WhatsApp
                </p>
                <p className="font-mono text-sm font-semibold text-[var(--t-text)]">
                  {BRAND.phoneDisplay}
                </p>
                <p className="mt-1.5 text-xs text-[var(--t-text-muted)]">
                  Direct chat & quick project scoping calls.
                </p>
              </a>

              <div className="rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6">
                <Globe className="mb-3 h-5 w-5 text-[var(--t-accent)]" aria-hidden="true" />
                <p className="mb-1 text-xs font-medium text-[var(--t-accent)]">
                  Global Delivery
                </p>
                <p className="text-sm font-semibold text-[var(--t-text)]">
                  {BRAND.location} (GMT+5)
                </p>
                <p className="mt-1.5 text-xs text-[var(--t-text-muted)]">
                  Seamless overlap with US, UK, UAE & Australian teams.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Interactive 2-Col FAQ Accordion */}
      <section className="bg-transparent py-20">
        <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--t-text)]">
              Everything you should know before ordering
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {GENERAL_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] self-start"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-[var(--t-text)] transition-colors hover:bg-[var(--t-hover-tint)]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--t-accent)] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--t-border)] px-6 py-4 text-sm leading-relaxed text-[var(--t-text-soft)]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
