'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { z } from 'zod';
import { MapPin, AlertTriangle, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import {
  EMPTY_ADDRESS,
  detectZone,
  readAddress,
  writeAddress,
  type AddressData,
} from '@/lib/onboarding-storage';

const INSTRUCTIONS_MAX = 200;
const E164_RE = /^\+\d{8,15}$/;

function buildSchema(messages: {
  required: string;
  phoneInvalid: string;
  tooLong: string;
}) {
  return z.object({
    firstName: z.string().min(1, messages.required),
    lastName: z.string().min(1, messages.required),
    phone: z
      .string()
      .min(1, messages.required)
      .refine((v) => E164_RE.test(v.replace(/\s+/g, '')), {
        message: messages.phoneInvalid,
      }),
    line1: z.string().min(1, messages.required),
    line2: z.string().max(120).optional().default(''),
    postalCode: z.string().min(1, messages.required),
    city: z.string().min(1, messages.required),
    country: z.enum(['PT', 'FR']),
    instructions: z
      .string()
      .max(INSTRUCTIONS_MAX, messages.tooLong)
      .optional()
      .default(''),
  });
}

type AddressFormValues = AddressData;

interface FieldShellProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  optionalLabel?: string;
  requiredLabel?: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

function FieldShell({
  label,
  htmlFor,
  required,
  optional,
  optionalLabel,
  requiredLabel,
  error,
  hint,
  children,
  className,
}: FieldShellProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={htmlFor} className="text-[0.8125rem]">
          {label}
          {required && (
            <span className="ml-1 text-[color:var(--color-sport-orange)]" aria-hidden="true">
              *
            </span>
          )}
        </Label>
        {optional && optionalLabel ? (
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]">
            {optionalLabel}
          </span>
        ) : null}
        {required && requiredLabel ? (
          <span className="sr-only">{requiredLabel}</span>
        ) : null}
      </div>
      {children}
      {hint && !error ? (
        <p className="text-[0.75rem] text-[color:var(--color-stone)]">{hint}</p>
      ) : null}
      {error ? (
        <p
          role="alert"
          className="text-[0.75rem] text-[color:var(--color-danger)]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface OutOfZoneBlockerProps {
  postalCode: string;
}

function OutOfZoneBlocker({ postalCode }: OutOfZoneBlockerProps) {
  const t = useTranslations('onboarding');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    // No backend yet — just persist to localStorage and confirm.
    try {
      const key = 'foodly_waitlist';
      const prev = JSON.parse(window.localStorage.getItem(key) ?? '[]') as unknown;
      const list = Array.isArray(prev) ? prev : [];
      list.push({ email: trimmed, postalCode, ts: Date.now() });
      window.localStorage.setItem(key, JSON.stringify(list));
    } catch {
      // ignore quota errors
    }
    setSubmitted(true);
    toast.success(t('address_out_of_zone_success'));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-warning)]/30 bg-[color:var(--color-apricot)]/30 p-5"
      role="region"
      aria-labelledby="out-of-zone-title"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-warning)]/15 text-[color:var(--color-warning)]">
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div className="flex-1">
          <h3
            id="out-of-zone-title"
            className="text-[1.0625rem] font-semibold text-[color:var(--color-forest-deep)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t('address_out_of_zone_title')}
          </h3>
          <p className="mt-1.5 text-[0.9rem] text-[color:var(--color-ash)]">
            {t('address_out_of_zone_body')}
          </p>

          {submitted ? (
            <p className="mt-4 inline-flex items-center gap-2 text-[0.85rem] text-[color:var(--color-success)]">
              <Mail className="h-4 w-4" /> {t('address_out_of_zone_success')}
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex flex-col gap-2 sm:flex-row"
            >
              <Input
                type="email"
                inputMode="email"
                placeholder={t('address_out_of_zone_email_placeholder')}
                required
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
                aria-label={t('address_out_of_zone_email_placeholder')}
                className="flex-1 bg-[color:var(--color-paper)]"
              />
              <Button type="submit" variant="forest" size="md">
                {t('address_out_of_zone_cta')}
              </Button>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function AddressForm() {
  const t = useTranslations('onboarding');
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const schema = useMemo(
    () =>
      buildSchema({
        required: t('validation_required'),
        phoneInvalid: t('validation_phone_invalid'),
        tooLong: t('validation_too_long'),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: EMPTY_ADDRESS,
  });

  // Hydrate from localStorage once on mount.
  useEffect(() => {
    const persisted = readAddress();
    (Object.keys(persisted) as Array<keyof AddressData>).forEach((key) => {
      setValue(key, persisted[key], { shouldDirty: false, shouldValidate: false });
    });
    setHydrated(true);
  }, [setValue]);

  // Debounced auto-persist of every change.
  const watched = watch();
  useEffect(() => {
    if (!hydrated) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      writeAddress({
        firstName: watched.firstName ?? '',
        lastName: watched.lastName ?? '',
        phone: watched.phone ?? '',
        line1: watched.line1 ?? '',
        line2: watched.line2 ?? '',
        postalCode: watched.postalCode ?? '',
        city: watched.city ?? '',
        country: watched.country === 'FR' ? 'FR' : 'PT',
        instructions: watched.instructions ?? '',
      });
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [
    hydrated,
    watched.firstName,
    watched.lastName,
    watched.phone,
    watched.line1,
    watched.line2,
    watched.postalCode,
    watched.city,
    watched.country,
    watched.instructions,
  ]);

  const postalCode = watched.postalCode ?? '';
  const zone = postalCode.length >= 4 ? detectZone(postalCode) : null;
  const isOutOfZone = zone === 'out';
  const instructionsCount = (watched.instructions ?? '').length;
  const country = (watched.country ?? 'PT') as 'PT' | 'FR';

  const onSubmit = (data: AddressFormValues) => {
    if (detectZone(data.postalCode) === 'out') {
      return;
    }
    writeAddress(data);
    router.push('/onboarding/payment');
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-10"
    >
      <header className="flex flex-col gap-3">
        <span className="eyebrow">{t('step_address')}</span>
        <h1 className="text-balance" style={{ fontSize: 'var(--text-h1)' }}>
          {t('address_title')}
        </h1>
        <p className="max-w-md text-[color:var(--color-ash)]">
          {t('address_subtitle')}
        </p>
        <div className="mt-2 inline-flex flex-wrap items-center gap-2 self-start">
          {(['address_zone_lisboa', 'address_zone_almada', 'address_zone_caparica'] as const).map(
            (k) => (
              <span
                key={k}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/15 bg-[color:var(--color-paper)] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]"
              >
                <MapPin className="h-3 w-3 text-[color:var(--color-sport-orange)]" />
                {t(k)}
              </span>
            ),
          )}
        </div>
      </header>

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FieldShell
          htmlFor="firstName"
          label={t('address_first_name')}
          required
          error={errors.firstName?.message}
        >
          <Input
            id="firstName"
            type="text"
            autoComplete="given-name"
            {...register('firstName')}
          />
        </FieldShell>

        <FieldShell
          htmlFor="lastName"
          label={t('address_last_name')}
          required
          error={errors.lastName?.message}
        >
          <Input
            id="lastName"
            type="text"
            autoComplete="family-name"
            {...register('lastName')}
          />
        </FieldShell>

        <FieldShell
          htmlFor="phone"
          label={t('address_phone')}
          required
          hint={t('address_phone_hint')}
          error={errors.phone?.message}
          className="sm:col-span-2"
        >
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+351 912 345 678"
            {...register('phone')}
          />
        </FieldShell>

        <FieldShell
          htmlFor="line1"
          label={t('address_line1')}
          required
          error={errors.line1?.message}
          className="sm:col-span-2"
        >
          <Input
            id="line1"
            type="text"
            autoComplete="address-line1"
            placeholder={t('address_line1_placeholder')}
            {...register('line1')}
          />
        </FieldShell>

        <FieldShell
          htmlFor="line2"
          label={t('address_line2')}
          optional
          optionalLabel={t('address_optional')}
          error={errors.line2?.message}
          className="sm:col-span-2"
        >
          <Input
            id="line2"
            type="text"
            autoComplete="address-line2"
            placeholder={t('address_line2_placeholder')}
            {...register('line2')}
          />
        </FieldShell>

        <FieldShell
          htmlFor="postalCode"
          label={t('address_postal_code')}
          required
          error={errors.postalCode?.message}
        >
          <Input
            id="postalCode"
            type="text"
            autoComplete="postal-code"
            placeholder={t('address_postal_code_placeholder')}
            {...register('postalCode')}
          />
        </FieldShell>

        <FieldShell
          htmlFor="city"
          label={t('address_city')}
          required
          error={errors.city?.message}
        >
          <Input
            id="city"
            type="text"
            autoComplete="address-level2"
            {...register('city')}
          />
        </FieldShell>

        <FieldShell
          htmlFor="country"
          label={t('address_country')}
          required
          className="sm:col-span-2"
        >
          <Select
            value={country}
            onValueChange={(v) =>
              setValue('country', v === 'FR' ? 'FR' : 'PT', { shouldDirty: true })
            }
          >
            <SelectTrigger id="country" aria-label={t('address_country')}>
              <SelectValue placeholder={t('address_country')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PT">{t('address_country_pt')}</SelectItem>
              <SelectItem value="FR">{t('address_country_fr')}</SelectItem>
            </SelectContent>
          </Select>
        </FieldShell>

        <FieldShell
          htmlFor="instructions"
          label={t('address_instructions')}
          optional
          optionalLabel={t('address_optional')}
          error={errors.instructions?.message}
          className="sm:col-span-2"
        >
          <div className="relative">
            <textarea
              id="instructions"
              rows={3}
              maxLength={INSTRUCTIONS_MAX}
              placeholder={t('address_instructions_placeholder')}
              className={cn(
                'flex w-full resize-none rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/15',
                'bg-[color:var(--color-paper)] px-4 py-3 text-[0.9375rem] text-[color:var(--color-espresso)]',
                'placeholder:text-[color:var(--color-stone)]',
                'transition-colors duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)] focus-visible:border-transparent',
              )}
              {...register('instructions')}
            />
            <span
              aria-live="polite"
              className="absolute bottom-2 right-3 font-mono text-[0.7rem] text-[color:var(--color-stone)]"
            >
              {t('address_instructions_counter', { count: instructionsCount })}
            </span>
          </div>
        </FieldShell>
      </fieldset>

      {isOutOfZone && postalCode.length >= 4 ? (
        <OutOfZoneBlocker postalCode={postalCode} />
      ) : null}

      <div className="sticky bottom-4 z-10 flex justify-between gap-3 sm:static sm:bottom-auto">
        <Button
          type="button"
          variant="ghost"
          size="md"
          onClick={() => router.push('/onboarding/plan')}
        >
          {t('back')}
        </Button>
        <Button
          type="submit"
          size="lg"
          variant="primary"
          disabled={isOutOfZone}
          className="w-full sm:w-auto"
        >
          {t('continue')}
        </Button>
      </div>
    </form>
  );
}
