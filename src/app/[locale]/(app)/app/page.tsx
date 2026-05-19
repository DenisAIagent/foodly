import type { Metadata } from 'next';

import { Dashboard } from '@/components/app/dashboard/Dashboard';
import { SAMPLE_DISHES } from '@/data/sample-dishes';
import { CURRENT_WEEK } from '@/data/menu-week';
import type { Locale } from '@/i18n/routing';

export const metadata: Metadata = {
  title: 'Tableau de bord',
};

interface DashboardPageProps {
  readonly params: Promise<{ locale: Locale }>;
}

export default async function AppDashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;

  return (
    <Dashboard
      locale={locale}
      dishes={SAMPLE_DISHES}
      weekStart={CURRENT_WEEK.start}
      nextDelivery={CURRENT_WEEK.delivery}
    />
  );
}
