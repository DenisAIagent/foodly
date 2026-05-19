'use client';

import { useCallback, useId, useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  SAMPLE_ORDERS,
  type SampleOrder,
  type SampleOrderStatus,
} from '@/data/sample-orders';
import { formatEuros, getHistoryDict, type HistoryDict } from './dictionary';
import { HistoryDetailDialog } from './HistoryDetailDialog';

interface HistoryListProps {
  readonly locale: Locale;
  readonly years: readonly number[];
}

const PAGE_SIZE = 12;
const YEAR_ALL = 'all';
const STATUS_ALL = 'all';

type StatusFilter = SampleOrderStatus | typeof STATUS_ALL;
type YearFilter = string;

const STATUS_FILTER_OPTIONS: readonly StatusFilter[] = [
  STATUS_ALL,
  'delivered',
  'paused',
  'cancelled',
];

function getYearOf(order: SampleOrder): number {
  return Number.parseInt(order.weekStart.slice(0, 4), 10);
}

export function HistoryList({ locale, years }: HistoryListProps) {
  const dict = getHistoryDict(locale);
  const yearId = useId();
  const statusId = useId();

  const [yearFilter, setYearFilter] = useState<YearFilter>(YEAR_ALL);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(STATUS_ALL);
  const [page, setPage] = useState<number>(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return SAMPLE_ORDERS.filter((order) => {
      if (yearFilter !== YEAR_ALL && String(getYearOf(order)) !== yearFilter) return false;
      if (statusFilter !== STATUS_ALL && order.status !== statusFilter) return false;
      return true;
    });
  }, [yearFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleReset = useCallback(() => {
    setYearFilter(YEAR_ALL);
    setStatusFilter(STATUS_ALL);
    setPage(1);
  }, []);

  const handleYearChange = useCallback((value: string) => {
    setYearFilter(value);
    setPage(1);
  }, []);

  const handleStatusChange = useCallback((value: string) => {
    setStatusFilter(value as StatusFilter);
    setPage(1);
  }, []);

  const handleOpenDetail = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const handleCloseDetail = useCallback((open: boolean) => {
    if (!open) setSelectedId(null);
  }, []);

  const selected = selectedId
    ? (filtered.find((o) => o.id === selectedId) ??
        SAMPLE_ORDERS.find((o) => o.id === selectedId) ??
        null)
    : null;

  const isEmpty = filtered.length === 0;

  return (
    <>
      {/* Filter bar */}
      <section
        aria-label={dict.filtersHeading}
        className={cn(
          'flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8',
          'bg-[color:var(--color-paper)] p-5 shadow-[var(--shadow-soft)]',
          'sm:flex-row sm:items-end sm:gap-6',
        )}
      >
        <div className="flex flex-1 flex-col gap-2 sm:max-w-[16rem]">
          <label
            htmlFor={yearId}
            className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]"
          >
            {dict.yearLabel}
          </label>
          <Select value={yearFilter} onValueChange={handleYearChange}>
            <SelectTrigger id={yearId} className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={YEAR_ALL}>{dict.yearAll}</SelectItem>
              {years.map((y) => (
                <SelectItem key={y} value={String(y)}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-1 flex-col gap-2 sm:max-w-[16rem]">
          <label
            htmlFor={statusId}
            className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]"
          >
            {dict.statusLabel}
          </label>
          <Select value={statusFilter} onValueChange={handleStatusChange}>
            <SelectTrigger id={statusId} className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_FILTER_OPTIONS.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt === STATUS_ALL ? dict.statusAll : dict.statusOptions[opt]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-1 items-end justify-between gap-3">
          <p
            aria-live="polite"
            className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]"
          >
            {dict.countLine(filtered.length)}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="gap-1.5"
            disabled={yearFilter === YEAR_ALL && statusFilter === STATUS_ALL}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {dict.resetFilters}
          </Button>
        </div>
      </section>

      {/* Table / list */}
      {isEmpty ? (
        <HistoryEmptyState dict={dict} />
      ) : (
        <section
          aria-label={dict.title}
          className={cn(
            'overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8',
            'bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)]',
          )}
        >
          <ul role="list" className="divide-y divide-[color:var(--color-forest)]/[0.06]">
            {visible.map((order) => (
              <HistoryRow
                key={order.id}
                order={order}
                dict={dict}
                locale={locale}
                onOpen={handleOpenDetail}
              />
            ))}
          </ul>
        </section>
      )}

      {/* Pagination */}
      {!isEmpty && totalPages > 1 ? (
        <nav
          aria-label={dict.title}
          className="flex items-center justify-between gap-4 pt-2"
        >
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]">
            {dict.pageOf(safePage, totalPages)}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="gap-1.5"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              {dict.previous}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="gap-1.5"
            >
              {dict.next}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </nav>
      ) : null}

      <HistoryDetailDialog
        order={selected}
        dict={dict}
        locale={locale}
        open={selected !== null}
        onOpenChange={handleCloseDetail}
      />
    </>
  );
}

interface HistoryRowProps {
  readonly order: SampleOrder;
  readonly dict: HistoryDict;
  readonly locale: Locale;
  readonly onOpen: (id: string) => void;
}

function HistoryRow({ order, dict, locale, onOpen }: HistoryRowProps) {
  const range = dict.weekRange(order.weekStart, order.weekEnd);
  const total = formatEuros(order.total, locale);

  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(order.id)}
        className={cn(
          'group grid w-full grid-cols-[1fr_auto] items-center gap-4 px-5 py-5 text-left',
          'transition-colors hover:bg-[color:var(--color-forest)]/[0.04]',
          'focus-visible:outline-none focus-visible:bg-[color:var(--color-sport-orange)]/[0.05]',
          'sm:grid-cols-[1.4fr_auto_auto_auto_auto] sm:gap-6',
        )}
      >
        {/* Title + status */}
        <div className="flex min-w-0 flex-col gap-1.5">
          <p className="truncate text-[1rem] font-medium text-[color:var(--color-forest-deep)]">
            {range}
          </p>
          <StatusBadge status={order.status} dict={dict} />
        </div>

        {/* Thumbnails */}
        <ul
          role="list"
          aria-label={dict.dishesPreviewAlt}
          className="hidden -space-x-2 sm:flex"
        >
          {order.thumbnails.map((src, idx) => (
            <li
              key={idx}
              className={cn(
                'relative inline-block h-10 w-10 overflow-hidden rounded-full',
                'border-2 border-[color:var(--color-paper)] bg-[color:var(--color-mist)]',
                'shadow-[var(--shadow-soft)]',
              )}
              style={{ zIndex: 4 - idx }}
            >
              <Image src={src} alt="" fill sizes="40px" className="object-cover" />
            </li>
          ))}
        </ul>

        {/* Total */}
        <div className="hidden flex-col items-end sm:flex">
          <span className="eyebrow">{dict.totalLabel}</span>
          <p className="font-mono text-[1rem] tabular-nums text-[color:var(--color-forest-deep)]">
            {order.status === 'delivered' ? total : dict.noTotal}
          </p>
        </div>

        {/* CTA */}
        <span
          className={cn(
            'hidden items-center gap-1.5 text-sm font-medium text-[color:var(--color-forest)] sm:inline-flex',
            'transition-transform group-hover:translate-x-0.5',
          )}
        >
          {dict.viewDetail}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>

        {/* Mobile-only total + arrow */}
        <div className="flex flex-col items-end gap-1 sm:hidden">
          <p className="font-mono text-[0.9375rem] tabular-nums text-[color:var(--color-forest-deep)]">
            {order.status === 'delivered' ? total : dict.noTotal}
          </p>
          <span className="inline-flex items-center gap-1 text-xs text-[color:var(--color-forest)]">
            {dict.viewDetail}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    </li>
  );
}

function StatusBadge({
  status,
  dict,
}: {
  status: SampleOrderStatus;
  dict: HistoryDict;
}) {
  const label = dict.statusBadges[status];
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1 rounded-[var(--radius-pill)] border px-2.5 py-0.5',
        'font-mono text-[0.625rem] uppercase tracking-[0.14em]',
        status === 'delivered' &&
          'border-[color:var(--color-sage)]/45 bg-[color:var(--color-sage)]/20 text-[color:var(--color-forest-deep)]',
        status === 'cancelled' &&
          'border-[color:var(--color-danger)]/30 bg-[color:var(--color-danger)]/[0.08] text-[color:var(--color-danger)]',
        status === 'paused' &&
          'border-[color:var(--color-fog)]/60 bg-[color:var(--color-mist)]/60 text-[color:var(--color-stone)]',
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          status === 'delivered' && 'bg-[color:var(--color-success)]',
          status === 'cancelled' && 'bg-[color:var(--color-danger)]',
          status === 'paused' && 'bg-[color:var(--color-stone)]',
        )}
      />
      {label}
    </span>
  );
}

function HistoryEmptyState({ dict }: { dict: HistoryDict }) {
  return (
    <section
      className={cn(
        'rounded-[var(--radius-lg)] border border-dashed border-[color:var(--color-forest)]/20',
        'bg-[color:var(--color-paper)] px-8 py-16 text-center shadow-[var(--shadow-soft)]',
      )}
    >
      <h2 className="text-[length:var(--text-h3)] text-[color:var(--color-forest-deep)]">
        {dict.emptyTitle}
      </h2>
      <p className="mx-auto mt-3 max-w-[42ch] text-[1rem] text-[color:var(--color-ash)]">
        {dict.emptyBody}
      </p>
    </section>
  );
}
