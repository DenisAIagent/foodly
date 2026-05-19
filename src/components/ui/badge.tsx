import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  [
    'inline-flex items-center gap-1 rounded-[var(--radius-pill)] px-2.5 py-0.5',
    'font-mono text-[0.6875rem] uppercase tracking-[0.12em] font-medium',
    'border',
  ],
  {
    variants: {
      variant: {
        default: 'bg-[color:var(--color-forest)]/[0.06] text-[color:var(--color-forest)] border-[color:var(--color-forest)]/15',
        accent: 'bg-[color:var(--color-sport-orange)]/10 text-[color:var(--color-sport-orange-hot)] border-[color:var(--color-sport-orange)]/25',
        sage: 'bg-[color:var(--color-sage)]/20 text-[color:var(--color-forest-deep)] border-[color:var(--color-sage)]/40',
        outline: 'bg-transparent text-[color:var(--color-stone)] border-[color:var(--color-stone)]/25',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
