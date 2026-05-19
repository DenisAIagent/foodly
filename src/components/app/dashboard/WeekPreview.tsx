'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/routing';

import type { MenuDict } from '@/components/app/menu-selection/menu-i18n';

interface WeekPreviewProps {
  readonly dict: MenuDict;
  readonly locale: Locale;
  readonly dishes: readonly Dish[];
}

export function WeekPreview({ dict, locale, dishes }: WeekPreviewProps) {
  return (
    <section aria-labelledby="week-preview-title">
      <header className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{dict.week_preview_eyebrow}</p>
          <h2
            id="week-preview-title"
            className="mt-2 font-display text-2xl font-semibold text-[color:var(--color-forest-deep)] sm:text-3xl"
          >
            {dict.week_preview_title}
          </h2>
        </div>
        <Link
          href="/app/menu"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[color:var(--color-forest-deep)] underline decoration-[color:var(--color-forest)]/20 decoration-1 underline-offset-4 transition-colors hover:decoration-[color:var(--color-sport-orange)]"
        >
          {dict.week_preview_cta}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </header>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {dishes.map((dish) => (
          <li key={dish.id}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] transition-shadow duration-300 hover:shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={dish.imageUrl}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
                  className="object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-1 p-3">
                <p className="line-clamp-1 text-[0.8125rem] font-medium text-[color:var(--color-forest-deep)]">
                  {dish.name[locale]}
                </p>
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.06em] text-[color:var(--color-stone)]">
                  {dish.macros.kcal} {dict.macros_kcal} · {dish.macros.protein}g{' '}
                  {dict.macros_protein}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
