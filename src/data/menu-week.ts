/**
 * Week-of-the-menu metadata + per-dish inventory overlay.
 *
 * Owned by Agent 10 (dashboard + menu selection).
 * This file SUPPLEMENTS Agent 3's `sample-dishes.ts` (which is read-only here).
 * It adds:
 *   - the dates for the current week (range, cut-off, delivery)
 *   - the soft "inventory" overlay: a small set of sold-out dish ids
 *
 * If `sample-dishes.ts` is ever removed, this file can be extended to embed a
 * standalone dish set. As of now, Agent 3's file exists and provides 16 dishes.
 */

/** Dish ids that are sold out for the current planning week. */
export const SOLD_OUT_DISH_IDS: readonly string[] = ['salmon-poke', 'mushroom-risotto'];

export interface WeekWindow {
  /** First day of the menu week (Monday delivery). */
  readonly start: Date;
  /** Last day of the menu week (Sunday). */
  readonly end: Date;
  /** Cut-off moment for selection (Thursday 23:59 of the week before). */
  readonly cutoff: Date;
  /** Scheduled delivery window start (Monday 18:00 local). */
  readonly delivery: Date;
}

/**
 * Stable demo week (so the page reads the same in screenshots / SSR / CSR).
 * Replace with a real backend value when the menu publishing service ships.
 */
export const CURRENT_WEEK: WeekWindow = {
  start: new Date('2026-05-25T00:00:00+01:00'),
  end: new Date('2026-05-31T23:59:59+01:00'),
  cutoff: new Date('2026-05-21T23:59:59+01:00'),
  delivery: new Date('2026-05-25T18:00:00+01:00'),
} as const;

/** Helper: thursday at 00:00 of the menu-publication week (preview countdown). */
export const NEXT_THURSDAY_DROP: Date = new Date('2026-05-21T00:00:00+01:00');
