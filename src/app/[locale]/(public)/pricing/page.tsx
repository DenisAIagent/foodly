import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { ComparisonTable } from '@/components/pricing/ComparisonTable';
import { PlanCards } from '@/components/pricing/PlanCards';
import { PricingCta } from '@/components/pricing/PricingCta';
import { PricingFaq } from '@/components/pricing/PricingFaq';
import { PricingHero } from '@/components/pricing/PricingHero';
import { getPricingCopy } from '@/components/pricing/dict';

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
  const copy = getPricingCopy(locale as Locale);
  return {
    title: copy.hero.eyebrow,
    description: copy.hero.subheading,
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);
  const copy = getPricingCopy(typedLocale);

  return (
    <>
      <PricingHero copy={copy.hero} />
      <PlanCards copy={copy.plans} />
      <ComparisonTable copy={copy.comparison} />
      <PricingFaq copy={copy.faq} />
      <PricingCta copy={copy.cta} />
    </>
  );
}
