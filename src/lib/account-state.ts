'use client';

/**
 * Account client store — Agent 13 (account pages).
 *
 * Pure React state + localStorage sync. No backend.
 * - Reads persistence from `foodly_account` on mount.
 * - If no account state exists, attempts to seed from
 *   `foodly_onboarding_address` (the onboarding agent's storage key)
 *   so the account pages already feel populated post-onboarding.
 * - Otherwise falls back to a Carla-like persona (PRD).
 * - All updates create new objects (immutable). Writes happen on change.
 */

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'foodly_account';
const ONBOARDING_ADDRESS_KEY = 'foodly_onboarding_address';

export type DietPreference =
  | 'standard'
  | 'vegetarian'
  | 'vegan'
  | 'high-protein'
  | 'low-carb'
  | 'gluten-free';

export interface AccountAddress {
  readonly line1: string;
  readonly line2?: string;
  readonly postalCode: string;
  readonly city: string;
  readonly country: 'PT' | 'FR';
}

export interface AccountNotifications {
  readonly menuReminder: boolean;
  readonly orderConfirmation: boolean;
  readonly delivery: boolean;
  readonly invoices: boolean;
}

export interface AccountState {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone: string;
  readonly address: AccountAddress;
  readonly diet: DietPreference;
  readonly excludedAllergens: readonly string[];
  readonly notifications: AccountNotifications;
}

const DEFAULT_STATE: AccountState = {
  firstName: 'Carla',
  lastName: 'Fernandes',
  email: 'carla.fernandes@example.pt',
  phone: '+351 912 345 678',
  address: {
    line1: 'Rua Garrett, 42',
    line2: '3º Esq.',
    postalCode: '1200-203',
    city: 'Lisboa',
    country: 'PT',
  },
  diet: 'standard',
  excludedAllergens: [],
  notifications: {
    menuReminder: true,
    orderConfirmation: true,
    delivery: true,
    invoices: true,
  },
};

interface OnboardingAddressShape {
  readonly firstName?: unknown;
  readonly lastName?: unknown;
  readonly phone?: unknown;
  readonly line1?: unknown;
  readonly line2?: unknown;
  readonly postalCode?: unknown;
  readonly city?: unknown;
  readonly country?: unknown;
}

function isString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

function readOnboardingSeed(): Partial<AccountState> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ONBOARDING_ADDRESS_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const data = parsed as OnboardingAddressShape;

    const country: 'PT' | 'FR' =
      data.country === 'FR' ? 'FR' : 'PT';

    return {
      ...(isString(data.firstName) && { firstName: data.firstName }),
      ...(isString(data.lastName) && { lastName: data.lastName }),
      ...(isString(data.phone) && { phone: data.phone }),
      address: {
        line1: isString(data.line1) ? data.line1 : DEFAULT_STATE.address.line1,
        ...(isString(data.line2) && { line2: data.line2 }),
        postalCode: isString(data.postalCode)
          ? data.postalCode
          : DEFAULT_STATE.address.postalCode,
        city: isString(data.city) ? data.city : DEFAULT_STATE.address.city,
        country,
      },
    };
  } catch {
    return null;
  }
}

function readFromStorage(): AccountState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = readOnboardingSeed();
      if (seed) {
        return {
          ...DEFAULT_STATE,
          ...seed,
          address: seed.address ?? DEFAULT_STATE.address,
        };
      }
      return DEFAULT_STATE;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_STATE;
    return mergeState(DEFAULT_STATE, parsed as Partial<AccountState>);
  } catch {
    return DEFAULT_STATE;
  }
}

function mergeState(
  base: AccountState,
  patch: Partial<AccountState>,
): AccountState {
  return {
    ...base,
    ...patch,
    address: patch.address ? { ...base.address, ...patch.address } : base.address,
    notifications: patch.notifications
      ? { ...base.notifications, ...patch.notifications }
      : base.notifications,
    excludedAllergens: patch.excludedAllergens
      ? [...patch.excludedAllergens]
      : base.excludedAllergens,
  };
}

function writeToStorage(state: AccountState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* private mode / quota; ignore. */
  }
}

export interface AccountApi {
  readonly state: AccountState;
  readonly hydrated: boolean;
  readonly update: (patch: Partial<AccountState>) => void;
  readonly reset: () => void;
}

export function useAccount(): AccountApi {
  const [state, setState] = useState<AccountState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readFromStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeToStorage(state);
  }, [state, hydrated]);

  const update = useCallback((patch: Partial<AccountState>) => {
    setState((current) => mergeState(current, patch));
  }, []);

  const reset = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return { state, hydrated, update, reset };
}

/**
 * Postal code zone validation — same whitelist as onboarding.
 * Lisboa 1000-1999 · Almada 2800-2899 · Caparica 2825-2829.
 */
export interface PostalZoneCheck {
  readonly valid: boolean;
  readonly zone: 'lisboa' | 'almada' | 'caparica' | null;
}

export function checkDeliveryZone(postalCode: string): PostalZoneCheck {
  const trimmed = postalCode.replace(/\s/g, '');
  const match = /^(\d{4})(?:-?(\d{3}))?$/.exec(trimmed);
  if (!match) return { valid: false, zone: null };
  const prefix = Number(match[1]);
  if (Number.isNaN(prefix)) return { valid: false, zone: null };

  if (prefix >= 2825 && prefix <= 2829) return { valid: true, zone: 'caparica' };
  if (prefix >= 1000 && prefix <= 1999) return { valid: true, zone: 'lisboa' };
  if (prefix >= 2800 && prefix <= 2899) return { valid: true, zone: 'almada' };
  return { valid: false, zone: null };
}

/**
 * Canonical allergen list (PRD 7.16).
 */
export const ALLERGENS = [
  'gluten',
  'lactose',
  'eggs',
  'nuts',
  'peanuts',
  'soy',
  'fish',
  'crustaceans',
  'molluscs',
  'celery',
  'mustard',
  'sesame',
  'sulphites',
  'lupin',
] as const;

export type AllergenId = (typeof ALLERGENS)[number];

export const DIETS: readonly DietPreference[] = [
  'standard',
  'vegetarian',
  'vegan',
  'high-protein',
  'low-carb',
  'gluten-free',
] as const;
