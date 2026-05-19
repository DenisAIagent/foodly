import { setRequestLocale } from 'next-intl/server';

import { Hero } from '@/components/landing/Hero';
import { ProofBar } from '@/components/landing/ProofBar';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { MenuPreview } from '@/components/landing/MenuPreview';
import { Plans } from '@/components/landing/Plans';
import { Philosophy } from '@/components/landing/Philosophy';
import { Testimonials } from '@/components/landing/Testimonials';
import { FaqTeaser } from '@/components/landing/FaqTeaser';
import { FinalCta } from '@/components/landing/FinalCta';
import { getCopy } from '@/components/landing/dict';

interface LandingPageProps {
  params: Promise<{ locale: string }>;
}

export default async function LandingPage({ params }: LandingPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getCopy(locale);

  return (
    <>
      <Hero copy={copy} />
      <ProofBar copy={copy} />
      <HowItWorks copy={copy} />
      <MenuPreview copy={copy} />
      <Plans copy={copy} />
      <Philosophy copy={copy} />
      <Testimonials copy={copy} />
      <FaqTeaser copy={copy} />
      <FinalCta copy={copy} />
    </>
  );
}
