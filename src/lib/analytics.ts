/**
 * Typed analytics façade — single entry point for product events.
 *
 * Routes events to:
 * - Plausible (cookie-less, no consent required per PRD)
 * - PostHog (consent-gated: only fires when `consent.analytics` is true)
 *
 * Safe to call from SSR (no-ops on the server) and before consent (no-ops
 * silently). Never throws.
 */

import {
  readPersistedConsent,
  type ConsentState,
} from '@/lib/consent-state';

export const ANALYTICS_EVENTS = {
  landing_cta_clicked: 'landing_cta_clicked',
  signup_started: 'signup_started',
  signup_completed: 'signup_completed',
  onboarding_step_completed: 'onboarding_step_completed',
  subscription_created: 'subscription_created',
  menu_selection_started: 'menu_selection_started',
  menu_selection_completed: 'menu_selection_completed',
  pause_activated: 'pause_activated',
  subscription_cancelled: 'subscription_cancelled',
} as const;

export type AnalyticsEventName = keyof typeof ANALYTICS_EVENTS;

type PlausibleOptions = {
  props?: Record<string, unknown>;
  callback?: () => void;
};

type PlausibleFn = (event: string, options?: PlausibleOptions) => void;

interface PostHogLike {
  capture: (event: string, properties?: Record<string, unknown>) => void;
  opt_in_capturing?: () => void;
  opt_out_capturing?: () => void;
}

declare global {
  interface Window {
    plausible?: PlausibleFn & { q?: unknown[] };
    posthog?: PostHogLike & {
      init?: (apiKey: string, config?: Record<string, unknown>) => void;
    };
  }
}

function safeReadConsent(): ConsentState | null {
  try {
    const persisted = readPersistedConsent();
    return persisted?.consent ?? null;
  } catch {
    return null;
  }
}

/**
 * Track a typed product event. No-ops in SSR or before consent for PostHog.
 * Plausible runs without consent because it is cookieless (per PRD).
 */
export function track(
  event: AnalyticsEventName,
  props?: Record<string, unknown>,
): void {
  if (typeof window === 'undefined') return;

  const eventName = ANALYTICS_EVENTS[event];

  // Plausible — fire-and-forget, cookieless, no consent required.
  try {
    if (typeof window.plausible === 'function') {
      window.plausible(eventName, props ? { props } : undefined);
    }
  } catch {
    // ignore
  }

  // PostHog — only with analytics consent.
  const consent = safeReadConsent();
  if (consent?.analytics) {
    try {
      window.posthog?.capture(eventName, props);
    } catch {
      // ignore
    }
  }
}

/**
 * Convenience helper: track an event only if a condition is true.
 * Useful for guarding on feature flags or A/B branches at the call site.
 */
export function trackIf(
  condition: boolean,
  event: AnalyticsEventName,
  props?: Record<string, unknown>,
): void {
  if (condition) track(event, props);
}
