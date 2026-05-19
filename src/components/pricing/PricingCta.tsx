import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import type { PricingCopy } from './dict';

interface PricingCtaProps {
  copy: PricingCopy['cta'];
}

/**
 * Forest band closer. Two CTAs: primary leads to FAQ (sales objection),
 * secondary leads to contact. Soft orange glow on the corner replaces the
 * generic centered headline / hero blob pattern.
 */
export function PricingCta({ copy }: PricingCtaProps) {
  return (
    <section
      aria-labelledby="pricing-cta-heading"
      className="relative isolate overflow-hidden bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)]"
    >
      {/* Ambient orange glow — corner placement, not centered */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-72 w-72 rounded-full bg-[color:var(--color-sport-orange)]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-48 w-48 rounded-full bg-[color:var(--color-forest)]/40 blur-3xl"
      />

      <div className="container-edge mx-auto grid max-w-6xl grid-cols-1 items-end gap-10 py-20 sm:py-28 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow mb-4 text-[color:var(--color-sport-orange)]">
            {copy.eyebrow}
          </p>
          <h2
            id="pricing-cta-heading"
            className="text-[length:var(--text-display)] font-semibold tracking-tight text-[color:var(--color-cream)] text-balance"
          >
            {copy.heading}
          </h2>
          <p className="mt-5 max-w-md text-[color:var(--color-cream)]/70">
            {copy.subheading}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
          <Link
            href="/faq"
            className={cn(
              'group/cta inline-flex h-14 items-center justify-center gap-2 rounded-[var(--radius-pill)] px-8',
              'bg-[color:var(--color-sport-orange)] text-base font-medium text-white',
              'transition-[transform,box-shadow,background-color] duration-150 ease-[var(--ease-out-expo)]',
              'hover:bg-[color:var(--color-sport-orange-hot)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-orange)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-forest-deep)]',
            )}
          >
            <span>{copy.primary}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            />
          </Link>

          <Link
            href="/contact"
            className={cn(
              'group/cta inline-flex h-14 items-center justify-center gap-2 rounded-[var(--radius-pill)] px-8',
              'border border-[color:var(--color-cream)]/25 bg-transparent text-base font-medium text-[color:var(--color-cream)]',
              'transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out-expo)]',
              'hover:border-[color:var(--color-cream)]/60 hover:-translate-y-0.5 hover:bg-[color:var(--color-cream)]/[0.04]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-forest-deep)]',
            )}
          >
            <span>{copy.secondary}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
