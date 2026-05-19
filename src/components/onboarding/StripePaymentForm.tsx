'use client';

/**
 * Step 3 — Payment.
 *
 * Stripe integration strategy:
 * ----------------------------
 * The PRD calls for Stripe Elements Payment Element (cards + Apple Pay +
 * Google Pay). PaymentElement requires a `clientSecret` from a backend that
 * has called `paymentIntents.create` or `setupIntents.create`. In v1 there
 * is no backend yet, so we render a clearly-labeled DEMO mock form built on
 * react-hook-form + zod that mimics the same fields. The wrapper still
 * imports `loadStripe` / `Elements` so wiring is one file-change away once
 * the back becomes available.
 *
 * To activate the real PaymentElement:
 *   1. Replace <DemoCardForm /> with <RealPaymentElement clientSecret={...} />
 *   2. Fetch clientSecret from /api/create-setup-intent (or similar)
 *   3. Use stripe.confirmSetup() inside the submit handler
 *
 * Env: NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY (falls back to 'pk_test_placeholder').
 */

import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { Link, useRouter } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import {
  readAddress,
  readPlan,
  type AddressData,
  type PlanId,
} from '@/lib/onboarding-storage';

const STRIPE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? 'pk_test_placeholder';

// Lazy single-load promise. Stripe.js will not actually do anything without a
// real client secret, but we initialize the loader to keep the boilerplate
// in place for when the backend is ready.
const stripePromise =
  STRIPE_PUBLISHABLE_KEY && STRIPE_PUBLISHABLE_KEY !== 'pk_test_placeholder'
    ? loadStripe(STRIPE_PUBLISHABLE_KEY)
    : null;

const cardSchema = (msgs: { card: string; expiry: string; cvc: string; required: string }) =>
  z.object({
    cardNumber: z
      .string()
      .min(1, msgs.required)
      .refine((v) => v.replace(/\s+/g, '').length >= 13, msgs.card),
    expiry: z
      .string()
      .min(1, msgs.required)
      .refine((v) => /^\d{2}\s*\/\s*\d{2}$/.test(v.trim()), msgs.expiry),
    cvc: z
      .string()
      .min(1, msgs.required)
      .refine((v) => /^\d{3,4}$/.test(v.trim()), msgs.cvc),
    zip: z.string().min(1, msgs.required),
  });

type CardFormValues = z.infer<ReturnType<typeof cardSchema>>;

interface RecapCardProps {
  plan: PlanId;
  address: AddressData;
}

function RecapCard({ plan, address }: RecapCardProps) {
  const t = useTranslations('onboarding');
  const planLabel = plan === 'annual' ? t('plan_annual_label') : t('plan_monthly_label');
  const planPrice = plan === 'annual' ? t('plan_annual_price') : t('plan_monthly_price');
  const planPer = plan === 'annual' ? t('plan_annual_per') : t('plan_monthly_per');

  const addressLines = [
    [address.firstName, address.lastName].filter(Boolean).join(' '),
    address.line1,
    address.line2,
    [address.postalCode, address.city].filter(Boolean).join(' '),
  ].filter(Boolean);

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)]">
      <header className="flex items-center justify-between border-b border-[color:var(--color-forest)]/10 px-5 py-3">
        <span className="eyebrow">{t('payment_recap_title')}</span>
      </header>
      <dl className="divide-y divide-[color:var(--color-forest)]/10 text-[0.9rem]">
        <div className="flex items-start justify-between gap-4 px-5 py-4">
          <dt className="text-[color:var(--color-stone)]">{t('payment_recap_plan')}</dt>
          <dd className="flex items-center gap-3 text-right text-[color:var(--color-forest-deep)]">
            <span>
              <span className="font-medium">{planLabel}</span>
              <span className="ml-2 font-[family-name:var(--font-display)] text-[1rem]">
                {planPrice}
                <span className="text-[color:var(--color-stone)]">{planPer}</span>
              </span>
            </span>
            <Link
              href="/onboarding/plan"
              className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] px-2 py-1 text-[0.75rem] font-medium text-[color:var(--color-sport-orange)] hover:bg-[color:var(--color-sport-orange)]/10"
            >
              <Pencil className="h-3 w-3" />
              {t('edit')}
            </Link>
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 px-5 py-4">
          <dt className="text-[color:var(--color-stone)]">{t('payment_recap_delivery')}</dt>
          <dd className="flex items-start gap-3 text-right text-[color:var(--color-forest-deep)]">
            <span className="text-right">
              {addressLines.length === 0 ? (
                <span className="text-[color:var(--color-stone)]">—</span>
              ) : (
                addressLines.map((line) => <span key={line} className="block">{line}</span>)
              )}
            </span>
            <Link
              href="/onboarding/address"
              className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-[var(--radius-pill)] px-2 py-1 text-[0.75rem] font-medium text-[color:var(--color-sport-orange)] hover:bg-[color:var(--color-sport-orange)]/10"
            >
              <Pencil className="h-3 w-3" />
              {t('edit')}
            </Link>
          </dd>
        </div>
      </dl>
    </div>
  );
}

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

interface DemoCardFormProps {
  onSubmit: () => void | Promise<void>;
  submitting: boolean;
}

function DemoCardForm({ onSubmit, submitting }: DemoCardFormProps) {
  const t = useTranslations('onboarding');
  const schema = useMemo(
    () =>
      cardSchema({
        card: t('payment_validation_card'),
        expiry: t('payment_validation_expiry'),
        cvc: t('payment_validation_cvc'),
        required: t('validation_required'),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
    watch,
  } = useForm<CardFormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: {
      cardNumber: '',
      expiry: '',
      cvc: '',
      zip: '',
    },
  });

  const card = watch('cardNumber');
  const expiry = watch('expiry');

  const submit = handleSubmit(async (values) => {
    // Simulate Stripe-style card refusal when the card number contains "4000".
    if (values.cardNumber.replace(/\s+/g, '').includes('4000')) {
      setError('cardNumber', {
        type: 'declined',
        message: t('payment_card_declined'),
      });
      toast.error(t('payment_card_declined'));
      return;
    }
    await onSubmit();
  });

  return (
    <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
      <div className="rounded-[var(--radius-pill)] border border-[color:var(--color-warning)]/30 bg-[color:var(--color-warning)]/10 px-4 py-2 text-center font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[color:var(--color-warning)]">
        {t('payment_demo_badge')} · {t('payment_demo_note')}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cardNumber">{t('payment_card_label')}</Label>
        <Input
          id="cardNumber"
          type="text"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder={t('payment_card_placeholder')}
          aria-invalid={Boolean(errors.cardNumber)}
          {...register('cardNumber')}
          value={card}
          onChange={(e) =>
            setValue('cardNumber', formatCardNumber(e.currentTarget.value), {
              shouldDirty: true,
              shouldValidate: false,
            })
          }
        />
        {errors.cardNumber ? (
          <p role="alert" className="text-[0.75rem] text-[color:var(--color-danger)]">
            {errors.cardNumber.message}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="expiry">{t('payment_expiry_label')}</Label>
          <Input
            id="expiry"
            type="text"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder={t('payment_expiry_placeholder')}
            aria-invalid={Boolean(errors.expiry)}
            {...register('expiry')}
            value={expiry}
            onChange={(e) =>
              setValue('expiry', formatExpiry(e.currentTarget.value), {
                shouldDirty: true,
                shouldValidate: false,
              })
            }
          />
          {errors.expiry ? (
            <p role="alert" className="text-[0.75rem] text-[color:var(--color-danger)]">
              {errors.expiry.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cvc">{t('payment_cvc_label')}</Label>
          <Input
            id="cvc"
            type="text"
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder={t('payment_cvc_placeholder')}
            maxLength={4}
            aria-invalid={Boolean(errors.cvc)}
            {...register('cvc')}
          />
          {errors.cvc ? (
            <p role="alert" className="text-[0.75rem] text-[color:var(--color-danger)]">
              {errors.cvc.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="zip">{t('payment_zip_label')}</Label>
        <Input
          id="zip"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder={t('payment_zip_placeholder')}
          aria-invalid={Boolean(errors.zip)}
          {...register('zip')}
        />
        {errors.zip ? (
          <p role="alert" className="text-[0.75rem] text-[color:var(--color-danger)]">
            {errors.zip.message}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={submitting}
        className="mt-2 w-full"
      >
        <Lock className="h-4 w-4" />
        {submitting ? t('payment_submitting') : t('payment_submit')}
      </Button>
    </form>
  );
}

export function StripePaymentForm() {
  const t = useTranslations('onboarding');
  const router = useRouter();
  const [plan, setPlan] = useState<PlanId>('annual');
  const [address, setAddress] = useState<AddressData | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setPlan(readPlan());
    setAddress(readAddress());
  }, []);

  const handlePaymentConfirmed = async () => {
    setSubmitting(true);
    // Simulate Stripe network latency.
    await new Promise<void>((resolve) => setTimeout(resolve, 1200));
    toast.success(t('payment_success_toast'));
    // We keep the address in localStorage briefly so welcome page can read it
    // for the personalised greeting; clear after a tiny delay on welcome.
    setSubmitting(false);
    router.push('/onboarding/welcome');
  };

  const formInner = (
    <DemoCardForm onSubmit={handlePaymentConfirmed} submitting={submitting} />
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-8"
    >
      <header className="flex flex-col gap-3">
        <span className="eyebrow">{t('step_payment')}</span>
        <h1 className="text-balance" style={{ fontSize: 'var(--text-h1)' }}>
          {t('payment_title')}
        </h1>
        <p className="max-w-md text-[color:var(--color-ash)]">{t('payment_subtitle')}</p>
      </header>

      <RecapCard plan={plan} address={address ?? readAddress()} />

      <section
        aria-label={t('payment_title')}
        className="rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] p-5 shadow-[var(--shadow-soft)] sm:p-7"
      >
        {stripePromise ? (
          // Elements wrapper without options — only used to satisfy the
          // boilerplate when a real publishable key is available. The DemoCardForm
          // is still rendered until a backend clientSecret is wired.
          <Elements stripe={stripePromise}>{formInner}</Elements>
        ) : (
          formInner
        )}
      </section>

      <div
        className={cn(
          'flex items-center justify-center gap-2 rounded-[var(--radius-pill)]',
          'border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] px-4 py-3',
          'text-[0.8125rem] text-[color:var(--color-stone)]',
        )}
      >
        <ShieldCheck className="h-4 w-4 text-[color:var(--color-success)]" />
        <span>{t('payment_trust')}</span>
      </div>

      <div className="flex justify-start">
        <Button
          type="button"
          variant="ghost"
          size="md"
          onClick={() => router.push('/onboarding/address')}
        >
          {t('back')}
        </Button>
      </div>
    </motion.div>
  );
}

