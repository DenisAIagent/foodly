'use client';

import Image from 'next/image';
import {
  ArrowUpRight,
  CalendarClock,
  CreditCard,
  MapPin,
  PauseCircle,
  UtensilsCrossed,
} from 'lucide-react';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';

import type { MenuDict } from '@/components/app/menu-selection/menu-i18n';
import { formatLongDate } from '@/components/app/menu-selection/menu-helpers';

interface InfoCardsProps {
  readonly dict: MenuDict;
  readonly locale: Locale;
  readonly nextDelivery: Date;
  readonly currentMenu: readonly Dish[];
}

export function InfoCards({ dict, locale, nextDelivery, currentMenu }: InfoCardsProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <NextDeliveryCard dict={dict} locale={locale} nextDelivery={nextDelivery} />
      <CurrentMenuCard dict={dict} currentMenu={currentMenu} />
      <ShortcutsCard dict={dict} />
    </div>
  );
}

function NextDeliveryCard({
  dict,
  locale,
  nextDelivery,
}: {
  dict: MenuDict;
  locale: Locale;
  nextDelivery: Date;
}) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-6 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]">
      <header className="flex items-start justify-between">
        <p className="eyebrow">{dict.next_delivery_label}</p>
        <span
          aria-hidden="true"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-sage)]/30 text-[color:var(--color-forest-deep)]"
        >
          <CalendarClock className="h-4 w-4" />
        </span>
      </header>
      <p className="mt-4 font-display text-xl font-semibold text-[color:var(--color-forest-deep)] sm:text-2xl">
        {formatLongDate(nextDelivery, locale)}
      </p>
      <p className="mt-1 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-[color:var(--color-stone)]">
        {dict.next_delivery_window}
      </p>
    </article>
  );
}

function CurrentMenuCard({
  dict,
  currentMenu,
}: {
  dict: MenuDict;
  currentMenu: readonly Dish[];
}) {
  const isEmpty = currentMenu.length === 0;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]">
      <Link
        href="/app/menu"
        className="flex h-full flex-col p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2"
      >
        <header className="flex items-start justify-between">
          <p className="eyebrow">{dict.current_menu_label}</p>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-sport-orange)]/10 text-[color:var(--color-sport-orange-hot)]"
          >
            <UtensilsCrossed className="h-4 w-4" />
          </span>
        </header>

        {isEmpty ? (
          <div className="mt-4 flex flex-1 items-center justify-center">
            <p className="text-center text-sm text-[color:var(--color-stone)]">
              {dict.current_menu_empty}
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-4 gap-2">
            {currentMenu.slice(0, 4).map((dish) => (
              <div
                key={dish.id}
                className="relative aspect-square overflow-hidden rounded-[var(--radius-md)]"
              >
                <Image
                  src={dish.imageUrl}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        )}

        <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--color-forest-deep)]">
          {dict.current_menu_cta}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </p>
      </Link>
    </article>
  );
}

function ShortcutsCard({ dict }: { dict: MenuDict }) {
  const shortcuts: ReadonlyArray<{
    href: '/app/addresses' | '/app/payment' | '/app/subscription';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { href: '/app/addresses', label: dict.shortcut_address, icon: MapPin },
    { href: '/app/payment', label: dict.shortcut_payment, icon: CreditCard },
    { href: '/app/subscription', label: dict.shortcut_pause, icon: PauseCircle },
  ];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-6 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]">
      <p className="eyebrow">{dict.shortcuts_label}</p>
      <ul className="mt-4 flex flex-col gap-1.5">
        {shortcuts.map((shortcut) => {
          const Icon = shortcut.icon;
          return (
            <li key={shortcut.href}>
              <Link
                href={shortcut.href}
                className={cn(
                  'group flex items-center justify-between gap-3 rounded-[var(--radius-md)] px-3 py-2.5',
                  'text-sm font-medium text-[color:var(--color-espresso)]',
                  'transition-colors duration-200 hover:bg-[color:var(--color-forest)]/[0.04]',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)]',
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-cream)] text-[color:var(--color-forest)]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {shortcut.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[color:var(--color-stone)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--color-forest-deep)]" />
              </Link>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
