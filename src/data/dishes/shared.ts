/**
 * Reheating and provenance fragments shared across multiple dishes.
 * Kept in a single module so a copy update touches one place.
 */

import type { DishLocalized } from './types';

export const REHEAT_MICRO: DishLocalized = {
  fr: 'Micro-ondes 2 min 30 à 750 W, couvercle entrouvert. Ou poêle 4 min à feu moyen avec une cuillère d’eau.',
  en: 'Microwave 2 min 30 at 750 W with the lid slightly open. Or pan 4 min on medium heat with a spoon of water.',
  pt: 'Micro-ondas 2 min 30 a 750 W com a tampa entreaberta. Ou frigideira 4 min em lume médio com uma colher de água.',
};

export const REHEAT_OVEN: DishLocalized = {
  fr: 'Four 8 min à 160 °C dans un plat couvert, ou poêle 5 min avec une cuillère d’eau.',
  en: 'Oven 8 min at 160 °C in a covered dish, or pan 5 min with a spoon of water.',
  pt: 'Forno 8 min a 160 °C num prato tapado, ou frigideira 5 min com uma colher de água.',
};

export const REHEAT_COLD: DishLocalized = {
  fr: 'À déguster froid, sorti du frigo 10 min à l’avance. Mélange la vinaigrette juste avant.',
  en: 'Eat cold, take out of the fridge 10 min ahead. Toss the dressing right before serving.',
  pt: 'Servir frio, retirar do frigorífico 10 min antes. Misturar o molho mesmo antes de servir.',
};

export const PROVENANCE_VEG: DishLocalized = {
  fr: 'Légumes : maraîcher bio de Setúbal · Huile d’olive : Alentejo DOP.',
  en: 'Vegetables: organic farm in Setúbal · Olive oil: Alentejo DOP.',
  pt: 'Legumes: produtor biológico de Setúbal · Azeite: Alentejo DOP.',
};

export const PROVENANCE_FISH: DishLocalized = {
  fr: 'Poisson : pêche locale Cascais · Légumes : maraîcher bio de Setúbal.',
  en: 'Fish: local catch from Cascais · Vegetables: organic farm in Setúbal.',
  pt: 'Peixe: pesca local de Cascais · Legumes: produtor biológico de Setúbal.',
};

export const PROVENANCE_CHICKEN: DishLocalized = {
  fr: 'Volaille : élevage plein air Ribatejo · Légumes : maraîcher bio de Setúbal.',
  en: 'Poultry: free-range farm in Ribatejo · Vegetables: organic farm in Setúbal.',
  pt: 'Aves: criação ao ar livre no Ribatejo · Legumes: produtor biológico de Setúbal.',
};

export const PROVENANCE_BEEF: DishLocalized = {
  fr: 'Bœuf : élevage Mertolengo, Alentejo · Aromates : herbes fraîches du jour.',
  en: 'Beef: Mertolengo cattle, Alentejo · Aromatics: fresh herbs of the day.',
  pt: 'Vaca: criação Mertolenga, Alentejo · Aromáticos: ervas frescas do dia.',
};

export function buildImage(id: string): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;
}
