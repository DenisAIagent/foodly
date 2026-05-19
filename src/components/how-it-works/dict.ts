/**
 * Local i18n dictionary for the /how-it-works page.
 *
 * The page agent owns this dict instead of touching `messages/*.json`, per the
 * foundation report (auth/onboarding/app/legal namespaces are intentionally
 * empty; public marketing content lives in-route until a final extraction
 * pass).
 */

export type Locale = 'fr' | 'en' | 'pt';

export interface Step {
  readonly index: string;
  readonly day: string;
  readonly title: string;
  readonly lede: string;
  readonly paragraphs: readonly string[];
  readonly highlights: readonly {
    readonly label: string;
    readonly value: string;
  }[];
}

export interface TechCard {
  readonly icon: 'thermometer' | 'flame' | 'recycle';
  readonly title: string;
  readonly body: string;
  readonly bullets: readonly string[];
}

export interface Zone {
  readonly code: string;
  readonly name: string;
  readonly slot: string;
  readonly neighborhoods: string;
}

export interface CalendarDay {
  readonly short: string;
  readonly label: string;
  readonly accent: 'select' | 'cook' | 'deliver' | 'eat' | 'idle';
}

export interface Dict {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lede: string;
    readonly ctaPrimary: string;
    readonly ctaSecondary: string;
    readonly photoAlt: string;
    readonly badge: string;
    readonly caption: string;
  };
  readonly timeline: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly calendarTitle: string;
    readonly calendarHint: string;
    readonly days: readonly CalendarDay[];
    readonly legend: readonly { readonly dot: string; readonly label: string }[];
    readonly steps: readonly Step[];
  };
  readonly tech: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lede: string;
    readonly cards: readonly TechCard[];
  };
  readonly logistics: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lede: string;
    readonly mapLabel: string;
    readonly zonesTitle: string;
    readonly zones: readonly Zone[];
    readonly absenceTitle: string;
    readonly absenceBody: string;
    readonly absenceOptions: readonly string[];
  };
  readonly cta: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lede: string;
    readonly primary: string;
    readonly secondary: string;
  };
}

const fr: Dict = {
  meta: {
    title: 'Comment ça marche',
    description:
      'De la sélection le jeudi à la dégustation toute la semaine. Voici comment Foodly transforme votre semaine en 4 étapes simples.',
  },
  hero: {
    eyebrow: 'Mode d’emploi',
    title: 'Comment Foodly fonctionne, en 4 étapes.',
    lede: 'Une routine hebdomadaire pensée pour libérer votre temps sans sacrifier votre alimentation. Vous choisissez le jeudi, on cuisine le weekend, on livre le lundi, vous mangez toute la semaine.',
    ctaPrimary: 'Commencer mon abonnement',
    ctaSecondary: 'Voir le menu de la semaine',
    photoAlt:
      'Une assiette Foodly fraîchement préparée, vue de dessus, sur un plan de travail en bois clair.',
    badge: '1 livraison · 10 plats · 7 jours',
    caption: 'Jeudi → Lundi · ~6 min de sélection',
  },
  timeline: {
    eyebrow: 'Le rythme Foodly',
    title: 'Quatre temps, une semaine.',
    subtitle:
      'Chaque jour a son rôle. Voici à quoi ressemble une semaine côté cuisine et côté client.',
    calendarTitle: 'Votre semaine, en un coup d’œil',
    calendarHint:
      'Vert profond : action client. Orange : action Foodly. Repérez le jeudi 23h59, c’est le seul créneau qui compte.',
    days: [
      { short: 'L', label: 'Lundi', accent: 'deliver' },
      { short: 'M', label: 'Mardi', accent: 'eat' },
      { short: 'M', label: 'Mercredi', accent: 'eat' },
      { short: 'J', label: 'Jeudi', accent: 'select' },
      { short: 'V', label: 'Vendredi', accent: 'cook' },
      { short: 'S', label: 'Samedi', accent: 'cook' },
      { short: 'D', label: 'Dimanche', accent: 'cook' },
    ],
    legend: [
      { dot: 'select', label: 'Vous choisissez' },
      { dot: 'cook', label: 'On cuisine' },
      { dot: 'deliver', label: 'On livre' },
      { dot: 'eat', label: 'Vous dégustez' },
    ],
    steps: [
      {
        index: '01',
        day: 'Jeudi · jusqu’à 23h59',
        title: 'Vous choisissez vos 10 plats',
        lede: 'Un menu hebdomadaire signé chef, ouvert dès le mardi.',
        paragraphs: [
          'Chaque mardi à 8h, le menu de la semaine s’ouvre dans votre espace abonné. Vous y trouvez 15 à 20 plats imaginés par notre chef autour d’un fil rouge saisonnier : protéines fraîches, légumes de saison, féculents bien choisis, sauces maison.',
          'Vous sélectionnez vos 10 plats jusqu’au jeudi 23h59. Pas besoin de tout faire d’un coup : ajoutez, retirez, équilibrez votre semaine au fil de la journée. Les filtres régime (high protein, low carb, végétarien, vegan, sans gluten) et les macros affichées en clair vous aident à composer une routine cohérente, pas une accumulation de plats au hasard.',
          'À 23h59, votre panier est verrouillé. Nous lançons immédiatement la commande des produits frais auprès de nos producteurs partenaires : pas de gaspillage, pas de stock dormant, juste la juste quantité pour votre semaine.',
        ],
        highlights: [
          { label: 'Cut-off', value: 'Jeudi 23h59' },
          { label: 'Plats au menu', value: '15 à 20' },
          { label: 'Filtres régime', value: '5 disponibles' },
        ],
      },
      {
        index: '02',
        day: 'Vendredi → Dimanche',
        title: 'On cuisine, on conditionne, on contrôle',
        lede: 'Trois jours en cuisine, zéro stock dormant.',
        paragraphs: [
          'Le vendredi matin, nos producteurs livrent. Légumes du marché, poissons de la côte, viandes label, herbes fraîches : tout est sourcé en circuit court autour de Lisbonne. Le chef et sa brigade transforment ces produits en plats finis, par batch cooking maîtrisé.',
          'Chaque plat passe par un refroidissement rapide en cellule, étape critique pour préserver textures, nutriments et sécurité alimentaire. Il est ensuite mis en barquette recyclable scellée, étiquetée avec sa DLC (J+7), ses macros et les instructions de réchauffage.',
          'Le dimanche après-midi, contrôle qualité plat par plat avant mise au frais. Aucune commande ne part sans un dernier coup d’œil du chef. Les barquettes sont regroupées par client dans des sacs isothermes prêts pour la livraison du lundi.',
        ],
        highlights: [
          { label: 'Sourcing', value: 'Circuit court Lisbonne' },
          { label: 'Mise en froid', value: 'Cellule rapide 0-4°C' },
          { label: 'Contrôle qualité', value: 'À chaque barquette' },
        ],
      },
      {
        index: '03',
        day: 'Lundi · 18h → 21h',
        title: 'On livre dans votre créneau',
        lede: 'Une seule livraison par semaine, pensée pour vous.',
        paragraphs: [
          'Le lundi soir, nos livreurs indépendants partent en tournée. Sac isotherme rigide, chaîne du froid maintenue de la cuisine à votre porte. Vous recevez un SMS quand le livreur démarre votre tournée, puis un second à 10 minutes de votre adresse.',
          'Vous n’êtes pas là ? Pas de stress. Trois options simples : dépose sécurisée à un endroit que vous indiquez (palier, voisin, concierge), photo de dépose envoyée par SMS pour preuve, ou créneau de rattrapage le mardi matin si c’est vraiment compliqué.',
          'Le sac isotherme garde vos plats entre 0 et 4°C pendant 3 heures après dépose. Vous avez largement le temps de rentrer du travail, de poser vos affaires, et de transférer les barquettes au frigo sans précipitation.',
        ],
        highlights: [
          { label: 'Créneau', value: 'Lundi 18h-21h' },
          { label: 'Frais de livraison', value: 'Inclus' },
          { label: 'Absence', value: 'Photo de dépose' },
        ],
      },
      {
        index: '04',
        day: 'Toute la semaine',
        title: 'Vous mangez, sans y penser',
        lede: 'Réchauffer, savourer, recommencer.',
        paragraphs: [
          'Chaque barquette est prête à manger. Micro-ondes 2 à 3 minutes à pleine puissance avec l’opercule perforé, ou four à 160°C pendant 8 minutes pour les plats qui aiment le croustillant. Les instructions précises sont sur chaque étiquette : pas besoin de deviner.',
          'Vos plats se conservent 7 jours au frais entre 0 et 4°C à compter de la livraison. La DLC est imprimée en clair sur le sticker frontal, pas en petit en bas. Vous savez toujours combien de temps il vous reste, sans avoir à plisser les yeux.',
          'Ce qui reste de votre semaine, c’est du temps. Plus de course à l’apéro le mardi soir, plus de Uber Eats par défaut le jeudi. Une routine qui tourne, et 5 à 7 heures par semaine récupérées sur la corvée alimentaire.',
        ],
        highlights: [
          { label: 'Réchauffage', value: '2-3 min micro-ondes' },
          { label: 'Conservation', value: '7 jours à 0-4°C' },
          { label: 'Temps récupéré', value: '5-7 h / semaine' },
        ],
      },
    ],
  },
  tech: {
    eyebrow: 'Sécurité alimentaire',
    title: 'Conservation, réchauffage, packaging.',
    lede: 'Les trois sujets sur lesquels on ne fait aucun compromis. Voici exactement comment on procède.',
    cards: [
      {
        icon: 'thermometer',
        title: 'Conservation',
        body: 'Chaque barquette est stockée entre 0 et 4°C de la cellule de refroidissement à votre frigo, sans rupture de chaîne du froid. La DLC est fixée à J+7 à compter de la livraison du lundi.',
        bullets: [
          'Cellule rapide 0-4°C en cuisine',
          'Sac isotherme rigide pour la tournée',
          'DLC J+7 imprimée en clair',
          'Pas de congélation, pas de sous-vide industriel',
        ],
      },
      {
        icon: 'flame',
        title: 'Réchauffage',
        body: 'Trois méthodes selon le plat. Les instructions sont imprimées sur chaque étiquette pour qu’il n’y ait jamais d’hésitation, même quand on est pressé.',
        bullets: [
          'Micro-ondes : 2-3 min, opercule perforé',
          'Four : 160°C pendant 8 min',
          'Poêle : feu doux pour les sautés',
          'Texture préservée, jamais détrempée',
        ],
      },
      {
        icon: 'recycle',
        title: 'Packaging',
        body: 'Barquette en carton kraft recyclé, opercule compostable, encres végétales. On a éliminé le plastique partout où c’était possible, sans sacrifier l’étanchéité ni la sécurité.',
        bullets: [
          'Carton kraft recyclé certifié FSC',
          'Opercule compostable industriel',
          'Encres d’impression végétales',
          'Sac isotherme repris à la livraison suivante',
        ],
      },
    ],
  },
  logistics: {
    eyebrow: 'Logistique',
    title: 'Où, quand, comment on livre.',
    lede: 'Pour l’instant on livre Lisbonne et sa rive sud. Une seule livraison par semaine, le lundi soir, frais inclus dans l’abonnement.',
    mapLabel: 'Zones de livraison · Grande Lisbonne',
    zonesTitle: 'Trois zones, trois créneaux',
    zones: [
      {
        code: 'A',
        name: 'Lisboa centre',
        slot: 'Lundi 18h – 21h',
        neighborhoods: 'Chiado, Príncipe Real, Avenidas Novas, Alvalade',
      },
      {
        code: 'B',
        name: 'Almada & rive sud',
        slot: 'Lundi 19h – 22h',
        neighborhoods: 'Almada, Cacilhas, Pragal',
      },
      {
        code: 'C',
        name: 'Costa da Caparica',
        slot: 'Lundi 19h – 22h',
        neighborhoods: 'Caparica centre, São João, Trafaria',
      },
    ],
    absenceTitle: 'Pas chez vous ce lundi ?',
    absenceBody:
      'On a prévu trois options pour que ça ne devienne jamais un problème logistique. Vous configurez votre préférence dans votre espace abonné, modifiable à tout moment.',
    absenceOptions: [
      'Dépose sécurisée à l’endroit de votre choix (palier, concierge, voisin de confiance)',
      'Photo de dépose envoyée par SMS comme preuve de livraison',
      'Créneau de rattrapage le mardi matin si vous êtes absent toute la semaine',
    ],
  },
  cta: {
    eyebrow: 'Prêt à essayer',
    title: 'Une semaine bien mangée commence un jeudi soir.',
    lede: 'Choisissez votre formule, sélectionnez vos premiers plats avant ce jeudi 23h59, et recevez votre première livraison lundi prochain.',
    primary: 'Commencer mon abonnement',
    secondary: 'Voir le menu de cette semaine',
  },
};

const en: Dict = {
  meta: {
    title: 'How it works',
    description:
      'From Thursday selection to a full week of meals. Here is how Foodly reshapes your week in four steps.',
  },
  hero: {
    eyebrow: 'How it works',
    title: 'How Foodly works, in 4 steps.',
    lede: 'A weekly rhythm designed to give you your time back without dropping your standards. You choose on Thursday, we cook over the weekend, we deliver on Monday, you eat all week.',
    ctaPrimary: 'Start my subscription',
    ctaSecondary: 'See this week’s menu',
    photoAlt:
      'A freshly plated Foodly dish, shot from above, on a light wooden surface.',
    badge: '1 delivery · 10 dishes · 7 days',
    caption: 'Thursday → Monday · ~6 min to pick',
  },
  timeline: {
    eyebrow: 'The Foodly week',
    title: 'Four moments, one week.',
    subtitle:
      'Each day has a job. Here is what a week looks like, on both sides of the kitchen.',
    calendarTitle: 'Your week, at a glance',
    calendarHint:
      'Deep green: your action. Orange: ours. The only deadline that matters is Thursday 11:59 PM.',
    days: [
      { short: 'M', label: 'Monday', accent: 'deliver' },
      { short: 'T', label: 'Tuesday', accent: 'eat' },
      { short: 'W', label: 'Wednesday', accent: 'eat' },
      { short: 'T', label: 'Thursday', accent: 'select' },
      { short: 'F', label: 'Friday', accent: 'cook' },
      { short: 'S', label: 'Saturday', accent: 'cook' },
      { short: 'S', label: 'Sunday', accent: 'cook' },
    ],
    legend: [
      { dot: 'select', label: 'You choose' },
      { dot: 'cook', label: 'We cook' },
      { dot: 'deliver', label: 'We deliver' },
      { dot: 'eat', label: 'You eat' },
    ],
    steps: [
      {
        index: '01',
        day: 'Thursday · by 11:59 PM',
        title: 'You pick your 10 dishes',
        lede: 'A chef-signed weekly menu, open from Tuesday.',
        paragraphs: [
          'Every Tuesday at 8 AM, the weekly menu opens in your member area. You get 15 to 20 dishes designed by our head chef around a seasonal thread: fresh proteins, in-season vegetables, well-chosen grains, house-made sauces.',
          'You pick your 10 dishes until Thursday 11:59 PM. No need to do it in one go: add, swap, balance your week as it suits you. Diet filters (high protein, low carb, vegetarian, vegan, gluten-free) and the macros shown up front help you build a real weekly routine, not a random pile of dishes.',
          'At 11:59 PM the cart locks. We immediately order fresh produce from our partner growers: no waste, no idle stock, just the right amount for your week.',
        ],
        highlights: [
          { label: 'Cut-off', value: 'Thu 11:59 PM' },
          { label: 'Dishes on the menu', value: '15 to 20' },
          { label: 'Diet filters', value: '5 available' },
        ],
      },
      {
        index: '02',
        day: 'Friday → Sunday',
        title: 'We cook, we pack, we check',
        lede: 'Three days in the kitchen, zero idle stock.',
        paragraphs: [
          'Friday morning, our growers deliver. Market vegetables, coast-line fish, certified meat, fresh herbs: everything sourced in short loops around Lisbon. The chef and his brigade turn that into finished dishes, using disciplined batch cooking.',
          'Every dish goes through a blast chiller, the critical step for textures, nutrients and food safety. It is then sealed into a recyclable tray, labelled with its sell-by (D+7), macros and reheating instructions.',
          'Sunday afternoon, dish-by-dish quality control before cold storage. Nothing leaves without a last pass from the chef. Trays are grouped by customer in insulated bags, ready for Monday delivery.',
        ],
        highlights: [
          { label: 'Sourcing', value: 'Short loop, Lisbon' },
          { label: 'Cooling', value: 'Blast chiller 0-4°C' },
          { label: 'Quality control', value: 'Every tray' },
        ],
      },
      {
        index: '03',
        day: 'Monday · 6 PM → 9 PM',
        title: 'We deliver in your window',
        lede: 'One delivery a week, designed around you.',
        paragraphs: [
          'Monday evening, our independent drivers go out. Rigid insulated bag, cold chain held from kitchen to doorstep. You get an SMS when your driver starts the route, then a second one 10 minutes before arrival.',
          'Not at home? No drama. Three simple options: a safe drop wherever you tell us (landing, neighbour, concierge), a drop-off photo by SMS as proof, or a Tuesday morning catch-up if your week is genuinely full.',
          'The insulated bag keeps your meals between 0 and 4°C for 3 hours after drop-off. That is plenty of time to come home, put your things down, and move the trays to the fridge without rushing.',
        ],
        highlights: [
          { label: 'Window', value: 'Mon 6 PM – 9 PM' },
          { label: 'Delivery fee', value: 'Included' },
          { label: 'If you’re out', value: 'Drop-off photo' },
        ],
      },
      {
        index: '04',
        day: 'All week long',
        title: 'You eat, without thinking',
        lede: 'Reheat, enjoy, repeat.',
        paragraphs: [
          'Every tray is ready to eat. Microwave for 2 to 3 minutes on full power with the lid pierced, or oven at 160°C for 8 minutes for the dishes that like crispness. The exact instructions are printed on every label: no guesswork.',
          'Your meals keep for 7 days between 0 and 4°C from delivery. The sell-by date is printed clearly on the front sticker, not in tiny print at the bottom. You always know exactly how long you have, without squinting.',
          'What you reclaim is time. No more last-minute supermarket runs, no more default Uber Eats on Thursday. A routine that runs itself, and 5 to 7 hours a week back from the food chore.',
        ],
        highlights: [
          { label: 'Reheat', value: '2-3 min microwave' },
          { label: 'Keeps', value: '7 days at 0-4°C' },
          { label: 'Time saved', value: '5-7 h / week' },
        ],
      },
    ],
  },
  tech: {
    eyebrow: 'Food safety',
    title: 'Storage, reheating, packaging.',
    lede: 'The three things we refuse to compromise on. Here is exactly how we run them.',
    cards: [
      {
        icon: 'thermometer',
        title: 'Storage',
        body: 'Every tray sits between 0 and 4°C from the blast chiller to your fridge, with no break in the cold chain. Sell-by is fixed at D+7 from Monday delivery.',
        bullets: [
          'Blast chiller 0-4°C in the kitchen',
          'Rigid insulated bag for the route',
          'Sell-by D+7 printed clearly',
          'No freezing, no industrial sous-vide',
        ],
      },
      {
        icon: 'flame',
        title: 'Reheating',
        body: 'Three methods, dish by dish. Instructions are printed on every label so there is never any hesitation, even on a rushed Tuesday.',
        bullets: [
          'Microwave: 2-3 min, lid pierced',
          'Oven: 160°C for 8 min',
          'Pan: low heat for stir-fries',
          'Textures preserved, never soggy',
        ],
      },
      {
        icon: 'recycle',
        title: 'Packaging',
        body: 'Recycled kraft cardboard tray, compostable lid, plant-based inks. We removed plastic wherever we could, without losing the seal or the safety.',
        bullets: [
          'FSC-certified recycled kraft',
          'Industrial-compostable lid',
          'Plant-based printing inks',
          'Insulated bag taken back next delivery',
        ],
      },
    ],
  },
  logistics: {
    eyebrow: 'Logistics',
    title: 'Where, when, and how we deliver.',
    lede: 'For now we cover Lisbon and the south bank. One delivery a week, Monday evening, fee included in the subscription.',
    mapLabel: 'Delivery zones · Greater Lisbon',
    zonesTitle: 'Three zones, three windows',
    zones: [
      {
        code: 'A',
        name: 'Lisbon centre',
        slot: 'Monday 6 PM – 9 PM',
        neighborhoods: 'Chiado, Príncipe Real, Avenidas Novas, Alvalade',
      },
      {
        code: 'B',
        name: 'Almada & south bank',
        slot: 'Monday 7 PM – 10 PM',
        neighborhoods: 'Almada, Cacilhas, Pragal',
      },
      {
        code: 'C',
        name: 'Costa da Caparica',
        slot: 'Monday 7 PM – 10 PM',
        neighborhoods: 'Caparica centre, São João, Trafaria',
      },
    ],
    absenceTitle: 'Not home on Monday?',
    absenceBody:
      'We built three options so this never becomes a logistics problem. You set your preference in the member area, switchable any time.',
    absenceOptions: [
      'Safe drop-off wherever you tell us (landing, concierge, trusted neighbour)',
      'Drop-off photo sent by SMS as proof of delivery',
      'Tuesday morning catch-up window if you are away all week',
    ],
  },
  cta: {
    eyebrow: 'Ready to try',
    title: 'A well-fed week begins on a Thursday night.',
    lede: 'Pick a plan, choose your first dishes before this Thursday 11:59 PM, and your first delivery lands next Monday.',
    primary: 'Start my subscription',
    secondary: 'See this week’s menu',
  },
};

const pt: Dict = {
  meta: {
    title: 'Como funciona',
    description:
      'Da seleção de quinta-feira à semana toda à mesa. Veja como a Foodly transforma a sua semana em 4 passos.',
  },
  hero: {
    eyebrow: 'Como funciona',
    title: 'Como a Foodly funciona, em 4 passos.',
    lede: 'Uma rotina semanal pensada para libertar o seu tempo sem baixar a fasquia. Escolhe na quinta, cozinhamos ao fim-de-semana, entregamos à segunda, come a semana toda.',
    ctaPrimary: 'Começar a minha subscrição',
    ctaSecondary: 'Ver o menu da semana',
    photoAlt:
      'Um prato Foodly recém-preparado, visto de cima, sobre uma bancada de madeira clara.',
    badge: '1 entrega · 10 pratos · 7 dias',
    caption: 'Quinta → Segunda · ~6 min para escolher',
  },
  timeline: {
    eyebrow: 'A semana Foodly',
    title: 'Quatro tempos, uma semana.',
    subtitle:
      'Cada dia tem o seu papel. Veja como é uma semana, dos dois lados da cozinha.',
    calendarTitle: 'A sua semana, num relance',
    calendarHint:
      'Verde escuro: ação do cliente. Laranja: ação Foodly. A única hora que conta é quinta-feira às 23h59.',
    days: [
      { short: 'S', label: 'Segunda', accent: 'deliver' },
      { short: 'T', label: 'Terça', accent: 'eat' },
      { short: 'Q', label: 'Quarta', accent: 'eat' },
      { short: 'Q', label: 'Quinta', accent: 'select' },
      { short: 'S', label: 'Sexta', accent: 'cook' },
      { short: 'S', label: 'Sábado', accent: 'cook' },
      { short: 'D', label: 'Domingo', accent: 'cook' },
    ],
    legend: [
      { dot: 'select', label: 'Você escolhe' },
      { dot: 'cook', label: 'Cozinhamos' },
      { dot: 'deliver', label: 'Entregamos' },
      { dot: 'eat', label: 'Você saboreia' },
    ],
    steps: [
      {
        index: '01',
        day: 'Quinta-feira · até às 23h59',
        title: 'Escolhe os seus 10 pratos',
        lede: 'Um menu semanal assinado pelo chef, aberto desde terça.',
        paragraphs: [
          'Toda a terça-feira às 8h, o menu da semana abre na sua área de subscritor. Encontra 15 a 20 pratos pensados pelo nosso chef em torno de um fio condutor sazonal: proteínas frescas, legumes da época, cereais bem escolhidos, molhos da casa.',
          'Pode escolher os seus 10 pratos até quinta-feira às 23h59. Não é preciso fazer tudo de uma só vez: adicione, troque, equilibre a sua semana ao seu ritmo. Os filtros de regime (high protein, low carb, vegetariano, vegan, sem glúten) e as macros exibidas claramente ajudam a construir uma rotina coerente, não uma pilha aleatória de pratos.',
          'Às 23h59 o carrinho é fechado. Encomendamos imediatamente os produtos frescos aos nossos produtores parceiros: zero desperdício, zero stock parado, apenas a quantidade certa para a sua semana.',
        ],
        highlights: [
          { label: 'Cut-off', value: 'Quinta 23h59' },
          { label: 'Pratos no menu', value: '15 a 20' },
          { label: 'Filtros de regime', value: '5 disponíveis' },
        ],
      },
      {
        index: '02',
        day: 'Sexta → Domingo',
        title: 'Cozinhamos, embalamos, controlamos',
        lede: 'Três dias na cozinha, zero stock parado.',
        paragraphs: [
          'Sexta de manhã, os produtores entregam. Legumes do mercado, peixe da costa, carnes com selo, ervas frescas: tudo sourcing curto à volta de Lisboa. O chef e a sua brigada transformam isto em pratos acabados, com batch cooking disciplinado.',
          'Cada prato passa por um abatedor de temperatura, etapa crítica para texturas, nutrientes e segurança alimentar. É depois selado numa caixa reciclável, com a DLC (D+7), macros e instruções de aquecimento.',
          'Domingo à tarde, controlo de qualidade prato a prato antes de ir para o frio. Nada sai sem uma última passagem do chef. As embalagens são agrupadas por cliente em sacos isotérmicos prontos para a entrega de segunda.',
        ],
        highlights: [
          { label: 'Sourcing', value: 'Circuito curto Lisboa' },
          { label: 'Arrefecimento', value: 'Abatedor 0-4°C' },
          { label: 'Controlo qualidade', value: 'Cada embalagem' },
        ],
      },
      {
        index: '03',
        day: 'Segunda · 18h → 21h',
        title: 'Entregamos na sua janela',
        lede: 'Uma entrega por semana, pensada para si.',
        paragraphs: [
          'Segunda à noite, os nossos estafetas independentes saem em rota. Saco isotérmico rígido, cadeia de frio mantida da cozinha à sua porta. Recebe um SMS quando o estafeta começa a sua rota, e outro a 10 minutos da sua morada.',
          'Não está em casa? Sem stress. Três opções simples: entrega segura no sítio que indicar (patamar, vizinho, porteiro), foto de entrega enviada por SMS como prova, ou janela alternativa terça de manhã se a semana estiver mesmo cheia.',
          'O saco isotérmico mantém as refeições entre 0 e 4°C durante 3 horas após a entrega. Tempo suficiente para chegar do trabalho, pousar as coisas, e passar as embalagens para o frigorífico sem pressa.',
        ],
        highlights: [
          { label: 'Janela', value: 'Seg 18h-21h' },
          { label: 'Custo de entrega', value: 'Incluído' },
          { label: 'Ausência', value: 'Foto de entrega' },
        ],
      },
      {
        index: '04',
        day: 'Toda a semana',
        title: 'Come, sem pensar',
        lede: 'Aquecer, saborear, repetir.',
        paragraphs: [
          'Cada embalagem está pronta a comer. Micro-ondas 2 a 3 minutos na potência máxima com a tampa perfurada, ou forno a 160°C durante 8 minutos para os pratos que pedem crocância. As instruções exatas estão em cada etiqueta: sem adivinhação.',
          'As refeições conservam-se 7 dias entre 0 e 4°C a partir da entrega. A DLC vem impressa em destaque no autocolante da frente, não em letra pequena. Sabe sempre quanto tempo tem, sem ter de apertar os olhos.',
          'O que sobra da sua semana é tempo. Acabam-se as corridas ao supermercado à terça à noite e os Uber Eats por defeito à quinta. Uma rotina que se gere sozinha, e 5 a 7 horas por semana ganhas à logística alimentar.',
        ],
        highlights: [
          { label: 'Aquecimento', value: '2-3 min micro-ondas' },
          { label: 'Conservação', value: '7 dias a 0-4°C' },
          { label: 'Tempo ganho', value: '5-7 h / semana' },
        ],
      },
    ],
  },
  tech: {
    eyebrow: 'Segurança alimentar',
    title: 'Conservação, aquecimento, embalagem.',
    lede: 'Os três temas onde não há compromissos. Veja exatamente como o fazemos.',
    cards: [
      {
        icon: 'thermometer',
        title: 'Conservação',
        body: 'Cada embalagem fica entre 0 e 4°C do abatedor de temperatura até ao seu frigorífico, sem quebrar a cadeia de frio. A DLC é fixada a D+7 a contar da entrega de segunda.',
        bullets: [
          'Abatedor 0-4°C na cozinha',
          'Saco isotérmico rígido em rota',
          'DLC D+7 impressa em destaque',
          'Sem congelação, sem sous-vide industrial',
        ],
      },
      {
        icon: 'flame',
        title: 'Aquecimento',
        body: 'Três métodos consoante o prato. As instruções vêm em cada etiqueta para nunca haver hesitação, mesmo numa terça à pressa.',
        bullets: [
          'Micro-ondas: 2-3 min, tampa perfurada',
          'Forno: 160°C durante 8 min',
          'Frigideira: lume brando para salteados',
          'Texturas preservadas, nunca encharcadas',
        ],
      },
      {
        icon: 'recycle',
        title: 'Embalagem',
        body: 'Caixa de cartão kraft reciclado, tampa compostável, tintas de origem vegetal. Eliminámos o plástico onde foi possível, sem perder estanqueidade nem segurança.',
        bullets: [
          'Cartão kraft reciclado FSC',
          'Tampa de compostagem industrial',
          'Tintas de impressão vegetais',
          'Saco isotérmico recolhido na entrega seguinte',
        ],
      },
    ],
  },
  logistics: {
    eyebrow: 'Logística',
    title: 'Onde, quando e como entregamos.',
    lede: 'Por agora cobrimos Lisboa e a margem sul. Uma entrega por semana, segunda à noite, custo incluído na subscrição.',
    mapLabel: 'Zonas de entrega · Grande Lisboa',
    zonesTitle: 'Três zonas, três janelas',
    zones: [
      {
        code: 'A',
        name: 'Lisboa centro',
        slot: 'Segunda 18h – 21h',
        neighborhoods: 'Chiado, Príncipe Real, Avenidas Novas, Alvalade',
      },
      {
        code: 'B',
        name: 'Almada & margem sul',
        slot: 'Segunda 19h – 22h',
        neighborhoods: 'Almada, Cacilhas, Pragal',
      },
      {
        code: 'C',
        name: 'Costa da Caparica',
        slot: 'Segunda 19h – 22h',
        neighborhoods: 'Caparica centro, São João, Trafaria',
      },
    ],
    absenceTitle: 'Não está em casa segunda-feira?',
    absenceBody:
      'Criámos três opções para que isto nunca se torne um problema logístico. Define a preferência na sua área de subscritor, mutável a qualquer momento.',
    absenceOptions: [
      'Entrega segura no local que indicar (patamar, porteiro, vizinho de confiança)',
      'Foto de entrega enviada por SMS como prova de entrega',
      'Janela alternativa terça-feira de manhã se estiver fora a semana toda',
    ],
  },
  cta: {
    eyebrow: 'Pronto a experimentar',
    title: 'Uma semana bem comida começa a uma quinta à noite.',
    lede: 'Escolha a fórmula, selecione os primeiros pratos antes desta quinta às 23h59, e a primeira entrega chega na próxima segunda.',
    primary: 'Começar a minha subscrição',
    secondary: 'Ver o menu desta semana',
  },
};

const DICTS: Record<Locale, Dict> = { fr, en, pt };

export function resolveLocale(input: string): Locale {
  if (input === 'en' || input === 'pt' || input === 'fr') {
    return input;
  }
  return 'fr';
}

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}
