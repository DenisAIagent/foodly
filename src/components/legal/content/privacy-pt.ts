import type { LegalPageContent } from '../types';

export const privacyPt: LegalPageContent = {
  eyebrow: 'Legal',
  title: 'Política de privacidade',
  updatedAt: 'Última atualização: 19 de maio de 2026',
  intro:
    'A Foodly está comprometida com a proteção da sua privacidade. Esta política explica que dados recolhemos, porquê, durante quanto tempo os conservamos e como exercer os seus direitos — em conformidade com o RGPD e a Lei portuguesa n.º 58/2019.',
  tocLabel: 'Índice',
  alsoSeeLabel: 'Ver também',
  disclaimer:
    'Este modelo de documento legal é um rascunho v1 fornecido a título informativo e deverá ser validado por um advogado antes da publicação oficial.',
  sections: [
    {
      id: 'responsavel',
      title: 'Responsável pelo tratamento',
      blocks: [
        {
          type: 'paragraph',
          text: 'O responsável pelo tratamento dos dados pessoais recolhidos através do website e da aplicação Foodly é:',
        },
        {
          type: 'list',
          items: [
            'Foodly Lda, sociedade por quotas de direito português',
            'NIPC: 5XXXXXXXX',
            'Sede social: Rua da Boavista 123, 1200-066 Lisboa, Portugal',
            'Email: hello@foodly.app',
          ],
        },
        {
          type: 'paragraph',
          text: 'A Foodly designou um Encarregado de Proteção de Dados (EPD) contactável em dpo@foodly.app para qualquer questão relativa à proteção dos seus dados pessoais.',
        },
      ],
    },
    {
      id: 'dados-recolhidos',
      title: 'Dados recolhidos',
      blocks: [
        {
          type: 'paragraph',
          text: 'A Foodly recolhe apenas os dados estritamente necessários à prestação do Serviço. Nenhum dado é recolhido sem o seu conhecimento.',
        },
        {
          type: 'subheading',
          text: 'Dados fornecidos diretamente',
        },
        {
          type: 'list',
          items: [
            'Identidade: nome próprio, apelido, data de nascimento (se indicada).',
            'Contactos: endereço de email, número de telefone, morada de entrega.',
            'Preferências alimentares: regimes (omnívoro, vegetariano, etc.), alergénios declarados.',
            'Dados de pagamento: tratados exclusivamente pelo nosso prestador Stripe; a Foodly nunca armazena o número do seu cartão.',
          ],
        },
        {
          type: 'subheading',
          text: 'Dados recolhidos automaticamente',
        },
        {
          type: 'list',
          items: [
            'Dados técnicos: endereço IP, tipo de navegador, idioma, fuso horário.',
            'Dados de utilização: páginas visitadas, duração das sessões, ações efetuadas (Plausible, PostHog se tiver dado o seu consentimento).',
            'Cookies: ver a nossa Política de cookies.',
          ],
        },
      ],
    },
    {
      id: 'finalidades',
      title: 'Finalidades e bases legais',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cada tratamento de dados assenta numa finalidade explícita e numa base legal conforme ao RGPD (artigo 6.º).',
        },
        {
          type: 'list',
          items: [
            'Execução do contrato (art. 6.º, n.º 1, b): gestão da conta, processamento das encomendas, entrega, faturação, apoio ao cliente.',
            'Obrigação legal (art. 6.º, n.º 1, c): conservação das faturas (art. 123.º do Código do IVA), resposta a pedidos das autoridades.',
            'Interesse legítimo (art. 6.º, n.º 1, f): segurança do Site, prevenção de fraude, melhoria do Serviço através de análises agregadas.',
            'Consentimento (art. 6.º, n.º 1, a): envio de comunicações de marketing, cookies de análise não essenciais, geolocalização precisa (se aplicável). O consentimento pode ser retirado a qualquer momento.',
          ],
        },
      ],
    },
    {
      id: 'destinatarios',
      title: 'Destinatários',
      blocks: [
        {
          type: 'paragraph',
          text: 'Os seus dados não são vendidos nem alugados. Apenas são transmitidos aos seguintes destinatários, no âmbito estrito das suas missões:',
        },
        {
          type: 'list',
          items: [
            'Stripe Payments Europe, Ltd. (Irlanda) — processamento de pagamentos e prevenção de fraude.',
            'Resend, Inc. (Estados Unidos) — envio de emails transacionais (confirmação de encomenda, entrega, etc.).',
            'Parceiro logístico — entrega no seu endereço, partilha apenas dos dados necessários (nome, telefone, morada, janela horária).',
            'Plausible Analytics (Alemanha) e PostHog (Estados Unidos) — medição de audiência anonimizada, apenas em caso de consentimento.',
            'Vercel Inc. (Estados Unidos) — alojamento do site, acesso estritamente técnico.',
          ],
        },
      ],
    },
    {
      id: 'transferencias',
      title: 'Transferências para fora da União Europeia',
      blocks: [
        {
          type: 'paragraph',
          text: 'Alguns dos nossos prestadores (Resend, PostHog, Vercel) estão sediados nos Estados Unidos. As transferências para estes prestadores estão enquadradas por:',
        },
        {
          type: 'list',
          items: [
            'O Data Privacy Framework UE–EUA, quando o prestador está certificado.',
            'As cláusulas contratuais tipo (CCT) adotadas pela Comissão Europeia.',
            'Medidas técnicas adicionais: encriptação em trânsito (TLS), encriptação em repouso, pseudonimização sempre que possível.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Pode obter uma cópia destas garantias escrevendo para dpo@foodly.app.',
        },
      ],
    },
    {
      id: 'conservacao',
      title: 'Prazos de conservação',
      blocks: [
        {
          type: 'list',
          items: [
            'Conta ativa: durante toda a duração da sua subscrição e três (3) anos após a sua última interação.',
            'Dados contabilísticos (faturas, pagamentos): dez (10) anos após o exercício contabilístico em causa, em conformidade com a legislação portuguesa.',
            'Dados técnicos (logs): doze (12) meses no máximo.',
            'Dados de marketing (consentimento): três (3) anos a contar do último contacto ou até à retirada do consentimento.',
            'Dados resultantes dos cookies: ver a Política de cookies.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Findos estes prazos, os dados são suprimidos ou anonimizados de forma irreversível.',
        },
      ],
    },
    {
      id: 'direitos',
      title: 'Os seus direitos',
      blocks: [
        {
          type: 'paragraph',
          text: 'Em conformidade com os artigos 15.º a 22.º do RGPD, dispõe dos seguintes direitos:',
        },
        {
          type: 'list',
          items: [
            'Direito de acesso: obter uma cópia dos dados que lhe dizem respeito.',
            'Direito de retificação: corrigir dados inexatos ou incompletos.',
            'Direito ao apagamento: solicitar a supressão dos seus dados, sob reserva das obrigações legais de conservação.',
            'Direito de oposição: opor-se ao tratamento baseado no interesse legítimo ou para fins de prospeção.',
            'Direito à portabilidade: receber os seus dados num formato estruturado, de uso corrente e legível por máquina.',
            'Direito à limitação: pedir a suspensão do tratamento em determinados casos.',
            'Direito de retirar o seu consentimento a qualquer momento, sem afetar a licitude dos tratamentos anteriores.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Para exercer estes direitos, escreva para dpo@foodly.app indicando o seu pedido e juntando uma cópia de um documento de identificação (em caso de dúvida razoável sobre a sua identidade). Será dada resposta no prazo de um (1) mês.',
        },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      blocks: [
        {
          type: 'paragraph',
          text: 'A utilização de cookies no Site é regida pela nossa Política de cookies, que detalha a lista de cookies depositados, a sua finalidade, a sua duração e as modalidades de exercício da sua escolha.',
        },
      ],
    },
    {
      id: 'reclamacoes',
      title: 'Reclamações',
      blocks: [
        {
          type: 'paragraph',
          text: 'Se considerar que o tratamento dos seus dados não respeita a regulamentação, tem o direito de apresentar uma reclamação à autoridade de controlo competente:',
        },
        {
          type: 'list',
          items: [
            'Portugal: Comissão Nacional de Proteção de Dados (CNPD) — Av. D. Carlos I, 134, 1.º, 1200-651 Lisboa — www.cnpd.pt.',
            'França: Commission nationale de l\'informatique et des libertés (CNIL) — 3 place de Fontenoy, 75007 Paris — www.cnil.fr.',
            'Outros Estados-Membros: autoridade nacional de controlo competente.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Convidamo-lo, no entanto, a contactar-nos em primeiro lugar para dpo@foodly.app a fim de procurarmos resolver amigavelmente qualquer dificuldade.',
        },
      ],
    },
  ],
};
