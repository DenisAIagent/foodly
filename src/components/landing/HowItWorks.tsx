import { CalendarCheck, ChefHat, Truck, Utensils } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Reveal } from './Reveal';
import type { LandingCopy } from './dict';

interface HowItWorksProps {
  copy: LandingCopy;
}

interface Step {
  index: string;
  Icon: LucideIcon;
  title: string;
  desc: string;
}

export function HowItWorks({ copy }: HowItWorksProps) {
  const steps: Step[] = [
    {
      index: '01',
      Icon: CalendarCheck,
      title: copy.how_step_1_title,
      desc: copy.how_step_1_desc,
    },
    {
      index: '02',
      Icon: ChefHat,
      title: copy.how_step_2_title,
      desc: copy.how_step_2_desc,
    },
    {
      index: '03',
      Icon: Truck,
      title: copy.how_step_3_title,
      desc: copy.how_step_3_desc,
    },
    {
      index: '04',
      Icon: Utensils,
      title: copy.how_step_4_title,
      desc: copy.how_step_4_desc,
    },
  ];

  return (
    <section
      aria-labelledby="how-heading"
      className="section-y bg-[color:var(--color-cream)]"
    >
      <div className="container-edge mx-auto max-w-[1320px]">
        <Reveal className="flex max-w-3xl flex-col gap-4">
          <span className="eyebrow">{copy.how_eyebrow}</span>
          <h2
            id="how-heading"
            className="text-balance text-[color:var(--color-forest-deep)]"
            style={{ fontSize: 'var(--text-display)' }}
          >
            {copy.how_title}
          </h2>
          <p
            className="max-w-xl text-[color:var(--color-ash)]"
            style={{ fontSize: 'clamp(1rem, 0.95rem + 0.3vw, 1.125rem)' }}
          >
            {copy.how_sub}
          </p>
        </Reveal>

        <div className="relative mt-14 md:mt-20">
          {/* Dashed connector line — desktop only */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[2.25rem] hidden border-t border-dashed border-[color:var(--color-forest)]/15 lg:block"
          />

          <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.index} delay={i * 0.07}>
                <div className="relative">
                  {/* Numbered icon node */}
                  <div className="relative flex items-center gap-4 lg:block">
                    <div className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--color-forest)]/8">
                      <step.Icon
                        aria-hidden="true"
                        className="h-7 w-7 text-[color:var(--color-forest)]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--color-stone)] lg:absolute lg:right-0 lg:top-2">
                      Étape {step.index}
                    </span>
                  </div>

                  <h3
                    className="mt-6 text-[color:var(--color-forest-deep)]"
                    style={{ fontSize: 'clamp(1.25rem, 1rem + 0.4vw, 1.5rem)' }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[color:var(--color-ash)]">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
