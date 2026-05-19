import type { LegalPageContent } from '../types';

export const cookiesPt: LegalPageContent = {
  eyebrow: 'Legal',
  title: 'Política de cookies',
  updatedAt: 'Última atualização: 19 de maio de 2026',
  intro:
    'Esta política indica quais os cookies depositados no seu dispositivo quando utiliza o site Foodly, e como exercer a sua escolha em conformidade com a Lei n.º 41/2004 (que transpõe a diretiva ePrivacy) e o RGPD.',
  tocLabel: 'Índice',
  alsoSeeLabel: 'Ver também',
  disclaimer:
    'Este modelo de documento legal é um rascunho v1 fornecido a título informativo e deverá ser validado por um advogado antes da publicação oficial.',
  sections: [
    {
      id: 'definicao',
      title: 'O que é um cookie?',
      blocks: [
        {
          type: 'paragraph',
          text: 'Um cookie é um pequeno ficheiro de texto depositado por um site no seu navegador. Permite ao site memorizar informações sobre si (preferências, estado de sessão, idioma) na sua próxima visita.',
        },
        {
          type: 'paragraph',
          text: 'Alguns cookies são estritamente necessários ao bom funcionamento do site e não requerem o seu consentimento. Outros servem para medir audiência ou oferecer funcionalidades opcionais; estes últimos só são depositados após o seu consentimento explícito.',
        },
      ],
    },
    {
      id: 'lista-cookies',
      title: 'Os cookies utilizados pela Foodly',
      blocks: [
        {
          type: 'paragraph',
          text: 'A lista abaixo resume todos os cookies que a Foodly pode depositar.',
        },
        {
          type: 'table',
          headers: ['Nome', 'Finalidade', 'Duração', 'Categoria'],
          rows: [
            [
              'next-intl-locale',
              'Memoriza a sua preferência de idioma (FR, EN, PT)',
              '12 meses',
              'Necessário',
            ],
            [
              'foodly-consent',
              'Memoriza a sua escolha quanto ao banner de cookies',
              '6 meses',
              'Necessário',
            ],
            [
              'plausible_ignore',
              'Exclui a sua navegação das estatísticas agregadas (opt-out)',
              'Persistente',
              'Analytics',
            ],
            [
              'ph_*',
              'Análise de produto via PostHog (anonimizada)',
              '12 meses',
              'Analytics',
            ],
          ],
        },
      ],
    },
    {
      id: 'gestao',
      title: 'Como gerir os meus cookies?',
      blocks: [
        {
          type: 'paragraph',
          text: 'Em qualquer momento pode alterar as suas escolhas clicando no link « Gerir as minhas preferências » disponível no rodapé: isto reabrirá o banner de consentimento e permitirá ativar ou desativar cada categoria.',
        },
        {
          type: 'paragraph',
          text: 'Pode também configurar o seu navegador para recusar a totalidade ou parte dos cookies. A maioria dos navegadores permite um bloqueio global, por site ou por categoria. Note que uma recusa total pode limitar algumas funcionalidades do site.',
        },
        {
          type: 'list',
          items: [
            'Chrome: Definições → Privacidade e segurança → Cookies.',
            'Firefox: Definições → Privacidade e segurança → Cookies e dados de sites.',
            'Safari: Preferências → Privacidade.',
            'Edge: Definições → Cookies e permissões de site.',
          ],
        },
      ],
    },
    {
      id: 'cookies-terceiros',
      title: 'Cookies de terceiros',
      blocks: [
        {
          type: 'paragraph',
          text: 'Durante o processo de pagamento, o nosso prestador Stripe pode depositar os seus próprios cookies no seu dispositivo para assegurar a segurança da transação e prevenir fraudes. Estes cookies são geridos diretamente pela Stripe, que é responsável pelos mesmos.',
        },
        {
          type: 'paragraph',
          text: 'Para mais informações, consulte a política de privacidade da Stripe: stripe.com/privacy.',
        },
      ],
    },
    {
      id: 'conformidade',
      title: 'Conformidade com a Lei 41/2004 e o RGPD',
      blocks: [
        {
          type: 'paragraph',
          text: 'A Foodly aplica estritamente as exigências da Lei n.º 41/2004 (que transpõe a diretiva ePrivacy) e do RGPD:',
        },
        {
          type: 'list',
          items: [
            'Nenhum cookie não essencial é depositado antes do seu consentimento.',
            'O consentimento é livre, informado, específico e inequívoco (caixa não assinalada por defeito).',
            'Recusar é tão fácil quanto aceitar (um único clique).',
            'Pode alterar ou retirar a sua escolha a qualquer momento.',
            'A duração de conservação do consentimento está limitada a seis (6) meses.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para qualquer questão relativa a esta política, escreva para dpo@foodly.app.',
        },
      ],
    },
  ],
};
