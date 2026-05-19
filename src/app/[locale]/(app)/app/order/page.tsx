import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import type { Locale } from '@/i18n/routing';
import { SAMPLE_ORDERS } from '@/data/sample-orders';
import { getOrderDict, parseStatus } from '@/components/app/order/dictionary';
import { OrderStatusTimeline } from '@/components/app/order/OrderStatusTimeline';
import { OrderDishList } from '@/components/app/order/OrderDishList';
import { OrderAddressCard } from '@/components/app/order/OrderAddressCard';
import { OrderTrackerCard } from '@/components/app/order/OrderTrackerCard';
import { OrderTipsCard } from '@/components/app/order/OrderTipsCard';
import { ReportProblemDialog } from '@/components/app/order/ReportProblemDialog';
import { DebugStatusToggle } from '@/components/app/order/DebugStatusToggle';

interface OrderPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: OrderPageProps): Promise<Metadata> {
  const { locale } = await params;
  const dict = getOrderDict(locale);
  return {
    title: dict.title,
    description: dict.subtitle,
    robots: { index: false, follow: false },
  };
}

function firstValue(value: string | string[] | undefined): string | null {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && value.length > 0) return value[0] ?? null;
  return null;
}

export default async function AppOrderPage({ params, searchParams }: OrderPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const dict = getOrderDict(locale);

  const search = await searchParams;
  const current = parseStatus(firstValue(search.status));
  const debugEnabled = firstValue(search.debug) === '1';

  // Most recent order in the catalogue drives the dish list of the live order.
  const currentOrder = SAMPLE_ORDERS[0];
  const dishIds = currentOrder?.dishIds ?? [];

  return (
    <div className="flex flex-col gap-10">
      {/* Header */}
      <header className="flex flex-col gap-3">
        <span className="eyebrow">{dict.eyebrow}</span>
        <h1 className="text-[length:var(--text-h1)] leading-[1.05] text-[color:var(--color-forest-deep)]">
          {dict.title}
        </h1>
        <p className="max-w-[60ch] text-[1.0625rem] text-[color:var(--color-ash)]">
          {dict.subtitle}
        </p>
      </header>

      {/* Timeline */}
      <OrderStatusTimeline current={current} dict={dict} />

      {/* Two-column desktop layout */}
      <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
        <div className="flex flex-col gap-8">
          <OrderDishList dishIds={dishIds} dict={dict} locale={typedLocale} />
          <OrderAddressCard dict={dict} />
        </div>
        <div className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
          <OrderTrackerCard dict={dict} current={current} />
          <OrderTipsCard dict={dict} />
        </div>
      </div>

      {/* Action row */}
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
        <ReportProblemDialog locale={locale} />
      </div>

      {/* Debug-only state switcher */}
      {debugEnabled ? <DebugStatusToggle dict={dict} current={current} /> : null}
    </div>
  );
}
