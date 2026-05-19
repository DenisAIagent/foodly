'use client';

import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Loader2, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import type { ContactCopy } from './dict';

interface ContactFormProps {
  copy: ContactCopy;
}

type SubjectValue =
  | 'general'
  | 'order_issue'
  | 'diet'
  | 'partnership'
  | 'other';

interface FormShape {
  name: string;
  email: string;
  subject: SubjectValue;
  message: string;
}

function buildSchema(copy: ContactCopy) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, { message: copy.err_name_min }),
    email: z
      .string()
      .trim()
      .email({ message: copy.err_email_invalid }),
    subject: z.enum(['general', 'order_issue', 'diet', 'partnership', 'other'], {
      errorMap: () => ({ message: copy.err_subject_required }),
    }),
    message: z
      .string()
      .trim()
      .min(20, { message: copy.err_message_min }),
  });
}

export function ContactForm({ copy }: ContactFormProps) {
  const [isSubmitting, setSubmitting] = useState(false);
  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();
  const noteId = useId();

  const schema = buildSchema(copy);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormShape>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      subject: undefined as unknown as SubjectValue,
      message: '',
    },
  });

  const subjectValue = watch('subject');

  const subjectOptions: ReadonlyArray<{ value: SubjectValue; label: string }> = [
    { value: 'general', label: copy.subject_general },
    { value: 'order_issue', label: copy.subject_order_issue },
    { value: 'diet', label: copy.subject_diet },
    { value: 'partnership', label: copy.subject_partnership },
    { value: 'other', label: copy.subject_other },
  ];

  const onSubmit = async () => {
    setSubmitting(true);
    try {
      // UI-only demo: simulate network latency. No backend in v1.
      await new Promise<void>((resolve) => setTimeout(resolve, 800));
      toast.success(copy.toast_success);
      reset();
    } catch {
      toast.error(copy.toast_error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-describedby={noteId}
      className="flex flex-col gap-6"
    >
      {/* Name */}
      <div className="flex flex-col gap-2">
        <Label htmlFor={nameId}>{copy.field_name}</Label>
        <Input
          id={nameId}
          type="text"
          autoComplete="name"
          placeholder={copy.field_name_placeholder}
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? `${nameId}-error` : undefined}
          className={cn(errors.name && 'border-[color:var(--color-danger)]/60')}
          {...register('name')}
        />
        {errors.name?.message ? (
          <p
            id={`${nameId}-error`}
            role="alert"
            className="text-sm text-[color:var(--color-danger)]"
          >
            {errors.name.message}
          </p>
        ) : null}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <Label htmlFor={emailId}>{copy.field_email}</Label>
        <Input
          id={emailId}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={copy.field_email_placeholder}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? `${emailId}-error` : undefined}
          className={cn(errors.email && 'border-[color:var(--color-danger)]/60')}
          {...register('email')}
        />
        {errors.email?.message ? (
          <p
            id={`${emailId}-error`}
            role="alert"
            className="text-sm text-[color:var(--color-danger)]"
          >
            {errors.email.message}
          </p>
        ) : null}
      </div>

      {/* Subject */}
      <div className="flex flex-col gap-2">
        <Label htmlFor={subjectId}>{copy.field_subject}</Label>
        <Select
          value={subjectValue ?? ''}
          onValueChange={(v) =>
            setValue('subject', v as SubjectValue, {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
        >
          <SelectTrigger
            id={subjectId}
            aria-invalid={errors.subject ? 'true' : 'false'}
            aria-describedby={
              errors.subject ? `${subjectId}-error` : undefined
            }
            className={cn(
              errors.subject && 'border-[color:var(--color-danger)]/60',
            )}
          >
            <SelectValue placeholder={copy.field_subject_placeholder} />
          </SelectTrigger>
          <SelectContent>
            {subjectOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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

      {/* Message */}
      <div className="flex flex-col gap-2">
        <Label htmlFor={messageId}>{copy.field_message}</Label>
        <textarea
          id={messageId}
          rows={6}
          placeholder={copy.field_message_placeholder}
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? `${messageId}-error` : undefined}
          className={cn(
            'w-full rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/15',
            'bg-[color:var(--color-paper)] px-4 py-3 text-[0.9375rem] text-[color:var(--color-espresso)]',
            'placeholder:text-[color:var(--color-stone)]',
            'transition-colors duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)] focus-visible:border-transparent',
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

      <p id={noteId} className="text-sm text-[color:var(--color-stone)]">
        {copy.ui_only_note}
      </p>

      <div className="pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          aria-busy={isSubmitting ? 'true' : 'false'}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" />
              {copy.submit_loading}
            </>
          ) : (
            <>
              {copy.submit_idle}
              <Send aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
