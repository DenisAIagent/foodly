/**
 * Local i18n dictionary for the dashboard + menu-selection surfaces.
 *
 * Owned by Agent 10. Lives outside the `messages/*.json` bundle on purpose:
 * the foundation contract explicitly reserves those files for the foundation
 * agent (the `app` namespace was left as `{}`). Once central namespacing is
 * stable we can lift these strings into `messages/*.json`.
 */

import type { Locale } from '@/i18n/routing';

export type Tag =
  | 'all'
  | 'lunch'
  | 'dinner'
  | 'high-protein'
  | 'veggie'
  | 'vegan'
  | 'low-carb'
  | 'gluten-free';

export interface MenuDict {
  // Dashboard
  readonly greeting: string;
  readonly greeting_named: string;
  readonly week_of: string;
  readonly meals_planned: string;
  readonly status_eyebrow: string;
  readonly status_awaiting_title: string;
  readonly status_awaiting_body: string;
  readonly status_awaiting_cta: string;
  readonly status_preparation_title: string;
  readonly status_preparation_body: string;
  readonly status_kitchen_title: string;
  readonly status_kitchen_body: string;
  readonly status_delivery_title: string;
  readonly status_delivery_body: string;
  readonly status_delivery_cta: string;
  readonly status_delivered_title: string;
  readonly status_delivered_body: string;
  readonly status_delivered_cta: string;
  readonly next_delivery_label: string;
  readonly next_delivery_window: string;
  readonly current_menu_label: string;
  readonly current_menu_empty: string;
  readonly current_menu_cta: string;
  readonly shortcuts_label: string;
  readonly shortcut_address: string;
  readonly shortcut_payment: string;
  readonly shortcut_pause: string;
  readonly week_preview_eyebrow: string;
  readonly week_preview_title: string;
  readonly week_preview_cta: string;
  // Menu selection page
  readonly menu_title: string;
  readonly counter_x_of_y: string;
  readonly cutoff_label: string;
  readonly cutoff_thursday: string;
  readonly filter_all: string;
  readonly filter_lunch: string;
  readonly filter_dinner: string;
  readonly filter_high_protein: string;
  readonly filter_veggie: string;
  readonly filter_vegan: string;
  readonly filter_low_carb: string;
  readonly filter_gluten_free: string;
  readonly action_add: string;
  readonly action_remove: string;
  readonly action_added: string;
  readonly action_sold_out: string;
  readonly detail_add_to_week: string;
  readonly detail_remove_from_week: string;
  readonly detail_ingredients: string;
  readonly detail_allergens: string;
  readonly detail_no_allergens: string;
  readonly detail_macros: string;
  readonly detail_provenance: string;
  readonly detail_reheating: string;
  readonly macros_kcal: string;
  readonly macros_protein: string;
  readonly macros_carbs: string;
  readonly macros_fat: string;
  readonly basket_title: string;
  readonly basket_subtotal: string;
  readonly basket_validate: string;
  readonly basket_mobile_collapsed: string;
  readonly basket_mobile_open: string;
  readonly basket_helper_more: string;
  readonly basket_helper_too_many: string;
  readonly basket_helper_ready: string;
  readonly basket_remove_aria: string;
  readonly confirm_title: string;
  readonly confirm_body: string;
  readonly confirm_cta: string;
  readonly confirmed_toast: string;
  readonly empty_title: string;
  readonly empty_body: string;
  // Modes
  readonly preview_title: string;
  readonly preview_body: string;
  readonly preview_countdown_label: string;
  readonly preview_d: string;
  readonly preview_h: string;
  readonly preview_m: string;
  readonly preview_s: string;
  readonly locked_eyebrow: string;
  readonly locked_title: string;
  readonly locked_body: string;
  readonly locked_cta: string;
  readonly consuming_title: string;
  readonly consuming_body: string;
  readonly debug_label: string;
  readonly debug_open: string;
  readonly debug_preview: string;
  readonly debug_locked: string;
  readonly debug_consuming: string;
}

const fr: MenuDict = {
  greeting: 'Bonjour',
  greeting_named: 'Bonjour {name}',
  week_of: 'Semaine du {date}',
  meals_planned: '{count} repas planifiés',
  status_eyebrow: 'Ta commande',
  status_awaiting_title: 'En attente de ta sélection',
  status_awaiting_body:
    'Tu as jusqu’à jeudi 23h59 pour choisir tes 10 plats. Prends ton temps — on garde le frigo prêt.',
  status_awaiting_cta: 'Choisir mon menu',
  status_preparation_title: 'Sélection validée',
  status_preparation_body:
    'Tes plats sont en file de production. Tu n’as rien à faire d’ici la livraison.',
  status_kitchen_title: 'En cuisine',
  status_kitchen_body:
    'Le chef cuisine ta commande ce matin. Mise en barquette dans la foulée.',
  status_delivery_title: 'En livraison',
  status_delivery_body: 'Ton livreur est en route. Suis-le en direct.',
  status_delivery_cta: 'Voir le statut',
  status_delivered_title: 'Livré. Bon appétit.',
  status_delivered_body:
    'Ta commande de la semaine est arrivée. Réchauffe doucement, savoure.',
  status_delivered_cta: 'Voir l’historique',
  next_delivery_label: 'Prochaine livraison',
  next_delivery_window: 'Créneau 18h — 21h',
  current_menu_label: 'Ton menu actuel',
  current_menu_empty: 'Aucun plat encore sélectionné.',
  current_menu_cta: 'Voir le détail',
  shortcuts_label: 'Raccourcis',
  shortcut_address: 'Modifier l’adresse',
  shortcut_payment: 'Modifier le paiement',
  shortcut_pause: 'Mettre en pause',
  week_preview_eyebrow: 'Aperçu',
  week_preview_title: 'Le menu de la semaine',
  week_preview_cta: 'Voir tous mes plats',

  menu_title: 'Compose ton menu',
  counter_x_of_y: '{n} / 10 plats sélectionnés',
  cutoff_label: 'Cut-off',
  cutoff_thursday: 'jeudi 23h59',
  filter_all: 'Tout',
  filter_lunch: 'Déjeuners',
  filter_dinner: 'Dîners',
  filter_high_protein: 'High protein',
  filter_veggie: 'Veggie',
  filter_vegan: 'Vegan',
  filter_low_carb: 'Low carb',
  filter_gluten_free: 'Sans gluten',
  action_add: 'Ajouter',
  action_remove: 'Retirer',
  action_added: 'Sélectionné',
  action_sold_out: 'Épuisé',
  detail_add_to_week: 'Ajouter à ma semaine',
  detail_remove_from_week: 'Retirer de ma semaine',
  detail_ingredients: 'Ingrédients',
  detail_allergens: 'Allergènes',
  detail_no_allergens: 'Aucun allergène déclaré.',
  detail_macros: 'Macros',
  detail_provenance: 'Provenance',
  detail_reheating: 'Réchauffage',
  macros_kcal: 'kcal',
  macros_protein: 'prot',
  macros_carbs: 'gluc',
  macros_fat: 'lip',
  basket_title: 'Ma semaine',
  basket_subtotal: 'Total estimé',
  basket_validate: 'Valider mon menu',
  basket_mobile_collapsed: '{count} plats · Voir mon menu',
  basket_mobile_open: 'Replier',
  basket_helper_more: 'Encore {n} {n, plural, one {plat} other {plats}} à choisir',
  basket_helper_too_many: 'Maximum 10 plats. Retire-en {n}.',
  basket_helper_ready: 'Ton menu est prêt à valider.',
  basket_remove_aria: 'Retirer ce plat',
  confirm_title: 'Confirmer mon menu',
  confirm_body:
    'Tu valides ta sélection pour la semaine. Tu peux encore la modifier jusqu’au cut-off jeudi 23h59.',
  confirm_cta: 'Confirmer',
  confirmed_toast: 'Menu validé. À lundi.',
  empty_title: 'Aucun plat sélectionné',
  empty_body: 'Commence par ton premier choix dans la grille.',

  preview_title: 'Le menu de la semaine prochaine arrive jeudi.',
  preview_body:
    'Le chef finalise les recettes et les approvisionnements. Reviens jeudi à 9h pour composer ta semaine.',
  preview_countdown_label: 'Ouverture dans',
  preview_d: 'j',
  preview_h: 'h',
  preview_m: 'min',
  preview_s: 's',
  locked_eyebrow: 'Verrouillé',
  locked_title: 'Ta sélection est verrouillée.',
  locked_body: 'Livraison lundi entre 18h et 21h. On s’occupe du reste.',
  locked_cta: 'Voir ma commande',
  consuming_title: 'Bon appétit.',
  consuming_body: 'Ta semaine est entamée. Reviens jeudi pour la semaine prochaine.',
  debug_label: 'Mode démo',
  debug_open: 'Ouvert',
  debug_preview: 'Aperçu',
  debug_locked: 'Verrouillé',
  debug_consuming: 'En cours',
};

const en: MenuDict = {
  greeting: 'Hi',
  greeting_named: 'Hi {name}',
  week_of: 'Week of {date}',
  meals_planned: '{count} meals planned',
  status_eyebrow: 'Your order',
  status_awaiting_title: 'Waiting for your selection',
  status_awaiting_body:
    'You have until Thursday 11:59pm to pick your 10 meals. Take your time — we’ll keep the fridge ready.',
  status_awaiting_cta: 'Pick my menu',
  status_preparation_title: 'Selection confirmed',
  status_preparation_body:
    'Your meals are queued for production. Nothing to do until delivery.',
  status_kitchen_title: 'In the kitchen',
  status_kitchen_body: 'The chef is cooking your order today. Packed right after.',
  status_delivery_title: 'Out for delivery',
  status_delivery_body: 'Your courier is on the way. Track them live.',
  status_delivery_cta: 'View status',
  status_delivered_title: 'Delivered. Enjoy.',
  status_delivered_body: 'Your week is here. Reheat gently, savor.',
  status_delivered_cta: 'See history',
  next_delivery_label: 'Next delivery',
  next_delivery_window: 'Window 6pm — 9pm',
  current_menu_label: 'Your current menu',
  current_menu_empty: 'No dish selected yet.',
  current_menu_cta: 'See details',
  shortcuts_label: 'Shortcuts',
  shortcut_address: 'Update address',
  shortcut_payment: 'Update payment',
  shortcut_pause: 'Pause subscription',
  week_preview_eyebrow: 'Preview',
  week_preview_title: 'This week’s menu',
  week_preview_cta: 'See all my meals',

  menu_title: 'Compose your menu',
  counter_x_of_y: '{n} / 10 meals selected',
  cutoff_label: 'Cut-off',
  cutoff_thursday: 'Thursday 11:59pm',
  filter_all: 'All',
  filter_lunch: 'Lunch',
  filter_dinner: 'Dinner',
  filter_high_protein: 'High protein',
  filter_veggie: 'Veggie',
  filter_vegan: 'Vegan',
  filter_low_carb: 'Low carb',
  filter_gluten_free: 'Gluten-free',
  action_add: 'Add',
  action_remove: 'Remove',
  action_added: 'Selected',
  action_sold_out: 'Sold out',
  detail_add_to_week: 'Add to my week',
  detail_remove_from_week: 'Remove from my week',
  detail_ingredients: 'Ingredients',
  detail_allergens: 'Allergens',
  detail_no_allergens: 'No declared allergens.',
  detail_macros: 'Macros',
  detail_provenance: 'Provenance',
  detail_reheating: 'Reheating',
  macros_kcal: 'kcal',
  macros_protein: 'prot',
  macros_carbs: 'carbs',
  macros_fat: 'fat',
  basket_title: 'My week',
  basket_subtotal: 'Estimated total',
  basket_validate: 'Confirm my menu',
  basket_mobile_collapsed: '{count} meals · View my menu',
  basket_mobile_open: 'Collapse',
  basket_helper_more: '{n} more {n, plural, one {meal} other {meals}} to pick',
  basket_helper_too_many: 'Maximum 10 meals. Remove {n}.',
  basket_helper_ready: 'Your menu is ready to confirm.',
  basket_remove_aria: 'Remove this meal',
  confirm_title: 'Confirm my menu',
  confirm_body:
    'You’re confirming your selection for the week. You can still edit it until the Thursday 11:59pm cut-off.',
  confirm_cta: 'Confirm',
  confirmed_toast: 'Menu confirmed. See you Monday.',
  empty_title: 'No meal selected',
  empty_body: 'Start with your first pick from the grid.',

  preview_title: 'Next week’s menu drops on Thursday.',
  preview_body:
    'The chef is finalising recipes and sourcing. Come back Thursday at 9am to compose your week.',
  preview_countdown_label: 'Opens in',
  preview_d: 'd',
  preview_h: 'h',
  preview_m: 'm',
  preview_s: 's',
  locked_eyebrow: 'Locked',
  locked_title: 'Your selection is locked.',
  locked_body: 'Delivery Monday between 6pm and 9pm. We’ll take it from here.',
  locked_cta: 'View my order',
  consuming_title: 'Enjoy.',
  consuming_body: 'Your week is underway. Come back Thursday for next week.',
  debug_label: 'Demo mode',
  debug_open: 'Open',
  debug_preview: 'Preview',
  debug_locked: 'Locked',
  debug_consuming: 'Underway',
};

const pt: MenuDict = {
  greeting: 'Olá',
  greeting_named: 'Olá {name}',
  week_of: 'Semana de {date}',
  meals_planned: '{count} refeições planeadas',
  status_eyebrow: 'A tua encomenda',
  status_awaiting_title: 'À espera da tua seleção',
  status_awaiting_body:
    'Tens até quinta às 23h59 para escolher as 10 refeições. Sem pressa — guardamos o frigorífico.',
  status_awaiting_cta: 'Escolher o meu menu',
  status_preparation_title: 'Seleção confirmada',
  status_preparation_body:
    'As refeições estão em produção. Nada a fazer até à entrega.',
  status_kitchen_title: 'Na cozinha',
  status_kitchen_body:
    'O chef está a cozinhar a tua encomenda hoje. Embalamos logo a seguir.',
  status_delivery_title: 'Em entrega',
  status_delivery_body: 'O teu estafeta vem a caminho. Acompanha em direto.',
  status_delivery_cta: 'Ver estado',
  status_delivered_title: 'Entregue. Bom apetite.',
  status_delivered_body:
    'A tua semana chegou. Aquece com calma, saboreia.',
  status_delivered_cta: 'Ver histórico',
  next_delivery_label: 'Próxima entrega',
  next_delivery_window: 'Janela 18h — 21h',
  current_menu_label: 'O teu menu atual',
  current_menu_empty: 'Ainda sem refeições escolhidas.',
  current_menu_cta: 'Ver detalhes',
  shortcuts_label: 'Atalhos',
  shortcut_address: 'Alterar morada',
  shortcut_payment: 'Alterar pagamento',
  shortcut_pause: 'Pausar subscrição',
  week_preview_eyebrow: 'Prévia',
  week_preview_title: 'O menu desta semana',
  week_preview_cta: 'Ver todas as minhas refeições',

  menu_title: 'Compõe o teu menu',
  counter_x_of_y: '{n} / 10 refeições escolhidas',
  cutoff_label: 'Cut-off',
  cutoff_thursday: 'quinta 23h59',
  filter_all: 'Tudo',
  filter_lunch: 'Almoços',
  filter_dinner: 'Jantares',
  filter_high_protein: 'Alto proteico',
  filter_veggie: 'Vegetariano',
  filter_vegan: 'Vegan',
  filter_low_carb: 'Low carb',
  filter_gluten_free: 'Sem glúten',
  action_add: 'Adicionar',
  action_remove: 'Remover',
  action_added: 'Selecionado',
  action_sold_out: 'Esgotado',
  detail_add_to_week: 'Adicionar à semana',
  detail_remove_from_week: 'Remover da semana',
  detail_ingredients: 'Ingredientes',
  detail_allergens: 'Alergénios',
  detail_no_allergens: 'Sem alergénios declarados.',
  detail_macros: 'Macros',
  detail_provenance: 'Origem',
  detail_reheating: 'Aquecer',
  macros_kcal: 'kcal',
  macros_protein: 'prot',
  macros_carbs: 'hc',
  macros_fat: 'lip',
  basket_title: 'A minha semana',
  basket_subtotal: 'Total estimado',
  basket_validate: 'Confirmar o meu menu',
  basket_mobile_collapsed: '{count} refeições · Ver o meu menu',
  basket_mobile_open: 'Fechar',
  basket_helper_more:
    'Falta(m) {n} {n, plural, one {refeição} other {refeições}} para escolher',
  basket_helper_too_many: 'Máximo 10 refeições. Remove {n}.',
  basket_helper_ready: 'O teu menu está pronto a confirmar.',
  basket_remove_aria: 'Remover esta refeição',
  confirm_title: 'Confirmar o meu menu',
  confirm_body:
    'Vais confirmar a tua seleção para a semana. Ainda podes editar até quinta às 23h59.',
  confirm_cta: 'Confirmar',
  confirmed_toast: 'Menu confirmado. Até segunda.',
  empty_title: 'Nenhuma refeição escolhida',
  empty_body: 'Começa pela primeira escolha na grelha.',

  preview_title: 'O menu da próxima semana abre quinta-feira.',
  preview_body:
    'O chef finaliza receitas e produtores. Volta quinta às 9h para compor a tua semana.',
  preview_countdown_label: 'Abre em',
  preview_d: 'd',
  preview_h: 'h',
  preview_m: 'min',
  preview_s: 's',
  locked_eyebrow: 'Bloqueado',
  locked_title: 'A tua seleção está bloqueada.',
  locked_body: 'Entrega segunda entre as 18h e as 21h. Tratamos do resto.',
  locked_cta: 'Ver a encomenda',
  consuming_title: 'Bom apetite.',
  consuming_body: 'A tua semana começou. Volta quinta para a próxima semana.',
  debug_label: 'Modo demo',
  debug_open: 'Aberto',
  debug_preview: 'Prévia',
  debug_locked: 'Bloqueado',
  debug_consuming: 'Em curso',
};

export const MENU_DICT: Readonly<Record<Locale, MenuDict>> = { fr, en, pt };

/** Pick the dict for a given locale (safe at runtime, falls back to FR). */
export function pickMenuDict(locale: string): MenuDict {
  if (locale === 'en') return en;
  if (locale === 'pt') return pt;
  return fr;
}
