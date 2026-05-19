import { ArrowUpRight } from 'lucide-react';

import { CtaButton } from '@/components/marketing/CtaButton';
import { Link } from '@/i18n/routing';
import type { Dict } from './dict';
import { RevealOnView } from './RevealOnView';

interface CtaBandProps {
  dict: Dict['cta'];
}

export function CtaBand({ dict }: CtaBandProps) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)]"
    >
      {/* Ambient orange wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 right-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[color:var(--color-sport-orange)]/15 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-[-6rem] h-[20rem] w-[20rem] rounded-full bg-[color:var(--color-forest)] opacity-50 blur-3xl" />
      </div>

      <div className="container-edge mx-auto max-w-[1080px] py-[clamp(4rem,3rem+4vw,7rem)]">
        <RevealOnView className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow text-[color:var(--color-sport-orange)]">
              {dict.eyebrow}
            </p>
            <h2
              id="cta-heading"
              className="mt-5 text-balance text-[length:var(--text-display)] leading-[1.02] font-semibold tracking-[-0.02em] text-[color:var(--color-cream)]"
            >
              {dict.title}
            </h2>
            <p className="mt-6 max-w-[52ch] text-[length:var(--text-base)] leading-relaxed text-[color:var(--color-cream)]/80">
              {dict.lede}
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4 lg:flex-col lg:items-end">
            <CtaButton href="/onboarding/plan" size="lg">
              {dict.primary}
            </CtaButton>
            <Link
              href="/menu"
              className="group inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[color:var(--color-cream)]/20 px-7 py-3.5 text-[0.9375rem] font-medium text-[color:var(--color-cream)] transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-[color:var(--color-cream)]/40 hover:bg-[color:var(--color-cream)]/[0.06]"
            >
              <span>{dict.secondary}</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}
