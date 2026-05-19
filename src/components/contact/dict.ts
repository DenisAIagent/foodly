/**
 * Local i18n dictionary for the /contact surface.
 *
 * Lives outside `messages/*.json` to avoid agent collisions and is consumed
 * via `getContactCopy(locale)`. UI-only — no backend wiring in v1.
 */

export type Locale = 'fr' | 'en' | 'pt';

export interface ContactCopy {
  page_title: string;
  eyebrow: string;
  heading: string;
  intro: string;

  // Form labels
  field_name: string;
  field_name_placeholder: string;
  field_email: string;
  field_email_placeholder: string;
  field_subject: string;
  field_subject_placeholder: string;
  field_message: string;
  field_message_placeholder: string;
  submit_idle: string;
  submit_loading: string;
  ui_only_note: string;

  // Validation errors
  err_name_min: string;
  err_email_invalid: string;
  err_subject_required: string;
  err_message_min: string;

  // Subject options
  subject_general: string;
  subject_order_issue: string;
  subject_diet: string;
  subject_partnership: string;
  subject_other: string;

  // Toast
  toast_success: string;
  toast_error: string;

  // Sidebar
  sidebar_eyebrow: string;
  sidebar_heading: string;
  sidebar_email_label: string;
  sidebar_email_value: string;
  sidebar_whatsapp_label: string;
  sidebar_whatsapp_value: string;
  sidebar_address_label: string;
  sidebar_address_value: string;
  sidebar_hours_label: string;
  sidebar_hours_value: string;
  sidebar_response_note: string;

  // Partner band
  partner_eyebrow: string;
  partner_heading: string;
  partner_sub: string;
  partner_producers_title: string;
  partner_producers_body: string;
  partner_nutritionists_title: string;
  partner_nutritionists_body: string;
  partner_guest_chefs_title: string;
  partner_guest_chefs_body: string;
  partner_cta_label: string;
  partner_email: string;
}

const dict: Record<Locale, ContactCopy> = {
  fr: {
    page_title: 'Contact',
    eyebrow: 'Écris-nous',
    heading: 'Parlons.',
    intro:
      'Une question, un retour, une envie de collaboration : l’équipe répond sous 24 heures, du lundi au vendredi.',

    field_name: 'Nom',
    field_name_placeholder: 'Ton prénom et nom',
    field_email: 'Email',
    field_email_placeholder: 'toi@exemple.com',
    field_subject: 'Sujet',
    field_subject_placeholder: 'Choisis un sujet',
    field_message: 'Message',
    field_message_placeholder:
      'Raconte-nous tout. Plus c’est précis, plus la réponse est utile.',
    submit_idle: 'Envoyer',
    submit_loading: 'Envoi en cours…',
    ui_only_note:
      'Démo UI : le message n’est pas encore envoyé à un service en production.',

    err_name_min: 'Au moins 2 caractères.',
    err_email_invalid: 'Merci d’indiquer un email valide.',
    err_subject_required: 'Choisis un sujet.',
    err_message_min: 'Donne-nous au moins 20 caractères pour bien répondre.',

    subject_general: 'Question générale',
    subject_order_issue: 'Problème de commande',
    subject_diet: 'Régimes spéciaux',
    subject_partnership: 'Partenariat',
    subject_other: 'Autre',

    toast_success: 'Message reçu. Nous répondons sous 24h.',
    toast_error: 'Une erreur est survenue. Réessaie dans un instant.',

    sidebar_eyebrow: 'Coordonnées',
    sidebar_heading: 'Où nous trouver.',
    sidebar_email_label: 'Email',
    sidebar_email_value: 'hello@foodly.app',
    sidebar_whatsapp_label: 'WhatsApp Business',
    sidebar_whatsapp_value: '+351 91 234 5678',
    sidebar_address_label: 'Adresse cuisine',
    sidebar_address_value: 'Rua da Boavista, 123 · 1200-066 Lisboa',
    sidebar_hours_label: 'Heures support',
    sidebar_hours_value: 'Lundi–Vendredi · 9h–18h',
    sidebar_response_note: 'Réponse moyenne en 4 heures pendant les heures support.',

    partner_eyebrow: 'Vous êtes un partenaire ?',
    partner_heading: 'Travaillons ensemble.',
    partner_sub:
      'On collabore avec des producteurs locaux, des nutritionnistes et des chefs invités. Si ton métier touche au nôtre, écris-nous.',
    partner_producers_title: 'Producteurs',
    partner_producers_body:
      'Maraîchers, pêcheurs, éleveurs portugais qui privilégient la saison, la traçabilité et le bien-être animal.',
    partner_nutritionists_title: 'Nutritionnistes',
    partner_nutritionists_body:
      'Cadres diététiques, profils sportifs ou cliniques : nous adaptons les fiches plats avec ton expertise.',
    partner_guest_chefs_title: 'Chefs invités',
    partner_guest_chefs_body:
      'Carte blanche d’un mois, royalties par plat, mise en avant complète. On parle de cuisine, pas de marketing.',
    partner_cta_label: 'partners@foodly.app',
    partner_email: 'partners@foodly.app',
  },
  en: {
    page_title: 'Contact',
    eyebrow: 'Write to us',
    heading: 'Let’s talk.',
    intro:
      'A question, feedback, a collaboration: our team replies within 24 hours, Monday to Friday.',

    field_name: 'Name',
    field_name_placeholder: 'Your first and last name',
    field_email: 'Email',
    field_email_placeholder: 'you@example.com',
    field_subject: 'Subject',
    field_subject_placeholder: 'Pick a subject',
    field_message: 'Message',
    field_message_placeholder:
      'Tell us everything. The more specific, the more useful our reply.',
    submit_idle: 'Send',
    submit_loading: 'Sending…',
    ui_only_note:
      'UI demo: the message is not yet wired to a production endpoint.',

    err_name_min: 'At least 2 characters.',
    err_email_invalid: 'Please use a valid email.',
    err_subject_required: 'Pick a subject.',
    err_message_min: 'Give us at least 20 characters so we can help.',

    subject_general: 'General question',
    subject_order_issue: 'Order issue',
    subject_diet: 'Special diet',
    subject_partnership: 'Partnership',
    subject_other: 'Other',

    toast_success: 'Message received. We reply within 24 hours.',
    toast_error: 'Something went wrong. Try again shortly.',

    sidebar_eyebrow: 'Reach us',
    sidebar_heading: 'Where to find us.',
    sidebar_email_label: 'Email',
    sidebar_email_value: 'hello@foodly.app',
    sidebar_whatsapp_label: 'WhatsApp Business',
    sidebar_whatsapp_value: '+351 91 234 5678',
    sidebar_address_label: 'Kitchen address',
    sidebar_address_value: 'Rua da Boavista, 123 · 1200-066 Lisboa',
    sidebar_hours_label: 'Support hours',
    sidebar_hours_value: 'Monday–Friday · 9 AM–6 PM',
    sidebar_response_note: 'Average reply in 4 hours during support hours.',

    partner_eyebrow: 'Are you a partner?',
    partner_heading: 'Let’s work together.',
    partner_sub:
      'We collaborate with local producers, nutritionists and guest chefs. If your craft sits close to ours, write to us.',
    partner_producers_title: 'Producers',
    partner_producers_body:
      'Portuguese farmers, fishers and breeders who care about season, traceability and animal welfare.',
    partner_nutritionists_title: 'Nutritionists',
    partner_nutritionists_body:
      'Dietary frameworks, athletic or clinical profiles: we adapt every dish card with your expertise.',
    partner_guest_chefs_title: 'Guest chefs',
    partner_guest_chefs_body:
      'Carte blanche for a month, royalties per dish, full feature. We talk cuisine, not marketing.',
    partner_cta_label: 'partners@foodly.app',
    partner_email: 'partners@foodly.app',
  },
  pt: {
    page_title: 'Contacto',
    eyebrow: 'Escreva-nos',
    heading: 'Vamos falar.',
    intro:
      'Uma pergunta, um comentário, uma colaboração: a equipa responde em 24 horas, de segunda a sexta.',

    field_name: 'Nome',
    field_name_placeholder: 'O teu nome completo',
    field_email: 'Email',
    field_email_placeholder: 'tu@exemplo.com',
    field_subject: 'Assunto',
    field_subject_placeholder: 'Escolhe um assunto',
    field_message: 'Mensagem',
    field_message_placeholder:
      'Conta-nos tudo. Quanto mais detalhe, mais útil a resposta.',
    submit_idle: 'Enviar',
    submit_loading: 'A enviar…',
    ui_only_note:
      'Demo de UI: a mensagem ainda não está ligada a um serviço em produção.',

    err_name_min: 'Pelo menos 2 caracteres.',
    err_email_invalid: 'Indica um email válido.',
    err_subject_required: 'Escolhe um assunto.',
    err_message_min: 'Pelo menos 20 caracteres para te ajudarmos bem.',

    subject_general: 'Pergunta geral',
    subject_order_issue: 'Problema com encomenda',
    subject_diet: 'Regimes especiais',
    subject_partnership: 'Parceria',
    subject_other: 'Outro',

    toast_success: 'Mensagem recebida. Respondemos em 24 horas.',
    toast_error: 'Ocorreu um erro. Tenta novamente daqui a pouco.',

    sidebar_eyebrow: 'Onde estamos',
    sidebar_heading: 'Onde nos encontrar.',
    sidebar_email_label: 'Email',
    sidebar_email_value: 'hello@foodly.app',
    sidebar_whatsapp_label: 'WhatsApp Business',
    sidebar_whatsapp_value: '+351 91 234 5678',
    sidebar_address_label: 'Cozinha',
    sidebar_address_value: 'Rua da Boavista, 123 · 1200-066 Lisboa',
    sidebar_hours_label: 'Horário de apoio',
    sidebar_hours_value: 'Segunda a sexta · 9h–18h',
    sidebar_response_note: 'Resposta média em 4 horas no horário de apoio.',

    partner_eyebrow: 'És parceiro?',
    partner_heading: 'Trabalhemos juntos.',
    partner_sub:
      'Colaboramos com produtores locais, nutricionistas e chefs convidados. Se a tua área se cruza com a nossa, escreve-nos.',
    partner_producers_title: 'Produtores',
    partner_producers_body:
      'Hortelãos, pescadores e criadores portugueses que valorizam a estação, a rastreabilidade e o bem-estar animal.',
    partner_nutritionists_title: 'Nutricionistas',
    partner_nutritionists_body:
      'Quadros dietéticos, perfis desportivos ou clínicos: adaptamos as fichas com a tua experiência.',
    partner_guest_chefs_title: 'Chefs convidados',
    partner_guest_chefs_body:
      'Carta branca por um mês, royalties por prato, destaque completo. Falamos de cozinha, não de marketing.',
    partner_cta_label: 'partners@foodly.app',
    partner_email: 'partners@foodly.app',
  },
};

export function getContactCopy(locale: string): ContactCopy {
  if (locale === 'en') return dict.en;
  if (locale === 'pt') return dict.pt;
  return dict.fr;
}

export function normalizeLocale(locale: string): Locale {
  if (locale === 'en') return 'en';
  if (locale === 'pt') return 'pt';
  return 'fr';
}
