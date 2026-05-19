import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'compact';
  href?: '/';
}

/**
 * Foodly wordmark. Uses the brand PNG from /public/logo-foodly.png.
 * On compact variant we render a tighter version for headers.
 */
export function Logo({ className, variant = 'default' }: LogoProps) {
  const size = variant === 'compact' ? { w: 116, h: 28 } : { w: 156, h: 36 };

  return (
    <Link
      href="/"
      aria-label="Foodly"
      className={cn(
        'group inline-flex items-center gap-2 rounded-md outline-none',
        'focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
        className,
      )}
    >
      <Image
        src="/logo-foodly.png"
        alt="Foodly"
        width={size.w}
        height={size.h}
        priority
        className="h-7 w-auto transition-opacity group-hover:opacity-80 sm:h-8"
      />
    </Link>
  );
}
