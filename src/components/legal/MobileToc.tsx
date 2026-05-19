'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TocItem {
  id: string;
  title: string;
}

interface MobileTocProps {
  items: readonly TocItem[];
  label: string;
}

/**
 * Collapsible "Sommaire" rendered above the article on mobile/tablet.
 * Hidden on lg+ screens where the sticky sidebar takes over.
 */
export function MobileToc({ items, label }: MobileTocProps) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <details
      open={open}
      onToggle={(event) => {
        setOpen((event.target as HTMLDetailsElement).open);
      }}
      className={cn(
        'group rounded-lg border border-[color:var(--color-mist)] bg-white/60 backdrop-blur lg:hidden',
        'transition-colors',
      )}
    >
      <summary
        className={cn(
          'flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4',
          '[&::-webkit-details-marker]:hidden',
        )}
      >
        <span className="eyebrow">{label}</span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-[color:var(--color-stone)] transition-transform duration-300',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </summary>
      <ol className="space-y-1 border-t border-[color:var(--color-mist)] px-5 py-4">
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="flex gap-3 rounded-md py-1.5 text-sm leading-snug text-[color:var(--color-stone)] hover:text-[color:var(--color-forest-deep)]"
            >
              <span className="font-mono text-[11px] tabular-nums tracking-wider text-[color:var(--color-fog)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="flex-1">{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
