import { ArrowUpRight } from 'lucide-react';

import type { ContactCopy } from './dict';

interface PartnerBandProps {
  copy: ContactCopy;
}

interface PartnerCardProps {
  number: string;
  title: string;
  body: string;
  ctaLabel: string;
  email: string;
}

function PartnerCard({ number, title, body, ctaLabel, email }: PartnerCardProps) {
  return (
    <article className="group relative flex flex-col gap-5 rounded-[var(--radius-lg)] bg-[color:var(--color-paper)] p-7 shadow-[var(--shadow-soft)] transition-shadow duration-300 ease-[var(--ease-out-expo)] hover:shadow-[var(--shadow-elevated)] sm:p-8">
      <span
        className="font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-[color:var(--color-stone)]"
        aria-hidden="true"
      >
        {number}
      </span>
      <h3 className="text-[1.375rem] leading-tight text-[color:var(--color-forest-deep)] sm:text-2xl">
        {title}
      </h3>
      <p className="text-[0.95rem] leading-relaxed text-[color:var(--color-ash)]">
        {body}
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-2 inline-flex items-center gap-2 self-start font-[family-name:var(--font-mono)] text-sm text-[color:var(--color-sport-orange)] transition-colors hover:text-[color:var(--color-sport-orange-hot)]"
      >
        <span className="underline-offset-4 group-hover:underline">
          {ctaLabel}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </article>
  );
}

export function PartnerBand({ copy }: PartnerBandProps) {
  return (
    <section
      aria-labelledby="partner-heading"
      className="bg-[color:var(--color-cream)] section-y"
    >
      <div className="container-edge mx-auto max-w-[1280px]">
        <header className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-12">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">{copy.partner_eyebrow}</span>
            <h2
              id="partner-heading"
              className="text-[clamp(2rem,1rem+2.6vw,3rem)] leading-[1.05] text-[color:var(--color-forest-deep)]"
            >
              {copy.partner_heading}
            </h2>
          </div>
          <p className="max-w-[55ch] text-[1.0625rem] leading-relaxed text-[color:var(--color-ash)]">
            {copy.partner_sub}
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          <PartnerCard
            number="01"
            title={copy.partner_producers_title}
            body={copy.partner_producers_body}
            ctaLabel={copy.partner_cta_label}
            email={copy.partner_email}
          />
          <PartnerCard
            number="02"
            title={copy.partner_nutritionists_title}
            body={copy.partner_nutritionists_body}
            ctaLabel={copy.partner_cta_label}
            email={copy.partner_email}
          />
          <PartnerCard
            number="03"
            title={copy.partner_guest_chefs_title}
            body={copy.partner_guest_chefs_body}
            ctaLabel={copy.partner_cta_label}
            email={copy.partner_email}
          />
        </div>
      </div>
    </section>
  );
}
