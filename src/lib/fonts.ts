import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';

/**
 * Display family — Space Grotesk acts as our General Sans fallback.
 * General Sans is not on Google Fonts; Space Grotesk has a similar
 * geometric character, deliberate counters, and confidence at large sizes.
 * Swap to a licensed General Sans (Fontshare) by replacing this loader.
 */
export const fontDisplay = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
});

export const fontBody = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
  weight: ['400', '500', '600'],
});

export const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  weight: ['400', '500'],
});
