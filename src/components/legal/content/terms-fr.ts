import type { LegalPageContent } from '../types';

export const termsFr: LegalPageContent = {
  eyebrow: 'Légal',
  title: 'Conditions générales de vente',
  updatedAt: 'Dernière mise à jour : 19 mai 2026',
  intro:
    "Les présentes Conditions générales de vente régissent la relation contractuelle entre Foodly Lda et tout utilisateur qui souscrit à un abonnement de repas livrés à Lisboa, Almada ou Caparica.",
  tocLabel: 'Sommaire',
  alsoSeeLabel: 'Voir aussi',
  disclaimer:
    "Ce modèle de document légal est un draft v1 fourni à titre informatif et devra être validé par un avocat avant publication officielle.",
  sections: [
    {
      id: 'objet',
      title: 'Objet',
      blocks: [
        {
          type: 'paragraph',
          text: "Les présentes Conditions générales de vente (ci-après « CGV ») ont pour objet de définir les modalités selon lesquelles Foodly Lda (ci-après « Foodly ») commercialise un service d'abonnement à des repas préparés et livrés au domicile de ses clients dans la région de Lisboa, Almada et Caparica.",
        },
        {
          type: 'paragraph',
          text: "Toute souscription à un abonnement Foodly emporte acceptation pleine et entière des présentes CGV. Foodly se réserve le droit de modifier ces CGV à tout moment ; la version applicable est celle en vigueur à la date de souscription, sauf modification ultérieure notifiée au client au moins trente (30) jours à l'avance.",
        },
      ],
    },
    {
      id: 'definitions',
      title: 'Définitions',
      blocks: [
        {
          type: 'list',
          items: [
            "« Client » : toute personne physique majeure ayant souscrit à un abonnement Foodly à des fins non professionnelles.",
            "« Abonnement » : formule récurrente (mensuelle ou annuelle) donnant accès à un nombre déterminé de repas livrés chaque lundi.",
            "« Service » : l'ensemble des prestations fournies par Foodly, incluant la sélection hebdomadaire des repas, leur préparation et leur livraison.",
            "« Zone de livraison » : les communes de Lisboa, Almada et Caparica, dans les limites géographiques précisées sur le site.",
            "« Site » : le site web et l'application accessibles à l'adresse foodly.app.",
          ],
        },
      ],
    },
    {
      id: 'acceptation',
      title: 'Acceptation des CGV',
      blocks: [
        {
          type: 'paragraph',
          text: "L'acceptation des présentes CGV est matérialisée par la validation explicite d'une case à cocher lors de la création du compte et lors de la première souscription à un abonnement. Cette acceptation est sans réserve et porte sur l'intégralité des CGV en vigueur à la date de souscription.",
        },
        {
          type: 'paragraph',
          text: "Le Client reconnaît avoir pris connaissance des CGV avant validation de sa commande et déclare disposer de la capacité juridique pour contracter.",
        },
      ],
    },
    {
      id: 'creation-compte',
      title: 'Création de compte',
      blocks: [
        {
          type: 'paragraph',
          text: "L'accès au Service nécessite la création d'un compte personnel. Le Client s'engage à fournir des informations exactes, complètes et à jour, et à les actualiser en cas de modification.",
        },
        {
          type: 'paragraph',
          text: "Le Client est seul responsable de la confidentialité de son mot de passe et de toute activité réalisée depuis son compte. Toute utilisation non autorisée doit être signalée sans délai à hello@foodly.app.",
        },
        {
          type: 'paragraph',
          text: "Foodly se réserve le droit de suspendre ou de clôturer tout compte en cas de manquement aux présentes CGV, notamment en cas d'informations frauduleuses ou de comportement abusif.",
        },
      ],
    },
    {
      id: 'abonnement',
      title: "Souscription à un abonnement",
      blocks: [
        {
          type: 'subheading',
          text: 'Formules disponibles',
        },
        {
          type: 'paragraph',
          text: "Foodly propose deux formules d'abonnement : une formule mensuelle, facturée chaque mois à terme échu, et une formule annuelle, facturée en une seule fois à la souscription et offrant une remise tarifaire.",
        },
        {
          type: 'subheading',
          text: 'Prix et facturation',
        },
        {
          type: 'paragraph',
          text: "Les prix sont indiqués en euros, toutes taxes comprises (TVA portugaise applicable). Ils sont affichés sur la page Tarifs et peuvent être révisés à tout moment, étant entendu que toute modification ne s'applique qu'aux périodes de facturation à venir et fait l'objet d'une notification préalable au moins trente (30) jours avant son entrée en vigueur.",
        },
        {
          type: 'paragraph',
          text: "Le paiement est effectué par carte bancaire via notre prestataire Stripe. Aucune donnée bancaire n'est conservée par Foodly. Le Client autorise Foodly à débiter automatiquement le montant de l'abonnement à chaque échéance.",
        },
        {
          type: 'subheading',
          text: "Périodicité",
        },
        {
          type: 'paragraph',
          text: "La formule mensuelle est facturée tous les trente (30) jours à compter de la souscription. La formule annuelle est facturée tous les trois cent soixante-cinq (365) jours. Le renouvellement est automatique sauf résiliation conforme à l'article 8.",
        },
      ],
    },
    {
      id: 'livraison',
      title: 'Modalités de livraison',
      blocks: [
        {
          type: 'subheading',
          text: 'Zones de livraison',
        },
        {
          type: 'paragraph',
          text: "Foodly livre exclusivement dans les communes de Lisboa, Almada et Caparica. La liste précise des codes postaux desservis est consultable sur la page Tarifs et lors du processus de souscription.",
        },
        {
          type: 'subheading',
          text: 'Créneaux',
        },
        {
          type: 'paragraph',
          text: "Les livraisons ont lieu chaque lundi, dans un créneau de quatre heures choisi par le Client lors de sa souscription. Le Client peut modifier ce créneau pour les livraisons futures depuis son espace personnel, au plus tard le jeudi soir précédant la livraison.",
        },
        {
          type: 'subheading',
          text: 'Absence du client',
        },
        {
          type: 'paragraph',
          text: "En cas d'absence du Client lors de la livraison, le livreur tente une remise en main propre puis, à défaut, dépose la commande dans un emplacement sécurisé désigné par le Client (sas, conciergerie, voisin). Foodly ne pourra être tenue responsable de la dégradation ou de la disparition de la commande après dépôt selon les instructions du Client.",
        },
        {
          type: 'paragraph',
          text: "Aucun avoir ni remboursement ne pourra être réclamé en cas d'absence non signalée au moins quarante-huit (48) heures avant le créneau de livraison.",
        },
      ],
    },
    {
      id: 'retractation',
      title: 'Droit de rétractation',
      blocks: [
        {
          type: 'paragraph',
          text: "Conformément à l'article 17, paragraphe 4, du Décret-loi portugais n.º 24/96 du 19 juillet (et à l'article L221-28 4° du Code de la consommation français pour les clients résidant en France), le droit de rétractation ne s'applique pas aux denrées alimentaires périssables livrées dans le cadre d'un abonnement.",
        },
        {
          type: 'paragraph',
          text: "En revanche, le Client dispose d'un droit de rétractation de quatorze (14) jours sur la souscription à l'abonnement lui-même, à condition qu'aucune livraison n'ait encore été effectuée. Le droit de rétractation s'exerce par email à hello@foodly.app en indiquant le numéro de souscription.",
        },
      ],
    },
    {
      id: 'pause-resiliation',
      title: 'Pause et résiliation',
      blocks: [
        {
          type: 'subheading',
          text: 'Pause',
        },
        {
          type: 'paragraph',
          text: "Le Client peut mettre son abonnement en pause à tout moment depuis son espace personnel, pour une durée minimale d'une semaine et maximale de huit (8) semaines consécutives. La pause prend effet à la prochaine livraison non encore préparée, sous réserve d'être demandée au plus tard le jeudi précédant celle-ci.",
        },
        {
          type: 'subheading',
          text: 'Résiliation par le client',
        },
        {
          type: 'paragraph',
          text: "Le Client peut résilier son abonnement à tout moment depuis son espace personnel, sans frais ni justification. Pour la formule mensuelle, la résiliation prend effet à la fin de la période en cours. Pour la formule annuelle, le Client bénéficie d'un remboursement au prorata des semaines non consommées, déduction faite de la remise tarifaire annuelle.",
        },
        {
          type: 'subheading',
          text: 'Résiliation par Foodly',
        },
        {
          type: 'paragraph',
          text: "Foodly peut résilier de plein droit l'abonnement en cas de manquement grave du Client (impayé, fraude, comportement abusif envers les livreurs), après envoi d'une mise en demeure restée sans effet pendant quinze (15) jours.",
        },
      ],
    },
    {
      id: 'responsabilite',
      title: 'Responsabilité et limites',
      blocks: [
        {
          type: 'paragraph',
          text: "Foodly s'engage à fournir le Service avec diligence et conformément aux règles d'hygiène applicables. Foodly est responsable de la qualité des repas livrés jusqu'à leur remise au Client.",
        },
        {
          type: 'paragraph',
          text: "La responsabilité de Foodly est limitée au montant des sommes effectivement perçues du Client au titre de l'abonnement pendant les douze (12) derniers mois. Foodly ne saurait être tenue responsable des dommages indirects (perte de chance, préjudice commercial, etc.).",
        },
        {
          type: 'paragraph',
          text: "Le Client est responsable de communiquer à Foodly ses allergies et restrictions alimentaires lors de la création de son compte. Foodly ne peut être tenue responsable d'une réaction allergique liée à une omission ou inexactitude des informations fournies par le Client.",
        },
      ],
    },
    {
      id: 'force-majeure',
      title: 'Force majeure',
      blocks: [
        {
          type: 'paragraph',
          text: "Aucune partie ne pourra être tenue responsable d'un manquement à ses obligations résultant d'un cas de force majeure au sens du droit portugais, notamment : intempéries exceptionnelles, grèves de transporteurs, crises sanitaires, pannes d'infrastructures, conflits armés, décisions des autorités publiques.",
        },
        {
          type: 'paragraph',
          text: "En cas de force majeure entraînant une interruption durable du Service, Foodly s'engage à informer les Clients dans les meilleurs délais et à prolonger leur abonnement de la durée de l'interruption ou à rembourser au prorata les sommes versées au titre des livraisons non effectuées.",
        },
      ],
    },
    {
      id: 'donnees-personnelles',
      title: 'Données personnelles',
      blocks: [
        {
          type: 'paragraph',
          text: "Le traitement des données personnelles du Client est régi par notre Politique de confidentialité, qui détaille les finalités, bases légales, durées de conservation et droits des personnes concernées conformément au Règlement (UE) 2016/679 (RGPD) et à la Loi portugaise n.º 58/2019.",
        },
        {
          type: 'paragraph',
          text: "Toute question relative au traitement des données personnelles peut être adressée à notre Délégué à la Protection des Données : dpo@foodly.app.",
        },
      ],
    },
    {
      id: 'droit-applicable',
      title: 'Droit applicable et juridiction',
      blocks: [
        {
          type: 'paragraph',
          text: "Les présentes CGV sont régies par le droit portugais. Les éventuelles versions traduites sont fournies à titre informatif ; en cas de divergence d'interprétation, la version française fait foi.",
        },
        {
          type: 'paragraph',
          text: "Tout litige relatif à l'interprétation ou à l'exécution des présentes CGV relève de la compétence exclusive des tribunaux de la circonscription judiciaire de Lisboa (Portugal), sous réserve des dispositions impératives applicables aux consommateurs.",
        },
        {
          type: 'paragraph',
          text: "Conformément à l'article 18 de la Loi portugaise n.º 144/2015, le Client est informé de la possibilité de recourir à une procédure de médiation à la consommation auprès du Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (CNIACC).",
        },
      ],
    },
  ],
};
