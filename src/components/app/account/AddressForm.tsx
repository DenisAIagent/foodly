'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AccountField } from './AccountField';
import {
  checkDeliveryZone,
  type AccountAddress,
  type AccountState,
} from '@/lib/account-state';
import type { AccountDict } from './dict';

interface AddressFormProps {
  initial: AccountAddress;
  recipientName: string;
  phone: string;
  hydrated: boolean;
  dict: AccountDict['addresses'];
  onSave: (
    next: Pick<AccountState, 'address' | 'phone'> & {
      readonly recipientFirstName: string;
      readonly recipientLastName: string;
    },
  ) => void;
}

const schema = (dict: AccountDict['addresses']) =>
  z.object({
    firstName: z.string().min(1, dict.validationRequired),
    lastName: z.string().min(1, dict.validationRequired),
    phone: z
      .string()
      .min(1, dict.validationRequired)
      .regex(/^[+\d][\d\s().-]{6,}$/u, dict.validationPhone),
    line1: z.string().min(2, dict.validationRequired),
    line2: z.string().optional(),
    postalCode: z
      .string()
      .min(1, dict.validationRequired)
      .regex(/^\d{4}(?:-?\d{3})?$/u, dict.validationPostal),
    city: z.string().min(1, dict.validationRequired),
    country: z.enum(['PT', 'FR']),
  });

type AddressFormValues = z.infer<ReturnType<typeof schema>>;

export function AddressForm({
  initial,
  recipientName,
  phone,
  hydrated,
  dict,
  onSave,
}: AddressFormProps) {
  const [firstName, lastName] = splitName(recipientName);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(schema(dict)),
    defaultValues: {
      firstName,
      lastName,
      phone,
      line1: initial.line1,
      line2: initial.line2 ?? '',
      postalCode: initial.postalCode,
      city: initial.city,
      country: initial.country,
    },
    mode: 'onChange',
  });

  // Re-sync once when the parent's localStorage hydration completes.
  const [synced, setSynced] = useState(false);
  useEffect(() => {
    if (!hydrated || synced) return;
    reset({
      firstName,
      lastName,
      phone,
      line1: initial.line1,
      line2: initial.line2 ?? '',
      postalCode: initial.postalCode,
      city: initial.city,
      country: initial.country,
    });
    setSynced(true);
  }, [hydrated, synced, reset, firstName, lastName, phone, initial]);

  const postal = watch('postalCode');
  const zoneCheck = checkDeliveryZone(postal ?? '');
  const zoneLabel =
    zoneCheck.zone === 'lisboa'
      ? dict.zoneLisboa
      : zoneCheck.zone === 'almada'
        ? dict.zoneAlmada
        : zoneCheck.zone === 'caparica'
          ? dict.zoneCaparica
          : '';

  const onSubmit = handleSubmit((values) => {
    onSave({
      recipientFirstName: values.firstName,
      recipientLastName: values.lastName,
      phone: values.phone,
      address: {
        line1: values.line1,
        ...(values.line2 ? { line2: values.line2 } : {}),
        postalCode: values.postalCode,
        city: values.city,
        country: values.country,
      },
    });
  });

  const country = watch('country');

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <AccountField
          label={dict.nameLabel}
          htmlFor="addr-first"
          error={errors.firstName?.message}
        >
          <Input id="addr-first" autoComplete="given-name" {...register('firstName')} />
        </AccountField>
        <AccountField
          label={dict.nameLabel}
          htmlFor="addr-last"
          error={errors.lastName?.message}
        >
          <Input id="addr-last" autoComplete="family-name" {...register('lastName')} />
        </AccountField>
      </div>

      <AccountField
        label={dict.phoneLabel}
        htmlFor="addr-phone"
        error={errors.phone?.message}
      >
        <Input
          id="addr-phone"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+351 912 345 678"
          {...register('phone')}
        />
      </AccountField>

      <AccountField
        label={dict.line1Label}
        htmlFor="addr-line1"
        error={errors.line1?.message}
      >
        <Input
          id="addr-line1"
          autoComplete="address-line1"
          placeholder="Rua Garrett, 42"
          {...register('line1')}
        />
      </AccountField>

      <AccountField
        label={dict.line2Label}
        htmlFor="addr-line2"
        optional
      >
        <Input
          id="addr-line2"
          autoComplete="address-line2"
          placeholder="3º Esq."
          {...register('line2')}
        />
      </AccountField>

      <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
        <AccountField
          label={dict.postalLabel}
          htmlFor="addr-postal"
          error={errors.postalCode?.message}
        >
          <Input
            id="addr-postal"
            autoComplete="postal-code"
            inputMode="numeric"
            placeholder="1200-203"
            {...register('postalCode')}
          />
        </AccountField>
        <AccountField
          label={dict.cityLabel}
          htmlFor="addr-city"
          error={errors.city?.message}
        >
          <Input id="addr-city" autoComplete="address-level2" {...register('city')} />
        </AccountField>
      </div>

      <AccountField label={dict.countryLabel} htmlFor="addr-country">
        <Select
          value={country}
          onValueChange={(value: 'PT' | 'FR') =>
            setValue('country', value, { shouldDirty: true })
          }
        >
          <SelectTrigger id="addr-country">
            <SelectValue placeholder={dict.countryLabel} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PT">Portugal</SelectItem>
            <SelectItem value="FR">France</SelectItem>
          </SelectContent>
        </Select>
      </AccountField>

      {postal && postal.length >= 4 ? (
        <div
          role={zoneCheck.valid ? 'status' : 'alert'}
          className={
            zoneCheck.valid
              ? 'flex items-start gap-3 rounded-[var(--radius-md)] border border-[color:var(--color-sage)]/40 bg-[color:var(--color-sage)]/10 p-3 text-sm text-[color:var(--color-forest-deep)]'
              : 'flex items-start gap-3 rounded-[var(--radius-md)] border border-[color:var(--color-terracotta)]/30 bg-[color:var(--color-terracotta)]/[0.08] p-3 text-sm text-[color:var(--color-terracotta)]'
          }
        >
          {zoneCheck.valid ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <p>
            {zoneCheck.valid
              ? dict.zoneOk.replace('{zone}', zoneLabel)
              : dict.zoneBlocker}
          </p>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3 pt-2">
        <Badge variant="outline">
          {zoneCheck.valid ? dict.zoneOk.split('·')[0]?.trim() : dict.mainEyebrow}
        </Badge>
        <Button
          type="submit"
          variant="forest"
          size="md"
          disabled={isSubmitting || !zoneCheck.valid || !isDirty}
        >
          {dict.toastSaved.split('.')[0]}
        </Button>
      </div>
    </form>
  );
}

function splitName(full: string): readonly [string, string] {
  const trimmed = full.trim();
  if (!trimmed) return ['', ''];
  const parts = trimmed.split(/\s+/u);
  const first = parts[0] ?? '';
  const last = parts.length > 1 ? parts.slice(1).join(' ') : '';
  return [first, last];
}
