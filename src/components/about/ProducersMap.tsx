import { MapPin } from 'lucide-react';

import type { AboutCopy, Producer } from './dict';

interface ProducersMapProps {
  copy: AboutCopy;
}

function ProducerRow({
  producer,
  index,
  total,
}: {
  producer: Producer;
  index: number;
  total: number;
}) {
  const isLast = index === total - 1;
  return (
    <li className="relative grid grid-cols-[auto_1fr] gap-5 pb-8 last:pb-0 sm:gap-7">
      <div className="relative flex flex-col items-center">
        <span
          aria-hidden="true"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-sport-orange)]/12 text-[color:var(--color-sport-orange)]"
        >
          <MapPin className="h-4 w-4" />
        </span>
        {!isLast ? (
          <span
            aria-hidden="true"
            className="absolute top-9 mt-1 h-[calc(100%-1rem)] w-px bg-[color:var(--color-forest)]/12"
          />
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5 pt-1">
        <p className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.18em] text-[color:var(--color-stone)]">
          {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className="text-[1.0625rem] font-medium leading-tight text-[color:var(--color-forest-deep)]">
          {producer.name}
        </h3>
        <p className="text-[0.95rem] leading-relaxed text-[color:var(--color-ash)]">
          {producer.detail}
        </p>
      </div>
    </li>
  );
}

export function ProducersMap({ copy }: ProducersMapProps) {
  return (
    <section
      aria-labelledby="producers-heading"
      className="relative isolate overflow-hidden bg-[color:var(--color-forest-deep)] text-[color:var(--color-cream)] section-y"
    >
      {/* Ambient atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[color:var(--color-sport-orange)]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-[color:var(--color-sage)]/8 blur-3xl"
      />

      <div className="container-edge relative mx-auto max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <header className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow text-[color:var(--color-cream)]/60">
              {copy.producers_eyebrow}
            </span>
            <h2
              id="producers-heading"
              className="text-[clamp(1.875rem,1rem+2.4vw,3rem)] leading-[1.05] text-[color:var(--color-cream)]"
            >
              {copy.producers_heading}
            </h2>
            <p className="max-w-[44ch] text-[1.0625rem] leading-relaxed text-[color:var(--color-cream)]/70">
              {copy.producers_sub}
            </p>
          </header>

          <ol className="flex flex-col">
            {copy.producers.map((producer, idx) => (
              <ProducerRow
                key={producer.name}
                producer={producer}
                index={idx}
                total={copy.producers.length}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
