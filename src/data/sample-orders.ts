/**
 * Sample weekly orders used by /app/order and /app/history (PRD §7.11 & §7.12).
 *
 * Twelve entries spread between May 2024 and May 2026.
 * Mostly delivered, two paused, one cancelled. Read-only.
 *
 * Mini thumbnails are public Unsplash assets (already allowlisted in
 * `next.config.ts`). Image URLs reuse the same Unsplash hosts as the dish
 * catalogue so they pass Next/Image optimisation without extra config.
 */

import { SAMPLE_DISHES } from './sample-dishes';

export type SampleOrderStatus = 'delivered' | 'cancelled' | 'paused';

export interface SampleOrder {
  readonly id: string;
  readonly weekStart: string; // ISO date, Monday
  readonly weekEnd: string; // ISO date, Sunday
  readonly status: SampleOrderStatus;
  readonly total: number; // EUR, two decimals
  readonly dishIds: readonly string[]; // exactly 10
  readonly thumbnails: readonly string[]; // exactly 4 mini Unsplash URLs
}

const buildThumb = (id: string): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=180&q=70`;

// 12 dish-id roster snapshots — each `pick10` is shape-stable and uses
// real ids from SAMPLE_DISHES so the order detail can render full meta.
const DISH_IDS: readonly string[] = SAMPLE_DISHES.map((dish) => dish.id);

const pick10 = (offset: number): readonly string[] => {
  const result: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const idx = (offset + i) % DISH_IDS.length;
    const id = DISH_IDS[idx];
    if (id) result.push(id);
  }
  return result;
};

export const SAMPLE_ORDERS: readonly SampleOrder[] = [
  {
    id: 'order-2026-21',
    weekStart: '2026-05-18',
    weekEnd: '2026-05-24',
    status: 'delivered',
    total: 119.0,
    dishIds: pick10(0),
    thumbnails: [
      buildThumb('1467003909585-2f8a72700288'),
      buildThumb('1565557623262-b51c2513a641'),
      buildThumb('1512621776951-a57141f2eefd'),
      buildThumb('1546069901-ba9599a7e63c'),
    ],
  },
  {
    id: 'order-2026-20',
    weekStart: '2026-05-11',
    weekEnd: '2026-05-17',
    status: 'delivered',
    total: 119.0,
    dishIds: pick10(2),
    thumbnails: [
      buildThumb('1512621776951-a57141f2eefd'),
      buildThumb('1565299624946-b28f40a0ae38'),
      buildThumb('1485921325833-c519f76c4927'),
      buildThumb('1582878826629-29b7ad1cdc43'),
    ],
  },
  {
    id: 'order-2026-19',
    weekStart: '2026-05-04',
    weekEnd: '2026-05-10',
    status: 'delivered',
    total: 119.0,
    dishIds: pick10(4),
    thumbnails: [
      buildThumb('1540420773420-3366772f4999'),
      buildThumb('1604908176997-125f25cc6f3d'),
      buildThumb('1631898039964-5cc8c8af3947'),
      buildThumb('1559847844-5315695dadae'),
    ],
  },
  {
    id: 'order-2026-18',
    weekStart: '2026-04-27',
    weekEnd: '2026-05-03',
    status: 'paused',
    total: 0,
    dishIds: pick10(6),
    thumbnails: [
      buildThumb('1572441713132-51c75654db73'),
      buildThumb('1540713304937-18ee0c92aada'),
      buildThumb('1569058242253-92a9c755a0ec'),
      buildThumb('1563379091339-03b21ab4a4f8'),
    ],
  },
  {
    id: 'order-2026-17',
    weekStart: '2026-04-20',
    weekEnd: '2026-04-26',
    status: 'delivered',
    total: 109.0,
    dishIds: pick10(7),
    thumbnails: [
      buildThumb('1546069901-ba9599a7e63c'),
      buildThumb('1565299624946-b28f40a0ae38'),
      buildThumb('1476124369491-e7addf5db371'),
      buildThumb('1540713304937-18ee0c92aada'),
    ],
  },
  {
    id: 'order-2026-12',
    weekStart: '2026-03-16',
    weekEnd: '2026-03-22',
    status: 'cancelled',
    total: 0,
    dishIds: pick10(8),
    thumbnails: [
      buildThumb('1565557623262-b51c2513a641'),
      buildThumb('1572441713132-51c75654db73'),
      buildThumb('1485921325833-c519f76c4927'),
      buildThumb('1467003909585-2f8a72700288'),
    ],
  },
  {
    id: 'order-2025-44',
    weekStart: '2025-10-27',
    weekEnd: '2025-11-02',
    status: 'delivered',
    total: 119.0,
    dishIds: pick10(1),
    thumbnails: [
      buildThumb('1604908176997-125f25cc6f3d'),
      buildThumb('1559847844-5315695dadae'),
      buildThumb('1512621776951-a57141f2eefd'),
      buildThumb('1565299624946-b28f40a0ae38'),
    ],
  },
  {
    id: 'order-2025-30',
    weekStart: '2025-07-21',
    weekEnd: '2025-07-27',
    status: 'delivered',
    total: 119.0,
    dishIds: pick10(3),
    thumbnails: [
      buildThumb('1540420773420-3366772f4999'),
      buildThumb('1569058242253-92a9c755a0ec'),
      buildThumb('1631898039964-5cc8c8af3947'),
      buildThumb('1582878826629-29b7ad1cdc43'),
    ],
  },
  {
    id: 'order-2025-15',
    weekStart: '2025-04-07',
    weekEnd: '2025-04-13',
    status: 'paused',
    total: 0,
    dishIds: pick10(5),
    thumbnails: [
      buildThumb('1485921325833-c519f76c4927'),
      buildThumb('1540713304937-18ee0c92aada'),
      buildThumb('1567620905732-2d1ec7ab7445'),
      buildThumb('1476124369491-e7addf5db371'),
    ],
  },
  {
    id: 'order-2025-02',
    weekStart: '2025-01-06',
    weekEnd: '2025-01-12',
    status: 'delivered',
    total: 99.0,
    dishIds: pick10(9),
    thumbnails: [
      buildThumb('1563379091339-03b21ab4a4f8'),
      buildThumb('1572441713132-51c75654db73'),
      buildThumb('1467003909585-2f8a72700288'),
      buildThumb('1569058242253-92a9c755a0ec'),
    ],
  },
  {
    id: 'order-2024-42',
    weekStart: '2024-10-14',
    weekEnd: '2024-10-20',
    status: 'delivered',
    total: 99.0,
    dishIds: pick10(10),
    thumbnails: [
      buildThumb('1604908176997-125f25cc6f3d'),
      buildThumb('1559847844-5315695dadae'),
      buildThumb('1565557623262-b51c2513a641'),
      buildThumb('1485921325833-c519f76c4927'),
    ],
  },
  {
    id: 'order-2024-20',
    weekStart: '2024-05-13',
    weekEnd: '2024-05-19',
    status: 'delivered',
    total: 99.0,
    dishIds: pick10(11),
    thumbnails: [
      buildThumb('1512621776951-a57141f2eefd'),
      buildThumb('1540420773420-3366772f4999'),
      buildThumb('1476124369491-e7addf5db371'),
      buildThumb('1631898039964-5cc8c8af3947'),
    ],
  },
] as const;

export function getOrderById(id: string): SampleOrder | undefined {
  return SAMPLE_ORDERS.find((order) => order.id === id);
}

export function listOrderYears(): readonly number[] {
  const years = new Set<number>();
  for (const order of SAMPLE_ORDERS) {
    const year = Number.parseInt(order.weekStart.slice(0, 4), 10);
    if (!Number.isNaN(year)) years.add(year);
  }
  return Array.from(years).sort((a, b) => b - a);
}
