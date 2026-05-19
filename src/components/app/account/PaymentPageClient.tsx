'use client';

import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Locale } from '@/i18n/routing';
import { useAccount } from '@/lib/account-state';

import { AccountField } from './AccountField';
import { AccountPageHeader } from './AccountPageHeader';
import { AccountSection } from './AccountSection';
import { AccountTabs } from './AccountTabs';
import { AccountToggle } from './AccountToggle';
import { InvoicesTable } from './InvoicesTable';
import { PaymentMethodCard } from './PaymentMethodCard';
import type { AccountDict } from './dict';

interface PaymentPageClientProps {
  dict: AccountDict;
  locale: Locale;
}

interface BillingDraft {
  readonly name: string;
  readonly line1: string;
  readonly city: string;
  readonly postalCode: string;
  readonly country: 'PT' | 'FR';
  readonly nipc: string;
}

export function PaymentPageClient({ dict, locale }: PaymentPageClientProps) {
  const { state } = useAccount();
  const [sameAsDelivery, setSameAsDelivery] = useState(true);
  const [billing, setBilling] = useState<BillingDraft>({
    name: `${state.firstName} ${state.lastName}`.trim(),
    line1: state.address.line1,
    city: state.address.city,
    postalCode: state.address.postalCode,
    country: state.address.country,
    nipc: '',
  });

  return (
    <div className="space-y-6">
      <AccountPageHeader
        eyebrow={dict.payment.eyebrow}
        title={dict.payment.title}
        description={dict.payment.subtitle}
        action={<Badge variant="default">{dict.common.demoNote}</Badge>}
      />

      <AccountTabs dict={dict.tabs} />

      <div className="space-y-2 sm:space-y-4">
        <AccountSection
          eyebrow={dict.payment.methodEyebrow}
          title={dict.payment.methodTitle}
          description={dict.payment.methodDesc}
        >
          <PaymentMethodCard dict={dict.payment} commonDict={dict.common} />
        </AccountSection>

        <AccountSection
          eyebrow={dict.payment.invoicesEyebrow}
          title={dict.payment.invoicesTitle}
          description={dict.payment.invoicesDesc}
        >
          <InvoicesTable dict={dict.payment} locale={locale} />
        </AccountSection>

        <AccountSection
          eyebrow={dict.payment.billingEyebrow}
          title={dict.payment.billingTitle}
          description={dict.payment.billingDesc}
        >
          <AccountToggle
            label={dict.payment.billingSameToggle}
            description={dict.payment.billingSameDesc}
            checked={sameAsDelivery}
            onCheckedChange={setSameAsDelivery}
          />
          {!sameAsDelivery ? (
            <div className="grid gap-4 rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-5 sm:grid-cols-2">
              <AccountField label={dict.payment.billingName} htmlFor="bill-name" className="sm:col-span-2">
                <Input
                  id="bill-name"
                  value={billing.name}
                  onChange={(event) =>
                    setBilling((prev) => ({ ...prev, name: event.target.value }))
                  }
                />
              </AccountField>
              <AccountField label={dict.payment.billingAddress} htmlFor="bill-line1" className="sm:col-span-2">
                <Input
                  id="bill-line1"
                  value={billing.line1}
                  onChange={(event) =>
                    setBilling((prev) => ({ ...prev, line1: event.target.value }))
                  }
                />
              </AccountField>
              <AccountField label={dict.payment.billingCity} htmlFor="bill-city">
                <Input
                  id="bill-city"
                  value={billing.city}
                  onChange={(event) =>
                    setBilling((prev) => ({ ...prev, city: event.target.value }))
                  }
                />
              </AccountField>
              <AccountField label={dict.payment.billingPostal} htmlFor="bill-postal">
                <Input
                  id="bill-postal"
                  value={billing.postalCode}
                  onChange={(event) =>
                    setBilling((prev) => ({ ...prev, postalCode: event.target.value }))
                  }
                />
              </AccountField>
              <AccountField label={dict.payment.billingCountry} htmlFor="bill-country">
                <Select
                  value={billing.country}
                  onValueChange={(value: 'PT' | 'FR') =>
                    setBilling((prev) => ({ ...prev, country: value }))
                  }
                >
                  <SelectTrigger id="bill-country">
                    <SelectValue placeholder={dict.payment.billingCountry} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PT">Portugal</SelectItem>
                    <SelectItem value="FR">France</SelectItem>
                  </SelectContent>
                </Select>
              </AccountField>
              <AccountField
                label={dict.payment.billingNipc}
                htmlFor="bill-nipc"
                hint={dict.payment.billingNipcHint}
              >
                <Input
                  id="bill-nipc"
                  inputMode="numeric"
                  placeholder="500 000 000"
                  value={billing.nipc}
                  onChange={(event) =>
                    setBilling((prev) => ({ ...prev, nipc: event.target.value }))
                  }
                />
              </AccountField>
            </div>
          ) : null}
        </AccountSection>
      </div>
    </div>
  );
}
