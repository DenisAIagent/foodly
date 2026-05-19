import { Sparkles } from 'lucide-react';
import type { MenuDict } from './dictionary';

interface MenuHeroProps {
  readonly dict: MenuDict;
  readonly dishCount: number;
}

/**
 * Editorial compact hero for the public menu teaser.
 * Uses the cream surface with a light off-set forest accent column
 * to break the monolithic centered-headline pattern.
 */
export function MenuHero({ dict, dishCount }: MenuHeroProps) {
  return (
    <section
      aria-labelledby="menu-heading"
      className="relative overflow-hidden border-b border-[color:var(--color-forest)]/[0.08] bg-[color:var(--color-cream)]"
    >
      {/* Subtle radial atmosphere — non-interactive */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255,107,53,0.16), rgba(255,107,53,0))',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-20 h-[22rem] w-[22rem] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(155,181,163,0.22), rgba(155,181,163,0))',
        }}
      />

      <div className="container-edge relative mx-auto grid max-w-[1200px] grid-cols-12 gap-x-6 gap-y-6 pb-12 pt-20 sm:pt-24 lg:pb-16 lg:pt-28">
        <div className="col-span-12 lg:col-span-8">
          <p className="eyebrow mb-4 inline-flex items-center gap-2">
            <Sparkles className="h-3 w-3 text-[color:var(--color-sport-orange)]" aria-hidden />
            {dict.eyebrow}
          </p>
          <h1
            id="menu-heading"
            className="text-balance text-[length:var(--text-display)]"
          >
            {dict.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[length:var(--text-base)] text-[color:var(--color-ash)]">
            {dict.lede(dishCount)}
          </p>
        </div>

        <aside className="col-span-12 self-end lg:col-span-4 lg:text-right">
          <div className="inline-flex flex-col gap-1 rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)]/70 px-5 py-4 backdrop-blur lg:items-end">
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[color:var(--color-stone)]">
              {dict.weekRange}
            </span>
            <span className="font-mono text-[length:var(--text-h3)] tabular-nums text-[color:var(--color-forest-deep)]">
              {String(dishCount).padStart(2, '0')}
              <span className="text-[color:var(--color-stone)]">/16</span>
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
