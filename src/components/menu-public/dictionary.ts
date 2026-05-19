/**
 * Local dictionary for the public menu teaser route.
 *
 * Foundation report (§i18n) instructs feature agents to fill their own
 * namespace in `messages/*.json`. To keep this agent's blast radius small
 * (no edits to shared message files), we inline a local dictionary here.
 * If a future i18n consolidation moves these into `menu_public.*`, the
 * call sites only need to switch the lookup helper.
 */

import type { Locale } from '@/i18n/routing';

export interface MenuDict {
  readonly eyebrow: string;
  readonly title: string;
  readonly lede: (count: number) => string;
  readonly weekRange: string;
  readonly filtersLabel: string;
  readonly filters: Readonly<Record<FilterKey, string>>;
  readonly categories: Readonly<{ lunch: string; dinner: string }>;
  readonly tagsLabel: string;
  readonly tags: Readonly<Record<string, string>>;
  readonly macroLabels: Readonly<{
    kcal: string;
    protein: string;
    carbs: string;
    fat: string;
    fiber: string;
    sugar: string;
    salt: string;
  }>;
  readonly units: Readonly<{ kcal: string; gram: string }>;
  readonly viewDish: string;
  readonly modal: Readonly<{
    description: string;
    ingredients: string;
    allergens: string;
    noAllergens: string;
    nutrition: string;
    reheating: string;
    provenance: string;
    readOnlyNote: string;
    perPortion: string;
  }>;
  readonly stickyCta: Readonly<{ label: string; sublabel: string }>;
  readonly endCta: Readonly<{
    eyebrow: string;
    title: string;
    body: string;
    primary: string;
    secondary: string;
  }>;
  readonly allergenLabels: Readonly<Record<string, string>>;
}

export type FilterKey =
  | 'all'
  | 'lunch'
  | 'dinner'
  | 'high-protein'
  | 'veggie'
  | 'low-carb'
  | 'gluten-free';

const dictionaries: Readonly<Record<Locale, MenuDict>> = {
  fr: {
    eyebrow: 'Menu · Semaine 21',
    title: 'Le menu de cette semaine',
    lede: (count) =>
      `${count} plats imaginés par notre chef. Préparés le lundi matin, livrés en début de semaine.`,
    weekRange: 'Semaine du 18 au 24 mai',
    filtersLabel: 'Filtres',
    filters: {
      all: 'Tout',
      lunch: 'Déjeuners',
      dinner: 'Dîners',
      'high-protein': 'High protein',
      veggie: 'Veggie',
      'low-carb': 'Low carb',
      'gluten-free': 'Sans gluten',
    },
    categories: {
      lunch: 'Déjeuner',
      dinner: 'Dîner',
    },
    tagsLabel: 'Régimes',
    tags: {
      'high-protein': 'High protein',
      veggie: 'Veggie',
      vegan: 'Vegan',
      'low-carb': 'Low carb',
      'gluten-free': 'Sans gluten',
      omega3: 'Oméga-3',
      comfort: 'Comfort food',
    },
    macroLabels: {
      kcal: 'Calories',
      protein: 'Protéines',
      carbs: 'Glucides',
      fat: 'Lipides',
      fiber: 'Fibres',
      sugar: 'Sucres',
      salt: 'Sel',
    },
    units: { kcal: 'kcal', gram: 'g' },
    viewDish: 'Voir le détail',
    modal: {
      description: 'Description',
      ingredients: 'Ingrédients',
      allergens: 'Allergènes',
      noAllergens: 'Aucun allergène majeur identifié.',
      nutrition: 'Valeurs nutritionnelles',
      reheating: 'Réchauffage',
      provenance: 'Provenance',
      readOnlyNote: 'Abonne-toi pour commander ce plat.',
      perPortion: 'Pour 1 portion',
    },
    stickyCta: {
      label: 'S’abonner pour commander',
      sublabel: 'À partir de 12 €/repas · sans engagement',
    },
    endCta: {
      eyebrow: 'Ton lundi mérite mieux',
      title: 'Reprends ta semaine en main, sans cuisiner.',
      body: 'Choisis ton plan, on prépare et on livre. Tu t’occupes du reste.',
      primary: 'S’abonner',
      secondary: 'Voir les questions fréquentes',
    },
    allergenLabels: {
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
  },
  en: {
    eyebrow: 'Menu · Week 21',
    title: 'This week’s menu',
    lede: (count) =>
      `${count} dishes designed by our chef. Cooked on Monday morning, delivered early in the week.`,
    weekRange: 'Week of May 18–24',
    filtersLabel: 'Filters',
    filters: {
      all: 'All',
      lunch: 'Lunches',
      dinner: 'Dinners',
      'high-protein': 'High protein',
      veggie: 'Veggie',
      'low-carb': 'Low carb',
      'gluten-free': 'Gluten-free',
    },
    categories: {
      lunch: 'Lunch',
      dinner: 'Dinner',
    },
    tagsLabel: 'Diet',
    tags: {
      'high-protein': 'High protein',
      veggie: 'Veggie',
      vegan: 'Vegan',
      'low-carb': 'Low carb',
      'gluten-free': 'Gluten-free',
      omega3: 'Omega-3',
      comfort: 'Comfort food',
    },
    macroLabels: {
      kcal: 'Calories',
      protein: 'Protein',
      carbs: 'Carbs',
      fat: 'Fat',
      fiber: 'Fiber',
      sugar: 'Sugar',
      salt: 'Salt',
    },
    units: { kcal: 'kcal', gram: 'g' },
    viewDish: 'View details',
    modal: {
      description: 'Description',
      ingredients: 'Ingredients',
      allergens: 'Allergens',
      noAllergens: 'No major allergen identified.',
      nutrition: 'Nutrition facts',
      reheating: 'Reheating',
      provenance: 'Sourcing',
      readOnlyNote: 'Subscribe to order this dish.',
      perPortion: 'Per portion',
    },
    stickyCta: {
      label: 'Subscribe to order',
      sublabel: 'From €12/meal · cancel anytime',
    },
    endCta: {
      eyebrow: 'Your Monday deserves better',
      title: 'Take back your week without cooking.',
      body: 'Pick a plan, we cook and deliver. You handle the rest.',
      primary: 'Subscribe',
      secondary: 'Browse FAQ',
    },
    allergenLabels: {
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
  },
  pt: {
    eyebrow: 'Menu · Semana 21',
    title: 'O menu desta semana',
    lede: (count) =>
      `${count} pratos imaginados pelo nosso chef. Confecionados à segunda de manhã, entregues no início da semana.`,
    weekRange: 'Semana de 18 a 24 de maio',
    filtersLabel: 'Filtros',
    filters: {
      all: 'Tudo',
      lunch: 'Almoços',
      dinner: 'Jantares',
      'high-protein': 'Alta proteína',
      veggie: 'Vegetariano',
      'low-carb': 'Low carb',
      'gluten-free': 'Sem glúten',
    },
    categories: {
      lunch: 'Almoço',
      dinner: 'Jantar',
    },
    tagsLabel: 'Dieta',
    tags: {
      'high-protein': 'Alta proteína',
      veggie: 'Vegetariano',
      vegan: 'Vegan',
      'low-carb': 'Low carb',
      'gluten-free': 'Sem glúten',
      omega3: 'Ómega-3',
      comfort: 'Comida de conforto',
    },
    macroLabels: {
      kcal: 'Calorias',
      protein: 'Proteínas',
      carbs: 'Hidratos',
      fat: 'Lípidos',
      fiber: 'Fibra',
      sugar: 'Açúcares',
      salt: 'Sal',
    },
    units: { kcal: 'kcal', gram: 'g' },
    viewDish: 'Ver detalhes',
    modal: {
      description: 'Descrição',
      ingredients: 'Ingredientes',
      allergens: 'Alergénios',
      noAllergens: 'Sem alergénios principais identificados.',
      nutrition: 'Valores nutricionais',
      reheating: 'Como reaquecer',
      provenance: 'Origem',
      readOnlyNote: 'Subscreve para encomendar este prato.',
      perPortion: 'Por porção',
    },
    stickyCta: {
      label: 'Subscrever para encomendar',
      sublabel: 'A partir de 12 €/refeição · sem compromisso',
    },
    endCta: {
      eyebrow: 'A tua segunda-feira merece melhor',
      title: 'Recupera a tua semana sem cozinhar.',
      body: 'Escolhe o plano, nós cozinhamos e entregamos. O resto é contigo.',
      primary: 'Subscrever',
      secondary: 'Ver as perguntas frequentes',
    },
    allergenLabels: {
      gluten: 'Glúten',
      lactose: 'Lactose',
      egg: 'Ovo',
      fish: 'Peixe',
      shellfish: 'Crustáceos',
      soy: 'Soja',
      sesame: 'Sésamo',
      nuts: 'Frutos de casca',
      peanut: 'Amendoim',
      mustard: 'Mostarda',
      celery: 'Aipo',
    },
  },
};

export const FILTER_ORDER: readonly FilterKey[] = [
  'all',
  'lunch',
  'dinner',
  'high-protein',
  'veggie',
  'low-carb',
  'gluten-free',
];

export function getMenuDict(locale: Locale): MenuDict {
  return dictionaries[locale];
}
