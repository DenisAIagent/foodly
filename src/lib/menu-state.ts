'use client';

/**
 * Menu selection client store.
 *
 * Owned by Agent 10 (dashboard + menu selection).
 *
 * - Pure React state (`useState`) + localStorage sync via `useEffect`.
 * - No backend, no extra dependency (no zustand, no jotai).
 * - Optimistic local updates. Reads `localStorage.foodly_menu_selection`
 *   on mount and writes on every change.
 *
 * The selection is an immutable array of dish ids (capped at MAX_SELECTION).
 */

import { useCallback, useEffect, useState } from 'react';

export const MAX_SELECTION = 10;
const STORAGE_KEY = 'foodly_menu_selection';

interface StoredSelection {
  readonly ids: readonly string[];
  readonly updatedAt: string;
}

function readFromStorage(): readonly string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      'ids' in parsed &&
      Array.isArray((parsed as StoredSelection).ids)
    ) {
      return (parsed as StoredSelection).ids.filter(
        (id): id is string => typeof id === 'string',
      );
    }
    return [];
  } catch {
    return [];
  }
}

function writeToStorage(ids: readonly string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: StoredSelection = {
      ids,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* localStorage may be unavailable (private mode, quota); ignore. */
  }
}

export interface MenuSelectionApi {
  readonly selectedIds: readonly string[];
  readonly count: number;
  readonly isFull: boolean;
  readonly remaining: number;
  readonly hydrated: boolean;
  readonly has: (id: string) => boolean;
  readonly add: (id: string) => boolean;
  readonly remove: (id: string) => void;
  readonly toggle: (id: string) => boolean;
  readonly clear: () => void;
}

/**
 * Local selection hook. Returns a stable API regardless of SSR.
 * Before hydration `hydrated` is false and `selectedIds` is empty — render
 * skeletons / placeholders during that micro-window.
 */
export function useMenuSelection(): MenuSelectionApi {
  const [selectedIds, setSelectedIds] = useState<readonly string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSelectedIds(readFromStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeToStorage(selectedIds);
  }, [selectedIds, hydrated]);

  const has = useCallback(
    (id: string): boolean => selectedIds.includes(id),
    [selectedIds],
  );

  const add = useCallback(
    (id: string): boolean => {
      if (selectedIds.includes(id)) return false;
      if (selectedIds.length >= MAX_SELECTION) return false;
      setSelectedIds((current) => [...current, id]);
      return true;
    },
    [selectedIds],
  );

  const remove = useCallback((id: string): void => {
    setSelectedIds((current) => current.filter((existing) => existing !== id));
  }, []);

  const toggle = useCallback(
    (id: string): boolean => {
      if (selectedIds.includes(id)) {
        setSelectedIds((current) => current.filter((existing) => existing !== id));
        return false;
      }
      if (selectedIds.length >= MAX_SELECTION) return false;
      setSelectedIds((current) => [...current, id]);
      return true;
    },
    [selectedIds],
  );

  const clear = useCallback((): void => {
    setSelectedIds([]);
  }, []);

  return {
    selectedIds,
    count: selectedIds.length,
    isFull: selectedIds.length >= MAX_SELECTION,
    remaining: Math.max(0, MAX_SELECTION - selectedIds.length),
    hydrated,
    has,
    add,
    remove,
    toggle,
    clear,
  };
}
