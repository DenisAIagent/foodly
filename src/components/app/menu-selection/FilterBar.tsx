'use client';

import { cn } from '@/lib/utils';
import { FILTER_LABEL_KEY, FILTER_TAGS } from './menu-helpers';
import type { MenuDict, Tag } from './menu-i18n';

interface FilterBarProps {
  readonly active: ReadonlySet<Tag>;
  readonly onToggle: (tag: Tag) => void;
  readonly dict: MenuDict;
}

export function FilterBar({ active, onToggle, dict }: FilterBarProps) {
  return (
    <nav
      aria-label="Filtres"
      className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0"
    >
      <ul className="flex min-w-max items-center gap-2 sm:flex-wrap">
        {FILTER_TAGS.map((tag) => {
          const labelKey = FILTER_LABEL_KEY[tag];
          const label = dict[labelKey as keyof MenuDict] ?? tag;
          const isActive =
            tag === 'all' ? active.size === 0 || active.has('all') : active.has(tag);

          return (
            <li key={tag}>
              <button
                type="button"
                onClick={() => onToggle(tag)}
                aria-pressed={isActive}
                className={cn(
                  'inline-flex items-center rounded-[var(--radius-pill)] border px-4 py-2 text-sm font-medium',
                  'transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-out-expo)]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2',
                  isActive
                    ? 'border-[color:var(--color-sport-orange)] bg-[color:var(--color-sport-orange)] text-white shadow-[var(--shadow-soft)]'
                    : 'border-[color:var(--color-forest)]/12 bg-[color:var(--color-paper)] text-[color:var(--color-espresso)] hover:border-[color:var(--color-forest)]/30 hover:-translate-y-0.5',
                )}
              >
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
