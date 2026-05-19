import type { ReactNode } from 'react';

interface AccountPageHeaderProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}

/**
 * Consistent page hero used by every /app/account page.
 * Editorial restraint: eyebrow + display heading + supporting copy.
 */
export function AccountPageHeader({
  eyebrow,
  title,
  description,
  action,
}: AccountPageHeaderProps) {
  return (
    <header className="flex flex-col gap-5 pb-10 sm:pb-14 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl space-y-3">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="text-[length:var(--text-display)] font-semibold leading-[1.02] tracking-tight text-[color:var(--color-forest-deep)]">
          {title}
        </h1>
        {description ? (
          <p className="text-balance text-[1.0625rem] leading-relaxed text-[color:var(--color-ash)]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="flex shrink-0">{action}</div> : null}
    </header>
  );
}
