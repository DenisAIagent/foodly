'use client';

import { useState } from 'react';
import { useForm, Controller, type UseFormRegisterReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, Check } from 'lucide-react';
import { toast } from 'sonner';

import { Link, useRouter } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { FieldError } from './FieldError';

type AuthMode = 'magic' | 'password';

const buildSchema = (
  mode: AuthMode,
  messages: { invalid: string; required: string; tooShort: string; mustAccept: string },
) =>
  z.object({
    email: z.string().min(1, messages.required).email(messages.invalid).max(254),
    password:
      mode === 'password'
        ? z.string().min(8, messages.tooShort).max(128)
        : z.string().max(128).optional().or(z.literal('')),
    acceptTerms: z.literal(true, {
      errorMap: () => ({ message: messages.mustAccept }),
    }),
    acceptPrivacy: z.literal(true, {
      errorMap: () => ({ message: messages.mustAccept }),
    }),
    marketingOptIn: z.boolean().optional(),
  });

type FormValues = {
  email: string;
  password?: string;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
  marketingOptIn?: boolean;
};

export function SignupForm() {
  const t = useTranslations('auth');
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>('magic');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const schema = buildSchema(mode, {
    invalid: t('email_invalid'),
    required: t('field_required'),
    tooShort: t('password_too_short'),
    mustAccept: t('must_accept'),
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
      acceptTerms: false,
      acceptPrivacy: false,
      marketingOptIn: false,
    },
  });

  const submit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      // Simulated API latency.
      await new Promise((resolve) => setTimeout(resolve, 800));
      toast.success(t('signup_success_toast'));
      router.push({
        pathname: '/auth/verify',
        query: { email: values.email },
      });
    } catch {
      toast.error(t('error_generic'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="flex flex-col gap-5">
      <Tabs value={mode} onValueChange={(v) => setMode(v as AuthMode)} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="magic">{t('tab_magic_link')}</TabsTrigger>
          <TabsTrigger value="password">{t('tab_password')}</TabsTrigger>
        </TabsList>

        <TabsContent value="magic" className="mt-5">
          <EmailField
            id="signup-email-magic"
            errorMessage={errors.email?.message}
            register={register('email')}
            t={t}
          />
        </TabsContent>

        <TabsContent value="password" className="mt-5">
          <div className="flex flex-col gap-4">
            <EmailField
              id="signup-email-pw"
              errorMessage={errors.email?.message}
              register={register('email')}
              t={t}
            />
            <div>
              <Label htmlFor="signup-password" className="mb-2 block">
                {t('password_label')}
              </Label>
              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--color-stone)]"
                />
                <Input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder={t('password_placeholder')}
                  aria-invalid={errors.password ? 'true' : 'false'}
                  aria-describedby="signup-password-error"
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
              <FieldError id="signup-password-error" message={errors.password?.message} />
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <fieldset className="flex flex-col gap-3 border-t border-[color:var(--color-mist)] pt-4">
        <legend className="sr-only">Consents</legend>

        <Controller
          control={control}
          name="acceptTerms"
          render={({ field }) => (
            <ConsentCheckbox
              id="signup-accept-terms"
              checked={field.value}
              onChange={field.onChange}
              error={errors.acceptTerms?.message}
              required
            >
              {t('accept_terms_prefix')}{' '}
              <Link
                href="/legal/terms"
                className="font-medium text-[color:var(--color-forest)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
              >
                {t('accept_terms_link')}
              </Link>
              .
            </ConsentCheckbox>
          )}
        />

        <Controller
          control={control}
          name="acceptPrivacy"
          render={({ field }) => (
            <ConsentCheckbox
              id="signup-accept-privacy"
              checked={field.value}
              onChange={field.onChange}
              error={errors.acceptPrivacy?.message}
              required
            >
              {t('accept_privacy_prefix')}{' '}
              <Link
                href="/legal/privacy"
                className="font-medium text-[color:var(--color-forest)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:underline"
              >
                {t('accept_privacy_link')}
              </Link>
              .
            </ConsentCheckbox>
          )}
        />

        <Controller
          control={control}
          name="marketingOptIn"
          render={({ field }) => (
            <ConsentCheckbox
              id="signup-marketing"
              checked={Boolean(field.value)}
              onChange={field.onChange}
            >
              {t('marketing_optin')}
            </ConsentCheckbox>
          )}
        />
      </fieldset>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            {t('submitting')}
          </>
        ) : (
          <>
            {t('submit_signup')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}

interface EmailFieldProps {
  id: string;
  errorMessage?: string;
  register: UseFormRegisterReturn;
  t: ReturnType<typeof useTranslations>;
}

function EmailField({ id, errorMessage, register, t }: EmailFieldProps) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 block">
        {t('email_label')}
      </Label>
      <div className="relative">
        <Mail
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--color-stone)]"
        />
        <Input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="off"
          spellCheck={false}
          placeholder={t('email_placeholder')}
          aria-invalid={errorMessage ? 'true' : 'false'}
          aria-describedby={`${id}-error`}
          className="pl-10"
          {...register}
        />
      </div>
      <FieldError id={`${id}-error`} message={errorMessage} />
    </div>
  );
}

interface ConsentCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

function ConsentCheckbox({
  id,
  checked,
  onChange,
  required,
  error,
  children,
}: ConsentCheckboxProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          'flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[color:var(--color-ash)]',
          'transition-colors',
        )}
      >
        <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            required={required}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={(event) => onChange(event.target.checked)}
            className={cn(
              'peer h-5 w-5 cursor-pointer appearance-none rounded-[6px] border bg-[color:var(--color-paper)]',
              'transition-all duration-150',
              error
                ? 'border-[color:var(--color-danger)]'
                : 'border-[color:var(--color-fog)] hover:border-[color:var(--color-forest)]',
              'checked:border-[color:var(--color-sport-orange)] checked:bg-[color:var(--color-sport-orange)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-paper)]',
            )}
          />
          <Check
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100"
          />
        </span>
        <span>{children}</span>
      </label>
      {error ? <FieldError id={`${id}-error`} message={error} /> : null}
    </div>
  );
}
