'use client';

import Image from 'next/image';
import { Check, Plus, X } from 'lucide-react';

import type { Dish, DishTag } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

import type { MenuDict } from './menu-i18n';

interface DishCardProps {
  readonly dish: Dish;
  readonly locale: Locale;
  readonly dict: MenuDict;
  readonly selected: boolean;
  readonly soldOut: boolean;
  readonly disabled: boolean;
  readonly onToggle: (id: string) => void;
  readonly onOpenDetail: (id: string) => void;
}

const TAG_TO_LABEL: Readonly<Record<DishTag, { fr: string; en: string; pt: string }>> = {
  'high-protein': { fr: 'High protein', en: 'High protein', pt: 'Alto proteico' },
  veggie: { fr: 'Veggie', en: 'Veggie', pt: 'Vegetariano' },
  vegan: { fr: 'Vegan', en: 'Vegan', pt: 'Vegan' },
  'low-carb': { fr: 'Low carb', en: 'Low carb', pt: 'Low carb' },
  'gluten-free': { fr: 'Sans gluten', en: 'Gluten-free', pt: 'Sem glúten' },
  omega3: { fr: 'Oméga 3', en: 'Omega 3', pt: 'Ómega 3' },
  comfort: { fr: 'Comfort', en: 'Comfort', pt: 'Conforto' },
};

const TAG_BADGE_VARIANT: Readonly<Record<DishTag, 'default' | 'accent' | 'sage' | 'outline'>> = {
  'high-protein': 'accent',
  veggie: 'sage',
  vegan: 'sage',
  'low-carb': 'outline',
  'gluten-free': 'outline',
  omega3: 'default',
  comfort: 'default',
};

export function DishCard({
  dish,
  locale,
  dict,
  selected,
  soldOut,
  disabled,
  onToggle,
  onOpenDetail,
}: DishCardProps) {
  const cardDisabled = soldOut || (disabled && !selected);

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] bg-[color:var(--color-paper)]',
        'border border-[color:var(--color-forest)]/8 shadow-[var(--shadow-soft)]',
        'transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-out-expo)]',
        !cardDisabled && 'hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] hover:border-[color:var(--color-forest)]/15',
        selected && 'ring-2 ring-[color:var(--color-sport-orange)] ring-offset-2 ring-offset-[color:var(--color-cream)]',
        soldOut && 'opacity-60',
      )}
    >
      {/* Visual layer — clickable to open detail */}
      <button
        type="button"
        onClick={() => onOpenDetail(dish.id)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2"
        aria-label={dish.name[locale]}
      >
        <Image
          src={dish.imageUrl}
          alt=""
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
          className={cn(
            'object-cover transition-transform duration-700 ease-[var(--ease-out-expo)]',
            !cardDisabled && 'group-hover:scale-105',
          )}
        />
        {/* Subtle gradient on hover only — keeps photography hero */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--color-forest-deep)]/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Tag badges, top-left */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {dish.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant={TAG_BADGE_VARIANT[tag]} className="backdrop-blur-sm">
              {TAG_BADGE_VARIANT[tag] === 'outline'
                ? TAG_TO_LABEL[tag][locale]
                : TAG_TO_LABEL[tag][locale]}
            </Badge>
          ))}
        </div>

        {/* Selected indicator, top-right */}
        {selected ? (
          <div
            aria-hidden="true"
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-sport-orange)] text-white shadow-[var(--shadow-glow-orange)]"
          >
            <Check className="h-4 w-4" />
          </div>
        ) : null}

        {soldOut ? (
          <div className="absolute inset-0 flex items-end p-3">
            <span className="rounded-[var(--radius-pill)] bg-[color:var(--color-paper)]/90 px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-ash)]">
              {dict.action_sold_out}
            </span>
          </div>
        ) : null}
      </button>

      {/* Text layer */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <button
          type="button"
          onClick={() => onOpenDetail(dish.id)}
          className="text-left focus:outline-none focus-visible:underline"
        >
          <h3 className="font-display text-[1.0625rem] font-semibold leading-snug text-[color:var(--color-forest-deep)]">
            {dish.name[locale]}
          </h3>
          <p className="mt-1 line-clamp-1 text-sm text-[color:var(--color-stone)]">
            {dish.description[locale]}
          </p>
        </button>

        {/* Macros row */}
        <dl className="grid grid-cols-4 gap-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-[color:var(--color-stone)]">
          <Macro label={dict.macros_kcal} value={dish.macros.kcal} unit="" />
          <Macro label={dict.macros_protein} value={dish.macros.protein} unit="g" />
          <Macro label={dict.macros_carbs} value={dish.macros.carbs} unit="g" />
          <Macro label={dict.macros_fat} value={dish.macros.fat} unit="g" />
        </dl>

        {/* Action */}
        <div className="mt-auto pt-2">
          <button
            type="button"
            onClick={() => onToggle(dish.id)}
            disabled={cardDisabled}
            className={cn(
              'inline-flex w-full items-center justify-center gap-1.5 rounded-[var(--radius-pill)] px-4 py-2.5 text-sm font-medium',
              'transition-[transform,background-color,color,box-shadow] duration-200 ease-[var(--ease-out-expo)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2',
              !selected &&
                !cardDisabled && [
                  'bg-[color:var(--color-forest)] text-[color:var(--color-cream)]',
                  'hover:bg-[color:var(--color-forest-deep)] hover:-translate-y-0.5',
                ],
              selected && [
                'bg-[color:var(--color-cream)] text-[color:var(--color-forest-deep)]',
                'border border-[color:var(--color-forest)]/20 hover:border-[color:var(--color-danger)]/40 hover:text-[color:var(--color-danger)]',
              ],
              cardDisabled && 'cursor-not-allowed bg-[color:var(--color-mist)] text-[color:var(--color-stone)]',
            )}
          >
            {selected ? (
              <>
                <X className="h-3.5 w-3.5" />
                {dict.action_remove}
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                {dict.action_add}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

function Macro({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div className="flex flex-col">
      <dt className="text-[0.625rem] opacity-70">{label}</dt>
      <dd className="text-[0.8125rem] font-medium text-[color:var(--color-espresso)] normal-case tracking-normal">
        {value}
        <span className="text-[0.6875rem] text-[color:var(--color-stone)]">{unit}</span>
      </dd>
    </div>
  );
}
