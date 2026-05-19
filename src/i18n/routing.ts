import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['fr', 'en', 'pt'],
  defaultLocale: 'fr',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/how-it-works': {
      fr: '/comment-ca-marche',
      en: '/how-it-works',
      pt: '/como-funciona',
    },
    '/menu': {
      fr: '/menu',
      en: '/menu',
      pt: '/menu',
    },
    '/pricing': {
      fr: '/tarifs',
      en: '/pricing',
      pt: '/precos',
    },
    '/faq': {
      fr: '/faq',
      en: '/faq',
      pt: '/faq',
    },
    '/contact': {
      fr: '/contact',
      en: '/contact',
      pt: '/contacto',
    },
    '/about': {
      fr: '/a-propos',
      en: '/about',
      pt: '/sobre',
    },
    '/legal/terms': {
      fr: '/legal/cgv',
      en: '/legal/terms',
      pt: '/legal/termos',
    },
    '/legal/privacy': {
      fr: '/legal/confidentialite',
      en: '/legal/privacy',
      pt: '/legal/privacidade',
    },
    '/legal/cookies': {
      fr: '/legal/cookies',
      en: '/legal/cookies',
      pt: '/legal/cookies',
    },
    '/legal/mentions': {
      fr: '/legal/mentions-legales',
      en: '/legal/legal-notice',
      pt: '/legal/aviso-legal',
    },
    '/auth/login': '/auth/login',
    '/auth/signup': '/auth/signup',
    '/auth/verify': '/auth/verify',
    '/onboarding/plan': '/onboarding/plan',
    '/onboarding/address': '/onboarding/address',
    '/onboarding/payment': '/onboarding/payment',
    '/onboarding/welcome': '/onboarding/welcome',
    '/app': '/app',
    '/app/menu': '/app/menu',
    '/app/order': '/app/order',
    '/app/history': '/app/history',
    '/app/subscription': '/app/subscription',
    '/app/payment': '/app/payment',
    '/app/addresses': '/app/addresses',
    '/app/profile': '/app/profile',
    '/app/settings': '/app/settings',
  },
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
