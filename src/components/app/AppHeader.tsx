'use client';

import { useTranslations } from 'next-intl';
import { ChevronDown, CreditCard, History, LogOut, MapPin, Settings, User } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { Logo } from '@/components/marketing/Logo';
import { LanguageSwitcher } from '@/components/marketing/LanguageSwitcher';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

/**
 * Header for authenticated /app routes.
 * Per PRD section 6: logo / Menu / Commande / Mon compte (dropdown).
 */
export function AppHeader() {
  const t = useTranslations('nav');

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)]/90 backdrop-blur-md">
      <div className="container-edge mx-auto flex h-16 max-w-7xl items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="App" className="hidden md:block">
            <ul className="flex items-center gap-1">
              <li>
                <AppNavLink href="/app/menu">{t('my_menu')}</AppNavLink>
              </li>
              <li>
                <AppNavLink href="/app/order">{t('my_order')}</AppNavLink>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/15',
                'bg-[color:var(--color-paper)] px-3.5 py-1.5 text-sm font-medium text-[color:var(--color-espresso)]',
                'transition-colors hover:border-[color:var(--color-forest)]/40',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2',
              )}
            >
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--color-forest)] text-[0.625rem] font-semibold text-[color:var(--color-cream)]"
              >
                F
              </span>
              <span className="hidden sm:inline">{t('my_account')}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[14rem]">
              <DropdownMenuLabel>{t('my_account')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/app/profile">
                  <User className="h-4 w-4" />
                  {t('my_profile')}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/app/subscription">
                  <CreditCard className="h-4 w-4" />
                  {t('my_subscription')}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/app/payment">
                  <CreditCard className="h-4 w-4" />
                  {t('my_payment')}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/app/addresses">
                  <MapPin className="h-4 w-4" />
                  {t('my_addresses')}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/app/history">
                  <History className="h-4 w-4" />
                  {t('my_history')}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/app/settings">
                  <Settings className="h-4 w-4" />
                  {t('my_settings')}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="text-[color:var(--color-danger)] focus:text-[color:var(--color-danger)]">
                <LogOut className="h-4 w-4" />
                {t('logout')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

function AppNavLink({
  href,
  children,
}: {
  href: '/app/menu' | '/app/order';
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-[var(--radius-pill)] px-3 py-2 text-sm font-medium text-[color:var(--color-espresso)]/80 transition-colors hover:bg-[color:var(--color-forest)]/[0.06] hover:text-[color:var(--color-forest-deep)]"
    >
      {children}
    </Link>
  );
}
