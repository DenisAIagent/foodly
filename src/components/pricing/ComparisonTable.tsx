import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PricingCopy, PricingFeature } from './dict';

interface ComparisonTableProps {
  copy: PricingCopy['comparison'];
}

/**
 * Minimalist comparison table: thin rule separators, alternating row tones,
 * mono numerals. No heavy borders, no zebra striping screaming for attention.
 * On narrow viewports the table becomes horizontally scrollable; the header
 * row sticks to the left edge so the comparison stays readable.
 */
export function ComparisonTable({ copy }: ComparisonTableProps) {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="container-edge mx-auto max-w-6xl pb-24 sm:pb-32"
    >
      <header className="mb-10 max-w-2xl sm:mb-14">
        <p className="eyebrow mb-4">{copy.eyebrow}</p>
        <h2 className="text-[length:var(--text-h1)] font-semibold tracking-tight text-balance">
          {copy.heading}
        </h2>
      </header>

      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[color:var(--color-mist)]">
        <table className="w-full min-w-[36rem] border-collapse text-left">
          <thead>
            <tr className="bg-[color:var(--color-cream)]">
              <th
                scope="col"
                className="px-5 py-4 text-left text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--color-stone)] font-[family-name:var(--font-mono)]"
              >
                {copy.columns.feature}
              </th>
              <th
                scope="col"
                className="px-5 py-4 text-left text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--color-stone)] font-[family-name:var(--font-mono)]"
              >
                {copy.columns.monthly}
              </th>
              <th
                scope="col"
                className="px-5 py-4 text-left text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--color-forest)] font-[family-name:var(--font-mono)]"
              >
                {copy.columns.annual}
              </th>
            </tr>
          </thead>
          <tbody>
            {copy.rows.map((row, i) => (
              <ComparisonRow key={row.label} row={row} odd={i % 2 === 1} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

interface ComparisonRowProps {
  row: PricingFeature;
  odd: boolean;
}

function ComparisonRow({ row, odd }: ComparisonRowProps) {
  return (
    <tr
      className={cn(
        'border-t border-[color:var(--color-mist)]',
        odd ? 'bg-[color:var(--color-paper)]' : 'bg-[color:var(--color-cream)]/40',
      )}
    >
      <th
        scope="row"
        className="px-5 py-4 text-left text-[0.9375rem] font-medium text-[color:var(--color-espresso)]"
      >
        {row.label}
      </th>
      <td className="px-5 py-4 text-[0.9375rem] text-[color:var(--color-ash)]">
        <ComparisonValue value={row.monthly} />
      </td>
      <td className="px-5 py-4 text-[0.9375rem] text-[color:var(--color-forest-deep)] font-medium">
        <ComparisonValue value={row.annual} emphasized />
      </td>
    </tr>
  );
}

function ComparisonValue({
  value,
  emphasized = false,
}: {
  value: string | boolean;
  emphasized?: boolean;
}) {
  if (value === true) {
    return (
      <Check
        aria-label="Inclus"
        className="h-5 w-5 text-[color:var(--color-forest)]"
        strokeWidth={2.25}
      />
    );
  }

  if (value === false) {
    return (
      <X
        aria-label="Non inclus"
        className="h-5 w-5 text-[color:var(--color-fog)]"
        strokeWidth={2}
      />
    );
  }

  // Numeric/text values get mono treatment when they look like a number
  const isNumericish = /[0-9€%]/.test(value);
  return (
    <span
      className={cn(
        isNumericish && 'font-[family-name:var(--font-mono)]',
        emphasized && isNumericish && 'text-[color:var(--color-forest)]',
      )}
    >
      {value}
    </span>
  );
}
