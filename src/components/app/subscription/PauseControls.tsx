'use client';

import { useMemo, useState } from 'react';
import { CalendarRange, Pause as PauseIcon } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import {
  isAfterWeeklyCutoff,
  nextMondayAfter,
  type SubscriptionState,
} from '@/lib/subscription-state';
import type { SubscriptionCopy } from './dict';

interface PauseControlsProps {
  readonly state: SubscriptionState;
  readonly copy: SubscriptionCopy;
  readonly onPauseThisWeek: () => void;
  readonly onPauseUntil: (isoUntil: string) => void;
}

type PauseDialogKind = 'this-week' | 'custom' | null;

function toInputDate(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function fromInputDate(value: string): string {
  // Local-tz interpretation, then ISO. The picker returns YYYY-MM-DD.
  const [y, m, d] = value.split('-').map((n) => Number(n));
  if (!y || !m || !d) return new Date().toISOString();
  const date = new Date(y, m - 1, d, 18, 0, 0, 0);
  return date.toISOString();
}

export function PauseControls({
  state,
  copy,
  onPauseThisWeek,
  onPauseUntil,
}: PauseControlsProps) {
  const [dialog, setDialog] = useState<PauseDialogKind>(null);
  const [customDate, setCustomDate] = useState<string>('');
  const afterCutoff = useMemo(() => isAfterWeeklyCutoff(), []);
  const nextDelivery = useMemo(() => {
    const monday = nextMondayAfter();
    if (afterCutoff) {
      // Skip a week: deliveries this week happen, the *next-next* Monday is the resume.
      monday.setDate(monday.getDate() + 7);
    }
    return monday;
  }, [afterCutoff]);

  const minDateInput = useMemo(() => {
    const min = new Date();
    min.setDate(min.getDate() + 7);
    return toInputDate(min);
  }, []);

  const handleConfirmThisWeek = () => {
    onPauseThisWeek();
    setDialog(null);
    toast.success(
      afterCutoff
        ? copy.pause.toastAfterCutoff
        : copy.pause.toastThisWeek,
    );
  };

  const handleConfirmCustom = () => {
    if (!customDate) return;
    const iso = fromInputDate(customDate);
    onPauseUntil(iso);
    const now = new Date().toISOString();
    setDialog(null);
    setCustomDate('');
    toast.success(
      copy.pause.toastRange
        .replace('{start}', copy.formats.date(now))
        .replace('{end}', copy.formats.date(iso)),
    );
  };

  return (
    <section
      aria-labelledby="pause-title"
      className="rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <span className="eyebrow">{copy.pause.title}</span>
        <h2
          id="pause-title"
          className="font-display text-[1.375rem] font-semibold leading-tight text-[color:var(--color-forest-deep)] sm:text-[1.5rem]"
        >
          {copy.pause.title}
        </h2>
        <p className="max-w-prose text-sm text-[color:var(--color-ash)]">{copy.pause.body}</p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button
          variant="outline"
          size="lg"
          onClick={() => setDialog('this-week')}
          disabled={state.status !== 'active'}
          className="justify-start gap-3 text-left"
        >
          <PauseIcon className="h-4 w-4 text-[color:var(--color-forest)]" />
          {copy.pause.pauseThisWeek}
        </Button>
        <Button
          variant="ghost"
          size="lg"
          onClick={() => setDialog('custom')}
          disabled={state.status !== 'active'}
          className="justify-start gap-3 border border-dashed border-[color:var(--color-forest)]/20 text-left hover:border-[color:var(--color-forest)]/40 hover:bg-[color:var(--color-forest)]/[0.04]"
        >
          <CalendarRange className="h-4 w-4 text-[color:var(--color-forest)]" />
          {copy.pause.pauseFrom}
        </Button>
      </div>

      {/* This-week confirmation */}
      <Dialog
        open={dialog === 'this-week'}
        onOpenChange={(o) => setDialog(o ? 'this-week' : null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{copy.pause.confirmTitle}</DialogTitle>
            <DialogDescription>
              {(afterCutoff
                ? copy.pause.confirmBodyAfterCutoff
                : copy.pause.confirmBodyThisWeek
              ).replace('{dateNext}', copy.formats.date(nextDelivery.toISOString()))}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={() => setDialog(null)}>
              {copy.pause.cancel}
            </Button>
            <Button variant="forest" onClick={handleConfirmThisWeek}>
              {copy.pause.confirm}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Custom range */}
      <Dialog open={dialog === 'custom'} onOpenChange={(o) => setDialog(o ? 'custom' : null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{copy.pause.pauseFrom}</DialogTitle>
            <DialogDescription>{copy.pause.pickerHint}</DialogDescription>
          </DialogHeader>

          <div className="mt-4 flex flex-col gap-2">
            <label
              htmlFor="pause-end-date"
              className="text-sm font-medium text-[color:var(--color-espresso)]"
            >
              {copy.pause.pickerLabel}
            </label>
            <input
              id="pause-end-date"
              type="date"
              min={minDateInput}
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="flex h-12 w-full rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/15 bg-[color:var(--color-paper)] px-4 py-2 text-[0.9375rem] text-[color:var(--color-espresso)] transition-colors duration-150 focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]"
            />
            {customDate ? (
              <p className="text-xs text-[color:var(--color-ash)]">
                {copy.pause.endsLabel}: {copy.formats.date(fromInputDate(customDate))}
              </p>
            ) : null}
          </div>

          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={() => setDialog(null)}>
              {copy.pause.cancel}
            </Button>
            <Button variant="forest" onClick={handleConfirmCustom} disabled={!customDate}>
              {copy.pause.confirm}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
