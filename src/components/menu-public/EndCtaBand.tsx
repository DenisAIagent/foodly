import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import type { MenuDict } from './dictionary';

interface EndCtaBandProps {
  readonly dict: MenuDict;
}

/**
 * Editorial CTA band on forest-deep background. Big headline, primary
 * CTA pill (orange) + secondary ghost CTA toward FAQ.
 *
 * Bottom padding includes extra room so the sticky CTA never visually
 * collides with the band content.
 */
export function EndCtaBand({ dict }: EndCtaBandProps) {
  return (
    <section
      aria-labelledby="menu-end-cta"
      className={cn(
        'relative isolate overflow-hidden',
        'bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)]',
      )}
    >
      {/* Atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255,107,53,0.22), rgba(255,107,53,0))',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-16 h-[20rem] w-[20rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(155,181,163,0.16), rgba(155,181,163,0))',
        }}
      />

      <div className="container-edge relative mx-auto grid max-w-[1200px] grid-cols-12 gap-x-6 gap-y-8 py-24 lg:py-32">
        <div className="col-span-12 lg:col-span-8">
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.18em] text-[color:var(--color-cream)]/65">
            {dict.endCta.eyebrow}
          </p>
          <h2
            id="menu-end-cta"
            className={cn(
              'mt-3 max-w-[18ch] text-balance text-[length:var(--text-display)]',
              'text-[color:var(--color-cream)]',
            )}
          >
            {dict.endCta.title}
          </h2>
          <p className="mt-5 max-w-xl text-[length:var(--text-base)] text-[color:var(--color-cream)]/75">
            {dict.endCta.body}
          </p>
        </div>

        <div
          className={cn(
            'col-span-12 flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:justify-end',
          )}
        >
          <Link
            href="/onboarding/plan"
            className={cn(
              'inline-flex items-center gap-2 rounded-[var(--radius-pill)]',
              'bg-[color:var(--color-sport-orange)] px-7 py-3.5',
              'text-[0.9375rem] font-medium text-white',
              'transition-[transform,box-shadow,background-color] duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]',
              'hover:-translate-y-0.5 hover:bg-[color:var(--color-sport-orange-hot)]',
              'hover:shadow-[var(--shadow-glow-orange)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-forest-deep)]',
              'group/primary',
            )}
          >
            <span>{dict.endCta.primary}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] group-hover/primary:-translate-y-0.5 group-hover/primary:translate-x-0.5"
              aria-hidden
            />
          </Link>
          <Link
            href="/faq"
            className={cn(
              'inline-flex items-center gap-2 rounded-[var(--radius-pill)]',
              'border border-[color:var(--color-cream)]/20 bg-transparent px-6 py-3',
              'text-[0.875rem] text-[color:var(--color-cream)]/85',
              'transition-[background-color,border-color,color] duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]',
              'hover:border-[color:var(--color-cream)]/45 hover:text-[color:var(--color-cream)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-forest-deep)]',
              'group/secondary',
            )}
          >
            <span>{dict.endCta.secondary}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] group-hover/secondary:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
