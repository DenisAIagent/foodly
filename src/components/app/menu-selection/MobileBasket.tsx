'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronUp, X } from 'lucide-react';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

import { interpolate, sumMacros } from './menu-helpers';
import type { MenuDict } from './menu-i18n';

interface MobileBasketProps {
  readonly dict: MenuDict;
  readonly locale: Locale;
  readonly selectedDishes: readonly Dish[];
  readonly maxSelection: number;
  readonly remaining: number;
  readonly onRemove: (id: string) => void;
  readonly onValidate: () => void;
}

export function MobileBasket({
  dict,
  locale,
  selectedDishes,
  maxSelection,
  remaining,
  onRemove,
  onValidate,
}: MobileBasketProps) {
  const [open, setOpen] = useState(false);
  const count = selectedDishes.length;
  if (count === 0) return null;

  const exceeded = count > maxSelection;
  const ready = count === maxSelection;
  const macros = sumMacros(selectedDishes);

  const helperText = exceeded
    ? interpolate(dict.basket_helper_too_many, { n: count - maxSelection })
    : ready
      ? dict.basket_helper_ready
      : interpolate(dict.basket_helper_more, { n: remaining });

  return (
    <>
      {/* Sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <div className="container-edge mx-auto w-full max-w-7xl pb-4">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              'flex w-full items-center justify-between gap-3 rounded-[var(--radius-pill)] px-5 py-3',
              'bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)] shadow-[var(--shadow-elevated)]',
              'transition-transform duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2',
            )}
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-sport-orange)] font-mono text-[0.75rem] font-semibold text-white">
                {count}
              </span>
              <span className="text-sm font-medium">
                {interpolate(dict.basket_mobile_collapsed, { count })}
              </span>
            </span>
            <ChevronUp className="h-4 w-4 opacity-80" />
          </button>
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-hidden p-0">
          <header className="bg-[color:var(--color-forest-deep)] p-5 text-[color:var(--color-cream)]">
            <SheetTitle className="font-display text-lg">
              {dict.basket_title}
            </SheetTitle>
            <p className="mt-1 font-display text-2xl font-semibold">
              {count}
              <span className="text-[color:var(--color-cream)]/50"> / {maxSelection}</span>
            </p>
            <dl className="mt-3 grid grid-cols-4 gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.06em]">
              <BasketMacro label={dict.macros_kcal} value={macros.kcal} unit="" />
              <BasketMacro label={dict.macros_protein} value={macros.protein} unit="g" />
              <BasketMacro label={dict.macros_carbs} value={macros.carbs} unit="g" />
              <BasketMacro label={dict.macros_fat} value={macros.fat} unit="g" />
            </dl>
          </header>

          <ul className="max-h-[40vh] divide-y divide-[color:var(--color-forest)]/8 overflow-y-auto">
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
                  className="rounded-full p-1.5 text-[color:var(--color-stone)] transition-colors hover:bg-[color:var(--color-forest)]/[0.06] hover:text-[color:var(--color-danger)]"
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
              onClick={() => {
                setOpen(false);
                onValidate();
              }}
              disabled={!ready}
              className={cn(
                'inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-[0.9375rem] font-medium',
                'transition-[transform,background-color] duration-200 ease-[var(--ease-out-expo)]',
                ready
                  ? 'bg-[color:var(--color-sport-orange)] text-white hover:-translate-y-0.5 hover:bg-[color:var(--color-sport-orange-hot)]'
                  : 'cursor-not-allowed bg-[color:var(--color-mist)] text-[color:var(--color-stone)]',
              )}
            >
              {dict.basket_validate}
            </button>
          </footer>
        </SheetContent>
      </Sheet>
    </>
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
