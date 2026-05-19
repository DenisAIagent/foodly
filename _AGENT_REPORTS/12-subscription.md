# Agent 12 — Subscription

> PRD 7.13 + section 8 flows 3 (pause) and 4 (résiliation).
> Working directory: `/Users/denisadam/Documents/dark_kitchen/foodly/`
> Date: 2026-05-19

## Status

| Gate | Result |
|------|--------|
| `pnpm typecheck` (subscription files) | 0 errors |
| `pnpm lint` (subscription files) | 0 warnings, 0 errors |
| No `messages/*.json` mutation | confirmed |
| No edits to forbidden files | confirmed |

> Note: `pnpm typecheck` still reports 6 pre-existing errors (StripePaymentForm + `tests/a11y/axe.spec.ts`) owned by other agents. None come from my files.
> `pnpm lint` still reports 1 pre-existing error in `OrderStatusTimeline.tsx` (other agent). None from my files.

## Files delivered

```
src/lib/subscription-state.ts                          # hook + helpers (immutable)
src/app/[locale]/(app)/app/subscription/page.tsx       # server entry, metadata, SSR locale
src/components/app/subscription/
├── dict.ts                                            # local FR/EN/PT copy
├── SubscriptionView.tsx                               # client orchestrator
├── StatusBanner.tsx                                   # top-of-page paused/cancelled banner
├── CurrentPlanCard.tsx                                # forest hero card, plan + payment
├── CardBrandIcon.tsx                                  # in-house Visa/MC/Amex stand-in
├── ChangePlanDialog.tsx                               # plan switch radio cards + dialog
├── PauseControls.tsx                                  # pause-this-week + pause-from-date
├── CancelSection.tsx                                  # discreet bottom-of-page section
└── CancelTunnel.tsx                                   # 2-step Sheet (reason → recap)
```

All component files stay under 280 lines. Many small files > one giant.

## State model

`src/lib/subscription-state.ts`:

```ts
type SubscriptionStatus = 'active' | 'paused' | 'cancelled';
type SubscriptionPlan = 'monthly' | 'annual';

interface SubscriptionState {
  status: SubscriptionStatus;
  plan: SubscriptionPlan;
  nextBillingDate: string;       // ISO
  nextBillingAmount: number;     // EUR — default 458 annual, 169 monthly
  pauseUntil?: string;           // ISO end-of-pause
  cancelEffectiveDate?: string;  // ISO last-active day
  cancelReason?: string;
  cancelComment?: string;
  cardLast4: string;             // mock "4242"
  cardBrand: 'visa' | 'mastercard' | 'amex';
}

useSubscription(): { state, update(patch), reset() }
```

- Seeded default: `active / annual / +28d / 458 € / Visa •••• 4242`.
- All mutations are immutable (`update` always spreads into a new object).
- Schema-validated on read from localStorage; if shape is wrong, state is silently re-seeded.
- `state` is `null` until hydration; the view shows a skeleton during this window (avoids hydration mismatches under SSR + locale routing).

## localStorage keys

| Key | Type | Purpose |
|-----|------|---------|
| `foodly_subscription_state` | JSON `SubscriptionState` | Persisted UI-only subscription mock |

## Demo paths (manual test)

| Path | Locale | Expected |
|------|--------|----------|
| `/fr/app/subscription` | FR | Forest hero card, plan + Visa •••• 4242, pause + cancel sections |
| `/en/app/subscription` | EN | Same, English copy, `1 January 2026` style dates |
| `/pt/app/subscription` | PT | Same, Portuguese copy |
| Click "Changer de formule" | FR | Dialog with monthly + annual radio cards; selecting opposite plan enables Confirm; toast fires |
| Click "Pause cette semaine" | FR | Confirm dialog; on Confirm: page replaces pause controls with a sage-tinted "Pause active jusqu'au…" banner + "Reprendre maintenant" |
| Click "Pause à partir de…" | FR | Dialog with HTML5 date picker; `min` = today + 7 days; toast confirms date range |
| Cut-off case (Fri/Sat/Sun/Mon-before-18h) | FR | "Pause cette semaine" dialog body shows the "appliquera à la semaine suivante" wording |
| Resume from paused state | FR | Returns to active; pause controls reappear |
| "Résilier" link → step 1 | FR | Sheet from right; Select required; "Continuer" disabled until a reason; "Autre" reveals textarea with min 10 chars |
| Step 2 | FR | Recap bullets with next Monday + cancel-effective dates; primary terracotta "Confirmer la résiliation"; "Revenir en arrière" returns to step 1 |
| Confirm cancel | FR | Sheet closes, toast, page now shows apricot top banner "Abonnement résilié. Actif jusqu'au {date}." with "Me ré-abonner" button (calls `reset()`) |
| Already cancelled | any | Cancel section reads "Ton abonnement est déjà résilié…" with disabled CTA; pause buttons disabled; "Changer de formule" disabled |

To reset between manual tests: `localStorage.removeItem('foodly_subscription_state')` in DevTools, then reload.

## Design notes

- **Forest hero** card uses a real layered color story: forest base, ambient orange + sage glow blobs, cream typography. Not a default neutral card.
- **Pause** card stays paper-white with a dashed outline on the secondary CTA — visually inviting, not threatening. Sage on the active-pause banner reinforces the "safe pause" semantic.
- **Cancel** section is intentionally discreet (dashed border, mist-color text, underline link) but immediately visible. No buried "are you sure" loops; 2 steps total. Terracotta only on the irreversible CTA.
- **Custom in-house card brand mark** to avoid trademark issues — geometric stand-in keyed to brand color (PRD anti-template policy).
- Animation-friendly only (no width/height/top/left/margin transitions). All interactive elements have explicit hover + focus-visible states using the project's Sport-Orange ring.
- All copy lives in `dict.ts` keyed by `Locale`; adding a locale is a TS compile error until the entry exists. No `messages/*.json` writes — clean isolation from other agents.

## Edge cases handled

| Case | Behavior |
|------|----------|
| Pause requested after cut-off (Fri/Sat/Sun/Mon-before-18h) | Confirmation body explains "La pause s'appliquera à la semaine suivante…"; toast switches to `toastAfterCutoff`. |
| Already cancelled | All mutating CTAs disabled with rationale. Resubscribe replaces state via `reset()`. |
| Plan switch when same plan selected | Confirm button stays disabled, dialog can be closed without side effects. |
| Plan switch mid-cycle | Inline `Info` note in the dialog: "un changement en milieu de cycle est automatiquement proratisé par Stripe." |
| Reason "Autre" with < 10 chars | Continue stays disabled, inline error appears once the user attempts continue. |
| localStorage unavailable (private mode, quota) | State stays in React memory; no thrown error. |
| Hydration | `null` state → `Skeleton` placeholder; no SSR/CSR markup mismatch. |

## Open follow-ups (out of scope for v1 UI agent)

- Wire `update()` to a real Stripe Customer Portal / Subscription mutation when the back end agent ships.
- Replace the in-house `CardBrandIcon` with the official Stripe-rendered card brand once the real `PaymentMethod` is fetched.
- Hook the `cancelReason` + `cancelComment` into PostHog / Plausible custom event (`subscription_cancelled`) once analytics agent is online.
