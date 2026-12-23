import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { ServiceItem } from '../data/siteData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOrder: (serviceId: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onOrder,
}) => {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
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
          aria-label="Close service details"
          className="absolute top-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--t-border)] text-[var(--t-text-soft)] transition-colors hover:border-[var(--t-border-strong)] hover:text-[var(--t-text)]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="mb-2 text-xs font-medium text-[var(--t-accent)]">
          {service.index}. {service.category} · {service.turnaround}
        </p>
        <h3
          id="service-modal-title"
          className="mb-4 pr-12 font-display text-2xl font-semibold text-[var(--t-text)] sm:text-3xl"
        >
          {service.title}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-[var(--t-text-soft)] sm:text-base">
          {service.fullDesc}
        </p>

        <div className="mb-6 border-t border-[var(--t-border)] pt-5">
          <h4 className="mb-3 text-sm font-semibold text-[var(--t-text)]">
            Included Deliverables
          </h4>
          <ul className="space-y-2.5 text-sm text-[var(--t-text-soft)]">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--t-accent)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6 rounded-lg border border-[var(--t-border)] bg-[var(--t-surface-deep)] p-4">
          <p className="mb-1 text-xs font-medium text-[var(--t-text-muted)]">
            Execution Workflow
          </p>
          <p className="text-sm text-[var(--t-text-soft)]">{service.process}</p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--t-border)] pt-5 sm:flex-row sm:items-center">
          <div>
            <span className="block text-xs text-[var(--t-text-muted)]">Pricing Guide</span>
            <span className="text-sm font-medium text-[var(--t-accent)]">
              {service.pricingLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onOrder(service.id)}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--t-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--t-on-accent)] transition-colors hover:bg-[var(--t-accent-hover)] sm:w-auto"
          >
            <span>Configure This Service</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
