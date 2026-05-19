'use client';

import Script from 'next/script';
import { useEffect, useRef } from 'react';

import { useConsent } from '@/components/consent/ConsentProvider';

const POSTHOG_DEFAULT_HOST = 'https://app.posthog.com';

/**
 * PostHog — consent-gated, lazy-loaded via the public `array.js` CDN
 * snippet so we don't need to add `posthog-js` to package.json.
 *
 * Loads only when both:
 *   - `NEXT_PUBLIC_POSTHOG_KEY` is set
 *   - The user has granted analytics consent
 *
 * Opts out cleanly if consent is revoked later.
 */
export function PostHog() {
  const { consent, hydrated } = useConsent();
  const initialized = useRef(false);

  const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? POSTHOG_DEFAULT_HOST;

  const shouldLoad = Boolean(apiKey) && hydrated && consent.analytics;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!apiKey) return;

    if (shouldLoad && !initialized.current) {
      // The CDN snippet ensures `window.posthog` exists with `init`.
      const ph = window.posthog;
      if (ph && typeof ph.init === 'function') {
        try {
          ph.init(apiKey, {
            api_host: apiHost,
            capture_pageview: true,
            persistence: 'localStorage+cookie',
            disable_session_recording: true,
          });
          initialized.current = true;
        } catch {
          // ignore — PostHog will retry on next mount
        }
      }
    }

    // Honor revocation immediately.
    if (!consent.analytics && initialized.current) {
      try {
        window.posthog?.opt_out_capturing?.();
      } catch {
        // ignore
      }
    }
  }, [apiKey, apiHost, shouldLoad, consent.analytics]);

  if (!apiKey || !shouldLoad) return null;

  return (
    <Script
      id="posthog-snippet"
      src={`${apiHost}/static/array.js`}
      strategy="afterInteractive"
    />
  );
}
