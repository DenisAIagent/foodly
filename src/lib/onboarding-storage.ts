/**
 * Onboarding localStorage helpers.
 *
 * Persistence layer for the 4-step subscription onboarding tunnel. v1 stores
 * everything client-side so the user can refresh, navigate back, or close the
 * tab and resume. v2 will sync to backend.
 *
 * Keys:
 *   foodly_onboarding_plan     → 'monthly' | 'annual'
 *   foodly_onboarding_address  → AddressData (JSON)
 *
 * All functions are SSR-safe (guard `typeof window`).
 */

export const ONBOARDING_PLAN_KEY = 'foodly_onboarding_plan';
export const ONBOARDING_ADDRESS_KEY = 'foodly_onboarding_address';

export type PlanId = 'monthly' | 'annual';

export interface AddressData {
  firstName: string;
  lastName: string;
  phone: string;
  line1: string;
  line2: string;
  postalCode: string;
  city: string;
  country: 'PT' | 'FR';
  instructions: string;
}

export const EMPTY_ADDRESS: AddressData = {
  firstName: '',
  lastName: '',
  phone: '+351 ',
  line1: '',
  line2: '',
  postalCode: '',
  city: '',
  country: 'PT',
  instructions: '',
};

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function readPlan(): PlanId {
  if (!isBrowser()) return 'annual';
  try {
    const raw = window.localStorage.getItem(ONBOARDING_PLAN_KEY);
    if (raw === 'monthly' || raw === 'annual') return raw;
    return 'annual';
  } catch {
    return 'annual';
  }
}

export function writePlan(plan: PlanId): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(ONBOARDING_PLAN_KEY, plan);
  } catch {
    // localStorage unavailable (private mode, quota) — fail silently.
  }
}

export function readAddress(): AddressData {
  if (!isBrowser()) return EMPTY_ADDRESS;
  try {
    const raw = window.localStorage.getItem(ONBOARDING_ADDRESS_KEY);
    if (!raw) return EMPTY_ADDRESS;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return EMPTY_ADDRESS;
    const obj = parsed as Partial<AddressData>;
    return {
      firstName: typeof obj.firstName === 'string' ? obj.firstName : '',
      lastName: typeof obj.lastName === 'string' ? obj.lastName : '',
      phone: typeof obj.phone === 'string' ? obj.phone : '+351 ',
      line1: typeof obj.line1 === 'string' ? obj.line1 : '',
      line2: typeof obj.line2 === 'string' ? obj.line2 : '',
      postalCode: typeof obj.postalCode === 'string' ? obj.postalCode : '',
      city: typeof obj.city === 'string' ? obj.city : '',
      country: obj.country === 'FR' ? 'FR' : 'PT',
      instructions: typeof obj.instructions === 'string' ? obj.instructions : '',
    };
  } catch {
    return EMPTY_ADDRESS;
  }
}

export function writeAddress(address: Readonly<AddressData>): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(ONBOARDING_ADDRESS_KEY, JSON.stringify(address));
  } catch {
    // fail silently
  }
}

export function clearOnboarding(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(ONBOARDING_PLAN_KEY);
    window.localStorage.removeItem(ONBOARDING_ADDRESS_KEY);
  } catch {
    // fail silently
  }
}

/* -----------------------------------------------------------------------------
 * Delivery zone validation
 * ---------------------------------------------------------------------------
 * Whitelist of accepted postal-code prefixes (Portuguese format XXXX-XXX).
 *   1000–1999 → Lisboa
 *   2800–2899 → Almada
 *   2825–2829 → Costa da Caparica (subset of Almada range, kept explicit)
 * The format itself must be `\d{4}-\d{3}`. Non-PT formats are not blocked
 * here — we just mark them out-of-zone so the page can show a soft blocker.
 * ------------------------------------------------------------------------- */

export type Zone = 'lisboa' | 'almada' | 'caparica' | 'out';

const PT_POSTAL_RE = /^(\d{4})-(\d{3})$/;

export function detectZone(postalCode: string): Zone {
  const trimmed = postalCode.trim();
  const match = PT_POSTAL_RE.exec(trimmed);
  if (!match || !match[1]) return 'out';
  const prefix = Number.parseInt(match[1], 10);
  if (!Number.isFinite(prefix)) return 'out';
  if (prefix >= 2825 && prefix <= 2829) return 'caparica';
  if (prefix >= 2800 && prefix <= 2899) return 'almada';
  if (prefix >= 1000 && prefix <= 1999) return 'lisboa';
  return 'out';
}

export function isPortuguesePostalFormat(postalCode: string): boolean {
  return PT_POSTAL_RE.test(postalCode.trim());
}
