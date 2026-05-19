import type { ReactNode } from 'react';
import { Logo } from '@/components/marketing/Logo';
import { LanguageSwitcher } from '@/components/marketing/LanguageSwitcher';

/**
 * Auth shell — minimal, centered, removes header/footer chrome to keep
 * the focus on the form. Auth agent owns the form content inside each route.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="container-edge mx-auto flex w-full max-w-7xl items-center justify-between py-6">
        <Logo />
        <LanguageSwitcher />
      </header>

      <main
        id="main"
        className="container-edge mx-auto flex w-full max-w-md flex-1 items-center justify-center py-12"
      >
        {children}
      </main>

      <footer className="container-edge mx-auto w-full max-w-7xl py-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
          © {new Date().getFullYear()} Foodly
        </p>
      </footer>
    </div>
  );
}
