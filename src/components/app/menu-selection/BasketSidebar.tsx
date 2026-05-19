'use client';

import Image from 'next/image';
import { CookingPot, X } from 'lucide-react';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

import { interpolate, sumMacros } from './menu-helpers';
import type { MenuDict } from './menu-i18n';

interface BasketSidebarProps {
  readonly dict: MenuDict;
  readonly locale: Locale;
  readonly selectedDishes: readonly Dish[];
  readonly remaining: number;
  readonly maxSelection: number;
  readonly onRemove: (id: string) => void;
  readonly onValidate: () => void;
}

export function BasketSidebar({
  dict,
  locale,
  selectedDishes,
  remaining,
  maxSelection,
  onRemove,
  onValidate,
}: BasketSidebarProps) {
  const count = selectedDishes.length;
  const macros = sumMacros(selectedDishes);
  const exceeded = count > maxSelection;
  const needsMore = count < maxSelection;
  const ready = count === maxSelection;

  const helperText = exceeded
    ? interpolate(dict.basket_helper_too_many, { n: count - maxSelection })
    : needsMore
      ? interpolate(dict.basket_helper_more, { n: remaining })
      : dict.basket_helper_ready;

  return (
    <aside
      aria-label={dict.basket_title}
      className={cn(
        'sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col overflow-hidden',
        'rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)]',
      )}
    >
      <header className="border-b border-[color:var(--color-forest)]/8 bg-[color:var(--color-forest-deep)] p-5 text-[color:var(--color-cream)]">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] opacity-70">
          {dict.basket_title}
        </p>
        <p className="mt-1 font-display text-2xl font-semibold">
          {count}
          <span className="text-[color:var(--color-cream)]/50"> / {maxSelection}</span>
        </p>
        <p className="mt-2 text-[0.8125rem] text-[color:var(--color-cream)]/75">
          {dict.basket_subtotal}
        </p>
        <dl className="mt-1 grid grid-cols-4 gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em]">
          <BasketMacro label={dict.macros_kcal} value={macros.kcal} unit="" />
          <BasketMacro label={dict.macros_protein} value={macros.protein} unit="g" />
          <BasketMacro label={dict.macros_carbs} value={macros.carbs} unit="g" />
          <BasketMacro label={dict.macros_fat} value={macros.fat} unit="g" />
        </dl>
      </header>

      <ul className="flex-1 divide-y divide-[color:var(--color-forest)]/8 overflow-y-auto">
        {count === 0 ? <BasketEmpty dict={dict} /> : null}
        {selectedDishes.map((dish) => (
          <li key={dish.id} className="flex items-center gap-3 p-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[var(--radius-md)]">
              <Image
                src={dish.imageUrl}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[color:var(--color-espresso)]">
                {dish.name[locale]}
              </p>
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-[color:var(--color-stone)]">
                {dish.macros.kcal} {dict.macros_kcal}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRemove(dish.id)}
              aria-label={dict.basket_remove_aria}
              className="rounded-full p-1.5 text-[color:var(--color-stone)] transition-colors hover:bg-[color:var(--color-forest)]/[0.06] hover:text-[color:var(--color-danger)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)]"
            >
              <X className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>

      <footer className="border-t border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)] p-4">
        <p
          className={cn(
            'mb-3 text-center text-[0.8125rem]',
            exceeded
              ? 'text-[color:var(--color-danger)]'
              : ready
                ? 'text-[color:var(--color-success)]'
                : 'text-[color:var(--color-stone)]',
          )}
        >
          {helperText}
        </p>
        <button
          type="button"
          onClick={onValidate}
          disabled={!ready}
          className={cn(
            'inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-[0.9375rem] font-medium',
            'transition-[transform,box-shadow,background-color,color] duration-200 ease-[var(--ease-out-expo)]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2',
            ready
              ? 'bg-[color:var(--color-sport-orange)] text-white shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-[color:var(--color-sport-orange-hot)] hover:shadow-[var(--shadow-glow-orange)]'
              : 'cursor-not-allowed bg-[color:var(--color-mist)] text-[color:var(--color-stone)]',
          )}
        >
          {dict.basket_validate}
        </button>
      </footer>
    </aside>
  );
}

function BasketMacro({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div className="flex flex-col">
      <dt className="opacity-50">{label}</dt>
      <dd className="text-[0.8125rem] normal-case tracking-normal text-[color:var(--color-cream)]">
        {value}
        <span className="text-[0.6875rem] opacity-70">{unit}</span>
      </dd>
    </div>
  );
}

function BasketEmpty({ dict }: { dict: MenuDict }) {
  return (
    <li className="flex flex-col items-center gap-3 p-8 text-center">
      <span
        aria-hidden="true"
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--color-cream)] text-[color:var(--color-forest)]/60"
      >
        <CookingPot className="h-6 w-6" />
      </span>
      <p className="font-display text-base font-semibold text-[color:var(--color-forest-deep)]">
        {dict.empty_title}
      </p>
      <p className="text-sm text-[color:var(--color-stone)]">{dict.empty_body}</p>
    </li>
  );
}
