'use client';

import { useLocale } from 'next-intl';
import { Cookie } from 'lucide-react';

import { cn } from '@/lib/utils';
import { useConsent } from './ConsentProvider';

type Locale = 'fr' | 'en' | 'pt';

const LABELS: Record<Locale, string> = {
  fr: 'Préférences cookies',
  en: 'Cookie preferences',
  pt: 'Preferências de cookies',
};

function isLocale(value: string): value is Locale {
  return value === 'fr' || value === 'en' || value === 'pt';
}

interface CookieSettingsTriggerProps {
  className?: string;
  showIcon?: boolean;
}

/**
 * Inline trigger that reopens the consent customization sheet.
 * Intended for placement in the footer's legal column.
 */
export function CookieSettingsTrigger({
  className,
  showIcon = true,
}: CookieSettingsTriggerProps) {
  const { openSettings } = useConsent();
  const rawLocale = useLocale();
  const locale: Locale = isLocale(rawLocale) ? rawLocale : 'fr';

  return (
    <button
      type="button"
      onClick={openSettings}
      className={cn(
        'group inline-flex items-center gap-1.5 text-[0.9375rem] text-[color:var(--color-cream)]/80',
        'transition-colors hover:text-[color:var(--color-cream)] cursor-pointer',
        'focus-visible:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-forest-deep)]',
        className,
      )}
    >
      {showIcon ? (
        <Cookie
          className="h-3.5 w-3.5 opacity-70 transition-opacity group-hover:opacity-100"
          aria-hidden="true"
        />
      ) : null}
      <span className="relative">
        {LABELS[locale]}
        <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 origin-left bg-[color:var(--color-sport-orange)] transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
      </span>
    </button>
  );
}
