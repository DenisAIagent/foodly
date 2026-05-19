import type { JSX } from 'react';

interface JsonLdProps {
  /**
   * Any Schema.org-compatible data shape. Serialized verbatim.
   * Pass already-built objects (e.g., Organization, FAQPage, BreadcrumbList).
   */
  data: Record<string, unknown> | ReadonlyArray<Record<string, unknown>>;
  id?: string;
}

/**
 * Server-safe JSON-LD injector. Use inside any page/layout to surface
 * structured data for crawlers (organization, FAQ, breadcrumbs, product).
 *
 * Renders `null` if `data` is empty so callers can pass conditional objects
 * without guarding.
 */
export function JsonLd({ data, id }: JsonLdProps): JSX.Element | null {
  if (!data) return null;
  if (Array.isArray(data) && data.length === 0) return null;

  // Strip `undefined` so we don't emit ugly `"key":null` for missing optional
  // fields. JSON.stringify already skips undefined values.
  const json = JSON.stringify(data);

  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
