import type { Locale } from '@/i18n/routing';

/**
 * Subscription copy — kept local because the `app` namespace in
 * messages/*.json is owned by other agents. Locale-scoped, typed, sharded.
 */

export interface SubscriptionCopy {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly page: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly intro: string;
  };
  readonly banners: {
    readonly pausedTitle: string;
    readonly pausedBody: string;
    readonly resumeNow: string;
    readonly cancelledTitle: string;
    readonly cancelledBody: string;
    readonly resubscribe: string;
  };
  readonly current: {
    readonly title: string;
    readonly planMonthly: string;
    readonly planAnnual: string;
    readonly badgeMonthly: string;
    readonly badgeAnnual: string;
    readonly nextBillingLabel: string;
    readonly methodLabel: string;
    readonly methodEdit: string;
    readonly changePlan: string;
    readonly amountSuffix: string;
    readonly statusActive: string;
    readonly statusPaused: string;
    readonly statusCancelled: string;
  };
  readonly changeDialog: {
    readonly title: string;
    readonly description: string;
    readonly monthlyName: string;
    readonly monthlyPrice: string;
    readonly monthlyBlurb: string;
    readonly annualName: string;
    readonly annualPrice: string;
    readonly annualBlurb: string;
    readonly annualSavings: string;
    readonly proratedNote: string;
    readonly confirm: string;
    readonly cancel: string;
    readonly toast: string;
  };
  readonly pause: {
    readonly title: string;
    readonly body: string;
    readonly pauseThisWeek: string;
    readonly pauseFrom: string;
    readonly confirmTitle: string;
    readonly confirmBodyThisWeek: string;
    readonly confirmBodyAfterCutoff: string;
    readonly confirmBodyCustom: string;
    readonly cancel: string;
    readonly confirm: string;
    readonly toastThisWeek: string;
    readonly toastRange: string;
    readonly toastAfterCutoff: string;
    readonly pickerLabel: string;
    readonly pickerHint: string;
    readonly endsLabel: string;
    readonly activeBanner: string;
    readonly activeBannerCta: string;
    readonly resumedToast: string;
  };
  readonly cancel: {
    readonly heading: string;
    readonly intro: string;
    readonly trigger: string;
    readonly step1Title: string;
    readonly step1Subtitle: string;
    readonly reasonLabel: string;
    readonly reasons: {
      readonly tooExpensive: string;
      readonly leftLisbon: string;
      readonly cookingMyself: string;
      readonly menuMismatch: string;
      readonly customerService: string;
      readonly other: string;
    };
    readonly otherLabel: string;
    readonly otherPlaceholder: string;
    readonly otherMin: string;
    readonly next: string;
    readonly back: string;
    readonly step2Title: string;
    readonly step2Subtitle: string;
    readonly bullet1: string;
    readonly bullet2: string;
    readonly bullet3: string;
    readonly bullet4: string;
    readonly confirm: string;
    readonly stepIndicator: string;
    readonly toast: string;
    readonly disabledAlreadyCancelled: string;
  };
  readonly formats: {
    readonly currency: (amount: number) => string;
    readonly date: (iso: string) => string;
    readonly dateRange: (start: string, end: string) => string;
  };
}

const FR: SubscriptionCopy = {
  meta: {
    title: 'Mon abonnement',
    description: 'Gère ta formule, mets en pause ou résilie en deux clics.',
  },
  page: {
    eyebrow: 'Espace abonné',
    heading: 'Ton abonnement',
    intro: 'Tout ce qu’il faut pour ajuster, pauser ou arrêter — sans friction.',
  },
  banners: {
    pausedTitle: 'Pause active',
    pausedBody: 'Pas de livraison ni prélèvement jusqu’au {date}.',
    resumeNow: 'Reprendre maintenant',
    cancelledTitle: 'Abonnement résilié',
    cancelledBody: 'Actif jusqu’au {date}. Tu peux te ré-abonner quand tu veux.',
    resubscribe: 'Me ré-abonner',
  },
  current: {
    title: 'Formule actuelle',
    planMonthly: 'Foodly Mensuel',
    planAnnual: 'Foodly Annuel',
    badgeMonthly: 'Mensuel',
    badgeAnnual: 'Annuel — économise 12%',
    nextBillingLabel: 'Prochain prélèvement',
    methodLabel: 'Méthode de paiement',
    methodEdit: 'Modifier',
    changePlan: 'Changer de formule',
    amountSuffix: '€',
    statusActive: 'Actif',
    statusPaused: 'En pause',
    statusCancelled: 'Résilié',
  },
  changeDialog: {
    title: 'Changer de formule',
    description:
      'Le changement s’applique au prochain cycle. En milieu de cycle, le prorata est géré par Stripe.',
    monthlyName: 'Mensuel',
    monthlyPrice: '169 €/mois',
    monthlyBlurb: 'Liberté maximale. Pas d’engagement.',
    annualName: 'Annuel',
    annualPrice: '458 €/trimestre',
    annualBlurb: 'Le meilleur tarif. Engagement 12 mois.',
    annualSavings: '−12% vs mensuel',
    proratedNote:
      'Astuce : un changement en milieu de cycle est automatiquement proratisé par Stripe.',
    confirm: 'Confirmer le changement',
    cancel: 'Annuler',
    toast: 'Formule mise à jour. Le changement est appliqué au prochain cycle.',
  },
  pause: {
    title: 'Mettre en pause',
    body: 'Pause illimitée, sans frais, en 2 clics.',
    pauseThisWeek: 'Pause cette semaine',
    pauseFrom: 'Pause à partir de…',
    confirmTitle: 'On confirme la pause ?',
    confirmBodyThisWeek:
      'Ta livraison du lundi est annulée. Prochaine livraison lundi {dateNext}.',
    confirmBodyAfterCutoff:
      'La pause s’appliquera à la semaine suivante. Ta commande de cette semaine est maintenue. Prochaine livraison lundi {dateNext}.',
    confirmBodyCustom:
      'Pause active du {start} au {end}. Aucun prélèvement entre ces dates.',
    cancel: 'Annuler',
    confirm: 'Confirmer la pause',
    toastThisWeek: 'Pause activée pour 1 semaine.',
    toastRange: 'Pause active du {start} au {end}.',
    toastAfterCutoff: 'Pause appliquée à la semaine suivante.',
    pickerLabel: 'Date de reprise',
    pickerHint: 'Choisis le lundi où tu veux reprendre tes livraisons.',
    endsLabel: 'Reprise prévue',
    activeBanner: 'Pause active jusqu’au {date}',
    activeBannerCta: 'Reprendre maintenant',
    resumedToast: 'Abonnement repris. À lundi.',
  },
  cancel: {
    heading: 'Résilier mon abonnement',
    intro:
      'On comprend. La résiliation prend 2 minutes. Pas de questions piège, pas de modal qui boucle.',
    trigger: 'Résilier',
    step1Title: 'Pourquoi tu pars ?',
    step1Subtitle: 'Une raison nous aide à nous améliorer. C’est obligatoire.',
    reasonLabel: 'Raison principale',
    reasons: {
      tooExpensive: 'Trop cher',
      leftLisbon: 'Je ne suis plus à Lisboa',
      cookingMyself: 'Je cuisine plus moi-même',
      menuMismatch: 'Le menu ne me convient pas',
      customerService: 'Service client',
      other: 'Autre',
    },
    otherLabel: 'Dis-nous en plus',
    otherPlaceholder: 'Au moins 10 caractères…',
    otherMin: 'Encore un peu — 10 caractères minimum.',
    next: 'Continuer',
    back: 'Revenir en arrière',
    step2Title: 'Récapitulatif',
    step2Subtitle: 'Voici ce qui se passe quand tu confirmes.',
    bullet1: 'Ta livraison du lundi {nextDelivery} est maintenue.',
    bullet2: 'Aucun prélèvement après le {effectiveDate}.',
    bullet3: 'Tes données sont conservées 3 ans (RGPD), puis supprimées.',
    bullet4: 'Tu peux te réabonner à tout moment depuis ton compte.',
    confirm: 'Confirmer la résiliation',
    stepIndicator: 'Étape {current} sur {total}',
    toast: 'Abonnement résilié. À bientôt.',
    disabledAlreadyCancelled:
      'Ton abonnement est déjà résilié. Tu peux te ré-abonner depuis ton compte.',
  },
  formats: {
    currency: (amount) => formatCurrency(amount, 'fr'),
    date: (iso) => formatDate(iso, 'fr'),
    dateRange: (start, end) => `${formatDate(start, 'fr')} → ${formatDate(end, 'fr')}`,
  },
};

const EN: SubscriptionCopy = {
  meta: {
    title: 'My subscription',
    description: 'Manage your plan, pause or cancel in two clicks.',
  },
  page: {
    eyebrow: 'Member area',
    heading: 'Your subscription',
    intro: 'Everything you need to adjust, pause, or cancel — with no friction.',
  },
  banners: {
    pausedTitle: 'Pause active',
    pausedBody: 'No delivery or charge until {date}.',
    resumeNow: 'Resume now',
    cancelledTitle: 'Subscription cancelled',
    cancelledBody: 'Active until {date}. You can resubscribe anytime.',
    resubscribe: 'Resubscribe',
  },
  current: {
    title: 'Current plan',
    planMonthly: 'Foodly Monthly',
    planAnnual: 'Foodly Annual',
    badgeMonthly: 'Monthly',
    badgeAnnual: 'Annual — save 12%',
    nextBillingLabel: 'Next charge',
    methodLabel: 'Payment method',
    methodEdit: 'Edit',
    changePlan: 'Change plan',
    amountSuffix: '€',
    statusActive: 'Active',
    statusPaused: 'Paused',
    statusCancelled: 'Cancelled',
  },
  changeDialog: {
    title: 'Change plan',
    description:
      'The change applies on the next cycle. Mid-cycle, Stripe prorates automatically.',
    monthlyName: 'Monthly',
    monthlyPrice: '€169/month',
    monthlyBlurb: 'Maximum flexibility. No commitment.',
    annualName: 'Annual',
    annualPrice: '€458/quarter',
    annualBlurb: 'Best price. 12-month commitment.',
    annualSavings: '−12% vs monthly',
    proratedNote: 'Heads-up: mid-cycle changes are automatically prorated by Stripe.',
    confirm: 'Confirm change',
    cancel: 'Cancel',
    toast: 'Plan updated. Change applies on the next cycle.',
  },
  pause: {
    title: 'Pause your subscription',
    body: 'Unlimited pause, no fees, in 2 clicks.',
    pauseThisWeek: 'Pause this week',
    pauseFrom: 'Pause from…',
    confirmTitle: 'Confirm the pause?',
    confirmBodyThisWeek:
      'Your Monday delivery is cancelled. Next delivery on Monday {dateNext}.',
    confirmBodyAfterCutoff:
      'The pause will apply to next week. This week’s order is preserved. Next delivery on Monday {dateNext}.',
    confirmBodyCustom: 'Pause active from {start} to {end}. No charge in between.',
    cancel: 'Cancel',
    confirm: 'Confirm pause',
    toastThisWeek: 'Pause active for 1 week.',
    toastRange: 'Pause active from {start} to {end}.',
    toastAfterCutoff: 'Pause applied to next week.',
    pickerLabel: 'Resume date',
    pickerHint: 'Pick the Monday you want deliveries to restart.',
    endsLabel: 'Resumes on',
    activeBanner: 'Pause active until {date}',
    activeBannerCta: 'Resume now',
    resumedToast: 'Subscription resumed. See you Monday.',
  },
  cancel: {
    heading: 'Cancel my subscription',
    intro:
      'We get it. Cancelling takes 2 minutes. No trick questions, no nested modals.',
    trigger: 'Cancel',
    step1Title: 'Why are you leaving?',
    step1Subtitle: 'A reason helps us improve. It’s required.',
    reasonLabel: 'Main reason',
    reasons: {
      tooExpensive: 'Too expensive',
      leftLisbon: 'I’m no longer in Lisbon',
      cookingMyself: 'I’m cooking myself again',
      menuMismatch: 'The menu doesn’t fit me',
      customerService: 'Customer service',
      other: 'Other',
    },
    otherLabel: 'Tell us a bit more',
    otherPlaceholder: 'At least 10 characters…',
    otherMin: 'Just a little more — 10 characters minimum.',
    next: 'Continue',
    back: 'Go back',
    step2Title: 'Recap',
    step2Subtitle: 'Here’s what happens once you confirm.',
    bullet1: 'Your Monday delivery on {nextDelivery} is preserved.',
    bullet2: 'No charge after {effectiveDate}.',
    bullet3: 'Your data is kept for 3 years (GDPR), then deleted.',
    bullet4: 'You can resubscribe anytime from your account.',
    confirm: 'Confirm cancellation',
    stepIndicator: 'Step {current} of {total}',
    toast: 'Subscription cancelled. See you soon.',
    disabledAlreadyCancelled:
      'Your subscription is already cancelled. You can resubscribe from your account.',
  },
  formats: {
    currency: (amount) => formatCurrency(amount, 'en'),
    date: (iso) => formatDate(iso, 'en'),
    dateRange: (start, end) => `${formatDate(start, 'en')} → ${formatDate(end, 'en')}`,
  },
};

const PT: SubscriptionCopy = {
  meta: {
    title: 'A minha subscrição',
    description: 'Gere o teu plano, pausa ou cancela em dois cliques.',
  },
  page: {
    eyebrow: 'Área do assinante',
    heading: 'A tua subscrição',
    intro: 'Tudo o que precisas para ajustar, pausar ou cancelar — sem fricção.',
  },
  banners: {
    pausedTitle: 'Pausa ativa',
    pausedBody: 'Sem entrega nem cobrança até {date}.',
    resumeNow: 'Retomar agora',
    cancelledTitle: 'Subscrição cancelada',
    cancelledBody: 'Ativa até {date}. Podes voltar a subscrever quando quiseres.',
    resubscribe: 'Voltar a subscrever',
  },
  current: {
    title: 'Plano atual',
    planMonthly: 'Foodly Mensal',
    planAnnual: 'Foodly Anual',
    badgeMonthly: 'Mensal',
    badgeAnnual: 'Anual — poupa 12%',
    nextBillingLabel: 'Próxima cobrança',
    methodLabel: 'Método de pagamento',
    methodEdit: 'Editar',
    changePlan: 'Mudar de plano',
    amountSuffix: '€',
    statusActive: 'Ativa',
    statusPaused: 'Em pausa',
    statusCancelled: 'Cancelada',
  },
  changeDialog: {
    title: 'Mudar de plano',
    description:
      'A mudança aplica-se no próximo ciclo. A meio de ciclo, o Stripe calcula o pró-rata automaticamente.',
    monthlyName: 'Mensal',
    monthlyPrice: '169 €/mês',
    monthlyBlurb: 'Máxima flexibilidade. Sem compromisso.',
    annualName: 'Anual',
    annualPrice: '458 €/trimestre',
    annualBlurb: 'Melhor preço. Compromisso de 12 meses.',
    annualSavings: '−12% vs mensal',
    proratedNote: 'Nota: mudanças a meio de ciclo são pró-rata via Stripe.',
    confirm: 'Confirmar mudança',
    cancel: 'Cancelar',
    toast: 'Plano atualizado. Aplica-se no próximo ciclo.',
  },
  pause: {
    title: 'Pausar a subscrição',
    body: 'Pausa ilimitada, sem custos, em 2 cliques.',
    pauseThisWeek: 'Pausa esta semana',
    pauseFrom: 'Pausa a partir de…',
    confirmTitle: 'Confirmas a pausa?',
    confirmBodyThisWeek:
      'A tua entrega de segunda é cancelada. Próxima entrega segunda {dateNext}.',
    confirmBodyAfterCutoff:
      'A pausa aplica-se à próxima semana. A encomenda desta semana é mantida. Próxima entrega segunda {dateNext}.',
    confirmBodyCustom: 'Pausa ativa de {start} a {end}. Sem cobrança no intervalo.',
    cancel: 'Cancelar',
    confirm: 'Confirmar pausa',
    toastThisWeek: 'Pausa ativada por 1 semana.',
    toastRange: 'Pausa ativa de {start} a {end}.',
    toastAfterCutoff: 'Pausa aplicada à próxima semana.',
    pickerLabel: 'Data de retoma',
    pickerHint: 'Escolhe a segunda em que queres retomar as entregas.',
    endsLabel: 'Retoma a',
    activeBanner: 'Pausa ativa até {date}',
    activeBannerCta: 'Retomar agora',
    resumedToast: 'Subscrição retomada. Até segunda.',
  },
  cancel: {
    heading: 'Cancelar a subscrição',
    intro:
      'Compreendemos. Cancelar leva 2 minutos. Sem perguntas-armadilha, sem modais em cadeia.',
    trigger: 'Cancelar',
    step1Title: 'Porque é que sais?',
    step1Subtitle: 'Uma razão ajuda-nos a melhorar. É obrigatório.',
    reasonLabel: 'Razão principal',
    reasons: {
      tooExpensive: 'Demasiado caro',
      leftLisbon: 'Já não estou em Lisboa',
      cookingMyself: 'Voltei a cozinhar',
      menuMismatch: 'O menu não me serve',
      customerService: 'Atendimento ao cliente',
      other: 'Outra',
    },
    otherLabel: 'Conta-nos um pouco mais',
    otherPlaceholder: 'Pelo menos 10 caracteres…',
    otherMin: 'Só um pouco mais — mínimo 10 caracteres.',
    next: 'Continuar',
    back: 'Voltar atrás',
    step2Title: 'Resumo',
    step2Subtitle: 'Eis o que acontece quando confirmas.',
    bullet1: 'A tua entrega de segunda {nextDelivery} é mantida.',
    bullet2: 'Nenhuma cobrança depois de {effectiveDate}.',
    bullet3: 'Os teus dados são guardados 3 anos (RGPD) e depois apagados.',
    bullet4: 'Podes voltar a subscrever quando quiseres a partir da tua conta.',
    confirm: 'Confirmar cancelamento',
    stepIndicator: 'Etapa {current} de {total}',
    toast: 'Subscrição cancelada. Até breve.',
    disabledAlreadyCancelled:
      'A tua subscrição já está cancelada. Podes voltar a subscrever da tua conta.',
  },
  formats: {
    currency: (amount) => formatCurrency(amount, 'pt'),
    date: (iso) => formatDate(iso, 'pt'),
    dateRange: (start, end) => `${formatDate(start, 'pt')} → ${formatDate(end, 'pt')}`,
  },
};

const COPY: Record<Locale, SubscriptionCopy> = {
  fr: FR,
  en: EN,
  pt: PT,
};

export function getSubscriptionCopy(locale: Locale): SubscriptionCopy {
  return COPY[locale];
}

function localeTag(locale: Locale): string {
  if (locale === 'fr') return 'fr-FR';
  if (locale === 'pt') return 'pt-PT';
  return 'en-GB';
}

function formatCurrency(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(localeTag(locale), {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(localeTag(locale), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
