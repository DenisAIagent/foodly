import { Suspense } from 'react';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

import { type Locale } from '@/i18n/routing';
import { AuthCard } from '@/components/auth/AuthCard';
import { VerifyClient } from '@/components/auth/VerifyClient';

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth' });
  return { title: t('verify_title') };
}

export default async function VerifyPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'auth' });

  return (
    <AuthCard title={t('verify_title')}>
      <Suspense
        fallback={
          <div className="flex h-40 items-center justify-center text-sm text-[color:var(--color-stone)]">
            {/* small placeholder during search-param hydration */}
            …
          </div>
        }
      >
        <VerifyClient />
      </Suspense>
    </AuthCard>
  );
}
