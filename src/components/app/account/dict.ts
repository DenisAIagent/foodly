/**
 * Local dictionary for /app account pages.
 *
 * The shared `messages/*.json` files reserve the `app` namespace as `{}`
 * for feature agents. This file co-locates the account strings so we keep
 * a single source of truth instead of forking the global messages.
 * Used directly via `useAccountDict()` in client components and via
 * `getAccountDict()` in server components.
 */

import type { Locale } from '@/i18n/routing';

export interface AccountDict {
  readonly common: {
    readonly save: string;
    readonly cancel: string;
    readonly edit: string;
    readonly close: string;
    readonly required: string;
    readonly optional: string;
    readonly comingSoon: string;
    readonly v2: string;
    readonly demoNote: string;
  };
  readonly tabs: {
    readonly payment: string;
    readonly addresses: string;
    readonly profile: string;
    readonly settings: string;
  };
  readonly payment: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly methodEyebrow: string;
    readonly methodTitle: string;
    readonly methodDesc: string;
    readonly cardExpires: string;
    readonly editCard: string;
    readonly editCardTitle: string;
    readonly editCardSubtitle: string;
    readonly cardNumberLabel: string;
    readonly cardExpiryLabel: string;
    readonly cardCvcLabel: string;
    readonly cardholderLabel: string;
    readonly saveCard: string;
    readonly toastCardUpdated: string;
    readonly invoicesEyebrow: string;
    readonly invoicesTitle: string;
    readonly invoicesDesc: string;
    readonly invoicesDate: string;
    readonly invoicesNumber: string;
    readonly invoicesAmount: string;
    readonly invoicesStatus: string;
    readonly invoicesDownload: string;
    readonly invoicePaid: string;
    readonly invoicePending: string;
    readonly invoiceRefunded: string;
    readonly billingEyebrow: string;
    readonly billingTitle: string;
    readonly billingDesc: string;
    readonly billingSameToggle: string;
    readonly billingSameDesc: string;
    readonly billingName: string;
    readonly billingAddress: string;
    readonly billingCity: string;
    readonly billingPostal: string;
    readonly billingCountry: string;
    readonly billingNipc: string;
    readonly billingNipcHint: string;
  };
  readonly addresses: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly mainEyebrow: string;
    readonly mainTitle: string;
    readonly mainDesc: string;
    readonly nameLabel: string;
    readonly phoneLabel: string;
    readonly line1Label: string;
    readonly line2Label: string;
    readonly cityLabel: string;
    readonly postalLabel: string;
    readonly countryLabel: string;
    readonly instructionsLabel: string;
    readonly instructionsPlaceholder: string;
    readonly zoneOk: string;
    readonly zoneBlocker: string;
    readonly zoneLisboa: string;
    readonly zoneAlmada: string;
    readonly zoneCaparica: string;
    readonly secondaryEyebrow: string;
    readonly secondaryTitle: string;
    readonly secondaryDesc: string;
    readonly billingEyebrow: string;
    readonly billingTitle: string;
    readonly billingDesc: string;
    readonly billingToggle: string;
    readonly toastSaved: string;
    readonly validationRequired: string;
    readonly validationPostal: string;
    readonly validationPhone: string;
  };
  readonly profile: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly personalEyebrow: string;
    readonly personalTitle: string;
    readonly personalDesc: string;
    readonly firstNameLabel: string;
    readonly lastNameLabel: string;
    readonly emailLabel: string;
    readonly emailHint: string;
    readonly phoneLabel: string;
    readonly dietEyebrow: string;
    readonly dietTitle: string;
    readonly dietDesc: string;
    readonly diets: Record<
      'standard' | 'vegetarian' | 'vegan' | 'high-protein' | 'low-carb' | 'gluten-free',
      string
    >;
    readonly dietHints: Record<
      'standard' | 'vegetarian' | 'vegan' | 'high-protein' | 'low-carb' | 'gluten-free',
      string
    >;
    readonly allergensEyebrow: string;
    readonly allergensTitle: string;
    readonly allergensDesc: string;
    readonly allergensCount: string;
    readonly allergensLabels: Record<string, string>;
    readonly toastSaved: string;
  };
  readonly settings: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly languageEyebrow: string;
    readonly languageTitle: string;
    readonly languageDesc: string;
    readonly languageLabel: string;
    readonly notifEyebrow: string;
    readonly notifTitle: string;
    readonly notifDesc: string;
    readonly notifMenu: string;
    readonly notifMenuDesc: string;
    readonly notifOrder: string;
    readonly notifOrderDesc: string;
    readonly notifDelivery: string;
    readonly notifDeliveryDesc: string;
    readonly notifInvoice: string;
    readonly notifInvoiceDesc: string;
    readonly notifChannelsEyebrow: string;
    readonly notifChannelsTitle: string;
    readonly notifChannelsDesc: string;
    readonly notifWhatsapp: string;
    readonly notifSms: string;
    readonly passwordEyebrow: string;
    readonly passwordTitle: string;
    readonly passwordDesc: string;
    readonly passwordChange: string;
    readonly passwordDialogTitle: string;
    readonly passwordDialogDesc: string;
    readonly passwordCurrent: string;
    readonly passwordNew: string;
    readonly passwordConfirm: string;
    readonly passwordSubmit: string;
    readonly passwordSubmitting: string;
    readonly toastPassword: string;
    readonly dangerEyebrow: string;
    readonly dangerTitle: string;
    readonly dangerDesc: string;
    readonly dangerCta: string;
    readonly dangerSheetTitle: string;
    readonly dangerSheetWarning: string;
    readonly dangerReasonLabel: string;
    readonly dangerReasonPlaceholder: string;
    readonly dangerReasons: Record<
      'price' | 'menu' | 'delivery' | 'pause' | 'other',
      string
    >;
    readonly dangerConfirmLabel: string;
    readonly dangerConfirmPlaceholder: string;
    readonly dangerConfirmWord: string;
    readonly dangerConfirmCta: string;
    readonly toastDeleted: string;
    readonly toastSaved: string;
  };
}

const FR: AccountDict = {
  common: {
    save: 'Enregistrer',
    cancel: 'Annuler',
    edit: 'Modifier',
    close: 'Fermer',
    required: 'Requis',
    optional: 'Optionnel',
    comingSoon: 'Bientôt disponible',
    v2: 'v2',
    demoNote: 'Mode démo — pas de backend connecté',
  },
  tabs: {
    payment: 'Paiement',
    addresses: 'Adresses',
    profile: 'Profil',
    settings: 'Paramètres',
  },
  payment: {
    eyebrow: 'Mon compte',
    title: 'Paiement et factures',
    subtitle:
      'Gère ta méthode de paiement, télécharge tes factures et tiens ton adresse de facturation à jour.',
    methodEyebrow: 'Carte enregistrée',
    methodTitle: 'Méthode de paiement actuelle',
    methodDesc: 'Stripe gère la sécurité — on ne stocke rien chez nous.',
    cardExpires: 'Expire {date}',
    editCard: 'Modifier ma carte',
    editCardTitle: 'Modifier ma carte',
    editCardSubtitle:
      'Saisis les nouvelles informations. Aucun débit n’est effectué — démo seulement.',
    cardNumberLabel: 'Numéro de carte',
    cardExpiryLabel: 'Expiration (MM/AA)',
    cardCvcLabel: 'CVC',
    cardholderLabel: 'Nom sur la carte',
    saveCard: 'Mettre à jour la carte',
    toastCardUpdated: 'Carte mise à jour',
    invoicesEyebrow: 'Historique',
    invoicesTitle: 'Liste des factures',
    invoicesDesc: 'PDF disponibles après chaque livraison réussie.',
    invoicesDate: 'Date',
    invoicesNumber: 'Numéro',
    invoicesAmount: 'Montant',
    invoicesStatus: 'Statut',
    invoicesDownload: 'PDF',
    invoicePaid: 'Payée',
    invoicePending: 'En attente',
    invoiceRefunded: 'Remboursée',
    billingEyebrow: 'Facturation',
    billingTitle: 'Adresse de facturation',
    billingDesc:
      'On utilise par défaut ton adresse de livraison. Bascule l’interrupteur si tu veux une adresse différente (entreprise, NIPC…).',
    billingSameToggle: 'Identique à la livraison',
    billingSameDesc: 'Désactive pour saisir une adresse différente.',
    billingName: 'Nom ou raison sociale',
    billingAddress: 'Adresse',
    billingCity: 'Ville',
    billingPostal: 'Code postal',
    billingCountry: 'Pays',
    billingNipc: 'NIPC (Portugal)',
    billingNipcHint: 'Numéro fiscal — 9 chiffres. Optionnel.',
  },
  addresses: {
    eyebrow: 'Mon compte',
    title: 'Adresses de livraison',
    subtitle:
      'Tu as une adresse principale. La v2 te permettra d’en ajouter d’autres (bureau, week-end).',
    mainEyebrow: 'Principale',
    mainTitle: 'Adresse de livraison',
    mainDesc:
      'Modifie en place puis enregistre. On valide le code postal contre la zone livrée.',
    nameLabel: 'Destinataire',
    phoneLabel: 'Téléphone',
    line1Label: 'Adresse',
    line2Label: 'Complément (étage, code…)',
    cityLabel: 'Ville',
    postalLabel: 'Code postal',
    countryLabel: 'Pays',
    instructionsLabel: 'Instructions livraison',
    instructionsPlaceholder:
      'Sonner à l’interphone, laisser au gardien, 3e étage à droite…',
    zoneOk: 'Zone {zone} · livraison confirmée',
    zoneBlocker:
      'Hors zone. On livre Lisboa (1000-1999), Almada (2800-2899) et Caparica (2825-2829).',
    zoneLisboa: 'Lisboa',
    zoneAlmada: 'Almada',
    zoneCaparica: 'Costa da Caparica',
    secondaryEyebrow: 'Adresses secondaires',
    secondaryTitle: 'Bientôt disponible',
    secondaryDesc:
      'Une seule adresse de livraison en v1. On déploie les adresses multiples (bureau, week-end) au prochain trimestre.',
    billingEyebrow: 'Facturation',
    billingTitle: 'Adresse de facturation séparée',
    billingDesc:
      'Désactivé par défaut. Active si tu factures à une autre adresse (entreprise, NIPC…).',
    billingToggle: 'Utiliser une adresse différente',
    toastSaved: 'Adresse mise à jour',
    validationRequired: 'Ce champ est requis.',
    validationPostal: 'Code postal invalide.',
    validationPhone: 'Format de téléphone invalide.',
  },
  profile: {
    eyebrow: 'Mon compte',
    title: 'Profil et préférences',
    subtitle:
      'Tes infos, tes goûts et les ingrédients à éviter. On s’en sert pour personnaliser ton menu.',
    personalEyebrow: 'Identité',
    personalTitle: 'Informations personnelles',
    personalDesc:
      'Modifie ton nom, ton téléphone ou ton email. Les changements sont enregistrés à chaque section.',
    firstNameLabel: 'Prénom',
    lastNameLabel: 'Nom',
    emailLabel: 'Email',
    emailHint:
      'Pour changer ton email, contacte le support — on vérifie l’identité avant.',
    phoneLabel: 'Téléphone',
    dietEyebrow: 'Régime',
    dietTitle: 'Préférences alimentaires',
    dietDesc:
      'Ces préférences orientent le menu proposé. En v2 : filtrage actif des plats.',
    diets: {
      standard: 'Standard',
      vegetarian: 'Végétarien',
      vegan: 'Vegan',
      'high-protein': 'High protein',
      'low-carb': 'Low carb',
      'gluten-free': 'Sans gluten',
    },
    dietHints: {
      standard: 'Tout est ouvert. On varie pour toi.',
      vegetarian: 'Pas de viande ni de poisson.',
      vegan: '100% végétal. Aucun produit animal.',
      'high-protein': 'Plats riches en protéines, > 30g par portion.',
      'low-carb': 'Moins de 30g de glucides par plat.',
      'gluten-free': 'Plats sans gluten, validés en cuisine séparée.',
    },
    allergensEyebrow: 'Allergènes',
    allergensTitle: 'Allergènes à exclure',
    allergensDesc:
      'Les plats contenant ces allergènes seront automatiquement exclus de ton menu (v2).',
    allergensCount: '{count} sélectionné(s)',
    allergensLabels: {
      gluten: 'Gluten',
      lactose: 'Lactose',
      eggs: 'Œufs',
      nuts: 'Fruits secs (noisettes, amandes…)',
      peanuts: 'Cacahuètes',
      soy: 'Soja',
      fish: 'Poisson',
      crustaceans: 'Crustacés',
      molluscs: 'Mollusques',
      celery: 'Céleri',
      mustard: 'Moutarde',
      sesame: 'Sésame',
      sulphites: 'Sulfites',
      lupin: 'Lupin',
    },
    toastSaved: 'Profil mis à jour',
  },
  settings: {
    eyebrow: 'Mon compte',
    title: 'Paramètres',
    subtitle:
      'Langue, notifications, sécurité. Tu peux désactiver des emails à tout moment.',
    languageEyebrow: 'Interface',
    languageTitle: 'Langue de l’application',
    languageDesc:
      'On bascule immédiatement. Le contenu est traduit en français, anglais et portugais.',
    languageLabel: 'Langue',
    notifEyebrow: 'Emails',
    notifTitle: 'Notifications email',
    notifDesc:
      'Tu reçois uniquement ce que tu veux. On ne t’envoie pas de promo.',
    notifMenu: 'Rappel sélection menu',
    notifMenuDesc: 'Jeudi 9h — pour composer ton menu de la semaine.',
    notifOrder: 'Confirmation commande',
    notifOrderDesc: 'Dimanche 18h — récap des plats choisis.',
    notifDelivery: 'Livraison',
    notifDeliveryDesc:
      'Lundi 17h — ton créneau et le numéro du livreur.',
    notifInvoice: 'Factures',
    notifInvoiceDesc: 'À chaque facture PDF, on t’envoie le lien.',
    notifChannelsEyebrow: 'WhatsApp & SMS',
    notifChannelsTitle: 'Autres canaux',
    notifChannelsDesc:
      'Bientôt — on déploie les notifications WhatsApp et SMS dans une prochaine version.',
    notifWhatsapp: 'Notifications WhatsApp',
    notifSms: 'Notifications SMS',
    passwordEyebrow: 'Sécurité',
    passwordTitle: 'Mot de passe',
    passwordDesc:
      'On recommande un mot de passe d’au moins 12 caractères, mélangeant lettres et chiffres.',
    passwordChange: 'Changer mon mot de passe',
    passwordDialogTitle: 'Changer ton mot de passe',
    passwordDialogDesc:
      'On te demande le mot de passe actuel pour confirmer que c’est bien toi.',
    passwordCurrent: 'Mot de passe actuel',
    passwordNew: 'Nouveau mot de passe',
    passwordConfirm: 'Confirmer le nouveau mot de passe',
    passwordSubmit: 'Mettre à jour',
    passwordSubmitting: 'Un instant…',
    toastPassword: 'Mot de passe mis à jour',
    dangerEyebrow: 'Zone sensible',
    dangerTitle: 'Supprimer mon compte',
    dangerDesc:
      'Cette action est définitive. Ton abonnement est résilié et toutes tes données sont supprimées sous 30 jours.',
    dangerCta: 'Supprimer mon compte',
    dangerSheetTitle: 'Supprimer définitivement ton compte',
    dangerSheetWarning:
      'En supprimant ton compte, tu perds l’accès à ton historique, tes factures et ton abonnement. Cette action est irréversible.',
    dangerReasonLabel: 'Pourquoi nous quittes-tu ?',
    dangerReasonPlaceholder: 'Choisis une raison',
    dangerReasons: {
      price: 'Trop cher',
      menu: 'Les plats ne me conviennent pas',
      delivery: 'Problème de livraison',
      pause: 'Je préfère mettre en pause',
      other: 'Autre',
    },
    dangerConfirmLabel: 'Tape SUPPRIMER pour confirmer',
    dangerConfirmPlaceholder: 'SUPPRIMER',
    dangerConfirmWord: 'SUPPRIMER',
    dangerConfirmCta: 'Supprimer définitivement',
    toastDeleted: 'Compte supprimé. À bientôt.',
    toastSaved: 'Paramètres enregistrés',
  },
};

const EN: AccountDict = {
  common: {
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    close: 'Close',
    required: 'Required',
    optional: 'Optional',
    comingSoon: 'Coming soon',
    v2: 'v2',
    demoNote: 'Demo mode — no backend connected',
  },
  tabs: {
    payment: 'Payment',
    addresses: 'Addresses',
    profile: 'Profile',
    settings: 'Settings',
  },
  payment: {
    eyebrow: 'My account',
    title: 'Payment & invoices',
    subtitle:
      'Manage your payment method, download invoices and keep your billing address up to date.',
    methodEyebrow: 'Saved card',
    methodTitle: 'Current payment method',
    methodDesc: 'Stripe handles the security — we never store card data.',
    cardExpires: 'Expires {date}',
    editCard: 'Update card',
    editCardTitle: 'Update card',
    editCardSubtitle:
      'Enter the new card details. No charge is made — demo only.',
    cardNumberLabel: 'Card number',
    cardExpiryLabel: 'Expiry (MM/YY)',
    cardCvcLabel: 'CVC',
    cardholderLabel: 'Name on card',
    saveCard: 'Update card',
    toastCardUpdated: 'Card updated',
    invoicesEyebrow: 'History',
    invoicesTitle: 'Invoices',
    invoicesDesc: 'PDFs available after each successful delivery.',
    invoicesDate: 'Date',
    invoicesNumber: 'Number',
    invoicesAmount: 'Amount',
    invoicesStatus: 'Status',
    invoicesDownload: 'PDF',
    invoicePaid: 'Paid',
    invoicePending: 'Pending',
    invoiceRefunded: 'Refunded',
    billingEyebrow: 'Billing',
    billingTitle: 'Billing address',
    billingDesc:
      'We default to your delivery address. Toggle off to use a different one (company, NIPC…).',
    billingSameToggle: 'Same as delivery',
    billingSameDesc: 'Switch off to use a different address.',
    billingName: 'Name or company',
    billingAddress: 'Address',
    billingCity: 'City',
    billingPostal: 'Postal code',
    billingCountry: 'Country',
    billingNipc: 'NIPC (Portugal)',
    billingNipcHint: 'Tax ID — 9 digits. Optional.',
  },
  addresses: {
    eyebrow: 'My account',
    title: 'Delivery addresses',
    subtitle:
      'You have one main address. v2 will let you add others (office, weekend).',
    mainEyebrow: 'Main',
    mainTitle: 'Delivery address',
    mainDesc:
      'Edit in place and save. We validate the postal code against the delivery zone.',
    nameLabel: 'Recipient',
    phoneLabel: 'Phone',
    line1Label: 'Address',
    line2Label: 'Additional info',
    cityLabel: 'City',
    postalLabel: 'Postal code',
    countryLabel: 'Country',
    instructionsLabel: 'Delivery instructions',
    instructionsPlaceholder:
      'Ring the bell, leave with concierge, 3rd floor on the right…',
    zoneOk: 'Zone {zone} · delivery confirmed',
    zoneBlocker:
      'Out of zone. We deliver to Lisboa (1000-1999), Almada (2800-2899) and Caparica (2825-2829).',
    zoneLisboa: 'Lisboa',
    zoneAlmada: 'Almada',
    zoneCaparica: 'Costa da Caparica',
    secondaryEyebrow: 'Secondary addresses',
    secondaryTitle: 'Coming soon',
    secondaryDesc:
      'One delivery address in v1. Multiple addresses (office, weekend) roll out next quarter.',
    billingEyebrow: 'Billing',
    billingTitle: 'Separate billing address',
    billingDesc:
      'Off by default. Toggle on if you bill from a different address (company, NIPC…).',
    billingToggle: 'Use a different address',
    toastSaved: 'Address updated',
    validationRequired: 'This field is required.',
    validationPostal: 'Invalid postal code.',
    validationPhone: 'Invalid phone format.',
  },
  profile: {
    eyebrow: 'My account',
    title: 'Profile & preferences',
    subtitle:
      'Your info, your tastes and the ingredients to avoid. We use it to tailor the menu.',
    personalEyebrow: 'Identity',
    personalTitle: 'Personal information',
    personalDesc:
      'Edit your name, phone or email. Each section saves independently.',
    firstNameLabel: 'First name',
    lastNameLabel: 'Last name',
    emailLabel: 'Email',
    emailHint:
      'To change your email, contact support — we verify identity first.',
    phoneLabel: 'Phone',
    dietEyebrow: 'Diet',
    dietTitle: 'Dietary preferences',
    dietDesc:
      'These preferences shape the proposed menu. v2: active filtering of dishes.',
    diets: {
      standard: 'Standard',
      vegetarian: 'Vegetarian',
      vegan: 'Vegan',
      'high-protein': 'High protein',
      'low-carb': 'Low carb',
      'gluten-free': 'Gluten-free',
    },
    dietHints: {
      standard: 'Everything goes. We mix it up for you.',
      vegetarian: 'No meat, no fish.',
      vegan: '100% plant-based. No animal products.',
      'high-protein': 'Protein-rich dishes, > 30g per serving.',
      'low-carb': 'Under 30g of carbs per dish.',
      'gluten-free': 'Gluten-free dishes, cooked in a dedicated kitchen.',
    },
    allergensEyebrow: 'Allergens',
    allergensTitle: 'Allergens to exclude',
    allergensDesc:
      'Dishes containing these allergens will be automatically excluded from your menu (v2).',
    allergensCount: '{count} selected',
    allergensLabels: {
      gluten: 'Gluten',
      lactose: 'Lactose',
      eggs: 'Eggs',
      nuts: 'Tree nuts (hazelnut, almond…)',
      peanuts: 'Peanuts',
      soy: 'Soy',
      fish: 'Fish',
      crustaceans: 'Crustaceans',
      molluscs: 'Molluscs',
      celery: 'Celery',
      mustard: 'Mustard',
      sesame: 'Sesame',
      sulphites: 'Sulphites',
      lupin: 'Lupin',
    },
    toastSaved: 'Profile updated',
  },
  settings: {
    eyebrow: 'My account',
    title: 'Settings',
    subtitle:
      'Language, notifications, security. You can turn off any email at any time.',
    languageEyebrow: 'Interface',
    languageTitle: 'App language',
    languageDesc:
      'Switches immediately. Content is available in French, English and Portuguese.',
    languageLabel: 'Language',
    notifEyebrow: 'Emails',
    notifTitle: 'Email notifications',
    notifDesc:
      'You only get what you want. We don’t send promo emails.',
    notifMenu: 'Menu selection reminder',
    notifMenuDesc: 'Thursday 9am — to compose your weekly menu.',
    notifOrder: 'Order confirmation',
    notifOrderDesc: 'Sunday 6pm — recap of the selected meals.',
    notifDelivery: 'Delivery',
    notifDeliveryDesc:
      'Monday 5pm — your slot and the courier’s phone number.',
    notifInvoice: 'Invoices',
    notifInvoiceDesc: 'When a new PDF invoice is ready, we share the link.',
    notifChannelsEyebrow: 'WhatsApp & SMS',
    notifChannelsTitle: 'Other channels',
    notifChannelsDesc:
      'Coming soon — WhatsApp and SMS notifications roll out in a future release.',
    notifWhatsapp: 'WhatsApp notifications',
    notifSms: 'SMS notifications',
    passwordEyebrow: 'Security',
    passwordTitle: 'Password',
    passwordDesc:
      'We recommend at least 12 characters mixing letters and digits.',
    passwordChange: 'Change my password',
    passwordDialogTitle: 'Change your password',
    passwordDialogDesc:
      'We ask for the current password to confirm it’s really you.',
    passwordCurrent: 'Current password',
    passwordNew: 'New password',
    passwordConfirm: 'Confirm new password',
    passwordSubmit: 'Update',
    passwordSubmitting: 'One moment…',
    toastPassword: 'Password updated',
    dangerEyebrow: 'Danger zone',
    dangerTitle: 'Delete my account',
    dangerDesc:
      'This is permanent. Your subscription is cancelled and all your data is deleted within 30 days.',
    dangerCta: 'Delete my account',
    dangerSheetTitle: 'Permanently delete your account',
    dangerSheetWarning:
      'Deleting your account removes access to your history, invoices and subscription. This action is irreversible.',
    dangerReasonLabel: 'Why are you leaving?',
    dangerReasonPlaceholder: 'Pick a reason',
    dangerReasons: {
      price: 'Too expensive',
      menu: 'Dishes don’t suit me',
      delivery: 'Delivery issues',
      pause: 'I’d rather pause',
      other: 'Other',
    },
    dangerConfirmLabel: 'Type DELETE to confirm',
    dangerConfirmPlaceholder: 'DELETE',
    dangerConfirmWord: 'DELETE',
    dangerConfirmCta: 'Permanently delete',
    toastDeleted: 'Account deleted. See you around.',
    toastSaved: 'Settings saved',
  },
};

const PT: AccountDict = {
  common: {
    save: 'Guardar',
    cancel: 'Cancelar',
    edit: 'Editar',
    close: 'Fechar',
    required: 'Obrigatório',
    optional: 'Opcional',
    comingSoon: 'Brevemente disponível',
    v2: 'v2',
    demoNote: 'Modo demonstração — sem backend ligado',
  },
  tabs: {
    payment: 'Pagamento',
    addresses: 'Moradas',
    profile: 'Perfil',
    settings: 'Definições',
  },
  payment: {
    eyebrow: 'Minha conta',
    title: 'Pagamento e faturas',
    subtitle:
      'Gere o método de pagamento, descarrega faturas e mantém a morada de faturação atualizada.',
    methodEyebrow: 'Cartão guardado',
    methodTitle: 'Método de pagamento atual',
    methodDesc: 'O Stripe trata da segurança — nada é guardado connosco.',
    cardExpires: 'Expira {date}',
    editCard: 'Atualizar cartão',
    editCardTitle: 'Atualizar cartão',
    editCardSubtitle:
      'Introduz os novos dados. Nenhum débito é feito — apenas demonstração.',
    cardNumberLabel: 'Número do cartão',
    cardExpiryLabel: 'Validade (MM/AA)',
    cardCvcLabel: 'CVC',
    cardholderLabel: 'Nome no cartão',
    saveCard: 'Atualizar cartão',
    toastCardUpdated: 'Cartão atualizado',
    invoicesEyebrow: 'Histórico',
    invoicesTitle: 'Faturas',
    invoicesDesc: 'PDFs disponíveis após cada entrega concluída.',
    invoicesDate: 'Data',
    invoicesNumber: 'Número',
    invoicesAmount: 'Valor',
    invoicesStatus: 'Estado',
    invoicesDownload: 'PDF',
    invoicePaid: 'Paga',
    invoicePending: 'Pendente',
    invoiceRefunded: 'Reembolsada',
    billingEyebrow: 'Faturação',
    billingTitle: 'Morada de faturação',
    billingDesc:
      'Por defeito usamos a tua morada de entrega. Desliga para usar outra (empresa, NIPC…).',
    billingSameToggle: 'Igual à entrega',
    billingSameDesc: 'Desliga para introduzir outra morada.',
    billingName: 'Nome ou empresa',
    billingAddress: 'Morada',
    billingCity: 'Cidade',
    billingPostal: 'Código postal',
    billingCountry: 'País',
    billingNipc: 'NIPC (Portugal)',
    billingNipcHint: 'Número fiscal — 9 dígitos. Opcional.',
  },
  addresses: {
    eyebrow: 'Minha conta',
    title: 'Moradas de entrega',
    subtitle:
      'Tens uma morada principal. A v2 vai permitir adicionar outras (escritório, fim de semana).',
    mainEyebrow: 'Principal',
    mainTitle: 'Morada de entrega',
    mainDesc:
      'Edita no sítio e guarda. Validamos o código postal contra a zona de entrega.',
    nameLabel: 'Destinatário',
    phoneLabel: 'Telefone',
    line1Label: 'Morada',
    line2Label: 'Informação adicional',
    cityLabel: 'Cidade',
    postalLabel: 'Código postal',
    countryLabel: 'País',
    instructionsLabel: 'Instruções de entrega',
    instructionsPlaceholder:
      'Tocar à campainha, entregar à portaria, 3.º piso à direita…',
    zoneOk: 'Zona {zone} · entrega confirmada',
    zoneBlocker:
      'Fora da zona. Entregamos Lisboa (1000-1999), Almada (2800-2899) e Caparica (2825-2829).',
    zoneLisboa: 'Lisboa',
    zoneAlmada: 'Almada',
    zoneCaparica: 'Costa da Caparica',
    secondaryEyebrow: 'Moradas secundárias',
    secondaryTitle: 'Brevemente disponível',
    secondaryDesc:
      'Uma única morada de entrega na v1. Várias moradas (escritório, fim de semana) no próximo trimestre.',
    billingEyebrow: 'Faturação',
    billingTitle: 'Morada de faturação separada',
    billingDesc:
      'Desativada por defeito. Ativa se faturas para outra morada (empresa, NIPC…).',
    billingToggle: 'Usar uma morada diferente',
    toastSaved: 'Morada atualizada',
    validationRequired: 'Campo obrigatório.',
    validationPostal: 'Código postal inválido.',
    validationPhone: 'Formato de telefone inválido.',
  },
  profile: {
    eyebrow: 'Minha conta',
    title: 'Perfil e preferências',
    subtitle:
      'A tua informação, os teus gostos e os ingredientes a evitar. Usamos isto para personalizar o menu.',
    personalEyebrow: 'Identidade',
    personalTitle: 'Informações pessoais',
    personalDesc:
      'Edita nome, telefone ou email. Cada secção guarda de forma independente.',
    firstNameLabel: 'Primeiro nome',
    lastNameLabel: 'Apelido',
    emailLabel: 'Email',
    emailHint:
      'Para mudar o email, contacta o apoio — verificamos a identidade primeiro.',
    phoneLabel: 'Telefone',
    dietEyebrow: 'Dieta',
    dietTitle: 'Preferências alimentares',
    dietDesc:
      'Estas preferências orientam o menu proposto. Na v2: filtragem ativa de pratos.',
    diets: {
      standard: 'Standard',
      vegetarian: 'Vegetariano',
      vegan: 'Vegan',
      'high-protein': 'Rica em proteína',
      'low-carb': 'Pobre em hidratos',
      'gluten-free': 'Sem glúten',
    },
    dietHints: {
      standard: 'Tudo é possível. Variamos por ti.',
      vegetarian: 'Sem carne nem peixe.',
      vegan: '100% vegetal. Sem produtos animais.',
      'high-protein': 'Pratos ricos em proteína, > 30g por porção.',
      'low-carb': 'Menos de 30g de hidratos por prato.',
      'gluten-free': 'Pratos sem glúten, cozinhados em cozinha dedicada.',
    },
    allergensEyebrow: 'Alergénios',
    allergensTitle: 'Alergénios a excluir',
    allergensDesc:
      'Os pratos que contenham estes alergénios serão automaticamente excluídos (v2).',
    allergensCount: '{count} selecionado(s)',
    allergensLabels: {
      gluten: 'Glúten',
      lactose: 'Lactose',
      eggs: 'Ovos',
      nuts: 'Frutos secos (avelãs, amêndoas…)',
      peanuts: 'Amendoins',
      soy: 'Soja',
      fish: 'Peixe',
      crustaceans: 'Crustáceos',
      molluscs: 'Moluscos',
      celery: 'Aipo',
      mustard: 'Mostarda',
      sesame: 'Sésamo',
      sulphites: 'Sulfitos',
      lupin: 'Tremoço',
    },
    toastSaved: 'Perfil atualizado',
  },
  settings: {
    eyebrow: 'Minha conta',
    title: 'Definições',
    subtitle:
      'Idioma, notificações, segurança. Podes desativar emails a qualquer momento.',
    languageEyebrow: 'Interface',
    languageTitle: 'Idioma da aplicação',
    languageDesc:
      'Muda imediatamente. O conteúdo está disponível em francês, inglês e português.',
    languageLabel: 'Idioma',
    notifEyebrow: 'Emails',
    notifTitle: 'Notificações por email',
    notifDesc:
      'Recebes apenas o que quiseres. Não enviamos promoções.',
    notifMenu: 'Lembrete de seleção de menu',
    notifMenuDesc: 'Quinta-feira 9h — para compores o teu menu da semana.',
    notifOrder: 'Confirmação de encomenda',
    notifOrderDesc: 'Domingo 18h — resumo dos pratos escolhidos.',
    notifDelivery: 'Entrega',
    notifDeliveryDesc:
      'Segunda 17h — o teu horário e o número do estafeta.',
    notifInvoice: 'Faturas',
    notifInvoiceDesc:
      'Quando uma nova fatura PDF está pronta, partilhamos o link.',
    notifChannelsEyebrow: 'WhatsApp & SMS',
    notifChannelsTitle: 'Outros canais',
    notifChannelsDesc:
      'Brevemente — notificações WhatsApp e SMS chegam numa versão futura.',
    notifWhatsapp: 'Notificações WhatsApp',
    notifSms: 'Notificações SMS',
    passwordEyebrow: 'Segurança',
    passwordTitle: 'Palavra-passe',
    passwordDesc:
      'Recomendamos pelo menos 12 caracteres, misturando letras e números.',
    passwordChange: 'Mudar a palavra-passe',
    passwordDialogTitle: 'Mudar a palavra-passe',
    passwordDialogDesc:
      'Pedimos a palavra-passe atual para confirmar que és tu.',
    passwordCurrent: 'Palavra-passe atual',
    passwordNew: 'Nova palavra-passe',
    passwordConfirm: 'Confirmar a nova palavra-passe',
    passwordSubmit: 'Atualizar',
    passwordSubmitting: 'Um momento…',
    toastPassword: 'Palavra-passe atualizada',
    dangerEyebrow: 'Zona crítica',
    dangerTitle: 'Eliminar a minha conta',
    dangerDesc:
      'Ação permanente. A assinatura é cancelada e os dados são eliminados em 30 dias.',
    dangerCta: 'Eliminar a minha conta',
    dangerSheetTitle: 'Eliminar definitivamente a tua conta',
    dangerSheetWarning:
      'Ao eliminar a conta perdes acesso ao histórico, faturas e assinatura. Esta ação é irreversível.',
    dangerReasonLabel: 'Porque é que sais?',
    dangerReasonPlaceholder: 'Escolhe uma razão',
    dangerReasons: {
      price: 'Demasiado caro',
      menu: 'Os pratos não me convêm',
      delivery: 'Problemas de entrega',
      pause: 'Prefiro fazer pausa',
      other: 'Outro',
    },
    dangerConfirmLabel: 'Escreve ELIMINAR para confirmar',
    dangerConfirmPlaceholder: 'ELIMINAR',
    dangerConfirmWord: 'ELIMINAR',
    dangerConfirmCta: 'Eliminar definitivamente',
    toastDeleted: 'Conta eliminada. Até breve.',
    toastSaved: 'Definições guardadas',
  },
};

const DICTS: Record<Locale, AccountDict> = { fr: FR, en: EN, pt: PT };

export function getAccountDict(locale: Locale): AccountDict {
  return DICTS[locale];
}
