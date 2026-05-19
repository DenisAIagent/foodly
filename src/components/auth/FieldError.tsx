import { AlertCircle } from 'lucide-react';

interface FieldErrorProps {
  id: string;
  message?: string;
}

/**
 * Inline field error with assertive aria-live so screen readers
 * pick up validation feedback without losing keyboard context.
 */
export function FieldError({ id, message }: FieldErrorProps) {
  return (
    <p
      id={id}
      role="alert"
      aria-live="polite"
      className="mt-1.5 flex min-h-[1.25rem] items-center gap-1.5 text-xs text-[color:var(--color-danger)]"
    >
      {message ? (
        <>
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </>
      ) : null}
    </p>
  );
}
