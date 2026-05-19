import Image from 'next/image';
import { Star } from 'lucide-react';

import { Reveal } from './Reveal';
import type { LandingCopy } from './dict';

interface TestimonialsProps {
  copy: LandingCopy;
}

interface Testi {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export function Testimonials({ copy }: TestimonialsProps) {
  // Avatars from Unsplash (whitelisted in next.config.ts).
  // Portrait crops, 96×96 rendering.
  const testimonials: Testi[] = [
    {
      quote: copy.testi_1_quote,
      name: copy.testi_1_name,
      role: copy.testi_1_role,
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=192&h=192&q=80&auto=format&fit=facearea&facepad=2.4',
    },
    {
      quote: copy.testi_2_quote,
      name: copy.testi_2_name,
      role: copy.testi_2_role,
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=192&h=192&q=80&auto=format&fit=facearea&facepad=2.4',
    },
    {
      quote: copy.testi_3_quote,
      name: copy.testi_3_name,
      role: copy.testi_3_role,
      avatar:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=192&h=192&q=80&auto=format&fit=facearea&facepad=2.4',
    },
  ];

  return (
    <section
      aria-labelledby="testi-heading"
      className="section-y bg-[color:var(--color-cream)]"
    >
      <div className="container-edge mx-auto max-w-[1320px]">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">{copy.testi_eyebrow}</span>
          <h2
            id="testi-heading"
            className="mt-3 text-balance text-[color:var(--color-forest-deep)]"
            style={{ fontSize: 'var(--text-display)' }}
          >
            {copy.testi_title}
          </h2>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 0.07}>
              <figure className="flex h-full flex-col gap-6 rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-7 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)]">
                <div
                  className="flex items-center gap-1 text-[color:var(--color-sport-orange)]"
                  aria-label="Note 5 sur 5"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={`star-${idx}`}
                      aria-hidden="true"
                      className="h-4 w-4 fill-[color:var(--color-sport-orange)]"
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <blockquote
                  className="text-pretty text-[color:var(--color-forest-deep)]"
                  style={{ fontSize: '1.05rem', lineHeight: 1.55 }}
                >
                  <span aria-hidden="true" className="text-[color:var(--color-sport-orange)]">
                    “
                  </span>
                  {t.quote}
                  <span aria-hidden="true" className="text-[color:var(--color-sport-orange)]">
                    ”
                  </span>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-[color:var(--color-forest)]/8 pt-5">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full bg-[color:var(--color-mist)] ring-1 ring-[color:var(--color-forest)]/10">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[0.95rem] font-medium text-[color:var(--color-forest-deep)]">
                      {t.name}
                    </span>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[color:var(--color-stone)]">
                      {t.role}
                    </span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
