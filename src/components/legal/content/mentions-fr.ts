import type { LegalPageContent } from '../types';

export const mentionsFr: LegalPageContent = {
  eyebrow: 'Légal',
  title: 'Mentions légales',
  updatedAt: 'Dernière mise à jour : 19 mai 2026',
  intro:
    "Cette page rassemble l'ensemble des mentions légales obligatoires relatives à l'édition et à l'hébergement du site Foodly, conformément à la législation portugaise et européenne.",
  tocLabel: 'Sommaire',
  alsoSeeLabel: 'Voir aussi',
  disclaimer:
    "Ce modèle de document légal est un draft v1 fourni à titre informatif et devra être validé par un avocat avant publication officielle.",
  sections: [
    {
      id: 'editeur',
      title: 'Éditeur du site',
      blocks: [
        {
          type: 'paragraph',
          text: 'Le site foodly.app est édité par :',
        },
        {
          type: 'list',
          items: [
            "Raison sociale : Foodly Lda",
            "Forme juridique : sociedade por quotas (équivalent SARL portugaise)",
            "Capital social : 10 000 €",
            "NIPC : 5XXXXXXXX",
            "Siège social : Rua da Boavista 123, 1200-066 Lisboa, Portugal",
            "Téléphone : +351 91 234 5678",
            "Email : hello@foodly.app",
            "Inscription : Conservatória do Registo Comercial de Lisboa",
          ],
        },
      ],
    },
    {
      id: 'directeur',
      title: 'Directeur de la publication',
      blocks: [
        {
          type: 'paragraph',
          text: "Le directeur de la publication du site est le gérant de Foodly Lda, joignable à l'adresse hello@foodly.app pour toute question éditoriale relative au site.",
        },
      ],
    },
    {
      id: 'hebergeur',
      title: 'Hébergeur',
      blocks: [
        {
          type: 'paragraph',
          text: "Le site est hébergé par :",
        },
        {
          type: 'list',
          items: [
            "Vercel Inc.",
            "Adresse : 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis",
            "Site web : vercel.com",
          ],
        },
      ],
    },
    {
      id: 'conception',
      title: 'Conception et développement',
      blocks: [
        {
          type: 'paragraph',
          text: "La conception, le design et le développement du site sont assurés en interne par les équipes de Foodly Lda. Toute remarque relative au fonctionnement du site peut être adressée à hello@foodly.app.",
        },
      ],
    },
    {
      id: 'propriete-intellectuelle',
      title: 'Propriété intellectuelle',
      blocks: [
        {
          type: 'paragraph',
          text: "L'ensemble des éléments du site (logo, marque « Foodly », textes, photographies, vidéos, illustrations, mise en page, base de données) est protégé par les lois portugaises et internationales relatives à la propriété intellectuelle.",
        },
        {
          type: 'paragraph',
          text: "Toute reproduction, représentation, modification, publication ou exploitation, partielle ou totale, des contenus du site, par quelque procédé que ce soit, sans autorisation expresse et préalable de Foodly Lda, est strictement interdite et constituerait une contrefaçon sanctionnée par les articles 195 et suivants du Código do Direito de Autor e dos Direitos Conexos.",
        },
        {
          type: 'paragraph',
          text: "Les marques et logos tiers éventuellement reproduits sur le site (Stripe, etc.) restent la propriété de leurs détenteurs respectifs.",
        },
      ],
    },
    {
      id: 'credits',
      title: 'Crédits photos',
      blocks: [
        {
          type: 'paragraph',
          text: "Certaines photographies utilisées sur le site proviennent de la photothèque Unsplash, sous licence permettant un usage commercial. Nous remercions chaleureusement les photographes contributeurs.",
        },
        {
          type: 'paragraph',
          text: "Les photographies de plats et de coulisses sont, sauf mention contraire, des productions originales de Foodly Lda. Toute reproduction est soumise à autorisation préalable.",
        },
      ],
    },
  ],
};
