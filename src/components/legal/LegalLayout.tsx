import { Fragment } from 'react';
import { ArrowUpRight } from 'lucide-react';

import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import type { Locale } from '@/i18n/routing';

import { getSiblingLinks, LEGAL_CONTENT } from './content';
import { Toc } from './Toc';
import { MobileToc } from './MobileToc';
import type { LegalBlock, LegalPageKey, LegalSection } from './types';

interface LegalLayoutProps {
  pageKey: LegalPageKey;
  locale: Locale;
}

/**
 * Editorial legal page shell.
 *
 * - Compact hero with eyebrow / H1 / updatedAt / intro
 * - Mobile collapsible TOC
 * - Two-column desktop layout: prose body + sticky right TOC
 * - Numbered H2 sections with editorial spacing
 * - Cross-link footer block and final disclaimer
 *
 * Server component. Only the TOC + MobileToc are client islands.
 */
export function LegalLayout({ pageKey, locale }: LegalLayoutProps) {
  const content = LEGAL_CONTENT[pageKey][locale];
  const siblings = getSiblingLinks(pageKey, locale);
  const tocItems = content.sections.map((section) => ({
    id: section.id,
    title: section.title,
  }));

  return (
    <article className="relative">
      {/* Hero */}
      <header className="container-edge mx-auto max-w-6xl pb-10 pt-16 sm:pt-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[color:var(--color-sport-orange)]"
            />
            {content.eyebrow}
          </p>
          <h1 className="text-balance text-[length:var(--text-display)] font-semibold leading-[1.02] tracking-tight text-[color:var(--color-forest-deep)]">
            {content.title}
          </h1>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[color:var(--color-stone)]">
            {content.updatedAt}
          </p>
          <p className="mt-6 max-w-[60ch] text-balance text-[color:var(--color-ash)] [line-height:1.7]">
            {content.intro}
          </p>
        </div>
      </header>

      {/* Subtle divider */}
      <div className="container-edge mx-auto max-w-6xl">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[color:var(--color-mist)] to-transparent" />
      </div>

      {/* Body + TOC */}
      <div className="container-edge mx-auto max-w-6xl py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <div className="min-w-0">
            <MobileToc items={tocItems} label={content.tocLabel} />
            <div className="legal-prose mt-8 max-w-[70ch] lg:mt-0">
              {content.sections.map((section, index) => (
                <SectionBlock
                  key={section.id}
                  section={section}
                  index={index}
                />
              ))}
            </div>
          </div>

          <aside className="lg:pl-2">
            <Toc items={tocItems} label={content.tocLabel} />
          </aside>
        </div>
      </div>

      {/* Footer note (cross-links + disclaimer) */}
      <footer className="container-edge mx-auto max-w-6xl pb-24 pt-6">
        <div className="rounded-2xl border border-[color:var(--color-mist)] bg-[color:var(--color-paper)]/70 p-8 backdrop-blur-sm sm:p-10">
          <p className="eyebrow mb-6">{content.alsoSeeLabel}</p>
          <ul className="grid gap-4 sm:grid-cols-3">
            {siblings.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  locale={locale}
                  className={cn(
                    'group flex items-center justify-between gap-3 rounded-lg border border-transparent px-4 py-3 text-sm font-medium',
                    'bg-[color:var(--color-cream)] text-[color:var(--color-forest-deep)]',
                    'transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:var(--color-forest)]/15 hover:shadow-[var(--shadow-soft)]',
                  )}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[color:var(--color-sport-orange)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[70ch] border-t border-[color:var(--color-mist)] pt-6 text-xs italic leading-relaxed text-[color:var(--color-stone)]">
            {content.disclaimer}
          </p>
        </div>
      </footer>
    </article>
  );
}

interface SectionBlockProps {
  section: LegalSection;
  index: number;
}

function SectionBlock({ section, index }: SectionBlockProps) {
  const number = String(index + 1).padStart(2, '0');
  return (
    <section
      id={section.id}
      className="scroll-mt-28 border-t border-[color:var(--color-mist)]/70 py-10 first:border-t-0 first:pt-0"
    >
      <h2 className="mb-6 text-[length:var(--text-h2)] font-semibold leading-tight tracking-tight text-[color:var(--color-forest-deep)]">
        <span className="mr-4 font-mono text-base text-[color:var(--color-sport-orange)]">
          {number}
        </span>
        <span>{section.title}</span>
      </h2>
      <div className="space-y-5 text-[color:var(--color-ash)] [line-height:1.75]">
        {section.blocks.map((block, blockIndex) => (
          <Fragment key={blockIndex}>{renderBlock(block)}</Fragment>
        ))}
      </div>
    </section>
  );
}

function renderBlock(block: LegalBlock) {
  switch (block.type) {
    case 'paragraph':
      return <p>{block.text}</p>;
    case 'subheading':
      return (
        <h3 className="mt-2 pt-2 text-base font-semibold uppercase tracking-[0.1em] text-[color:var(--color-forest-deep)]">
          {block.text}
        </h3>
      );
    case 'list':
      return (
        <ul className="list-none space-y-2.5 pl-0">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-sport-orange)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'note':
      return (
        <p className="border-l-2 border-[color:var(--color-sport-orange)] bg-[color:var(--color-mist)]/40 py-2 pl-4 text-sm italic">
          {block.text}
        </p>
      );
    case 'table':
      return (
        <div className="my-4 overflow-x-auto rounded-lg border border-[color:var(--color-mist)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[color:var(--color-mist)]/40 text-[11px] uppercase tracking-[0.12em] text-[color:var(--color-forest-deep)]">
                {block.headers.map((header) => (
                  <th
                    key={header}
                    className="px-4 py-3 font-semibold"
                    scope="col"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-t border-[color:var(--color-mist)]/70 align-top"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={cn(
                        'px-4 py-3 text-[color:var(--color-ash)]',
                        cellIndex === 0 &&
                          'font-mono text-xs text-[color:var(--color-forest-deep)]',
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}
