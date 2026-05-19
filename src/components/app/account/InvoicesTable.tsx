import { Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { AccountDict } from './dict';

interface InvoicesTableProps {
  dict: AccountDict['payment'];
  locale: 'fr' | 'en' | 'pt';
}

type Invoice = {
  readonly id: string;
  readonly date: string;
  readonly amount: number;
  readonly status: 'paid' | 'pending' | 'refunded';
};

/**
 * Deterministic seed of 12 invoices, May 2024 → May 2026.
 * Last month is "pending", one is "refunded", the rest "paid".
 */
const INVOICES: readonly Invoice[] = buildInvoices();

function buildInvoices(): readonly Invoice[] {
  const months: readonly { y: number; m: number }[] = [
    { y: 2024, m: 5 },
    { y: 2024, m: 7 },
    { y: 2024, m: 9 },
    { y: 2024, m: 11 },
    { y: 2025, m: 1 },
    { y: 2025, m: 3 },
    { y: 2025, m: 5 },
    { y: 2025, m: 7 },
    { y: 2025, m: 9 },
    { y: 2025, m: 11 },
    { y: 2026, m: 3 },
    { y: 2026, m: 5 },
  ];
  return months.map((entry, idx) => {
    const status: Invoice['status'] =
      idx === months.length - 1
        ? 'pending'
        : idx === 4
          ? 'refunded'
          : 'paid';
    const num = String(idx + 12).padStart(3, '0');
    return {
      id: `FAC-${entry.y}-0${num.slice(-2)}`,
      date: `${String(entry.y)}-${String(entry.m).padStart(2, '0')}-07`,
      amount: 516,
      status,
    } as const;
  });
}

function formatDate(iso: string, locale: 'fr' | 'en' | 'pt'): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function formatAmount(value: number, locale: 'fr' | 'en' | 'pt'): string {
  return new Intl.NumberFormat(locale === 'pt' ? 'pt-PT' : locale, {
    style: 'currency',
    currency: 'EUR',
  }).format(value);
}

function statusClasses(status: Invoice['status']): string {
  switch (status) {
    case 'paid':
      return 'bg-[color:var(--color-sage)]/25 text-[color:var(--color-forest-deep)] border-[color:var(--color-sage)]/40';
    case 'pending':
      return 'bg-[color:var(--color-apricot)]/40 text-[color:var(--color-terracotta)] border-[color:var(--color-apricot)]/60';
    case 'refunded':
      return 'bg-[color:var(--color-mist)]/60 text-[color:var(--color-ash)] border-[color:var(--color-mist)]';
  }
}

export function InvoicesTable({ dict, locale }: InvoicesTableProps) {
  const statusLabel = {
    paid: dict.invoicePaid,
    pending: dict.invoicePending,
    refunded: dict.invoiceRefunded,
  } as const;

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)]">
      {/* Desktop table */}
      <table className="hidden w-full text-left text-sm md:table">
        <thead>
          <tr className="border-b border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)]/40">
            <th className="px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
              {dict.invoicesDate}
            </th>
            <th className="px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
              {dict.invoicesNumber}
            </th>
            <th className="px-5 py-3 text-right font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
              {dict.invoicesAmount}
            </th>
            <th className="px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
              {dict.invoicesStatus}
            </th>
            <th className="px-5 py-3 text-right font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
              <span className="sr-only">{dict.invoicesDownload}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {INVOICES.slice()
            .reverse()
            .map((invoice) => (
              <tr
                key={invoice.id}
                className="border-b border-[color:var(--color-forest)]/[0.05] transition-colors last:border-b-0 hover:bg-[color:var(--color-forest)]/[0.025]"
              >
                <td className="px-5 py-3.5 text-[color:var(--color-ash)]">
                  {formatDate(invoice.date, locale)}
                </td>
                <td className="px-5 py-3.5 font-mono text-[0.8125rem] text-[color:var(--color-espresso)]">
                  {invoice.id}
                </td>
                <td className="px-5 py-3.5 text-right font-medium text-[color:var(--color-espresso)]">
                  {formatAmount(invoice.amount, locale)}
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant="outline" className={cn(statusClasses(invoice.status))}>
                    {statusLabel[invoice.status]}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <a
                    href="#"
                    aria-label={`${dict.invoicesDownload} ${invoice.id}`}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/15 px-3 py-1.5 text-xs font-medium text-[color:var(--color-espresso)] transition-colors hover:border-[color:var(--color-forest)]/40 hover:bg-[color:var(--color-forest)]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {dict.invoicesDownload}
                  </a>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <ul className="divide-y divide-[color:var(--color-forest)]/[0.06] md:hidden">
        {INVOICES.slice()
          .reverse()
          .map((invoice) => (
            <li key={invoice.id} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[color:var(--color-stone)]">
                  {invoice.id}
                </p>
                <p className="mt-0.5 truncate text-sm font-medium text-[color:var(--color-espresso)]">
                  {formatDate(invoice.date, locale)}
                </p>
                <p className="mt-1 text-sm text-[color:var(--color-ash)]">
                  {formatAmount(invoice.amount, locale)} ·{' '}
                  <span className="text-[color:var(--color-stone)]">
                    {statusLabel[invoice.status]}
                  </span>
                </p>
              </div>
              <a
                href="#"
                aria-label={`${dict.invoicesDownload} ${invoice.id}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/15 px-3 py-1.5 text-xs font-medium text-[color:var(--color-espresso)] transition-colors hover:border-[color:var(--color-forest)]/40 hover:bg-[color:var(--color-forest)]/[0.04]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                PDF
              </a>
            </li>
          ))}
      </ul>
    </div>
  );
}
