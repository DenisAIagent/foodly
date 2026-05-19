'use client';

/**
 * Subscription state — UI-only, localStorage backed.
 *
 * The MVP has no back-office wired yet, so this hook simulates the persistence
 * layer for /app/subscription (PRD 7.13). Every mutation is immutable.
 */

import { useCallback, useEffect, useState } from 'react';

export type SubscriptionStatus = 'active' | 'paused' | 'cancelled';

export type SubscriptionPlan = 'monthly' | 'annual';

export interface SubscriptionState {
  readonly status: SubscriptionStatus;
  readonly plan: SubscriptionPlan;
  /** ISO date of the next Stripe charge attempt. */
  readonly nextBillingDate: string;
  /** Amount in EUR for the next charge. Annual = 458, Monthly ≈ 159. */
  readonly nextBillingAmount: number;
  /** ISO date until which the subscription is paused (exclusive). */
  readonly pauseUntil?: string;
  /** ISO date when the cancelled subscription stops delivering. */
  readonly cancelEffectiveDate?: string;
  /** Last selected cancellation reason key — kept for analytics simulation. */
  readonly cancelReason?: string;
  /** Free-form cancellation comment if "other" was chosen. */
  readonly cancelComment?: string;
  /** Last 4 digits of the payment method (mock). */
  readonly cardLast4: string;
  /** Brand of the payment method (mock). */
  readonly cardBrand: 'visa' | 'mastercard' | 'amex';
}

const STORAGE_KEY = 'foodly_subscription_state';

const MS_PER_DAY = 86_400_000;

function isoFromNow(daysFromNow: number): string {
  const now = Date.now();
  const stamp = now + daysFromNow * MS_PER_DAY;
  return new Date(stamp).toISOString();
}

/** Seeded default — annual plan, charge in 28d, €458, Visa •••• 4242. */
export function getDefaultSubscriptionState(): SubscriptionState {
  return {
    status: 'active',
    plan: 'annual',
    nextBillingDate: isoFromNow(28),
    nextBillingAmount: 458,
    cardLast4: '4242',
    cardBrand: 'visa',
  };
}

function isSubscriptionStatus(value: unknown): value is SubscriptionStatus {
  return value === 'active' || value === 'paused' || value === 'cancelled';
}

function isSubscriptionPlan(value: unknown): value is SubscriptionPlan {
  return value === 'monthly' || value === 'annual';
}

function isCardBrand(value: unknown): value is SubscriptionState['cardBrand'] {
  return value === 'visa' || value === 'mastercard' || value === 'amex';
}

function parseStored(raw: string | null): SubscriptionState | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const candidate = parsed as Record<string, unknown>;

    if (!isSubscriptionStatus(candidate.status)) return null;
    if (!isSubscriptionPlan(candidate.plan)) return null;
    if (typeof candidate.nextBillingDate !== 'string') return null;
    if (typeof candidate.nextBillingAmount !== 'number') return null;
    if (typeof candidate.cardLast4 !== 'string') return null;
    if (!isCardBrand(candidate.cardBrand)) return null;

    const next: SubscriptionState = {
      status: candidate.status,
      plan: candidate.plan,
      nextBillingDate: candidate.nextBillingDate,
      nextBillingAmount: candidate.nextBillingAmount,
      cardLast4: candidate.cardLast4,
      cardBrand: candidate.cardBrand,
      ...(typeof candidate.pauseUntil === 'string'
        ? { pauseUntil: candidate.pauseUntil }
        : {}),
      ...(typeof candidate.cancelEffectiveDate === 'string'
        ? { cancelEffectiveDate: candidate.cancelEffectiveDate }
        : {}),
      ...(typeof candidate.cancelReason === 'string'
        ? { cancelReason: candidate.cancelReason }
        : {}),
      ...(typeof candidate.cancelComment === 'string'
        ? { cancelComment: candidate.cancelComment }
        : {}),
    };
    return next;
  } catch {
    return null;
  }
}

function writeStored(state: SubscriptionState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota or private-mode failure — silently ignore, state stays in memory.
  }
}

export interface UseSubscriptionResult {
  /** `null` until the first client render hydrates from localStorage. */
  readonly state: SubscriptionState | null;
  readonly update: (patch: Partial<SubscriptionState>) => void;
  readonly reset: () => void;
}

export function useSubscription(): UseSubscriptionResult {
  const [state, setState] = useState<SubscriptionState | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = parseStored(window.localStorage.getItem(STORAGE_KEY));
    if (stored) {
      setState(stored);
    } else {
      const seeded = getDefaultSubscriptionState();
      writeStored(seeded);
      setState(seeded);
    }
  }, []);

  const update = useCallback((patch: Partial<SubscriptionState>) => {
    setState((current) => {
      const base = current ?? getDefaultSubscriptionState();
      const next: SubscriptionState = { ...base, ...patch };
      writeStored(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    const seeded = getDefaultSubscriptionState();
    writeStored(seeded);
    setState(seeded);
  }, []);

  return { state, update, reset };
}

/** Cut-off mock: Thursday 23:59 Lisboa time. Returns true if pause request
 *  must roll over to next week. */
export function isAfterWeeklyCutoff(reference: Date = new Date()): boolean {
  // Thursday = 4. After Thursday 23:59 means Friday 00:00+ or any later day
  // before next Monday delivery. Sunday/Monday morning still counts as "this
  // week is locked" because production happens Sunday evening.
  const day = reference.getDay(); // 0 = Sunday … 6 = Saturday
  if (day === 5 || day === 6) return true; // Friday or Saturday
  if (day === 0) return true; // Sunday
  if (day === 1 && reference.getHours() < 18) return true; // Monday before delivery
  return false;
}

/** Next Monday (Lisboa) after `from`. Used for "prochaine livraison" mock. */
export function nextMondayAfter(from: Date = new Date()): Date {
  const result = new Date(from.getTime());
  const day = result.getDay();
  const daysUntilMonday = day === 1 ? 7 : ((8 - day) % 7) || 7;
  result.setDate(result.getDate() + daysUntilMonday);
  result.setHours(18, 0, 0, 0);
  return result;
}

/** Add N days to an ISO date and return a new ISO date. Immutable. */
export function addDaysIso(iso: string, days: number): string {
  const date = new Date(iso);
  date.setDate(date.getDate() + days);
  return date.toISOString();
}
