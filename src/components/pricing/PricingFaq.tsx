'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { PricingCopy } from './dict';

interface PricingFaqProps {
  copy: PricingCopy['faq'];
}

/**
 * Pricing-specific FAQ — 5 focused questions about cost, billing and lock-in.
 * Uses the shared accordion primitive. Lives in its own section so the answers
 * stay near the price decision instead of sending users to /faq mid-funnel.
 */
export function PricingFaq({ copy }: PricingFaqProps) {
  return (
    <section
      aria-labelledby="pricing-faq-heading"
      className="container-edge mx-auto max-w-3xl pb-24 sm:pb-32"
    >
      <header className="mb-10 sm:mb-14">
        <p className="eyebrow mb-4">{copy.eyebrow}</p>
        <h2
          id="pricing-faq-heading"
          className="text-[length:var(--text-h1)] font-semibold tracking-tight text-balance"
        >
          {copy.heading}
        </h2>
      </header>

      <Accordion type="single" collapsible className="w-full">
        {copy.items.map((item, i) => (
          <AccordionItem key={item.q} value={`faq-${i}`}>
            <AccordionTrigger className="text-left text-[1.0625rem]">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-[0.9375rem] text-[color:var(--color-ash)] max-w-2xl">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
