import { Flame, Recycle, Thermometer } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { Dict } from './dict';
import { RevealOnView } from './RevealOnView';

interface TechSectionProps {
  dict: Dict['tech'];
}

const ICONS: Record<Dict['tech']['cards'][number]['icon'], LucideIcon> = {
  thermometer: Thermometer,
  flame: Flame,
  recycle: Recycle,
};

export function TechSection({ dict }: TechSectionProps) {
  return (
    <section
      aria-labelledby="tech-heading"
      className="section-y bg-[color:var(--color-paper)]"
    >
      <div className="container-edge mx-auto max-w-[1280px]">
        <RevealOnView className="max-w-[52ch]">
          <p className="eyebrow text-[color:var(--color-sport-orange)]">
            {dict.eyebrow}
          </p>
          <h2
            id="tech-heading"
            className="mt-5 text-balance text-[length:var(--text-h1)] leading-[1.05] font-semibold text-[color:var(--color-forest-deep)]"
          >
            {dict.title}
          </h2>
          <p className="mt-5 text-[length:var(--text-base)] leading-relaxed text-[color:var(--color-ash)]">
            {dict.lede}
          </p>
        </RevealOnView>

        <ol
          role="list"
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5 lg:gap-8"
        >
          {dict.cards.map((card, idx) => {
            const Icon = ICONS[card.icon];
            return (
              <RevealOnView key={card.title} as="li" delay={idx * 0.08}>
                <article className="group flex h-full flex-col gap-5 rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-cream)] p-7 transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-[color:var(--color-forest)]/30 hover:shadow-[var(--shadow-elevated)] sm:p-8">
                  <div className="flex items-center gap-4">
                    <span
                      className="inline-flex size-12 items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-[-6deg] group-hover:bg-[color:var(--color-forest-deep)]"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="font-[var(--font-mono)] text-[0.7rem] tracking-[0.18em] text-[color:var(--color-stone)] uppercase">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-balance text-[length:var(--text-h3)] leading-tight font-semibold text-[color:var(--color-forest-deep)]">
                    {card.title}
                  </h3>

                  <p className="text-[1rem] leading-relaxed text-[color:var(--color-espresso)]">
                    {card.body}
                  </p>

                  <ul
                    role="list"
                    className="mt-auto flex flex-col gap-2 border-t border-[color:var(--color-forest)]/10 pt-5"
                  >
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[0.9375rem] leading-snug text-[color:var(--color-ash)]"
                      >
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--color-sport-orange)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealOnView>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
