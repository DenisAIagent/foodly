'use client';

import { ArrowUpRight } from 'lucide-react';
import { Link, type routing } from '@/i18n/routing';
import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Pathname = keyof typeof routing.pathnames;

interface CtaButtonProps extends Omit<ButtonProps, 'asChild'> {
  href: Pathname;
  withArrow?: boolean;
}

/**
 * Primary marketing CTA — orange pill with discreet arrow micro-interaction
 * on hover. Used in headers, hero, mid-page CTAs.
 */
export function CtaButton({
  href,
  children,
  withArrow = true,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: CtaButtonProps) {
  return (
    <Button
      asChild
      variant={variant}
      size={size}
      className={cn('group/cta', className)}
      {...props}
    >
      <Link href={href}>
        <span>{children}</span>
        {withArrow ? (
          <ArrowUpRight
            className="transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            aria-hidden="true"
          />
        ) : null}
      </Link>
    </Button>
  );
}
