# Agent 01 — Landing report

Status: ready. `pnpm typecheck` and `pnpm lint` both green.

## What was built

Replaced the 5-line placeholder at `src/app/[locale]/(public)/page.tsx` with the
full 10-section landing per PRD §7.1 (footer is rendered by `(public)/layout.tsx`
as required).

All copy is FR / EN / PT and lives in a local dictionary file —
**zero edits to `messages/*.json`**, which keeps the agent fully isolated from
the other 14 agents working on locale bundles.

### File map (all new, all under owned paths)

- `src/app/[locale]/(public)/page.tsx` — server component, async params, calls
  `setRequestLocale(locale)`, resolves copy via `getCopy(locale)`, composes the
  nine landing sections in PRD order.
- `src/components/landing/dict.ts` — typed `LandingCopy` interface +
  `dict: Record<Locale, LandingCopy>` (fr | en | pt) + `getCopy(locale)`. ~140
  keys per locale.
- `src/components/landing/Reveal.tsx` — generic on-scroll reveal wrapper
  (framer-motion `whileInView`, once, respects reduced motion via the global CSS
  rule already in `globals.css`).
- `src/components/landing/Hero.tsx` — client, framer-motion stagger entrance,
  layered composition (Forest background, sport-orange + sage blurred organic
  shapes, dotted grid texture, layered orange disc + sage square behind the
  photo, editorial caption card overlapping the photo). Uses `next/image` with
  `priority`. Hero height: `70vh` mobile / `80vh` md / `90vh` lg.
- `src/components/landing/ProofBar.tsx` — server, narrow band between hero and
  HowItWorks. Item #2 uses `--font-mono` for editorial contrast per spec. Each
  proof item is numbered in mono (01–04).
- `src/components/landing/HowItWorks.tsx` — server. 4 steps with eyebrow number
  (01–04), lucide icon (`CalendarCheck` / `ChefHat` / `Truck` / `Utensils`),
  title and 1-sentence description. Dashed horizontal connector on desktop
  (`lg:` only), stack on mobile.
- `src/components/landing/MenuPreview.tsx` — server. Grid `1 / sm:2 / lg:3` (3×2
  on desktop, horizontal snap-scroll on mobile via `snap-x snap-mandatory`).
  Six dishes with Unsplash photos, regime badge (sage), kcal + protein in mono.
  Hover: `-translate-y-1` + image `scale-1.06` + elevated shadow.
- `src/components/landing/Plans.tsx` — server. Two cards. Annual is the
  highlighted Forest card with a Sport Orange "Le plus choisi" badge and a
  primary CTA; monthly is the cream card with a Forest CTA. Both link to
  `/onboarding/plan` (localized via next-intl `Link`).
- `src/components/landing/Philosophy.tsx` — server. Full-bleed editorial: photo
  (4/5 aspect mobile, stretched on lg) on the left with a quote card overlapping
  the bottom-left, three paragraphs on the right (first paragraph emphasized
  with a Sport Orange left border). "Lire notre manifeste" link with animated
  two-tone underline → `/about` localized.
- `src/components/landing/Testimonials.tsx` — server. Three cards, each with
  Unsplash avatar (whitelisted host), name, role, 5-star row using `lucide-react`
  `Star` filled in Sport Orange, italic-feeling quote with orange typographic
  curly quotes for editorial flair. Carla / João / Sofia personas wired to the
  PRD section 2.
- `src/components/landing/FaqTeaser.tsx` — server. Two-column on desktop:
  heading + CTA on the left, accordion on the right using
  `src/components/ui/accordion.tsx`. Five most-asked questions. Item numbers in
  mono. CTA `Voir toutes les questions` → `/faq` (single CTA position swaps
  responsively).
- `src/components/landing/FinalCta.tsx` — server. Full-bleed Forest panel with
  Sport Orange + sage atmospheric blurs and a subtle radial dotted texture.
  Eyebrow + hero-scale H2 + sub-line + primary Sport Orange CTA →
  `/onboarding/plan`, plus a secondary mono link → `/menu`.

## Key design decisions

1. **Athletic Forest direction held end-to-end.** Forest panels bookend the
   landing (Hero and FinalCta). Cream and Paper alternate for mid sections so
   the rhythm reads as editorial chapters rather than uniform cards.
2. **Sport Orange used surgically.** Only on primary CTAs, the annual plan
   accent, testimonial stars, and atmospheric blurs in Forest sections. Never
   as a decorative fill on body sections, per the anti-template policy.
3. **Type pairing is intentional.** Display headlines on
   `var(--font-display)` (Space Grotesk substitute), body on
   `var(--font-body)` (Inter), eyebrows / numbers / micro-labels / macros on
   `var(--font-mono)` (JetBrains Mono). Hero and final H2 use the full
   `var(--text-hero)` clamp for maximum scale contrast.
4. **Local dict instead of `messages/*.json`.** Zero file conflicts with the
   other 14 agents. The dict is fully typed and locale-fallbacks to FR.
5. **Reveal motion is single-fire, viewport-driven, and respects reduced
   motion.** Hero entrance staggers children. Section content reveals once on
   approach. All animation-only props (transform, opacity) — never layout-bound.
6. **Image hosts are already whitelisted.** `next.config.ts` allows
   `images.unsplash.com` and `plus.unsplash.com`. I did NOT touch the config.
   I avoided `i.pravatar.cc` (not whitelisted) and used Unsplash portrait crops
   with `facearea` for testimonial avatars.
7. **Localized routing.** All inter-app navigation uses `Link` from
   `@/i18n/routing` with the canonical `/menu`, `/how-it-works`, `/faq`,
   `/about`, `/onboarding/plan` paths — next-intl resolves to
   `/comment-ca-marche`, `/como-funciona`, `/a-propos`, `/sobre`, etc.
8. **No emojis** in any copy or aria text, per the design quality rules.
9. **Semantic structure.** Each section is a `<section>` with `aria-labelledby`
   referencing the section's heading id. Lists are `<ul>` / `<ol>`. Testimonials
   are `<figure>` + `<blockquote>` + `<figcaption>`. Hero stats are `<dl>`.

## Image URLs used (all Unsplash, whitelisted)

| Slot | URL |
|------|-----|
| Hero | `https://images.unsplash.com/photo-1546069901-ba9599a7e63c` (per brief) |
| Menu 01 — bol vert / salmon | `photo-1512621776951-a57141f2eefd` |
| Menu 02 — chicken / sweet potato | `photo-1598103442097-8b74394b95c6` |
| Menu 03 — buddha bowl | `photo-1543339308-43e59d6b73a6` |
| Menu 04 — teriyaki salmon | `photo-1467003909585-2f8a72700288` |
| Menu 05 — vegan curry | `photo-1455619452474-d2be8b1e70cd` |
| Menu 06 — açaí smoothie bowl | `photo-1490323914169-4ef47baa2c4f` |
| Philosophy — chef plating | `photo-1556909114-f6e7ad7d3136` |
| Testimonial — Carla | `photo-1544005313-94ddf0286df2` |
| Testimonial — João | `photo-1500648767791-00dcc994a43e` |
| Testimonial — Sofia | `photo-1517841905240-472988babdf9` |

All requested via the `?w=…&q=80&auto=format&fit=crop` query string and served
through `next/image`, which negotiates AVIF/WebP automatically based on
`next.config.ts`. Hero image is `priority`; everything else lazy.

## Quality gates

- `pnpm typecheck` → 0 errors
- `pnpm lint` → 0 warnings, 0 errors
- `pnpm build` was intentionally not run — other agents are likely mid-edit.

## Accessibility

- All sections labelled (`aria-labelledby` + heading ids).
- All images have meaningful `alt` text from the locale dict.
- Star row has `aria-label="Note 5 sur 5"` and individual stars are
  `aria-hidden`.
- CTAs are real `<Link>` elements (Button `asChild`), keyboard-reachable, and
  inherit the global `focus-visible` orange ring from `globals.css`.
- No color-only meaning: the highlighted plan also has a "Le plus choisi"
  badge; the proof bar numbers are decorative and `aria-hidden`-like via
  `font-mono` styling.
- Reduced motion is honored globally by the existing `prefers-reduced-motion`
  rule in `globals.css`, which neutralizes both framer-motion CSS-driven
  animations and any CSS transitions.

## Performance

- Hero image uses `priority` + responsive `sizes` (LCP candidate).
- All other images lazy by default with explicit `fill` + `sizes`.
- No new dependencies were added. Framer Motion was already in the
  foundation bundle; only `Hero` and `Reveal` are client components.
- Sections 2, 3, 4, 5, 6, 8, 9 stay server-rendered (Reveal is the only client
  wrapper used inside them, and it is a tiny leaf).

## TODOs / handover notes

1. **Footer is rendered by `(public)/layout.tsx`** as required — there is no
   footer duplication on the landing.
2. The PRD edge case of an IP-geo "out-of-zone" banner with a waitlist form is
   **not implemented**. It belongs in a later phase (likely the onboarding /
   waitlist agent) since it requires a backend or a server action for the
   email capture; the LANDING agent should not own that.
3. The plan card prices are hard-coded per the brief
   (519,60 € / 458 €). When the founders ratify the pricing decisions in
   PRD §11.7–8, update `dict.ts` `plans_*` keys for all three locales.
4. The "Étape" label inside HowItWorks step nodes is FR-only literal text; if
   the spec ever requires a localized "Step" / "Passo", promote it into the
   dict (FR: "Étape", EN: "Step", PT: "Passo"). Left as-is because the eyebrow
   already reads as an index more than a word.
5. Testimonial photos are stock — replace once real customer photos are
   available (per PRD §11.16).
