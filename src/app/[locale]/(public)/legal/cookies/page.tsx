import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { LegalLayout } from '@/components/legal/LegalLayout';
import { LEGAL_CONTENT } from '@/components/legal/content';
import { ensureLocale } from '@/components/legal/locale';

interface CookiesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CookiesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = ensureLocale(locale);
  const content = LEGAL_CONTENT.cookies[typedLocale];
  return {
    title: content.title,
    description: content.intro,
  };
}

export default async function CookiesPage({ params }: CookiesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = ensureLocale(locale);

  return <LegalLayout pageKey="cookies" locale={typedLocale} />;
}
