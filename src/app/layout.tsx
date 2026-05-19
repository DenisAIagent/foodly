import type { ReactNode } from 'react';

/**
 * Root layout — pass-through.
 *
 * The locale layout at `[locale]/layout.tsx` owns the actual <html>/<body>
 * shell because it needs the resolved locale and translation provider.
 * This root layout exists only to satisfy Next.js' requirement.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
