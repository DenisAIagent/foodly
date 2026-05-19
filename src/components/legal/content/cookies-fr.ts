import type { LegalPageContent } from '../types';

export const cookiesFr: LegalPageContent = {
  eyebrow: 'Légal',
  title: 'Politique cookies',
  updatedAt: 'Dernière mise à jour : 19 mai 2026',
  intro:
    "Cette politique précise quels cookies sont déposés sur votre terminal lorsque vous utilisez le site Foodly, et comment exercer votre choix conformément à la Loi portugaise n.º 41/2004 transposant la directive ePrivacy et au RGPD.",
  tocLabel: 'Sommaire',
  alsoSeeLabel: 'Voir aussi',
  disclaimer:
    "Ce modèle de document légal est un draft v1 fourni à titre informatif et devra être validé par un avocat avant publication officielle.",
  sections: [
    {
      id: 'definition',
      title: "Qu'est-ce qu'un cookie ?",
      blocks: [
        {
          type: 'paragraph',
          text: "Un cookie est un petit fichier texte déposé par un site web sur votre navigateur. Il permet au site de mémoriser des informations à votre sujet (préférences, état de session, choix de langue) lors de votre prochaine visite.",
        },
        {
          type: 'paragraph',
          text: "Certains cookies sont strictement nécessaires au bon fonctionnement du site et ne requièrent pas votre consentement. D'autres servent à mesurer l'audience ou à proposer des fonctionnalités optionnelles ; ces derniers ne sont déposés qu'après votre consentement explicite.",
        },
      ],
    },
    {
      id: 'liste-cookies',
      title: 'Les cookies utilisés par Foodly',
      blocks: [
        {
          type: 'paragraph',
          text: "La liste ci-dessous récapitule tous les cookies que Foodly est susceptible de déposer.",
        },
        {
          type: 'table',
          headers: ['Nom', 'Finalité', 'Durée', 'Catégorie'],
          rows: [
            [
              'next-intl-locale',
              'Mémoriser votre préférence de langue (FR, EN, PT)',
              '12 mois',
              'Nécessaire',
            ],
            [
              'foodly-consent',
              'Mémoriser votre choix concernant le bandeau cookies',
              '6 mois',
              'Nécessaire',
            ],
            [
              'plausible_ignore',
              "Exclure votre navigation des statistiques agrégées (opt-out)",
              'Persistant',
              'Analytics',
            ],
            [
              'ph_*',
              "Mesure d'audience produit via PostHog (anonymisée)",
              '12 mois',
              'Analytics',
            ],
          ],
        },
      ],
    },
    {
      id: 'gestion',
      title: 'Comment gérer mes cookies ?',
      blocks: [
        {
          type: 'paragraph',
          text: "À tout moment, vous pouvez modifier vos choix en cliquant sur le lien « Gérer mes préférences » accessible depuis le pied de page : cela rouvrira la bannière de consentement et vous permettra d'activer ou de désactiver chaque catégorie.",
        },
        {
          type: 'paragraph',
          text: "Vous pouvez également configurer votre navigateur pour refuser tout ou partie des cookies. La plupart des navigateurs permettent un blocage global, par site ou par catégorie. Notez qu'un refus complet peut limiter certaines fonctionnalités du site.",
        },
        {
          type: 'list',
          items: [
            "Chrome : Paramètres → Confidentialité et sécurité → Cookies.",
            "Firefox : Paramètres → Vie privée et sécurité → Cookies et données de sites.",
            "Safari : Préférences → Confidentialité.",
            "Edge : Paramètres → Cookies et autorisations de site.",
          ],
        },
      ],
    },
    {
      id: 'cookies-tiers',
      title: 'Cookies tiers',
      blocks: [
        {
          type: 'paragraph',
          text: "Lors du processus de paiement, notre prestataire Stripe peut déposer ses propres cookies sur votre terminal afin d'assurer la sécurité de la transaction et de prévenir la fraude. Ces cookies sont gérés directement par Stripe, qui en est responsable.",
        },
        {
          type: 'paragraph',
          text: "Pour plus d'informations, consultez la politique de confidentialité de Stripe : stripe.com/privacy.",
        },
      ],
    },
    {
      id: 'conformite',
      title: 'Conformité Lei 41/2004 et RGPD',
      blocks: [
        {
          type: 'paragraph',
          text: "Foodly applique strictement les exigences de la Loi portugaise n.º 41/2004 (transposition de la directive ePrivacy) et du RGPD :",
        },
        {
          type: 'list',
          items: [
            "Aucun cookie non essentiel n'est déposé avant votre consentement.",
            "Le consentement est libre, éclairé, spécifique et univoque (case décochée par défaut).",
            "Refuser est aussi simple qu'accepter (un seul clic).",
            "Vous pouvez modifier ou retirer votre choix à tout moment.",
            "La durée de conservation du consentement est limitée à six (6) mois.",
          ],
        },
        {
          type: 'paragraph',
          text: "Pour toute question relative à cette politique, écrivez à dpo@foodly.app.",
        },
      ],
    },
  ],
};
