import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AuthCardProps {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  eyebrow?: ReactNode;
  className?: string;
  footer?: ReactNode;
}

/**
 * Editorial auth card. Surfaces above mist, with a soft elevated shadow and
 * a thin Forest-tinted border that keeps the form feeling premium and calm
 * rather than corporate-default.
 */
export function AuthCard({
  title,
  subtitle,
  children,
  eyebrow,
  className,
  footer,
}: AuthCardProps) {
  return (
    <section
      aria-labelledby="auth-card-title"
      className={cn(
        'relative w-full overflow-hidden rounded-[var(--radius-lg)]',
        'border border-[color:var(--color-mist)] bg-[color:var(--color-paper)]',
        'shadow-[var(--shadow-elevated)]',
        className,
      )}
    >
      {/* subtle ambient corner glow — premium, not theatrical */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[color:var(--color-sport-orange)]/8 blur-2xl"
      />

      <div className="relative px-6 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-9">
        {eyebrow ? <div className="mb-4">{eyebrow}</div> : null}
        <h1
          id="auth-card-title"
          className="font-display text-[1.75rem] leading-tight tracking-tight text-[color:var(--color-forest-deep)] sm:text-[2rem]"
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[color:var(--color-ash)]">
            {subtitle}
          </p>
        ) : null}

        <div className="mt-6">{children}</div>
      </div>

      {footer ? (
        <div className="relative border-t border-[color:var(--color-mist)] bg-[color:var(--color-cream)]/60 px-6 py-4 sm:px-8">
          {footer}
        </div>
      ) : null}
    </section>
  );
}
