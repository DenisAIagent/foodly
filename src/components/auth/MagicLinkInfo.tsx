'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MagicLinkInfoProps {
  email: string;
  /** Resend countdown in seconds. Defaults to 30 for login, 60 for verify. */
  initialSeconds?: number;
  onResend: () => void | Promise<void>;
  onChangeEmail?: () => void;
  changeEmailLabel?: string;
}

/**
 * Confirmation card body shown after a magic link has been requested.
 * Renders an animated Mail icon, the email it was sent to, and a resend
 * control gated behind a countdown.
 */
export function MagicLinkInfo({
  email,
  initialSeconds = 30,
  onResend,
  onChangeEmail,
  changeEmailLabel,
}: MagicLinkInfoProps) {
  const t = useTranslations('auth');
  const [seconds, setSeconds] = useState(initialSeconds);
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
      await onResend();
      setSeconds(initialSeconds);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--color-sport-orange)]/10">
        <motion.span
          aria-hidden="true"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 rounded-full bg-[color:var(--color-sport-orange)]/25"
        />
        <Mail
          className="relative h-7 w-7 text-[color:var(--color-sport-orange)]"
          aria-hidden="true"
        />
      </div>

      <h2 className="font-display text-xl font-semibold text-[color:var(--color-forest-deep)]">
        {t('magic_sent_title')}
      </h2>
      <p
        className="mt-2 max-w-sm text-sm leading-relaxed text-[color:var(--color-ash)]"
        dangerouslySetInnerHTML={{
          __html: t.raw('magic_sent_body').toString().replace('{email}', escapeHtml(email)),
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

        {onChangeEmail ? (
          <button
            type="button"
            onClick={onChangeEmail}
            className="inline-flex items-center gap-1.5 text-sm text-[color:var(--color-ash)] underline-offset-4 transition-colors hover:text-[color:var(--color-forest)] hover:underline focus-visible:outline-none focus-visible:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {changeEmailLabel ?? t('verify_wrong_email')}
          </button>
        ) : null}
      </div>
    </motion.div>
  );
}

/**
 * Minimal HTML escape — we only render dangerouslySetInnerHTML to support
 * the <strong> emphasis around the user's email coming from i18n. The
 * email itself must be escaped because it originates from user input.
 */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
