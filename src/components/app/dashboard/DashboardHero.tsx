'use client';

import { useEffect, useState } from 'react';

import type { Locale } from '@/i18n/routing';
import type { MenuDict } from '@/components/app/menu-selection/menu-i18n';
import { formatShortDate, interpolate } from '@/components/app/menu-selection/menu-helpers';

interface DashboardHeroProps {
  readonly dict: MenuDict;
  readonly locale: Locale;
  readonly weekStart: Date;
  readonly mealsPlanned: number;
}

interface StoredAddress {
  readonly firstName?: string;
  readonly name?: string;
}

function readGivenName(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('foodly_onboarding_address');
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      const candidate = parsed as StoredAddress;
      const first = candidate.firstName;
      if (typeof first === 'string' && first.trim().length > 0) {
        return first.trim();
      }
      const full = candidate.name;
      if (typeof full === 'string' && full.trim().length > 0) {
        return full.split(/\s+/)[0] ?? null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function DashboardHero({ dict, locale, weekStart, mealsPlanned }: DashboardHeroProps) {
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    setName(readGivenName());
  }, []);

  const greeting = name
    ? interpolate(dict.greeting_named, { name })
    : dict.greeting;
  const weekLabel = interpolate(dict.week_of, { date: formatShortDate(weekStart, locale) });
  const mealsLabel = interpolate(dict.meals_planned, { count: mealsPlanned });

  return (
    <header className="mb-8">
      <h1 className="font-display text-3xl font-semibold leading-tight text-[color:var(--color-forest-deep)] sm:text-4xl">
        {greeting}
      </h1>
      <p className="mt-2 text-[color:var(--color-ash)]">
        <span>{weekLabel}</span>
        <span className="mx-2 text-[color:var(--color-fog)]">·</span>
        <span>{mealsLabel}</span>
      </p>
    </header>
  );
}
