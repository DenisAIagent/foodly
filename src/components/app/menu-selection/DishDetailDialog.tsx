'use client';

import Image from 'next/image';
import { Check, Plus } from 'lucide-react';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

import type { MenuDict } from './menu-i18n';

interface DishDetailDialogProps {
  readonly dish: Dish | null;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly locale: Locale;
  readonly dict: MenuDict;
  readonly selected: boolean;
  readonly disabled: boolean;
  readonly onToggle: (id: string) => void;
}

export function DishDetailDialog({
  dish,
  open,
  onOpenChange,
  locale,
  dict,
  selected,
  disabled,
  onToggle,
}: DishDetailDialogProps) {
  if (!dish) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl gap-0 overflow-hidden p-0">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={dish.imageUrl}
            alt=""
            fill
            sizes="(min-width: 768px) 640px, 92vw"
            className="object-cover"
            priority
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
            {dish.tags.map((tag) => (
              <Badge key={tag} variant="accent" className="backdrop-blur-sm">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-6">
          <DialogTitle className="font-display text-2xl text-[color:var(--color-forest-deep)]">
            {dish.name[locale]}
          </DialogTitle>
          <DialogDescription className="mt-2 text-[color:var(--color-ash)]">
            {dish.description[locale]}
          </DialogDescription>

          <section className="mt-6">
            <p className="eyebrow mb-2">{dict.detail_macros}</p>
            <dl className="grid grid-cols-4 gap-3 rounded-[var(--radius-md)] bg-[color:var(--color-cream)] p-4">
              <DetailMacro label={dict.macros_kcal} value={`${dish.macros.kcal}`} />
              <DetailMacro label={dict.macros_protein} value={`${dish.macros.protein}g`} />
              <DetailMacro label={dict.macros_carbs} value={`${dish.macros.carbs}g`} />
              <DetailMacro label={dict.macros_fat} value={`${dish.macros.fat}g`} />
            </dl>
          </section>

          <section className="mt-6">
            <p className="eyebrow mb-2">{dict.detail_ingredients}</p>
            <ul className="flex flex-wrap gap-1.5">
              {dish.ingredients[locale].map((ingredient) => (
                <li
                  key={ingredient}
                  className="rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-cream)] px-3 py-1 text-sm text-[color:var(--color-espresso)]"
                >
                  {ingredient}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <p className="eyebrow mb-2">{dict.detail_allergens}</p>
            {dish.allergens.length === 0 ? (
              <p className="text-sm text-[color:var(--color-stone)]">
                {dict.detail_no_allergens}
              </p>
            ) : (
              <ul className="flex flex-wrap gap-1.5">
                {dish.allergens.map((allergen) => (
                  <li key={allergen}>
                    <Badge variant="outline">{allergen}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="eyebrow mb-2">{dict.detail_provenance}</p>
              <p className="text-sm text-[color:var(--color-ash)]">
                {dish.provenance[locale]}
              </p>
            </div>
            <div>
              <p className="eyebrow mb-2">{dict.detail_reheating}</p>
              <p className="text-sm text-[color:var(--color-ash)]">
                {dish.reheating[locale]}
              </p>
            </div>
          </section>
        </div>

        <footer className="border-t border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)] p-4">
          <button
            type="button"
            onClick={() => onToggle(dish.id)}
            disabled={disabled && !selected}
            className={cn(
              'inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 py-3 text-[0.9375rem] font-medium',
              'transition-[transform,box-shadow,background-color,color] duration-200 ease-[var(--ease-out-expo)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2',
              selected
                ? 'bg-[color:var(--color-forest)] text-[color:var(--color-cream)] hover:bg-[color:var(--color-forest-deep)]'
                : 'bg-[color:var(--color-sport-orange)] text-white hover:-translate-y-0.5 hover:bg-[color:var(--color-sport-orange-hot)] hover:shadow-[var(--shadow-glow-orange)]',
              disabled && !selected && 'cursor-not-allowed opacity-60 hover:translate-y-0',
            )}
          >
            {selected ? (
              <>
                <Check className="h-4 w-4" />
                {dict.detail_remove_from_week}
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                {dict.detail_add_to_week}
              </>
            )}
          </button>
        </footer>
      </DialogContent>
    </Dialog>
  );
}

function DetailMacro({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <dt className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-[color:var(--color-stone)]">
        {label}
      </dt>
      <dd className="font-display text-lg text-[color:var(--color-forest-deep)]">
        {value}
      </dd>
    </div>
  );
}
