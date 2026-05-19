'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import {
  addDaysIso,
  nextMondayAfter,
  type SubscriptionState,
} from '@/lib/subscription-state';
import type { SubscriptionCopy } from './dict';

const REASON_KEYS = [
  'tooExpensive',
  'leftLisbon',
  'cookingMyself',
  'menuMismatch',
  'customerService',
  'other',
] as const;

type ReasonKey = (typeof REASON_KEYS)[number];

interface CancelTunnelProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly state: SubscriptionState;
  readonly copy: SubscriptionCopy;
  readonly onConfirm: (payload: { reason: ReasonKey; comment?: string; effectiveDate: string }) => void;
}

export function CancelTunnel({
  open,
  onOpenChange,
  state: _state,
  copy,
  onConfirm,
}: CancelTunnelProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [reason, setReason] = useState<ReasonKey | ''>('');
  const [comment, setComment] = useState('');
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!open) {
      // Reset to a clean state when the sheet closes
      setStep(1);
      setReason('');
      setComment('');
      setTouched(false);
    }
  }, [open]);

  const nextDelivery = useMemo(() => nextMondayAfter().toISOString(), []);
  const effectiveDate = useMemo(() => addDaysIso(nextDelivery, 7), [nextDelivery]);

  const otherTooShort = reason === 'other' && comment.trim().length < 10;
  const canContinue = reason !== '' && (reason !== 'other' || !otherTooShort);

  const handleContinue = () => {
    setTouched(true);
    if (!canContinue) return;
    setStep(2);
  };

  const handleConfirm = () => {
    if (!reason) return;
    onConfirm({
      reason,
      comment: reason === 'other' ? comment.trim() : undefined,
      effectiveDate,
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex h-full w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-md"
      >
        <header className="border-b border-[color:var(--color-forest)]/8 px-6 py-5">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]">
            {copy.cancel.stepIndicator
              .replace('{current}', String(step))
              .replace('{total}', '2')}
          </p>
          <StepProgress current={step} />
        </header>

        <div className="flex-1 px-6 py-6">
          {step === 1 ? (
            <Step1
              copy={copy}
              reason={reason}
              comment={comment}
              touched={touched}
              otherTooShort={otherTooShort}
              onReasonChange={(v) => {
                setReason(v);
                setTouched(false);
              }}
              onCommentChange={(v) => {
                setComment(v);
                setTouched(false);
              }}
            />
          ) : (
            <Step2
              copy={copy}
              nextDelivery={nextDelivery}
              effectiveDate={effectiveDate}
            />
          )}
        </div>

        <footer className="sticky bottom-0 flex flex-col gap-2 border-t border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)] px-6 py-4">
          {step === 1 ? (
            <Button variant="forest" size="lg" onClick={handleContinue} disabled={!canContinue}>
              {copy.cancel.next}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={handleConfirm}
              className="bg-[color:var(--color-terracotta)] hover:bg-[color:var(--color-terracotta)]/90 hover:shadow-[var(--shadow-elevated)]"
            >
              {copy.cancel.confirm}
            </Button>
          )}
          <button
            type="button"
            onClick={() => (step === 2 ? setStep(1) : onOpenChange(false))}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-[var(--radius-pill)] py-2 text-sm font-medium text-[color:var(--color-stone)] underline-offset-4 transition-colors hover:text-[color:var(--color-espresso)] hover:underline"
          >
            {step === 2 ? <ArrowLeft className="h-3.5 w-3.5" /> : null}
            {copy.cancel.back}
          </button>
        </footer>

        {/* Visually-hidden description for a11y — Sheet requires Title + Description in Radix 1.1 */}
        <SheetHeader className="sr-only">
          <SheetTitle>{copy.cancel.heading}</SheetTitle>
          <SheetDescription>{copy.cancel.intro}</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}

function StepProgress({ current }: { current: 1 | 2 }) {
  return (
    <div className="mt-3 flex gap-1.5" aria-hidden="true">
      {[1, 2].map((i) => (
        <span
          key={i}
          className={cn(
            'h-1 flex-1 rounded-full transition-colors',
            i <= current ? 'bg-[color:var(--color-forest)]' : 'bg-[color:var(--color-mist)]',
          )}
        />
      ))}
    </div>
  );
}

interface Step1Props {
  readonly copy: SubscriptionCopy;
  readonly reason: ReasonKey | '';
  readonly comment: string;
  readonly touched: boolean;
  readonly otherTooShort: boolean;
  readonly onReasonChange: (value: ReasonKey) => void;
  readonly onCommentChange: (value: string) => void;
}

function Step1({
  copy,
  reason,
  comment,
  touched,
  otherTooShort,
  onReasonChange,
  onCommentChange,
}: Step1Props) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-[1.375rem] font-semibold leading-tight text-[color:var(--color-forest-deep)]">
          {copy.cancel.step1Title}
        </h2>
        <p className="text-sm text-[color:var(--color-ash)]">{copy.cancel.step1Subtitle}</p>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="cancel-reason">{copy.cancel.reasonLabel}</Label>
        <Select value={reason || undefined} onValueChange={(v) => onReasonChange(v as ReasonKey)}>
          <SelectTrigger id="cancel-reason" aria-label={copy.cancel.reasonLabel}>
            <SelectValue placeholder={copy.cancel.reasonLabel} />
          </SelectTrigger>
          <SelectContent>
            {REASON_KEYS.map((key) => (
              <SelectItem key={key} value={key}>
                {copy.cancel.reasons[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {reason === 'other' ? (
        <div className="flex flex-col gap-2">
          <Label htmlFor="cancel-comment">{copy.cancel.otherLabel}</Label>
          <textarea
            id="cancel-comment"
            value={comment}
            onChange={(e) => onCommentChange(e.target.value)}
            placeholder={copy.cancel.otherPlaceholder}
            rows={4}
            minLength={10}
            className="flex w-full rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/15 bg-[color:var(--color-paper)] px-4 py-3 text-[0.9375rem] text-[color:var(--color-espresso)] placeholder:text-[color:var(--color-stone)] transition-colors focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]"
          />
          {touched && otherTooShort ? (
            <p className="text-xs text-[color:var(--color-danger)]">{copy.cancel.otherMin}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

interface Step2Props {
  readonly copy: SubscriptionCopy;
  readonly nextDelivery: string;
  readonly effectiveDate: string;
}

function Step2({ copy, nextDelivery, effectiveDate }: Step2Props) {
  const bullets = [
    copy.cancel.bullet1.replace('{nextDelivery}', copy.formats.date(nextDelivery)),
    copy.cancel.bullet2.replace('{effectiveDate}', copy.formats.date(effectiveDate)),
    copy.cancel.bullet3,
    copy.cancel.bullet4,
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-[1.375rem] font-semibold leading-tight text-[color:var(--color-forest-deep)]">
          {copy.cancel.step2Title}
        </h2>
        <p className="text-sm text-[color:var(--color-ash)]">{copy.cancel.step2Subtitle}</p>
      </div>

      <ul className="flex flex-col gap-3 rounded-[var(--radius-lg)] bg-[color:var(--color-mist)]/40 p-5">
        {bullets.map((line, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-[color:var(--color-espresso)]">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-forest)]"
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
