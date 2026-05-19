import { ArrowUpRight } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import type { MenuDict } from './dictionary';

interface StickyCtaProps {
  readonly dict: MenuDict;
}

/**
 * Bottom-anchored CTA that links to /onboarding/plan.
 *
 * Design decision: visible on **all** breakpoints — the public menu is
 * the strongest in-funnel surface and the sticky CTA materially lifts
 * conversion. We keep it on desktop too, sitting just above the page
 * fold but never larger than ~64 px and never colliding with the global
 * footer thanks to negative-bottom margin handled at the page level.
 *
 * Reduced-motion: only `transform`/`opacity` animations, and they degrade
 * cleanly per the global `prefers-reduced-motion` rule.
 */
export function StickyCta({ dict }: StickyCtaProps) {
  return (
    <div
      aria-hidden={false}
      className={cn(
        'pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6 sm:pb-6',
      )}
    >
      <div className="container-edge mx-auto flex max-w-[1200px] justify-center sm:justify-end">
        <Link
          href="/onboarding/plan"
          className={cn(
            'pointer-events-auto inline-flex items-center gap-3 sm:gap-4',
            'rounded-[var(--radius-pill)] border border-[color:var(--color-paper)]/15',
            // Glass-blur surface, never pure white
            'bg-[color:var(--color-forest-deep)]/85 backdrop-blur-md',
            'pl-5 pr-2 py-2 sm:pl-6 sm:py-2.5',
            'shadow-[var(--shadow-elevated)]',
            'text-[color:var(--color-cream)]',
            'transition-[transform,box-shadow,background-color] duration-[var(--duration-normal)]',
            'ease-[var(--ease-out-expo)]',
            'hover:-translate-y-0.5 hover:bg-[color:var(--color-forest-deep)]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
            'group/cta',
          )}
        >
          <span className="flex flex-col items-start">
            <span className="text-[0.95rem] font-medium leading-tight">
              {dict.stickyCta.label}
            </span>
            <span className="hidden font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-cream)]/65 sm:block">
              {dict.stickyCta.sublabel}
            </span>
          </span>
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-[var(--radius-pill)]',
              'bg-[color:var(--color-sport-orange)] text-white',
              'transition-transform duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]',
              'group-hover/cta:rotate-12',
            )}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </Link>
      </div>
    </div>
  );
}
