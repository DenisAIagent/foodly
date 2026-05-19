# Agent 04 — Pricing

> Owner: `/[locale]/(public)/pricing` route
> Date: 2026-05-19
> Status: shipped

---

## Quality gates

| Gate | Result |
|------|--------|
| `pnpm typecheck` | 0 errors |
| `pnpm lint` | 0 warnings / 0 errors |

---

## Files created / modified

### Modified
- `src/app/[locale]/(public)/pricing/page.tsx` — replaced foundation placeholder with the composed pricing page.

### Created (`src/components/pricing/`)
- `dict.ts` — typed FR / EN / PT pricing copy. `Record<Locale, PricingCopy>` with strict shape; `getPricingCopy(locale)` resolver.
- `PricingHero.tsx` — server component, editorial hero with eyebrow + display heading + sub.
- `PlanCards.tsx` — server component, two side-by-side plan cards (Monthly / Annual), CTA links to `/onboarding/plan` via next-intl `Link`.
- `ComparisonTable.tsx` — server component, minimalist table with check / X icons and mono numerals, mobile-scrollable.
- `PricingFaq.tsx` — client component (depends on the `'use client'` Accordion primitive), 5 pricing-specific items.
- `PricingCta.tsx` — server component, Forest-deep band with two CTAs (FAQ + Contact), localized routes.

---

## Section coverage (PRD §7.4)

1. **Hero** — H1 localized exactly to spec (FR / EN / PT), sub matches PRD copy.
2. **Plan cards** — Mensuel (519,60€) calm Cream variant, Annuel (458€ equivalent) Forest border + "Le plus choisi" Sport Orange badge. Both share the 6 included bullets from the brief; CTA Sport Orange "Commencer" → `/onboarding/plan`.
3. **Comparison table** — 7 rows (Nombre de plats / Engagement / Pause / Frais de livraison / Accès menu / Support / Économie annuelle). Cream + paper alternating rows, Forest check icons. Numeric cells use `var(--font-mono)`.
4. **FAQ pricing** — 5-item accordion exactly matching the brief's questions and answers (FR), translated EN / PT.
5. **CTA final** — Forest-deep band, primary "Voir la FAQ" → `/faq` (localized), secondary "Nous contacter" → `/contact` (localized).

---

## Design quality bar

- **Editorial confidence**: hero has a 12-px brand rule above the eyebrow on desktop. No gradient blob, no centered hero pattern.
- **Price typography**: `€` and number rendered in `var(--font-mono)`. Number sized at `--text-hero` with `tracking-tight` and `leading-[0.95]`; currency dropped to `--text-h2` for editorial contrast.
- **Badge**: small pill, Sport Orange, mono uppercase, `letter-spacing: 0.16em`, glow shadow.
- **Card emphasis**: Annual card uses 2px Forest border + Paper background; Monthly stays on Cream with hairline border. Both lift on hover (`-translate-y-1` + `shadow-elevated`).
- **Savings line**: rendered as a Sport-Orange tinted pill (`/10` background, `sport-orange-hot` text) — semantic, not decorative.
- **Comparison table**: 1px `--color-mist` separators only, no zebra striping; alternating `Paper` / `Cream/40` row tones; Annual column header colored Forest to nudge the eye.
- **CTA band**: corner-anchored orange and forest glows (asymmetric, intentional), not a centered radial.
- **Reduced-motion**: all motion uses `transition-*` properties already covered by the global `prefers-reduced-motion` reset; no JS animation introduced.

---

## i18n

- Local dict pattern (`dict.ts`) — pricing copy intentionally NOT added to `messages/{fr,en,pt}.json`. The pricing page is the only surface that consumes it, and per-locale type safety is cleaner than untyped JSON.
- Route slugs already wired in foundation `routing.ts`: `/tarifs` (fr), `/pricing` (en), `/precos` (pt). All three build green via the existing `generateStaticParams`.
- `Link` and `routing` from `@/i18n/routing` used for every CTA — slugs are automatically rewritten per locale.

---

## Constraints respected

- No edits to: `messages/*.json`, `package.json`, `globals.css`, `lib/*`, `components/ui/*`, marketing components, i18n routing, or other routes.
- No new dependencies. Uses only `lucide-react` (Check, X, ArrowUpRight), Radix Accordion (via existing UI primitive), and next-intl `Link`.
- All design tokens consumed via `var(--color-*)`, `var(--radius-*)`, `var(--font-*)`, `var(--shadow-*)`, `var(--ease-*)`. No hex literals introduced.

---

## Known notes

- Annual price 458€/mois equivalent is derived from `5 496€ / 12 = 458€` (12% discount on 519,60 × 12 = 6 235,20€ rounded). Billing note states the actual annual charge (5 496€) so legal copy is consistent.
- FAQ wording is final-quality FR / EN / PT — no machine-translated filler.
- Anti-template checklist: hierarchy via price scale (hero size for numerals only), intentional asymmetric glow placement on CTA band, typography pairing (Space Grotesk display + JetBrains Mono numerals + Inter body), hover lift + shadow-elevated micro-state, no uniform card grid (Monthly vs Annual deliberately differ in border weight and background).
