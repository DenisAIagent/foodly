import type { LegalPageContent } from '../types';

export const mentionsPt: LegalPageContent = {
  eyebrow: 'Legal',
  title: 'Avisos legais',
  updatedAt: 'Última atualização: 19 de maio de 2026',
  intro:
    'Esta página reúne o conjunto dos avisos legais obrigatórios relativos à edição e ao alojamento do site Foodly, em conformidade com a legislação portuguesa e europeia.',
  tocLabel: 'Índice',
  alsoSeeLabel: 'Ver também',
  disclaimer:
    'Este modelo de documento legal é um rascunho v1 fornecido a título informativo e deverá ser validado por um advogado antes da publicação oficial.',
  sections: [
    {
      id: 'editor',
      title: 'Editor do site',
      blocks: [
        {
          type: 'paragraph',
          text: 'O site foodly.app é editado por:',
        },
        {
          type: 'list',
          items: [
            'Designação social: Foodly Lda',
            'Forma jurídica: sociedade por quotas',
            'Capital social: 10 000 €',
            'NIPC: 5XXXXXXXX',
            'Sede social: Rua da Boavista 123, 1200-066 Lisboa, Portugal',
            'Telefone: +351 91 234 5678',
            'Email: hello@foodly.app',
            'Inscrição: Conservatória do Registo Comercial de Lisboa',
          ],
        },
      ],
    },
    {
      id: 'diretor',
      title: 'Diretor de publicação',
      blocks: [
        {
          type: 'paragraph',
          text: 'O diretor de publicação do site é o gerente da Foodly Lda, contactável em hello@foodly.app para qualquer questão editorial relativa ao site.',
        },
      ],
    },
    {
      id: 'alojamento',
      title: 'Alojamento',
      blocks: [
        {
          type: 'paragraph',
          text: 'O site é alojado por:',
        },
        {
          type: 'list',
          items: [
            'Vercel Inc.',
            'Morada: 340 S Lemon Ave #4133, Walnut, CA 91789, Estados Unidos',
            'Website: vercel.com',
          ],
        },
      ],
    },
    {
      id: 'conceao',
      title: 'Conceção e desenvolvimento',
      blocks: [
        {
          type: 'paragraph',
          text: 'A conceção, o design e o desenvolvimento do site são assegurados internamente pelas equipas da Foodly Lda. Qualquer observação relativa ao funcionamento do site pode ser enviada para hello@foodly.app.',
        },
      ],
    },
    {
      id: 'propriedade-intelectual',
      title: 'Propriedade intelectual',
      blocks: [
        {
          type: 'paragraph',
          text: 'O conjunto dos elementos do site (logótipo, marca « Foodly », textos, fotografias, vídeos, ilustrações, paginação, base de dados) está protegido pelas leis portuguesas e internacionais relativas à propriedade intelectual.',
        },
        {
          type: 'paragraph',
          text: 'Qualquer reprodução, representação, modificação, publicação ou exploração, parcial ou total, dos conteúdos do site, por qualquer meio que seja, sem autorização expressa e prévia da Foodly Lda, é estritamente proibida e constituiria uma contrafação punida pelos artigos 195.º e seguintes do Código do Direito de Autor e dos Direitos Conexos.',
        },
        {
          type: 'paragraph',
          text: 'As marcas e logótipos de terceiros eventualmente reproduzidos no site (Stripe, etc.) continuam a ser propriedade dos seus respetivos detentores.',
        },
      ],
    },
    {
      id: 'creditos-fotos',
      title: 'Créditos das fotos',
      blocks: [
        {
          type: 'paragraph',
          text: 'Algumas fotografias utilizadas no site provêm da fototeca Unsplash, sob licença que permite uso comercial. Agradecemos calorosamente aos fotógrafos contribuidores.',
        },
        {
          type: 'paragraph',
          text: 'As fotografias de pratos e de bastidores são, salvo menção em contrário, produções originais da Foodly Lda. Qualquer reprodução está sujeita a autorização prévia.',
        },
      ],
    },
  ],
};
