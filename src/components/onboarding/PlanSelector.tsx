'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useRouter } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  readPlan,
  writePlan,
  type PlanId,
} from '@/lib/onboarding-storage';

interface PlanCardProps {
  id: PlanId;
  label: string;
  price: string;
  per: string;
  hint: string;
  features: ReadonlyArray<string>;
  badge?: string;
  highlight: boolean;
  selected: boolean;
  onSelect: (id: PlanId) => void;
  selectedLabel: string;
  selectLabel: string;
}

function PlanCard({
  id,
  label,
  price,
  per,
  hint,
  features,
  badge,
  highlight,
  selected,
  onSelect,
  selectedLabel,
  selectLabel,
}: PlanCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-pressed={selected}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] p-7 text-left transition-[transform,box-shadow,border-color] duration-300 sm:p-8',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
        highlight
          ? 'bg-[color:var(--color-forest)] text-[color:var(--color-cream)]'
          : 'border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] text-[color:var(--color-forest-deep)]',
        selected
          ? highlight
            ? 'shadow-[var(--shadow-elevated)] ring-2 ring-[color:var(--color-sport-orange)]'
            : 'border-[color:var(--color-sport-orange)] shadow-[var(--shadow-elevated)] ring-2 ring-[color:var(--color-sport-orange)]'
          : 'hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]',
      )}
    >
      {highlight ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[color:var(--color-sport-orange)]/15 blur-3xl"
        />
      ) : null}

      <div className="flex items-start justify-between gap-3">
        <p
          className={cn(
            'font-mono text-[0.7rem] uppercase tracking-[0.18em]',
            highlight
              ? 'text-[color:var(--color-cream)]/70'
              : 'text-[color:var(--color-stone)]',
          )}
        >
          {label}
        </p>
        {badge ? (
          <span className="rounded-[var(--radius-pill)] bg-[color:var(--color-sport-orange)] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="mt-6 flex items-end gap-2">
        <span
          className="font-[family-name:var(--font-display)] font-semibold leading-none tracking-[-0.04em]"
          style={{ fontSize: 'clamp(2.75rem, 1.5rem + 4vw, 4.5rem)' }}
        >
          {price}
        </span>
        <span
          className={cn(
            'pb-2 text-[0.95rem]',
            highlight
              ? 'text-[color:var(--color-cream)]/75'
              : 'text-[color:var(--color-ash)]',
          )}
        >
          {per}
        </span>
      </div>
      <p
        className={cn(
          'mt-2 text-[0.875rem]',
          highlight
            ? 'text-[color:var(--color-cream)]/65'
            : 'text-[color:var(--color-stone)]',
        )}
      >
        {hint}
      </p>

      <ul className="mt-6 flex flex-col gap-2.5">
        {features.map((feat) => (
          <li key={feat} className="flex items-start gap-3 text-[0.9rem]">
            <span
              className={cn(
                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                highlight
                  ? 'bg-[color:var(--color-sport-orange)]/15 text-[color:var(--color-sport-orange)]'
                  : 'bg-[color:var(--color-sage)]/30 text-[color:var(--color-forest)]',
              )}
            >
              <Check aria-hidden="true" className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span
              className={cn(
                highlight
                  ? 'text-[color:var(--color-cream)]/90'
                  : 'text-[color:var(--color-ash)]',
              )}
            >
              {feat}
            </span>
          </li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className={cn(
          'mt-7 inline-flex items-center gap-2 self-start rounded-[var(--radius-pill)] px-3 py-1.5 text-xs font-medium font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] transition-colors',
          selected
            ? 'bg-[color:var(--color-sport-orange)] text-white'
            : highlight
              ? 'bg-[color:var(--color-cream)]/10 text-[color:var(--color-cream)]/70'
              : 'bg-[color:var(--color-forest)]/[0.06] text-[color:var(--color-stone)]',
        )}
      >
        {selected ? (
          <>
            <Check className="h-3 w-3" strokeWidth={3} />
            {selectedLabel}
          </>
        ) : (
          selectLabel
        )}
      </div>
    </button>
  );
}

export function PlanSelector() {
  const t = useTranslations('onboarding');
  const router = useRouter();
  // Default to annual; load persisted value once hydrated.
  const [plan, setPlan] = useState<PlanId>('annual');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPlan(readPlan());
    setHydrated(true);
  }, []);

  const handleSelect = (id: PlanId) => {
    setPlan(id);
    writePlan(id);
  };

  const handleContinue = () => {
    // Make sure the user's choice (even default) is persisted before continuing.
    writePlan(plan);
    router.push('/onboarding/address');
  };

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <span className="eyebrow">{t('step_plan')}</span>
        <h1
          className="text-balance"
          style={{ fontSize: 'var(--text-h1)' }}
        >
          {t('plan_title')}
        </h1>
        <p className="max-w-md text-[color:var(--color-ash)]">{t('plan_subtitle')}</p>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: hydrated ? 1 : 0, y: hydrated ? 0 : 12 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
      >
        <PlanCard
          id="monthly"
          label={t('plan_monthly_label')}
          price={t('plan_monthly_price')}
          per={t('plan_monthly_per')}
          hint={t('plan_monthly_hint')}
          features={[
            t('plan_monthly_feature_1'),
            t('plan_monthly_feature_2'),
            t('plan_monthly_feature_3'),
          ]}
          highlight={false}
          selected={plan === 'monthly'}
          onSelect={handleSelect}
          selectedLabel={t('plan_selected')}
          selectLabel={t('plan_select')}
        />
        <PlanCard
          id="annual"
          label={t('plan_annual_label')}
          price={t('plan_annual_price')}
          per={t('plan_annual_per')}
          hint={t('plan_annual_hint')}
          features={[
            t('plan_annual_feature_1'),
            t('plan_annual_feature_2'),
            t('plan_annual_feature_3'),
            t('plan_annual_feature_4'),
          ]}
          badge={t('plan_annual_badge')}
          highlight={true}
          selected={plan === 'annual'}
          onSelect={handleSelect}
          selectedLabel={t('plan_selected')}
          selectLabel={t('plan_select')}
        />
      </motion.div>

      <div className="sticky bottom-4 z-10 mt-4 flex justify-end sm:static sm:mt-2">
        <Button
          type="button"
          size="lg"
          variant="primary"
          onClick={handleContinue}
          className="w-full sm:w-auto"
        >
          {t('continue')}
        </Button>
      </div>
    </div>
  );
}
