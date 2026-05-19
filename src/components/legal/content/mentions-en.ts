import type { LegalPageContent } from '../types';

export const mentionsEn: LegalPageContent = {
  eyebrow: 'Legal',
  title: 'Legal notice',
  updatedAt: 'Last updated: 19 May 2026',
  intro:
    "This page lists all the mandatory legal notices relating to the publication and hosting of the Foodly website, in accordance with Portuguese and European law.",
  tocLabel: 'Contents',
  alsoSeeLabel: 'See also',
  disclaimer:
    'This legal document is a v1 draft provided for informational purposes and must be reviewed by a lawyer before official publication.',
  sections: [
    {
      id: 'publisher',
      title: 'Publisher',
      blocks: [
        {
          type: 'paragraph',
          text: 'The foodly.app website is published by:',
        },
        {
          type: 'list',
          items: [
            "Company name: Foodly Lda",
            "Legal form: sociedade por quotas (Portuguese limited liability company)",
            "Share capital: €10,000",
            "NIPC: 5XXXXXXXX",
            "Registered office: Rua da Boavista 123, 1200-066 Lisboa, Portugal",
            "Phone: +351 91 234 5678",
            "Email: hello@foodly.app",
            "Registration: Conservatória do Registo Comercial de Lisboa",
          ],
        },
      ],
    },
    {
      id: 'director',
      title: 'Publication director',
      blocks: [
        {
          type: 'paragraph',
          text: 'The publication director of the site is the manager of Foodly Lda, reachable at hello@foodly.app for any editorial question relating to the site.',
        },
      ],
    },
    {
      id: 'host',
      title: 'Hosting provider',
      blocks: [
        {
          type: 'paragraph',
          text: 'The site is hosted by:',
        },
        {
          type: 'list',
          items: [
            "Vercel Inc.",
            "Address: 340 S Lemon Ave #4133, Walnut, CA 91789, United States",
            "Website: vercel.com",
          ],
        },
      ],
    },
    {
      id: 'design',
      title: 'Design and development',
      blocks: [
        {
          type: 'paragraph',
          text: "The site's design and development are carried out in-house by the teams at Foodly Lda. Any comment regarding the operation of the site can be sent to hello@foodly.app.",
        },
      ],
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual property',
      blocks: [
        {
          type: 'paragraph',
          text: "All elements of the site (logo, « Foodly » brand, texts, photographs, videos, illustrations, layout, database) are protected by Portuguese and international laws on intellectual property.",
        },
        {
          type: 'paragraph',
          text: "Any reproduction, representation, modification, publication or exploitation, in whole or in part, of the contents of the site, by any means whatsoever, without the express prior authorisation of Foodly Lda, is strictly forbidden and would constitute an infringement punishable under articles 195 et seq. of the Portuguese Código do Direito de Autor e dos Direitos Conexos.",
        },
        {
          type: 'paragraph',
          text: 'Third-party trademarks and logos that may be reproduced on the site (Stripe, etc.) remain the property of their respective holders.',
        },
      ],
    },
    {
      id: 'photo-credits',
      title: 'Photo credits',
      blocks: [
        {
          type: 'paragraph',
          text: 'Some photographs used on the site come from the Unsplash photo library, under a licence allowing commercial use. We warmly thank the contributing photographers.',
        },
        {
          type: 'paragraph',
          text: 'Photographs of dishes and behind-the-scenes content are, unless otherwise stated, original productions by Foodly Lda. Any reproduction is subject to prior authorisation.',
        },
      ],
    },
  ],
};
