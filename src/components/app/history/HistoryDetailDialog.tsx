'use client';

import Image from 'next/image';
import { Check, FileDown, MapPin, XCircle, PauseCircle } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { SAMPLE_DISHES, type Dish } from '@/data/sample-dishes';
import type { SampleOrder, SampleOrderStatus } from '@/data/sample-orders';
import { formatEuros, type HistoryDict } from './dictionary';

interface HistoryDetailDialogProps {
  readonly order: SampleOrder | null;
  readonly dict: HistoryDict;
  readonly locale: Locale;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

function resolveDishes(ids: readonly string[]): readonly Dish[] {
  const out: Dish[] = [];
  for (const id of ids) {
    const match = SAMPLE_DISHES.find((d) => d.id === id);
    if (match) out.push(match);
  }
  return out;
}

export function HistoryDetailDialog({
  order,
  dict,
  locale,
  open,
  onOpenChange,
}: HistoryDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          'max-w-2xl gap-0 overflow-hidden p-0',
          'max-h-[92vh] overflow-y-auto',
        )}
      >
        <DialogTitle className="sr-only">
          {order ? dict.detailSrTitle(dict.weekRange(order.weekStart, order.weekEnd)) : dict.title}
        </DialogTitle>
        <DialogDescription className="sr-only">{dict.detailDescription}</DialogDescription>
        {order ? (
          <HistoryDetailBody order={order} dict={dict} locale={locale} />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

interface BodyProps {
  readonly order: SampleOrder;
  readonly dict: HistoryDict;
  readonly locale: Locale;
}

function HistoryDetailBody({ order, dict, locale }: BodyProps) {
  const range = dict.weekRange(order.weekStart, order.weekEnd);
  const dishes = resolveDishes(order.dishIds);

  return (
    <article className="flex flex-col">
      {/* Header — editorial banner */}
      <header
        className={cn(
          'relative overflow-hidden px-6 pb-7 pt-8',
          'bg-gradient-to-br from-[color:var(--color-forest-deep)] via-[color:var(--color-forest)] to-[color:var(--color-forest-deep)]',
          'text-[color:var(--color-cream)]',
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[color:var(--color-sport-orange)]/25 blur-3xl"
        />
        <div className="relative flex flex-col gap-3">
          <StatusPill status={order.status} dict={dict} />
          <h2 className="text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.02em] text-[color:var(--color-cream)]">
            {range}
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2 font-mono text-sm">
            <div>
              <span className="text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-cream)]/60">
                {dict.detailTotalLabel}
              </span>
              <p className="text-[1.25rem] tabular-nums text-[color:var(--color-cream)]">
                {order.status === 'delivered'
                  ? formatEuros(order.total, locale)
                  : dict.noTotal}
              </p>
            </div>
            <div>
              <span className="text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-cream)]/60">
                {dict.detailDishesHeading}
              </span>
              <p className="text-[1.25rem] tabular-nums text-[color:var(--color-cream)]">
                {dishes.length}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-7 px-6 py-7">
        {/* Timeline */}
        <section className="flex flex-col gap-3" aria-labelledby={`tl-${order.id}`}>
          <h3 id={`tl-${order.id}`} className="eyebrow">
            {dict.detailTimelineHeading}
          </h3>
          <TimelineCompact status={order.status} dict={dict} />
        </section>

        {/* Dishes */}
        <section className="flex flex-col gap-3" aria-labelledby={`dishes-${order.id}`}>
          <h3 id={`dishes-${order.id}`} className="eyebrow">
            {dict.detailDishesHeading}
          </h3>
          <ul role="list" className="grid grid-cols-2 gap-2 sm:grid-cols-2">
            {dishes.map((dish) => (
              <li
                key={dish.id}
                className={cn(
                  'flex items-center gap-3 rounded-[var(--radius-md)]',
                  'border border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)]/40 p-2.5',
                )}
              >
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-[color:var(--color-mist)]">
                  <Image
                    src={dish.imageUrl}
                    alt={dish.name[locale]}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <p className="min-w-0 truncate text-[0.8125rem] font-medium text-[color:var(--color-forest-deep)]">
                  {dish.name[locale]}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Address */}
        <section className="flex flex-col gap-3" aria-labelledby={`addr-${order.id}`}>
          <h3 id={`addr-${order.id}`} className="eyebrow">
            {dict.detailAddressHeading}
          </h3>
          <div
            className={cn(
              'flex items-start gap-3 rounded-[var(--radius-md)]',
              'border border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)]/40 p-4',
            )}
          >
            <MapPin
              className="mt-0.5 h-4 w-4 text-[color:var(--color-forest)]"
              aria-hidden="true"
            />
            <div>
              <p className="text-[0.9375rem] font-medium text-[color:var(--color-forest-deep)]">
                {dict.addressLine1}
              </p>
              <p className="text-sm text-[color:var(--color-ash)]">{dict.addressLine2}</p>
            </div>
          </div>
        </section>

        {/* Invoice CTA */}
        <section
          className={cn(
            'flex flex-col gap-3 rounded-[var(--radius-md)] border p-4',
            'sm:flex-row sm:items-center sm:justify-between',
            order.status === 'delivered'
              ? 'border-[color:var(--color-sport-orange)]/25 bg-[color:var(--color-sport-orange)]/[0.05]'
              : 'border-[color:var(--color-forest)]/10 bg-[color:var(--color-cream)]/40',
          )}
          aria-labelledby={`inv-${order.id}`}
        >
          <div className="flex flex-col">
            <h3 id={`inv-${order.id}`} className="eyebrow">
              {dict.detailInvoiceLabel}
            </h3>
            <p className="mt-1 text-sm text-[color:var(--color-ash)]">
              {order.status === 'delivered'
                ? formatEuros(order.total, locale)
                : dict.noTotal}
            </p>
          </div>
          <Button
            asChild
            variant={order.status === 'delivered' ? 'forest' : 'outline'}
            size="sm"
            disabled={order.status !== 'delivered'}
          >
            <a href="#" aria-disabled={order.status !== 'delivered'}>
              <FileDown className="h-4 w-4" aria-hidden="true" />
              {dict.detailInvoiceCta}
            </a>
          </Button>
        </section>
      </div>
    </article>
  );
}

interface StatusPillProps {
  readonly status: SampleOrderStatus;
  readonly dict: HistoryDict;
}

function StatusPill({ status, dict }: StatusPillProps) {
  const icon =
    status === 'delivered' ? (
      <Check className="h-3.5 w-3.5" aria-hidden="true" />
    ) : status === 'cancelled' ? (
      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
    ) : (
      <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
    );
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1.5 rounded-[var(--radius-pill)] px-2.5 py-1',
        'font-mono text-[0.625rem] uppercase tracking-[0.16em]',
        status === 'delivered' &&
          'bg-[color:var(--color-sage)]/30 text-[color:var(--color-cream)] border border-[color:var(--color-sage)]/50',
        status === 'cancelled' &&
          'bg-[color:var(--color-danger)]/20 text-[color:var(--color-cream)] border border-[color:var(--color-danger)]/40',
        status === 'paused' &&
          'bg-[color:var(--color-cream)]/15 text-[color:var(--color-cream)] border border-[color:var(--color-cream)]/25',
      )}
    >
      {icon}
      {dict.statusBadges[status]}
    </span>
  );
}

function TimelineCompact({
  status,
  dict,
}: {
  status: SampleOrderStatus;
  dict: HistoryDict;
}) {
  const stepsForStatus: readonly { label: string; done: boolean; interrupted?: boolean }[] =
    status === 'delivered'
      ? [
          { label: dict.stepValidated, done: true },
          { label: dict.stepCooked, done: true },
          { label: dict.stepDelivered, done: true },
        ]
      : status === 'cancelled'
        ? [
            { label: dict.stepValidated, done: true },
            { label: dict.stepCancelled, done: true, interrupted: true },
          ]
        : [
            { label: dict.stepValidated, done: true },
            { label: dict.stepPaused, done: true, interrupted: true },
          ];

  return (
    <ol role="list" className="flex flex-wrap items-center gap-x-2 gap-y-2">
      {stepsForStatus.map((step, idx) => {
        const isLast = idx === stepsForStatus.length - 1;
        return (
          <li key={idx} className="flex items-center gap-2">
            <span
              className={cn(
                'inline-flex h-6 w-6 items-center justify-center rounded-full',
                'border-2',
                step.interrupted
                  ? 'border-[color:var(--color-danger)] bg-[color:var(--color-danger)]/10 text-[color:var(--color-danger)]'
                  : 'border-[color:var(--color-forest)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)]',
              )}
              aria-hidden="true"
            >
              {step.interrupted ? (
                <XCircle className="h-3 w-3" />
              ) : (
                <Check className="h-3 w-3" strokeWidth={3} />
              )}
            </span>
            <span
              className={cn(
                'text-[0.8125rem] font-medium',
                step.interrupted
                  ? 'text-[color:var(--color-danger)]'
                  : 'text-[color:var(--color-forest-deep)]',
              )}
            >
              {step.label}
            </span>
            {!isLast ? (
              <span
                aria-hidden="true"
                className="ml-1 h-px w-6 bg-[color:var(--color-forest)]/30"
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
