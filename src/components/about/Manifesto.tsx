import type { AboutCopy } from './dict';

interface ManifestoProps {
  copy: AboutCopy;
}

export function Manifesto({ copy }: ManifestoProps) {
  return (
    <section
      aria-labelledby="manifesto-heading"
      className="relative bg-[color:var(--color-paper)] section-y"
    >
      <div className="container-edge mx-auto max-w-[1100px]">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_2fr] lg:gap-16">
          <header className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">{copy.manifesto_eyebrow}</span>
            <h2
              id="manifesto-heading"
              className="text-[clamp(1.875rem,1rem+2.2vw,3rem)] leading-[1.05] text-[color:var(--color-forest-deep)]"
            >
              {copy.manifesto_heading}
            </h2>
          </header>

          <div className="prose-manifesto flex max-w-[65ch] flex-col gap-7 font-[family-name:var(--font-body)] text-[1.0625rem] leading-[1.7] text-[color:var(--color-ash)] sm:text-[1.125rem]">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-display)] first-letter:text-[3.5rem] first-letter:leading-[0.85] first-letter:text-[color:var(--color-forest-deep)]">
              {copy.manifesto_p1}
            </p>
            <p>{copy.manifesto_p2}</p>
            <p>{copy.manifesto_p3}</p>

            <blockquote className="my-2 border-l-2 border-[color:var(--color-sport-orange)] pl-6 font-[family-name:var(--font-display)] text-[1.5rem] leading-snug tracking-[-0.01em] text-[color:var(--color-forest-deep)] sm:text-[1.75rem]">
              {copy.manifesto_pullquote}
            </blockquote>

            <p>{copy.manifesto_p4}</p>
            <p>{copy.manifesto_p5}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
