'use client';

/**
 * Day-mode controller for the menu-selection page.
 *
 * - Reads `?mode=preview|open|locked|consuming` from the URL on mount.
 * - Defaults to `'open'`.
 * - Exposes `setMode` for the dev debug switch.
 *
 * Owned by Agent 10.
 */

import { useEffect, useState } from 'react';

export type DayMode = 'preview' | 'open' | 'locked' | 'consuming';

const VALID_MODES: readonly DayMode[] = ['preview', 'open', 'locked', 'consuming'];

function parseMode(value: string | null): DayMode | null {
  if (!value) return null;
  return (VALID_MODES as readonly string[]).includes(value) ? (value as DayMode) : null;
}

export interface DayModeApi {
  readonly mode: DayMode;
  readonly setMode: (next: DayMode) => void;
  readonly debug: boolean;
}

export function useDayMode(): DayModeApi {
  const [mode, setMode] = useState<DayMode>('open');
  const [debug, setDebug] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = parseMode(params.get('mode'));
    if (fromUrl) setMode(fromUrl);
    setDebug(params.get('debug') === '1');
  }, []);

  return { mode, setMode, debug };
}
