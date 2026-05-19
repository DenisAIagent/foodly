/**
 * Public entry-point for the sample dish catalogue (PRD §7.3).
 *
 * Read-only dataset used by the public menu teaser to prove food quality.
 * The actual content lives in `./dishes/` shards (lunch + dinner) to stay
 * under the 800-line module ceiling. Consumers import from this single
 * module so a future migration to a real backend stays seamless.
 *
 * 16 dishes total — 7 lunch, 9 dinner — with full nutrition, allergens,
 * ingredients, provenance, and reheating notes in FR / EN / PT.
 */

import type { Dish } from './dishes/types';
import { LUNCH_DISHES } from './dishes/lunch';
import { DINNER_DISHES } from './dishes/dinner';

export type {
  Dish,
  DishAllergen,
  DishCategory,
  DishLocalized,
  DishLocalizedList,
  DishMacros,
  DishTag,
} from './dishes/types';

export const SAMPLE_DISHES: readonly Dish[] = [
  ...LUNCH_DISHES,
  ...DINNER_DISHES,
] as const;
