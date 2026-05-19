import { Check } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Reveal } from './Reveal';
import type { LandingCopy } from './dict';

interface PlansProps {
  copy: LandingCopy;
}

interface PlanCardData {
  label: string;
  price: string;
  per: string;
  hint: string;
  features: string[];
  highlight: boolean;
  badge?: string;
}

export function Plans({ copy }: PlansProps) {
  const plans: PlanCardData[] = [
    {
      label: copy.plans_monthly_label,
      price: copy.plans_monthly_price,
      per: copy.plans_monthly_per,
      hint: copy.plans_monthly_hint,
      features: [
        copy.plans_monthly_feature_1,
        copy.plans_monthly_feature_2,
        copy.plans_monthly_feature_3,
      ],
      highlight: false,
    },
    {
      label: copy.plans_annual_label,
      price: copy.plans_annual_price,
      per: copy.plans_annual_per,
      hint: copy.plans_annual_hint,
      features: [
        copy.plans_annual_feature_1,
        copy.plans_annual_feature_2,
        copy.plans_annual_feature_3,
        copy.plans_annual_feature_4,
      ],
      highlight: true,
      badge: copy.plans_annual_badge,
    },
  ];

  return (
    <section
      aria-labelledby="plans-heading"
      className="section-y bg-[color:var(--color-cream)]"
    >
      <div className="container-edge mx-auto max-w-[1320px]">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="eyebrow">{copy.plans_eyebrow}</span>
          <h2
            id="plans-heading"
            className="text-balance text-[color:var(--color-forest-deep)]"
            style={{ fontSize: 'var(--text-display)' }}
          >
            {copy.plans_title}
          </h2>
          <p
            className="max-w-md text-[color:var(--color-ash)]"
            style={{ fontSize: 'clamp(1rem, 0.95rem + 0.3vw, 1.125rem)' }}
          >
            {copy.plans_sub}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {plans.map((plan, i) => (
            <Reveal as="article" key={plan.label} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] p-8 md:p-10 ${
                  plan.highlight
                    ? 'bg-[color:var(--color-forest)] text-[color:var(--color-cream)] shadow-[var(--shadow-elevated)]'
                    : 'border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] text-[color:var(--color-forest-deep)] shadow-[var(--shadow-soft)]'
                }`}
              >
                {plan.highlight ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[color:var(--color-sport-orange)]/15 blur-3xl"
                  />
                ) : null}

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className={`font-mono text-[0.7rem] uppercase tracking-[0.18em] ${
                        plan.highlight
                          ? 'text-[color:var(--color-cream)]/70'
                          : 'text-[color:var(--color-stone)]'
                      }`}
                    >
                      {plan.label}
                    </p>
                  </div>
                  {plan.badge ? (
                    <span className="rounded-[var(--radius-pill)] bg-[color:var(--color-sport-orange)] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white">
                      {plan.badge}
                    </span>
                  ) : null}
                </div>

                <div className="mt-8 flex items-end gap-2">
                  <span
                    className="font-[family-name:var(--font-display)] font-semibold leading-none tracking-[-0.04em]"
                    style={{ fontSize: 'clamp(3.5rem, 2rem + 5vw, 6rem)' }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`pb-2 text-[0.95rem] ${
                      plan.highlight
                        ? 'text-[color:var(--color-cream)]/75'
                        : 'text-[color:var(--color-ash)]'
                    }`}
                  >
                    {plan.per}
                  </span>
                </div>
                <p
                  className={`mt-2 text-[0.875rem] ${
                    plan.highlight
                      ? 'text-[color:var(--color-cream)]/65'
                      : 'text-[color:var(--color-stone)]'
                  }`}
                >
                  {plan.hint}
                </p>

                <ul className="mt-8 flex flex-col gap-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-[0.95rem]">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          plan.highlight
                            ? 'bg-[color:var(--color-sport-orange)]/15 text-[color:var(--color-sport-orange)]'
                            : 'bg-[color:var(--color-sage)]/30 text-[color:var(--color-forest)]'
                        }`}
                      >
                        <Check
                          aria-hidden="true"
                          className="h-3 w-3"
                          strokeWidth={2.5}
                        />
                      </span>
                      <span
                        className={
                          plan.highlight
                            ? 'text-[color:var(--color-cream)]/90'
                            : 'text-[color:var(--color-ash)]'
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 pt-2">
                  <Button
                    asChild
                    size="lg"
                    variant={plan.highlight ? 'primary' : 'forest'}
                    className="w-full"
                  >
                    <Link href="/onboarding/plan">{copy.plans_cta}</Link>
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
