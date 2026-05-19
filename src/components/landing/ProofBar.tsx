import type { LandingCopy } from './dict';

interface ProofBarProps {
  copy: LandingCopy;
}

/**
 * Subtle proof band between hero and main content.
 * Mono font on the mid item for editorial contrast.
 */
export function ProofBar({ copy }: ProofBarProps) {
  const items: Array<{ label: string; mono?: boolean }> = [
    { label: copy.proof_1 },
    { label: copy.proof_2, mono: true },
    { label: copy.proof_3 },
    { label: copy.proof_4 },
  ];

  return (
    <section
      aria-label="Engagements"
      className="border-y border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)]"
    >
      <div className="container-edge mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-10 gap-y-3 py-5 text-[0.8rem] text-[color:var(--color-ash)] md:py-6">
        {items.map((item, index) => (
          <div key={item.label} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="font-mono text-[0.6875rem] text-[color:var(--color-stone)]/70"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <span
              className={
                item.mono
                  ? 'font-mono uppercase tracking-[0.08em] text-[color:var(--color-forest-deep)]'
                  : 'text-[color:var(--color-forest-deep)]'
              }
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
