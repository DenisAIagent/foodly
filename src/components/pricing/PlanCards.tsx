import { Check } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import type { PricingCopy, PricingPlan } from './dict';

interface PlanCardsProps {
  copy: PricingCopy['plans'];
}

/**
 * Two plan cards side by side (stack on mobile).
 * The Annual card is "elevated" — Forest border, shadow on hover lift, badge.
 * Monthly is the calm sibling. Both share the same bullet rhythm so the eye
 * can scan the diff in price, not in layout.
 */
export function PlanCards({ copy }: PlanCardsProps) {
  return (
    <section
      aria-label="Formules d'abonnement"
      className="container-edge mx-auto max-w-6xl pb-20 sm:pb-28"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        <PlanCard plan={copy.monthly} bulletsTitle={copy.bulletsTitle} />
        <PlanCard
          plan={copy.annual}
          bulletsTitle={copy.bulletsTitle}
          emphasized
        />
      </div>
    </section>
  );
}

interface PlanCardProps {
  plan: PricingPlan;
  bulletsTitle: string;
  emphasized?: boolean;
}

function PlanCard({ plan, bulletsTitle, emphasized = false }: PlanCardProps) {
  return (
    <article
      className={cn(
        'group relative flex flex-col rounded-[var(--radius-xl)] p-7 sm:p-9',
        'transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-out-expo)]',
        'hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]',
        emphasized
          ? [
              'border-2 border-[color:var(--color-forest)]',
              'bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)]',
            ]
          : [
              'border border-[color:var(--color-forest)]/15',
              'bg-[color:var(--color-cream)]',
            ],
      )}
    >
      {plan.badge ? (
        <span
          className={cn(
            'absolute -top-3 left-7 inline-flex items-center rounded-[var(--radius-pill)]',
            'bg-[color:var(--color-sport-orange)] px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white',
            'font-[family-name:var(--font-mono)] shadow-[var(--shadow-glow-orange)]',
          )}
        >
          {plan.badge}
        </span>
      ) : null}

      <header className="flex items-baseline justify-between gap-4">
        <h2 className="text-[length:var(--text-h2)] font-semibold tracking-tight">
          {plan.name}
        </h2>
        <span className="text-sm text-[color:var(--color-stone)]">
          {plan.tagline}
        </span>
      </header>

      <div className="mt-8 flex items-baseline gap-2">
        <span
          aria-hidden="true"
          className="font-[family-name:var(--font-mono)] text-[length:var(--text-h2)] font-medium leading-none text-[color:var(--color-forest)]"
        >
          €
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[length:var(--text-hero)] font-medium leading-[0.95] tracking-tight text-[color:var(--color-forest-deep)]">
          {plan.price}
        </span>
        <span className="ml-1 text-[color:var(--color-ash)] text-sm">
          {plan.priceSuffix}
        </span>
      </div>

      <p className="mt-3 text-sm text-[color:var(--color-stone)]">
        {plan.billingNote}
      </p>

      {plan.savings ? (
        <p
          className={cn(
            'mt-4 inline-flex w-fit items-center rounded-[var(--radius-pill)]',
            'bg-[color:var(--color-sport-orange)]/10 px-3 py-1.5',
            'text-sm font-medium text-[color:var(--color-sport-orange-hot)]',
          )}
        >
          {plan.savings}
        </p>
      ) : null}

      <hr
        aria-hidden="true"
        className="my-8 border-0 border-t border-[color:var(--color-forest)]/10"
      />

      <p className="eyebrow mb-4">{bulletsTitle}</p>
      <ul className="flex flex-col gap-3">
        {plan.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3 text-[0.9375rem]">
            <Check
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--color-forest)]"
              strokeWidth={2.25}
            />
            <span className="text-[color:var(--color-espresso)]">{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex-1" />

      <Link
        href="/onboarding/plan"
        className={cn(
          'inline-flex h-14 w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-8',
          'bg-[color:var(--color-sport-orange)] text-base font-medium text-white',
          'transition-[transform,box-shadow,background-color] duration-150 ease-[var(--ease-out-expo)]',
          'hover:bg-[color:var(--color-sport-orange-hot)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-orange)]',
          'active:translate-y-0 active:shadow-[var(--shadow-soft)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
        )}
      >
        {plan.cta}
      </Link>
    </article>
  );
}
