# Agent 07 — Legal — Report

Status: Done.

## Pages delivered (4)

| Page | File | Sections |
|------|------|----------|
| CGV / Terms | `src/app/[locale]/(public)/legal/terms/page.tsx` | **12** |
| Privacy | `src/app/[locale]/(public)/legal/privacy/page.tsx` | **9** |
| Cookies | `src/app/[locale]/(public)/legal/cookies/page.tsx` | **5** |
| Mentions / Legal notice | `src/app/[locale]/(public)/legal/mentions/page.tsx` | **6** |

Each page is rendered in **FR / EN / PT** via local typed dictionaries (no collision on `messages/*.json`). Localized slugs already wired in foundation `routing.ts`:
- `/legal/cgv` · `/legal/terms` · `/legal/termos`
- `/legal/confidentialite` · `/legal/privacy` · `/legal/privacidade`
- `/legal/cookies` (all locales)
- `/legal/mentions-legales` · `/legal/legal-notice` · `/legal/aviso-legal`

## Shared components

- `src/components/legal/LegalLayout.tsx` — server component shell: editorial hero, two-column body+TOC, numbered H2 sections (`01 — …`), prose blocks (`paragraph`, `list`, `subheading`, `note`, `table`), cross-link footer card, disclaimer.
- `src/components/legal/Toc.tsx` — client island: sticky desktop TOC with IntersectionObserver-driven active highlight (rootMargin `-15% 0% -70% 0%`).
- `src/components/legal/MobileToc.tsx` — client island: collapsible `<details>` "Sommaire" on tablet/mobile.
- `src/components/legal/types.ts` — `LegalBlock` union, `LegalSection`, `LegalPageContent`, `LegalDictionary`.
- `src/components/legal/locale.ts` — `ensureLocale()` guard to narrow `string` → `Locale` without scattering `as` casts.
- `src/components/legal/content/index.ts` — `LEGAL_CONTENT` registry + `getSiblingLinks()` cross-link helper.
- `src/components/legal/content/{terms,privacy,cookies,mentions}-{fr,en,pt}.ts` — 12 typed content modules.

## Design choices

- 70ch prose, line-height 1.75, generous block rhythm — editorial reading experience.
- H2 sections numbered `01 — Title` with mono orange numeral, subtle top border, `scroll-mt-28` so anchor jumps land cleanly under the sticky header.
- TOC active state: mist surface + orange numeral on active item; reduced-motion safe (CSS transitions only).
- Cookies page renders the cookie table as a styled table block (Nom · Finalité · Durée · Catégorie).
- Cross-link card sits inside a paper surface with subtle hover lift + orange arrow accent.
- Disclaimer rendered as small italic note at the bottom of every page.
- All colors via `var(--color-*)` tokens (no hex in components).

## Legal accuracy notes

- Withdrawal carve-out cites both Lei n.º 24/96 (PT, art. 17/4) and L221-28 4° (FR, Code de la consommation).
- Privacy policy maps each purpose to a GDPR Art. 6 legal basis, lists Stripe / Resend / PostHog / Plausible / Vercel as processors, names DPO email `dpo@foodly.app`, and points complaints to CNPD (PT) and CNIL (FR).
- Cookies policy cites Lei n.º 41/2004 transposing the ePrivacy directive, and lists the exact cookies named in the spec (`next-intl-locale`, `foodly-consent`, `plausible_ignore`, `ph_*`).
- Mentions legales include Foodly Lda placeholder identity (NIPC 5XXXXXXXX, Rua da Boavista 123, capital 10 000 €), Vercel hosting, CCC mediation reference.

Disclaimer is set on every page: *"Ce modèle de document légal est un draft v1 fourni à titre informatif et devra être validé par un avocat avant publication officielle."* (and EN/PT equivalents).

## Forbidden / scope respect

- No new dependencies added.
- `src/i18n/routing.ts` untouched.
- `messages/*.json` untouched (legal namespace remained `{}` — content lives in typed local dicts).
- Shared design system files (globals.css, primitives, marketing components) untouched.

## Quality gates

- `pnpm typecheck` — **clean on all legal files** (`src/components/legal/**` and `src/app/[locale]/(public)/legal/**`). The only typecheck errors in the repo are in `tests/a11y/axe.spec.ts`, owned by the QA agent.
- `pnpm lint` — **clean on all legal files**. The only lint errors are in `src/components/app/order/OrderStatusTimeline.tsx` and `src/components/app/subscription/CancelTunnel.tsx`, owned by the app agents.

## Files written / modified

Created:
- `src/components/legal/LegalLayout.tsx`
- `src/components/legal/Toc.tsx`
- `src/components/legal/MobileToc.tsx`
- `src/components/legal/types.ts`
- `src/components/legal/locale.ts`
- `src/components/legal/content/index.ts`
- `src/components/legal/content/terms-{fr,en,pt}.ts`
- `src/components/legal/content/privacy-{fr,en,pt}.ts`
- `src/components/legal/content/cookies-{fr,en,pt}.ts`
- `src/components/legal/content/mentions-{fr,en,pt}.ts`

Replaced placeholder content in:
- `src/app/[locale]/(public)/legal/terms/page.tsx`
- `src/app/[locale]/(public)/legal/privacy/page.tsx`
- `src/app/[locale]/(public)/legal/cookies/page.tsx`
- `src/app/[locale]/(public)/legal/mentions/page.tsx`
