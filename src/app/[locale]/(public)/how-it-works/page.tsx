import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { CtaBand } from '@/components/how-it-works/CtaBand';
import { Hero } from '@/components/how-it-works/Hero';
import { LogisticsSection } from '@/components/how-it-works/LogisticsSection';
import { TechSection } from '@/components/how-it-works/TechSection';
import { TimelineSection } from '@/components/how-it-works/TimelineSection';
import { getDict, resolveLocale } from '@/components/how-it-works/dict';

interface HowItWorksPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HowItWorksPageProps): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(resolveLocale(locale));
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function HowItWorksPage({ params }: HowItWorksPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const dict = getDict(resolveLocale(locale));

  return (
    <>
      <Hero dict={dict.hero} steps={dict.timeline.steps} />
      <TimelineSection dict={dict.timeline} />
      <TechSection dict={dict.tech} />
      <LogisticsSection dict={dict.logistics} />
      <CtaBand dict={dict.cta} />
    </>
  );
}
