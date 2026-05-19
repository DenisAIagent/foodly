'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CreditCard } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from '@/components/ui/toast';
import { AccountField } from './AccountField';
import type { AccountDict } from './dict';

interface CardSummary {
  readonly brand: 'Visa' | 'Mastercard' | 'Amex';
  readonly last4: string;
  readonly expiry: string;
  readonly holder: string;
}

interface PaymentMethodCardProps {
  dict: AccountDict['payment'];
  commonDict: AccountDict['common'];
}

const schema = z.object({
  number: z
    .string()
    .regex(/^[\d\s]{13,23}$/u, 'Invalid number')
    .transform((value) => value.replace(/\s/g, '')),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/(\d{2})$/u, 'Invalid expiry'),
  cvc: z.string().regex(/^\d{3,4}$/u, 'Invalid CVC'),
  holder: z.string().min(2),
});

type CardFormValues = z.infer<typeof schema>;

export function PaymentMethodCard({ dict, commonDict }: PaymentMethodCardProps) {
  const [card, setCard] = useState<CardSummary>({
    brand: 'Visa',
    last4: '4242',
    expiry: '12/27',
    holder: 'Carla Fernandes',
  });
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CardFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      number: '',
      expiry: '',
      cvc: '',
      holder: card.holder,
    },
  });

  const onSubmit = handleSubmit((values) => {
    const last4 = values.number.slice(-4);
    setCard({
      brand: detectBrand(values.number),
      last4,
      expiry: values.expiry,
      holder: values.holder,
    });
    toast.success(dict.toastCardUpdated);
    setOpen(false);
    reset({ number: '', expiry: '', cvc: '', holder: values.holder });
  });

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)]">
      <div className="relative isolate flex flex-col gap-6 bg-gradient-to-br from-[color:var(--color-forest)] to-[color:var(--color-forest-deep)] p-6 text-[color:var(--color-cream)] sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div className="flex items-start gap-4">
          <div
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--color-cream)]/15 backdrop-blur-sm"
          >
            <CreditCard className="h-5 w-5 text-[color:var(--color-cream)]" />
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[color:var(--color-cream)]/70">
              {dict.methodEyebrow}
            </p>
            <p className="text-[1.0625rem] font-semibold leading-tight">
              {card.brand} •••• {card.last4}
            </p>
            <p className="text-sm text-[color:var(--color-cream)]/70">
              {dict.cardExpires.replace('{date}', card.expiry)} · {card.holder}
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className="self-start border-[color:var(--color-cream)]/30 text-[color:var(--color-cream)]/80"
        >
          {dict.methodEyebrow}
        </Badge>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[color:var(--color-sport-orange)]/25 blur-3xl"
        />
      </div>
      <div className="flex flex-col gap-3 border-t border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[color:var(--color-ash)]">{dict.methodDesc}</p>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="md">
              {dict.editCard}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{dict.editCardTitle}</DialogTitle>
              <DialogDescription>{dict.editCardSubtitle}</DialogDescription>
            </DialogHeader>
            <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
              <AccountField
                label={dict.cardholderLabel}
                htmlFor="card-holder"
                error={errors.holder?.message}
              >
                <Input
                  id="card-holder"
                  autoComplete="cc-name"
                  {...register('holder')}
                />
              </AccountField>
              <AccountField
                label={dict.cardNumberLabel}
                htmlFor="card-number"
                error={errors.number?.message}
              >
                <Input
                  id="card-number"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="4242 4242 4242 4242"
                  {...register('number')}
                />
              </AccountField>
              <div className="grid grid-cols-2 gap-4">
                <AccountField
                  label={dict.cardExpiryLabel}
                  htmlFor="card-expiry"
                  error={errors.expiry?.message}
                >
                  <Input
                    id="card-expiry"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="MM/AA"
                    {...register('expiry')}
                  />
                </AccountField>
                <AccountField
                  label={dict.cardCvcLabel}
                  htmlFor="card-cvc"
                  error={errors.cvc?.message}
                >
                  <Input
                    id="card-cvc"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="123"
                    {...register('cvc')}
                  />
                </AccountField>
              </div>
              <DialogFooter className="mt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setOpen(false)}
                >
                  {commonDict.cancel}
                </Button>
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                  {dict.saveCard}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function detectBrand(number: string): CardSummary['brand'] {
  if (number.startsWith('4')) return 'Visa';
  if (number.startsWith('5') || number.startsWith('2')) return 'Mastercard';
  if (number.startsWith('3')) return 'Amex';
  return 'Visa';
}
