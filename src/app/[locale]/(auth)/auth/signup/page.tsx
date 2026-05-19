import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

import { Link, type Locale } from '@/i18n/routing';
import { AuthCard } from '@/components/auth/AuthCard';
import { SignupForm } from '@/components/auth/SignupForm';
import { StepIndicator } from '@/components/auth/StepIndicator';

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'auth' });
  return { title: t('signup_title') };
}

export default async function SignupPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'auth' });

  return (
    <div className="flex w-full flex-col gap-6">
      <StepIndicator
        current={1}
        steps={[
          { id: 'account', label: t('step_account') },
          { id: 'address', label: t('step_address') },
          { id: 'payment', label: t('step_payment') },
        ]}
      />

      <AuthCard
        title={t('signup_title')}
        subtitle={t('signup_subtitle')}
        footer={
          <p className="text-center text-sm text-[color:var(--color-ash)]">
            {t('have_account')}{' '}
            <Link
              href="/auth/login"
              className="font-medium text-[color:var(--color-forest)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
            >
              {t('sign_in')}
            </Link>
          </p>
        }
      >
        <SignupForm />
      </AuthCard>
    </div>
  );
}
