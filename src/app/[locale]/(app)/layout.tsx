import type { ReactNode } from 'react';
import { AppHeader } from '@/components/app/AppHeader';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main id="main" className="container-edge mx-auto w-full max-w-7xl flex-1 py-8 sm:py-12">
        {children}
      </main>
    </div>
  );
}
