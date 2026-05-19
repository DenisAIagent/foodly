# Agent 02 — How it works

> Owner: AGENT 2/15 (HOW-IT-WORKS).
> Route: `/comment-ca-marche` (fr) · `/en/how-it-works` (en) · `/pt/como-funciona` (pt).
> Status: shipped.

## Deliverable

Premium editorial "How it works" page covering the 5 sections of PRD 7.2:

1. **Hero court** — Forest-deep band, eyebrow + huge display H1 (`var(--text-hero)`), 1-line lede, primary + secondary CTA, 4-step anchor strip below the title, asymmetric photo column right with caption + floating "1 livraison · 10 plats · 7 jours" pill badge.
2. **Timeline détaillée** — 4 numbered article cards (~200 words each) in an `<ol>`, with day stamp, lede, 3 paragraphs, and 3 highlight metrics. Stickied week calendar on the right column (desktop) using a 7-cell grid coloured by accent (`select / cook / deliver / eat`) with a legend. Mobile: stacks naturally, calendar follows the steps.
3. **Section technique** — 3-column card grid for Conservation / Réchauffage / Packaging with `lucide-react` icons (`Thermometer`, `Flame`, `Recycle`), body copy, and 4 bullets each. Forest icon tiles tilt on hover.
4. **Section logistique** — Inline SVG "Greater Lisbon" map with stylised Tagus + 3 zone pins (A Lisboa, B Almada, C Caparica) + Foodly kitchen marker. Right column: zoned slots list (mono accent for slot times) and a Forest panel with the 3 absence-handling options.
5. **CTA band** — Forest-deep, large display H2, ambient orange wash, primary CTA → `/onboarding/plan` + secondary link → `/menu`.

## Owned files

- `src/app/[locale]/(public)/how-it-works/page.tsx` — server component, `generateMetadata` per locale, composes sections.
- `src/components/how-it-works/dict.ts` — full FR/EN/PT dict (no `messages/*.json` mutation, per the brief).
- `src/components/how-it-works/RevealOnView.tsx` — framer-motion scroll-reveal wrapper, respects `prefers-reduced-motion`, animates only `opacity` + `transform: translateY`.
- `src/components/how-it-works/Hero.tsx`
- `src/components/how-it-works/TimelineSection.tsx`
- `src/components/how-it-works/WeekCalendar.tsx`
- `src/components/how-it-works/TechSection.tsx`
- `src/components/how-it-works/LogisticsSection.tsx`
- `src/components/how-it-works/CtaBand.tsx`

## i18n approach

All copy lives in the local dict `{ fr, en, pt }` typed as `Dict`. The page reads the async `params.locale`, narrows it via `resolveLocale()`, and pulls the right dict. No edits to `messages/*.json` or `src/i18n/routing.ts` — the route slugs already exist in foundation routing.

## Design quality

Required qualities from the design-quality rule, present here:

1. **Scale contrast** — eyebrow (mono 12px) → display H1 (`clamp(3rem, 7vw, 8rem)`) → body 16-18px clamp. Step indices rendered at `4.5rem` Space Grotesk.
2. **Intentional rhythm** — `.section-y` clamp between sections, not uniform padding.
3. **Depth / layering** — Forest band → Cream band → Paper band → Cream band → Forest band. Floating pill badge crosses the photo boundary. Sticky calendar overlaps the steps column on desktop.
4. **Typography character** — Space Grotesk display + Inter body + JetBrains Mono eyebrows / metrics / day labels. Italic lede inside each step.
5. **Color used semantically** — Sport Orange only on eyebrows, primary CTA, the step index numerals (1 accent), the calendar "cook" days, and bullet dots. Forest = client action. Cream = neutral surface. Forest-deep = framing bands.
6. **Designed hover/focus states** — primary CTA uses the brand pill with `-translate-y` + glow on hover. Step cards lift their shadow + reveal the orange rail on hover. Tech cards lift + rotate icon tile. Zone cards bump border on hover. Focus-visible inherited from the foundation token.
7. **Editorial composition** — asymmetric hero (text 1.15fr / photo 1fr), sticky calendar column, numbered article cards instead of a generic 4-up icon row.
8. **Motion that clarifies** — `RevealOnView` once-only fade-up at threshold 0.2; subtle hover micro-interactions. No scroll-jacking, no parallax noise. Reduced-motion: components render their final state synchronously.

## Accessibility

- Semantic HTML: `<main>` (page) → `<section aria-labelledby>` per section → `<article>` per step → `<ol role="list">` for the 4 steps and zones → `<aside aria-label>` for the calendar.
- `<h1>` once (Hero). `<h2>` per section. `<h3>` for step titles and tech cards.
- All decorative SVG paths / dots flagged `aria-hidden="true"`. The SVG map has `role="img"` + `aria-label` + `<title>` + an `sr-only` zone summary list for assistive tech.
- Images use `alt` text from the locale dict.
- Focus-visible ring inherited from `globals.css` (Sport Orange, 2px, offset 3px).
- WCAG AA contrast: Cream on Forest-deep, Forest-deep on Cream, Sport-Orange on Forest-deep are all >= 4.5:1.

## Performance

- Server component renders all sections. Only `RevealOnView` (framer-motion) and `Hero` link / CTA leaf components hit the client.
- Hero photo: `next/image` with `priority` + `sizes` for proper srcset. Domain `images.unsplash.com` already whitelisted in `next.config.ts`.
- No new dependencies. Motion stays on `opacity` + `transform` (compositor-friendly).
- The "map" is inline SVG (a few KB), not a Leaflet/Mapbox bundle.

## Responsive breakpoints

- 320 / 375: single column, hero photo stacks on top, calendar drops below steps, tech cards stack, logistics columns stack.
- 768: tech becomes 3 columns, hero badge appears, zone list still single column.
- 1024+: hero becomes 1.15fr / 1fr, timeline becomes steps + sticky calendar, logistics becomes map + content side-by-side.
- 1440+: max width 1280px container, generous gutters via `container-edge`.

## Quality gates

- `pnpm typecheck` — green for my files (`grep how-it-works` → 0 results). The single repo-wide TS error is in `src/components/menu-public/DishCardGrid.tsx` from agent 03 (`./DishDetail` missing). Not in my scope.
- `pnpm lint` — green for my files (`grep -E '(how-it-works|Hero|Timeline|Tech|Logistics|CtaBand|RevealOnView|WeekCalendar)'` → 0 results). The single repo-wide warning is an unused eslint-disable directive in `src/components/auth/MagicLinkInfo.tsx` from the auth agent. Not in my scope.
- `pnpm build` — intentionally not run (forbidden by brief; will be run by the QA agent once all 15 agents finish).

## Notes for downstream agents

- The page is fully self-contained. If you want to extract the copy to `messages/*.json` later, the dict shape under `Dict` in `src/components/how-it-works/dict.ts` is the contract.
- `RevealOnView` is local to how-it-works; if more agents need it, lift it to `src/components/ui/` in a coordinated pass (do not lift unilaterally per the foundation rules).
- The CTA targets `/onboarding/plan`. If the onboarding agent renames that route, the typed `Link href` will fail at build time and the change will be caught immediately.
