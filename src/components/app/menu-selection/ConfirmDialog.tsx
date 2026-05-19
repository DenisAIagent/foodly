'use client';

import Image from 'next/image';

import type { Dish } from '@/data/sample-dishes';
import type { Locale } from '@/i18n/routing';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

import { sumMacros } from './menu-helpers';
import type { MenuDict } from './menu-i18n';

interface ConfirmDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onConfirm: () => void;
  readonly selectedDishes: readonly Dish[];
  readonly locale: Locale;
  readonly dict: MenuDict;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  selectedDishes,
  locale,
  dict,
}: ConfirmDialogProps) {
  const macros = sumMacros(selectedDishes);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>{dict.confirm_title}</DialogTitle>
        <DialogDescription>{dict.confirm_body}</DialogDescription>

        <ul className="-mx-2 mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {selectedDishes.map((dish) => (
            <li
              key={dish.id}
              className="flex flex-col gap-2 rounded-[var(--radius-md)] bg-[color:var(--color-cream)] p-2"
            >
              <div className="relative aspect-square overflow-hidden rounded-[var(--radius-sm)]">
                <Image
                  src={dish.imageUrl}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>
              <p className="line-clamp-2 text-[0.75rem] leading-tight text-[color:var(--color-espresso)]">
                {dish.name[locale]}
              </p>
            </li>
          ))}
        </ul>

        <dl className="mt-4 grid grid-cols-4 gap-3 rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-cream)] p-4">
          <SummaryMacro label={dict.macros_kcal} value={macros.kcal} />
          <SummaryMacro label={dict.macros_protein} value={`${macros.protein}g`} />
          <SummaryMacro label={dict.macros_carbs} value={`${macros.carbs}g`} />
          <SummaryMacro label={dict.macros_fat} value={`${macros.fat}g`} />
        </dl>

        <DialogFooter className="mt-2">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {locale === 'fr' ? 'Annuler' : locale === 'pt' ? 'Cancelar' : 'Cancel'}
          </Button>
          <Button variant="primary" onClick={onConfirm}>
            {dict.confirm_cta}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SummaryMacro({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col">
      <dt className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-[color:var(--color-stone)]">
        {label}
      </dt>
      <dd className="font-display text-base font-semibold text-[color:var(--color-forest-deep)]">
        {value}
      </dd>
    </div>
  );
}
