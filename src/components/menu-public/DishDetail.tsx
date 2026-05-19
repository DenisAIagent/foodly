'use client';

import Image from 'next/image';
import {
  AlertTriangle,
  Egg,
  Fish,
  Flame,
  Leaf,
  MapPin,
  Microwave,
  Milk,
  Nut,
  Shell,
  Sparkles,
  Wheat,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import type { Dish, DishAllergen, DishTag } from '@/data/sample-dishes';
import type { MenuDict } from './dictionary';
import { TAG_PILL_CLASSES } from './tag-styles';

interface DishDetailProps {
  readonly dish: Dish;
  readonly dict: MenuDict;
  readonly locale: Locale;
}

const ALLERGEN_ICONS: Readonly<Record<DishAllergen, LucideIcon>> = {
  gluten: Wheat,
  lactose: Milk,
  egg: Egg,
  fish: Fish,
  shellfish: Shell,
  soy: Leaf,
  sesame: Sparkles,
  nuts: Nut,
  peanut: Nut,
  mustard: AlertTriangle,
  celery: Leaf,
};

interface NutritionRow {
  readonly key: string;
  readonly label: string;
  readonly value: number;
  readonly unit: string;
}

/**
 * Detail content rendered inside the shared Dialog primitive.
 * No CTA-to-cart by design (PRD §7.3 — read-only menu teaser).
 */
export function DishDetail({ dish, dict, locale }: DishDetailProps) {
  const nutritionRows = buildNutritionRows(dish, dict);

  return (
    <article className="flex flex-col">
      <header className="relative aspect-[3/2] w-full overflow-hidden bg-[color:var(--color-mist)]">
        <Image
          src={dish.imageUrl}
          alt={dish.name[locale]}
          fill
          sizes="(min-width: 768px) 640px, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[color:var(--color-forest-deep)]/85 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[color:var(--color-cream)]/85">
            {dict.categories[dish.category]}
          </p>
          <h2 className="mt-1 text-[length:var(--text-h2)] leading-tight text-[color:var(--color-cream)]">
            {dish.name[locale]}
          </h2>
        </div>
      </header>

      <div className="grid gap-8 p-6 sm:p-8">
        {/* Tag row */}
        {dish.tags.length > 0 ? (
          <ul role="list" className="flex flex-wrap gap-2">
            {dish.tags.map((tag: DishTag) => (
              <li key={tag}>
                <span
                  className={cn(
                    'inline-flex items-center rounded-[var(--radius-pill)] border px-3 py-1',
                    'font-mono text-[0.6875rem] uppercase tracking-[0.14em]',
                    TAG_PILL_CLASSES[tag],
                  )}
                >
                  {dict.tags[tag] ?? tag}
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Long description — two paragraphs derived from the source */}
        <section aria-label={dict.modal.description} className="grid gap-3">
          <p className="text-[length:var(--text-base)] text-[color:var(--color-ash)]">
            {dish.description[locale]}
          </p>
          <p className="text-[length:var(--text-base)] text-[color:var(--color-ash)]">
            {longFormSecondary(dict)}
          </p>
        </section>

        {/* Ingredients + Allergens stacked column, side by side on wider */}
        <div className="grid gap-8 sm:grid-cols-5 sm:gap-10">
          <section
            aria-labelledby={`${dish.id}-ingredients`}
            className="sm:col-span-3"
          >
            <SectionHeading id={`${dish.id}-ingredients`}>
              {dict.modal.ingredients}
            </SectionHeading>
            <ul
              role="list"
              className={cn(
                'mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5',
                'text-[0.9375rem] text-[color:var(--color-ash)]',
              )}
            >
              {dish.ingredients[locale].map((ingredient) => (
                <li
                  key={ingredient}
                  className="flex items-baseline gap-2 leading-snug"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[color:var(--color-sage)]"
                  />
                  {ingredient}
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby={`${dish.id}-allergens`}
            className="sm:col-span-2"
          >
            <SectionHeading id={`${dish.id}-allergens`}>
              {dict.modal.allergens}
            </SectionHeading>
            {dish.allergens.length === 0 ? (
              <p className="mt-3 text-[0.875rem] text-[color:var(--color-stone)]">
                {dict.modal.noAllergens}
              </p>
            ) : (
              <ul role="list" className="mt-3 flex flex-wrap gap-2">
                {dish.allergens.map((allergen: DishAllergen) => {
                  const Icon = ALLERGEN_ICONS[allergen] ?? AlertTriangle;
                  return (
                    <li key={allergen}>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-[var(--radius-pill)]',
                          'border border-[color:var(--color-terracotta)]/25',
                          'bg-[color:var(--color-terracotta)]/[0.08]',
                          'px-2.5 py-1 text-[0.75rem] text-[color:var(--color-terracotta)]',
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden />
                        {dict.allergenLabels[allergen] ?? allergen}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        {/* Nutrition table */}
        <section aria-labelledby={`${dish.id}-nutrition`}>
          <SectionHeading id={`${dish.id}-nutrition`}>
            {dict.modal.nutrition}
            <span className="ml-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]">
              {dict.modal.perPortion}
            </span>
          </SectionHeading>
          <dl
            className={cn(
              'mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4',
              'rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/[0.08]',
              'bg-[color:var(--color-cream)] p-4',
            )}
          >
            {nutritionRows.map((row) => (
              <div
                key={row.key}
                className="flex flex-col gap-0.5 border-b border-[color:var(--color-forest)]/[0.06] py-1.5 last:border-b-0 sm:border-b-0"
              >
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
                  {row.label}
                </dt>
                <dd className="font-mono text-[1.0625rem] tabular-nums text-[color:var(--color-forest-deep)]">
                  {row.value}
                  <span className="ml-1 text-[0.75rem] text-[color:var(--color-stone)]">
                    {row.unit}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Reheating + Provenance */}
        <div className="grid gap-6 sm:grid-cols-2">
          <InfoBlock icon={Microwave} title={dict.modal.reheating}>
            {dish.reheating[locale]}
          </InfoBlock>
          <InfoBlock icon={MapPin} title={dict.modal.provenance}>
            {dish.provenance[locale]}
          </InfoBlock>
        </div>

        {/* Read-only note (no add-to-cart by design) */}
        <p
          className={cn(
            'flex items-center gap-2 rounded-[var(--radius-md)]',
            'border border-dashed border-[color:var(--color-forest)]/15',
            'bg-[color:var(--color-forest)]/[0.04] px-4 py-3',
            'text-[0.875rem] text-[color:var(--color-forest)]',
          )}
        >
          <Flame
            className="h-4 w-4 text-[color:var(--color-sport-orange)]"
            aria-hidden
          />
          {dict.modal.readOnlyNote}
        </p>
      </div>
    </article>
  );
}

interface SectionHeadingProps {
  readonly id: string;
  readonly children: React.ReactNode;
}

function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <h3
      id={id}
      className={cn(
        'font-display text-[0.875rem] uppercase tracking-[0.14em]',
        'text-[color:var(--color-forest-deep)]',
      )}
    >
      {children}
    </h3>
  );
}

interface InfoBlockProps {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly children: React.ReactNode;
}

function InfoBlock({ icon: Icon, title, children }: InfoBlockProps) {
  return (
    <section
      className={cn(
        'rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/[0.08]',
        'bg-[color:var(--color-paper)] p-4',
      )}
    >
      <h3
        className={cn(
          'flex items-center gap-2',
          'font-display text-[0.8125rem] uppercase tracking-[0.14em]',
          'text-[color:var(--color-forest-deep)]',
        )}
      >
        <Icon
          className="h-4 w-4 text-[color:var(--color-forest)]"
          aria-hidden
        />
        {title}
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-[color:var(--color-ash)]">
        {children}
      </p>
    </section>
  );
}

/**
 * Build the 8-row nutrition table from the dish macros, only including
 * optional fields when defined. `noUncheckedIndexedAccess` clean.
 */
function buildNutritionRows(dish: Dish, dict: MenuDict): readonly NutritionRow[] {
  const { macros } = dish;
  const { macroLabels, units } = dict;
  const rows: NutritionRow[] = [
    {
      key: 'kcal',
      label: macroLabels.kcal,
      value: macros.kcal,
      unit: units.kcal,
    },
    {
      key: 'protein',
      label: macroLabels.protein,
      value: macros.protein,
      unit: units.gram,
    },
    {
      key: 'carbs',
      label: macroLabels.carbs,
      value: macros.carbs,
      unit: units.gram,
    },
    {
      key: 'fat',
      label: macroLabels.fat,
      value: macros.fat,
      unit: units.gram,
    },
  ];
  if (typeof macros.fiber === 'number') {
    rows.push({
      key: 'fiber',
      label: macroLabels.fiber,
      value: macros.fiber,
      unit: units.gram,
    });
  }
  if (typeof macros.sugar === 'number') {
    rows.push({
      key: 'sugar',
      label: macroLabels.sugar,
      value: macros.sugar,
      unit: units.gram,
    });
  }
  if (typeof macros.salt === 'number') {
    rows.push({
      key: 'salt',
      label: macroLabels.salt,
      value: macros.salt,
      unit: units.gram,
    });
  }
  return rows;
}

/**
 * Second paragraph rendered under the description in the dialog.
 * Keeps marketing prose centralized so a copywriter can edit one place.
 */
function longFormSecondary(dict: MenuDict): string {
  if (dict.eyebrow.startsWith('Menu') && dict.endCta.primary === 'S’abonner') {
    return 'Préparé le lundi matin, conditionné en barquette compostable et livré au frais. Tu réchauffes, tu manges, tu reprends ta journée.';
  }
  if (dict.endCta.primary === 'Subscribe') {
    return 'Cooked Monday morning, packed in a compostable container and delivered chilled. Reheat, eat, get on with your day.';
  }
  return 'Confecionado à segunda-feira de manhã, embalado em recipiente compostável e entregue refrigerado. Reaquece, come e retoma o teu dia.';
}
