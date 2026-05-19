'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';

import { diffParts } from './menu-helpers';
import type { MenuDict } from './menu-i18n';

interface PreviewModeProps {
  readonly dict: MenuDict;
  readonly locale: Locale;
  readonly dishes: readonly Dish[];
  readonly opensAt: Date;
}

export function PreviewMode({ dict, locale, dishes, opensAt }: PreviewModeProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const { d, h, m, s } = now ? diffParts(opensAt, now) : { d: 0, h: 0, m: 0, s: 0 };

  return (
    <section className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-8 sm:p-12">
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[color:var(--color-sport-orange)]/25 bg-[color:var(--color-sport-orange)]/10 px-4 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-sport-orange-hot)]">
          <Sparkles className="h-3.5 w-3.5" />
          {dict.week_preview_eyebrow}
        </span>
        <h1 className="mt-6 font-display text-3xl font-semibold text-[color:var(--color-forest-deep)] sm:text-4xl">
          {dict.preview_title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[color:var(--color-ash)]">
          {dict.preview_body}
        </p>
        <p className="mt-8 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
          {dict.preview_countdown_label}
        </p>
        <div className="mt-3 inline-flex items-baseline gap-3 font-mono font-medium text-[color:var(--color-forest-deep)]">
          <CountdownChunk value={d} label={dict.preview_d} />
          <span className="text-[color:var(--color-stone)]">:</span>
          <CountdownChunk value={h} label={dict.preview_h} />
          <span className="text-[color:var(--color-stone)]">:</span>
          <CountdownChunk value={m} label={dict.preview_m} />
          <span className="text-[color:var(--color-stone)]">:</span>
          <CountdownChunk value={s} label={dict.preview_s} />
        </div>
      </div>

      {/* Blurred dish preview wall */}
      <div className="pointer-events-none mt-12 grid grid-cols-2 gap-3 opacity-50 sm:grid-cols-3 md:grid-cols-4">
        {dishes.slice(0, 8).map((dish) => (
          <div
            key={dish.id}
            className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)]"
            aria-hidden="true"
          >
            <Image
              src={dish.imageUrl}
              alt=""
              fill
              sizes="(min-width: 768px) 22vw, 45vw"
              className="object-cover blur-md scale-110"
            />
            <div className="absolute inset-0 bg-[color:var(--color-cream)]/30" />
          </div>
        ))}
      </div>
      <span className="sr-only">{locale}</span>
    </section>
  );
}

function CountdownChunk({ value, label }: { value: number; label: string }) {
  return (
    <span className="inline-flex flex-col items-center">
      <span className="font-display text-3xl font-semibold tabular-nums sm:text-4xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[color:var(--color-stone)]">
        {label}
      </span>
    </span>
  );
}
