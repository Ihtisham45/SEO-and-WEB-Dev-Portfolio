import React, { useState } from 'react';
import type { HairlineProps } from '@lucasmarkes/hairline/react';

type HairlineComp = React.ForwardRefExoticComponent<
  HairlineProps & React.RefAttributes<HTMLDivElement>
>;

interface HairlineFigureProps {
  Figure: HairlineComp;
  label: string;
  caption?: string;
  surface?: 'bg' | 'surface' | 'deep';
  intensity?: number;
  play?: boolean;
  showReadout?: boolean;
  compact?: boolean;
  className?: string;
}

const SURFACE_CLASS: Record<'bg' | 'surface' | 'deep', string> = {
  bg: 'hairline-on-bg bg-[var(--t-bg)]',
  surface: 'hairline-on-surface bg-[var(--t-surface)]',
  deep: 'hairline-on-deep bg-[var(--t-surface-deep)]',
};

export const HairlineFigure: React.FC<HairlineFigureProps> = ({
  Figure,
  label,
  caption,
  surface = 'surface',
  intensity = 0.6,
  play = true,
  showReadout = true,
  compact = false,
  className = '',
}) => {
  const [readout, setReadout] = useState<string>('');

  return (
    <div className={`relative flex flex-col justify-between overflow-hidden ${SURFACE_CLASS[surface]} ${className}`}>
      <div className={compact ? 'mx-auto w-full max-w-[235px] py-2' : 'w-full'}>
        <Figure
          theme="dark"
          intensity={intensity}
          play={play}
          label={label}
          onRead={showReadout ? setReadout : undefined}
          className="w-full"
        />
      </div>
      {(caption || (showReadout && readout)) && (
        <div className="flex items-center justify-between gap-3 border-t border-[var(--t-border)] px-3.5 py-2 font-mono text-[11px] tabular-nums text-[var(--t-text-muted)]">
          <span className="truncate">{caption ?? label}</span>
          {showReadout && readout && (
            <span className="shrink-0 text-[var(--t-accent)]">{readout}</span>
          )}
        </div>
      )}
    </div>
  );
};
