import { CalendarClock, Camera, MapPin, Phone, UserRound } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { OrderDict } from './dictionary';

interface OrderAddressCardProps {
  readonly dict: OrderDict;
}

export function OrderAddressCard({ dict }: OrderAddressCardProps) {
  return (
    <Card aria-labelledby="order-address-heading">
      <CardHeader className="pb-4">
        <span className="eyebrow">{dict.slotLabel}</span>
        <CardTitle id="order-address-heading">{dict.addressTitle}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-5 pt-0 sm:grid-cols-2">
        <Detail
          icon={<MapPin className="h-4 w-4" aria-hidden="true" />}
          title={dict.addressTitle}
        >
          <p className="text-[0.9375rem] font-medium text-[color:var(--color-forest-deep)]">
            {dict.addressLine1}
          </p>
          <p className="text-sm text-[color:var(--color-ash)]">{dict.addressLine2}</p>
        </Detail>
        <Detail
          icon={<CalendarClock className="h-4 w-4" aria-hidden="true" />}
          title={dict.slotLabel}
          accent
        >
          <p className="font-mono text-[0.9375rem] text-[color:var(--color-forest-deep)]">
            {dict.slotValue}
          </p>
        </Detail>
        <Detail
          icon={<UserRound className="h-4 w-4" aria-hidden="true" />}
          title={dict.contactLabel}
        >
          <p className="text-[0.9375rem] font-medium text-[color:var(--color-forest-deep)]">
            {dict.contactName}
          </p>
          <a
            href={`tel:${dict.contactPhone.replace(/\s+/g, '')}`}
            className={cn(
              'mt-0.5 inline-flex items-center gap-1.5 text-sm text-[color:var(--color-forest)]',
              'underline-offset-4 transition-colors hover:text-[color:var(--color-sport-orange-hot)] hover:underline',
            )}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {dict.contactPhone}
          </a>
        </Detail>
        <Detail
          icon={<Camera className="h-4 w-4" aria-hidden="true" />}
          title={dict.absenceLabel}
        >
          <p className="text-sm text-[color:var(--color-ash)]">{dict.absenceCopy}</p>
        </Detail>
      </CardContent>
    </Card>
  );
}

interface DetailProps {
  readonly icon: React.ReactNode;
  readonly title: string;
  readonly children: React.ReactNode;
  readonly accent?: boolean;
}

function Detail({ icon, title, children, accent = false }: DetailProps) {
  return (
    <div
      className={cn(
        'flex gap-3 rounded-[var(--radius-md)] border p-4',
        accent
          ? 'border-[color:var(--color-sport-orange)]/25 bg-[color:var(--color-sport-orange)]/[0.05]'
          : 'border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)]/40',
      )}
    >
      <span
        className={cn(
          'mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full',
          accent
            ? 'bg-[color:var(--color-sport-orange)]/15 text-[color:var(--color-sport-orange-hot)]'
            : 'bg-[color:var(--color-forest)]/[0.08] text-[color:var(--color-forest)]',
        )}
      >
        {icon}
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="eyebrow">{title}</span>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}
