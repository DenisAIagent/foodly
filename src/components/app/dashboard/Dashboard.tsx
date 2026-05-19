'use client';

import { useMemo } from 'react';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import { useMenuSelection } from '@/lib/menu-state';

import { pickMenuDict } from '@/components/app/menu-selection/menu-i18n';

import { DashboardHero } from './DashboardHero';
import { InfoCards } from './InfoCards';
import { StatusCard, type OrderStatus } from './StatusCard';
import { WeekPreview } from './WeekPreview';

interface DashboardProps {
  readonly locale: Locale;
  readonly dishes: readonly Dish[];
  readonly weekStart: Date;
  readonly nextDelivery: Date;
}

export function Dashboard({ locale, dishes, weekStart, nextDelivery }: DashboardProps) {
  const dict = pickMenuDict(locale);
  const selection = useMenuSelection();

  const currentMenu = useMemo(() => {
    const idSet = new Set<string>(selection.selectedIds);
    return dishes.filter((dish) => idSet.has(dish.id));
  }, [dishes, selection.selectedIds]);

  // A fresh sign-up starts in the "awaiting-selection" state. The dashboard
  // only owns this client signal — a real backend would compute it from the
  // current week's order record.
  const status: OrderStatus = 'awaiting-selection';
  const previewDishes = useMemo(() => dishes.slice(0, 6), [dishes]);

  return (
    <div className="flex flex-col gap-10">
      <DashboardHero
        dict={dict}
        locale={locale}
        weekStart={weekStart}
        mealsPlanned={currentMenu.length}
      />

      <StatusCard status={status} dict={dict} selectionCount={selection.count} />

      <InfoCards
        dict={dict}
        locale={locale}
        nextDelivery={nextDelivery}
        currentMenu={currentMenu.length > 0 ? currentMenu : dishes.slice(0, 4)}
      />

      <WeekPreview dict={dict} locale={locale} dishes={previewDishes} />
    </div>
  );
}
