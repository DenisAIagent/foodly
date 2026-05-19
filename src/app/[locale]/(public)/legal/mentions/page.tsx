import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { LegalLayout } from '@/components/legal/LegalLayout';
import { LEGAL_CONTENT } from '@/components/legal/content';
import { ensureLocale } from '@/components/legal/locale';

interface MentionsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: MentionsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = ensureLocale(locale);
  const content = LEGAL_CONTENT.mentions[typedLocale];
  return {
    title: content.title,
    description: content.intro,
  };
}

export default async function MentionsPage({ params }: MentionsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = ensureLocale(locale);

  return <LegalLayout pageKey="mentions" locale={typedLocale} />;
}
