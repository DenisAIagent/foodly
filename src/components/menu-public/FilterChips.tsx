import { cn } from '@/lib/utils';
import { FILTER_ORDER, type FilterKey, type MenuDict } from './dictionary';

interface FilterChipsProps {
  readonly dict: MenuDict;
  readonly active?: FilterKey;
}

/**
 * Decorative filter chip row.
 *
 * v1 NOTE: PRD §7.3 explicitly states "decorative in v1, no actual filtering".
 * This is intentional — proves the surface area and brand promise without
 * coupling the read-only marketing menu to filter state plumbing.
 * The active "All" chip is visually highlighted; the others are inert.
 *
 * Horizontal scroll on mobile (per design quality bar). Hidden scrollbar
 * keeps the row visually clean while remaining keyboard-accessible.
 */
export function FilterChips({ dict, active = 'all' }: FilterChipsProps) {
  return (
    <nav
      aria-label={dict.filtersLabel}
      className="container-edge mx-auto max-w-[1200px] pb-2 pt-2"
    >
      <ul
        className={cn(
          'flex gap-2 overflow-x-auto pb-3',
          // Hide native scrollbar but keep scrollable behavior
          '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        )}
      >
        {FILTER_ORDER.map((key) => {
          const isActive = key === active;
          return (
            <li key={key} className="shrink-0">
              <button
                type="button"
                disabled
                aria-pressed={isActive}
                className={cn(
                  'inline-flex items-center gap-2 rounded-[var(--radius-pill)] border px-4 py-2',
                  'font-mono text-[0.75rem] uppercase tracking-[0.12em]',
                  'transition-[background-color,border-color,color] duration-[var(--duration-fast)]',
                  'disabled:cursor-default',
                  isActive
                    ? [
                        'border-[color:var(--color-forest)]',
                        'bg-[color:var(--color-forest)]',
                        'text-[color:var(--color-cream)]',
                      ]
                    : [
                        'border-[color:var(--color-forest)]/15',
                        'bg-[color:var(--color-paper)]',
                        'text-[color:var(--color-ash)]',
                      ],
                )}
              >
                {dict.filters[key]}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
