import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AccountFieldProps {
  label: string;
  htmlFor?: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Form field shell. Label + control + hint/error.
 */
export function AccountField({
  label,
  htmlFor,
  hint,
  error,
  optional,
  className,
  children,
}: AccountFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="text-sm font-medium text-[color:var(--color-espresso)]"
        >
          {label}
        </label>
        {optional ? (
          <span className="text-xs text-[color:var(--color-stone)]">
            optional
          </span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p
          role="alert"
          className="text-xs font-medium text-[color:var(--color-danger)]"
        >
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[color:var(--color-stone)]">{hint}</p>
      ) : null}
    </div>
  );
}
