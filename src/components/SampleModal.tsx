import React, { useEffect } from 'react';
import { ArrowUpRight, Download, Mail, X } from 'lucide-react';
import { BRAND, SampleDoc } from '../data/siteData';

interface SampleModalProps {
  sample: SampleDoc | null;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export const SampleModal: React.FC<SampleModalProps> = ({
  sample,
  onClose,
  onNotify,
}) => {
  useEffect(() => {
    if (!sample) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sample, onClose]);

  if (!sample) return null;

  const handleDownloadSummary = () => {
    const content = [
      `# ${sample.title}`,
      `Category: ${sample.category}`,
      `Scope: ${sample.wordCount}`,
      `Target Search Intent: ${sample.targetIntent}`,
      '',
      sample.summary,
      '',
      '## Document Outline',
      ...sample.outline.map((item, i) => `${i + 1}. ${item}`),
      '',
      '## Editorial Excerpt',
      ...sample.excerpt,
      '',
      `Request full original DOCX (${sample.fileName}): ${BRAND.email}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sample.id}-summary.md`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded brief summary for ${sample.title}.`);
  };

  const requestEmailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Request Full Sample: ${sample.title}`,
  )}&body=${encodeURIComponent(
    `Hi ${BRAND.name},\n\nCould you please share the full ${sample.format} sample for "${sample.title}" (${sample.fileName})?\n\nThanks!`,
  )}`;

  const requestWhatsappHref = `${BRAND.whatsappBase}?text=${encodeURIComponent(
    `Hi Muhammad, please share the full ${sample.format} sample for "${sample.title}".`,
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--t-border)] bg-[var(--t-surface)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sample reader"
          className="absolute top-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--t-border)] text-[var(--t-text-soft)] transition-colors hover:border-[var(--t-border-strong)] hover:text-[var(--t-text)]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
          {sample.category} · {sample.wordCount} · {sample.targetIntent}
        </p>
        <h3
          id="sample-modal-title"
          className="mb-3 pr-12 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl"
        >
          {sample.title}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-[var(--t-text-soft)]">
          {sample.summary}
        </p>

        <div className="mb-6 border-t border-[var(--t-border)] pt-5">
          <h4 className="mb-3 text-sm font-semibold text-[var(--t-text)]">
            Structure & Section Outline
          </h4>
          <ol className="space-y-2 text-sm text-[var(--t-text-soft)]">
            {sample.outline.map((item, idx) => (
              <li key={item} className="flex gap-3">
                <span className="font-mono text-xs tabular-nums text-[var(--t-text)]">
                  0{idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mb-6 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-5">
          <p className="mb-3 text-xs font-medium text-[var(--t-text-muted)]">
            Editorial Excerpt Preview
          </p>
          <div className="space-y-3 text-sm leading-relaxed text-[var(--t-text-soft)]">
            {sample.excerpt.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-[var(--t-border)] pt-5">
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Summary</span>
          </button>

          <a
            href={requestEmailHref}
            onClick={() => onNotify(`Opening email to request full ${sample.format}.`)}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--t-border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--t-text)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Request Full {sample.format}</span>
          </a>

          <a
            href={requestWhatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--t-border)] px-4 py-2.5 text-sm font-medium text-[var(--t-text-soft)] transition-colors hover:border-[var(--t-border-strong)] hover:text-[var(--t-text)]"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
