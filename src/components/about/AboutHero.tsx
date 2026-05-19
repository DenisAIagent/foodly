import Image from 'next/image';

import type { AboutCopy } from './dict';

interface AboutHeroProps {
  copy: AboutCopy;
}

export function AboutHero({ copy }: AboutHeroProps) {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative bg-[color:var(--color-cream)] pt-[clamp(3rem,2rem+4vw,6rem)] pb-[clamp(2.5rem,2rem+3vw,5rem)]"
    >
      <div className="container-edge mx-auto max-w-[1280px]">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-7">
            <span className="eyebrow">{copy.hero_eyebrow}</span>
            <h1
              id="about-hero-heading"
              className="text-[clamp(2.5rem,1rem+5.5vw,5.5rem)] leading-[0.98] tracking-[-0.025em] text-[color:var(--color-forest-deep)]"
            >
              {copy.hero_title}
            </h1>
            <p className="max-w-[55ch] text-balance text-[1.125rem] leading-relaxed text-[color:var(--color-ash)] sm:text-[1.1875rem]">
              {copy.hero_lede}
            </p>
          </div>

          <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-elevated)] lg:aspect-[3/4]">
            <Image
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&q=80"
              alt={copy.hero_image_alt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
