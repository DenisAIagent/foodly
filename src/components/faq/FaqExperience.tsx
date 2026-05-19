'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import {
  FAQ_CATEGORY_LABELS,
  FAQ_CATEGORY_ORDER,
  type FaqCategoryKey,
  type FaqEntry,
  type FaqLocale,
} from '@/data/faq-questions';

interface FaqExperienceProps {
  readonly locale: FaqLocale;
  readonly entriesByCategory: Readonly<Record<FaqCategoryKey, readonly FaqEntry[]>>;
}

function normalize(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function categoryAnchorId(category: FaqCategoryKey): string {
  return `category-${category}`;
}

/**
 * Interactive FAQ surface: search input + sticky category nav + accordion list.
 * Rendered on the client so the keyword filter can react in real time.
 *
 * The page (server component) injects the JSON-LD FAQPage schema alongside.
 */
export function FaqExperience({ locale, entriesByCategory }: FaqExperienceProps) {
  const t = useTranslations('faq');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FaqCategoryKey>(
    FAQ_CATEGORY_ORDER[0] as FaqCategoryKey,
  );
  const sectionRefs = useRef<Partial<Record<FaqCategoryKey, HTMLElement | null>>>({});

  const normalizedQuery = normalize(query.trim());
  const hasQuery = normalizedQuery.length > 0;

  const filteredByCategory = useMemo(() => {
    if (!hasQuery) {
      return entriesByCategory;
    }
    return FAQ_CATEGORY_ORDER.reduce(
      (acc, category) => {
        const filtered = entriesByCategory[category].filter((entry) => {
          const haystack = `${entry.question[locale]} ${entry.answer[locale]}`;
          return normalize(haystack).includes(normalizedQuery);
        });
        acc[category] = filtered;
        return acc;
      },
      {} as Record<FaqCategoryKey, readonly FaqEntry[]>,
    );
  }, [entriesByCategory, hasQuery, locale, normalizedQuery]);

  const totalResults = useMemo(
    () =>
      FAQ_CATEGORY_ORDER.reduce(
        (total, category) => total + filteredByCategory[category].length,
        0,
      ),
    [filteredByCategory],
  );

  // Sticky category nav: highlight the section currently in the viewport.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const first = visible[0];
        if (!first) return;
        const id = first.target.getAttribute('data-category-key');
        if (id) {
          setActiveCategory(id as FaqCategoryKey);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0, 0.2, 0.5, 1],
      },
    );

    FAQ_CATEGORY_ORDER.forEach((category) => {
      const node = sectionRefs.current[category];
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const handleCategoryClick = (category: FaqCategoryKey) => {
    const node = sectionRefs.current[category];
    if (!node) return;
    setActiveCategory(category);
    const headerOffset = 96;
    const top = node.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const isEmpty = hasQuery && totalResults === 0;

  return (
    <>
      {/* Hero ----------------------------------------------------------- */}
      <section
        aria-labelledby="faq-heading"
        className="relative overflow-hidden border-b border-[color:var(--color-forest)]/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-72 max-w-3xl rounded-full bg-[color:var(--color-sport-orange)]/12 blur-3xl"
        />
        <div className="container-edge relative mx-auto max-w-6xl pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-28">
          <p className="eyebrow mb-5">{t('eyebrow')}</p>
          <h1
            id="faq-heading"
            className="max-w-3xl text-balance"
            style={{ fontSize: 'var(--text-display)' }}
          >
            {t('title')}{' '}
            <span className="italic text-[color:var(--color-sport-orange)]">
              {t('title_accent')}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-[color:var(--color-ash)]">
            {t('subtitle')}
          </p>

          {/* Search input -------------------------------------------------- */}
          <div className="mt-10 max-w-2xl">
            <label htmlFor="faq-search" className="sr-only">
              {t('search_label')}
            </label>
            <div
              className={cn(
                'group relative flex items-center gap-3 rounded-[var(--radius-pill)]',
                'border border-[color:var(--color-forest)]/15 bg-[color:var(--color-paper)]',
                'px-5 py-4 shadow-[var(--shadow-soft)]',
                'transition-shadow duration-200 ease-[var(--ease-out-expo)]',
                'focus-within:border-transparent focus-within:shadow-[var(--shadow-elevated)] focus-within:ring-2 focus-within:ring-[color:var(--color-sport-orange)] focus-within:ring-offset-2 focus-within:ring-offset-[color:var(--color-cream)]',
              )}
            >
              <Search
                className="h-5 w-5 shrink-0 text-[color:var(--color-stone)] transition-colors group-focus-within:text-[color:var(--color-sport-orange)]"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                inputMode="search"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('search_placeholder')}
                className={cn(
                  'flex-1 bg-transparent text-[1rem] text-[color:var(--color-espresso)]',
                  'outline-none placeholder:text-[color:var(--color-stone)]',
                )}
              />
              {hasQuery ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t('search_clear')}
                  className={cn(
                    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                    'bg-[color:var(--color-forest)]/8 text-[color:var(--color-espresso)]',
                    'transition-colors hover:bg-[color:var(--color-forest)]/15',
                  )}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <p
              aria-live="polite"
              role="status"
              className={cn(
                'mt-4 text-sm text-[color:var(--color-stone)]',
                hasQuery ? 'opacity-100' : 'opacity-0',
              )}
            >
              {hasQuery
                ? t(totalResults === 1 ? 'results_count_one' : 'results_count_other', {
                    count: totalResults,
                    query: query.trim(),
                  })
                : '\u00A0'}
            </p>
          </div>
        </div>
      </section>

      {/* Category nav (sticky on desktop, horizontal scroll on mobile) ------ */}
      <nav
        aria-label={t('categories_label')}
        className={cn(
          'sticky top-16 z-30 border-b border-[color:var(--color-forest)]/10',
          'bg-[color:var(--color-cream)]/85 backdrop-blur-md sm:top-20',
        )}
      >
        <div className="container-edge mx-auto max-w-6xl">
          <ul
            className={cn(
              'flex gap-1 overflow-x-auto py-3 sm:gap-2',
              '[scrollbar-width:none] [-ms-overflow-style:none]',
              '[&::-webkit-scrollbar]:hidden',
            )}
          >
            {FAQ_CATEGORY_ORDER.map((category) => {
              const isActive = activeCategory === category && !hasQuery;
              return (
                <li key={category} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative inline-flex items-center rounded-[var(--radius-pill)] px-4 py-2',
                      'text-sm font-medium whitespace-nowrap',
                      'transition-colors duration-200 ease-[var(--ease-out-expo)]',
                      isActive
                        ? 'text-[color:var(--color-forest-deep)]'
                        : 'text-[color:var(--color-ash)] hover:text-[color:var(--color-forest-deep)]',
                    )}
                  >
                    <span>{FAQ_CATEGORY_LABELS[category][locale]}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-x-4 -bottom-[13px] h-[2px] rounded-full',
                        'bg-[color:var(--color-sport-orange)]',
                        'origin-center scale-x-0 transition-transform duration-300 ease-[var(--ease-out-expo)]',
                        isActive && 'scale-x-100',
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Question list ---------------------------------------------------- */}
      <div className="container-edge mx-auto max-w-4xl pt-16 pb-24 sm:pt-20 sm:pb-32">
        {isEmpty ? (
          <div
            className={cn(
              'rounded-[var(--radius-lg)] border border-dashed border-[color:var(--color-forest)]/15',
              'bg-[color:var(--color-paper)] px-8 py-16 text-center',
            )}
          >
            <p
              className="mb-3 text-[color:var(--color-forest-deep)]"
              style={{ fontSize: 'var(--text-h3)' }}
            >
              {t('results_empty_title')}
            </p>
            <p className="mx-auto max-w-md text-[color:var(--color-ash)]">
              {t('results_empty_body')}
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-20 sm:gap-24">
            {FAQ_CATEGORY_ORDER.map((category) => {
              const entries = filteredByCategory[category];
              if (entries.length === 0) return null;
              return (
                <li key={category}>
                  <section
                    ref={(node) => {
                      sectionRefs.current[category] = node;
                    }}
                    id={categoryAnchorId(category)}
                    data-category-key={category}
                    aria-labelledby={`${categoryAnchorId(category)}-heading`}
                    className="scroll-mt-32"
                  >
                    <div className="mb-6 flex items-baseline gap-4">
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs tabular-nums text-[color:var(--color-stone)]"
                      >
                        {String(FAQ_CATEGORY_ORDER.indexOf(category) + 1).padStart(2, '0')}
                      </span>
                      <h2
                        id={`${categoryAnchorId(category)}-heading`}
                        className="text-[color:var(--color-forest-deep)]"
                        style={{ fontSize: 'var(--text-h2)' }}
                      >
                        {FAQ_CATEGORY_LABELS[category][locale]}
                      </h2>
                    </div>

                    <Accordion
                      type="single"
                      collapsible
                      className="border-t border-[color:var(--color-forest)]/10"
                    >
                      {entries.map((entry) => (
                        <AccordionItem
                          key={entry.id}
                          value={entry.id}
                          className="border-b border-[color:var(--color-forest)]/10"
                        >
                          <AccordionTrigger
                            className={cn(
                              'gap-6 py-6 text-left',
                              'font-[var(--font-display)] text-[1.0625rem] font-medium sm:text-[1.1875rem]',
                              'text-[color:var(--color-forest-deep)]',
                              'hover:text-[color:var(--color-sport-orange)]',
                              '[&[data-state=open]]:text-[color:var(--color-sport-orange)]',
                            )}
                          >
                            {entry.question[locale]}
                          </AccordionTrigger>
                          <AccordionContent
                            className={cn(
                              'pb-7 pr-8 text-[1rem] leading-[1.7]',
                              'text-[color:var(--color-ash)]',
                            )}
                          >
                            {entry.answer[locale]}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </section>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
