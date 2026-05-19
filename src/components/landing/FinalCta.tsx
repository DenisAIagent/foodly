import { ArrowRight } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Reveal } from './Reveal';
import type { LandingCopy } from './dict';

interface FinalCtaProps {
  copy: LandingCopy;
}

export function FinalCta({ copy }: FinalCtaProps) {
  return (
    <section
      aria-labelledby="final-heading"
      className="relative isolate overflow-hidden bg-[color:var(--color-forest)] text-[color:var(--color-cream)]"
    >
      {/* Texture / atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-32 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-[color:var(--color-sport-orange)] opacity-[0.18] blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-[color:var(--color-sage)] opacity-[0.12] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'radial-gradient(currentColor 1px, transparent 1px)',
            backgroundSize: '18px 18px',
            color: 'var(--color-cream)',
          }}
        />
      </div>

      <div className="container-edge mx-auto flex max-w-[1100px] flex-col items-center gap-8 py-[clamp(5rem,3rem+5vw,9rem)] text-center">
        <Reveal>
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[color:var(--color-cream)]/65">
            {copy.final_eyebrow}
          </span>
        </Reveal>

        <Reveal delay={0.06}>
          <h2
            id="final-heading"
            className="max-w-3xl text-balance text-[color:var(--color-cream)]"
            style={{
              fontSize: 'var(--text-hero)',
              lineHeight: 0.98,
              letterSpacing: '-0.035em',
            }}
          >
            {copy.final_title}
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p
            className="max-w-xl text-[color:var(--color-cream)]/75"
            style={{ fontSize: 'clamp(1.05rem, 0.95rem + 0.4vw, 1.2rem)' }}
          >
            {copy.final_sub}
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-4 flex flex-col items-center gap-4">
          <Button asChild size="lg" variant="primary">
            <Link href="/onboarding/plan">
              {copy.final_cta}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>

          <Link
            href="/menu"
            className="group inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[color:var(--color-cream)]/70 transition-colors duration-300 hover:text-[color:var(--color-cream)]"
          >
            <span className="relative">
              {copy.final_link}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
