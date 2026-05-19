import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AccountSectionProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: 'default' | 'danger';
}

/**
 * Editorial section block used across all account pages.
 * - Subtle top border + eyebrow + title + content.
 * - Two-column on desktop (intro / content), stacked on mobile.
 */
export function AccountSection({
  eyebrow,
  title,
  description,
  action,
  children,
  className,
  tone = 'default',
}: AccountSectionProps) {
  return (
    <section
      className={cn(
        'border-t pt-10 sm:pt-14',
        tone === 'danger'
          ? 'border-[color:var(--color-terracotta)]/30'
          : 'border-[color:var(--color-forest)]/10',
        className,
      )}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-12">
        <header className="flex flex-col gap-3">
          {eyebrow ? (
            <p
              className={cn(
                'eyebrow',
                tone === 'danger' && 'text-[color:var(--color-terracotta)]',
              )}
            >
              {eyebrow}
            </p>
          ) : null}
          <h2
            className={cn(
              'text-[length:var(--text-h3)] font-semibold leading-tight tracking-tight',
              tone === 'danger'
                ? 'text-[color:var(--color-terracotta)]'
                : 'text-[color:var(--color-forest-deep)]',
            )}
          >
            {title}
          </h2>
          {description ? (
            <p className="text-[0.9375rem] leading-relaxed text-[color:var(--color-ash)]">
              {description}
            </p>
          ) : null}
          {action ? <div className="mt-1">{action}</div> : null}
        </header>
        <div className="flex flex-col gap-6">{children}</div>
      </div>
    </section>
  );
}
