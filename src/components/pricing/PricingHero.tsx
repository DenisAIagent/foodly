import type { PricingCopy } from './dict';

interface PricingHeroProps {
  copy: PricingCopy['hero'];
}

/**
 * Pricing hero — editorial restraint, no decorative gradient blob.
 * The eyebrow + heading carry the entire hierarchy; subheading sits in stone tone
 * so the page reads as confident pricing, not a marketing ad.
 */
export function PricingHero({ copy }: PricingHeroProps) {
  return (
    <section
      aria-labelledby="pricing-heading"
      className="container-edge relative mx-auto max-w-6xl pt-24 pb-12 sm:pt-32 sm:pb-16"
    >
      {/* Faint editorial rule — disciplines the hero without decoration */}
      <span
        aria-hidden="true"
        className="absolute left-[clamp(1.25rem,4vw,3rem)] top-[5.5rem] hidden h-px w-12 bg-[color:var(--color-forest)]/30 sm:block"
      />

      <p className="eyebrow mb-6">{copy.eyebrow}</p>

      <h1
        id="pricing-heading"
        className="max-w-[18ch] text-balance text-[length:var(--text-display)] font-semibold tracking-tight"
      >
        {copy.heading}
      </h1>

      <p className="mt-6 max-w-xl text-[color:var(--color-ash)] text-pretty">
        {copy.subheading}
      </p>
    </section>
  );
}
