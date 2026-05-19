import type { Locale } from '@/i18n/routing';

/**
 * Local pricing dictionary.
 *
 * The pricing page intentionally avoids next-intl `messages/*.json` to keep
 * copy co-located with the only surface that consumes it. Every key is typed
 * so adding a locale is a compile error until all entries exist.
 */
export interface PricingFeature {
  readonly label: string;
  /** When `included` is false on the comparison table, the row renders an X icon. */
  readonly monthly: string | boolean;
  readonly annual: string | boolean;
}

export interface PricingPlan {
  readonly key: 'monthly' | 'annual';
  readonly name: string;
  readonly tagline: string;
  readonly price: string;
  readonly priceSuffix: string;
  readonly billingNote: string;
  readonly savings: string | null;
  readonly badge: string | null;
  readonly bullets: readonly string[];
  readonly cta: string;
}

export interface PricingFaqItem {
  readonly q: string;
  readonly a: string;
}

export interface PricingCopy {
  readonly hero: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subheading: string;
  };
  readonly plans: {
    readonly bulletsTitle: string;
    readonly priceEquivalent: string;
    readonly monthly: PricingPlan;
    readonly annual: PricingPlan;
  };
  readonly comparison: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly columns: {
      readonly feature: string;
      readonly monthly: string;
      readonly annual: string;
    };
    readonly rows: readonly PricingFeature[];
  };
  readonly faq: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly items: readonly PricingFaqItem[];
  };
  readonly cta: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly subheading: string;
    readonly primary: string;
    readonly secondary: string;
  };
}

const fr: PricingCopy = {
  hero: {
    eyebrow: 'Tarifs',
    heading: 'Choisis ta formule. Change quand tu veux.',
    subheading: 'Sans engagement. Pause et résiliation en 2 clics.',
  },
  plans: {
    bulletsTitle: 'Inclus :',
    priceEquivalent: 'équivalent / mois',
    monthly: {
      key: 'monthly',
      name: 'Mensuel',
      tagline: 'La flexibilité totale.',
      price: '519,60',
      priceSuffix: '/ mois',
      billingNote: '120€ / semaine × 4,33 — facturé chaque mois.',
      savings: null,
      badge: null,
      bullets: [
        '10 plats par semaine',
        'Livraison incluse — Lisboa, Almada, Caparica',
        'Accès complet au menu',
        'Support 7 jours sur 7',
        'Pause illimitée',
        'Résiliation en 2 clics',
      ],
      cta: 'Commencer',
    },
    annual: {
      key: 'annual',
      name: 'Annuel',
      tagline: 'Le meilleur rapport qualité-prix.',
      price: '458',
      priceSuffix: '/ mois',
      billingNote: 'Engagement 12 mois — facturé annuellement, soit 5 496€.',
      savings: 'Tu économises 740€ par an (–12%).',
      badge: 'Le plus choisi',
      bullets: [
        '10 plats par semaine',
        'Livraison incluse — Lisboa, Almada, Caparica',
        'Accès complet au menu',
        'Support 7 jours sur 7',
        'Pause illimitée',
        'Résiliation en 2 clics',
      ],
      cta: 'Commencer',
    },
  },
  comparison: {
    eyebrow: 'Comparatif',
    heading: 'Tout ce que tu obtiens.',
    columns: {
      feature: 'Caractéristiques',
      monthly: 'Mensuel',
      annual: 'Annuel',
    },
    rows: [
      { label: 'Nombre de plats par semaine', monthly: '10', annual: '10' },
      { label: 'Engagement', monthly: 'Aucun', annual: '12 mois' },
      { label: 'Pause', monthly: 'Illimitée', annual: 'Illimitée' },
      { label: 'Frais de livraison', monthly: 'Inclus', annual: 'Inclus' },
      { label: 'Accès au menu complet', monthly: true, annual: true },
      { label: 'Support 7 / 7', monthly: true, annual: true },
      { label: 'Économie annuelle', monthly: '—', annual: '740€' },
    ],
  },
  faq: {
    eyebrow: 'Questions sur les tarifs',
    heading: 'Ce que tu paies, et rien d’autre.',
    items: [
      {
        q: 'Y a-t-il des frais cachés ?',
        a: 'Non. Le prix affiché inclut les plats, la livraison et le support. Aucun frais de mise en service, aucun supplément.',
      },
      {
        q: 'Comment fonctionne la pause ?',
        a: 'En 2 clics depuis ton espace, sans question posée. Tu reprends quand tu veux, ta formule reste la même.',
      },
      {
        q: 'Puis-je changer de formule ?',
        a: 'Oui, à tout moment. Le prorata est appliqué automatiquement à ta prochaine facture.',
      },
      {
        q: 'Le premier paiement est quand ?',
        a: 'Le jour de l’abonnement. Ta première livraison arrive le lundi suivant la validation de ton menu.',
      },
      {
        q: 'Que se passe-t-il si je résilie en cours d’année (annuel) ?',
        a: 'Tu peux résilier à tout moment. La différence de prix entre la formule annuelle et la mensuelle est calculée au prorata des semaines déjà consommées et facturée au moment de la résiliation.',
      },
    ],
  },
  cta: {
    eyebrow: 'Encore une question',
    heading: 'Une question avant de te lancer ?',
    subheading:
      'On répond vite, et en vrai. Pas de chatbot, pas de tunnel marketing.',
    primary: 'Voir la FAQ',
    secondary: 'Nous contacter',
  },
};

const en: PricingCopy = {
  hero: {
    eyebrow: 'Pricing',
    heading: 'Pick your plan. Change anytime.',
    subheading: 'No commitment. Pause and cancel in two clicks.',
  },
  plans: {
    bulletsTitle: 'Included:',
    priceEquivalent: 'equivalent / month',
    monthly: {
      key: 'monthly',
      name: 'Monthly',
      tagline: 'Total flexibility.',
      price: '519.60',
      priceSuffix: '/ month',
      billingNote: '€120 / week × 4.33 — billed monthly.',
      savings: null,
      badge: null,
      bullets: [
        '10 meals per week',
        'Delivery included — Lisboa, Almada, Caparica',
        'Full menu access',
        'Support 7 days a week',
        'Unlimited pause',
        'Cancel in 2 clicks',
      ],
      cta: 'Get started',
    },
    annual: {
      key: 'annual',
      name: 'Annual',
      tagline: 'Best value.',
      price: '458',
      priceSuffix: '/ month',
      billingNote: '12-month commitment — billed annually at €5,496.',
      savings: 'You save €740 per year (–12%).',
      badge: 'Most chosen',
      bullets: [
        '10 meals per week',
        'Delivery included — Lisboa, Almada, Caparica',
        'Full menu access',
        'Support 7 days a week',
        'Unlimited pause',
        'Cancel in 2 clicks',
      ],
      cta: 'Get started',
    },
  },
  comparison: {
    eyebrow: 'Compare',
    heading: 'Everything you get.',
    columns: {
      feature: 'Features',
      monthly: 'Monthly',
      annual: 'Annual',
    },
    rows: [
      { label: 'Meals per week', monthly: '10', annual: '10' },
      { label: 'Commitment', monthly: 'None', annual: '12 months' },
      { label: 'Pause', monthly: 'Unlimited', annual: 'Unlimited' },
      { label: 'Delivery fees', monthly: 'Included', annual: 'Included' },
      { label: 'Full menu access', monthly: true, annual: true },
      { label: 'Support 7 / 7', monthly: true, annual: true },
      { label: 'Annual savings', monthly: '—', annual: '€740' },
    ],
  },
  faq: {
    eyebrow: 'Pricing FAQ',
    heading: 'What you pay — nothing else.',
    items: [
      {
        q: 'Are there any hidden fees?',
        a: 'No. The price you see includes meals, delivery, and support. No setup fees, no add-ons.',
      },
      {
        q: 'How does the pause work?',
        a: 'Two clicks from your account, no questions asked. Restart whenever you want, on the same plan.',
      },
      {
        q: 'Can I switch plans?',
        a: 'Yes, at any time. Pro-rata is applied automatically to your next invoice.',
      },
      {
        q: 'When is the first payment?',
        a: 'On the day you subscribe. Your first delivery arrives the Monday after you validate your menu.',
      },
      {
        q: 'What happens if I cancel mid-year (annual plan)?',
        a: 'You can cancel at any time. The price difference between annual and monthly is pro-rated on weeks already consumed and charged at cancellation.',
      },
    ],
  },
  cta: {
    eyebrow: 'One more question',
    heading: 'Anything you want to ask first?',
    subheading:
      'Fast answers from real humans. No chatbot, no marketing funnel.',
    primary: 'See the FAQ',
    secondary: 'Contact us',
  },
};

const pt: PricingCopy = {
  hero: {
    eyebrow: 'Preços',
    heading: 'Escolhe o teu plano. Muda quando quiseres.',
    subheading: 'Sem compromisso. Pausa e cancelamento em 2 cliques.',
  },
  plans: {
    bulletsTitle: 'Incluído:',
    priceEquivalent: 'equivalente / mês',
    monthly: {
      key: 'monthly',
      name: 'Mensal',
      tagline: 'Flexibilidade total.',
      price: '519,60',
      priceSuffix: '/ mês',
      billingNote: '120€ / semana × 4,33 — faturado todos os meses.',
      savings: null,
      badge: null,
      bullets: [
        '10 pratos por semana',
        'Entrega incluída — Lisboa, Almada, Caparica',
        'Acesso completo ao menu',
        'Apoio 7 dias por semana',
        'Pausa ilimitada',
        'Cancelar em 2 cliques',
      ],
      cta: 'Começar',
    },
    annual: {
      key: 'annual',
      name: 'Anual',
      tagline: 'Melhor relação qualidade-preço.',
      price: '458',
      priceSuffix: '/ mês',
      billingNote: 'Compromisso de 12 meses — faturado anualmente a 5 496€.',
      savings: 'Poupas 740€ por ano (–12%).',
      badge: 'Mais escolhido',
      bullets: [
        '10 pratos por semana',
        'Entrega incluída — Lisboa, Almada, Caparica',
        'Acesso completo ao menu',
        'Apoio 7 dias por semana',
        'Pausa ilimitada',
        'Cancelar em 2 cliques',
      ],
      cta: 'Começar',
    },
  },
  comparison: {
    eyebrow: 'Comparar',
    heading: 'Tudo o que recebes.',
    columns: {
      feature: 'Características',
      monthly: 'Mensal',
      annual: 'Anual',
    },
    rows: [
      { label: 'Pratos por semana', monthly: '10', annual: '10' },
      { label: 'Compromisso', monthly: 'Nenhum', annual: '12 meses' },
      { label: 'Pausa', monthly: 'Ilimitada', annual: 'Ilimitada' },
      { label: 'Taxa de entrega', monthly: 'Incluída', annual: 'Incluída' },
      { label: 'Acesso ao menu completo', monthly: true, annual: true },
      { label: 'Apoio 7 / 7', monthly: true, annual: true },
      { label: 'Poupança anual', monthly: '—', annual: '740€' },
    ],
  },
  faq: {
    eyebrow: 'FAQ de preços',
    heading: 'O que pagas — nada mais.',
    items: [
      {
        q: 'Há custos escondidos?',
        a: 'Não. O preço apresentado inclui as refeições, a entrega e o apoio. Sem taxa de ativação, sem extras.',
      },
      {
        q: 'Como funciona a pausa?',
        a: 'Em 2 cliques a partir da tua conta, sem perguntas. Retomas quando quiseres, no mesmo plano.',
      },
      {
        q: 'Posso mudar de plano?',
        a: 'Sim, a qualquer momento. O acerto pró-rata é aplicado automaticamente na próxima fatura.',
      },
      {
        q: 'Quando é o primeiro pagamento?',
        a: 'No dia da subscrição. A primeira entrega chega na segunda-feira seguinte à validação do teu menu.',
      },
      {
        q: 'E se cancelar a meio do ano (plano anual)?',
        a: 'Podes cancelar quando quiseres. A diferença entre o plano anual e o mensal é calculada pró-rata sobre as semanas já consumidas e cobrada no momento do cancelamento.',
      },
    ],
  },
  cta: {
    eyebrow: 'Mais uma pergunta',
    heading: 'Queres perguntar alguma coisa antes?',
    subheading:
      'Resposta rápida, por pessoas reais. Sem chatbot, sem funil de marketing.',
    primary: 'Ver a FAQ',
    secondary: 'Contactar-nos',
  },
};

const dict: Record<Locale, PricingCopy> = { fr, en, pt };

export function getPricingCopy(locale: Locale): PricingCopy {
  return dict[locale];
}
