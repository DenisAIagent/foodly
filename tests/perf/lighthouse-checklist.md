# Lighthouse / performance readiness checklist

> Pre-flight checklist for the QA owner to run Lighthouse / WebPageTest against
> Foodly before release. Targets follow the PRD §9 (Performance) and the global
> web performance rules.

## Core Web Vitals targets

| Metric | Target  | Notes                                                |
|--------|---------|------------------------------------------------------|
| LCP    | < 2.5 s | Hero photo on `/` and `/a-propos` is the LCP element |
| INP    | < 200 ms| Filter chips on `/menu` and `/app/menu` are the risk |
| CLS    | < 0.1   | Fonts (Space Grotesk swap) and hero image            |
| FCP    | < 1.5 s | Should be cheap thanks to RSC                        |
| TBT    | < 200 ms| framer-motion + Sonner are the JS heavyweights       |

---

## LCP — pages and elements

| Page                 | Probable LCP element                                  | Verification |
|----------------------|-------------------------------------------------------|--------------|
| `/`                  | `Hero.tsx` next/image (line 204), `priority` set ✅    | Lighthouse panel |
| `/menu`              | first dish card image — currently `priority={priority}` on `DishCardGrid:137`. Confirm the first card is passed `priority` |
| `/a-propos`          | `AboutHero.tsx` image, `priority` set ✅              | Lighthouse |
| `/comment-ca-marche` | `Hero.tsx` image, `priority` set ✅                   | Lighthouse |
| `/onboarding/welcome`| likely the headline; no hero image                   | Lighthouse |

### LCP fixes to verify

- [ ] Every above-the-fold `<Image>` has `priority` set
- [ ] Every above-the-fold `<Image>` has a correct `sizes` attribute (already true — verified by grep)
- [ ] Hero image URL is served by a CDN with HTTP/2 (Unsplash is fine for staging; replace with own CDN before launch)
- [ ] No `loading="lazy"` on hero images (next/image with `priority` overrides this automatically)
- [ ] Self-host the hero image at production: 1600w + 800w AVIF/WebP variants

### Font loading

- All fonts via `next/font/google` with `font-display: swap` ✅ (foundation report §Typography)
- Three families loaded: Space Grotesk, Inter, JetBrains Mono — within the "max two" rule's mono exception
- [ ] Verify only the **weights used** are downloaded; trim unused ones
- [ ] Self-host fonts in production (foundation: replace Google CDN reference)

---

## CLS — layout shift sources

Potential offenders to check:

| Source                                    | Mitigation                                       |
|-------------------------------------------|--------------------------------------------------|
| Hero image                                | `<Image fill>` inside fixed-aspect parent ✅      |
| Font swap (Space Grotesk → Inter fallback)| `font-display: swap` + adjustment of metrics; verify with Lighthouse |
| Sonner toaster mount                      | mounted in layout, fixed positioning — no shift ✅|
| Cookie banner (`CookieBanner.tsx`)        | `position: fixed` — does not shift layout ✅      |
| `RevealOnView` / `Reveal`                 | `opacity` + `y` transform only — composited      |
| Sticky header glass effect                | `sticky` on header — no shift ✅                  |

### CLS fixes to verify

- [ ] Lighthouse CLS < 0.1 on every audited route
- [ ] No element appears below the fold late and pushes content
- [ ] Cards with images have explicit `aspect-[…]` parent — confirmed in DishCard, DishCardGrid, MenuPreview ✅

---

## JS bundle budget

Foundation reports `103 kB First Load JS shared`. Public landing pages should
stay close to **150 kB gzipped** total. Risk inventory:

| Dependency           | Size (gz approx) | Where loaded                      | Mitigation                     |
|----------------------|------------------|-----------------------------------|--------------------------------|
| framer-motion 11     | ~55 kB           | Hero, Reveal, dialogs             | Dynamic import for non-LCP uses; investigate `m` (mini) version |
| @stripe/* (react)    | ~40 kB           | Should ONLY load on `/onboarding/payment` and `/app/payment` | Confirm code-split via per-page import |
| lucide-react         | tree-shaken      | Used everywhere                   | OK if tree-shaking works; verify per-page bundle |
| sonner               | ~10 kB           | Layout (every page)               | Acceptable                     |
| next-intl 3.x        | ~12 kB           | Layout                            | Acceptable                     |
| react-hook-form + zod| ~25 kB combined  | Forms only                        | Acceptable per-page            |

### Bundle checks

- [ ] Run `pnpm build` and inspect `.next/analyze/` (add `@next/bundle-analyzer` in a follow-up)
- [ ] No public route exceeds **150 kB JS gzipped**
- [ ] No app route exceeds **300 kB JS gzipped**
- [ ] Stripe SDK appears ONLY in onboarding/payment chunks
- [ ] framer-motion appears in chunks but NOT in the shared layout chunk (verify with bundle analyzer)

---

## INP — interaction risk areas

| Surface                                    | Concern                            | Verification |
|--------------------------------------------|------------------------------------|--------------|
| `/menu` FilterChips                        | Re-render on every chip click      | Throttled; chips are pure → OK in source |
| `/app/menu` DishCardGrid + basket          | Updating selection state across many cards | Confirm React.memo on DishCard or split state |
| `/app/subscription` Plan change dialog     | Heavy animations on open           | Use `transform`-only animations |
| `/faq` search filter                       | Debounce / not? Currently filters synchronously on every keystroke | Add `useDeferredValue` if slow on long lists |

- [ ] Manually verify INP < 200 ms on each interaction via DevTools Performance panel

---

## Image optimization

| Item                                  | Status (from source)                  |
|---------------------------------------|---------------------------------------|
| All `<Image>` has `width`+`height` or `fill` | ✅ (all 10 usages use `fill` inside aspect-locked parents) |
| `priority` on hero images             | ✅ Hero, AboutHero, how-it-works/Hero, marketing/Logo (Logo is small but `priority` is fine) |
| `priority={priority}` on first DishCardGrid item | Currently a prop — confirm it's set to `true` on the first card from the parent |
| `sizes` attribute on every fluid image| ✅ Every `<Image fill>` has `sizes`   |
| `loading="lazy"` on below-the-fold    | next/image default — automatic       |
| Format preference (AVIF/WebP)         | next/image handles negotiation automatically |
| Source resolution > rendered size     | Unsplash URLs use `?w=1600&q=80` — appropriate. Replace with own CDN at launch. |

---

## Critical CSS / above-the-fold

- Tailwind v4 generates CSS scoped to used utilities
- `globals.css` defines design tokens; consider inlining the `:root` block
- [ ] Check Lighthouse "Eliminate render-blocking resources" suggestions
- [ ] Verify `<link rel="preload" as="image">` on hero photo on `/` (Next.js adds this for `priority` images)

---

## Third-party scripts

Currently planned (from foundation report §Known gaps):
- Plausible (analytics, anonymous)
- PostHog (analytics, with consent)

Status: components in `src/components/analytics/` exist. They MUST:

- [ ] Load `async` / `defer`
- [ ] Be guarded by consent (`useConsent()`) — to be verified at runtime
- [ ] NOT block the main thread on first paint

---

## Performance checklist (release gate)

- [ ] Lighthouse Performance ≥ 90 on `/`
- [ ] Lighthouse Performance ≥ 85 on every public route
- [ ] Lighthouse Accessibility ≥ 95 on every route
- [ ] Lighthouse Best Practices ≥ 95
- [ ] Lighthouse SEO ≥ 95
- [ ] LCP < 2.5 s on simulated Slow 4G
- [ ] INP < 200 ms on every interaction tested
- [ ] CLS < 0.1
- [ ] Total JS gzipped < 150 kB on landing
- [ ] Total CSS gzipped < 30 kB on landing
- [ ] No console errors or warnings during navigation
- [ ] No `404` for `/apple-touch-icon.png` or `/og-default.svg` (see foundation §Known gaps)

---

## How to run Lighthouse against this app

```bash
pnpm build && pnpm start
# in a second terminal:
pnpm exec lighthouse http://localhost:3000/ \
  --output html \
  --output-path ./tests/perf/landing-fr.html \
  --view
```

(Lighthouse CLI is not currently a dependency — install via `npm i -g lighthouse`
or rely on Chrome DevTools' built-in Lighthouse panel.)
