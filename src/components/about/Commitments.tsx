import { Bike, Leaf, Recycle } from 'lucide-react';

import type { AboutCopy, CommitmentBlock } from './dict';

interface CommitmentsProps {
  copy: AboutCopy;
}

interface CommitmentCardProps {
  block: CommitmentBlock;
  icon: React.ReactNode;
  accent: 'orange' | 'sage' | 'terracotta';
  number: string;
}

const accentMap: Record<CommitmentCardProps['accent'], string> = {
  orange: 'var(--color-sport-orange)',
  sage: 'var(--color-sage)',
  terracotta: 'var(--color-terracotta)',
};

function CommitmentCard({ block, icon, accent, number }: CommitmentCardProps) {
  const accentColor = accentMap[accent];

  return (
    <article className="relative flex flex-col gap-6 rounded-[var(--radius-lg)] bg-[color:var(--color-paper)] p-7 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated)] sm:p-8">
      <div className="flex items-start justify-between">
        <span
          aria-hidden="true"
          className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)]"
          style={{
            backgroundColor: `color-mix(in oklab, ${accentColor} 14%, transparent)`,
            color: accentColor,
          }}
        >
          {icon}
        </span>
        <span
          aria-hidden="true"
          className="font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-[color:var(--color-stone)]"
        >
          {number}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-[1.25rem] leading-tight text-[color:var(--color-forest-deep)] sm:text-[1.375rem]">
          {block.title}
        </h3>
        <p className="text-[0.9375rem] leading-relaxed text-[color:var(--color-ash)]">
          {block.body}
        </p>
      </div>
    </article>
  );
}

export function Commitments({ copy }: CommitmentsProps) {
  return (
    <section
      aria-labelledby="commit-heading"
      className="bg-[color:var(--color-cream)] section-y"
    >
      <div className="container-edge mx-auto max-w-[1280px]">
        <header className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-12">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">{copy.commit_eyebrow}</span>
            <h2
              id="commit-heading"
              className="text-[clamp(1.875rem,1rem+2.2vw,3rem)] leading-[1.05] text-[color:var(--color-forest-deep)]"
            >
              {copy.commit_heading}
            </h2>
          </div>
          <p className="max-w-[55ch] text-[1.0625rem] leading-relaxed text-[color:var(--color-ash)]">
            {copy.commit_sub}
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          <CommitmentCard
            block={copy.commit_packaging}
            icon={<Recycle className="h-5 w-5" />}
            accent="sage"
            number="01"
          />
          <CommitmentCard
            block={copy.commit_waste}
            icon={<Leaf className="h-5 w-5" />}
            accent="terracotta"
            number="02"
          />
          <CommitmentCard
            block={copy.commit_delivery}
            icon={<Bike className="h-5 w-5" />}
            accent="orange"
            number="03"
          />
        </div>
      </div>
    </section>
  );
}
