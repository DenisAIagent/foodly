import { setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { AddressesPageClient } from '@/components/app/account/AddressesPageClient';
import { getAccountDict } from '@/components/app/account/dict';

interface PageProps {
  readonly params: Promise<{ locale: string }>;
}

export default async function AppAddressesPage({ params }: PageProps) {
  const { locale } = await params;
  const safeLocale = (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
  setRequestLocale(safeLocale);

  const dict = getAccountDict(safeLocale);

  return <AddressesPageClient dict={dict} />;
}
