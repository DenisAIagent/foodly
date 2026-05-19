'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)]',
    'font-medium select-none cursor-pointer',
    'transition-[transform,box-shadow,background-color,color,border-color] duration-150',
    'ease-[var(--ease-out-expo)]',
    'disabled:pointer-events-none disabled:opacity-40',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
    '[&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-[color:var(--color-sport-orange)] text-white',
          'hover:bg-[color:var(--color-sport-orange-hot)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow-orange)]',
          'active:translate-y-0 active:shadow-[var(--shadow-soft)]',
        ],
        forest: [
          'bg-[color:var(--color-forest)] text-[color:var(--color-cream)]',
          'hover:bg-[color:var(--color-forest-deep)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]',
          'active:translate-y-0',
        ],
        outline: [
          'border border-[color:var(--color-forest)]/15 bg-transparent text-[color:var(--color-espresso)]',
          'hover:border-[color:var(--color-forest)]/40 hover:bg-[color:var(--color-forest)]/[0.04]',
        ],
        ghost: [
          'bg-transparent text-[color:var(--color-espresso)]',
          'hover:bg-[color:var(--color-forest)]/[0.06]',
        ],
        link: [
          'h-auto rounded-none px-0 py-0 text-[color:var(--color-espresso)] underline-offset-4',
          'hover:underline',
        ],
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-[0.9375rem]',
        lg: 'h-14 px-8 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
