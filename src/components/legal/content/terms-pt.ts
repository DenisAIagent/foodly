import type { LegalPageContent } from '../types';

export const termsPt: LegalPageContent = {
  eyebrow: 'Legal',
  title: 'Condições gerais de venda',
  updatedAt: 'Última atualização: 19 de maio de 2026',
  intro:
    'As presentes Condições gerais de venda regem a relação contratual entre a Foodly Lda e qualquer utilizador que subscreva um plano de refeições com entrega em Lisboa, Almada ou Caparica.',
  tocLabel: 'Índice',
  alsoSeeLabel: 'Ver também',
  disclaimer:
    'Este modelo de documento legal é um rascunho v1 fornecido a título informativo e deverá ser validado por um advogado antes da publicação oficial.',
  sections: [
    {
      id: 'objeto',
      title: 'Objeto',
      blocks: [
        {
          type: 'paragraph',
          text: 'As presentes Condições gerais de venda (a seguir « CGV ») têm por objeto definir as modalidades nas quais a Foodly Lda (a seguir « Foodly ») comercializa um serviço de subscrição de refeições preparadas e entregues no domicílio dos seus clientes na região de Lisboa, Almada e Caparica.',
        },
        {
          type: 'paragraph',
          text: 'Qualquer subscrição a um plano Foodly implica a aceitação plena e integral das presentes CGV. A Foodly reserva-se o direito de alterar as presentes CGV a qualquer momento; a versão aplicável é a que estiver em vigor à data da subscrição, salvo alteração posterior notificada ao cliente com pelo menos trinta (30) dias de antecedência.',
        },
      ],
    },
    {
      id: 'definicoes',
      title: 'Definições',
      blocks: [
        {
          type: 'list',
          items: [
            '« Cliente »: qualquer pessoa singular maior de idade que tenha subscrito um plano Foodly para fins não profissionais.',
            '« Subscrição »: plano recorrente (mensal ou anual) que dá acesso a um número determinado de refeições entregues todas as segundas-feiras.',
            '« Serviço »: o conjunto das prestações fornecidas pela Foodly, incluindo a seleção semanal das refeições, a sua preparação e entrega.',
            '« Zona de entrega »: os concelhos de Lisboa, Almada e Caparica, dentro dos limites geográficos especificados no website.',
            '« Website »: o website e a aplicação acessíveis em foodly.app.',
          ],
        },
      ],
    },
    {
      id: 'aceitacao',
      title: 'Aceitação das CGV',
      blocks: [
        {
          type: 'paragraph',
          text: 'A aceitação das presentes CGV é materializada pela validação explícita de uma caixa a assinalar aquando da criação da conta e da primeira subscrição. Esta aceitação é sem reserva e abrange a totalidade das CGV em vigor à data da subscrição.',
        },
        {
          type: 'paragraph',
          text: 'O Cliente reconhece ter tomado conhecimento das CGV antes da validação da sua encomenda e declara dispor da capacidade jurídica para contratar.',
        },
      ],
    },
    {
      id: 'criacao-conta',
      title: 'Criação de conta',
      blocks: [
        {
          type: 'paragraph',
          text: 'O acesso ao Serviço requer a criação de uma conta pessoal. O Cliente compromete-se a fornecer informações exatas, completas e atualizadas, e a atualizá-las em caso de modificação.',
        },
        {
          type: 'paragraph',
          text: 'O Cliente é o único responsável pela confidencialidade da sua palavra-passe e por toda a atividade realizada a partir da sua conta. Qualquer utilização não autorizada deve ser comunicada sem demora para hello@foodly.app.',
        },
        {
          type: 'paragraph',
          text: 'A Foodly reserva-se o direito de suspender ou encerrar qualquer conta em caso de incumprimento das presentes CGV, nomeadamente em caso de informações fraudulentas ou comportamento abusivo.',
        },
      ],
    },
    {
      id: 'subscricao',
      title: 'Subscrição de um plano',
      blocks: [
        {
          type: 'subheading',
          text: 'Planos disponíveis',
        },
        {
          type: 'paragraph',
          text: 'A Foodly oferece dois planos de subscrição: um plano mensal, faturado todos os meses a final do período, e um plano anual, faturado numa só prestação na subscrição e que oferece um desconto tarifário.',
        },
        {
          type: 'subheading',
          text: 'Preços e faturação',
        },
        {
          type: 'paragraph',
          text: 'Os preços são indicados em euros, com todos os impostos incluídos (IVA português aplicável). Estão afixados na página Preços e podem ser revistos a qualquer momento, entendendo-se que qualquer alteração só se aplica aos períodos de faturação futuros e é objeto de notificação prévia pelo menos trinta (30) dias antes da sua entrada em vigor.',
        },
        {
          type: 'paragraph',
          text: 'O pagamento é efetuado por cartão bancário através do nosso prestador Stripe. Nenhum dado bancário é conservado pela Foodly. O Cliente autoriza a Foodly a debitar automaticamente o montante da subscrição em cada vencimento.',
        },
        {
          type: 'subheading',
          text: 'Periodicidade',
        },
        {
          type: 'paragraph',
          text: 'O plano mensal é faturado a cada trinta (30) dias a partir da subscrição. O plano anual é faturado a cada trezentos e sessenta e cinco (365) dias. A renovação é automática salvo rescisão em conformidade com o artigo 8.',
        },
      ],
    },
    {
      id: 'entrega',
      title: 'Modalidades de entrega',
      blocks: [
        {
          type: 'subheading',
          text: 'Zonas de entrega',
        },
        {
          type: 'paragraph',
          text: 'A Foodly entrega exclusivamente nos concelhos de Lisboa, Almada e Caparica. A lista precisa dos códigos postais servidos pode ser consultada na página Preços e durante o processo de subscrição.',
        },
        {
          type: 'subheading',
          text: 'Janelas horárias',
        },
        {
          type: 'paragraph',
          text: 'As entregas têm lugar todas as segundas-feiras, numa janela de quatro horas escolhida pelo Cliente no momento da subscrição. O Cliente pode alterar esta janela para entregas futuras a partir do seu espaço pessoal, o mais tardar na quinta-feira à noite anterior à entrega.',
        },
        {
          type: 'subheading',
          text: 'Ausência do cliente',
        },
        {
          type: 'paragraph',
          text: 'Em caso de ausência do Cliente no momento da entrega, o estafeta tenta uma entrega em mão e, na sua falta, deposita a encomenda num local seguro designado pelo Cliente (átrio, portaria, vizinho). A Foodly não pode ser responsabilizada pela deterioração ou desaparecimento da encomenda após depósito segundo as instruções do Cliente.',
        },
        {
          type: 'paragraph',
          text: 'Nenhum crédito ou reembolso poderá ser reclamado em caso de ausência não comunicada com pelo menos quarenta e oito (48) horas de antecedência relativamente à janela de entrega.',
        },
      ],
    },
    {
      id: 'direito-resolucao',
      title: 'Direito de livre resolução',
      blocks: [
        {
          type: 'paragraph',
          text: 'Em conformidade com o artigo 17.º, n.º 4, do Decreto-Lei n.º 24/96, de 19 de julho (e com o artigo L221-28 4° do Código do Consumo francês para os clientes residentes em França), o direito de livre resolução não se aplica aos bens alimentares perecíveis entregues no âmbito de uma subscrição.',
        },
        {
          type: 'paragraph',
          text: 'Em contrapartida, o Cliente dispõe de um direito de livre resolução de catorze (14) dias sobre a subscrição em si, desde que nenhuma entrega tenha ainda sido efetuada. O direito de resolução é exercido por email para hello@foodly.app, indicando o número de subscrição.',
        },
      ],
    },
    {
      id: 'pausa-rescisao',
      title: 'Pausa e rescisão',
      blocks: [
        {
          type: 'subheading',
          text: 'Pausa',
        },
        {
          type: 'paragraph',
          text: 'O Cliente pode pôr a sua subscrição em pausa a qualquer momento a partir do seu espaço pessoal, por uma duração mínima de uma semana e máxima de oito (8) semanas consecutivas. A pausa produz efeitos a partir da próxima entrega ainda não preparada, desde que seja solicitada o mais tardar na quinta-feira anterior à mesma.',
        },
        {
          type: 'subheading',
          text: 'Rescisão pelo cliente',
        },
        {
          type: 'paragraph',
          text: 'O Cliente pode rescindir a sua subscrição a qualquer momento a partir do seu espaço pessoal, sem custos nem justificação. No plano mensal, a rescisão produz efeitos no final do período em curso. No plano anual, o Cliente beneficia de um reembolso proporcional às semanas não consumidas, deduzido do desconto tarifário anual.',
        },
        {
          type: 'subheading',
          text: 'Rescisão pela Foodly',
        },
        {
          type: 'paragraph',
          text: 'A Foodly pode rescindir de pleno direito a subscrição em caso de incumprimento grave por parte do Cliente (não pagamento, fraude, comportamento abusivo para com os estafetas), após envio de uma interpelação que permaneça sem efeito durante quinze (15) dias.',
        },
      ],
    },
    {
      id: 'responsabilidade',
      title: 'Responsabilidade e limites',
      blocks: [
        {
          type: 'paragraph',
          text: 'A Foodly compromete-se a fornecer o Serviço com diligência e em conformidade com as regras de higiene aplicáveis. A Foodly é responsável pela qualidade das refeições entregues até à sua entrega ao Cliente.',
        },
        {
          type: 'paragraph',
          text: 'A responsabilidade da Foodly está limitada ao montante das quantias efetivamente recebidas do Cliente a título da subscrição durante os últimos doze (12) meses. A Foodly não pode ser responsabilizada por danos indiretos (perda de chance, prejuízo comercial, etc.).',
        },
        {
          type: 'paragraph',
          text: 'O Cliente é responsável pela comunicação à Foodly das suas alergias e restrições alimentares no momento da criação da sua conta. A Foodly não pode ser responsabilizada por uma reação alérgica ligada a uma omissão ou inexatidão das informações fornecidas pelo Cliente.',
        },
      ],
    },
    {
      id: 'forca-maior',
      title: 'Força maior',
      blocks: [
        {
          type: 'paragraph',
          text: 'Nenhuma parte poderá ser responsabilizada por um incumprimento das suas obrigações resultante de um caso de força maior na aceção do direito português, nomeadamente: condições meteorológicas excecionais, greves de transportadores, crises sanitárias, falhas de infraestruturas, conflitos armados, decisões das autoridades públicas.',
        },
        {
          type: 'paragraph',
          text: 'Em caso de força maior que origine uma interrupção duradoura do Serviço, a Foodly compromete-se a informar os Clientes no mais curto prazo e a prolongar a sua subscrição pela duração da interrupção ou a reembolsar proporcionalmente as quantias pagas a título das entregas não efetuadas.',
        },
      ],
    },
    {
      id: 'dados-pessoais',
      title: 'Dados pessoais',
      blocks: [
        {
          type: 'paragraph',
          text: 'O tratamento dos dados pessoais do Cliente é regido pela nossa Política de privacidade, que detalha as finalidades, bases legais, prazos de conservação e direitos dos titulares dos dados em conformidade com o Regulamento (UE) 2016/679 (RGPD) e a Lei portuguesa n.º 58/2019.',
        },
        {
          type: 'paragraph',
          text: 'Qualquer questão relativa ao tratamento de dados pessoais pode ser dirigida ao nosso Encarregado de Proteção de Dados: dpo@foodly.app.',
        },
      ],
    },
    {
      id: 'lei-aplicavel',
      title: 'Lei aplicável e jurisdição',
      blocks: [
        {
          type: 'paragraph',
          text: 'As presentes CGV são regidas pelo direito português. As eventuais versões traduzidas são fornecidas a título informativo; em caso de divergência de interpretação, a versão francesa prevalece.',
        },
        {
          type: 'paragraph',
          text: 'Qualquer litígio relativo à interpretação ou execução das presentes CGV é da competência exclusiva dos tribunais da comarca de Lisboa (Portugal), sem prejuízo das disposições imperativas aplicáveis aos consumidores.',
        },
        {
          type: 'paragraph',
          text: 'Em conformidade com o artigo 18.º da Lei n.º 144/2015, o Cliente é informado da possibilidade de recorrer a um procedimento de mediação de consumo junto do Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (CNIACC).',
        },
      ],
    },
  ],
};
