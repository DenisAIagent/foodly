'use client';

import { ArrowRight, Pencil, Sparkles } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { SubscriptionCopy } from './dict';
import type { SubscriptionState } from '@/lib/subscription-state';
import { CardBrandIcon } from './CardBrandIcon';

interface CurrentPlanCardProps {
  readonly state: SubscriptionState;
  readonly copy: SubscriptionCopy;
  readonly onChangePlan: () => void;
}

function brandLabel(brand: SubscriptionState['cardBrand']): string {
  if (brand === 'visa') return 'Visa';
  if (brand === 'mastercard') return 'Mastercard';
  return 'Amex';
}

export function CurrentPlanCard({ state, copy, onChangePlan }: CurrentPlanCardProps) {
  const planName =
    state.plan === 'annual' ? copy.current.planAnnual : copy.current.planMonthly;
  const badgeText =
    state.plan === 'annual' ? copy.current.badgeAnnual : copy.current.badgeMonthly;
  const statusLabel =
    state.status === 'paused'
      ? copy.current.statusPaused
      : state.status === 'cancelled'
        ? copy.current.statusCancelled
        : copy.current.statusActive;
  const statusDot =
    state.status === 'paused'
      ? 'bg-[color:var(--color-warning)]'
      : state.status === 'cancelled'
        ? 'bg-[color:var(--color-stone)]'
        : 'bg-[color:var(--color-success)]';

  return (
    <section
      aria-labelledby="current-plan-title"
      className="relative overflow-hidden rounded-[var(--radius-lg)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)] shadow-[var(--shadow-elevated)]"
    >
      {/* Editorial corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[color:var(--color-sport-orange)]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-[color:var(--color-sage)]/15 blur-3xl"
      />

      <div className="relative grid gap-8 p-6 sm:p-8 md:grid-cols-[1.4fr_1fr] md:gap-12 md:p-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow text-[color:var(--color-cream)]/65">
              {copy.current.title}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-cream)]/12 px-2.5 py-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[color:var(--color-cream)]/85">
              <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
              {statusLabel}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h2
              id="current-plan-title"
              className="font-display text-[clamp(1.75rem,1.1rem+2vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.01em]"
            >
              {planName}
            </h2>
            <div>
              <Badge
                variant={state.plan === 'annual' ? 'accent' : 'sage'}
                className="border-transparent bg-[color:var(--color-cream)]/12 text-[color:var(--color-cream)]"
              >
                {state.plan === 'annual' ? (
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                ) : null}
                {badgeText}
              </Badge>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.14em] text-[color:var(--color-cream)]/55">
              {copy.current.nextBillingLabel}
            </span>
            <p className="flex items-baseline gap-3 font-mono text-[1.0625rem] text-[color:var(--color-cream)]">
              <span>{copy.formats.date(state.nextBillingDate)}</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[color:var(--color-cream)]/35"
              />
              <span className="font-semibold">
                {copy.formats.currency(state.nextBillingAmount)}
              </span>
            </p>
          </div>

          <Button
            variant="outline"
            onClick={onChangePlan}
            disabled={state.status === 'cancelled'}
            className="w-fit border-[color:var(--color-cream)]/30 bg-transparent text-[color:var(--color-cream)] hover:border-[color:var(--color-cream)]/60 hover:bg-[color:var(--color-cream)]/[0.08] hover:text-[color:var(--color-cream)]"
          >
            {copy.current.changePlan}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-[color:var(--color-cream)]/15 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.14em] text-[color:var(--color-cream)]/55">
              {copy.current.methodLabel}
            </span>
            <div className="flex items-center gap-3">
              <CardBrandIcon brand={state.cardBrand} />
              <span className="font-mono text-sm text-[color:var(--color-cream)]/90">
                {brandLabel(state.cardBrand)} •••• {state.cardLast4}
              </span>
            </div>
            <Link
              href="/app/payment"
              className="group inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[color:var(--color-cream)]/80 underline-offset-4 transition-colors hover:text-[color:var(--color-cream)] hover:underline"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.current.methodEdit}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
