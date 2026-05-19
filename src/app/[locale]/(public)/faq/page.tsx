import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { FaqExperience } from '@/components/faq/FaqExperience';
import { FaqContactCta } from '@/components/faq/FaqContactCta';
import {
  FAQ_CATEGORY_ORDER,
  FAQ_DATA,
  FAQ_FLAT_ENTRIES,
  type FaqLocale,
} from '@/data/faq-questions';
import { routing } from '@/i18n/routing';

interface FaqPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: FaqPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'faq' });

  return {
    title: t('eyebrow'),
    description: t('subtitle'),
    alternates: {
      canonical: `/${locale}/faq`,
    },
  };
}

/**
 * Build the Schema.org `FAQPage` JSON-LD payload for the requested locale.
 *
 * We emit the schema on every locale so each market is independently
 * indexable. Rich Results requires `mainEntity` with `Question` →
 * `acceptedAnswer` (Answer) shape.
 */
function buildFaqJsonLd(locale: FaqLocale): string {
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_FLAT_ENTRIES.map(({ entry }) => ({
      '@type': 'Question',
      name: entry.question[locale],
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer[locale],
      },
    })),
  };
  return JSON.stringify(payload);
}

export default async function FaqPage({ params }: FaqPageProps) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    // Defensive; the middleware handles this, but keeps TS happy.
    return null;
  }

  const typedLocale = locale as FaqLocale;
  setRequestLocale(typedLocale);

  // Eagerly resolve entries by category so the client component receives an
  // already-shaped Record (no work to do at the boundary).
  const entriesByCategory = FAQ_CATEGORY_ORDER.reduce(
    (acc, category) => {
      acc[category] = FAQ_DATA[category];
      return acc;
    },
    {} as Record<(typeof FAQ_CATEGORY_ORDER)[number], (typeof FAQ_DATA)[(typeof FAQ_CATEGORY_ORDER)[number]]>,
  );

  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD must be a raw string in the DOM. Using dangerouslySetInnerHTML
        // is the standard Next.js pattern here; the payload is built from a
        // typed, hard-coded dataset, so there is no injection surface.
        dangerouslySetInnerHTML={{ __html: buildFaqJsonLd(typedLocale) }}
      />
      <FaqExperience locale={typedLocale} entriesByCategory={entriesByCategory} />
      <FaqContactCta />
    </>
  );
}
