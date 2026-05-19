import type { LegalPageContent } from '../types';

export const privacyFr: LegalPageContent = {
  eyebrow: 'Légal',
  title: 'Politique de confidentialité',
  updatedAt: 'Dernière mise à jour : 19 mai 2026',
  intro:
    "Foodly est attaché au respect de votre vie privée. Cette politique explique quelles données nous collectons, pourquoi, combien de temps nous les conservons, et comment exercer vos droits — conformément au RGPD et à la Loi portugaise n.º 58/2019.",
  tocLabel: 'Sommaire',
  alsoSeeLabel: 'Voir aussi',
  disclaimer:
    "Ce modèle de document légal est un draft v1 fourni à titre informatif et devra être validé par un avocat avant publication officielle.",
  sections: [
    {
      id: 'responsable',
      title: 'Identité du responsable de traitement',
      blocks: [
        {
          type: 'paragraph',
          text: "Le responsable du traitement des données personnelles collectées via le site et l'application Foodly est :",
        },
        {
          type: 'list',
          items: [
            "Foodly Lda, société par actions à responsabilité limitée de droit portugais",
            "NIPC : 5XXXXXXXX",
            "Siège social : Rua da Boavista 123, 1200-066 Lisboa, Portugal",
            "Email : hello@foodly.app",
          ],
        },
        {
          type: 'paragraph',
          text: "Foodly a désigné un Délégué à la Protection des Données (DPO) joignable à l'adresse dpo@foodly.app pour toute question relative à la protection de vos données personnelles.",
        },
      ],
    },
    {
      id: 'donnees-collectees',
      title: 'Données collectées',
      blocks: [
        {
          type: 'paragraph',
          text: "Foodly collecte uniquement les données strictement nécessaires à la fourniture du Service. Aucune donnée n'est collectée à votre insu.",
        },
        {
          type: 'subheading',
          text: 'Données fournies directement',
        },
        {
          type: 'list',
          items: [
            "Identité : prénom, nom, date de naissance (si renseignée).",
            "Coordonnées : adresse email, numéro de téléphone, adresse de livraison.",
            "Préférences alimentaires : régimes (omnivore, végétarien, etc.), allergènes déclarés.",
            "Données de paiement : traitées exclusivement par notre prestataire Stripe ; Foodly ne stocke jamais votre numéro de carte.",
          ],
        },
        {
          type: 'subheading',
          text: 'Données collectées automatiquement',
        },
        {
          type: 'list',
          items: [
            "Données techniques : adresse IP, type de navigateur, langue, fuseau horaire.",
            "Données d'usage : pages visitées, durée des sessions, actions effectuées (Plausible, PostHog si vous y avez consenti).",
            "Cookies : voir notre Politique cookies.",
          ],
        },
      ],
    },
    {
      id: 'finalites',
      title: 'Finalités et bases légales',
      blocks: [
        {
          type: 'paragraph',
          text: "Chaque traitement de données repose sur une finalité explicite et une base légale conforme au RGPD (article 6).",
        },
        {
          type: 'list',
          items: [
            "Exécution du contrat (art. 6.1.b) : gestion du compte, traitement des commandes, livraison, facturation, support client.",
            "Obligation légale (art. 6.1.c) : conservation des factures (art. 123 du Código do IVA), réponse aux demandes des autorités.",
            "Intérêt légitime (art. 6.1.f) : sécurité du Site, prévention de la fraude, amélioration du Service via des analyses agrégées.",
            "Consentement (art. 6.1.a) : envoi de communications marketing, cookies analytics non essentiels, géolocalisation précise (le cas échéant). Le consentement peut être retiré à tout moment.",
          ],
        },
      ],
    },
    {
      id: 'destinataires',
      title: 'Destinataires',
      blocks: [
        {
          type: 'paragraph',
          text: "Vos données ne sont ni vendues ni louées. Elles sont transmises uniquement aux destinataires suivants, dans le cadre strict de leurs missions :",
        },
        {
          type: 'list',
          items: [
            "Stripe Payments Europe, Ltd. (Irlande) — traitement des paiements et lutte contre la fraude.",
            "Resend, Inc. (États-Unis) — envoi des emails transactionnels (confirmation de commande, livraison, etc.).",
            "Prestataire logistique partenaire — livraison à votre adresse, communication des seules données nécessaires (nom, téléphone, adresse, créneau).",
            "Plausible Analytics (Allemagne) et PostHog (États-Unis) — mesure d'audience anonymisée, uniquement en cas de consentement.",
            "Vercel Inc. (États-Unis) — hébergement du site, accès strictement technique.",
          ],
        },
      ],
    },
    {
      id: 'transferts',
      title: 'Transferts hors Union européenne',
      blocks: [
        {
          type: 'paragraph',
          text: "Certains de nos prestataires (Resend, PostHog, Vercel) sont basés aux États-Unis. Les transferts vers ces prestataires sont encadrés par :",
        },
        {
          type: 'list',
          items: [
            "Le Data Privacy Framework UE–États-Unis, lorsque le prestataire y est certifié.",
            "Les clauses contractuelles types (CCT) adoptées par la Commission européenne.",
            "Des mesures techniques supplémentaires : chiffrement en transit (TLS), chiffrement au repos, pseudonymisation lorsque c'est possible.",
          ],
        },
        {
          type: 'paragraph',
          text: "Vous pouvez obtenir une copie de ces garanties en écrivant à dpo@foodly.app.",
        },
      ],
    },
    {
      id: 'duree-conservation',
      title: 'Durées de conservation',
      blocks: [
        {
          type: 'list',
          items: [
            "Compte actif : pendant toute la durée de votre abonnement et trois (3) ans après votre dernière interaction.",
            "Données comptables (factures, paiements) : dix (10) ans après l'exercice comptable concerné, conformément à la législation portugaise.",
            "Données techniques (logs) : douze (12) mois maximum.",
            "Données marketing (consentement) : trois (3) ans à compter du dernier contact ou jusqu'au retrait du consentement.",
            "Données issues des cookies : voir la Politique cookies.",
          ],
        },
        {
          type: 'paragraph',
          text: "À l'issue de ces durées, les données sont supprimées ou anonymisées de manière irréversible.",
        },
      ],
    },
    {
      id: 'droits',
      title: 'Vos droits',
      blocks: [
        {
          type: 'paragraph',
          text: "Conformément aux articles 15 à 22 du RGPD, vous disposez des droits suivants :",
        },
        {
          type: 'list',
          items: [
            "Droit d'accès : obtenir une copie des données vous concernant.",
            "Droit de rectification : corriger des données inexactes ou incomplètes.",
            "Droit à l'effacement : demander la suppression de vos données, sous réserve des obligations légales de conservation.",
            "Droit d'opposition : vous opposer au traitement fondé sur l'intérêt légitime ou à des fins de prospection.",
            "Droit à la portabilité : recevoir vos données dans un format structuré, couramment utilisé et lisible par machine.",
            "Droit à la limitation : demander la suspension du traitement dans certains cas.",
            "Droit de retirer votre consentement à tout moment, sans affecter la licéité des traitements antérieurs.",
          ],
        },
        {
          type: 'paragraph',
          text: "Pour exercer ces droits, écrivez à dpo@foodly.app en précisant votre demande et en joignant une copie d'une pièce d'identité (en cas de doute raisonnable sur votre identité). Une réponse vous sera apportée dans un délai d'un (1) mois.",
        },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      blocks: [
        {
          type: 'paragraph',
          text: "L'utilisation des cookies sur le Site est encadrée par notre Politique cookies, qui détaille la liste des cookies déposés, leur finalité, leur durée et les modalités d'exercice de votre choix.",
        },
      ],
    },
    {
      id: 'reclamations',
      title: 'Réclamations',
      blocks: [
        {
          type: 'paragraph',
          text: "Si vous estimez que le traitement de vos données ne respecte pas la réglementation, vous avez le droit d'introduire une réclamation auprès de l'autorité de contrôle compétente :",
        },
        {
          type: 'list',
          items: [
            "Portugal : Comissão Nacional de Proteção de Dados (CNPD) — Av. D. Carlos I, 134, 1.º, 1200-651 Lisboa — www.cnpd.pt.",
            "France : Commission nationale de l'informatique et des libertés (CNIL) — 3 place de Fontenoy, 75007 Paris — www.cnil.fr.",
            "Autres États membres : autorité de contrôle nationale compétente.",
          ],
        },
        {
          type: 'paragraph',
          text: "Nous vous invitons toutefois à nous contacter en premier lieu à dpo@foodly.app afin de tenter de résoudre toute difficulté à l'amiable.",
        },
      ],
    },
  ],
};
