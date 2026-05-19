'use client';

import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { AlertOctagon, Loader2, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { getOrderDict, type OrderDict } from './dictionary';

interface ReportProblemDialogProps {
  readonly locale: string;
}

interface ReportFormShape {
  subject: string;
  message: string;
}

function buildSchema(dict: OrderDict) {
  return z.object({
    subject: z.string().trim().min(3, { message: dict.reportErrSubject }),
    message: z.string().trim().min(20, { message: dict.reportErrMessage }),
  });
}

export function ReportProblemDialog({ locale }: ReportProblemDialogProps) {
  const dict = getOrderDict(locale);
  const [open, setOpen] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);
  const subjectId = useId();
  const messageId = useId();

  const schema = buildSchema(dict);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReportFormShape>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: { subject: '', message: '' },
  });

  const onSubmit = async () => {
    setSubmitting(true);
    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 700));
      toast.success(dict.reportToast);
      reset();
      setOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" size="md" className="gap-2">
          <AlertOctagon className="h-4 w-4" aria-hidden="true" />
          {dict.reportCtaLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{dict.reportDialogTitle}</DialogTitle>
          <DialogDescription>{dict.reportDialogDescription}</DialogDescription>
        </DialogHeader>

        <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor={subjectId}>{dict.reportSubjectLabel}</Label>
            <Input
              id={subjectId}
              type="text"
              placeholder={dict.reportSubjectPlaceholder}
              aria-invalid={errors.subject ? 'true' : 'false'}
              aria-describedby={errors.subject ? `${subjectId}-error` : undefined}
              className={cn(errors.subject && 'border-[color:var(--color-danger)]/60')}
              {...register('subject')}
            />
            {errors.subject?.message ? (
              <p
                id={`${subjectId}-error`}
                role="alert"
                className="text-sm text-[color:var(--color-danger)]"
              >
                {errors.subject.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor={messageId}>{dict.reportMessageLabel}</Label>
            <textarea
              id={messageId}
              rows={5}
              placeholder={dict.reportMessagePlaceholder}
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={errors.message ? `${messageId}-error` : undefined}
              className={cn(
                'w-full rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/15',
                'bg-[color:var(--color-paper)] px-4 py-3 text-[0.9375rem] text-[color:var(--color-espresso)]',
                'placeholder:text-[color:var(--color-stone)] transition-colors duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)]',
                'focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)] focus-visible:border-transparent',
                'resize-y',
                errors.message && 'border-[color:var(--color-danger)]/60',
              )}
              {...register('message')}
            />
            {errors.message?.message ? (
              <p
                id={`${messageId}-error`}
                role="alert"
                className="text-sm text-[color:var(--color-danger)]"
              >
                {errors.message.message}
              </p>
            ) : null}
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => {
                setOpen(false);
                reset();
              }}
              disabled={isSubmitting}
            >
              {dict.reportCancel}
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={isSubmitting}
              aria-busy={isSubmitting ? 'true' : 'false'}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  {dict.reportSubmitting}
                </>
              ) : (
                <>
                  {dict.reportSubmit}
                  <Send aria-hidden="true" />
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
