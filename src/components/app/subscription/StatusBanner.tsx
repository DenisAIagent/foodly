'use client';

import { CirclePause, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SubscriptionCopy } from './dict';
import type { SubscriptionState } from '@/lib/subscription-state';

interface StatusBannerProps {
  readonly state: SubscriptionState;
  readonly copy: SubscriptionCopy;
  readonly onResume: () => void;
  readonly onResubscribe: () => void;
}

/**
 * Top-of-page banner for paused / cancelled states.
 * Active state shows nothing here — the current-plan card carries the story.
 */
export function StatusBanner({ state, copy, onResume, onResubscribe }: StatusBannerProps) {
  if (state.status === 'paused' && state.pauseUntil) {
    return (
      <aside
        role="status"
        aria-live="polite"
        className="rounded-[var(--radius-lg)] border border-[color:var(--color-sage)]/50 bg-[color:var(--color-sage)]/15 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-forest)]/12 text-[color:var(--color-forest-deep)]"
            >
              <CirclePause className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-[1.0625rem] font-semibold text-[color:var(--color-forest-deep)]">
                {copy.banners.pausedTitle}
              </p>
              <p className="text-sm text-[color:var(--color-ash)]">
                {copy.banners.pausedBody.replace(
                  '{date}',
                  copy.formats.date(state.pauseUntil),
                )}
              </p>
            </div>
          </div>
          <Button variant="forest" size="sm" onClick={onResume}>
            {copy.banners.resumeNow}
          </Button>
        </div>
      </aside>
    );
  }

  if (state.status === 'cancelled' && state.cancelEffectiveDate) {
    return (
      <aside
        role="status"
        aria-live="polite"
        className="rounded-[var(--radius-lg)] border border-[color:var(--color-terracotta)]/30 bg-[color:var(--color-apricot)]/30 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-terracotta)]/18 text-[color:var(--color-terracotta)]"
            >
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-[1.0625rem] font-semibold text-[color:var(--color-forest-deep)]">
                {copy.banners.cancelledTitle}
              </p>
              <p className="text-sm text-[color:var(--color-ash)]">
                {copy.banners.cancelledBody.replace(
                  '{date}',
                  copy.formats.date(state.cancelEffectiveDate),
                )}
              </p>
            </div>
          </div>
          <Button variant="primary" size="sm" onClick={onResubscribe}>
            {copy.banners.resubscribe}
          </Button>
        </div>
      </aside>
    );
  }

  return null;
}
