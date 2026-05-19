'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Cookie, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Link } from '@/i18n/routing';
import { useConsent } from './ConsentProvider';

type Locale = 'fr' | 'en' | 'pt';

interface BannerCopy {
  readonly title: string;
  readonly description: string;
  readonly accept: string;
  readonly reject: string;
  readonly customize: string;
  readonly learnMore: string;
  readonly sheetTitle: string;
  readonly sheetDescription: string;
  readonly necessaryTitle: string;
  readonly necessaryDesc: string;
  readonly analyticsTitle: string;
  readonly analyticsDesc: string;
  readonly marketingTitle: string;
  readonly marketingDesc: string;
  readonly save: string;
  readonly alwaysOn: string;
}

const COPY: Record<Locale, BannerCopy> = {
  fr: {
    title: 'Tes cookies, ton choix',
    description:
      'On utilise des cookies pour faire tourner le site, mesurer l’audience et améliorer Foodly. Tu décides — Plausible (anonyme) reste actif, le reste attend ton OK.',
    accept: 'Tout accepter',
    reject: 'Tout refuser',
    customize: 'Personnaliser',
    learnMore: 'Politique cookies',
    sheetTitle: 'Préférences de cookies',
    sheetDescription:
      'Choisis ce que tu acceptes. Tu peux changer d’avis à tout moment depuis le footer.',
    necessaryTitle: 'Nécessaires',
    necessaryDesc:
      'Indispensables au fonctionnement du site (authentification, panier, sécurité). Toujours actifs.',
    analyticsTitle: 'Analytics',
    analyticsDesc:
      'Nous aide à comprendre comment tu utilises Foodly pour améliorer l’expérience. PostHog avec données anonymisées.',
    marketingTitle: 'Marketing',
    marketingDesc:
      'Mesure l’efficacité de nos campagnes et permet du retargeting. Aucun pixel actif sans ton accord.',
    save: 'Enregistrer mes choix',
    alwaysOn: 'Toujours actif',
  },
  en: {
    title: 'Your cookies, your call',
    description:
      'We use cookies to run the site, measure audience, and improve Foodly. You choose — Plausible (anonymous) is always on, the rest waits for your OK.',
    accept: 'Accept all',
    reject: 'Reject all',
    customize: 'Customize',
    learnMore: 'Cookie policy',
    sheetTitle: 'Cookie preferences',
    sheetDescription:
      'Pick what you’re comfortable with. You can change your mind anytime from the footer.',
    necessaryTitle: 'Necessary',
    necessaryDesc:
      'Required for the site to work (authentication, cart, security). Always on.',
    analyticsTitle: 'Analytics',
    analyticsDesc:
      'Helps us understand how you use Foodly so we can improve. PostHog with anonymized data.',
    marketingTitle: 'Marketing',
    marketingDesc:
      'Measures campaign performance and enables retargeting. No pixels run without your consent.',
    save: 'Save my choices',
    alwaysOn: 'Always on',
  },
  pt: {
    title: 'Os teus cookies, a tua decisão',
    description:
      'Usamos cookies para o site funcionar, medir audiência e melhorar a Foodly. Tu decides — o Plausible (anónimo) fica ativo, o resto espera o teu OK.',
    accept: 'Aceitar tudo',
    reject: 'Rejeitar tudo',
    customize: 'Personalizar',
    learnMore: 'Política de cookies',
    sheetTitle: 'Preferências de cookies',
    sheetDescription:
      'Escolhe o que aceitas. Podes mudar de ideias a qualquer momento no rodapé.',
    necessaryTitle: 'Necessários',
    necessaryDesc:
      'Indispensáveis para o funcionamento (autenticação, carrinho, segurança). Sempre ativos.',
    analyticsTitle: 'Analytics',
    analyticsDesc:
      'Ajuda-nos a perceber como usas a Foodly para melhorar. PostHog com dados anonimizados.',
    marketingTitle: 'Marketing',
    marketingDesc:
      'Mede campanhas e permite retargeting. Nenhum pixel ativo sem o teu consentimento.',
    save: 'Guardar escolhas',
    alwaysOn: 'Sempre ativo',
  },
};

function isLocale(value: string): value is Locale {
  return value === 'fr' || value === 'en' || value === 'pt';
}

/**
 * Bottom-anchored, mobile-first cookie banner. Renders only after hydration
 * and only when the user hasn't made a choice yet. The customization sheet
 * can also be reopened later via `CookieSettingsTrigger`.
 */
export function CookieBanner() {
  const {
    status,
    consent,
    hydrated,
    settingsOpen,
    acceptAll,
    rejectAll,
    save,
    openSettings,
    closeSettings,
  } = useConsent();

  const rawLocale = useLocale();
  const locale: Locale = isLocale(rawLocale) ? rawLocale : 'fr';
  const copy = COPY[locale];

  const [draftAnalytics, setDraftAnalytics] = useState(consent.analytics);
  const [draftMarketing, setDraftMarketing] = useState(consent.marketing);

  // Keep the sheet toggles in sync if consent changes externally.
  useEffect(() => {
    setDraftAnalytics(consent.analytics);
    setDraftMarketing(consent.marketing);
  }, [consent.analytics, consent.marketing, settingsOpen]);

  if (!hydrated) return null;

  const isPending = status === 'pending';
  const showBanner = isPending && !settingsOpen;

  return (
    <>
      {showBanner ? (
        <div
          role="region"
          aria-label={copy.sheetTitle}
          className="motion-reduce:animate-none animate-in fade-in slide-in-from-bottom-4 duration-500 ease-[var(--ease-out-expo)] fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-[440px]"
        >
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-cream)] p-5 shadow-[var(--shadow-elevated)] sm:p-6">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-sport-orange)]/[0.12] text-[color:var(--color-sport-orange)]"
              >
                <Cookie className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-[family-name:var(--font-display)] text-[1.0625rem] font-semibold leading-tight text-[color:var(--color-espresso)]">
                  {copy.title}
                </h2>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-[color:var(--color-stone)]">
                  {copy.description}{' '}
                  <Link
                    href="/legal/cookies"
                    className="text-[color:var(--color-forest)] underline underline-offset-2 transition-colors hover:text-[color:var(--color-forest-deep)]"
                  >
                    {copy.learnMore}
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={rejectAll}
                className="text-[color:var(--color-stone)] hover:text-[color:var(--color-espresso)]"
              >
                {copy.reject}
              </Button>
              <Button variant="outline" size="sm" onClick={openSettings}>
                {copy.customize}
              </Button>
              <Button variant="primary" size="sm" onClick={acceptAll}>
                {copy.accept}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <Sheet
        open={settingsOpen}
        onOpenChange={(open) => (open ? openSettings() : closeSettings())}
      >
        <SheetContent
          side="right"
          className="flex w-full flex-col gap-0 sm:max-w-md"
        >
          <SheetHeader className="pr-8">
            <div className="flex items-center gap-2 text-[color:var(--color-forest)]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em]">
                RGPD · Lei 41/2004
              </span>
            </div>
            <SheetTitle className="font-[family-name:var(--font-display)] text-[1.5rem] leading-tight">
              {copy.sheetTitle}
            </SheetTitle>
            <SheetDescription>{copy.sheetDescription}</SheetDescription>
          </SheetHeader>

          <div className="mt-6 flex flex-1 flex-col gap-3 overflow-y-auto">
            <ConsentRow
              title={copy.necessaryTitle}
              description={copy.necessaryDesc}
              checked
              disabled
              badgeLabel={copy.alwaysOn}
              onChange={() => {}}
            />
            <ConsentRow
              title={copy.analyticsTitle}
              description={copy.analyticsDesc}
              checked={draftAnalytics}
              onChange={setDraftAnalytics}
            />
            <ConsentRow
              title={copy.marketingTitle}
              description={copy.marketingDesc}
              checked={draftMarketing}
              onChange={setDraftMarketing}
            />
          </div>

          <SheetFooter className="mt-6 flex-row items-center justify-between gap-2 border-t border-[color:var(--color-forest)]/10 pt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={rejectAll}
              className="text-[color:var(--color-stone)] hover:text-[color:var(--color-espresso)]"
            >
              {copy.reject}
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() =>
                save({ analytics: draftAnalytics, marketing: draftMarketing })
              }
            >
              {copy.save}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}

interface ConsentRowProps {
  title: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  badgeLabel?: string;
}

function ConsentRow({
  title,
  description,
  checked,
  onChange,
  disabled = false,
  badgeLabel,
}: ConsentRowProps) {
  return (
    <div className="rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/10 bg-white/40 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-[0.9375rem] font-semibold text-[color:var(--color-espresso)]">
              {title}
            </h3>
            {badgeLabel ? (
              <span className="rounded-full bg-[color:var(--color-forest)]/[0.08] px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-[color:var(--color-forest)]">
                {badgeLabel}
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-[color:var(--color-stone)]">
            {description}
          </p>
        </div>

        <ConsentToggle
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          label={title}
        />
      </div>
    </div>
  );
}

interface ConsentToggleProps {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange: (next: boolean) => void;
}

function ConsentToggle({
  checked,
  disabled = false,
  label,
  onChange,
}: ConsentToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={[
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full',
        'transition-colors duration-200 ease-[var(--ease-out-expo)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
        checked
          ? 'bg-[color:var(--color-sport-orange)]'
          : 'bg-[color:var(--color-forest)]/15',
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
      ].join(' ')}
    >
      <span
        aria-hidden="true"
        className={[
          'inline-block h-5 w-5 transform rounded-full bg-white shadow-sm',
          'transition-transform duration-200 ease-[var(--ease-out-expo)]',
          checked ? 'translate-x-[1.375rem]' : 'translate-x-0.5',
        ].join(' ')}
      />
    </button>
  );
}
