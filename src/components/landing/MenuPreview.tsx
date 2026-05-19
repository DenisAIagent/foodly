import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Reveal } from './Reveal';
import type { LandingCopy } from './dict';

interface MenuPreviewProps {
  copy: LandingCopy;
}

interface Dish {
  num: string;
  name: keyof Pick<
    LandingCopy,
    | 'menu_dish_1_name'
    | 'menu_dish_2_name'
    | 'menu_dish_3_name'
    | 'menu_dish_4_name'
    | 'menu_dish_5_name'
    | 'menu_dish_6_name'
  >;
  regime: keyof Pick<
    LandingCopy,
    | 'menu_regime_high_protein'
    | 'menu_regime_veggie'
    | 'menu_regime_low_carb'
    | 'menu_regime_omega'
    | 'menu_regime_classic'
    | 'menu_regime_recovery'
  >;
  kcal: number;
  protein: number;
  image: string;
}

const DISHES: Dish[] = [
  {
    num: '01',
    name: 'menu_dish_1_name',
    regime: 'menu_regime_high_protein',
    kcal: 520,
    protein: 38,
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80&auto=format&fit=crop',
  },
  {
    num: '02',
    name: 'menu_dish_2_name',
    regime: 'menu_regime_classic',
    kcal: 610,
    protein: 42,
    image:
      'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=900&q=80&auto=format&fit=crop',
  },
  {
    num: '03',
    name: 'menu_dish_3_name',
    regime: 'menu_regime_veggie',
    kcal: 540,
    protein: 24,
    image:
      'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=900&q=80&auto=format&fit=crop',
  },
  {
    num: '04',
    name: 'menu_dish_4_name',
    regime: 'menu_regime_omega',
    kcal: 580,
    protein: 36,
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=80&auto=format&fit=crop',
  },
  {
    num: '05',
    name: 'menu_dish_5_name',
    regime: 'menu_regime_low_carb',
    kcal: 470,
    protein: 22,
    image:
      'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=900&q=80&auto=format&fit=crop',
  },
  {
    num: '06',
    name: 'menu_dish_6_name',
    regime: 'menu_regime_recovery',
    kcal: 380,
    protein: 14,
    image:
      'https://images.unsplash.com/photo-1490323914169-4ef47baa2c4f?w=900&q=80&auto=format&fit=crop',
  },
];

export function MenuPreview({ copy }: MenuPreviewProps) {
  return (
    <section
      aria-labelledby="menu-heading"
      className="section-y bg-[color:var(--color-paper)]"
    >
      <div className="container-edge mx-auto max-w-[1320px]">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">{copy.menu_eyebrow}</span>
            <h2
              id="menu-heading"
              className="mt-3 text-balance text-[color:var(--color-forest-deep)]"
              style={{ fontSize: 'var(--text-display)' }}
            >
              {copy.menu_title}
            </h2>
            <p
              className="mt-4 max-w-xl text-[color:var(--color-ash)]"
              style={{ fontSize: 'clamp(1rem, 0.95rem + 0.3vw, 1.125rem)' }}
            >
              {copy.menu_sub}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="shrink-0">
            <Button asChild variant="outline" size="md">
              <Link href="/menu">
                {copy.menu_cta}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>

        {/* Mobile: horizontal scroll. Desktop: grid 3x2 */}
        <div className="mt-12 -mx-[clamp(1.25rem,4vw,3rem)] overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-2 sm:mx-0 sm:overflow-visible sm:px-0">
          <ul className="flex snap-x snap-mandatory gap-5 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {DISHES.map((dish, i) => (
              <Reveal
                as="li"
                key={dish.num}
                delay={i * 0.05}
                className="group min-w-[78vw] snap-start sm:min-w-0"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
                  <div className="relative aspect-[5/4] w-full overflow-hidden bg-[color:var(--color-mist)]">
                    <Image
                      src={dish.image}
                      alt={copy[dish.name]}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 78vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                    />
                    <span className="absolute left-3 top-3 rounded-[var(--radius-pill)] bg-[color:var(--color-cream)]/95 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[color:var(--color-forest-deep)] backdrop-blur">
                      {dish.num}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <span className="inline-flex w-fit items-center gap-1 rounded-[var(--radius-pill)] border border-[color:var(--color-sage)]/40 bg-[color:var(--color-sage)]/20 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[color:var(--color-forest-deep)]">
                      {copy[dish.regime]}
                    </span>
                    <h3
                      className="text-balance text-[1.05rem] font-medium leading-snug text-[color:var(--color-forest-deep)]"
                    >
                      {copy[dish.name]}
                    </h3>
                    <dl className="mt-auto flex items-center gap-4 border-t border-[color:var(--color-forest)]/8 pt-3 font-mono text-[0.75rem] text-[color:var(--color-ash)]">
                      <div className="flex items-baseline gap-1">
                        <dt className="sr-only">Calories</dt>
                        <dd className="text-[color:var(--color-forest-deep)]">
                          {dish.kcal}
                        </dd>
                        <span aria-hidden="true">{copy.menu_kcal}</span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="h-3 w-px bg-[color:var(--color-forest)]/15"
                      />
                      <div className="flex items-baseline gap-1">
                        <dt className="sr-only">Protéines</dt>
                        <dd className="text-[color:var(--color-forest-deep)]">
                          {dish.protein}
                        </dd>
                        <span aria-hidden="true">{copy.menu_protein}</span>
                      </div>
                    </dl>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
