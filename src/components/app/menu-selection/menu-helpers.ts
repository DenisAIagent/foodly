/**
 * Pure helpers for the menu-selection surface (no React, no DOM).
 * Owned by Agent 10.
 */

import type { Dish, DishMacros, DishTag } from '@/data/sample-dishes';
import type { Tag } from './menu-i18n';

/** Tag set the filter bar exposes. `all` always wins. */
export const FILTER_TAGS: readonly Tag[] = [
  'all',
  'lunch',
  'dinner',
  'high-protein',
  'veggie',
  'vegan',
  'low-carb',
  'gluten-free',
];

/** Tag → translation key (for the chip label). */
export const FILTER_LABEL_KEY: Readonly<Record<Tag, string>> = {
  all: 'filter_all',
  lunch: 'filter_lunch',
  dinner: 'filter_dinner',
  'high-protein': 'filter_high_protein',
  veggie: 'filter_veggie',
  vegan: 'filter_vegan',
  'low-carb': 'filter_low_carb',
  'gluten-free': 'filter_gluten_free',
};

/**
 * Apply the active filter set to the dish list (AND-combined).
 * `all` disables filtering. `lunch` / `dinner` filter on `category`,
 * everything else filters on `tags`.
 */
export function filterDishes(
  dishes: readonly Dish[],
  active: ReadonlySet<Tag>,
): readonly Dish[] {
  if (active.size === 0 || active.has('all')) return dishes;
  return dishes.filter((dish) => {
    for (const tag of active) {
      if (tag === 'all') continue;
      if (tag === 'lunch' || tag === 'dinner') {
        if (dish.category !== tag) return false;
        continue;
      }
      const dishTag = tag as DishTag;
      if (!dish.tags.includes(dishTag)) return false;
    }
    return true;
  });
}

/** Sum the macros across a dish list. */
export function sumMacros(dishes: readonly Dish[]): DishMacros {
  return dishes.reduce<DishMacros>(
    (acc, dish) => ({
      kcal: acc.kcal + dish.macros.kcal,
      protein: acc.protein + dish.macros.protein,
      carbs: acc.carbs + dish.macros.carbs,
      fat: acc.fat + dish.macros.fat,
    }),
    { kcal: 0, protein: 0, carbs: 0, fat: 0 },
  );
}

/** Locale-aware long date ("Lundi 25 mai"). */
export function formatLongDate(date: Date, locale: string): string {
  const intl = new Intl.DateTimeFormat(localeToBcp47(locale), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return capitalizeFirst(intl.format(date));
}

/** Short, no-weekday form ("25 mai 2026"). */
export function formatShortDate(date: Date, locale: string): string {
  const intl = new Intl.DateTimeFormat(localeToBcp47(locale), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return intl.format(date);
}

/** "25 — 31 mai 2026" style range, locale-aware. */
export function formatRange(start: Date, end: Date, locale: string): string {
  const intl = new Intl.DateTimeFormat(localeToBcp47(locale), {
    day: 'numeric',
    month: 'short',
  });
  const intlEnd = new Intl.DateTimeFormat(localeToBcp47(locale), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return `${intl.format(start)} — ${intlEnd.format(end)}`;
}

function localeToBcp47(locale: string): string {
  if (locale === 'fr') return 'fr-FR';
  if (locale === 'pt') return 'pt-PT';
  return 'en-GB';
}

function capitalizeFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toLocaleUpperCase() + value.slice(1);
}

/** Compute remaining time until target as { d, h, m, s }. Clamped at 0. */
export function diffParts(target: Date, now: Date): {
  readonly d: number;
  readonly h: number;
  readonly m: number;
  readonly s: number;
  readonly done: boolean;
} {
  const delta = Math.max(0, target.getTime() - now.getTime());
  const d = Math.floor(delta / 86_400_000);
  const h = Math.floor((delta % 86_400_000) / 3_600_000);
  const m = Math.floor((delta % 3_600_000) / 60_000);
  const s = Math.floor((delta % 60_000) / 1000);
  return { d, h, m, s, done: delta === 0 };
}

/** Interpolate a `{token}` template with a key→value map. */
export function interpolate(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(/\{(\w+)(?:,\s*plural,\s*one\s*\{([^}]*)\}\s*other\s*\{([^}]*)\})?\}/g, (_, key, oneForm, otherForm) => {
    const value = values[key];
    if (value === undefined) return '';
    if (oneForm !== undefined && otherForm !== undefined) {
      return Number(value) === 1 ? oneForm : otherForm;
    }
    return String(value);
  });
}
