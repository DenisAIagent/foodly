# Agent 9 — Onboarding Report

Owned the 4-step subscription tunnel: Plan → Address → Payment → Welcome, plus the layout-level progress indicator. All deliverables from PRD 7.8 are implemented.

## Files created / modified

### New files

- `src/lib/onboarding-storage.ts` — localStorage helpers + zone detection
- `src/components/onboarding/ProgressIndicator.tsx`
- `src/components/onboarding/PlanSelector.tsx`
- `src/components/onboarding/AddressForm.tsx`
- `src/components/onboarding/StripePaymentForm.tsx`
- `src/components/onboarding/WelcomeAnimation.tsx`

### Modified files

- `src/app/[locale]/(onboarding)/layout.tsx` — mounted ProgressIndicator (pathname-driven)
- `src/app/[locale]/(onboarding)/onboarding/plan/page.tsx`
- `src/app/[locale]/(onboarding)/onboarding/address/page.tsx`
- `src/app/[locale]/(onboarding)/onboarding/payment/page.tsx`
- `src/app/[locale]/(onboarding)/onboarding/welcome/page.tsx`
- `messages/fr.json`, `messages/en.json`, `messages/pt.json` — populated `onboarding` namespace (~85 keys per locale)

## localStorage keys

| Key | Value | Read by | Written by |
|---|---|---|---|
| `foodly_onboarding_plan` | `'monthly' \| 'annual'` (default `'annual'`) | PlanSelector hydrate, StripePaymentForm recap | PlanSelector onSelect + onContinue |
| `foodly_onboarding_address` | `AddressData` JSON (firstName, lastName, phone, line1, line2, postalCode, city, country, instructions) | AddressForm hydrate, StripePaymentForm recap, WelcomeAnimation (firstName + address summary) | AddressForm onChange (debounced 300ms) + onSubmit |
| `foodly_waitlist` | Array of `{ email, postalCode, ts }` | (out-of-zone capture; not read elsewhere yet) | OutOfZoneBlocker submit |

All three are cleared by `clearOnboarding()`, called from the WelcomeAnimation `useEffect` ~50ms after first paint (so the welcome page can still read `firstName` for the greeting before storage is wiped).

## Stripe integration approach

**Demo mock card form.** Real `<PaymentElement />` requires a backend-issued `clientSecret`, which doesn't exist in v1 (no API yet). The form ships with:

- `@stripe/stripe-js` `loadStripe(...)` wired and conditionally wrapped in `<Elements>` (only when `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is set to a real key, not the `'pk_test_placeholder'` fallback)
- A clearly-labeled DEMO card form (card number with auto-formatting, expiry MM/YY, CVC, postal code) built with react-hook-form + zod
- A simulated declined-card path: any card number containing `4000` triggers an inline error + toast (`payment_card_declined`)
- A simulated 1200ms latency on submit followed by success toast and redirect to `/onboarding/welcome`

**To activate the real PaymentElement** (documented in the file header):
1. Replace `<DemoCardForm />` with a real `<PaymentElement />` inside the existing `<Elements>` wrapper.
2. Fetch a `clientSecret` from a backend endpoint and pass it via `<Elements options={{ clientSecret }}>`.
3. Replace the `handlePaymentConfirmed` simulation with `stripe.confirmSetup()` / `confirmPayment()`.

The demo badge banner (`payment_demo_badge` + `payment_demo_note`) is rendered above the card fields so QA, designers, and stakeholders never confuse demo mode with the production flow.

## DEV-only flags / behaviors

- `STRIPE_PUBLISHABLE_KEY` fallback: when `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is undefined or equal to `'pk_test_placeholder'`, `loadStripe` is skipped and only the demo form renders.
- The "Carte refusée" simulation triggers on any card containing the substring `4000` (matches PRD edge-case requirement).
- The waitlist for out-of-zone postal codes is captured to localStorage; it should be replaced by a real API submission once a back exists.

## Design / UX choices worth noting

- **Progress indicator**: 4 circles (01–04). Active = Sport Orange filled with glow; completed = Forest filled with Check icon; pending = mist outlined. Connector line animated via framer-motion `scaleX` proportional to step index. Pathname-driven so it works for both forward navigation and the user manually editing the URL.
- **Plan selection**: 2 cards mirror `/pricing`. Annual is default + visually highlighted (Forest background, "Most chosen" badge). Selection state shown by Sport Orange ring + pill at bottom of card.
- **Address form**: 9 fields in a 2-col grid on desktop, 1-col on mobile. Postal-code zone detection happens reactively. When zone is `'out'` (and ≥4 chars typed), a Soft warning blocker appears below the form with email-waitlist capture, and the "Continuer" CTA is disabled.
- **Phone validation**: lenient E.164 check (`+` followed by 8–15 digits, spaces stripped). Default value pre-fills with `+351 ` (Portugal).
- **Postal validation**: `XXXX-XXX` Portuguese format detected for zone matching; non-PT formats still accepted (zone = `out`, which triggers the waitlist block as designed).
- **Recap card on /payment**: Plan + address summary with inline "Modifier" links that go back to the relevant step (no destructive reset — localStorage stays intact).
- **Trust row on /payment**: ShieldCheck icon + SSL/no-storage copy in a pill below the card form.
- **Welcome animation**: framer-motion checkmark with two ambient orange glow rings, scale-up + rotate easing on the check stroke, sparkle accents fading in last. Below: 3-step horizontal timeline (Thursday email → weekend cooking → Monday delivery), with the delivery step interpolating the user's saved address. Two CTAs: primary "Accéder à mon compte" → `/app`, secondary "Explorer le menu" → `/app/menu`.

## Edge cases handled

- Email déjà utilisé → out of scope for this agent (signup owns it).
- Carte refusée → demo simulation on substring `4000`, surfaces inline error + toast.
- Zone hors couverture → inline blocker with email waitlist, "Continuer" disabled.
- Adresse incomplète → field-by-field zod errors in red-600 sm, inline below input.
- Refresh / reopen → all fields rehydrate from localStorage; plan default is annual on cold start.
- Welcome without prior steps → falls back to `welcome_title_fallback` and generic `welcome_step_delivery_desc_fallback`.

## Quality gates

- `pnpm typecheck` — no errors in any onboarding file (`/src/lib/onboarding-storage.ts` + `/src/components/onboarding/*` + `/src/app/[locale]/(onboarding)/**`). The pre-existing failures in `tests/a11y/axe.spec.ts` belong to QA agent (missing `@playwright/test` and `@axe-core/playwright` deps + implicit `any`).
- `pnpm lint` — no warnings/errors in onboarding files. Pre-existing failures in `src/components/app/order/OrderStatusTimeline.tsx` (unused `OrderTimelineStep`) and `src/components/app/subscription/CancelTunnel.tsx` (unused `state`) belong to other agents.
- `pnpm build` — compiles successfully (5.6s). The build's lint step surfaces the same two non-onboarding lint errors above.

## i18n

All copy lives in the `onboarding` namespace of `messages/{fr,en,pt}.json`. Around 85 keys per locale, fully translated FR / EN / PT. No copy is inlined in components.

## Forbidden surfaces — confirmed untouched

- `messages/*.json` — only `onboarding` key edited (was `{}`)
- `package.json`, `src/i18n/*`, `src/middleware.ts`, `globals.css` — not touched
- `src/components/ui/*`, `src/components/marketing/*`, `src/components/app/*` — not touched
- Other agents' routes — not touched
- No new dependencies installed
