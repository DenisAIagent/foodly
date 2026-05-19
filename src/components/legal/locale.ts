import { routing, type Locale } from '@/i18n/routing';

/**
 * Narrow an untyped locale string into a `Locale`, falling back to the default
 * locale if the incoming value is not part of the supported set.
 *
 * Avoids spreading `as Locale` casts across the legal pages.
 */
export function ensureLocale(locale: string): Locale {
  return (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
}
