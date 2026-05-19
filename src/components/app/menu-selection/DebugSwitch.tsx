'use client';

import { cn } from '@/lib/utils';
import type { DayMode } from './use-day-mode';
import type { MenuDict } from './menu-i18n';

interface DebugSwitchProps {
  readonly current: DayMode;
  readonly onSwitch: (next: DayMode) => void;
  readonly dict: MenuDict;
}

export function DebugSwitch({ current, onSwitch, dict }: DebugSwitchProps) {
  const modes: ReadonlyArray<{ value: DayMode; label: string }> = [
    { value: 'open', label: dict.debug_open },
    { value: 'preview', label: dict.debug_preview },
    { value: 'locked', label: dict.debug_locked },
    { value: 'consuming', label: dict.debug_consuming },
  ];

  return (
    <div
      role="region"
      aria-label={dict.debug_label}
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 rounded-[var(--radius-md)] border border-dashed border-[color:var(--color-sport-orange)] bg-[color:var(--color-paper)]/95 p-3 shadow-[var(--shadow-elevated)] backdrop-blur"
    >
      <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-[color:var(--color-sport-orange-hot)]">
        {dict.debug_label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {modes.map((mode) => (
          <button
            key={mode.value}
            type="button"
            onClick={() => onSwitch(mode.value)}
            aria-pressed={current === mode.value}
            className={cn(
              'rounded-[var(--radius-pill)] px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors',
              current === mode.value
                ? 'bg-[color:var(--color-sport-orange)] text-white'
                : 'bg-[color:var(--color-cream)] text-[color:var(--color-ash)] hover:bg-[color:var(--color-forest)]/10',
            )}
          >
            {mode.label}
          </button>
        ))}
      </div>
    </div>
  );
}
