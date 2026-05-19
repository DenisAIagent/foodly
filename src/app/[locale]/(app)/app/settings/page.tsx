import { setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { SettingsPageClient } from '@/components/app/account/SettingsPageClient';
import { getAccountDict } from '@/components/app/account/dict';

interface PageProps {
  readonly params: Promise<{ locale: string }>;
}

export default async function AppSettingsPage({ params }: PageProps) {
  const { locale } = await params;
  const safeLocale = (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
  setRequestLocale(safeLocale);

  const dict = getAccountDict(safeLocale);

  return <SettingsPageClient dict={dict} locale={safeLocale} />;
}
