import type { Dict } from './dict';
import { RevealOnView } from './RevealOnView';
import { WeekCalendar } from './WeekCalendar';

interface TimelineSectionProps {
  dict: Dict['timeline'];
}

/**
 * Detailed 4-step timeline with an inline week calendar that sticks on
 * desktop while the four steps scroll past. Each step is a numbered card
 * with a day stamp, lede, 3 paragraphs, and 3 highlight metrics.
 */
export function TimelineSection({ dict }: TimelineSectionProps) {
  return (
    <section
      aria-labelledby="timeline-heading"
      className="section-y bg-[color:var(--color-cream)]"
    >
      <div className="container-edge mx-auto max-w-[1280px]">
        <RevealOnView className="max-w-[44ch]">
          <p className="eyebrow text-[color:var(--color-sport-orange)]">
            {dict.eyebrow}
          </p>
          <h2
            id="timeline-heading"
            className="mt-5 text-balance text-[length:var(--text-h1)] leading-[1.05] font-semibold text-[color:var(--color-forest-deep)]"
          >
            {dict.title}
          </h2>
          <p className="mt-5 text-[length:var(--text-base)] leading-relaxed text-[color:var(--color-ash)]">
            {dict.subtitle}
          </p>
        </RevealOnView>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-16">
          <ol role="list" className="flex flex-col gap-12">
            {dict.steps.map((step, idx) => (
              <RevealOnView key={step.index} as="li" delay={idx * 0.05}>
                <article className="group relative grid gap-6 rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-6 shadow-[var(--shadow-soft)] transition-shadow duration-300 ease-[var(--ease-out-expo)] hover:shadow-[var(--shadow-elevated)] sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-10">
                  {/* Index gutter */}
                  <div className="flex flex-row items-baseline gap-4 lg:flex-col lg:items-start lg:gap-2">
                    <span
                      className="font-[var(--font-display)] text-[3.5rem] leading-none font-semibold tracking-[-0.04em] text-[color:var(--color-sport-orange)] lg:text-[4.5rem]"
                      aria-hidden="true"
                    >
                      {step.index}
                    </span>
                    <span className="font-[var(--font-mono)] text-[0.75rem] tracking-[0.14em] text-[color:var(--color-stone)] uppercase">
                      {step.day}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-col gap-5">
                    <header className="flex flex-col gap-3">
                      <h3 className="text-balance text-[length:var(--text-h2)] leading-[1.1] font-semibold text-[color:var(--color-forest-deep)]">
                        {step.title}
                      </h3>
                      <p className="text-[1.0625rem] leading-snug text-[color:var(--color-ash)] italic">
                        {step.lede}
                      </p>
                    </header>

                    <div className="prose-block flex flex-col gap-4 text-[length:var(--text-base)] leading-relaxed text-[color:var(--color-espresso)]">
                      {step.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    <dl className="mt-3 grid grid-cols-1 gap-3 border-t border-[color:var(--color-forest)]/10 pt-5 sm:grid-cols-3 sm:gap-4">
                      {step.highlights.map((h) => (
                        <div key={h.label} className="flex flex-col gap-1">
                          <dt className="font-[var(--font-mono)] text-[0.7rem] tracking-[0.14em] text-[color:var(--color-stone)] uppercase">
                            {h.label}
                          </dt>
                          <dd className="text-[0.9375rem] font-semibold text-[color:var(--color-forest-deep)]">
                            {h.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Subtle accent rail on the left */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 bottom-6 left-0 hidden w-[3px] -translate-x-[1px] rounded-full bg-[color:var(--color-sport-orange)]/30 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:bg-[color:var(--color-sport-orange)] lg:block"
                  />
                </article>
              </RevealOnView>
            ))}
          </ol>

          {/* Sticky calendar on desktop */}
          <RevealOnView className="lg:sticky lg:top-28 lg:self-start" delay={0.1}>
            <WeekCalendar dict={dict} />
          </RevealOnView>
        </div>
      </div>
    </section>
  );
}
