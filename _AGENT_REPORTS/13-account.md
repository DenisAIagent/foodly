# Agent 13 — Account (Payment / Addresses / Profile / Settings)

> Owned PRD sections: 7.14, 7.15, 7.16, 7.17.
> All four /app account pages shipped. Editorial restraint, athletic-forest
> palette, brand-tokens only, no hex literals, no edits outside the agent's
> file ownership list.

## Quality gates

| Gate | Result |
|------|--------|
| `pnpm typecheck` | clean, 0 errors |
| `pnpm lint` | clean, 0 warnings |
| `pnpm build` (pages owned) | compiles, prerender-safe |

Note: `pnpm build` fails on `/app/history` and `/app/subscription` due to
"Functions cannot be passed directly to Client Components" errors in those
pages. Those routes are owned by Agents 11 and 12 respectively and are
unrelated to the work shipped here. My pages prerender without issue.

## Files added

### Pages (4)
- `src/app/[locale]/(app)/app/payment/page.tsx`
- `src/app/[locale]/(app)/app/addresses/page.tsx`
- `src/app/[locale]/(app)/app/profile/page.tsx`
- `src/app/[locale]/(app)/app/settings/page.tsx`

Each is a server component that selects the localized dict, calls
`setRequestLocale`, and renders the corresponding client island.

### Shared account building blocks
- `src/components/app/account/AccountPageHeader.tsx` — display header
- `src/components/app/account/AccountSection.tsx` — eyebrow + intro + content; supports a `tone="danger"` variant for the deletion zone
- `src/components/app/account/AccountField.tsx` — label + control + hint/error
- `src/components/app/account/AccountToggle.tsx` — local Switch (native checkbox, brand-styled)
- `src/components/app/account/AccountTabs.tsx` — pill-bar sub-nav across the four account surfaces

### Page islands
- `src/components/app/account/PaymentPageClient.tsx`
- `src/components/app/account/AddressesPageClient.tsx`
- `src/components/app/account/ProfilePageClient.tsx`
- `src/components/app/account/SettingsPageClient.tsx`

### Feature blocks
- `src/components/app/account/PaymentMethodCard.tsx` — forest-gradient card + edit dialog (RHF + Zod)
- `src/components/app/account/InvoicesTable.tsx` — desktop table / mobile cards, 12 deterministic invoices May 2024 → May 2026, lucide Download
- `src/components/app/account/AddressForm.tsx` — RHF + Zod, inline postal-zone validation (Lisboa 1000-1999 / Almada 2800-2899 / Caparica 2825-2829)

### State
- `src/lib/account-state.ts`
  - `useAccount()` hook with `state`, `hydrated`, `update`, `reset`
  - Reads seed from `foodly_onboarding_address` localStorage if available; otherwise Carla persona (per PRD)
  - `checkDeliveryZone()` shared with onboarding (identical whitelist)
  - `ALLERGENS` and `DIETS` canonical lists

### Local i18n dictionary
- `src/components/app/account/dict.ts` — FR / EN / PT keys for every label, hint, validation and toast. Follows the same convention already in place under `menu-public/dictionary.ts` (foundation `messages/*.json` `app` namespace kept untouched).

## Features delivered

### /app/payment (PRD 7.14)
- Forest-gradient card showing brand + last4 + expiry + cardholder
- "Modifier ma carte" → Radix Dialog with masked card-number, expiry, CVC, cardholder. Form validated with Zod; submit shows toast "Carte mise à jour" and updates state.
- Invoices table: 12 deterministic rows (May 2024 → May 2026), columns Date / Numéro (FAC-YYYY-0XX) / Montant / Statut / Download PDF (lucide Download icon, `href="#"`)
- Mobile-first: desktop table collapses to stacked cards under `md`.
- Billing address: "Identique à la livraison" toggle. When off, reveals form with name/address/city/postal/country/NIPC fields.

### /app/addresses (PRD 7.15)
- Single main delivery address, RHF + Zod editing in-place
- Postal whitelist validated against zone list — green confirmation with zone name, terracotta blocker when out of zone. Save is disabled if zone invalid or form pristine.
- Secondary addresses card: "v2" badge, dashed border, clear "coming soon" copy.
- Separate billing-address toggle; reveals a smaller form when enabled.

### /app/profile (PRD 7.16)
- Identity form: prénom / nom (editable), email (readonly + lock icon explanation), téléphone. Save button per section; only enabled when dirty.
- Diet radio group: 6 cards (Standard / Végétarien / Vegan / High protein / Low carb / Sans gluten) with one-line hint each. v2 note: "filtrage actif des plats (v2)".
- Allergens checklist: all 14 EU allergens (gluten, lactose, œufs, fruits secs, cacahuètes, soja, poisson, crustacés, mollusques, céleri, moutarde, sésame, sulfites, lupin) with terracotta selection state and live count.

### /app/settings (PRD 7.17)
- Language select (FR/EN/PT): switches via `router.replace(pathname, { locale })` and `useTransition` — preserves the current path on the new locale.
- Email notifications: 4 toggles with descriptions (rappel menu, confirmation, livraison, factures).
- WhatsApp / SMS section: disabled toggles with `v2` badges.
- Change password: dialog with current / new / confirm. UI only; toast "Mot de passe mis à jour".
- Danger zone: terracotta-bordered card, Sheet with warning, reason select, confirmation typing "SUPPRIMER" (FR/EN: DELETE, PT: ELIMINAR). On confirm: reset state + toast + redirect to landing.

## Design notes
- Section rhythm: subtle top-border + eyebrow + h3 + body, two-column on lg (intro / content), stacked on mobile — magazine-grade hierarchy, no template grid.
- Forest-gradient payment-method card with orange glow accent and embossed brand chip.
- Brand-only colors via `var(--color-*)` — zero hex literals introduced in components.
- Custom Switch animates `transform` only (no layout-bound props), respects `prefers-reduced-motion` via the global rule in `globals.css`.
- Terracotta-only on the danger zone destructive button.

## i18n
- Local dict at `src/components/app/account/dict.ts` covers FR / EN / PT
- `messages/*.json` left untouched (foundation reserves `app` namespace for feature agents; co-located dict keeps blast radius small and follows the same pattern Agent 03 used for menu-public)

## Not done / explicit non-goals
- No edits to `messages/*.json`, `globals.css`, `lib/utils`, `lib/fonts`, ui primitives, marketing components, AppHeader (forbidden list respected).
- No new dependencies installed.
- Avatar upload (PRD 7.16) intentionally deferred — PRD does not list it as MVP critical.
