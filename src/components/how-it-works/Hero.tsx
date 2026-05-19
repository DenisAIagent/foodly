import Image from 'next/image';
import { ArrowDown, Clock3 } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { CtaButton } from '@/components/marketing/CtaButton';
import type { Dict } from './dict';

interface HeroProps {
  dict: Dict['hero'];
  steps: Dict['timeline']['steps'];
}

/**
 * Editorial hero: large display title on a Forest band, photo asymmetric
 * right on desktop, stacked above content on mobile. The four step labels
 * appear as a quiet anchor strip below the title so the page promise is
 * legible before any scroll.
 */
export function Hero({ dict, steps }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)]"
    >
      {/* Ambient grain + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[color:var(--color-forest)] opacity-50 blur-3xl" />
        <div className="absolute right-[-10rem] bottom-[-12rem] h-[26rem] w-[26rem] rounded-full bg-[color:var(--color-sport-orange)]/15 blur-3xl" />
      </div>

      <div className="container-edge mx-auto grid max-w-[1280px] gap-12 pt-[clamp(5rem,4rem+4vw,8rem)] pb-[clamp(4rem,3rem+3vw,7rem)] lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
        {/* Text column */}
        <div className="flex flex-col">
          <p className="eyebrow text-[color:var(--color-sport-orange)]">
            {dict.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-balance font-[var(--font-display)] text-[length:var(--text-hero)] leading-[0.95] font-semibold tracking-[-0.03em] text-[color:var(--color-cream)]"
          >
            {dict.title}
          </h1>

          <p className="mt-8 max-w-[44ch] text-[length:var(--text-base)] leading-relaxed text-[color:var(--color-cream)]/80">
            {dict.lede}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <CtaButton href="/onboarding/plan" size="lg">
              {dict.ctaPrimary}
            </CtaButton>
            <Link
              href="/menu"
              className="group inline-flex h-14 items-center gap-2 rounded-[var(--radius-pill)] border border-[color:var(--color-cream)]/20 bg-transparent px-7 text-[0.9375rem] font-medium text-[color:var(--color-cream)] transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-[color:var(--color-cream)]/40 hover:bg-[color:var(--color-cream)]/[0.06]"
            >
              <span>{dict.ctaSecondary}</span>
              <ArrowDown className="size-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-y-0.5" />
            </Link>
          </div>

          {/* Quiet step anchor strip */}
          <ol className="mt-14 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[color:var(--color-cream)]/10 pt-8 sm:grid-cols-4 sm:gap-x-4">
            {steps.map((step) => (
              <li key={step.index} className="flex flex-col gap-1">
                <span className="font-[var(--font-mono)] text-[0.7rem] tracking-[0.18em] text-[color:var(--color-sport-orange)] uppercase">
                  {step.index}
                </span>
                <span className="text-[0.95rem] leading-snug font-medium text-[color:var(--color-cream)]">
                  {step.title}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Photo column */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-elevated)] ring-1 ring-[color:var(--color-cream)]/10">
            <Image
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1400&q=80"
              alt={dict.photoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 80vw, 100vw"
              className="object-cover"
            />
            {/* Inner gradient for legibility of caption */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[color:var(--color-forest-deep)]/70 via-[color:var(--color-forest-deep)]/20 to-transparent"
            />
            <figcaption className="absolute right-5 bottom-5 left-5 flex items-center gap-2 text-[0.75rem] text-[color:var(--color-cream)]/85">
              <Clock3
                className="size-3.5 text-[color:var(--color-sport-orange)]"
                aria-hidden="true"
              />
              <span className="font-[var(--font-mono)] tracking-[0.14em] uppercase">
                {dict.caption}
              </span>
            </figcaption>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-6 left-6 hidden items-center gap-3 rounded-[var(--radius-pill)] bg-[color:var(--color-cream)] px-5 py-3 text-[color:var(--color-forest-deep)] shadow-[var(--shadow-elevated)] sm:flex">
            <span
              className="inline-block size-2 rounded-full bg-[color:var(--color-sport-orange)]"
              aria-hidden="true"
            />
            <span className="text-[0.8125rem] font-medium">{dict.badge}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
