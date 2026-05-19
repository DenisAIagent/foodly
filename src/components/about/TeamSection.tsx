import type { AboutCopy, TeamMember } from './dict';

interface TeamSectionProps {
  copy: AboutCopy;
}

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <article className="group flex flex-col gap-5">
      <div className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-lg)] bg-[color:var(--color-mist)]">
        {/* External avatar host (pravatar) is not whitelisted for next/image —
            use a plain img tag so we don't depend on remotePatterns. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.avatar}
          alt={`Portrait de ${member.name}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover grayscale transition-[filter,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:grayscale-0 group-hover:scale-[1.02]"
        />
        <span
          className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-[color:var(--color-paper)]/90 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-[1.0625rem] font-medium leading-tight text-[color:var(--color-forest-deep)]">
          {member.name}
        </h3>
        <p className="font-[family-name:var(--font-mono)] text-[0.75rem] uppercase tracking-[0.14em] text-[color:var(--color-sport-orange)]">
          {member.role}
        </p>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-[color:var(--color-ash)]">
          {member.bio}
        </p>
      </div>
    </article>
  );
}

export function TeamSection({ copy }: TeamSectionProps) {
  return (
    <section
      aria-labelledby="team-heading"
      className="bg-[color:var(--color-cream)] section-y"
    >
      <div className="container-edge mx-auto max-w-[1280px]">
        <header className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-12">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">{copy.team_eyebrow}</span>
            <h2
              id="team-heading"
              className="text-[clamp(1.875rem,1rem+2.2vw,3rem)] leading-[1.05] text-[color:var(--color-forest-deep)]"
            >
              {copy.team_heading}
            </h2>
          </div>
          <p className="max-w-[55ch] text-[1.0625rem] leading-relaxed text-[color:var(--color-ash)]">
            {copy.team_sub}
          </p>
        </header>

        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {copy.team.map((member, idx) => (
            <li key={member.name}>
              <TeamCard member={member} index={idx} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
