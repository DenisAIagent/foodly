/**
 * Local i18n dictionary for the /about surface.
 *
 * Lives outside `messages/*.json` to avoid agent collisions. Consumed via
 * `getAboutCopy(locale)`.
 */

export type Locale = 'fr' | 'en' | 'pt';

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export interface Producer {
  name: string;
  detail: string;
}

export interface CommitmentBlock {
  title: string;
  body: string;
}

export interface AboutCopy {
  // Meta
  page_title: string;

  // Hero
  hero_eyebrow: string;
  hero_title: string;
  hero_lede: string;
  hero_image_alt: string;

  // Manifesto
  manifesto_eyebrow: string;
  manifesto_heading: string;
  manifesto_p1: string;
  manifesto_p2: string;
  manifesto_p3: string;
  manifesto_p4: string;
  manifesto_p5: string;
  manifesto_pullquote: string;

  // Team
  team_eyebrow: string;
  team_heading: string;
  team_sub: string;
  team: ReadonlyArray<TeamMember>;

  // Producers
  producers_eyebrow: string;
  producers_heading: string;
  producers_sub: string;
  producers: ReadonlyArray<Producer>;

  // Commitments
  commit_eyebrow: string;
  commit_heading: string;
  commit_sub: string;
  commit_packaging: CommitmentBlock;
  commit_waste: CommitmentBlock;
  commit_delivery: CommitmentBlock;

  // CTA
  cta_eyebrow: string;
  cta_heading: string;
  cta_body: string;
  cta_label: string;
  cta_email: string;
}

const dict: Record<Locale, AboutCopy> = {
  fr: {
    page_title: 'À propos',

    hero_eyebrow: 'Lisbonne · depuis 2024',
    hero_title: 'On a fondé Foodly pour rendre du temps.',
    hero_lede:
      'Dix plats préparés à la main, livrés chaque lundi. Pas une marque de plus : un atelier de cuisine qui pense la semaine à votre place.',
    hero_image_alt:
      'Plat de saison emplaté dans la cuisine Foodly, herbes fraîches et légumes verts',

    manifesto_eyebrow: 'Manifeste',
    manifesto_heading: 'Ce qu’on a quitté, ce qu’on défend.',
    manifesto_p1:
      'On a quitté la finance, l’agence, le freelance pour faire ce qu’on aimait vraiment : cuisiner pour des gens qu’on respecte. Pas le restaurant, pas le service du soir : la cuisine du lundi midi, celle qui décide vraiment d’une semaine.',
    manifesto_p2:
      'L’obsession qualité vient d’une frustration nette. On avait essayé tous les abonnements repas du marché. Ingrédients industriels, sauces standardisées, portions trop justes, et toujours ce goût uniforme qui dit que personne, en cuisine, ne mange ses propres plats. On a voulu l’inverse.',
    manifesto_p3:
      'Le refus du compromis sur les ingrédients est non négociable. Nos légumes viennent d’une coopérative à 40 km de Lisbonne. Notre poisson est pêché à Cascais. Notre poulet vient d’une ferme à Caparica, label noir. Si on ne sait pas d’où ça vient, on ne le sert pas.',
    manifesto_p4:
      'Sur la livraison, on s’est interdits le sous-traitant anonyme. Nos livreurs sont salariés, équipés en vélos cargo dans le centre, en utilitaires électriques sur la périphérie. On regroupe les tournées, on optimise les créneaux, on paye correctement. Le coût est dans le prix, pas caché ailleurs.',
    manifesto_p5:
      'Zéro déchet n’est pas un slogan. Emballages compostables ou consignés, surplus donnés à une association partenaire, déchets cuisine envoyés à un éleveur. On publie nos chiffres chaque trimestre. C’est lent, c’est exigeant, et c’est ce qu’on s’est promis.',
    manifesto_pullquote:
      'Le vrai luxe, ce n’est pas le marbre, c’est le temps. On le rend, plat après plat.',

    team_eyebrow: 'L’équipe',
    team_heading: 'Quatre personnes derrière chaque box.',
    team_sub:
      'Petite équipe, décisions rapides, exigence partagée. Les rôles changent, le soin ne bouge pas.',
    team: [
      {
        name: 'Tomás Ferreira',
        role: 'Co-fondateur · Cuisine',
        bio: 'Ancien second au Belcanto, conçoit chaque menu et négocie avec les producteurs.',
        avatar: 'https://i.pravatar.cc/240?img=12',
      },
      {
        name: 'Mariana Costa',
        role: 'Co-fondatrice · Produit',
        bio: 'Construit l’expérience commande, l’app et le rapport client. Lit chaque retour.',
        avatar: 'https://i.pravatar.cc/240?img=47',
      },
      {
        name: 'Aïcha Diallo',
        role: 'Chef invité (rotatif)',
        bio: 'Signe une carte blanche chaque mois. Apporte une cuisine, repart avec une histoire.',
        avatar: 'https://i.pravatar.cc/240?img=32',
      },
      {
        name: 'Manuel Vieira',
        role: 'Chef de production',
        bio: 'Orchestre les trois jours de cuisson, garde la qualité constante du jeudi au dimanche.',
        avatar: 'https://i.pravatar.cc/240?img=68',
      },
    ],

    producers_eyebrow: 'Provenance',
    producers_heading: 'Cinq partenaires, à moins d’une heure.',
    producers_sub:
      'On choisit la proximité quand elle améliore le goût. On change quand un meilleur producteur émerge. La liste vit.',
    producers: [
      {
        name: 'Maraîcher Bio de Setúbal',
        detail: 'Légumes de saison, livraison le jeudi matin, 40 km de Lisbonne.',
      },
      {
        name: 'Pêcheries de Cascais',
        detail: 'Poisson pêché de nuit, débarqué à 6 h, en cuisine à 9 h.',
      },
      {
        name: 'Boulangerie do Bairro',
        detail: 'Pains au levain pour les buddha bowls et les petit-déjeuners.',
      },
      {
        name: 'Boucherie Caparica',
        detail: 'Poulet label noir, agneau et bœuf herbagers, traçabilité animale par lot.',
      },
      {
        name: 'Verger Sintra',
        detail: 'Fruits de table et baies pour bowls açaí, récolte chaque mercredi.',
      },
    ],

    commit_eyebrow: 'Engagement',
    commit_heading: 'Trois engagements mesurés, publiés chaque trimestre.',
    commit_sub:
      'On ne se cache pas derrière les promesses. Voici les chantiers concrets, vivants, jamais finis.',
    commit_packaging: {
      title: 'Packaging',
      body: 'Carton recyclé et opercule compostable sur 100% des plats. Consigne testée à Lisbonne sur les boxes principales.',
    },
    commit_waste: {
      title: 'Déchets',
      body: 'Compostage cuisine intégral, surplus donnés à une association partenaire, biomasse cédée à un éleveur de Caparica.',
    },
    commit_delivery: {
      title: 'Livraison',
      body: 'Vélos cargo en zone urbaine, regroupement systématique des tournées, livreurs salariés équipés.',
    },

    cta_eyebrow: 'Rejoindre',
    cta_heading: 'Envie de rejoindre l’équipe ?',
    cta_body:
      'On recrute en cuisine, en livraison et au produit. Pas de fiche de poste type : raconte-nous ce que tu sais faire.',
    cta_label: 'jobs@foodly.app',
    cta_email: 'jobs@foodly.app',
  },
  en: {
    page_title: 'About',

    hero_eyebrow: 'Lisbon · since 2024',
    hero_title: 'We started Foodly to give time back.',
    hero_lede:
      'Ten dishes cooked by hand, delivered every Monday. Not another brand: a kitchen that takes care of your week.',
    hero_image_alt:
      'Seasonal dish plated in the Foodly kitchen, fresh herbs and greens',

    manifesto_eyebrow: 'Manifesto',
    manifesto_heading: 'What we left, what we stand for.',
    manifesto_p1:
      'We left finance, agencies, freelancing to do what we actually loved: cooking for people we respect. Not the restaurant, not the dinner shift — the Monday lunch kitchen, the one that really decides a week.',
    manifesto_p2:
      'The obsession with quality came from a sharp frustration. We had tried every meal subscription on the market. Industrial ingredients, standardized sauces, tight portions, and that flat taste that means nobody in the kitchen actually eats their own food. We wanted the opposite.',
    manifesto_p3:
      'No compromise on ingredients is non-negotiable. Our vegetables come from a cooperative 40 km from Lisbon. Our fish is landed in Cascais. Our chicken is raised on a farm in Caparica, label-grade. If we don’t know where it’s from, we don’t serve it.',
    manifesto_p4:
      'On delivery, we ruled out the anonymous subcontractor. Our couriers are salaried, on cargo bikes downtown and electric vans in the suburbs. We bundle routes, optimize windows, pay properly. The cost lives in the price — not hidden somewhere else.',
    manifesto_p5:
      'Zero waste isn’t a slogan. Compostable or returnable packaging, surplus donated to a partner charity, kitchen waste sent to a local breeder. We publish the numbers every quarter. It’s slow. It’s demanding. It’s what we promised ourselves.',
    manifesto_pullquote:
      'Real luxury isn’t marble. It’s time. We give it back, plate after plate.',

    team_eyebrow: 'The team',
    team_heading: 'Four people behind every box.',
    team_sub:
      'Small team, fast decisions, shared standards. Roles shift, care doesn’t.',
    team: [
      {
        name: 'Tomás Ferreira',
        role: 'Co-founder · Kitchen',
        bio: 'Former sous-chef at Belcanto, designs every menu and negotiates with producers.',
        avatar: 'https://i.pravatar.cc/240?img=12',
      },
      {
        name: 'Mariana Costa',
        role: 'Co-founder · Product',
        bio: 'Builds the ordering experience, the app, and the customer relationship. Reads every reply.',
        avatar: 'https://i.pravatar.cc/240?img=47',
      },
      {
        name: 'Aïcha Diallo',
        role: 'Guest chef (rotating)',
        bio: 'Carte blanche each month. Brings a cuisine, leaves with a story.',
        avatar: 'https://i.pravatar.cc/240?img=32',
      },
      {
        name: 'Manuel Vieira',
        role: 'Head of production',
        bio: 'Runs the three cooking days, keeps quality steady from Thursday to Sunday.',
        avatar: 'https://i.pravatar.cc/240?img=68',
      },
    ],

    producers_eyebrow: 'Sourcing',
    producers_heading: 'Five partners, all under an hour away.',
    producers_sub:
      'We pick proximity when it improves taste. We switch when a better producer shows up. The list is alive.',
    producers: [
      {
        name: 'Setúbal Organic Farm',
        detail: 'Seasonal produce, delivered Thursday morning, 40 km from Lisbon.',
      },
      {
        name: 'Cascais Fisheries',
        detail: 'Fish caught at night, landed at 6 AM, in the kitchen by 9.',
      },
      {
        name: 'Boulangerie do Bairro',
        detail: 'Sourdough loaves for buddha bowls and breakfasts.',
      },
      {
        name: 'Caparica Butchery',
        detail: 'Label-grade chicken, grass-fed lamb and beef, traceability per lot.',
      },
      {
        name: 'Sintra Orchards',
        detail: 'Table fruit and berries for açaí bowls, harvested every Wednesday.',
      },
    ],

    commit_eyebrow: 'Commitment',
    commit_heading: 'Three commitments, measured, published every quarter.',
    commit_sub:
      'We don’t hide behind promises. Here are the working sites — concrete, alive, never finished.',
    commit_packaging: {
      title: 'Packaging',
      body: 'Recycled board and compostable seals on 100% of meals. Reusable containers piloted in central Lisbon.',
    },
    commit_waste: {
      title: 'Waste',
      body: 'Full kitchen composting, surplus donated to a partner charity, biomass sent to a Caparica farmer.',
    },
    commit_delivery: {
      title: 'Delivery',
      body: 'Cargo bikes downtown, route bundling everywhere, salaried couriers with proper kit.',
    },

    cta_eyebrow: 'Join us',
    cta_heading: 'Want to join the team?',
    cta_body:
      'We’re hiring in the kitchen, on delivery, on product. No template job descriptions — tell us what you can do.',
    cta_label: 'jobs@foodly.app',
    cta_email: 'jobs@foodly.app',
  },
  pt: {
    page_title: 'Sobre',

    hero_eyebrow: 'Lisboa · desde 2024',
    hero_title: 'Fundámos a Foodly para devolver tempo.',
    hero_lede:
      'Dez pratos feitos à mão, entregues à segunda. Não é mais uma marca: é uma cozinha que pensa a tua semana por ti.',
    hero_image_alt:
      'Prato sazonal empratado na cozinha Foodly, ervas frescas e vegetais',

    manifesto_eyebrow: 'Manifesto',
    manifesto_heading: 'O que deixámos, o que defendemos.',
    manifesto_p1:
      'Deixámos a finança, a agência, o freelance para fazer o que gostávamos: cozinhar para pessoas que respeitamos. Não o restaurante, não o turno da noite — a cozinha de segunda ao almoço, a que decide mesmo a semana.',
    manifesto_p2:
      'A obsessão pela qualidade veio de uma frustração clara. Tínhamos provado todos os serviços de refeições por assinatura. Ingredientes industriais, molhos uniformes, doses curtas e aquele sabor plano que mostra que ninguém na cozinha come o que faz. Queríamos o contrário.',
    manifesto_p3:
      'Recusar compromissos nos ingredientes não se negoceia. Os vegetais vêm de uma cooperativa a 40 km de Lisboa. O peixe é descarregado em Cascais. O frango vem de uma quinta na Caparica, com selo de qualidade. Se não sabemos de onde vem, não servimos.',
    manifesto_p4:
      'Na entrega, recusámos o subcontratado anónimo. Os nossos estafetas são contratados, andam em bicicletas-cargo no centro e em carrinhas eléctricas nos arredores. Agrupamos rotas, optimizamos janelas, pagamos como deve ser. O custo está no preço — não escondido noutro sítio.',
    manifesto_p5:
      'Zero desperdício não é um slogan. Embalagens compostáveis ou retornáveis, excedentes entregues a uma associação parceira, resíduos da cozinha enviados para um produtor. Publicamos os números trimestralmente. É lento. É exigente. É o que prometemos a nós próprios.',
    manifesto_pullquote:
      'O verdadeiro luxo não é o mármore. É o tempo. Devolvemo-lo, prato a prato.',

    team_eyebrow: 'A equipa',
    team_heading: 'Quatro pessoas por trás de cada caixa.',
    team_sub:
      'Equipa pequena, decisões rápidas, exigência partilhada. Os papéis mudam, o cuidado não.',
    team: [
      {
        name: 'Tomás Ferreira',
        role: 'Co-fundador · Cozinha',
        bio: 'Ex-sous-chef no Belcanto, desenha cada menu e negoceia com os produtores.',
        avatar: 'https://i.pravatar.cc/240?img=12',
      },
      {
        name: 'Mariana Costa',
        role: 'Co-fundadora · Produto',
        bio: 'Constrói a experiência de encomenda, a app e a relação com o cliente. Lê cada resposta.',
        avatar: 'https://i.pravatar.cc/240?img=47',
      },
      {
        name: 'Aïcha Diallo',
        role: 'Chef convidada (rotativa)',
        bio: 'Carta branca todos os meses. Traz uma cozinha, parte com uma história.',
        avatar: 'https://i.pravatar.cc/240?img=32',
      },
      {
        name: 'Manuel Vieira',
        role: 'Chefe de produção',
        bio: 'Conduz os três dias de cozinha, mantém a qualidade constante de quinta a domingo.',
        avatar: 'https://i.pravatar.cc/240?img=68',
      },
    ],

    producers_eyebrow: 'Proveniência',
    producers_heading: 'Cinco parceiros, todos a menos de uma hora.',
    producers_sub:
      'Escolhemos a proximidade quando melhora o sabor. Mudamos quando aparece um produtor melhor. A lista é viva.',
    producers: [
      {
        name: 'Hortelão Bio de Setúbal',
        detail: 'Legumes da época, entrega à quinta de manhã, a 40 km de Lisboa.',
      },
      {
        name: 'Pescaria de Cascais',
        detail: 'Peixe apanhado à noite, desembarcado às 6 h, em cozinha às 9 h.',
      },
      {
        name: 'Padaria do Bairro',
        detail: 'Pão de fermentação natural para buddha bowls e pequenos-almoços.',
      },
      {
        name: 'Talho da Caparica',
        detail: 'Frango com selo, borrego e vaca de pasto, rastreabilidade por lote.',
      },
      {
        name: 'Pomar de Sintra',
        detail: 'Fruta e frutos vermelhos para açaí bowls, colhidos à quarta.',
      },
    ],

    commit_eyebrow: 'Compromisso',
    commit_heading: 'Três compromissos, medidos, publicados a cada trimestre.',
    commit_sub:
      'Não nos escondemos por trás de promessas. Estão aqui os estaleiros: concretos, vivos, nunca acabados.',
    commit_packaging: {
      title: 'Embalagem',
      body: 'Cartão reciclado e selo compostável em 100% das refeições. Recipientes retornáveis em piloto no centro de Lisboa.',
    },
    commit_waste: {
      title: 'Resíduos',
      body: 'Compostagem integral da cozinha, excedentes para uma associação parceira, biomassa para um produtor da Caparica.',
    },
    commit_delivery: {
      title: 'Entrega',
      body: 'Bicicletas-cargo no centro, agrupamento sistemático de rotas, estafetas contratados com equipamento próprio.',
    },

    cta_eyebrow: 'Junta-te',
    cta_heading: 'Queres juntar-te à equipa?',
    cta_body:
      'Estamos a contratar na cozinha, na entrega e no produto. Sem descrições-tipo — conta-nos o que sabes fazer.',
    cta_label: 'jobs@foodly.app',
    cta_email: 'jobs@foodly.app',
  },
};

export function getAboutCopy(locale: string): AboutCopy {
  if (locale === 'en') return dict.en;
  if (locale === 'pt') return dict.pt;
  return dict.fr;
}

export function normalizeLocale(locale: string): Locale {
  if (locale === 'en') return 'en';
  if (locale === 'pt') return 'pt';
  return 'fr';
}
