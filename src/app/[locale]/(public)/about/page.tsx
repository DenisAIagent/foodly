import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { AboutHero } from '@/components/about/AboutHero';
import { Commitments } from '@/components/about/Commitments';
import { JoinCta } from '@/components/about/JoinCta';
import { Manifesto } from '@/components/about/Manifesto';
import { ProducersMap } from '@/components/about/ProducersMap';
import { TeamSection } from '@/components/about/TeamSection';
import { getAboutCopy } from '@/components/about/dict';

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getAboutCopy(locale);
  return {
    title: copy.page_title,
    description: copy.hero_lede,
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getAboutCopy(locale);

  return (
    <>
      <AboutHero copy={copy} />
      <Manifesto copy={copy} />
      <TeamSection copy={copy} />
      <ProducersMap copy={copy} />
      <Commitments copy={copy} />
      <JoinCta copy={copy} />
    </>
  );
}
