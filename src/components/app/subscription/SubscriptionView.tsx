'use client';

import { useState } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/components/ui/toast';
import {
  addDaysIso,
  useSubscription,
  type SubscriptionPlan,
} from '@/lib/subscription-state';
import { CancelSection } from './CancelSection';
import { CancelTunnel } from './CancelTunnel';
import { ChangePlanDialog } from './ChangePlanDialog';
import { CurrentPlanCard } from './CurrentPlanCard';
import { PauseControls } from './PauseControls';
import { StatusBanner } from './StatusBanner';
import { getSubscriptionCopy, type SubscriptionCopy } from './dict';
import type { Locale } from '@/i18n/routing';

interface SubscriptionViewProps {
  readonly locale: Locale;
}

export function SubscriptionView({ locale }: SubscriptionViewProps) {
  const copy = getSubscriptionCopy(locale);
  const { state, update, reset } = useSubscription();
  const [changeOpen, setChangeOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  if (!state) {
    return <SubscriptionSkeleton />;
  }

  const handleChangePlan = (plan: SubscriptionPlan) => {
    if (plan === state.plan) {
      setChangeOpen(false);
      return;
    }
    update({
      plan,
      nextBillingAmount: plan === 'annual' ? 458 : 169,
    });
    setChangeOpen(false);
    toast.success(copy.changeDialog.toast);
  };

  const handlePauseThisWeek = () => {
    const pauseUntil = addDaysIso(new Date().toISOString(), 7);
    update({ status: 'paused', pauseUntil });
  };

  const handlePauseUntil = (iso: string) => {
    update({ status: 'paused', pauseUntil: iso });
  };

  const handleResume = () => {
    update({ status: 'active', pauseUntil: undefined });
    toast.success(copy.pause.resumedToast);
  };

  const handleResubscribe = () => {
    reset();
    toast.success(copy.banners.resubscribe);
  };

  const handleConfirmCancel = (payload: {
    reason: string;
    comment?: string;
    effectiveDate: string;
  }) => {
    update({
      status: 'cancelled',
      cancelEffectiveDate: payload.effectiveDate,
      cancelReason: payload.reason,
      cancelComment: payload.comment,
    });
    setCancelOpen(false);
    toast.success(copy.cancel.toast);
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <span className="eyebrow">{copy.page.eyebrow}</span>
        <h1 className="font-display text-[clamp(1.875rem,1.2rem+2.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.012em] text-[color:var(--color-forest-deep)]">
          {copy.page.heading}
        </h1>
        <p className="max-w-prose text-base text-[color:var(--color-ash)]">{copy.page.intro}</p>
      </header>

      <StatusBanner
        state={state}
        copy={copy}
        onResume={handleResume}
        onResubscribe={handleResubscribe}
      />

      <CurrentPlanCard
        state={state}
        copy={copy}
        onChangePlan={() => setChangeOpen(true)}
      />

      {state.status === 'paused' && state.pauseUntil ? (
        <ActivePauseBanner
          copy={copy}
          pauseUntil={state.pauseUntil}
          onResume={handleResume}
        />
      ) : (
        <PauseControls
          state={state}
          copy={copy}
          onPauseThisWeek={handlePauseThisWeek}
          onPauseUntil={handlePauseUntil}
        />
      )}

      <CancelSection state={state} copy={copy} onOpen={() => setCancelOpen(true)} />

      <ChangePlanDialog
        open={changeOpen}
        onOpenChange={setChangeOpen}
        currentPlan={state.plan}
        copy={copy}
        onConfirm={handleChangePlan}
      />

      <CancelTunnel
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        state={state}
        copy={copy}
        onConfirm={handleConfirmCancel}
      />
    </div>
  );
}

interface ActivePauseBannerProps {
  readonly copy: SubscriptionCopy;
  readonly pauseUntil: string;
  readonly onResume: () => void;
}

function ActivePauseBanner({ copy, pauseUntil, onResume }: ActivePauseBannerProps) {
  return (
    <section
      aria-labelledby="pause-active-title"
      className="rounded-[var(--radius-lg)] border border-[color:var(--color-sage)]/45 bg-[color:var(--color-sage)]/10 p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="eyebrow text-[color:var(--color-forest-deep)]/70">
            {copy.pause.title}
          </span>
          <h2
            id="pause-active-title"
            className="font-display text-[1.25rem] font-semibold leading-tight text-[color:var(--color-forest-deep)] sm:text-[1.5rem]"
          >
            {copy.pause.activeBanner.replace('{date}', copy.formats.date(pauseUntil))}
          </h2>
        </div>
        <button
          type="button"
          onClick={onResume}
          className="inline-flex items-center gap-2 self-start rounded-[var(--radius-pill)] bg-[color:var(--color-forest)] px-5 py-2.5 text-sm font-medium text-[color:var(--color-cream)] transition-colors hover:bg-[color:var(--color-forest-deep)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)] sm:self-auto"
        >
          {copy.pause.activeBannerCta}
        </button>
      </div>
    </section>
  );
}

function SubscriptionSkeleton() {
  return (
    <div className="flex flex-col gap-8" aria-busy="true" aria-live="polite">
      <div className="flex flex-col gap-3">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-4 w-96" />
      </div>
      <Skeleton className="h-56 w-full rounded-[var(--radius-lg)]" />
      <Skeleton className="h-40 w-full rounded-[var(--radius-lg)]" />
      <Skeleton className="h-24 w-full rounded-[var(--radius-lg)]" />
    </div>
  );
}
