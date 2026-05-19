'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { Mail, ArrowRight, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FieldError } from './FieldError';
import { MagicLinkInfo } from './MagicLinkInfo';

interface EmailFormProps {
  /** Submit copy ("Send me a magic link" or "Create my account") */
  submitLabel: string;
  /** Render mode — login uses 30s resend, signup uses 60s. */
  resendSeconds?: number;
  /** Override the post-submit behaviour. Default shows the inline confirmation. */
  onSubmit?: (email: string) => Promise<void> | void;
  /** When true, no inline confirmation — used by signup which redirects. */
  redirectMode?: boolean;
}

const buildSchema = (messages: { invalid: string; required: string }) =>
  z.object({
    email: z
      .string()
      .min(1, messages.required)
      .email(messages.invalid)
      .max(254),
  });

type FormValues = { email: string };

/**
 * Magic-link form. Validates email shape, simulates a 700 ms API call,
 * then crossfades into a confirmation panel (unless redirectMode is set —
 * signup uses redirectMode and the page handles routing).
 */
export function EmailForm({
  submitLabel,
  resendSeconds = 30,
  onSubmit,
  redirectMode = false,
}: EmailFormProps) {
  const t = useTranslations('auth');
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const schema = buildSchema({
    invalid: t('email_invalid'),
    required: t('field_required'),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: { email: '' },
  });

  const submit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(values.email);
        if (redirectMode) return;
      } else {
        // Simulated API latency to make the UI feel honest.
        await new Promise((resolve) => setTimeout(resolve, 700));
      }
      setSentEmail(values.email);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!sentEmail) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
  };

  const handleChangeEmail = () => {
    setSentEmail(null);
    reset();
  };

  return (
    <div className="min-h-[16rem]">
      <AnimatePresence mode="wait" initial={false}>
        {sentEmail && !redirectMode ? (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <MagicLinkInfo
              email={sentEmail}
              initialSeconds={resendSeconds}
              onResend={handleResend}
              onChangeEmail={handleChangeEmail}
            />
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(submit)}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            <div>
              <Label htmlFor="auth-email-magic" className="mb-2 block">
                {t('email_label')}
              </Label>
              <div className="relative">
                <Mail
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--color-stone)]"
                />
                <Input
                  id="auth-email-magic"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="off"
                  spellCheck={false}
                  placeholder={t('email_placeholder')}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby="auth-email-magic-error"
                  className="pl-10"
                  {...register('email')}
                />
              </div>
              <FieldError id="auth-email-magic-error" message={errors.email?.message} />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isSubmitting}
              className="mt-1 w-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  {t('submitting')}
                </>
              ) : (
                <>
                  {submitLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
