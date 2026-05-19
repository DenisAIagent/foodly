'use client';

import Script from 'next/script';

/**
 * Plausible Analytics — cookieless and RGPD-friendly, so it loads
 * without a consent gate (per PRD §9).
 *
 * Configure with `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`. The component
 * silently no-ops when the env var is missing (e.g. local dev).
 */
export function Plausible() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const scriptSrc =
    process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC ??
    'https://plausible.io/js/script.js';

  if (!domain) return null;

  return (
    <>
      <Script
        id="plausible-script"
        src={scriptSrc}
        data-domain={domain}
        strategy="afterInteractive"
        defer
      />
      <Script
        id="plausible-shim"
        strategy="afterInteractive"
      >{`window.plausible = window.plausible || function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};`}</Script>
    </>
  );
}
