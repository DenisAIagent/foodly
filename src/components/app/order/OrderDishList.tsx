import Image from 'next/image';

import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SAMPLE_DISHES, type Dish, type DishAllergen } from '@/data/sample-dishes';
import type { OrderDict } from './dictionary';

interface OrderDishListProps {
  readonly dishIds: readonly string[];
  readonly dict: OrderDict;
  readonly locale: Locale;
}

const ALLERGEN_LABELS: Readonly<Record<Locale, Readonly<Record<DishAllergen, string>>>> = {
  fr: {
    gluten: 'Gluten',
    lactose: 'Lactose',
    egg: 'Œuf',
    fish: 'Poisson',
    shellfish: 'Crustacés',
    soy: 'Soja',
    sesame: 'Sésame',
    nuts: 'Fruits à coque',
    peanut: 'Arachide',
    mustard: 'Moutarde',
    celery: 'Céleri',
  },
  en: {
    gluten: 'Gluten',
    lactose: 'Lactose',
    egg: 'Egg',
    fish: 'Fish',
    shellfish: 'Shellfish',
    soy: 'Soy',
    sesame: 'Sesame',
    nuts: 'Tree nuts',
    peanut: 'Peanut',
    mustard: 'Mustard',
    celery: 'Celery',
  },
  pt: {
    gluten: 'Glúten',
    lactose: 'Lactose',
    egg: 'Ovo',
    fish: 'Peixe',
    shellfish: 'Crustáceos',
    soy: 'Soja',
    sesame: 'Sésamo',
    nuts: 'Frutos secos',
    peanut: 'Amendoim',
    mustard: 'Mostarda',
    celery: 'Aipo',
  },
};

function resolveDishes(ids: readonly string[]): readonly Dish[] {
  const out: Dish[] = [];
  for (const id of ids) {
    const match = SAMPLE_DISHES.find((dish) => dish.id === id);
    if (match) out.push(match);
  }
  return out;
}

export function OrderDishList({ dishIds, dict, locale }: OrderDishListProps) {
  const dishes = resolveDishes(dishIds);

  return (
    <Card aria-labelledby="order-details-heading" className="overflow-hidden">
      <CardHeader className="flex flex-row items-baseline justify-between gap-4 pb-4">
        <div className="flex flex-col gap-1">
          <span className="eyebrow">{dict.dishCountLabel(dishes.length)}</span>
          <CardTitle id="order-details-heading">{dict.detailsTitle}</CardTitle>
          <p className="text-[0.9375rem] text-[color:var(--color-ash)]">
            {dict.detailsSubtitle}
          </p>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <ul role="list" className="-mx-2 grid gap-1">
          {dishes.map((dish, idx) => (
            <OrderDishRow
              key={dish.id}
              dish={dish}
              dict={dict}
              locale={locale}
              index={idx + 1}
            />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

interface OrderDishRowProps {
  readonly dish: Dish;
  readonly dict: OrderDict;
  readonly locale: Locale;
  readonly index: number;
}

function OrderDishRow({ dish, dict, locale, index }: OrderDishRowProps) {
  const allergenLabels = ALLERGEN_LABELS[locale];
  return (
    <li
      className={cn(
        'group grid grid-cols-[auto_64px_1fr] items-center gap-4 rounded-[var(--radius-md)] px-2 py-2.5',
        'transition-colors hover:bg-[color:var(--color-forest)]/[0.04]',
      )}
    >
      <span
        className={cn(
          'inline-flex h-6 w-6 items-center justify-center rounded-full',
          'border border-[color:var(--color-forest)]/15 bg-[color:var(--color-cream)]',
          'font-mono text-[0.6875rem] tabular-nums text-[color:var(--color-stone)]',
        )}
        aria-hidden="true"
      >
        {String(index).padStart(2, '0')}
      </span>
      <div className="relative h-16 w-16 overflow-hidden rounded-[var(--radius-md)] bg-[color:var(--color-mist)]">
        <Image
          src={dish.imageUrl}
          alt={dish.name[locale]}
          fill
          sizes="64px"
          className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-expo)] group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <p className="truncate text-[0.9375rem] font-medium text-[color:var(--color-forest-deep)]">
            {dish.name[locale]}
          </p>
          <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]">
            {dish.category === 'lunch' ? dict.categoryLunch : dict.categoryDinner}
          </span>
        </div>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[0.6875rem] tabular-nums text-[color:var(--color-ash)]">
          <span>
            <span className="text-[color:var(--color-forest-deep)]">
              {dish.macros.kcal}
            </span>
            <span className="ml-0.5 text-[color:var(--color-stone)]">{dict.kcalUnit}</span>
          </span>
          <span>
            <span className="text-[color:var(--color-stone)]">{dict.macroProtein.toLowerCase()} </span>
            <span className="text-[color:var(--color-forest-deep)]">
              {dish.macros.protein}
            </span>
            <span className="text-[color:var(--color-stone)]">{dict.gramUnit}</span>
          </span>
          <span>
            <span className="text-[color:var(--color-stone)]">{dict.macroCarbs.toLowerCase()} </span>
            <span className="text-[color:var(--color-forest-deep)]">
              {dish.macros.carbs}
            </span>
            <span className="text-[color:var(--color-stone)]">{dict.gramUnit}</span>
          </span>
          <span>
            <span className="text-[color:var(--color-stone)]">{dict.macroFat.toLowerCase()} </span>
            <span className="text-[color:var(--color-forest-deep)]">
              {dish.macros.fat}
            </span>
            <span className="text-[color:var(--color-stone)]">{dict.gramUnit}</span>
          </span>
        </p>
        {dish.allergens.length > 0 ? (
          <ul role="list" className="flex flex-wrap items-center gap-1">
            {dish.allergens.slice(0, 4).map((allergen) => (
              <li
                key={allergen}
                className={cn(
                  'inline-flex items-center rounded-[var(--radius-pill)] border px-2 py-0.5',
                  'border-[color:var(--color-terracotta)]/25 bg-[color:var(--color-terracotta)]/[0.08]',
                  'font-mono text-[0.625rem] uppercase tracking-[0.12em] text-[color:var(--color-terracotta)]',
                )}
              >
                {allergenLabels[allergen]}
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-[color:var(--color-sage)]">
            {dict.noAllergens}
          </p>
        )}
      </div>
    </li>
  );
}
