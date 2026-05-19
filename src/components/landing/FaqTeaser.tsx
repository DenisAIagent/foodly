import { ArrowUpRight } from 'lucide-react';

import { Link } from '@/i18n/routing';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Reveal } from './Reveal';
import type { LandingCopy } from './dict';

interface FaqTeaserProps {
  copy: LandingCopy;
}

export function FaqTeaser({ copy }: FaqTeaserProps) {
  const items = [
    { q: copy.faq_q1, a: copy.faq_a1 },
    { q: copy.faq_q2, a: copy.faq_a2 },
    { q: copy.faq_q3, a: copy.faq_a3 },
    { q: copy.faq_q4, a: copy.faq_a4 },
    { q: copy.faq_q5, a: copy.faq_a5 },
  ];

  return (
    <section
      aria-labelledby="faq-heading"
      className="section-y bg-[color:var(--color-paper)]"
    >
      <div className="container-edge mx-auto grid max-w-[1320px] grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <span className="eyebrow">{copy.faq_eyebrow}</span>
          <h2
            id="faq-heading"
            className="mt-3 text-balance text-[color:var(--color-forest-deep)]"
            style={{ fontSize: 'var(--text-display)' }}
          >
            {copy.faq_title}
          </h2>
          <p
            className="mt-5 max-w-md text-[color:var(--color-ash)]"
            style={{ fontSize: 'clamp(1rem, 0.95rem + 0.3vw, 1.125rem)' }}
          >
            {copy.faq_sub}
          </p>
          <div className="mt-8 hidden lg:block">
            <Button asChild variant="outline" size="md">
              <Link href="/faq">
                {copy.faq_cta}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <Accordion
            type="single"
            collapsible
            className="rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-cream)] px-2 sm:px-4"
          >
            {items.map((it, idx) => (
              <AccordionItem key={it.q} value={`item-${idx}`} className="px-2 sm:px-3">
                <AccordionTrigger className="py-5 text-[0.95rem] md:text-[1.05rem]">
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.7rem] tracking-[0.18em] text-[color:var(--color-stone)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[color:var(--color-forest-deep)]">{it.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pl-[3.25rem] pr-4 text-[0.95rem] leading-relaxed">
                  {it.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-6 lg:hidden">
            <Button asChild variant="outline" size="md">
              <Link href="/faq">
                {copy.faq_cta}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
