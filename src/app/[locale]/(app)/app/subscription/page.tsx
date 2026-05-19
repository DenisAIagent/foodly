import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { SubscriptionView } from '@/components/app/subscription/SubscriptionView';
import { getSubscriptionCopy } from '@/components/app/subscription/dict';

type PageParams = {
  locale: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) {
    return {};
  }
  const copy = getSubscriptionCopy(locale as Locale);
  return {
    title: copy.meta.title,
    description: copy.meta.description,
  };
}

export default async function AppSubscriptionPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { locale } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return <SubscriptionView locale={locale as Locale} />;
}
