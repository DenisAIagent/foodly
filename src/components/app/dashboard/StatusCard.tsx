'use client';

import { ArrowRight, ChefHat, Clock, PackageCheck, Sparkles, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';

import type { MenuDict } from '@/components/app/menu-selection/menu-i18n';

export type OrderStatus =
  | 'awaiting-selection'
  | 'preparation'
  | 'in-kitchen'
  | 'in-delivery'
  | 'delivered';

interface StatusCardProps {
  readonly status: OrderStatus;
  readonly dict: MenuDict;
  readonly selectionCount: number;
}

interface StatusVisual {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly body: string;
  readonly cta?: { readonly label: string; readonly href: '/app/menu' | '/app/order' | '/app/history' };
  readonly accent: boolean;
}

function buildVisual(status: OrderStatus, dict: MenuDict): StatusVisual {
  switch (status) {
    case 'awaiting-selection':
      return {
        icon: Sparkles,
        title: dict.status_awaiting_title,
        body: dict.status_awaiting_body,
        cta: { label: dict.status_awaiting_cta, href: '/app/menu' },
        accent: true,
      };
    case 'preparation':
      return {
        icon: Clock,
        title: dict.status_preparation_title,
        body: dict.status_preparation_body,
        accent: false,
      };
    case 'in-kitchen':
      return {
        icon: ChefHat,
        title: dict.status_kitchen_title,
        body: dict.status_kitchen_body,
        accent: false,
      };
    case 'in-delivery':
      return {
        icon: Truck,
        title: dict.status_delivery_title,
        body: dict.status_delivery_body,
        cta: { label: dict.status_delivery_cta, href: '/app/order' },
        accent: true,
      };
    case 'delivered':
      return {
        icon: PackageCheck,
        title: dict.status_delivered_title,
        body: dict.status_delivered_body,
        cta: { label: dict.status_delivered_cta, href: '/app/history' },
        accent: false,
      };
  }
}

export function StatusCard({ status, dict, selectionCount }: StatusCardProps) {
  const visual = buildVisual(status, dict);
  const Icon = visual.icon;

  return (
    <section
      aria-labelledby="dashboard-status-title"
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-xl)] border p-8 sm:p-10',
        'border-[color:var(--color-forest)]/8 bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)]',
      )}
    >
      {/* Ambient orange glow for awaiting state */}
      {visual.accent ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[color:var(--color-sport-orange)]/35 blur-3xl"
        />
      ) : null}

      <div className="relative grid gap-6 sm:grid-cols-[auto_1fr_auto] sm:items-center">
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex h-16 w-16 items-center justify-center rounded-full',
            visual.accent
              ? 'bg-[color:var(--color-sport-orange)] text-white shadow-[var(--shadow-glow-orange)]'
              : 'bg-[color:var(--color-cream)]/10 text-[color:var(--color-cream)]',
          )}
        >
          <Icon className="h-7 w-7" />
        </span>

        <div className="min-w-0">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-cream)]/60">
            {dict.status_eyebrow}
          </p>
          <h2
            id="dashboard-status-title"
            className="mt-2 font-display text-2xl font-semibold text-[color:var(--color-cream)] sm:text-3xl"
          >
            {visual.title}
          </h2>
          <p className="mt-2 max-w-xl text-[color:var(--color-cream)]/80">{visual.body}</p>
          {status === 'awaiting-selection' && selectionCount > 0 ? (
            <p className="mt-3 inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[color:var(--color-cream)]/10 px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[color:var(--color-cream)]/90">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-sport-orange)]" />
              {selectionCount} / 10
            </p>
          ) : null}
        </div>

        {visual.cta ? (
          <Link
            href={visual.cta.href}
            className={cn(
              'inline-flex items-center gap-2 self-start rounded-[var(--radius-pill)] px-5 py-3 text-[0.9375rem] font-medium',
              'transition-[transform,box-shadow,background-color] duration-200 ease-[var(--ease-out-expo)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-forest-deep)]',
              visual.accent
                ? 'bg-[color:var(--color-sport-orange)] text-white shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-[color:var(--color-sport-orange-hot)] hover:shadow-[var(--shadow-glow-orange)]'
                : 'bg-[color:var(--color-cream)] text-[color:var(--color-forest-deep)] hover:-translate-y-0.5',
            )}
          >
            {visual.cta.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
    </section>
  );
}
