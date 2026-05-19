'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

import { AccountField } from './AccountField';
import { AccountPageHeader } from './AccountPageHeader';
import { AccountSection } from './AccountSection';
import { AccountTabs } from './AccountTabs';
import { AccountToggle } from './AccountToggle';
import { AddressForm } from './AddressForm';
import { useAccount } from '@/lib/account-state';
import type { AccountDict } from './dict';

interface AddressesPageClientProps {
  dict: AccountDict;
}

export function AddressesPageClient({ dict }: AddressesPageClientProps) {
  const { state, hydrated, update } = useAccount();
  const [billingSeparate, setBillingSeparate] = useState(false);

  return (
    <div className="space-y-6">
      <AccountPageHeader
        eyebrow={dict.addresses.eyebrow}
        title={dict.addresses.title}
        description={dict.addresses.subtitle}
      />

      <AccountTabs dict={dict.tabs} />

      <div className="space-y-2 sm:space-y-4">
        <AccountSection
          eyebrow={dict.addresses.mainEyebrow}
          title={dict.addresses.mainTitle}
          description={dict.addresses.mainDesc}
        >
          <AddressForm
            initial={state.address}
            recipientName={`${state.firstName} ${state.lastName}`.trim()}
            phone={state.phone}
            hydrated={hydrated}
            dict={dict.addresses}
            onSave={(next) => {
              update({
                firstName: next.recipientFirstName,
                lastName: next.recipientLastName,
                phone: next.phone,
                address: next.address,
              });
              toast.success(dict.addresses.toastSaved);
            }}
          />
        </AccountSection>

        <AccountSection
          eyebrow={dict.addresses.secondaryEyebrow}
          title={dict.addresses.secondaryTitle}
          description={dict.addresses.secondaryDesc}
        >
          <div className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-dashed border-[color:var(--color-forest)]/20 bg-[color:var(--color-paper)] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--color-sport-orange)]/12 text-[color:var(--color-sport-orange-hot)]"
              >
                <Sparkles className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[color:var(--color-espresso)]">
                  {dict.addresses.secondaryTitle}
                </p>
                <p className="text-sm text-[color:var(--color-ash)]">
                  {dict.addresses.secondaryDesc}
                </p>
              </div>
            </div>
            <Badge variant="accent">{dict.common.v2}</Badge>
          </div>
        </AccountSection>

        <AccountSection
          eyebrow={dict.addresses.billingEyebrow}
          title={dict.addresses.billingTitle}
          description={dict.addresses.billingDesc}
        >
          <AccountToggle
            label={dict.addresses.billingToggle}
            checked={billingSeparate}
            onCheckedChange={setBillingSeparate}
          />
          {billingSeparate ? (
            <div className="grid gap-4 rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-5 sm:grid-cols-2">
              <AccountField
                label={dict.addresses.line1Label}
                htmlFor="addr-bill-line1"
                className="sm:col-span-2"
              >
                <Input id="addr-bill-line1" placeholder="Avenida da Liberdade, 1" />
              </AccountField>
              <AccountField label={dict.addresses.postalLabel} htmlFor="addr-bill-postal">
                <Input id="addr-bill-postal" placeholder="1250-001" />
              </AccountField>
              <AccountField label={dict.addresses.cityLabel} htmlFor="addr-bill-city">
                <Input id="addr-bill-city" placeholder="Lisboa" />
              </AccountField>
            </div>
          ) : null}
        </AccountSection>
      </div>
    </div>
  );
}
