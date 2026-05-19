import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { LegalLayout } from '@/components/legal/LegalLayout';
import { LEGAL_CONTENT } from '@/components/legal/content';
import { ensureLocale } from '@/components/legal/locale';

interface TermsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: TermsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = ensureLocale(locale);
  const content = LEGAL_CONTENT.terms[typedLocale];
  return {
    title: content.title,
    description: content.intro,
  };
}

export default async function TermsPage({ params }: TermsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = ensureLocale(locale);

  return <LegalLayout pageKey="terms" locale={typedLocale} />;
}
