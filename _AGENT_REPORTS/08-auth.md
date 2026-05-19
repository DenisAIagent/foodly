# Agent 08 — Auth

> Owner of `/auth/login`, `/auth/signup`, `/auth/verify` (3 locales) and
> `src/components/auth/*`.

## Decision (PRD §11 — Magic link vs password)

**Both, with Magic link as the default tab.**

Rationale:

- **Magic link first** — frictionless, no password to remember, fewer support
  tickets, modern. This matches Foodly's brand (calm, premium, "we'll handle it"
  rather than "fill the form"). It is also the safest path for the meal-kit
  audience that registers from mobile.
- **Email & password retained as secondary tab** because (a) some users insist
  on password managers, (b) it gives accessibility a known fallback when email
  delivery is slow or filtered, (c) it reduces lock-out risk if a magic email
  bounces.
- Tab order is `Magic link → Email & password` everywhere (login + signup).
- The signup acceptance row (CGV + privacy + optional marketing) applies to
  both tabs identically; it is rendered once below the tabbed input area.

## Deliverable

### Pages
- `src/app/[locale]/(auth)/auth/login/page.tsx`  — server component, localized
  metadata, eyebrow chip, `LoginForm` inside `AuthCard`, social-proof line.
- `src/app/[locale]/(auth)/auth/signup/page.tsx` — server component, 3-step
  indicator (Compte · Adresse · Paiement) above the card, `SignupForm` inside.
- `src/app/[locale]/(auth)/auth/verify/page.tsx` — server shell around a
  `VerifyClient` Suspense boundary (search params live on client).

### Shared components (`src/components/auth/`)
- `AuthCard.tsx` — editorial card surface. Rounded `--radius-lg`, mist border,
  `--shadow-elevated`, subtle Sport-Orange corner glow. Header/title slot,
  optional eyebrow, optional footer band on cream tint.
- `FieldError.tsx` — alert-roled inline error with `aria-live="polite"`.
- `EmailForm.tsx` — magic-link form. RHF + Zod, mail icon prefix, primary
  Sport-Orange submit, framer-motion crossfade to `MagicLinkInfo` confirmation.
- `MagicLinkInfo.tsx` — confirmation panel. Large Mail icon with pulsing halo,
  resend countdown (30 s default), change-email button, escaped email injected
  via `t.raw('...')` + `<strong>`.
- `PasswordForm.tsx` — RHF + Zod. Email + password with show/hide toggle,
  reusable for login (any non-empty pass) and signup (min 8 chars). Trailing
  slot for "forgot password" link.
- `LoginForm.tsx` — Radix Tabs wrapping `EmailForm` + `PasswordForm`,
  default tab = magic.
- `SignupForm.tsx` — Tabs (magic / password) + acceptance fieldset (Terms,
  Privacy required; marketing optional). Submit simulates 800 ms latency,
  toasts success, then `router.push({ pathname: '/auth/verify', query: { email } })`
  via the localized router from `@/i18n/routing`.
- `StepIndicator.tsx` — 3-segment progress with mono numerals, Sport-Orange
  ring on the current step, Forest fill on completed steps.
- `VerifyClient.tsx` — reads `?email=` via `useSearchParams`, 60 s resend
  countdown, "Wrong email?" back-link to `/auth/signup`, and a clearly marked
  DEV-only "Simuler la confirmation" button that routes to `/onboarding/plan`.

### i18n
- Added a full `auth` namespace to `messages/fr.json`, `messages/en.json`,
  `messages/pt.json` (titles, tab labels, placeholders, errors, consent copy,
  verify body, dev note, social proof). The `auth` key co-exists with the FAQ
  namespace that landed concurrently from agent 05.

## Quality gates

| Gate | Status |
|---|---|
| `pnpm typecheck` | clean, 0 errors |
| `pnpm lint` | clean, 0 warnings/errors |
| `pnpm build` | green; auth routes prerendered for fr/en/pt |

Auth routes from build output:

```
● /[locale]/auth/login   6.98 kB   206 kB First Load
● /[locale]/auth/signup  8.48 kB   182 kB First Load
● /[locale]/auth/verify  8.15 kB   185 kB First Load
```

## Design notes

- Card uses `--radius-lg` + `--shadow-elevated` + mist border. Single Sport
  Orange corner glow lifts it off cream without feeling decorative.
- All inputs `h-12`, `--radius-md`, leading-icon (Mail / Lock) inside.
- Primary buttons `h-14` (`size="lg"`), Sport Orange, hover translateY(-1)
  + `--shadow-glow-orange` (inherited from the `Button` primary variant).
- Magic-link confirmation crossfades from the form via Framer Motion
  `AnimatePresence` (`mode="wait"`, 250 ms easeOut). The Mail-icon halo
  is a non-decorative loop pulse, disabled automatically by the existing
  global `prefers-reduced-motion` rule (foundation’s globals.css forces
  `animation-duration: 0.01ms` for reduced-motion users).
- Step indicator is mono + minimal, deliberately not the "rounded-stepper
  on every dashboard" template look.
- Eyebrow chip on login uses Forest tint + Sport-Orange spark — small
  editorial detail, not a generic logomark.
- Consent checkboxes are custom-styled (peer + `appearance-none`), they
  carry their own focus ring and field-level error.

## Accessibility

- Each input has an explicit `Label` with `htmlFor`.
- Inline errors use `role="alert"` + `aria-live="polite"` and are wired
  with `aria-describedby` and `aria-invalid` on the field.
- Tabs use Radix primitives — full keyboard support (arrows, Home/End).
- Password toggle button has explicit `aria-label` and is keyboard reachable.
- Step indicator marks current step with `aria-current="step"`.
- Mail-icon halo and crossfades respect the reduced-motion globals
  established by the foundation.

## Notes / handoffs

- The "Forgot password?" link is a button placeholder (no route in MVP), as
  requested.
- The social-proof line below the login card is intentionally generic
  ("A community growing every week in Lisbon") — no fabricated numbers.
- DEV "Simuler la confirmation" CTA stays in verify until a real backend is
  wired — clearly badged with the warning-mono note `Mode démo —
  pas de backend connecté`.
- Real magic-link / Supabase integration plugs in by replacing
  `onSubmit` on `EmailForm`, `PasswordForm`, and `SignupForm`'s submit
  handler. The UI states (loading, confirmation, resend countdown) are
  already there.
