/**
 * Local dictionary for /app/history.
 *
 * Same convention as the order/menu dictionaries — kept out of
 * `messages/*.json` to avoid agent collisions.
 */

import type { Locale } from '@/i18n/routing';
import type { SampleOrderStatus } from '@/data/sample-orders';

export interface HistoryDict {
  // Header
  readonly title: string;
  readonly subtitle: string;

  // Filters
  readonly filtersHeading: string;
  readonly yearLabel: string;
  readonly yearAll: string;
  readonly statusLabel: string;
  readonly statusAll: string;
  readonly statusOptions: Readonly<Record<SampleOrderStatus, string>>;
  readonly statusBadges: Readonly<Record<SampleOrderStatus, string>>;
  readonly resetFilters: string;
  readonly countLine: (count: number) => string;

  // Row
  readonly weekRange: (start: string, end: string) => string;
  readonly totalLabel: string;
  readonly noTotal: string;
  readonly viewDetail: string;
  readonly dishesPreviewAlt: string;

  // Pagination
  readonly pageOf: (page: number, total: number) => string;
  readonly previous: string;
  readonly next: string;

  // Empty state
  readonly emptyTitle: string;
  readonly emptyBody: string;

  // Detail modal
  readonly detailSrTitle: (range: string) => string;
  readonly detailDescription: string;
  readonly detailTimelineHeading: string;
  readonly detailDishesHeading: string;
  readonly detailAddressHeading: string;
  readonly detailTotalLabel: string;
  readonly detailInvoiceLabel: string;
  readonly detailInvoiceCta: string;
  readonly detailClose: string;
  readonly addressLine1: string;
  readonly addressLine2: string;

  // Sample timeline labels for modal
  readonly stepValidated: string;
  readonly stepCooked: string;
  readonly stepDelivered: string;
  readonly stepCancelled: string;
  readonly stepPaused: string;
}

const MONTHS_FR: readonly string[] = [
  'jan.',
  'fév.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
];

const MONTHS_EN: readonly string[] = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MONTHS_PT: readonly string[] = [
  'jan.',
  'fev.',
  'mar.',
  'abr.',
  'mai.',
  'jun.',
  'jul.',
  'ago.',
  'set.',
  'out.',
  'nov.',
  'dez.',
];

function parts(iso: string): { day: number; month: number; year: number } {
  const [yStr, mStr, dStr] = iso.split('-');
  return {
    day: Number.parseInt(dStr ?? '1', 10),
    month: Number.parseInt(mStr ?? '1', 10) - 1,
    year: Number.parseInt(yStr ?? '0', 10),
  };
}

function formatRangeFr(startIso: string, endIso: string): string {
  const s = parts(startIso);
  const e = parts(endIso);
  if (s.month === e.month) {
    return `Semaine du ${s.day} au ${e.day} ${MONTHS_FR[e.month]} ${e.year}`;
  }
  return `Semaine du ${s.day} ${MONTHS_FR[s.month]} au ${e.day} ${MONTHS_FR[e.month]} ${e.year}`;
}

function formatRangeEn(startIso: string, endIso: string): string {
  const s = parts(startIso);
  const e = parts(endIso);
  if (s.month === e.month) {
    return `Week of ${MONTHS_EN[s.month]} ${s.day} – ${e.day}, ${e.year}`;
  }
  return `Week of ${MONTHS_EN[s.month]} ${s.day} – ${MONTHS_EN[e.month]} ${e.day}, ${e.year}`;
}

function formatRangePt(startIso: string, endIso: string): string {
  const s = parts(startIso);
  const e = parts(endIso);
  if (s.month === e.month) {
    return `Semana de ${s.day} a ${e.day} de ${MONTHS_PT[e.month]} de ${e.year}`;
  }
  return `Semana de ${s.day} ${MONTHS_PT[s.month]} a ${e.day} ${MONTHS_PT[e.month]} de ${e.year}`;
}

const dictionaries: Readonly<Record<Locale, HistoryDict>> = {
  fr: {
    title: 'Historique',
    subtitle: 'Toutes tes semaines de menu, en un seul endroit.',
    filtersHeading: 'Filtres',
    yearLabel: 'Année',
    yearAll: 'Toutes les années',
    statusLabel: 'Statut',
    statusAll: 'Tous',
    statusOptions: {
      delivered: 'Livrées',
      cancelled: 'Annulées',
      paused: 'Pause',
    },
    statusBadges: {
      delivered: 'Livrée',
      cancelled: 'Annulée',
      paused: 'Pause',
    },
    resetFilters: 'Réinitialiser',
    countLine: (count: number) =>
      count === 1 ? '1 semaine trouvée' : `${count} semaines trouvées`,
    weekRange: formatRangeFr,
    totalLabel: 'Total facturé',
    noTotal: '— €',
    viewDetail: 'Voir le détail',
    dishesPreviewAlt: 'Aperçu de quatre plats',
    pageOf: (page, total) => `Page ${page} sur ${total}`,
    previous: 'Précédent',
    next: 'Suivant',
    emptyTitle: 'Pas encore d’historique.',
    emptyBody: 'Ta première commande arrivera lundi. On garde la trace dès la première livraison.',
    detailSrTitle: (range) => `Détail · ${range}`,
    detailDescription: 'Récapitulatif complet de cette semaine.',
    detailTimelineHeading: 'Avancement',
    detailDishesHeading: 'Plats reçus',
    detailAddressHeading: 'Adresse de livraison',
    detailTotalLabel: 'Total facturé',
    detailInvoiceLabel: 'Facture',
    detailInvoiceCta: 'Télécharger la facture (PDF)',
    detailClose: 'Fermer',
    addressLine1: 'Rua da Boavista 142, 3º Esq',
    addressLine2: '1200-073 Lisboa',
    stepValidated: 'Sélection validée',
    stepCooked: 'Préparée en cuisine',
    stepDelivered: 'Livrée',
    stepCancelled: 'Annulée par toi',
    stepPaused: 'Pause demandée',
  },
  en: {
    title: 'History',
    subtitle: 'Every weekly menu you’ve received, in one place.',
    filtersHeading: 'Filters',
    yearLabel: 'Year',
    yearAll: 'All years',
    statusLabel: 'Status',
    statusAll: 'All',
    statusOptions: {
      delivered: 'Delivered',
      cancelled: 'Cancelled',
      paused: 'Paused',
    },
    statusBadges: {
      delivered: 'Delivered',
      cancelled: 'Cancelled',
      paused: 'Paused',
    },
    resetFilters: 'Reset',
    countLine: (count: number) => (count === 1 ? '1 week found' : `${count} weeks found`),
    weekRange: formatRangeEn,
    totalLabel: 'Total invoiced',
    noTotal: '— €',
    viewDetail: 'View details',
    dishesPreviewAlt: 'Preview of four dishes',
    pageOf: (page, total) => `Page ${page} of ${total}`,
    previous: 'Previous',
    next: 'Next',
    emptyTitle: 'No history yet.',
    emptyBody:
      'Your first delivery lands Monday. We start the ledger from the very first box.',
    detailSrTitle: (range) => `Detail · ${range}`,
    detailDescription: 'Full recap of this week.',
    detailTimelineHeading: 'Progress',
    detailDishesHeading: 'Meals received',
    detailAddressHeading: 'Delivery address',
    detailTotalLabel: 'Total invoiced',
    detailInvoiceLabel: 'Invoice',
    detailInvoiceCta: 'Download invoice (PDF)',
    detailClose: 'Close',
    addressLine1: 'Rua da Boavista 142, 3rd floor left',
    addressLine2: '1200-073 Lisbon',
    stepValidated: 'Selection validated',
    stepCooked: 'Cooked in kitchen',
    stepDelivered: 'Delivered',
    stepCancelled: 'Cancelled by you',
    stepPaused: 'Paused on request',
  },
  pt: {
    title: 'Histórico',
    subtitle: 'Todas as tuas semanas de menu num só sítio.',
    filtersHeading: 'Filtros',
    yearLabel: 'Ano',
    yearAll: 'Todos os anos',
    statusLabel: 'Estado',
    statusAll: 'Todos',
    statusOptions: {
      delivered: 'Entregues',
      cancelled: 'Canceladas',
      paused: 'Em pausa',
    },
    statusBadges: {
      delivered: 'Entregue',
      cancelled: 'Cancelada',
      paused: 'Em pausa',
    },
    resetFilters: 'Repor filtros',
    countLine: (count: number) =>
      count === 1 ? '1 semana encontrada' : `${count} semanas encontradas`,
    weekRange: formatRangePt,
    totalLabel: 'Total faturado',
    noTotal: '— €',
    viewDetail: 'Ver detalhe',
    dishesPreviewAlt: 'Pré-visualização de quatro pratos',
    pageOf: (page, total) => `Página ${page} de ${total}`,
    previous: 'Anterior',
    next: 'Seguinte',
    emptyTitle: 'Ainda sem histórico.',
    emptyBody: 'A tua primeira encomenda chega segunda. Começamos o registo aí.',
    detailSrTitle: (range) => `Detalhe · ${range}`,
    detailDescription: 'Resumo completo desta semana.',
    detailTimelineHeading: 'Progresso',
    detailDishesHeading: 'Refeições recebidas',
    detailAddressHeading: 'Morada de entrega',
    detailTotalLabel: 'Total faturado',
    detailInvoiceLabel: 'Fatura',
    detailInvoiceCta: 'Descarregar fatura (PDF)',
    detailClose: 'Fechar',
    addressLine1: 'Rua da Boavista 142, 3.º Esq',
    addressLine2: '1200-073 Lisboa',
    stepValidated: 'Seleção validada',
    stepCooked: 'Confecionada na cozinha',
    stepDelivered: 'Entregue',
    stepCancelled: 'Cancelada por ti',
    stepPaused: 'Pausa pedida',
  },
};

export function getHistoryDict(locale: string): HistoryDict {
  if (locale === 'en' || locale === 'pt') return dictionaries[locale];
  return dictionaries.fr;
}

export function formatEuros(value: number, locale: Locale): string {
  if (value <= 0) return '—';
  // Locale-aware currency string, stable on the server.
  try {
    return new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : locale === 'pt' ? 'pt-PT' : 'en-IE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${value.toFixed(0)} €`;
  }
}
