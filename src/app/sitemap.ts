import type { MetadataRoute } from 'next';

import { routing } from '@/i18n/routing';

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://foodly.app'
).replace(/\/$/, '');

type Pathname = keyof typeof routing.pathnames;
type ChangeFrequency = MetadataRoute.Sitemap[number]['changeFrequency'];

/**
 * Public-facing routes only. Auth, onboarding, and app routes are
 * intentionally excluded from the sitemap (and the matching robots.ts
 * disallows them).
 */
const PUBLIC_ROUTES: Pathname[] = [
  '/',
  '/how-it-works',
  '/menu',
  '/pricing',
  '/faq',
  '/contact',
  '/about',
  '/legal/terms',
  '/legal/privacy',
  '/legal/cookies',
  '/legal/mentions',
];

const PRIORITY_BY_ROUTE: Record<string, number> = {
  '/': 1.0,
  '/how-it-works': 0.9,
  '/menu': 0.9,
  '/pricing': 0.9,
  '/faq': 0.7,
  '/about': 0.7,
  '/contact': 0.6,
  '/legal/terms': 0.3,
  '/legal/privacy': 0.3,
  '/legal/cookies': 0.3,
  '/legal/mentions': 0.3,
};

const CHANGE_FREQ_BY_ROUTE: Record<string, ChangeFrequency> = {
  '/': 'weekly',
  '/how-it-works': 'monthly',
  '/menu': 'weekly',
  '/pricing': 'monthly',
  '/faq': 'monthly',
  '/about': 'monthly',
  '/contact': 'yearly',
  '/legal/terms': 'yearly',
  '/legal/privacy': 'yearly',
  '/legal/cookies': 'yearly',
  '/legal/mentions': 'yearly',
};

/**
 * Resolve the localized URL for a given (internal) pathname + locale.
 * - Default locale (fr) is served from the root: `/` or `/comment-ca-marche`.
 * - Other locales are prefixed: `/en/how-it-works`, `/pt/como-funciona`.
 */
function buildLocalizedUrl(pathname: Pathname, locale: string): string {
  const config = routing.pathnames[pathname];

  let localizedPath: string;
  if (typeof config === 'string') {
    localizedPath = config;
  } else {
    const entry = (config as Record<string, string>)[locale];
    localizedPath = entry ?? pathname;
  }

  const isDefaultLocale = locale === routing.defaultLocale;
  const isRoot = localizedPath === '/';

  if (isDefaultLocale) {
    return isRoot ? `${SITE_URL}/` : `${SITE_URL}${localizedPath}`;
  }

  return isRoot
    ? `${SITE_URL}/${locale}`
    : `${SITE_URL}/${locale}${localizedPath}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return PUBLIC_ROUTES.flatMap((pathname) => {
    const languages: Record<string, string> = {};
    for (const loc of routing.locales) {
      languages[loc] = buildLocalizedUrl(pathname, loc);
    }
    // hreflang `x-default` points at the canonical default-locale URL.
    languages['x-default'] = buildLocalizedUrl(pathname, routing.defaultLocale);

    return routing.locales.map((locale) => ({
      url: buildLocalizedUrl(pathname, locale),
      lastModified,
      changeFrequency: CHANGE_FREQ_BY_ROUTE[pathname] ?? 'monthly',
      priority: PRIORITY_BY_ROUTE[pathname] ?? 0.5,
      alternates: { languages },
    }));
  });
}
