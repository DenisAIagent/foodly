import type { SVGProps } from 'react';
import type { SubscriptionState } from '@/lib/subscription-state';

interface CardBrandIconProps extends SVGProps<SVGSVGElement> {
  readonly brand: SubscriptionState['cardBrand'];
}

/**
 * Minimal, in-house card brand mark. We deliberately avoid the real logos
 * (trademark) and ship a tasteful geometric stand-in keyed to brand color.
 */
export function CardBrandIcon({ brand, ...rest }: CardBrandIconProps) {
  const label =
    brand === 'visa' ? 'Visa' : brand === 'mastercard' ? 'Mastercard' : 'American Express';
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 32 20"
      width={32}
      height={20}
      fill="none"
      {...rest}
    >
      <rect width="32" height="20" rx="3" fill="var(--color-forest-deep)" />
      {brand === 'visa' && (
        <text
          x="16"
          y="14"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="10"
          fill="var(--color-cream)"
        >
          VISA
        </text>
      )}
      {brand === 'mastercard' && (
        <>
          <circle cx="12" cy="10" r="6" fill="var(--color-terracotta)" opacity="0.85" />
          <circle cx="20" cy="10" r="6" fill="var(--color-sport-orange)" opacity="0.75" />
        </>
      )}
      {brand === 'amex' && (
        <text
          x="16"
          y="14"
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontWeight="700"
          fontSize="8"
          fill="var(--color-cream)"
        >
          AMEX
        </text>
      )}
    </svg>
  );
}
