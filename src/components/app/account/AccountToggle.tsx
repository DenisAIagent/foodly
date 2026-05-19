'use client';

import { useId } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AccountToggleProps {
  label: string;
  description?: ReactNode;
  checked: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  trailing?: ReactNode;
  className?: string;
}

/**
 * iOS-style switch styled with brand tokens.
 * Native checkbox under the hood for accessibility + keyboard support.
 */
export function AccountToggle({
  label,
  description,
  checked,
  disabled,
  onCheckedChange,
  trailing,
  className,
}: AccountToggleProps) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={cn(
        'group flex cursor-pointer items-start gap-4 rounded-[var(--radius-md)]',
        'border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-4 transition-colors',
        'hover:border-[color:var(--color-forest)]/20',
        disabled && 'cursor-not-allowed opacity-60 hover:border-[color:var(--color-forest)]/8',
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-sm font-medium text-[color:var(--color-espresso)]">
          {label}
          {trailing}
        </div>
        {description ? (
          <p className="mt-1 text-xs leading-relaxed text-[color:var(--color-stone)]">
            {description}
          </p>
        ) : null}
      </div>
      <div className="relative shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onCheckedChange?.(event.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            'block h-6 w-11 rounded-full bg-[color:var(--color-mist)] transition-colors duration-200',
            'peer-checked:bg-[color:var(--color-sport-orange)]',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--color-sport-orange)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[color:var(--color-cream)]',
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow',
            'transition-transform duration-200 ease-[var(--ease-out-expo)]',
            checked && 'translate-x-5',
          )}
        />
      </div>
    </label>
  );
}
