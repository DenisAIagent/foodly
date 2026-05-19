/**
 * Local dictionary for /app/order and /app/history.
 *
 * Following the same convention as `components/menu-public/dictionary.ts`:
 * we keep agent blast radius small by avoiding shared `messages/*.json`
 * edits. Consumed via `getOrderDict(locale)`.
 */

import type { Locale } from '@/i18n/routing';

export type OrderStatusStep =
  | 'selection-validated'
  | 'preparation'
  | 'in-kitchen'
  | 'in-delivery'
  | 'delivered';

export interface OrderTimelineStep {
  readonly key: OrderStatusStep;
  readonly label: string;
  readonly timestamp: string;
}

export interface OrderDict {
  // Page header
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;

  // Timeline
  readonly timelineHeading: string;
  readonly timelineSrLabel: string;
  readonly steps: readonly OrderTimelineStep[];
  readonly statusBadgeAhead: string;
  readonly statusBadgeCurrent: string;
  readonly statusBadgeDone: string;

  // Détails commande
  readonly detailsTitle: string;
  readonly detailsSubtitle: string;
  readonly dishCountLabel: (count: number) => string;
  readonly perPortion: string;
  readonly allergensLabel: string;
  readonly noAllergens: string;
  readonly macroProtein: string;
  readonly macroCarbs: string;
  readonly macroFat: string;
  readonly kcalUnit: string;
  readonly gramUnit: string;
  readonly categoryLunch: string;
  readonly categoryDinner: string;

  // Adresse + créneau
  readonly addressTitle: string;
  readonly addressLine1: string;
  readonly addressLine2: string;
  readonly slotLabel: string;
  readonly slotValue: string;
  readonly contactLabel: string;
  readonly contactName: string;
  readonly contactPhone: string;
  readonly absenceLabel: string;
  readonly absenceCopy: string;

  // Tracker
  readonly trackerTitle: string;
  readonly trackerHint: string;
  readonly trackerV1Note: string;
  readonly trackerStops: readonly string[];

  // Side card
  readonly tipsEyebrow: string;
  readonly tipsTitle: string;
  readonly tipsBody: string;
  readonly tipsList: readonly string[];

  // Report problem
  readonly reportCtaLabel: string;
  readonly reportDialogTitle: string;
  readonly reportDialogDescription: string;
  readonly reportSubjectLabel: string;
  readonly reportSubjectPlaceholder: string;
  readonly reportMessageLabel: string;
  readonly reportMessagePlaceholder: string;
  readonly reportSubmit: string;
  readonly reportSubmitting: string;
  readonly reportCancel: string;
  readonly reportToast: string;
  readonly reportErrSubject: string;
  readonly reportErrMessage: string;

  // Debug
  readonly debugLabel: string;
  readonly debugHint: string;
}

const FR_STEPS: readonly OrderTimelineStep[] = [
  { key: 'selection-validated', label: 'Sélection validée', timestamp: 'Mer 23:00' },
  { key: 'preparation', label: 'Préparation', timestamp: 'Jeu 22:00' },
  { key: 'in-kitchen', label: 'En cuisine', timestamp: 'Ven 14:00' },
  { key: 'in-delivery', label: 'En livraison', timestamp: 'Lun 17:30' },
  { key: 'delivered', label: 'Livrée', timestamp: 'Lun 19:42' },
];

const EN_STEPS: readonly OrderTimelineStep[] = [
  { key: 'selection-validated', label: 'Selection validated', timestamp: 'Wed 23:00' },
  { key: 'preparation', label: 'Preparation', timestamp: 'Thu 22:00' },
  { key: 'in-kitchen', label: 'In the kitchen', timestamp: 'Fri 14:00' },
  { key: 'in-delivery', label: 'Out for delivery', timestamp: 'Mon 17:30' },
  { key: 'delivered', label: 'Delivered', timestamp: 'Mon 19:42' },
];

const PT_STEPS: readonly OrderTimelineStep[] = [
  { key: 'selection-validated', label: 'Seleção validada', timestamp: 'Qua 23:00' },
  { key: 'preparation', label: 'Preparação', timestamp: 'Qui 22:00' },
  { key: 'in-kitchen', label: 'Na cozinha', timestamp: 'Sex 14:00' },
  { key: 'in-delivery', label: 'A caminho', timestamp: 'Seg 17:30' },
  { key: 'delivered', label: 'Entregue', timestamp: 'Seg 19:42' },
];

const dictionaries: Readonly<Record<Locale, OrderDict>> = {
  fr: {
    eyebrow: 'Commande en cours · Semaine du 18-24 mai',
    title: 'Statut de ta livraison',
    subtitle:
      'Suis chaque étape jusqu’à la dépose. Tu reçois une notification à chaque transition.',
    timelineHeading: 'Avancement',
    timelineSrLabel: 'Étapes de la commande',
    steps: FR_STEPS,
    statusBadgeAhead: 'À venir',
    statusBadgeCurrent: 'En cours',
    statusBadgeDone: 'Terminé',

    detailsTitle: 'Détails commande',
    detailsSubtitle: '10 plats préparés en cuisine ce vendredi.',
    dishCountLabel: (count: number) => `${count} plats`,
    perPortion: 'Par portion',
    allergensLabel: 'Allergènes',
    noAllergens: 'Pas d’allergène majeur.',
    macroProtein: 'Protéines',
    macroCarbs: 'Glucides',
    macroFat: 'Lipides',
    kcalUnit: 'kcal',
    gramUnit: 'g',
    categoryLunch: 'Déjeuner',
    categoryDinner: 'Dîner',

    addressTitle: 'Adresse et créneau',
    addressLine1: 'Rua da Boavista 142, 3º Esq',
    addressLine2: '1200-073 Lisboa · Code 4521B',
    slotLabel: 'Créneau prévu',
    slotValue: 'Lundi 25 mai · 18h – 21h',
    contactLabel: 'Livreur du jour',
    contactName: 'Mateus C.',
    contactPhone: '+351 912 345 678',
    absenceLabel: 'Si tu n’es pas là',
    absenceCopy:
      'On dépose la box réfrigérée devant ta porte et on t’envoie une photo de preuve.',

    trackerTitle: 'Tracker en temps réel',
    trackerHint: 'Position estimée sur le trajet Caparica → Lisboa.',
    trackerV1Note: 'Le suivi en direct sera disponible en v2.',
    trackerStops: ['Cuisine', 'Almada', 'Cais do Sodré', 'Chez toi'],

    tipsEyebrow: 'Prépare l’arrivée',
    tipsTitle: 'Trois gestes en 5 min',
    tipsBody:
      'Pour que la box trouve sa place sans stress quand le livreur sonne.',
    tipsList: [
      'Vide une étagère du frigo (40 cm de hauteur).',
      'Charge ton téléphone — on t’appelle si l’interphone refuse.',
      'Mets le code immeuble dans tes adresses, on évite les allers-retours.',
    ],

    reportCtaLabel: 'Signaler un problème',
    reportDialogTitle: 'On t’écoute',
    reportDialogDescription:
      'Décris le souci en deux lignes. On revient vers toi en moins de 2 heures.',
    reportSubjectLabel: 'Sujet',
    reportSubjectPlaceholder: 'Plat manquant, emballage abîmé…',
    reportMessageLabel: 'Message',
    reportMessagePlaceholder: 'Donne-nous le contexte. Plus c’est précis, mieux on aide.',
    reportSubmit: 'Envoyer',
    reportSubmitting: 'Envoi…',
    reportCancel: 'Annuler',
    reportToast: 'Reçu. On revient vers toi en moins de 2h.',
    reportErrSubject: 'Donne-nous un sujet court.',
    reportErrMessage: 'Au moins 20 caractères, sinon on n’a pas assez de contexte.',

    debugLabel: 'Mode démo · statut',
    debugHint:
      'Ajoute ?status=…&debug=1 pour explorer les états de la timeline.',
  },
  en: {
    eyebrow: 'Live order · Week of May 18 – 24',
    title: 'Where your box is right now',
    subtitle:
      'Track each step until drop-off. You’ll get a notification on every transition.',
    timelineHeading: 'Progress',
    timelineSrLabel: 'Order steps',
    steps: EN_STEPS,
    statusBadgeAhead: 'Up next',
    statusBadgeCurrent: 'In progress',
    statusBadgeDone: 'Done',

    detailsTitle: 'Order contents',
    detailsSubtitle: 'Ten meals cooked in our kitchen this Friday.',
    dishCountLabel: (count: number) => `${count} dishes`,
    perPortion: 'Per portion',
    allergensLabel: 'Allergens',
    noAllergens: 'No major allergen.',
    macroProtein: 'Protein',
    macroCarbs: 'Carbs',
    macroFat: 'Fat',
    kcalUnit: 'kcal',
    gramUnit: 'g',
    categoryLunch: 'Lunch',
    categoryDinner: 'Dinner',

    addressTitle: 'Address & delivery window',
    addressLine1: 'Rua da Boavista 142, 3rd floor left',
    addressLine2: '1200-073 Lisbon · Code 4521B',
    slotLabel: 'Delivery window',
    slotValue: 'Monday, May 25 · 6 pm – 9 pm',
    contactLabel: 'Your courier',
    contactName: 'Mateus C.',
    contactPhone: '+351 912 345 678',
    absenceLabel: 'If you’re not there',
    absenceCopy:
      'We leave the cold box at your door and send a photo as proof.',

    trackerTitle: 'Live tracker',
    trackerHint: 'Estimated position on the Caparica → Lisbon route.',
    trackerV1Note: 'Live tracking will be available in v2.',
    trackerStops: ['Kitchen', 'Almada', 'Cais do Sodré', 'Your place'],

    tipsEyebrow: 'Get ready',
    tipsTitle: 'Three things in 5 min',
    tipsBody:
      'So the box lands smoothly when the courier rings.',
    tipsList: [
      'Clear a fridge shelf (40 cm tall).',
      'Charge your phone — we’ll call if the intercom is fussy.',
      'Save your building code in addresses so we don’t loop back.',
    ],

    reportCtaLabel: 'Report a problem',
    reportDialogTitle: 'We’re listening',
    reportDialogDescription:
      'Describe the issue in two lines. We’ll get back to you in under 2 hours.',
    reportSubjectLabel: 'Subject',
    reportSubjectPlaceholder: 'Missing dish, damaged box…',
    reportMessageLabel: 'Message',
    reportMessagePlaceholder: 'Give us the context. The more specific, the better.',
    reportSubmit: 'Send',
    reportSubmitting: 'Sending…',
    reportCancel: 'Cancel',
    reportToast: 'Got it. We’ll get back to you in under 2 h.',
    reportErrSubject: 'A short subject helps us triage.',
    reportErrMessage: 'At least 20 characters, otherwise we can’t help much.',

    debugLabel: 'Demo · status',
    debugHint: 'Add ?status=…&debug=1 to explore timeline states.',
  },
  pt: {
    eyebrow: 'Encomenda em curso · Semana de 18 a 24 de maio',
    title: 'Onde está a tua caixa agora',
    subtitle:
      'Acompanha cada passo até à entrega. Recebes uma notificação em cada transição.',
    timelineHeading: 'Progresso',
    timelineSrLabel: 'Etapas da encomenda',
    steps: PT_STEPS,
    statusBadgeAhead: 'A seguir',
    statusBadgeCurrent: 'Em curso',
    statusBadgeDone: 'Concluído',

    detailsTitle: 'Conteúdo da encomenda',
    detailsSubtitle: 'Dez pratos confecionados na nossa cozinha esta sexta.',
    dishCountLabel: (count: number) => `${count} pratos`,
    perPortion: 'Por porção',
    allergensLabel: 'Alergénios',
    noAllergens: 'Sem alergénios principais.',
    macroProtein: 'Proteínas',
    macroCarbs: 'Hidratos',
    macroFat: 'Lípidos',
    kcalUnit: 'kcal',
    gramUnit: 'g',
    categoryLunch: 'Almoço',
    categoryDinner: 'Jantar',

    addressTitle: 'Morada e janela de entrega',
    addressLine1: 'Rua da Boavista 142, 3.º Esq',
    addressLine2: '1200-073 Lisboa · Código 4521B',
    slotLabel: 'Janela de entrega',
    slotValue: 'Segunda 25 de maio · 18h – 21h',
    contactLabel: 'O teu estafeta',
    contactName: 'Mateus C.',
    contactPhone: '+351 912 345 678',
    absenceLabel: 'Se não estiveres em casa',
    absenceCopy:
      'Deixamos a caixa refrigerada à porta e enviamos uma foto como prova.',

    trackerTitle: 'Tracker em tempo real',
    trackerHint: 'Posição estimada no trajeto Caparica → Lisboa.',
    trackerV1Note: 'O acompanhamento em direto estará disponível na v2.',
    trackerStops: ['Cozinha', 'Almada', 'Cais do Sodré', 'A tua casa'],

    tipsEyebrow: 'Prepara a chegada',
    tipsTitle: 'Três gestos em 5 min',
    tipsBody: 'Para que a caixa encontre o seu lugar quando o estafeta tocar.',
    tipsList: [
      'Esvazia uma prateleira do frigorífico (40 cm de altura).',
      'Carrega o telemóvel — ligamos se o intercomunicador falhar.',
      'Guarda o código do prédio nas moradas para evitarmos voltas.',
    ],

    reportCtaLabel: 'Reportar um problema',
    reportDialogTitle: 'Estamos a ouvir',
    reportDialogDescription:
      'Descreve o problema em duas linhas. Voltamos a contactar em menos de 2 horas.',
    reportSubjectLabel: 'Assunto',
    reportSubjectPlaceholder: 'Prato em falta, embalagem danificada…',
    reportMessageLabel: 'Mensagem',
    reportMessagePlaceholder: 'Dá-nos o contexto. Quanto mais específico, melhor.',
    reportSubmit: 'Enviar',
    reportSubmitting: 'A enviar…',
    reportCancel: 'Cancelar',
    reportToast: 'Recebido. Voltamos a contactar em menos de 2 h.',
    reportErrSubject: 'Um assunto curto ajuda-nos a tratar do caso.',
    reportErrMessage: 'Pelo menos 20 caracteres, senão não conseguimos ajudar.',

    debugLabel: 'Modo demo · estado',
    debugHint: 'Adiciona ?status=…&debug=1 para explorar a timeline.',
  },
};

export const STEP_ORDER: readonly OrderStatusStep[] = [
  'selection-validated',
  'preparation',
  'in-kitchen',
  'in-delivery',
  'delivered',
];

export function getOrderDict(locale: string): OrderDict {
  if (locale === 'en' || locale === 'pt') return dictionaries[locale];
  return dictionaries.fr;
}

export function parseStatus(raw: string | null | undefined): OrderStatusStep {
  if (
    raw === 'selection-validated' ||
    raw === 'preparation' ||
    raw === 'in-kitchen' ||
    raw === 'in-delivery' ||
    raw === 'delivered'
  ) {
    return raw;
  }
  return 'preparation';
}

export function stepIndex(step: OrderStatusStep): number {
  return STEP_ORDER.indexOf(step);
}
