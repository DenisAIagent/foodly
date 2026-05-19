'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu } from 'lucide-react';

import { Link, type routing } from '@/i18n/routing';
import { Logo } from './Logo';
import { CtaButton } from './CtaButton';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

type Pathname = keyof typeof routing.pathnames;

interface NavItem {
  href: Pathname;
  labelKey: 'how_it_works' | 'menu' | 'pricing' | 'faq';
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/how-it-works', labelKey: 'how_it_works' },
  { href: '/menu', labelKey: 'menu' },
  { href: '/pricing', labelKey: 'pricing' },
  { href: '/faq', labelKey: 'faq' },
];

/**
 * Public marketing header.
 *
 * Sticky-on-scroll with subtle glass + border state once the page has moved
 * 16px from the top. Mobile uses a Sheet for the burger menu.
 */
export function Header() {
  const t = useTranslations('nav');
  const tc = useTranslations('common');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-[background-color,backdrop-filter,border-color] duration-300 ease-[var(--ease-out-expo)]',
        scrolled
          ? 'border-b border-[color:var(--color-forest)]/8 bg-[color:var(--color-cream)]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-edge mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 sm:h-20">
        <Logo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'inline-flex items-center rounded-[var(--radius-pill)] px-3 py-2 text-sm font-medium',
                    'text-[color:var(--color-espresso)]/80 transition-colors duration-150',
                    'hover:bg-[color:var(--color-forest)]/[0.06] hover:text-[color:var(--color-forest-deep)]',
                  )}
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex md:items-center md:gap-2">
          <LanguageSwitcher />
          <Button asChild variant="ghost" size="sm">
            <Link href="/auth/login">{t('login')}</Link>
          </Button>
          <CtaButton href="/onboarding/plan" size="sm" withArrow>
            {tc('cta_subscribe')}
          </CtaButton>
        </div>

        {/* Mobile burger */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label={tc('open_menu')}
                className="rounded-full"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[88vw] max-w-sm flex-col gap-8 p-6">
              <SheetHeader>
                <SheetTitle className="font-mono text-xs uppercase tracking-[0.18em] text-[color:var(--color-stone)]">
                  Foodly
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile">
                <ul className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-[var(--radius-md)] px-3 py-3 text-lg font-medium hover:bg-[color:var(--color-forest)]/[0.06]"
                      >
                        {t(item.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto flex flex-col gap-3">
                <Button asChild variant="outline" size="md">
                  <Link href="/auth/login" onClick={() => setOpen(false)}>
                    {t('login')}
                  </Link>
                </Button>
                <CtaButton href="/onboarding/plan" size="md">
                  {tc('cta_subscribe')}
                </CtaButton>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
