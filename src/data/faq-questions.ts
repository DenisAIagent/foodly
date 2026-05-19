/**
 * FAQ content — 6 categories × 6 questions = 36 entries.
 *
 * Each question + answer is translated to FR / EN / PT. This is the single
 * source of truth for the public FAQ page and the JSON-LD FAQPage schema.
 *
 * IMPORTANT: kept in `src/data/` (owned by the FAQ agent only). Do not
 * cross-reference from other agents — copy the relevant content into your own
 * data module if you need it.
 */

export type FaqLocale = 'fr' | 'en' | 'pt';

export type FaqCategoryKey =
  | 'service'
  | 'dishes'
  | 'delivery'
  | 'subscription'
  | 'payment'
  | 'diets';

export interface FaqLocalizedString {
  readonly fr: string;
  readonly en: string;
  readonly pt: string;
}

export interface FaqEntry {
  readonly id: string;
  readonly question: FaqLocalizedString;
  readonly answer: FaqLocalizedString;
}

export const FAQ_CATEGORY_ORDER: readonly FaqCategoryKey[] = [
  'service',
  'dishes',
  'delivery',
  'subscription',
  'payment',
  'diets',
] as const;

export const FAQ_CATEGORY_LABELS: Readonly<Record<FaqCategoryKey, FaqLocalizedString>> = {
  service: {
    fr: 'Le service',
    en: 'The service',
    pt: 'O serviço',
  },
  dishes: {
    fr: 'Les plats',
    en: 'The dishes',
    pt: 'Os pratos',
  },
  delivery: {
    fr: 'La livraison',
    en: 'Delivery',
    pt: 'Entrega',
  },
  subscription: {
    fr: "L'abonnement",
    en: 'Subscription',
    pt: 'Assinatura',
  },
  payment: {
    fr: 'Paiement & facturation',
    en: 'Payment & billing',
    pt: 'Pagamento e faturação',
  },
  diets: {
    fr: 'Régimes spéciaux & allergènes',
    en: 'Diets & allergens',
    pt: 'Dietas e alergénios',
  },
};

export const FAQ_DATA: Readonly<Record<FaqCategoryKey, readonly FaqEntry[]>> = {
  service: [
    {
      id: 'service-what-is-foodly',
      question: {
        fr: "Qu'est-ce que Foodly exactement ?",
        en: 'What is Foodly exactly?',
        pt: 'O que é o Foodly exatamente?',
      },
      answer: {
        fr: "Foodly est un service d'abonnement de repas healthy à Lisbonne. Chaque lundi, on te livre 10 plats frais, prêts à réchauffer, cuisinés par notre dark kitchen avec des produits locaux.",
        en: 'Foodly is a healthy meal subscription in Lisbon. Every Monday we deliver 10 fresh, ready-to-heat dishes, cooked in our dark kitchen with locally sourced ingredients.',
        pt: 'O Foodly é um serviço de subscrição de refeições saudáveis em Lisboa. Todas as segundas-feiras entregamos 10 pratos frescos, prontos a aquecer, cozinhados na nossa dark kitchen com produtos locais.',
      },
    },
    {
      id: 'service-zones',
      question: {
        fr: 'Quelles zones livrez-vous ?',
        en: 'Which areas do you deliver to?',
        pt: 'Que zonas é que entregam?',
      },
      answer: {
        fr: 'On livre Lisbonne intramuros, Almada, Caparica et la rive sud accessible en 30 minutes depuis notre cuisine. Le check du code postal se fait au moment du signup.',
        en: 'We deliver to inner Lisbon, Almada, Caparica, and the south bank within 30 minutes of our kitchen. Postcode coverage is checked at signup.',
        pt: 'Entregamos em Lisboa intramuros, Almada, Caparica e na margem sul a 30 minutos da nossa cozinha. A cobertura é verificada pelo código postal no registo.',
      },
    },
    {
      id: 'service-difference',
      question: {
        fr: 'En quoi êtes-vous différents des autres services de repas ?',
        en: 'How are you different from other meal services?',
        pt: 'Em que são diferentes de outros serviços de refeições?',
      },
      answer: {
        fr: "Pas de kit à cuisiner, pas de surgelé, pas de menus à choisir chaque semaine. 10 plats fixes pensés par notre chef, livrés frais, identiques pour tous les abonnés. C'est volontairement simple.",
        en: 'No meal kits to cook, no frozen food, no weekly choosing. 10 fixed dishes designed by our chef, delivered fresh, the same for every subscriber. Deliberately simple.',
        pt: 'Sem kits para cozinhar, sem congelados, sem ter de escolher todas as semanas. 10 pratos fixos pensados pelo nosso chef, entregues frescos, iguais para todos os assinantes. Simples de propósito.',
      },
    },
    {
      id: 'service-team',
      question: {
        fr: 'Qui cuisine les plats ?',
        en: 'Who cooks the meals?',
        pt: 'Quem cozinha as refeições?',
      },
      answer: {
        fr: "Notre chef et son équipe, dans notre propre cuisine certifiée HACCP à Almada. Aucune sous-traitance, aucun catering industriel — c'est de la vraie cuisine, tous les jours.",
        en: 'Our chef and his team, in our own HACCP-certified kitchen in Almada. No outsourcing, no industrial catering — actual cooking, every day.',
        pt: 'O nosso chef e a sua equipa, na nossa própria cozinha certificada HACCP em Almada. Sem subcontratação nem catering industrial — cozinha de verdade, todos os dias.',
      },
    },
    {
      id: 'service-trial',
      question: {
        fr: 'Puis-je essayer avant de m’engager ?',
        en: 'Can I try before committing?',
        pt: 'Posso experimentar antes de me comprometer?',
      },
      answer: {
        fr: "La formule mensuelle est sans engagement : tu peux résilier après une seule semaine si ça ne te convient pas. C'est notre version de l'essai sans risque.",
        en: 'The monthly plan has no commitment: you can cancel after a single week if it’s not for you. That’s our version of a risk-free trial.',
        pt: 'O plano mensal não tem compromisso: podes cancelar ao fim de uma semana se não for para ti. É a nossa forma de oferecer um teste sem risco.',
      },
    },
    {
      id: 'service-support',
      question: {
        fr: 'Comment vous contacter en cas de problème ?',
        en: 'How can I reach you if something goes wrong?',
        pt: 'Como posso contactar-vos se algo correr mal?',
      },
      answer: {
        fr: "Email, WhatsApp ou le formulaire de contact. On répond sous 24h en semaine, souvent dans l'heure pour les soucis de livraison du lundi.",
        en: 'Email, WhatsApp, or the contact form. We reply within 24h on weekdays, usually within the hour for Monday delivery issues.',
        pt: 'Por email, WhatsApp ou pelo formulário de contacto. Respondemos em 24h durante a semana, geralmente em menos de uma hora para questões de entrega à segunda.',
      },
    },
  ],
  dishes: [
    {
      id: 'dishes-how-many',
      question: {
        fr: 'Combien de plats puis-je commander par semaine ?',
        en: 'How many dishes can I order per week?',
        pt: 'Quantos pratos posso encomendar por semana?',
      },
      answer: {
        fr: '10 plats fixes par semaine, identiques pour toutes les formules. Pas de personnalisation à la carte : on garde les choses simples pour cuisiner mieux.',
        en: '10 fixed dishes per week, identical across all plans. No à la carte customisation: we keep it simple so we can cook better.',
        pt: '10 pratos fixos por semana, iguais em todos os planos. Sem personalização à carta: mantemos as coisas simples para cozinhar melhor.',
      },
    },
    {
      id: 'dishes-storage',
      question: {
        fr: 'Comment sont conservés les plats ?',
        en: 'How are the dishes stored?',
        pt: 'Como é que os pratos são conservados?',
      },
      answer: {
        fr: 'Frais, sous vide ou en opercule, à conserver entre 0 et 4°C. DLC de 7 jours à partir de la livraison du lundi — donc tu peux les répartir sur toute la semaine.',
        en: 'Fresh, vacuum-sealed or in heat-sealed trays, stored between 0 and 4°C. 7-day shelf life from Monday delivery, so you can spread them across the whole week.',
        pt: 'Frescos, em vácuo ou em embalagem selada, conservar entre 0 e 4°C. Validade de 7 dias a partir da entrega de segunda-feira, podes distribuí-los pela semana inteira.',
      },
    },
    {
      id: 'dishes-reheat',
      question: {
        fr: 'Comment les réchauffer ?',
        en: 'How do I reheat them?',
        pt: 'Como é que os aqueço?',
      },
      answer: {
        fr: 'Micro-ondes 2-3 min à puissance moyenne, ou casserole/poêle 5-6 min à feu doux. Chaque plat a son mode de réchauffage indiqué sur l’étiquette.',
        en: 'Microwave 2-3 min at medium power, or pan / saucepan 5-6 min on low heat. Each dish has its reheating method printed on the label.',
        pt: 'Micro-ondas 2-3 min em potência média, ou tacho/frigideira 5-6 min em lume brando. Cada prato traz o modo de aquecimento na etiqueta.',
      },
    },
    {
      id: 'dishes-ingredients',
      question: {
        fr: "D'où viennent les ingrédients ?",
        en: 'Where do the ingredients come from?',
        pt: 'De onde vêm os ingredientes?',
      },
      answer: {
        fr: 'Produits locaux portugais autant que possible : maraîchers du Ribatejo, viande de la Beira, poisson de la côte atlantique. La liste des fournisseurs est publiée chaque trimestre.',
        en: 'Local Portuguese produce wherever possible: vegetables from Ribatejo, meat from Beira, fish from the Atlantic coast. We publish the supplier list every quarter.',
        pt: 'Produtos portugueses locais sempre que possível: legumes do Ribatejo, carne da Beira, peixe da costa atlântica. Publicamos a lista de fornecedores trimestralmente.',
      },
    },
    {
      id: 'dishes-menu-rotation',
      question: {
        fr: 'Le menu change-t-il chaque semaine ?',
        en: 'Does the menu change every week?',
        pt: 'O menu muda todas as semanas?',
      },
      answer: {
        fr: 'Oui, 10 nouveaux plats chaque semaine, avec un cycle saisonnier d’environ 8 semaines. Aucun plat ne revient sans une amélioration concrète sur la recette.',
        en: 'Yes — 10 new dishes every week on roughly an 8-week seasonal rotation. No dish comes back without a real improvement on the recipe.',
        pt: 'Sim, 10 pratos novos todas as semanas, num ciclo sazonal de cerca de 8 semanas. Nenhum prato regressa sem uma melhoria real na receita.',
      },
    },
    {
      id: 'dishes-portion',
      question: {
        fr: 'Quelle est la taille des portions ?',
        en: 'How big are the portions?',
        pt: 'Qual é o tamanho das porções?',
      },
      answer: {
        fr: 'Environ 400 à 500g par plat, calibré pour un repas complet équilibré (protéine, féculent ou légumineuse, légumes). Les valeurs nutritionnelles précises sont sur chaque fiche.',
        en: 'Around 400 to 500g per dish, sized for a balanced full meal (protein, starch or pulse, vegetables). Exact nutrition info is on each dish page.',
        pt: 'Cerca de 400 a 500g por prato, calibrado para uma refeição completa e equilibrada (proteína, hidratos ou leguminosas, legumes). Os valores nutricionais detalhados estão em cada ficha.',
      },
    },
  ],
  delivery: [
    {
      id: 'delivery-day',
      question: {
        fr: 'Quel jour êtes-vous livré ?',
        en: 'Which day are deliveries made?',
        pt: 'Em que dia é feita a entrega?',
      },
      answer: {
        fr: 'Chaque lundi, entre 17h et 22h. Le créneau précis te sera communiqué le dimanche soir par email et SMS.',
        en: 'Every Monday, between 5pm and 10pm. The exact window is sent on Sunday evening by email and SMS.',
        pt: 'Todas as segundas-feiras, entre as 17h e as 22h. O intervalo exato é enviado no domingo à noite por email e SMS.',
      },
    },
    {
      id: 'delivery-absent',
      question: {
        fr: 'Que se passe-t-il si je suis absent à la livraison ?',
        en: 'What happens if I’m not there at delivery?',
        pt: 'O que acontece se não estiver em casa na entrega?',
      },
      answer: {
        fr: 'Dépose sécurisée avec photo, voisin de confiance ou consigne selon ce que tu as indiqué dans ton compte. Le livreur prend toujours une photo de la remise.',
        en: 'Safe drop with photo, trusted neighbour, or doorman locker depending on what you’ve set in your account. The courier always photographs the handover.',
        pt: 'Entrega segura com fotografia, vizinho de confiança ou cacifo do porteiro, conforme indicado na tua conta. O estafeta tira sempre uma foto da entrega.',
      },
    },
    {
      id: 'delivery-fee',
      question: {
        fr: 'La livraison est-elle payante ?',
        en: 'Is delivery free?',
        pt: 'A entrega é paga?',
      },
      answer: {
        fr: 'Livraison incluse dans toutes les formules, sans surprise. Pas de minimum de commande à atteindre, pas de frais cachés au checkout.',
        en: 'Delivery is included in every plan, no surprises. No minimum order, no hidden checkout fees.',
        pt: 'A entrega está incluída em todos os planos, sem surpresas. Sem mínimo de encomenda nem taxas escondidas no checkout.',
      },
    },
    {
      id: 'delivery-address-change',
      question: {
        fr: 'Puis-je changer mon adresse de livraison ?',
        en: 'Can I change my delivery address?',
        pt: 'Posso mudar a morada de entrega?',
      },
      answer: {
        fr: "Oui, depuis ton espace abonnement, jusqu'au dimanche 12h précédant la livraison. Au-delà, ça reste possible mais il faut nous écrire directement.",
        en: 'Yes, from your subscription dashboard up to noon on the Sunday before delivery. After that it’s still possible, but write to us directly.',
        pt: 'Sim, a partir do teu painel de subscrição, até ao domingo às 12h antes da entrega. Depois disso ainda é possível, mas tens de nos escrever diretamente.',
      },
    },
    {
      id: 'delivery-packaging',
      question: {
        fr: 'Les emballages sont-ils recyclables ?',
        en: 'Are the packaging materials recyclable?',
        pt: 'As embalagens são recicláveis?',
      },
      answer: {
        fr: 'Barquettes en PP recyclable + carton FSC pour les couvercles isothermes. On collecte aussi les emballages propres à la livraison suivante si tu les laisses devant la porte.',
        en: 'Recyclable PP trays + FSC cardboard for insulated sleeves. We can also pick up clean packaging at the next delivery if you leave it by the door.',
        pt: 'Bandejas em PP reciclável + cartão FSC para as tampas isotérmicas. Também recolhemos embalagens limpas na entrega seguinte se as deixares à porta.',
      },
    },
    {
      id: 'delivery-tracking',
      question: {
        fr: 'Puis-je suivre ma livraison en temps réel ?',
        en: 'Can I track my delivery in real time?',
        pt: 'Posso seguir a entrega em tempo real?',
      },
      answer: {
        fr: 'Oui : 30 min avant le passage, tu reçois un lien de tracking live avec la position du livreur. Notification push si tu as activé l’app web.',
        en: 'Yes — 30 min before the stop you get a live tracking link with the courier’s position. Push notifications if you’ve enabled the web app.',
        pt: 'Sim — 30 min antes da paragem recebes um link de tracking ao vivo com a posição do estafeta. Notificações push se tiveres ativado a web app.',
      },
    },
  ],
  subscription: [
    {
      id: 'subscription-commitment',
      question: {
        fr: 'Y a-t-il un engagement minimum ?',
        en: 'Is there a minimum commitment?',
        pt: 'Existe um compromisso mínimo?',
      },
      answer: {
        fr: 'Mensuel : aucun engagement, tu résilies quand tu veux. Annuel : 12 mois avec une remise de 12% sur le tarif mensuel équivalent.',
        en: 'Monthly: no commitment, cancel anytime. Annual: 12 months with a 12% discount on the equivalent monthly rate.',
        pt: 'Mensal: sem compromisso, cancelas quando quiseres. Anual: 12 meses com um desconto de 12% face ao plano mensal.',
      },
    },
    {
      id: 'subscription-skip-week',
      question: {
        fr: 'Puis-je sauter une semaine ?',
        en: 'Can I skip a week?',
        pt: 'Posso saltar uma semana?',
      },
      answer: {
        fr: 'Oui, depuis ton espace abonnement en 2 clics, jusqu’au jeudi 23h59 précédant la livraison. Aucun frais, aucune justification.',
        en: 'Yes, from your subscription dashboard in 2 clicks, up to 11:59pm on the Thursday before delivery. No fee, no reason needed.',
        pt: 'Sim, no teu painel em 2 cliques, até às 23h59 de quinta-feira antes da entrega. Sem custos e sem necessidade de justificar.',
      },
    },
    {
      id: 'subscription-pause',
      question: {
        fr: 'Puis-je mettre mon abonnement en pause ?',
        en: 'Can I pause my subscription?',
        pt: 'Posso pôr a minha subscrição em pausa?',
      },
      answer: {
        fr: "Oui, jusqu'à 8 semaines consécutives. Idéal pour les vacances, un déplacement long ou simplement une pause. Reprise automatique à la date que tu choisis.",
        en: 'Yes, up to 8 consecutive weeks. Perfect for holidays, long trips, or just a break. It restarts automatically on the date you choose.',
        pt: 'Sim, até 8 semanas consecutivas. Ideal para férias, viagens longas ou uma pausa. Retoma automaticamente na data que escolheres.',
      },
    },
    {
      id: 'subscription-cancel',
      question: {
        fr: 'Comment résilier mon abonnement ?',
        en: 'How do I cancel my subscription?',
        pt: 'Como é que cancelo a minha subscrição?',
      },
      answer: {
        fr: 'Depuis ton espace compte, onglet Abonnement, en un clic. Pas de coup de fil, pas d’email à envoyer. La résiliation est effective à la fin de la semaine en cours.',
        en: 'From your account dashboard, Subscription tab, in one click. No phone call, no email needed. Cancellation takes effect at the end of the current week.',
        pt: 'No teu painel de conta, separador Subscrição, com um clique. Sem chamadas nem emails. O cancelamento entra em vigor no fim da semana em curso.',
      },
    },
    {
      id: 'subscription-change-plan',
      question: {
        fr: 'Puis-je changer de formule en cours de route ?',
        en: 'Can I switch plans mid-subscription?',
        pt: 'Posso mudar de plano a meio da subscrição?',
      },
      answer: {
        fr: 'Oui, à tout moment depuis ton compte. Le nouveau tarif s’applique à la prochaine facturation, sans frais de changement.',
        en: 'Yes, anytime from your account. The new rate kicks in at the next billing cycle, with no switching fee.',
        pt: 'Sim, em qualquer altura no teu painel. O novo preço entra em vigor no próximo ciclo de faturação, sem custos de alteração.',
      },
    },
    {
      id: 'subscription-gift',
      question: {
        fr: 'Puis-je offrir un abonnement Foodly ?',
        en: 'Can I gift a Foodly subscription?',
        pt: 'Posso oferecer uma subscrição Foodly?',
      },
      answer: {
        fr: 'Oui, on propose des cartes cadeaux 1, 2 ou 4 semaines, livrables en PDF immédiatement ou en carte physique sous 48h. Idéal anniversaire, naissance, déménagement.',
        en: 'Yes — gift cards for 1, 2 or 4 weeks, delivered as a PDF instantly or as a physical card within 48h. Great for birthdays, new babies, house moves.',
        pt: 'Sim — temos cartões-oferta de 1, 2 ou 4 semanas, entregues em PDF imediato ou em cartão físico em 48h. Perfeito para aniversários, partos ou mudanças de casa.',
      },
    },
  ],
  payment: [
    {
      id: 'payment-methods',
      question: {
        fr: 'Quels moyens de paiement acceptez-vous ?',
        en: 'Which payment methods do you accept?',
        pt: 'Que métodos de pagamento aceitam?',
      },
      answer: {
        fr: 'Carte bancaire (Visa, Mastercard, Amex), Apple Pay, Google Pay, et SEPA prélèvement pour la formule annuelle. Paiement sécurisé via Stripe.',
        en: 'Credit/debit card (Visa, Mastercard, Amex), Apple Pay, Google Pay, and SEPA direct debit on the annual plan. Secure payment through Stripe.',
        pt: 'Cartão de crédito/débito (Visa, Mastercard, Amex), Apple Pay, Google Pay, e débito direto SEPA no plano anual. Pagamento seguro via Stripe.',
      },
    },
    {
      id: 'payment-when-charged',
      question: {
        fr: 'Quand suis-je prélevé ?',
        en: 'When am I charged?',
        pt: 'Quando sou cobrado?',
      },
      answer: {
        fr: 'Chaque dimanche matin pour la livraison du lundi suivant, sur la carte enregistrée. Pour l’annuel : une seule fois à l’inscription, puis renouvellement automatique à la même date.',
        en: 'Every Sunday morning for the following Monday’s delivery, on the saved card. Annual: a single charge at signup, then auto-renewal on the same date next year.',
        pt: 'Todos os domingos de manhã para a entrega da segunda seguinte, no cartão guardado. Anual: um pagamento único no registo, com renovação automática na mesma data.',
      },
    },
    {
      id: 'payment-invoice',
      question: {
        fr: 'Comment récupérer une facture ?',
        en: 'How do I get an invoice?',
        pt: 'Como é que obtenho uma fatura?',
      },
      answer: {
        fr: "Toutes tes factures sont disponibles dans l'onglet Paiement de ton compte, en PDF, avec ou sans NIF portugais. Téléchargement instantané pour les 24 derniers mois.",
        en: 'All your invoices are in the Payment tab of your account, in PDF, with or without a Portuguese NIF. Instant download for the last 24 months.',
        pt: 'Todas as faturas estão no separador Pagamento da tua conta, em PDF, com ou sem NIF. Download instantâneo para os últimos 24 meses.',
      },
    },
    {
      id: 'payment-failed',
      question: {
        fr: 'Que se passe-t-il si mon paiement échoue ?',
        en: 'What happens if my payment fails?',
        pt: 'O que acontece se o meu pagamento falhar?',
      },
      answer: {
        fr: "Nouvelle tentative automatique pendant 3 jours, plus un email de relance. Si le paiement échoue toujours, la livraison de la semaine est suspendue jusqu'à mise à jour du moyen de paiement.",
        en: 'Automatic retry for 3 days, plus a reminder email. If it still fails, that week’s delivery is paused until you update the payment method.',
        pt: 'Nova tentativa automática durante 3 dias, mais um email de aviso. Se continuar a falhar, a entrega dessa semana fica em pausa até atualizares o método de pagamento.',
      },
    },
    {
      id: 'payment-refund',
      question: {
        fr: 'Êtes-vous remboursable en cas de problème sur une commande ?',
        en: 'Do you refund if there’s an issue with an order?',
        pt: 'Reembolsam se houver um problema com uma encomenda?',
      },
      answer: {
        fr: 'Oui : remboursement intégral ou avoir sur la semaine suivante si un plat est manquant, abîmé ou non conforme. Tu nous écris, on règle en 24h.',
        en: 'Yes — full refund or credit on the next week if a dish is missing, damaged, or not as expected. Write to us and it’s sorted within 24h.',
        pt: 'Sim — reembolso integral ou crédito para a semana seguinte se um prato estiver em falta, danificado ou fora do esperado. Escreves-nos e resolvemos em 24h.',
      },
    },
    {
      id: 'payment-promo',
      question: {
        fr: 'Comment utiliser un code promo ?',
        en: 'How do I use a promo code?',
        pt: 'Como é que uso um código promocional?',
      },
      answer: {
        fr: 'Au moment du checkout, dans le champ "Code promo". Les codes sont cumulables avec la remise annuelle uniquement si la mention le précise.',
        en: 'At checkout, in the “Promo code” field. Codes stack with the annual discount only when explicitly stated.',
        pt: 'No checkout, no campo "Código promocional". Os códigos acumulam com o desconto anual apenas quando indicado.',
      },
    },
  ],
  diets: [
    {
      id: 'diets-supported',
      question: {
        fr: 'Acceptez-vous les régimes spéciaux ?',
        en: 'Do you support special diets?',
        pt: 'Atendem regimes alimentares especiais?',
      },
      answer: {
        fr: 'On propose des filtres High protein, Veggie, Vegan, Low carb et Sans gluten. Chaque semaine, le menu indique pour chaque plat quels régimes il respecte.',
        en: 'We offer High protein, Veggie, Vegan, Low carb and Gluten-free filters. Every week, the menu shows which diets each dish fits.',
        pt: 'Temos filtros High protein, Veggie, Vegan, Low carb e Sem glúten. Todas as semanas o menu indica que regimes cada prato cumpre.',
      },
    },
    {
      id: 'diets-allergens',
      question: {
        fr: 'Comment gérez-vous les allergènes ?',
        en: 'How do you handle allergens?',
        pt: 'Como gerem os alergénios?',
      },
      answer: {
        fr: "Les 14 allergènes majeurs sont signalés sur chaque fiche plat et étiquette. Tu peux filtrer le menu pour exclure ceux qui te concernent, mais on ne peut pas garantir l'absence totale de traces en cuisine partagée.",
        en: 'The 14 major allergens are flagged on every dish page and label. You can filter the menu to exclude any of them, but we can’t guarantee zero cross-contact in a shared kitchen.',
        pt: 'Os 14 alergénios principais estão sinalizados em cada ficha de prato e etiqueta. Podes filtrar o menu para excluir os que te afetam, mas não garantimos ausência total de vestígios numa cozinha partilhada.',
      },
    },
    {
      id: 'diets-vegan-week',
      question: {
        fr: 'Puis-je avoir une semaine 100% végétale ?',
        en: 'Can I have a 100% plant-based week?',
        pt: 'Posso ter uma semana 100% vegetal?',
      },
      answer: {
        fr: 'Oui : le filtre "Vegan" remplace tes plats par les alternatives végétales de la semaine. Chaque menu propose au moins 4 plats vegan; les autres sont composés avec des doubles végétales équivalentes.',
        en: 'Yes — the “Vegan” filter swaps your dishes for the week’s plant-based options. Each menu has at least 4 vegan dishes; the rest are matched with equivalent plant-based doubles.',
        pt: 'Sim — o filtro "Vegan" troca os teus pratos pelas opções vegetais da semana. Cada menu tem pelo menos 4 pratos vegan; os restantes são acompanhados por equivalentes vegetais.',
      },
    },
    {
      id: 'diets-protein',
      question: {
        fr: "Quelle est la teneur en protéines de vos plats ?",
        en: 'What’s the protein content of your dishes?',
        pt: 'Qual é o teor de proteínas dos vossos pratos?',
      },
      answer: {
        fr: 'Entre 25 et 40g de protéines par plat selon la recette. Le filtre "High protein" met en avant les recettes au-dessus de 35g, idéales pour entraînement régulier.',
        en: 'Between 25 and 40g of protein per dish depending on the recipe. The “High protein” filter highlights anything above 35g, useful if you train regularly.',
        pt: 'Entre 25 e 40g de proteína por prato, conforme a receita. O filtro "High protein" destaca as receitas acima de 35g, ideais para quem treina com regularidade.',
      },
    },
    {
      id: 'diets-kids',
      question: {
        fr: 'Les plats conviennent-ils aux enfants ?',
        en: 'Are the dishes suitable for kids?',
        pt: 'Os pratos são adequados para crianças?',
      },
      answer: {
        fr: "Oui, pas d'épices excessives, pas d'alcool en cuisson. Beaucoup de familles partagent un plat adulte en deux portions enfants — les portions sont généreuses.",
        en: 'Yes — no overpowering spice, no alcohol in cooking. Many families split one adult dish into two kid portions; servings are generous.',
        pt: 'Sim — sem picantes em excesso, sem álcool na confeção. Muitas famílias dividem um prato adulto em duas porções de criança; as doses são generosas.',
      },
    },
    {
      id: 'diets-pregnancy',
      question: {
        fr: "Vos plats sont-ils adaptés à la grossesse ?",
        en: 'Are your dishes pregnancy-safe?',
        pt: 'Os vossos pratos são adequados à gravidez?',
      },
      answer: {
        fr: 'Tous nos plats sont cuits à cœur, sans poisson cru, sans fromage au lait cru, sans charcuterie crue. Un pictogramme "Grossesse OK" identifie les recettes sans ingrédient à risque.',
        en: 'All our dishes are fully cooked, with no raw fish, raw-milk cheese, or cured charcuterie. A “Pregnancy-safe” pictogram marks recipes free of risk ingredients.',
        pt: 'Todos os nossos pratos são bem cozinhados, sem peixe cru, sem queijos de leite cru e sem enchidos crus. Um pictograma "Adequado à gravidez" marca as receitas sem ingredientes de risco.',
      },
    },
  ],
} as const;

/**
 * Flat list of every Q&A, useful for client-side search.
 */
export const FAQ_FLAT_ENTRIES: ReadonlyArray<{
  category: FaqCategoryKey;
  entry: FaqEntry;
}> = FAQ_CATEGORY_ORDER.flatMap((category) =>
  FAQ_DATA[category].map((entry) => ({ category, entry })),
);
