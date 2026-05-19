import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { Reveal } from './Reveal';
import type { LandingCopy } from './dict';

interface PhilosophyProps {
  copy: LandingCopy;
}

const PHILO_IMAGE =
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=80&auto=format&fit=crop';

export function Philosophy({ copy }: PhilosophyProps) {
  return (
    <section
      aria-labelledby="philo-heading"
      className="section-y bg-[color:var(--color-paper)]"
    >
      <div className="container-edge mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-stretch lg:gap-16">
          <Reveal className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-xl)] bg-[color:var(--color-mist)] shadow-[var(--shadow-soft)] lg:aspect-auto">
            <Image
              src={PHILO_IMAGE}
              alt={copy.philo_image_alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-[color:var(--color-forest-deep)]/35 via-transparent to-transparent"
            />

            <figure className="absolute bottom-6 left-6 right-6 max-w-md rounded-[var(--radius-md)] bg-[color:var(--color-cream)]/95 p-5 backdrop-blur md:bottom-8 md:left-8">
              <blockquote
                className="font-[family-name:var(--font-display)] text-[color:var(--color-forest-deep)]"
                style={{ fontSize: 'clamp(1.1rem, 0.9rem + 0.6vw, 1.35rem)' }}
              >
                {copy.philo_quote}
              </blockquote>
              <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
                {copy.philo_quote_attrib}
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal>
              <span className="eyebrow">{copy.philo_eyebrow}</span>
              <h2
                id="philo-heading"
                className="mt-4 text-balance text-[color:var(--color-forest-deep)]"
                style={{ fontSize: 'var(--text-display)' }}
              >
                {copy.philo_title}
              </h2>
            </Reveal>

            <div className="mt-8 flex flex-col gap-5 text-[1rem] leading-relaxed text-[color:var(--color-ash)] md:text-[1.05rem]">
              <Reveal delay={0.08} as="div">
                <p className="border-l-2 border-[color:var(--color-sport-orange)] pl-5">
                  {copy.philo_p1}
                </p>
              </Reveal>
              <Reveal delay={0.14} as="div">
                <p className="pl-5">{copy.philo_p2}</p>
              </Reveal>
              <Reveal delay={0.2} as="div">
                <p className="pl-5">{copy.philo_p3}</p>
              </Reveal>
            </div>

            <Reveal delay={0.26} className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-[color:var(--color-forest-deep)]"
              >
                <span className="relative">
                  {copy.philo_link}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-100 bg-current transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-x-0"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-[color:var(--color-sport-orange)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                  />
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
