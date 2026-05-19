'use client';

import { useEffect, useState } from 'react';
import { Check, Info } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { SubscriptionCopy } from './dict';
import type { SubscriptionPlan } from '@/lib/subscription-state';

interface ChangePlanDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly currentPlan: SubscriptionPlan;
  readonly copy: SubscriptionCopy;
  readonly onConfirm: (plan: SubscriptionPlan) => void;
}

export function ChangePlanDialog({
  open,
  onOpenChange,
  currentPlan,
  copy,
  onConfirm,
}: ChangePlanDialogProps) {
  const [selected, setSelected] = useState<SubscriptionPlan>(currentPlan);

  useEffect(() => {
    if (open) setSelected(currentPlan);
  }, [open, currentPlan]);

  const handleConfirm = () => onConfirm(selected);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{copy.changeDialog.title}</DialogTitle>
          <DialogDescription>{copy.changeDialog.description}</DialogDescription>
        </DialogHeader>

        <div role="radiogroup" aria-label={copy.changeDialog.title} className="mt-2 grid gap-3">
          <PlanOption
            value="monthly"
            selected={selected === 'monthly'}
            current={currentPlan === 'monthly'}
            name={copy.changeDialog.monthlyName}
            price={copy.changeDialog.monthlyPrice}
            blurb={copy.changeDialog.monthlyBlurb}
            onSelect={() => setSelected('monthly')}
          />
          <PlanOption
            value="annual"
            selected={selected === 'annual'}
            current={currentPlan === 'annual'}
            name={copy.changeDialog.annualName}
            price={copy.changeDialog.annualPrice}
            blurb={copy.changeDialog.annualBlurb}
            badge={copy.changeDialog.annualSavings}
            onSelect={() => setSelected('annual')}
          />
        </div>

        <div className="mt-3 flex items-start gap-2 rounded-[var(--radius-md)] bg-[color:var(--color-mist)]/40 p-3 text-xs text-[color:var(--color-ash)]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--color-forest)]" />
          <p>{copy.changeDialog.proratedNote}</p>
        </div>

        <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            {copy.changeDialog.cancel}
          </Button>
          <Button variant="forest" onClick={handleConfirm} disabled={selected === currentPlan}>
            {copy.changeDialog.confirm}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface PlanOptionProps {
  readonly value: SubscriptionPlan;
  readonly selected: boolean;
  readonly current: boolean;
  readonly name: string;
  readonly price: string;
  readonly blurb: string;
  readonly badge?: string;
  readonly onSelect: () => void;
}

function PlanOption({ value, selected, current, name, price, blurb, badge, onSelect }: PlanOptionProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      data-value={value}
      className={cn(
        'group flex w-full items-start gap-4 rounded-[var(--radius-lg)] border p-4 text-left transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2',
        selected
          ? 'border-[color:var(--color-forest)] bg-[color:var(--color-forest)]/[0.04] shadow-[var(--shadow-soft)]'
          : 'border-[color:var(--color-forest)]/12 bg-[color:var(--color-paper)] hover:border-[color:var(--color-forest)]/40',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
          selected
            ? 'border-[color:var(--color-forest)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)]'
            : 'border-[color:var(--color-forest)]/30 bg-transparent',
        )}
      >
        {selected ? <Check className="h-3 w-3" /> : null}
      </span>
      <span className="flex flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-base font-semibold text-[color:var(--color-forest-deep)]">
            {name}
          </span>
          <span className="font-mono text-sm text-[color:var(--color-espresso)]">{price}</span>
          {badge ? (
            <span className="inline-flex items-center rounded-full bg-[color:var(--color-sport-orange)]/12 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-[color:var(--color-sport-orange-hot)]">
              {badge}
            </span>
          ) : null}
          {current ? (
            <span className="inline-flex items-center rounded-full bg-[color:var(--color-mist)] px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.12em] text-[color:var(--color-ash)]">
              ·
            </span>
          ) : null}
        </span>
        <span className="text-sm text-[color:var(--color-ash)]">{blurb}</span>
      </span>
    </button>
  );
}
