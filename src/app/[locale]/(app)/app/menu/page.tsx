import type { Metadata } from 'next';

import { MenuSelectionPage } from '@/components/app/menu-selection/MenuSelectionPage';
import { SAMPLE_DISHES } from '@/data/sample-dishes';
import { CURRENT_WEEK, NEXT_THURSDAY_DROP, SOLD_OUT_DISH_IDS } from '@/data/menu-week';
import type { Locale } from '@/i18n/routing';

export const metadata: Metadata = {
  title: 'Mon menu',
};

interface MenuPageProps {
  readonly params: Promise<{ locale: Locale }>;
}

export default async function AppMenuPage({ params }: MenuPageProps) {
  const { locale } = await params;

  return (
    <MenuSelectionPage
      locale={locale}
      dishes={SAMPLE_DISHES}
      soldOutIds={SOLD_OUT_DISH_IDS}
      weekStart={CURRENT_WEEK.start}
      weekEnd={CURRENT_WEEK.end}
      delivery={CURRENT_WEEK.delivery}
      thursdayDrop={NEXT_THURSDAY_DROP}
    />
  );
}
