import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';

import { Link } from '@/i18n/routing';

/**
 * End-of-page CTA block — pushes users to /contact when no question has
 * matched their need. Forest-deep surface for editorial contrast.
 */
export function FaqContactCta() {
  const t = useTranslations('faq');

  return (
    <section
      aria-labelledby="faq-cta-heading"
      className="relative overflow-hidden bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[color:var(--color-sport-orange)]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-[color:var(--color-sage)]/15 blur-3xl"
      />
      <div className="container-edge relative mx-auto flex max-w-6xl flex-col gap-10 py-20 sm:py-24 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs tracking-[0.18em] text-[color:var(--color-sport-orange)] uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {t('cta_eyebrow')}
          </p>
          <h2
            id="faq-cta-heading"
            className="mt-5 text-balance text-[color:var(--color-cream)]"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            {t('cta_title')}
          </h2>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-[color:var(--color-cream)]/80">
            {t('cta_body')}
          </p>
        </div>

        <Link
          href="/contact"
          className="group inline-flex items-center gap-3 self-start rounded-[var(--radius-pill)] bg-[color:var(--color-sport-orange)] px-7 py-4 text-base font-medium text-white transition-[transform,box-shadow,background-color] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:bg-[color:var(--color-sport-orange-hot)] hover:shadow-[var(--shadow-glow-orange)] md:self-auto"
        >
          <span>{t('cta_button')}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
