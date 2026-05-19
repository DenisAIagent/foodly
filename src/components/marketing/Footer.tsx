import { useTranslations } from 'next-intl';
import { Instagram, Mail } from 'lucide-react';

import { Link, type routing } from '@/i18n/routing';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CookieSettingsTrigger } from '@/components/consent/CookieSettingsTrigger';
import { cn } from '@/lib/utils';

type Pathname = keyof typeof routing.pathnames;

type FooterLink = {
  href: Pathname;
  labelKey: 'how_it_works' | 'menu' | 'pricing' | 'faq' | 'about' | 'contact';
};

const PRODUCT_LINKS: readonly FooterLink[] = [
  { href: '/how-it-works', labelKey: 'how_it_works' },
  { href: '/menu', labelKey: 'menu' },
  { href: '/pricing', labelKey: 'pricing' },
  { href: '/faq', labelKey: 'faq' },
];

const COMPANY_LINKS: readonly FooterLink[] = [
  { href: '/about', labelKey: 'about' },
  { href: '/contact', labelKey: 'contact' },
];

type LegalLink = {
  href: '/legal/terms' | '/legal/privacy' | '/legal/cookies' | '/legal/mentions';
  label: string;
};

const LEGAL_LINKS: readonly LegalLink[] = [
  { href: '/legal/terms', label: 'Terms' },
  { href: '/legal/privacy', label: 'Privacy' },
  { href: '/legal/cookies', label: 'Cookies' },
  { href: '/legal/mentions', label: 'Legal notice' },
];

/**
 * Magazine-style footer.
 *
 * Forest-deep band with mixed grid: brand block spans 2 cols on lg+,
 * link columns sit on a 12-col grid with editorial spacing, language
 * switcher hangs in the bottom-right alongside the social row.
 */
export function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)]">
      {/* Subtle ambient orange wash, top-right, to avoid the flat-card footer look */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute right-[-12%] top-[-30%] h-[420px] w-[420px] rounded-full bg-[color:var(--color-sport-orange)] opacity-[0.08] blur-3xl" />
      </div>

      <div className="container-edge mx-auto max-w-7xl py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand block — spans 2 of 12 cols on desktop, editorial spacing */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-[color:var(--color-cream)] px-2 py-1.5">
                <Logo variant="compact" />
              </span>
            </div>
            <p className="mt-6 max-w-sm text-balance text-[1.0625rem] leading-relaxed text-[color:var(--color-cream)]/85">
              {t('tagline')}
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-[color:var(--color-cream)]/55">
              Lisboa · Almada · Caparica
            </p>
          </div>

          <FooterColumn title={t('col_product')}>
            {PRODUCT_LINKS.map((l) => (
              <FooterLinkItem key={l.href} href={l.href}>
                {tn(l.labelKey)}
              </FooterLinkItem>
            ))}
          </FooterColumn>

          <FooterColumn title={t('col_company')}>
            {COMPANY_LINKS.map((l) => (
              <FooterLinkItem key={l.href} href={l.href}>
                {tn(l.labelKey)}
              </FooterLinkItem>
            ))}
          </FooterColumn>

          <FooterColumn title={t('col_legal')}>
            {LEGAL_LINKS.map((l) => (
              <FooterLinkItem key={l.href} href={l.href}>
                {l.label}
              </FooterLinkItem>
            ))}
            <li>
              <CookieSettingsTrigger />
            </li>
          </FooterColumn>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-[color:var(--color-cream)]/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[color:var(--color-cream)]/55">
            © {year} Foodly. {t('rights')} {t('made_in')}
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com/foodly"
              aria-label="Instagram"
              rel="noreferrer noopener"
              target="_blank"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--color-cream)]/15 text-[color:var(--color-cream)]/80 transition-colors hover:border-[color:var(--color-cream)]/40 hover:text-[color:var(--color-cream)]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@foodly.app"
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--color-cream)]/15 text-[color:var(--color-cream)]/80 transition-colors hover:border-[color:var(--color-cream)]/40 hover:text-[color:var(--color-cream)]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <span className="mx-1 h-5 w-px bg-[color:var(--color-cream)]/15" />
            <LanguageSwitcher align="end" className="border-[color:var(--color-cream)]/15 bg-transparent text-[color:var(--color-cream)] hover:border-[color:var(--color-cream)]/40 hover:bg-[color:var(--color-cream)]/[0.06]" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="lg:col-span-2">
      <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[color:var(--color-cream)]/50">
        {title}
      </h2>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLinkItem({
  href,
  children,
  className,
}: {
  href: Pathname;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className={cn(
          'group inline-flex items-center gap-1.5 text-[0.9375rem] text-[color:var(--color-cream)]/80',
          'transition-colors hover:text-[color:var(--color-cream)]',
          className,
        )}
      >
        <span className="relative">
          {children}
          <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 origin-left bg-[color:var(--color-sport-orange)] transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
        </span>
      </Link>
    </li>
  );
}
