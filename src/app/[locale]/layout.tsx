import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Toaster } from 'sonner';

import { routing, type Locale } from '@/i18n/routing';
import { fontBody, fontDisplay, fontMono } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import { Plausible } from '@/components/analytics/Plausible';
import { PostHog } from '@/components/analytics/PostHog';
import { ConsentProvider } from '@/components/consent/ConsentProvider';
import { CookieBanner } from '@/components/consent/CookieBanner';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'footer' });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://foodly.app';

  return {
    metadataBase: new URL(siteUrl),
    title: {
      template: '%s — Foodly',
      default: 'Foodly — Repas healthy, livrés chaque lundi à Lisbonne',
    },
    description: t('tagline'),
    applicationName: 'Foodly',
    authors: [{ name: 'Foodly' }],
    keywords: [
      'meal subscription',
      'healthy meals Lisbon',
      'food delivery Caparica',
      'foodly',
      'repas healthy Lisbonne',
    ],
    openGraph: {
      type: 'website',
      siteName: 'Foodly',
      title: 'Foodly — Repas healthy, livrés chaque lundi',
      description: t('tagline'),
      url: siteUrl,
      locale,
      images: [
        {
          url: '/og-default.svg',
          width: 1200,
          height: 630,
          alt: 'Foodly',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Foodly',
      description: t('tagline'),
      images: ['/og-default.svg'],
    },
    icons: {
      icon: '/favicon.ico',
      apple: '/apple-touch-icon.png',
    },
    alternates: {
      canonical: siteUrl,
      languages: {
        fr: `${siteUrl}/`,
        en: `${siteUrl}/en`,
        pt: `${siteUrl}/pt`,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF7F1' },
    { media: '(prefers-color-scheme: dark)', color: '#0F1F18' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);
  const messages = await getMessages({ locale: typedLocale });

  return (
    <html
      lang={typedLocale}
      className={cn(fontDisplay.variable, fontBody.variable, fontMono.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[color:var(--color-cream)] text-[color:var(--color-espresso)] antialiased">
        <NextIntlClientProvider locale={typedLocale} messages={messages}>
          <ConsentProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[color:var(--color-forest)] focus:px-4 focus:py-2 focus:text-[color:var(--color-cream)]"
            >
              Skip to content
            </a>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: 'var(--color-forest-deep)',
                  color: 'var(--color-cream)',
                  border: '1px solid rgba(255,255,255,0.08)',
                },
              }}
            />
            <Plausible />
            <PostHog />
            <CookieBanner />
          </ConsentProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
