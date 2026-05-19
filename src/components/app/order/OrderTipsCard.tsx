import { Sparkles } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { OrderDict } from './dictionary';

interface OrderTipsCardProps {
  readonly dict: OrderDict;
}

export function OrderTipsCard({ dict }: OrderTipsCardProps) {
  return (
    <Card
      aria-labelledby="order-tips-heading"
      className={cn(
        'relative overflow-hidden',
        'bg-gradient-to-br from-[color:var(--color-forest-deep)] via-[color:var(--color-forest)] to-[color:var(--color-forest-deep)]',
        'text-[color:var(--color-cream)] border-transparent',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full',
          'bg-[color:var(--color-sport-orange)]/22 blur-3xl',
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full',
          'bg-[color:var(--color-sage)]/25 blur-3xl',
        )}
      />
      <CardHeader className="relative z-10 pb-4">
        <span
          className={cn(
            'inline-flex w-fit items-center gap-1.5 rounded-[var(--radius-pill)] px-2.5 py-1',
            'border border-[color:var(--color-cream)]/20 bg-[color:var(--color-cream)]/[0.08]',
            'font-mono text-[0.625rem] uppercase tracking-[0.16em] text-[color:var(--color-cream)]/80',
          )}
        >
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          {dict.tipsEyebrow}
        </span>
        <CardTitle id="order-tips-heading" className="mt-1 text-[color:var(--color-cream)]">
          {dict.tipsTitle}
        </CardTitle>
        <p className="text-sm text-[color:var(--color-cream)]/75">{dict.tipsBody}</p>
      </CardHeader>
      <CardContent className="relative z-10 pt-0">
        <ol role="list" className="flex flex-col gap-3">
          {dict.tipsList.map((tip, idx) => (
            <li
              key={idx}
              className={cn(
                'flex gap-3 rounded-[var(--radius-md)] border border-[color:var(--color-cream)]/10',
                'bg-[color:var(--color-cream)]/[0.05] px-4 py-3',
              )}
            >
              <span
                className={cn(
                  'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                  'border border-[color:var(--color-sport-orange)]/50 bg-[color:var(--color-sport-orange)]/15',
                  'font-mono text-[0.6875rem] tabular-nums text-[color:var(--color-sport-orange)]',
                )}
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <p className="text-[0.9375rem] leading-snug text-[color:var(--color-cream)]/95">
                {tip}
              </p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
