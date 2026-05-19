'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FieldError } from './FieldError';

interface PasswordFormProps {
  submitLabel: string;
  /** signup requires 8+ chars, login accepts any non-empty. */
  mode: 'login' | 'signup';
  /** Optional secondary link rendered under the submit (e.g. "Forgot password?"). */
  trailingSlot?: React.ReactNode;
  onSubmit?: (values: { email: string; password: string }) => Promise<void> | void;
}

type FormValues = { email: string; password: string };

const buildSchema = (
  mode: 'login' | 'signup',
  messages: { invalid: string; required: string; tooShort: string },
) =>
  z.object({
    email: z
      .string()
      .min(1, messages.required)
      .email(messages.invalid)
      .max(254),
    password:
      mode === 'signup'
        ? z.string().min(8, messages.tooShort).max(128)
        : z.string().min(1, messages.required).max(128),
  });

export function PasswordForm({
  submitLabel,
  mode,
  trailingSlot,
  onSubmit,
}: PasswordFormProps) {
  const t = useTranslations('auth');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const schema = buildSchema(mode, {
    invalid: t('email_invalid'),
    required: t('field_required'),
    tooShort: t('password_too_short'),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: { email: '', password: '' },
  });

  const submit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(values);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 700));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const idPrefix = `auth-pw-${mode}`;

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="flex flex-col gap-4">
      <div>
        <Label htmlFor={`${idPrefix}-email`} className="mb-2 block">
          {t('email_label')}
        </Label>
        <div className="relative">
          <Mail
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--color-stone)]"
          />
          <Input
            id={`${idPrefix}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="off"
            spellCheck={false}
            placeholder={t('email_placeholder')}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={`${idPrefix}-email-error`}
            className="pl-10"
            {...register('email')}
          />
        </div>
        <FieldError id={`${idPrefix}-email-error`} message={errors.email?.message} />
      </div>

      <div>
        <Label htmlFor={`${idPrefix}-password`} className="mb-2 block">
          {t('password_label')}
        </Label>
        <div className="relative">
          <Lock
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--color-stone)]"
          />
          <Input
            id={`${idPrefix}-password`}
            type={showPassword ? 'text' : 'password'}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            placeholder={t('password_placeholder')}
            aria-invalid={errors.password ? 'true' : 'false'}
            aria-describedby={`${idPrefix}-password-error`}
            className="pl-10 pr-11"
            {...register('password')}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[color:var(--color-stone)] transition-colors hover:text-[color:var(--color-forest)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)]"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        <FieldError id={`${idPrefix}-password-error`} message={errors.password?.message} />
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

      {trailingSlot ? <div className="mt-1">{trailingSlot}</div> : null}
    </form>
  );
}
