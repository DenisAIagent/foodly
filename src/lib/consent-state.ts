/**
 * Cookie consent state primitives — RGPD + Lei 41/2004 (PT) compliant.
 *
 * Three categories per PRD:
 * - necessary: always on, cannot be disabled
 * - analytics: PostHog (Plausible is cookieless and runs without consent)
 * - marketing: future ad / retargeting pixels
 *
 * Persistence strategy:
 * - localStorage `foodly_consent` is the canonical source on the client
 * - cookie `foodly-consent` (12 months, SameSite=Lax, not HttpOnly) so SSR
 *   and any subdomain can read the same decision
 */

export const CONSENT_STORAGE_KEY = 'foodly_consent';
export const CONSENT_COOKIE_NAME = 'foodly-consent';
export const CONSENT_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 12 months
export const CONSENT_VERSION = 1;

export type ConsentCategory = 'necessary' | 'analytics' | 'marketing';

export interface ConsentState {
  readonly necessary: true;
  readonly analytics: boolean;
  readonly marketing: boolean;
}

export type ConsentStatus = 'pending' | 'granted' | 'denied' | 'custom';

export interface PersistedConsent {
  readonly version: number;
  readonly status: ConsentStatus;
  readonly consent: ConsentState;
  readonly updatedAt: string;
}

export const DEFAULT_CONSENT: ConsentState = Object.freeze({
  necessary: true,
  analytics: false,
  marketing: false,
});

export const ACCEPT_ALL_CONSENT: ConsentState = Object.freeze({
  necessary: true,
  analytics: true,
  marketing: true,
});

export const REJECT_ALL_CONSENT: ConsentState = Object.freeze({
  necessary: true,
  analytics: false,
  marketing: false,
});

function isConsentState(value: unknown): value is ConsentState {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    v.necessary === true &&
    typeof v.analytics === 'boolean' &&
    typeof v.marketing === 'boolean'
  );
}

function isPersistedConsent(value: unknown): value is PersistedConsent {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.version === 'number' &&
    typeof v.status === 'string' &&
    typeof v.updatedAt === 'string' &&
    isConsentState(v.consent)
  );
}

/**
 * Read the persisted consent from localStorage. Falls back to reading the
 * cookie if localStorage is unavailable (private browsing, etc.). Returns
 * `null` if the user has never made a choice.
 */
export function readPersistedConsent(): PersistedConsent | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isPersistedConsent(parsed) && parsed.version === CONSENT_VERSION) {
        return parsed;
      }
    }
  } catch {
    // ignore (storage may be disabled)
  }

  const fromCookie = readConsentCookie();
  return fromCookie;
}

export function writePersistedConsent(value: PersistedConsent): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(value));
  } catch {
    // ignore — cookie below is still authoritative for SSR
  }

  writeConsentCookie(value);
}

function readConsentCookie(): PersistedConsent | null {
  if (typeof document === 'undefined') return null;

  const cookies = document.cookie ? document.cookie.split('; ') : [];
  for (const c of cookies) {
    const eq = c.indexOf('=');
    if (eq === -1) continue;
    const name = c.slice(0, eq);
    if (name !== CONSENT_COOKIE_NAME) continue;
    const rawValue = c.slice(eq + 1);
    try {
      const decoded = decodeURIComponent(rawValue);
      const parsed: unknown = JSON.parse(decoded);
      if (isPersistedConsent(parsed) && parsed.version === CONSENT_VERSION) {
        return parsed;
      }
    } catch {
      return null;
    }
  }

  return null;
}

function writeConsentCookie(value: PersistedConsent): void {
  if (typeof document === 'undefined') return;
  const serialized = encodeURIComponent(JSON.stringify(value));
  const isSecure =
    typeof window !== 'undefined' && window.location.protocol === 'https:';
  const parts = [
    `${CONSENT_COOKIE_NAME}=${serialized}`,
    'Path=/',
    `Max-Age=${CONSENT_COOKIE_MAX_AGE_SECONDS}`,
    'SameSite=Lax',
  ];
  if (isSecure) parts.push('Secure');
  document.cookie = parts.join('; ');
}

export function buildPersistedConsent(
  status: ConsentStatus,
  consent: ConsentState,
): PersistedConsent {
  return {
    version: CONSENT_VERSION,
    status,
    consent,
    updatedAt: new Date().toISOString(),
  };
}
