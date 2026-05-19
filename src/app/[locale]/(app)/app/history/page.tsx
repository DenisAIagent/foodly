import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import type { Locale } from '@/i18n/routing';
import { listOrderYears } from '@/data/sample-orders';
import { getHistoryDict } from '@/components/app/history/dictionary';
import { HistoryList } from '@/components/app/history/HistoryList';

interface HistoryPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HistoryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const dict = getHistoryDict(locale);
  return {
    title: dict.title,
    description: dict.subtitle,
    robots: { index: false, follow: false },
  };
}

export default async function AppHistoryPage({ params }: HistoryPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const dict = getHistoryDict(locale);
  const years = listOrderYears();

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <h1 className="text-[length:var(--text-h1)] leading-[1.05] text-[color:var(--color-forest-deep)]">
          {dict.title}
        </h1>
        <p className="max-w-[60ch] text-[1.0625rem] text-[color:var(--color-ash)]">
          {dict.subtitle}
        </p>
      </header>

      <HistoryList locale={typedLocale} years={years} />
    </div>
  );
}
