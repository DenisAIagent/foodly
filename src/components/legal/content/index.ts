import type { Locale } from '@/i18n/routing';
import type {
  LegalCrossLink,
  LegalDictionary,
  LegalPageKey,
} from '../types';

import { termsFr } from './terms-fr';
import { termsEn } from './terms-en';
import { termsPt } from './terms-pt';

import { privacyFr } from './privacy-fr';
import { privacyEn } from './privacy-en';
import { privacyPt } from './privacy-pt';

import { cookiesFr } from './cookies-fr';
import { cookiesEn } from './cookies-en';
import { cookiesPt } from './cookies-pt';

import { mentionsFr } from './mentions-fr';
import { mentionsEn } from './mentions-en';
import { mentionsPt } from './mentions-pt';

export const LEGAL_CONTENT: LegalDictionary = {
  terms: { fr: termsFr, en: termsEn, pt: termsPt },
  privacy: { fr: privacyFr, en: privacyEn, pt: privacyPt },
  cookies: { fr: cookiesFr, en: cookiesEn, pt: cookiesPt },
  mentions: { fr: mentionsFr, en: mentionsEn, pt: mentionsPt },
};

const CROSS_LINK_LABELS: Record<LegalPageKey, Record<Locale, string>> = {
  terms: { fr: 'Conditions générales', en: 'Terms', pt: 'Condições gerais' },
  privacy: {
    fr: 'Politique de confidentialité',
    en: 'Privacy',
    pt: 'Política de privacidade',
  },
  cookies: {
    fr: 'Politique cookies',
    en: 'Cookies',
    pt: 'Política de cookies',
  },
  mentions: {
    fr: 'Mentions légales',
    en: 'Legal notice',
    pt: 'Avisos legais',
  },
};

const CROSS_LINK_HREFS: Record<LegalPageKey, LegalCrossLink['href']> = {
  terms: '/legal/terms',
  privacy: '/legal/privacy',
  cookies: '/legal/cookies',
  mentions: '/legal/mentions',
};

/** All sibling legal links for a given current page and locale. */
export function getSiblingLinks(
  current: LegalPageKey,
  locale: Locale,
): readonly LegalCrossLink[] {
  const all: LegalPageKey[] = ['terms', 'privacy', 'cookies', 'mentions'];
  return all
    .filter((key) => key !== current)
    .map((key) => ({
      key,
      href: CROSS_LINK_HREFS[key],
      label: CROSS_LINK_LABELS[key][locale],
    }));
}
