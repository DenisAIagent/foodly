'use client';

import { UtensilsCrossed } from 'lucide-react';

import type { MenuDict } from './menu-i18n';

interface ConsumingModeProps {
  readonly dict: MenuDict;
}

export function ConsumingMode({ dict }: ConsumingModeProps) {
  return (
    <section className="flex flex-col items-center gap-4 rounded-[var(--radius-xl)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-12 text-center">
      <span
        aria-hidden="true"
        className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--color-cream)] text-[color:var(--color-forest)]"
      >
        <UtensilsCrossed className="h-7 w-7" />
      </span>
      <h1 className="font-display text-3xl font-semibold text-[color:var(--color-forest-deep)]">
        {dict.consuming_title}
      </h1>
      <p className="max-w-md text-[color:var(--color-ash)]">{dict.consuming_body}</p>
    </section>
  );
}
