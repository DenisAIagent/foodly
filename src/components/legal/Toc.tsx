'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface TocItem {
  id: string;
  title: string;
}

interface TocProps {
  items: readonly TocItem[];
  label: string;
}

/**
 * Sticky right-side table of contents.
 *
 * - Server-rendered semantic <nav> with anchor links to each section.
 * - IntersectionObserver tracks the currently visible section to highlight
 *   the active TOC item, falling back gracefully if the API is unavailable.
 */
export function Toc({ items, label }: TocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    if (typeof window === 'undefined' || items.length === 0) {
      return;
    }
    if (!('IntersectionObserver' in window)) {
      return;
    }

    const elements = items
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-15% 0% -70% 0%',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label={label}
      className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block"
    >
      <p className="eyebrow mb-4">{label}</p>
      <ol className="space-y-1.5">
        {items.map((item, index) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  'group flex gap-3 rounded-md py-1.5 pl-3 pr-2 text-sm leading-snug transition-colors',
                  'text-[color:var(--color-stone)] hover:text-[color:var(--color-forest-deep)]',
                  isActive &&
                    'bg-[color:var(--color-mist)]/60 text-[color:var(--color-forest-deep)]',
                )}
                aria-current={isActive ? 'true' : undefined}
              >
                <span
                  className={cn(
                    'font-mono text-[11px] tabular-nums tracking-wider',
                    isActive
                      ? 'text-[color:var(--color-sport-orange)]'
                      : 'text-[color:var(--color-fog)]',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
