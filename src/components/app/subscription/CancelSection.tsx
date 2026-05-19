'use client';

import { Button } from '@/components/ui/button';
import type { SubscriptionCopy } from './dict';
import type { SubscriptionState } from '@/lib/subscription-state';

interface CancelSectionProps {
  readonly state: SubscriptionState;
  readonly copy: SubscriptionCopy;
  readonly onOpen: () => void;
}

/**
 * Discreet but findable cancel section. No friction (PRD section 8 flow 4).
 */
export function CancelSection({ state, copy, onOpen }: CancelSectionProps) {
  const disabled = state.status === 'cancelled';
  return (
    <section
      aria-labelledby="cancel-title"
      className="rounded-[var(--radius-lg)] border border-dashed border-[color:var(--color-forest)]/15 bg-transparent p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h3
            id="cancel-title"
            className="font-display text-base font-semibold leading-tight text-[color:var(--color-espresso)]"
          >
            {copy.cancel.heading}
          </h3>
          <p className="max-w-prose text-sm text-[color:var(--color-stone)]">
            {disabled ? copy.cancel.disabledAlreadyCancelled : copy.cancel.intro}
          </p>
        </div>
        <Button
          variant="link"
          onClick={onOpen}
          disabled={disabled}
          className="self-start text-sm text-[color:var(--color-stone)] underline hover:text-[color:var(--color-espresso)] sm:self-auto"
        >
          {copy.cancel.trigger}
        </Button>
      </div>
    </section>
  );
}
