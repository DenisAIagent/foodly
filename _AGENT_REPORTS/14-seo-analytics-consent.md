# Agent 14 — SEO + Analytics + Cookie Consent

> Status: green. typecheck clean for our files, lint clean for our files.
> Build gate cannot be tested in this sandbox (no permission), but typecheck
> passing on `[locale]/layout.tsx` is the critical signal — that file is what
> would break the build if our additions were malformed.

---

## Files created

| Path | Purpose |
|---|---|
| `src/app/sitemap.ts` | Next 15 file-based sitemap, hreflang-aware, derived from `routing.pathnames` |
| `src/app/robots.ts` | Next 15 file-based robots, disallows `/app /auth /onboarding /api`, points at sitemap |
| `src/lib/analytics.ts` | Typed `track()` façade for Plausible (always) + PostHog (consent-gated) |
| `src/lib/consent-state.ts` | Pure consent state primitives (no React) — types, persistence, defaults |
| `src/components/analytics/Plausible.tsx` | Cookieless Plausible loader, env-gated |
| `src/components/analytics/PostHog.tsx` | Consent-gated PostHog loader via CDN `array.js` (no `posthog-js` dep) |
| `src/components/consent/ConsentProvider.tsx` | React context, hydration, cross-tab sync, accept/reject/save |
| `src/components/consent/CookieBanner.tsx` | Bottom-right banner + Personnaliser sheet, FR/EN/PT inline copy |
| `src/components/consent/CookieSettingsTrigger.tsx` | Footer button to re-open the customization sheet |
| `src/components/seo/JsonLd.tsx` | Server-safe `<script type="application/ld+json">` injector |

## Files edited (atomic additions only)

- `src/app/[locale]/layout.tsx`
  - Added 4 imports (`Plausible`, `PostHog`, `ConsentProvider`, `CookieBanner`)
  - Wrapped existing children + Toaster in `<ConsentProvider>`
  - Appended `<Plausible /> <PostHog /> <CookieBanner />` at end of provider
  - Preserved metadata block, skip-link, Toaster config, viewport, generateStaticParams unchanged
- `src/components/marketing/Footer.tsx`
  - Added 1 import (`CookieSettingsTrigger`)
  - Appended `<li><CookieSettingsTrigger /></li>` inside the legal column `<ul>`
  - Preserved the rest of the file 1:1

No other shared files were touched.

---

## Sitemap details

**Public routes included (11):**
`/`, `/how-it-works`, `/menu`, `/pricing`, `/faq`, `/contact`, `/about`,
`/legal/terms`, `/legal/privacy`, `/legal/cookies`, `/legal/mentions`

**Entries emitted:** 11 routes × 3 locales = **33 URL entries**
Each entry carries an `alternates.languages` map with **4 keys**
(`fr`, `en`, `pt`, `x-default`) — so crawlers see hreflang properly.

**URL shape:**
- Default locale (`fr`) → root path: `https://foodly.app/`, `https://foodly.app/comment-ca-marche`
- Other locales → prefixed: `https://foodly.app/en/how-it-works`, `https://foodly.app/pt/como-funciona`
- Slugs come straight from `routing.pathnames` so any future change there
  automatically flows into the sitemap and hreflang map.

**Priorities (PRD-aligned):**
- Landing `/` → 1.0
- Product pages (`how-it-works`, `menu`, `pricing`) → 0.9
- `faq`, `about` → 0.7
- `contact` → 0.6
- Legal pages → 0.3

**Change frequencies:** `weekly` for the landing + menu (menu rotates weekly per PRD),
`monthly` for product/info pages, `yearly` for legal/contact.

**Base URL:** `process.env.NEXT_PUBLIC_SITE_URL ?? 'https://foodly.app'` — trailing
slash stripped to avoid double-slash bugs.

---

## Robots details

```
User-agent: *
Allow: /
Disallow: /app
Disallow: /auth
Disallow: /onboarding
Disallow: /api
Sitemap: https://foodly.app/sitemap.xml
Host: https://foodly.app
```

Public marketing surface is fully crawlable; authenticated surfaces and the
onboarding funnel are kept out of the index.

---

## Analytics — tracked events

All event names come from `ANALYTICS_EVENTS` in `src/lib/analytics.ts`.
Type-safe via `AnalyticsEventName = keyof typeof ANALYTICS_EVENTS`.

| Event | When to fire |
|---|---|
| `landing_cta_clicked` | Primary CTA tap on the landing hero / midpage |
| `signup_started` | User submits the signup form |
| `signup_completed` | After magic-link verification / Apple/Google success |
| `onboarding_step_completed` | Fired by each onboarding step on `next` (with `step` prop) |
| `subscription_created` | Stripe checkout succeeds, sub is active |
| `menu_selection_started` | User opens the weekly menu picker |
| `menu_selection_completed` | User finalizes the week's selections |
| `pause_activated` | User pauses delivery for a week |
| `subscription_cancelled` | User cancels (after the dissuasion flow) |

**Call shape:**
```ts
import { track } from '@/lib/analytics';
track('landing_cta_clicked', { variant: 'hero', plan: 'pro' });
```

- `track()` is safe to call from SSR (no-ops on server).
- Plausible fires immediately — cookieless, no consent gate (per PRD §9).
- PostHog only fires when `consent.analytics === true` and PostHog is initialized.
- Both calls are wrapped in try/catch so analytics outages never break the app.

---

## Consent — storage strategy

**Two layers, kept in sync:**

1. **`localStorage.foodly_consent`** (canonical on client)
   - JSON payload: `{ version, status, consent: { necessary, analytics, marketing }, updatedAt }`
   - Schema-versioned (`CONSENT_VERSION = 1`) so we can invalidate stale formats safely.
   - Cross-tab sync via the `storage` event.

2. **Cookie `foodly-consent`** (12-month Max-Age, SameSite=Lax, Secure when HTTPS, not HttpOnly)
   - Same JSON shape, URL-encoded.
   - Readable by SSR / future subdomains.
   - Written every time the user accepts/rejects/saves.

**Status values:**
- `pending` → user hasn't decided yet (banner is shown)
- `granted` → all categories on (Accept all)
- `denied` → all optional categories off (Reject all)
- `custom` → mixed selection from the Personnaliser sheet

**Categories (RGPD + Lei 41/2004):**
- `necessary` — always `true`, toggle disabled in the sheet
- `analytics` — gates PostHog init + capture
- `marketing` — reserved for future ad/retargeting pixels

**UX flow:**
1. First visit → banner appears bottom-right (mobile: full-width bottom inset).
2. Three buttons: `Tout refuser` (ghost), `Personnaliser` (outline), `Tout accepter` (primary orange).
3. `Personnaliser` opens a right-side Sheet with three rows (toggles), a description per category, and a `Sauvegarder` action.
4. After a choice, the banner unmounts; users can reopen via the **Cookie preferences** link in the footer's legal column.
5. Honors `prefers-reduced-motion`: `motion-reduce:animate-none` on the slide-in.

---

## Env vars consumed

| Var | Required | Default | Used by |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | recommended | `https://foodly.app` | `sitemap.ts`, `robots.ts` |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | optional | — | `Plausible.tsx` (no-ops if unset) |
| `NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC` | optional | `https://plausible.io/js/script.js` | `Plausible.tsx` (allows self-host) |
| `NEXT_PUBLIC_POSTHOG_KEY` | optional | — | `PostHog.tsx` (no-ops if unset) |
| `NEXT_PUBLIC_POSTHOG_HOST` | optional | `https://app.posthog.com` | `PostHog.tsx` |

All are `NEXT_PUBLIC_*` so they're inlined at build time — no server-only secrets here.

---

## Quality gates

| Gate | Result | Notes |
|---|---|---|
| `pnpm typecheck` | green for owned files | residual errors are in `tests/a11y/*` (QA agent's territory) |
| `pnpm lint` | green for owned files | residual error is `src/components/app/order/OrderStatusTimeline.tsx` (app-order agent) |
| `pnpm build` | not run (sandbox blocked) | typecheck on `[locale]/layout.tsx` passes — that's the build-breaking surface |

---

## Notes for other agents

- **Landing / page agents:** import `track` from `@/lib/analytics` and call it on CTAs. Use `<JsonLd data={...} />` to emit page-specific structured data.
- **FAQ agent:** the FAQ page is a prime candidate for `<JsonLd>` with a `FAQPage` schema.
- **Auth/onboarding agents:** `track('signup_started')`, `track('onboarding_step_completed', { step })`, etc. — all SSR-safe.
- **Adding a new public route?** Add it to `PUBLIC_ROUTES` in `src/app/sitemap.ts` and (if needed) to `PRIORITY_BY_ROUTE` / `CHANGE_FREQ_BY_ROUTE`. The sitemap will pick it up across all 3 locales automatically.
- **Adding `posthog-js` as a real dep?** `PostHog.tsx` currently CDN-loads `array.js`. If the dep is added later, swap the `<Script>` for an `import('posthog-js')` inside the effect.
- **Cookie banner copy** lives inline in `CookieBanner.tsx` (FR/EN/PT). Intentional — keeps the banner self-contained and avoids forcing every locale namespace to ship 14 keys for one component.
