'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useTransition } from 'react';
import { Check, Languages } from 'lucide-react';

import { type Locale, routing, usePathname, useRouter } from '@/i18n/routing';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  className?: string;
  align?: 'start' | 'center' | 'end';
}

const LOCALE_LABEL_KEY = {
  fr: 'language_fr',
  en: 'language_en',
  pt: 'language_pt',
} as const;

const LOCALE_SHORT: Record<Locale, string> = {
  fr: 'FR',
  en: 'EN',
  pt: 'PT',
};

export function LanguageSwitcher({ className, align = 'end' }: LanguageSwitcherProps) {
  const t = useTranslations('common');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onSelect = (next: Locale) => {
    if (next === locale) return;
    startTransition(() => {
      // Cast required: next-intl typed pathnames widen at runtime to string.
      router.replace(
        // @ts-expect-error -- dynamic pathname forwarding is safe across locales
        { pathname, params },
        { locale: next },
      );
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t('language_label')}
        disabled={isPending}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-1.5',
          'font-mono text-xs uppercase tracking-[0.12em] text-[color:var(--color-espresso)]',
          'border border-[color:var(--color-forest)]/15 bg-transparent',
          'transition-colors hover:border-[color:var(--color-forest)]/40 hover:bg-[color:var(--color-forest)]/[0.04]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
          'disabled:opacity-50',
          className,
        )}
      >
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{LOCALE_SHORT[locale]}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="min-w-[12rem]">
        <DropdownMenuLabel>{t('language_label')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {routing.locales.map((loc) => {
          const labelKey = LOCALE_LABEL_KEY[loc];
          const active = loc === locale;
          return (
            <DropdownMenuItem
              key={loc}
              onSelect={() => onSelect(loc)}
              className={cn(
                'justify-between',
                active && 'text-[color:var(--color-forest)] font-medium',
              )}
            >
              <span>{t(labelKey)}</span>
              {active ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
