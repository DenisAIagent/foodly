'use client';

import { CreditCard, MapPin, Settings, User } from 'lucide-react';
import { usePathname, Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import type { AccountDict } from './dict';

interface AccountTabsProps {
  dict: AccountDict['tabs'];
}

const TAB_DEFS = [
  { href: '/app/payment', icon: CreditCard, key: 'payment' },
  { href: '/app/addresses', icon: MapPin, key: 'addresses' },
  { href: '/app/profile', icon: User, key: 'profile' },
  { href: '/app/settings', icon: Settings, key: 'settings' },
] as const;

/**
 * Local horizontal nav that helps the user move across the four account
 * surfaces without leaving the main canvas.
 */
export function AccountTabs({ dict }: AccountTabsProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Account sections" className="-mx-1 overflow-x-auto pb-2">
      <ul className="flex min-w-max items-center gap-1 rounded-[var(--radius-pill)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] p-1">
        {TAB_DEFS.map(({ href, icon: Icon, key }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-[color:var(--color-forest)] text-[color:var(--color-cream)]'
                    : 'text-[color:var(--color-espresso)]/75 hover:bg-[color:var(--color-forest)]/[0.06]',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {dict[key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
