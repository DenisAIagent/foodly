import type { Locale } from '@/i18n/routing';

/** Inline block of long-form legal content. */
export type LegalBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: readonly string[] }
  | { type: 'subheading'; text: string }
  | { type: 'note'; text: string }
  | {
      type: 'table';
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    };

/** One numbered H2 section inside a legal page. */
export interface LegalSection {
  /** anchor id, e.g. "objet" — must be unique within the page */
  id: string;
  /** displayed H2 title without numbering (numbering is rendered automatically) */
  title: string;
  blocks: readonly LegalBlock[];
}

/** All copy for a single legal page in a single locale. */
export interface LegalPageContent {
  eyebrow: string;
  title: string;
  /** Localized "last updated" sentence, e.g. "Dernière mise à jour : 19 mai 2026" */
  updatedAt: string;
  /** Short paragraph rendered under the title. */
  intro: string;
  /** TOC label, e.g. "Sommaire" / "Table of contents" / "Índice". */
  tocLabel: string;
  /** "Voir aussi" footer label. */
  alsoSeeLabel: string;
  /** Disclaimer rendered at the bottom of every page. */
  disclaimer: string;
  sections: readonly LegalSection[];
}

export type LegalPageKey = 'terms' | 'privacy' | 'cookies' | 'mentions';

/** Map from locale to content, for every page. */
export type LegalDictionary = Record<
  LegalPageKey,
  Record<Locale, LegalPageContent>
>;

/** Cross-link items (always show all three other pages). */
export interface LegalCrossLink {
  key: LegalPageKey;
  href: '/legal/terms' | '/legal/privacy' | '/legal/cookies' | '/legal/mentions';
  label: string;
}
