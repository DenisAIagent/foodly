'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { Info } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { Dish, DishTag } from '@/data/sample-dishes';
import { getMenuDict, type MenuDict } from './dictionary';
import { TAG_PILL_CLASSES } from './tag-styles';
import { DishDetail } from './DishDetail';

interface DishCardGridProps {
  readonly dishes: readonly Dish[];
  readonly locale: Locale;
}

/**
 * Client island that owns:
 *   1. The dish grid (3/2/1 columns).
 *   2. The selected-dish state.
 *   3. The detail dialog rendered once at root.
 *
 * Cards stay declarative — server data flows in via props and the
 * selected dish is identified by id only (immutable read-only access).
 */
export function DishCardGrid({ dishes, locale }: DishCardGridProps) {
  const dict = getMenuDict(locale);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleOpen = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const handleOpenChange = useCallback((open: boolean) => {
    if (!open) {
      setSelectedId(null);
    }
  }, []);

  const selected = selectedId
    ? (dishes.find((dish) => dish.id === selectedId) ?? null)
    : null;

  return (
    <>
      <ul
        role="list"
        className={cn(
          'container-edge mx-auto grid max-w-[1200px] gap-6 pb-24',
          'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {dishes.map((dish, index) => (
          <li key={dish.id}>
            <DishCard
              dish={dish}
              dict={dict}
              locale={locale}
              priority={index < 3}
              onClick={() => handleOpen(dish.id)}
            />
          </li>
        ))}
      </ul>

      <Dialog open={selected !== null} onOpenChange={handleOpenChange}>
        <DialogContent
          className={cn(
            'max-w-2xl gap-0 overflow-hidden p-0',
            'max-h-[90vh] overflow-y-auto',
          )}
        >
          {/* Title/description must exist for a11y even before selection */}
          <DialogTitle className="sr-only">
            {selected ? selected.name[locale] : dict.viewDish}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {selected ? selected.description[locale] : ''}
          </DialogDescription>
          {selected ? (
            <DishDetail dish={selected} dict={dict} locale={locale} />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

interface DishCardProps {
  readonly dish: Dish;
  readonly dict: MenuDict;
  readonly locale: Locale;
  readonly priority: boolean;
  readonly onClick: () => void;
}

/**
 * Single dish card — image, name, 1-line description, 2-3 regime badges,
 * macro row in mono. The whole card is a button so the entire surface is
 * clickable while keeping a single accessible name.
 */
function DishCard({ dish, dict, locale, priority, onClick }: DishCardProps) {
  // Limit visible badges to 3 to preserve hierarchy on small cards.
  const visibleTags: readonly DishTag[] = dish.tags.slice(0, 3);
  const macroUnits = dict.units;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group relative flex w-full flex-col overflow-hidden text-left',
        'rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/[0.08]',
        'bg-[color:var(--color-paper)]',
        'transition-[transform,box-shadow,border-color] duration-[var(--duration-normal)]',
        'ease-[var(--ease-out-expo)]',
        'hover:-translate-y-0.5 hover:border-[color:var(--color-forest)]/20',
        'hover:shadow-[var(--shadow-elevated)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
      )}
      aria-label={`${dish.name[locale]} — ${dict.viewDish}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[color:var(--color-mist)]">
        <Image
          src={dish.imageUrl}
          alt={dish.name[locale]}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className={cn(
            'object-cover transition-transform duration-[600ms] ease-[var(--ease-out-expo)]',
            'group-hover:scale-[1.03] motion-reduce:group-hover:scale-100',
          )}
        />
        <span
          className={cn(
            'absolute left-3 top-3 inline-flex items-center gap-1',
            'rounded-[var(--radius-pill)] border border-[color:var(--color-paper)]/40',
            'bg-[color:var(--color-forest-deep)]/70 px-2.5 py-1 text-[0.625rem] backdrop-blur',
            'font-mono uppercase tracking-[0.14em] text-[color:var(--color-cream)]',
          )}
        >
          {dict.categories[dish.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-[length:var(--text-h3)] leading-tight">
          {dish.name[locale]}
        </h3>
        <p className="text-[0.9375rem] text-[color:var(--color-ash)]">
          {dish.description[locale]}
        </p>

        {visibleTags.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className={cn(
                  'inline-flex items-center rounded-[var(--radius-pill)] border px-2.5 py-0.5',
                  'font-mono text-[0.625rem] uppercase tracking-[0.14em]',
                  TAG_PILL_CLASSES[tag],
                )}
              >
                {dict.tags[tag] ?? tag}
              </span>
            ))}
          </div>
        ) : null}

        <dl
          className={cn(
            'mt-auto grid grid-cols-4 border-t border-[color:var(--color-forest)]/[0.07] pt-4',
            'gap-x-2',
          )}
          aria-label={dict.modal.nutrition}
        >
          <Macro
            label={dict.macroLabels.kcal}
            value={dish.macros.kcal}
            unit={macroUnits.kcal}
          />
          <Macro
            label={dict.macroLabels.protein}
            value={dish.macros.protein}
            unit={macroUnits.gram}
          />
          <Macro
            label={dict.macroLabels.fat}
            value={dish.macros.fat}
            unit={macroUnits.gram}
          />
          <Macro
            label={dict.macroLabels.carbs}
            value={dish.macros.carbs}
            unit={macroUnits.gram}
          />
        </dl>

        <span
          className={cn(
            'mt-1 inline-flex items-center gap-1.5 text-[0.8125rem]',
            'font-medium text-[color:var(--color-forest)]',
            'transition-transform duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]',
            'group-hover:translate-x-0.5',
          )}
        >
          <Info className="h-3.5 w-3.5" aria-hidden />
          {dict.viewDish}
        </span>
      </div>
    </button>
  );
}

interface MacroProps {
  readonly label: string;
  readonly value: number;
  readonly unit: string;
}

function Macro({ label, value, unit }: MacroProps) {
  return (
    <div className="flex flex-col">
      <dt
        className={cn(
          'font-mono text-[0.625rem] uppercase tracking-[0.14em]',
          'text-[color:var(--color-stone)]',
        )}
      >
        {label}
      </dt>
      <dd
        className={cn(
          'font-mono text-[0.9375rem] tabular-nums',
          'text-[color:var(--color-forest-deep)]',
        )}
      >
        <span className="text-[color:var(--color-forest-deep)]">{value}</span>
        <span className="ml-0.5 text-[0.6875rem] text-[color:var(--color-stone)]">
          {unit}
        </span>
      </dd>
    </div>
  );
}

