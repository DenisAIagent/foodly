import { ArrowUpRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { AboutCopy } from './dict';

interface JoinCtaProps {
  copy: AboutCopy;
}

export function JoinCta({ copy }: JoinCtaProps) {
  return (
    <section
      aria-labelledby="join-heading"
      className="relative bg-[color:var(--color-forest)] text-[color:var(--color-cream)] section-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[color:var(--color-cream)]/10"
      />

      <div className="container-edge mx-auto max-w-[1100px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <span className="eyebrow text-[color:var(--color-cream)]/60">
              {copy.cta_eyebrow}
            </span>
            <h2
              id="join-heading"
              className="text-[clamp(2rem,1rem+3vw,3.5rem)] leading-[1.02] tracking-[-0.015em] text-[color:var(--color-cream)]"
            >
              {copy.cta_heading}
            </h2>
            <p className="max-w-[55ch] text-[1.0625rem] leading-relaxed text-[color:var(--color-cream)]/75">
              {copy.cta_body}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <Button asChild variant="primary" size="lg">
              <a href={`mailto:${copy.cta_email}`}>
                {copy.cta_label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
