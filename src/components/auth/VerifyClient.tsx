'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, FlaskConical } from 'lucide-react';
import { toast } from 'sonner';

import { Link, useRouter } from '@/i18n/routing';
import { Button } from '@/components/ui/button';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export function VerifyClient() {
  const t = useTranslations('auth');
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawEmail = searchParams.get('email') ?? '';
  const email = useMemo(() => rawEmail.trim().slice(0, 254), [rawEmail]);

  const [seconds, setSeconds] = useState(60);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [seconds]);

  const canResend = seconds <= 0 && !isResending;

  const handleResend = async () => {
    if (!canResend) return;
    setIsResending(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success(t('magic_resent_toast'));
      setSeconds(60);
    } finally {
      setIsResending(false);
    }
  };

  const simulateConfirmation = () => {
    toast.success(t('signup_success_toast'));
    router.push('/onboarding/plan');
  };

  if (!email) {
    return (
      <div className="text-center">
        <p className="text-sm text-[color:var(--color-ash)]">{t('verify_no_email')}</p>
        <div className="mt-4">
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--color-forest)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t('verify_back_to_signup')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[color:var(--color-sport-orange)]/10">
        <motion.span
          aria-hidden="true"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 rounded-full bg-[color:var(--color-sport-orange)]/25"
        />
        <Mail
          className="relative h-9 w-9 text-[color:var(--color-sport-orange)]"
          aria-hidden="true"
        />
      </div>

      <p
        className="max-w-sm text-[0.9375rem] leading-relaxed text-[color:var(--color-ash)]"
        dangerouslySetInnerHTML={{
          __html: t.raw('verify_body').toString().replace('{email}', escapeHtml(email)),
        }}
      />

      <div className="mt-6 flex w-full flex-col items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="md"
          disabled={!canResend}
          onClick={handleResend}
          className="w-full"
        >
          {canResend ? t('magic_resend') : t('magic_resend_in', { seconds })}
        </Button>

        <Link
          href="/auth/signup"
          className="inline-flex items-center gap-1.5 text-sm text-[color:var(--color-ash)] underline-offset-4 transition-colors hover:text-[color:var(--color-forest)] hover:underline focus-visible:outline-none focus-visible:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {t('verify_wrong_email')}
        </Link>
      </div>

      <div className="mt-8 w-full border-t border-dashed border-[color:var(--color-fog)] pt-5">
        <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[color:var(--color-warning)]">
          <FlaskConical className="h-3 w-3" aria-hidden="true" />
          {t('dev_note')}
        </p>
        <Button
          type="button"
          variant="forest"
          size="md"
          onClick={simulateConfirmation}
          className="w-full"
        >
          {t('dev_simulate')}
        </Button>
      </div>
    </motion.div>
  );
}
