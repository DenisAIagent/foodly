import { cn } from '@/lib/utils';
import { Link } from '@/i18n/routing';
import type { OrderDict, OrderStatusStep } from './dictionary';
import { STEP_ORDER } from './dictionary';

interface DebugStatusToggleProps {
  readonly dict: OrderDict;
  readonly current: OrderStatusStep;
}

/**
 * Demo-only toggle that lets reviewers swap timeline states.
 * Only rendered when `?debug=1` is set on the URL.
 */
export function DebugStatusToggle({ dict, current }: DebugStatusToggleProps) {
  return (
    <section
      className={cn(
        'rounded-[var(--radius-md)] border border-dashed border-[color:var(--color-forest)]/30',
        'bg-[color:var(--color-cream)]/60 p-4',
      )}
      aria-label={dict.debugLabel}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col">
          <span className="eyebrow">{dict.debugLabel}</span>
          <p className="text-sm text-[color:var(--color-stone)]">{dict.debugHint}</p>
        </div>
        <ul role="list" className="flex flex-wrap gap-1.5">
          {STEP_ORDER.map((step) => {
            const isActive = step === current;
            return (
              <li key={step}>
                <Link
                  href={{
                    pathname: '/app/order',
                    query: { status: step, debug: '1' },
                  }}
                  className={cn(
                    'inline-flex items-center rounded-[var(--radius-pill)] border px-2.5 py-1',
                    'font-mono text-[0.625rem] uppercase tracking-[0.14em] transition-colors',
                    isActive
                      ? 'border-[color:var(--color-forest)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)]'
                      : 'border-[color:var(--color-forest)]/20 bg-[color:var(--color-paper)] text-[color:var(--color-ash)] hover:border-[color:var(--color-forest)]/50',
                  )}
                >
                  {step}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
