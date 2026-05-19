import type { ReactNode } from 'react';
import { Logo } from '@/components/marketing/Logo';
import { LanguageSwitcher } from '@/components/marketing/LanguageSwitcher';
import { ProgressIndicator } from '@/components/onboarding/ProgressIndicator';

/**
 * Onboarding shell — focused chrome with a 4-step progress indicator.
 *
 * ProgressIndicator reads the current pathname to highlight the active step.
 */
export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-[color:var(--color-forest)]/10 bg-[color:var(--color-cream)]/85 backdrop-blur-md">
        <div className="container-edge mx-auto flex max-w-5xl items-center justify-between py-5">
          <Logo />
          <LanguageSwitcher />
        </div>
        <div className="container-edge mx-auto max-w-3xl pb-4">
          <ProgressIndicator />
        </div>
      </header>

      <main
        id="main"
        className="container-edge mx-auto w-full max-w-3xl flex-1 py-10 sm:py-14"
      >
        {children}
      </main>

      <footer className="container-edge mx-auto w-full max-w-5xl py-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
          Foodly · Lisboa · Almada · Caparica
        </p>
      </footer>
    </div>
  );
}
