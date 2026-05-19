'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import {
  ACCEPT_ALL_CONSENT,
  DEFAULT_CONSENT,
  REJECT_ALL_CONSENT,
  buildPersistedConsent,
  readPersistedConsent,
  writePersistedConsent,
  type ConsentState,
  type ConsentStatus,
} from '@/lib/consent-state';

interface ConsentContextValue {
  /** 'pending' until the user makes a first choice. */
  status: ConsentStatus;
  /** Current consent flags. */
  consent: ConsentState;
  /** Whether hydration has run — used by banner to avoid flash on SSR. */
  hydrated: boolean;
  /** Whether the user has opened the "Personnaliser" sheet. */
  settingsOpen: boolean;
  /** Accept all categories. */
  acceptAll: () => void;
  /** Reject everything except `necessary`. */
  rejectAll: () => void;
  /** Save a custom selection. */
  save: (next: Pick<ConsentState, 'analytics' | 'marketing'>) => void;
  /** Open / close the customization sheet. */
  openSettings: () => void;
  closeSettings: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

const CONSENT_EVENT = 'foodly:consent-change';

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ConsentStatus>('pending');
  const [consent, setConsent] = useState<ConsentState>(DEFAULT_CONSENT);
  const [hydrated, setHydrated] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const broadcasting = useRef(false);

  // Hydrate from localStorage / cookie on mount.
  useEffect(() => {
    const persisted = readPersistedConsent();
    if (persisted) {
      setStatus(persisted.status);
      setConsent(persisted.consent);
    }
    setHydrated(true);
  }, []);

  // Cross-tab sync via storage event.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== 'foodly_consent') return;
      const persisted = readPersistedConsent();
      if (persisted) {
        setStatus(persisted.status);
        setConsent(persisted.consent);
      }
    }

    function onCustomEvent() {
      if (broadcasting.current) return;
      const persisted = readPersistedConsent();
      if (persisted) {
        setStatus(persisted.status);
        setConsent(persisted.consent);
      }
    }

    window.addEventListener('storage', onStorage);
    window.addEventListener(CONSENT_EVENT, onCustomEvent);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(CONSENT_EVENT, onCustomEvent);
    };
  }, []);

  const commit = useCallback((nextStatus: ConsentStatus, next: ConsentState) => {
    const persisted = buildPersistedConsent(nextStatus, next);
    writePersistedConsent(persisted);
    setStatus(nextStatus);
    setConsent(next);
    broadcasting.current = true;
    try {
      window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
    } finally {
      broadcasting.current = false;
    }
  }, []);

  const acceptAll = useCallback(() => {
    commit('granted', ACCEPT_ALL_CONSENT);
    setSettingsOpen(false);
  }, [commit]);

  const rejectAll = useCallback(() => {
    commit('denied', REJECT_ALL_CONSENT);
    setSettingsOpen(false);
  }, [commit]);

  const save = useCallback(
    (next: Pick<ConsentState, 'analytics' | 'marketing'>) => {
      const merged: ConsentState = {
        necessary: true,
        analytics: next.analytics,
        marketing: next.marketing,
      };
      const allOn = merged.analytics && merged.marketing;
      const allOff = !merged.analytics && !merged.marketing;
      const nextStatus: ConsentStatus = allOn
        ? 'granted'
        : allOff
          ? 'denied'
          : 'custom';
      commit(nextStatus, merged);
      setSettingsOpen(false);
    },
    [commit],
  );

  const openSettings = useCallback(() => setSettingsOpen(true), []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      status,
      consent,
      hydrated,
      settingsOpen,
      acceptAll,
      rejectAll,
      save,
      openSettings,
      closeSettings,
    }),
    [status, consent, hydrated, settingsOpen, acceptAll, rejectAll, save, openSettings, closeSettings],
  );

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    // Safe fallback for components that may render outside the provider
    // (e.g., the cookie settings trigger in a static footer during SSR).
    return {
      status: 'pending',
      consent: DEFAULT_CONSENT,
      hydrated: false,
      settingsOpen: false,
      acceptAll: () => {},
      rejectAll: () => {},
      save: () => {},
      openSettings: () => {},
      closeSettings: () => {},
    };
  }
  return ctx;
}
