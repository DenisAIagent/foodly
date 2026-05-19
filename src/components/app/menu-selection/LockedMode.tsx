'use client';

import Image from 'next/image';
import { Lock } from 'lucide-react';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/routing';
import { Badge } from '@/components/ui/badge';

import { formatLongDate } from './menu-helpers';
import type { MenuDict } from './menu-i18n';

interface LockedModeProps {
  readonly dict: MenuDict;
  readonly locale: Locale;
  readonly selectedDishes: readonly Dish[];
  readonly deliveryDate: Date;
}

export function LockedMode({ dict, locale, selectedDishes, deliveryDate }: LockedModeProps) {
  return (
    <section>
      <header className="rounded-[var(--radius-xl)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-forest-deep)] p-8 text-[color:var(--color-cream)] sm:p-12">
        <Badge
          variant="accent"
          className="bg-[color:var(--color-sport-orange)]/20 text-[color:var(--color-sport-orange)]"
        >
          <Lock className="h-3 w-3" />
          {dict.locked_eyebrow}
        </Badge>
        <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
          {dict.locked_title}
        </h1>
        <p className="mt-3 max-w-xl text-[color:var(--color-cream)]/80">
          {dict.locked_body}
        </p>
        <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-cream)]/60">
          {dict.next_delivery_label}
        </p>
        <p className="mt-1 font-display text-2xl font-semibold">
          {formatLongDate(deliveryDate, locale)} · {dict.next_delivery_window}
        </p>
        <Link
          href="/app/order"
          className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[color:var(--color-sport-orange)] px-6 py-3 text-[0.9375rem] font-medium text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[color:var(--color-sport-orange-hot)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-forest-deep)]"
        >
          {dict.locked_cta}
        </Link>
      </header>

      {selectedDishes.length > 0 ? (
        <div className="mt-10">
          <p className="eyebrow mb-4">{dict.basket_title}</p>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {selectedDishes.map((dish) => (
              <li key={dish.id}>
                <article className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={dish.imageUrl}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-semibold text-[color:var(--color-forest-deep)]">
                      {dish.name[locale]}
                    </h3>
                    <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-[color:var(--color-stone)]">
                      {dish.macros.kcal} {dict.macros_kcal} · {dish.macros.protein}g{' '}
                      {dict.macros_protein}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
