import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { routing, type Locale } from '@/i18n/routing';
import { SAMPLE_DISHES } from '@/data/sample-dishes';
import { DishCardGrid } from '@/components/menu-public/DishCardGrid';
import { EndCtaBand } from '@/components/menu-public/EndCtaBand';
import { FilterChips } from '@/components/menu-public/FilterChips';
import { MenuHero } from '@/components/menu-public/MenuHero';
import { StickyCta } from '@/components/menu-public/StickyCta';
import { getMenuDict } from '@/components/menu-public/dictionary';

const META: Readonly<Record<Locale, { title: string; description: string }>> = {
  fr: {
    title: 'Le menu de cette semaine',
    description:
      '15 plats imaginés par notre chef, livrés chaque lundi à Lisbonne. Nutrition, allergènes et provenance affichés en clair.',
  },
  en: {
    title: 'This week’s menu',
    description:
      '15 chef-designed dishes delivered every Monday in Lisbon. Nutrition, allergens and sourcing shown up front.',
  },
  pt: {
    title: 'O menu desta semana',
    description:
      '15 pratos do chef entregues todas as segundas em Lisboa. Nutrição, alergénios e origem à vista.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
  const meta = META[safeLocale];

  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: `${meta.title} — Foodly`,
      description: meta.description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${meta.title} — Foodly`,
      description: meta.description,
    },
  };
}

interface MenuPageProps {
  readonly params: Promise<{ locale: string }>;
}

/**
 * Public read-only menu teaser (PRD §7.3).
 *
 * Server component: builds a localized dictionary, renders the hero, the
 * decorative filter chip row, the dish grid (client island for the dialog
 * state), the end CTA band, and the sticky CTA.
 */
export default async function MenuPage({ params }: MenuPageProps) {
  const { locale } = await params;
  const safeLocale = (routing.locales as readonly string[]).includes(locale)
    ? (locale as Locale)
    : routing.defaultLocale;
  setRequestLocale(safeLocale);

  const dict = getMenuDict(safeLocale);

  return (
    <>
      <MenuHero dict={dict} dishCount={SAMPLE_DISHES.length} />
      <FilterChips dict={dict} />
      <DishCardGrid
        dishes={SAMPLE_DISHES}
        locale={safeLocale}
      />
      <EndCtaBand dict={dict} />
      <StickyCta dict={dict} />
    </>
  );
}
