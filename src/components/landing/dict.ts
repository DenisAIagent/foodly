/**
 * Local i18n dictionary for the landing surface.
 *
 * Kept out of `messages/*.json` so the LANDING agent does not collide with
 * other agents working on the same locale bundles. All copy lives here and
 * is consumed via `getCopy(locale)`.
 */

export type Locale = 'fr' | 'en' | 'pt';

export interface LandingCopy {
  // hero
  hero_eyebrow: string;
  hero_title: string;
  hero_sub: string;
  hero_cta_primary: string;
  hero_cta_secondary: string;
  hero_image_alt: string;
  hero_meta_label_1: string;
  hero_meta_value_1: string;
  hero_meta_label_2: string;
  hero_meta_value_2: string;
  hero_meta_label_3: string;
  hero_meta_value_3: string;

  // proof bar
  proof_1: string;
  proof_2: string;
  proof_3: string;
  proof_4: string;

  // how it works
  how_eyebrow: string;
  how_title: string;
  how_sub: string;
  how_step_1_title: string;
  how_step_1_desc: string;
  how_step_2_title: string;
  how_step_2_desc: string;
  how_step_3_title: string;
  how_step_3_desc: string;
  how_step_4_title: string;
  how_step_4_desc: string;

  // menu preview
  menu_eyebrow: string;
  menu_title: string;
  menu_sub: string;
  menu_cta: string;
  menu_kcal: string;
  menu_protein: string;
  menu_regime_high_protein: string;
  menu_regime_veggie: string;
  menu_regime_low_carb: string;
  menu_regime_omega: string;
  menu_regime_classic: string;
  menu_regime_recovery: string;
  menu_dish_1_name: string;
  menu_dish_2_name: string;
  menu_dish_3_name: string;
  menu_dish_4_name: string;
  menu_dish_5_name: string;
  menu_dish_6_name: string;

  // plans
  plans_eyebrow: string;
  plans_title: string;
  plans_sub: string;
  plans_monthly_label: string;
  plans_monthly_price: string;
  plans_monthly_per: string;
  plans_monthly_hint: string;
  plans_monthly_feature_1: string;
  plans_monthly_feature_2: string;
  plans_monthly_feature_3: string;
  plans_annual_label: string;
  plans_annual_price: string;
  plans_annual_per: string;
  plans_annual_hint: string;
  plans_annual_feature_1: string;
  plans_annual_feature_2: string;
  plans_annual_feature_3: string;
  plans_annual_feature_4: string;
  plans_annual_badge: string;
  plans_cta: string;

  // philosophy
  philo_eyebrow: string;
  philo_title: string;
  philo_p1: string;
  philo_p2: string;
  philo_p3: string;
  philo_link: string;
  philo_image_alt: string;
  philo_quote: string;
  philo_quote_attrib: string;

  // testimonials
  testi_eyebrow: string;
  testi_title: string;
  testi_1_quote: string;
  testi_1_name: string;
  testi_1_role: string;
  testi_2_quote: string;
  testi_2_name: string;
  testi_2_role: string;
  testi_3_quote: string;
  testi_3_name: string;
  testi_3_role: string;

  // faq
  faq_eyebrow: string;
  faq_title: string;
  faq_sub: string;
  faq_q1: string;
  faq_a1: string;
  faq_q2: string;
  faq_a2: string;
  faq_q3: string;
  faq_a3: string;
  faq_q4: string;
  faq_a4: string;
  faq_q5: string;
  faq_a5: string;
  faq_cta: string;

  // final cta
  final_eyebrow: string;
  final_title: string;
  final_sub: string;
  final_cta: string;
  final_link: string;
}

const dict: Record<Locale, LandingCopy> = {
  fr: {
    hero_eyebrow: 'Lisbonne · Almada · Caparica',
    hero_title: 'Mange mieux, sans y penser.',
    hero_sub:
      'Dix plats healthy cuisinés près de chez toi, livrés chaque lundi soir, prêts pour toute la semaine.',
    hero_cta_primary: 'Découvrir le menu de la semaine',
    hero_cta_secondary: 'Voir comment ça marche',
    hero_image_alt:
      'Bol nourrissant aux légumes verts, quinoa et saumon préparé par la cuisine Foodly',
    hero_meta_label_1: 'Plats par semaine',
    hero_meta_value_1: '10',
    hero_meta_label_2: 'Minutes pour choisir',
    hero_meta_value_2: '05',
    hero_meta_label_3: 'Conservateurs',
    hero_meta_value_3: '00',

    proof_1: '100% local',
    proof_2: 'Zéro conservateur',
    proof_3: 'Emballage recyclable',
    proof_4: 'Livré chaque lundi',

    how_eyebrow: 'Comment ça marche',
    how_title: 'Quatre gestes, une semaine résolue.',
    how_sub: 'Pensé pour les semaines chargées et les vies sportives.',
    how_step_1_title: 'Tu composes',
    how_step_1_desc:
      'Le jeudi, tu choisis dix plats dans une sélection signée par notre chef. Cinq minutes, pas plus.',
    how_step_2_title: 'On cuisine',
    how_step_2_desc:
      'Vendredi à dimanche, notre équipe prépare tes plats à la main, avec des producteurs portugais.',
    how_step_3_title: 'On livre',
    how_step_3_desc:
      'Lundi soir, ton box arrive devant ta porte, fraîche, prête à se ranger dans le frigo.',
    how_step_4_title: 'Tu manges',
    how_step_4_desc:
      'Toute la semaine, trois minutes au micro-ondes ou à la poêle. Sain. Sans cuisiner.',

    menu_eyebrow: 'Le menu cette semaine',
    menu_title: 'La qualité se voit. Et se goûte.',
    menu_sub:
      'Saisonnier, équilibré, signé par notre chef. Macros affichés, allergènes traçables.',
    menu_cta: 'Voir le menu complet',
    menu_kcal: 'kcal',
    menu_protein: 'g protéines',
    menu_regime_high_protein: 'High protein',
    menu_regime_veggie: 'Veggie',
    menu_regime_low_carb: 'Low carb',
    menu_regime_omega: 'Riche en oméga 3',
    menu_regime_classic: 'Signature',
    menu_regime_recovery: 'Récupération',
    menu_dish_1_name: 'Bol vert, quinoa et saumon mariné',
    menu_dish_2_name: 'Poulet rôti aux herbes, patate douce',
    menu_dish_3_name: 'Buddha bowl pois chiches et tahini',
    menu_dish_4_name: 'Saumon teriyaki, riz noir',
    menu_dish_5_name: 'Curry de légumes, lait de coco',
    menu_dish_6_name: 'Bowl açaí du matin, baies fraîches',

    plans_eyebrow: 'Formules',
    plans_title: 'Choisis ton rythme.',
    plans_sub: 'Pause et résiliation en deux clics. Aucune friction.',
    plans_monthly_label: 'Mensuel',
    plans_monthly_price: '519,60',
    plans_monthly_per: '€ / mois',
    plans_monthly_hint: '120 € la semaine, facturé chaque mois.',
    plans_monthly_feature_1: '10 plats par semaine, livraison comprise',
    plans_monthly_feature_2: 'Pause illimitée, résiliation libre',
    plans_monthly_feature_3: 'Accès complet au menu et aux filtres régimes',
    plans_annual_label: 'Annuel',
    plans_annual_price: '458',
    plans_annual_per: '€ / mois équiv.',
    plans_annual_hint: 'Soit 5 495 € à l’année. Économie de 12%.',
    plans_annual_feature_1: '10 plats par semaine, livraison comprise',
    plans_annual_feature_2: 'Économie 12% vs mensuel',
    plans_annual_feature_3: 'Pause illimitée, ajustement formule libre',
    plans_annual_feature_4: 'Prioritaire sur les nouvelles recettes',
    plans_annual_badge: 'Le plus choisi',
    plans_cta: 'Commencer',

    philo_eyebrow: 'Philosophie',
    philo_title: 'On cuisine comme pour nous-mêmes.',
    philo_p1:
      'Nos légumes viennent d’une coopérative à 40 km de Lisbonne. Notre saumon est sauvage, notre poulet label noir. Si on ne le mangerait pas, on ne le sert pas.',
    philo_p2:
      'Une équipe de trois cuisiniers prépare chaque plat à la main, du vendredi au dimanche. Pas de chaîne, pas de surgelé, pas de conservateurs. C’est plus lent. C’est meilleur.',
    philo_p3:
      'Emballages compostables ou consignés, déchets cuisine donnés à un éleveur partenaire. Pas un argument marketing : un engagement chiffré, publié chaque trimestre.',
    philo_link: 'Lire notre manifeste',
    philo_image_alt: 'Chef Foodly en train de préparer un plat de saison',
    philo_quote: '« Le vrai luxe, c’est de savoir ce qu’on mange. »',
    philo_quote_attrib: 'Tiago, chef de cuisine',

    testi_eyebrow: 'On nous a dit',
    testi_title: 'Trois cents personnes nous font confiance.',
    testi_1_quote:
      'Je gagne deux heures par jour et je sais enfin ce que je mange. Carla m’a recommandé Foodly, je ne reviens pas en arrière.',
    testi_1_name: 'Carla M.',
    testi_1_role: 'Marketing manager, Lisbonne',
    testi_2_quote:
      'Les macros sont propres, les portions costauds, la livraison toujours à l’heure. Pile ce qu’il faut pour suivre sa salle sans cuisiner.',
    testi_2_name: 'João R.',
    testi_2_role: 'Freelance tech, Costa da Caparica',
    testi_3_quote:
      'Goût net, ingrédients reconnaissables, jamais d’ennui. Mon coach a vu la différence en quatre semaines.',
    testi_3_name: 'Sofia A.',
    testi_3_role: 'Athlète, Lisbonne',

    faq_eyebrow: 'Questions fréquentes',
    faq_title: 'Tout ce qu’on nous demande, en clair.',
    faq_sub: 'Si une question manque, l’équipe répond en moins de 4 heures.',
    faq_q1: 'Comment se passe la livraison ?',
    faq_a1:
      'Tous les lundis soir entre 18h et 22h, sur Lisbonne, Almada et Caparica. Tu reçois un créneau d’une heure par SMS le matin même.',
    faq_q2: 'Et si je rate la fenêtre de sélection ?',
    faq_a2:
      'On reconduit ta dernière sélection automatiquement. Tu peux toujours skipper une semaine ou changer en deux clics depuis ton compte.',
    faq_q3: 'Combien de temps les plats se conservent ?',
    faq_a3:
      'Six jours au réfrigérateur, dans leur emballage d’origine. Chaque plat a son étiquette et son guide de réchauffage (micro-ondes, four, poêle).',
    faq_q4: 'Vous proposez des régimes spéciaux ?',
    faq_a4:
      'High protein, veggie, low carb, sans gluten. Tu filtres directement dans l’app. Les allergènes sont indiqués sur chaque fiche plat.',
    faq_q5: 'Je peux mettre en pause ?',
    faq_a5:
      'Oui, en deux clics depuis ton compte, autant de semaines que tu veux. Résiliation libre, sans friction artificielle.',
    faq_cta: 'Voir toutes les questions',

    final_eyebrow: 'Prêt à manger mieux ?',
    final_title: 'Reprends ta semaine en main.',
    final_sub:
      'Pas d’engagement. Première livraison lundi prochain. Pause possible à tout moment.',
    final_cta: 'Commencer mon abonnement',
    final_link: 'Ou voir d’abord le menu de la semaine',
  },
  en: {
    hero_eyebrow: 'Lisbon · Almada · Caparica',
    hero_title: 'Eat better, effortlessly.',
    hero_sub:
      'Ten chef-cooked healthy meals delivered every Monday night, ready for the whole week.',
    hero_cta_primary: 'See this week’s menu',
    hero_cta_secondary: 'See how it works',
    hero_image_alt:
      'Nourishing bowl with greens, quinoa and salmon prepared by the Foodly kitchen',
    hero_meta_label_1: 'Meals per week',
    hero_meta_value_1: '10',
    hero_meta_label_2: 'Minutes to choose',
    hero_meta_value_2: '05',
    hero_meta_label_3: 'Preservatives',
    hero_meta_value_3: '00',

    proof_1: '100% local',
    proof_2: 'Zero preservatives',
    proof_3: 'Recyclable packaging',
    proof_4: 'Delivered every Monday',

    how_eyebrow: 'How it works',
    how_title: 'Four moves, one settled week.',
    how_sub: 'Built for busy weeks and athletic lives.',
    how_step_1_title: 'You compose',
    how_step_1_desc:
      'On Thursday, pick ten dishes from our chef’s selection. Five minutes, no more.',
    how_step_2_title: 'We cook',
    how_step_2_desc:
      'Friday to Sunday, our team cooks by hand, sourced from Portuguese producers.',
    how_step_3_title: 'We deliver',
    how_step_3_desc:
      'Monday evening, your box lands at your door, fresh, fridge-ready.',
    how_step_4_title: 'You eat',
    how_step_4_desc:
      'All week long, three minutes in the microwave or pan. Healthy. Without cooking.',

    menu_eyebrow: 'This week’s menu',
    menu_title: 'Quality you can see. And taste.',
    menu_sub:
      'Seasonal, balanced, chef-signed. Macros listed, allergens traceable.',
    menu_cta: 'See the full menu',
    menu_kcal: 'kcal',
    menu_protein: 'g protein',
    menu_regime_high_protein: 'High protein',
    menu_regime_veggie: 'Veggie',
    menu_regime_low_carb: 'Low carb',
    menu_regime_omega: 'Omega-3 rich',
    menu_regime_classic: 'Signature',
    menu_regime_recovery: 'Recovery',
    menu_dish_1_name: 'Green bowl, quinoa and cured salmon',
    menu_dish_2_name: 'Roast chicken with herbs, sweet potato',
    menu_dish_3_name: 'Chickpea buddha bowl, tahini dressing',
    menu_dish_4_name: 'Teriyaki salmon, black rice',
    menu_dish_5_name: 'Vegetable curry, coconut milk',
    menu_dish_6_name: 'Morning açaí bowl, fresh berries',

    plans_eyebrow: 'Plans',
    plans_title: 'Pick your rhythm.',
    plans_sub: 'Pause and cancel in two clicks. No friction.',
    plans_monthly_label: 'Monthly',
    plans_monthly_price: '519.60',
    plans_monthly_per: '€ / month',
    plans_monthly_hint: '€120 per week, billed monthly.',
    plans_monthly_feature_1: '10 meals weekly, delivery included',
    plans_monthly_feature_2: 'Pause anytime, cancel freely',
    plans_monthly_feature_3: 'Full menu and diet filters access',
    plans_annual_label: 'Annual',
    plans_annual_price: '458',
    plans_annual_per: '€ / month equiv.',
    plans_annual_hint: '€5,495 a year. Save 12%.',
    plans_annual_feature_1: '10 meals weekly, delivery included',
    plans_annual_feature_2: 'Save 12% vs. monthly',
    plans_annual_feature_3: 'Pause anytime, switch plans freely',
    plans_annual_feature_4: 'Priority on new recipes',
    plans_annual_badge: 'Most chosen',
    plans_cta: 'Get started',

    philo_eyebrow: 'Philosophy',
    philo_title: 'We cook the way we eat at home.',
    philo_p1:
      'Our vegetables come from a cooperative 40 km from Lisbon. Our salmon is wild, our chicken label-grade. If we wouldn’t eat it, we won’t serve it.',
    philo_p2:
      'A team of three cooks prepares every dish by hand, Friday through Sunday. No chain, no frozen, no preservatives. Slower. Better.',
    philo_p3:
      'Compostable or returnable packaging, kitchen waste donated to a partner farmer. Not a marketing line: a measured commitment, published every quarter.',
    philo_link: 'Read our manifesto',
    philo_image_alt: 'Foodly chef plating a seasonal dish',
    philo_quote: '“Real luxury is knowing what you eat.”',
    philo_quote_attrib: 'Tiago, head chef',

    testi_eyebrow: 'They told us',
    testi_title: 'Three hundred members already trust us.',
    testi_1_quote:
      'I save two hours a day and I finally know what I eat. Carla put me on Foodly and I’m not going back.',
    testi_1_name: 'Carla M.',
    testi_1_role: 'Marketing manager, Lisbon',
    testi_2_quote:
      'Clean macros, generous portions, delivery always on time. Exactly what I need to keep training without cooking.',
    testi_2_name: 'João R.',
    testi_2_role: 'Freelance dev, Costa da Caparica',
    testi_3_quote:
      'Clean flavor, recognizable ingredients, never boring. My coach saw the change in four weeks.',
    testi_3_name: 'Sofia A.',
    testi_3_role: 'Athlete, Lisbon',

    faq_eyebrow: 'Frequent questions',
    faq_title: 'Everything you asked, in plain language.',
    faq_sub: 'If a question is missing, our team replies in under four hours.',
    faq_q1: 'How does delivery work?',
    faq_a1:
      'Every Monday evening between 6 and 10 PM, across Lisbon, Almada and Caparica. You get a one-hour slot by SMS the morning of.',
    faq_q2: 'What if I miss the selection window?',
    faq_a2:
      'We carry over your last selection automatically. You can always skip a week or change in two clicks from your account.',
    faq_q3: 'How long do the meals keep?',
    faq_a3:
      'Six days refrigerated, in their original packaging. Each meal has its label and reheating guide (microwave, oven, pan).',
    faq_q4: 'Do you offer special diets?',
    faq_a4:
      'High protein, veggie, low carb, gluten-free. Filter directly in the app. Allergens are listed on every dish card.',
    faq_q5: 'Can I pause?',
    faq_a5:
      'Yes, in two clicks from your account, for as many weeks as you want. Free cancellation, no artificial friction.',
    faq_cta: 'See every question',

    final_eyebrow: 'Ready to eat better?',
    final_title: 'Take your week back.',
    final_sub:
      'No commitment. First delivery next Monday. Pause anytime.',
    final_cta: 'Start my subscription',
    final_link: 'Or see this week’s menu first',
  },
  pt: {
    hero_eyebrow: 'Lisboa · Almada · Caparica',
    hero_title: 'Coma melhor, sem complicar.',
    hero_sub:
      'Dez refeições saudáveis cozinhadas perto de si, entregues à segunda-feira, prontas para a semana toda.',
    hero_cta_primary: 'Ver o menu da semana',
    hero_cta_secondary: 'Ver como funciona',
    hero_image_alt:
      'Tigela nutritiva com vegetais, quinoa e salmão preparada pela cozinha Foodly',
    hero_meta_label_1: 'Refeições por semana',
    hero_meta_value_1: '10',
    hero_meta_label_2: 'Minutos para escolher',
    hero_meta_value_2: '05',
    hero_meta_label_3: 'Conservantes',
    hero_meta_value_3: '00',

    proof_1: '100% local',
    proof_2: 'Zero conservantes',
    proof_3: 'Embalagem reciclável',
    proof_4: 'Entregue à segunda',

    how_eyebrow: 'Como funciona',
    how_title: 'Quatro gestos, uma semana resolvida.',
    how_sub: 'Pensado para semanas cheias e vidas activas.',
    how_step_1_title: 'Escolhes',
    how_step_1_desc:
      'À quinta-feira, escolhes dez pratos de uma selecção assinada pelo nosso chef. Cinco minutos, mais nada.',
    how_step_2_title: 'Cozinhamos',
    how_step_2_desc:
      'De sexta a domingo, a equipa prepara tudo à mão, com produtores portugueses.',
    how_step_3_title: 'Entregamos',
    how_step_3_desc:
      'Segunda-feira à noite, a tua caixa chega à porta, fresca, pronta para o frigorífico.',
    how_step_4_title: 'Comes',
    how_step_4_desc:
      'A semana toda, três minutos no microondas ou na frigideira. Saudável. Sem cozinhar.',

    menu_eyebrow: 'Menu desta semana',
    menu_title: 'A qualidade vê-se. E sente-se.',
    menu_sub:
      'Sazonal, equilibrado, assinado pelo chef. Macros visíveis, alérgenos rastreáveis.',
    menu_cta: 'Ver o menu completo',
    menu_kcal: 'kcal',
    menu_protein: 'g proteína',
    menu_regime_high_protein: 'Alta proteína',
    menu_regime_veggie: 'Vegetariano',
    menu_regime_low_carb: 'Low carb',
    menu_regime_omega: 'Rico em ómega 3',
    menu_regime_classic: 'Assinatura',
    menu_regime_recovery: 'Recuperação',
    menu_dish_1_name: 'Tigela verde, quinoa e salmão curado',
    menu_dish_2_name: 'Frango assado com ervas, batata-doce',
    menu_dish_3_name: 'Buddha bowl de grão e tahini',
    menu_dish_4_name: 'Salmão teriyaki, arroz preto',
    menu_dish_5_name: 'Caril de vegetais, leite de coco',
    menu_dish_6_name: 'Açaí bowl matinal, frutos vermelhos',

    plans_eyebrow: 'Planos',
    plans_title: 'Escolhe o teu ritmo.',
    plans_sub: 'Pausa e cancelamento em dois cliques. Sem fricção.',
    plans_monthly_label: 'Mensal',
    plans_monthly_price: '519,60',
    plans_monthly_per: '€ / mês',
    plans_monthly_hint: '120 € por semana, facturado ao mês.',
    plans_monthly_feature_1: '10 refeições por semana, entrega incluída',
    plans_monthly_feature_2: 'Pausa ilimitada, cancelamento livre',
    plans_monthly_feature_3: 'Acesso completo ao menu e aos filtros',
    plans_annual_label: 'Anual',
    plans_annual_price: '458',
    plans_annual_per: '€ / mês equiv.',
    plans_annual_hint: '5 495 € ao ano. Poupa 12%.',
    plans_annual_feature_1: '10 refeições por semana, entrega incluída',
    plans_annual_feature_2: 'Poupa 12% vs. mensal',
    plans_annual_feature_3: 'Pausa ilimitada, troca de plano livre',
    plans_annual_feature_4: 'Prioridade nas novas receitas',
    plans_annual_badge: 'O mais escolhido',
    plans_cta: 'Começar',

    philo_eyebrow: 'Filosofia',
    philo_title: 'Cozinhamos como em casa.',
    philo_p1:
      'Os vegetais vêm de uma cooperativa a 40 km de Lisboa. O salmão é selvagem, o frango é de selo de qualidade. Se nós não comêssemos, não servíamos.',
    philo_p2:
      'Três cozinheiros preparam cada prato à mão, de sexta a domingo. Sem linha de produção, sem congelados, sem conservantes. Mais lento. Melhor.',
    philo_p3:
      'Embalagens compostáveis ou retornáveis, resíduos doados a um produtor parceiro. Não é marketing: é um compromisso medido, publicado cada trimestre.',
    philo_link: 'Ler o nosso manifesto',
    philo_image_alt: 'Chef Foodly a empratar um prato sazonal',
    philo_quote: '«O verdadeiro luxo é saber o que se come.»',
    philo_quote_attrib: 'Tiago, chef de cozinha',

    testi_eyebrow: 'Eles disseram',
    testi_title: 'Trezentas pessoas já confiam em nós.',
    testi_1_quote:
      'Poupo duas horas por dia e finalmente sei o que como. Foi a Carla que me falou da Foodly e não volto atrás.',
    testi_1_name: 'Carla M.',
    testi_1_role: 'Marketing manager, Lisboa',
    testi_2_quote:
      'Macros limpos, doses generosas, entrega sempre a horas. É o que eu preciso para treinar sem cozinhar.',
    testi_2_name: 'João R.',
    testi_2_role: 'Freelancer tech, Costa da Caparica',
    testi_3_quote:
      'Sabor limpo, ingredientes reconhecíveis, nunca aborrecido. O meu coach viu a diferença em quatro semanas.',
    testi_3_name: 'Sofia A.',
    testi_3_role: 'Atleta, Lisboa',

    faq_eyebrow: 'Perguntas frequentes',
    faq_title: 'Tudo o que nos perguntam, em claro.',
    faq_sub: 'Se faltar uma pergunta, a equipa responde em menos de 4 horas.',
    faq_q1: 'Como funciona a entrega?',
    faq_a1:
      'Todas as segundas à noite, entre as 18h e as 22h, em Lisboa, Almada e Caparica. Recebes uma janela de uma hora por SMS na manhã do dia.',
    faq_q2: 'E se perder a janela de selecção?',
    faq_a2:
      'Repetimos a tua última selecção automaticamente. Podes sempre saltar uma semana ou alterar em dois cliques na tua conta.',
    faq_q3: 'Quanto tempo se conservam os pratos?',
    faq_a3:
      'Seis dias no frigorífico, na embalagem original. Cada prato tem etiqueta e guia de aquecimento (microondas, forno, frigideira).',
    faq_q4: 'Oferecem regimes especiais?',
    faq_a4:
      'Alta proteína, vegetariano, low carb, sem glúten. Filtras directamente na app. Alérgenos indicados em cada ficha.',
    faq_q5: 'Posso pausar?',
    faq_a5:
      'Sim, em dois cliques na tua conta, quantas semanas quiseres. Cancelamento livre, sem fricção artificial.',
    faq_cta: 'Ver todas as perguntas',

    final_eyebrow: 'Pronto para comer melhor?',
    final_title: 'Recupera a tua semana.',
    final_sub:
      'Sem compromisso. Primeira entrega na próxima segunda. Pausa a qualquer momento.',
    final_cta: 'Começar a minha subscrição',
    final_link: 'Ou ver primeiro o menu da semana',
  },
};

export function getCopy(locale: string): LandingCopy {
  if (locale === 'en') {
    return dict.en;
  }
  if (locale === 'pt') {
    return dict.pt;
  }
  return dict.fr;
}

export function normalizeLocale(locale: string): Locale {
  if (locale === 'en') return 'en';
  if (locale === 'pt') return 'pt';
  return 'fr';
}
