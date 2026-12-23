import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-4 bottom-4 z-[150] flex max-w-sm items-center gap-3 rounded-lg border border-[var(--t-border-strong)] bg-[var(--t-surface)] px-4 py-3 text-sm text-[var(--t-text)] shadow-xl sm:left-6 sm:bottom-6"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--t-accent)]" aria-hidden="true" />
      <span className="leading-snug">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 cursor-pointer rounded p-1 text-[var(--t-text-muted)] transition-colors hover:text-[var(--t-text)]"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
