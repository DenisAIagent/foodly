/**
 * Type-only module for the dish catalogue.
 * Imported by the dataset shards and by every consumer component.
 */

export type DishTag =
  | 'high-protein'
  | 'veggie'
  | 'vegan'
  | 'low-carb'
  | 'gluten-free'
  | 'omega3'
  | 'comfort';

export type DishCategory = 'lunch' | 'dinner';

export type DishAllergen =
  | 'gluten'
  | 'lactose'
  | 'egg'
  | 'fish'
  | 'shellfish'
  | 'soy'
  | 'sesame'
  | 'nuts'
  | 'peanut'
  | 'mustard'
  | 'celery';

export interface DishLocalized {
  fr: string;
  en: string;
  pt: string;
}

export interface DishLocalizedList {
  fr: readonly string[];
  en: readonly string[];
  pt: readonly string[];
}

export interface DishMacros {
  readonly kcal: number;
  readonly protein: number;
  readonly carbs: number;
  readonly fat: number;
  readonly fiber?: number;
  readonly sugar?: number;
  readonly salt?: number;
}

export interface Dish {
  readonly id: string;
  readonly slug: string;
  readonly name: DishLocalized;
  readonly description: DishLocalized;
  readonly imageUrl: string;
  readonly category: DishCategory;
  readonly tags: readonly DishTag[];
  readonly macros: DishMacros;
  readonly allergens: readonly DishAllergen[];
  readonly ingredients: DishLocalizedList;
  readonly provenance: DishLocalized;
  readonly reheating: DishLocalized;
}
