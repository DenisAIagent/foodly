import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';

import { Link, type Locale } from '@/i18n/routing';
import { AuthCard } from '@/components/auth/AuthCard';
import { LoginForm } from '@/components/auth/LoginForm';

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth' });
  return { title: t('login_title') };
}

export default async function LoginPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'auth' });

  return (
    <div className="flex w-full flex-col gap-6">
      <AuthCard
        title={t('login_title')}
        subtitle={t('login_subtitle')}
        eyebrow={
          <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/15 bg-[color:var(--color-forest)]/[0.04] px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[color:var(--color-forest-deep)]">
            <Sparkles
              className="h-3 w-3 text-[color:var(--color-sport-orange)]"
              aria-hidden="true"
            />
            Foodly
          </span>
        }
        footer={
          <p className="text-center text-sm text-[color:var(--color-ash)]">
            {t('no_account')}{' '}
            <Link
              href="/auth/signup"
              className="font-medium text-[color:var(--color-forest)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
            >
              {t('create_account')}
            </Link>
          </p>
        }
      >
        <LoginForm />
      </AuthCard>

      <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--color-stone)]">
        {t('social_proof')}
      </p>
    </div>
  );
}
