# Foodly — Foundation Report

> Handover from the **FOUNDATION agent** to the 15 parallel feature & QA agents.
> Working directory: `/Users/denisadam/Documents/dark_kitchen/foodly/`
> Date: 2026-05-19

---

## Quality gates

| Gate | Result | Notes |
|------|--------|-------|
| `pnpm install` | ✅ green | pnpm 10.12.1, Node 24, lockfile generated |
| `pnpm typecheck` | ✅ 0 errors | TS strict + `noUncheckedIndexedAccess` |
| `pnpm lint` | ✅ 0 warnings/errors | ESLint flat config via `@eslint/eslintrc` compat |
| `pnpm build` | ✅ green, 84 pages | 28 routes × 3 locales, 103 kB First Load JS shared |

Build is the hard gate and it is fully green.

---

## ✅ What works

### Stack
- Next.js **15.5.18** (App Router, React 19, patched against CVE-2025-66478)
- TypeScript **5.9** strict (`noImplicitAny`, `noUncheckedIndexedAccess`, etc.)
- Tailwind CSS **v4** via `@tailwindcss/postcss`, CSS-only config in `globals.css`
- next-intl **3.26** (locales: `fr`, `en`, `pt`; default `fr`; prefix `as-needed`)
- Stripe (`@stripe/stripe-js` + `@stripe/react-stripe-js`) installed, no usage yet
- React Hook Form + Zod installed
- Framer Motion + lucide-react ready
- shadcn-style primitives copied locally (no CLI dependency)
- Sonner toaster mounted in `[locale]/layout.tsx`

### Design system (Direction A — Athletic Forest)
- All brand colors in `globals.css` `@theme`: Forest, Forest-deep, Sport Orange (+ hot variant), Cream, Espresso
- Secondary palette: sage, apricot, terracotta
- Neutrals: paper, ink, mist, fog, stone, ash
- Semantic: success, warning, danger
- Fluid type scale (`clamp()`): hero / display / h1-h3 / base / small / eyebrow
- Radii: sm 6 / md 12 / lg 20 / xl 32 / pill
- Easing tokens: `--ease-out-expo`, `--ease-out-quart`
- Duration tokens: fast / normal / slow
- Shadow tokens: soft / elevated / glow-orange
- `prefers-reduced-motion` correctly disables animations
- Custom `:focus-visible` ring (Sport Orange) + WCAG-friendly contrast
- Editorial spacing utilities: `.container-edge`, `.section-y`, `.eyebrow`, `text-balance`

### Typography
- **Display**: Space Grotesk (variable, Google Fonts) — substitute for General Sans, which is not on Google Fonts. To swap to a licensed General Sans, replace the loader in `src/lib/fonts.ts` with a `@fontsource/...` or local font import.
- **Body**: Inter
- **Mono**: JetBrains Mono
- All via `next/font/google` with CSS variables (`--font-display`, `--font-body`, `--font-mono`) and `font-display: swap`.

### i18n
- Locale routing fully wired (`src/i18n/routing.ts`)
- Per-locale slug translations configured for public routes (FR `/comment-ca-marche`, EN `/how-it-works`, PT `/como-funciona`, etc.)
- Middleware at `src/middleware.ts` matching everything except `/api`, `/_next`, `/_vercel`, and static files
- Messages bundles in `messages/{fr,en,pt}.json`
- `common`, `nav`, `footer` namespaces fully populated (FR/EN/PT)
- `auth`, `onboarding`, `app`, `legal` namespaces present as empty objects — feature agents fill them

### Layout & navigation
- Sticky `Header` (public) with: scroll-aware glass effect, primary nav, login button, primary CTA, language switcher, mobile burger via Radix Sheet
- Magazine-style `Footer` on forest-deep with editorial 12-col grid, animated underline link interactions, ambient orange glow, social row, language switcher
- `AppHeader` for authenticated routes (logo / Mon menu / Ma commande / account dropdown)
- Auth layout: centered, no chrome, language switcher in top bar
- Onboarding layout: focused chrome, ready for the progress indicator (onboarding agent owns the indicator)
- Public layout: header + main + footer

### Pages (all build green, all 3 locales)
- Landing `/` — 5-line placeholder (landing agent owns)
- All public routes: `/how-it-works`, `/menu`, `/pricing`, `/faq`, `/contact`, `/about`
- All legal: `/legal/terms`, `/legal/privacy`, `/legal/cookies`, `/legal/mentions`
- All auth: `/auth/login`, `/auth/signup`, `/auth/verify`
- All onboarding: `/onboarding/plan`, `/onboarding/address`, `/onboarding/payment`, `/onboarding/welcome`
- All app: `/app`, `/app/menu`, `/app/order`, `/app/history`, `/app/subscription`, `/app/payment`, `/app/addresses`, `/app/profile`, `/app/settings`
- Localized `not-found.tsx` in the `(public)` group

### SEO
- `metadataBase`, title template `%s — Foodly`, default description from `footer.tagline`
- Open Graph + Twitter card metadata with `/og-default.svg`
- `themeColor` (light + dark) via `viewport` export
- Alternate language URLs declared
- robots/sitemap NOT generated yet — see Gaps below

### Quality of life
- Skip-to-content link
- Sonner toaster with brand styling
- Skeleton, Progress, Tabs primitives ready for menu/order pages
- `cn()` utility in `src/lib/utils.ts`

---

## 🟡 Known gaps (left intentionally for the feature agents)

1. **Landing page content** — placeholder only. LANDING agent owns `src/app/[locale]/(public)/page.tsx`.
2. **Empty i18n namespaces** — `auth`, `onboarding`, `app`, `legal` are intentionally `{}`. Each feature agent populates its own namespace in `messages/fr.json`, `messages/en.json`, `messages/pt.json`.
3. **`/api/sitemap.xml` and `robots.txt`** — not generated. SEO agent should add `src/app/sitemap.ts` and `src/app/robots.ts` (Next 15 file-based conventions).
4. **`favicon.ico` is actually an SVG copy** — a quick placeholder. SEO/branding agent should generate a true `.ico` (16/32/48) from the logo PNG using `sharp` or a service.
5. **`og-default.svg` is an SVG, not a 1200×630 raster** — most platforms accept SVG OG, but Facebook/Slack prefer PNG/JPG. Generate `og-default.jpg` 1200×630 in PNG/JPG to be safe.
6. **General Sans not loaded** — Space Grotesk used as substitute. If real General Sans (Fontshare) is licensed, swap loader in `src/lib/fonts.ts`.
7. **Plausible / PostHog SDK** — not wired. Env vars exist in `.env.example`. Analytics agent should add the loader inside `[locale]/layout.tsx`, guarded by consent.
8. **Cookie consent banner** — not implemented. Consent agent owns.
9. **Onboarding progress indicator** — onboarding layout intentionally leaves a slot; the onboarding agent adds the component (likely server-driven from current path segment).
10. **`next lint` deprecation warning** — Next 16 will require migration to `eslint` CLI directly. Non-blocking for the MVP.
11. **No Apple touch icon** — referenced in metadata as `/apple-touch-icon.png` but file does not exist; will silently 404. Branding agent should produce one.

---

## 🔴 Blockers

None. Foundation is unblocked and ready for feature agents to start in parallel.

---

## 📍 File ownership map

> Foundation only owns: configs, layouts, design tokens, primitives, headers/footers, i18n plumbing, placeholders.
> **Do not let feature agents touch foundation files** unless adding namespaces to `messages/*.json` or registering a new route in `routing.ts`.

| Conceptual agent | Owns |
|---|---|
| **landing** | `src/app/[locale]/(public)/page.tsx` (only) |
| **how-it-works** | `src/app/[locale]/(public)/how-it-works/page.tsx` |
| **menu (public teaser)** | `src/app/[locale]/(public)/menu/page.tsx` |
| **pricing** | `src/app/[locale]/(public)/pricing/page.tsx` |
| **faq** | `src/app/[locale]/(public)/faq/page.tsx` |
| **contact** | `src/app/[locale]/(public)/contact/page.tsx` |
| **about** | `src/app/[locale]/(public)/about/page.tsx` |
| **legal** | `src/app/[locale]/(public)/legal/*/page.tsx` (4 files) |
| **auth** | `src/app/[locale]/(auth)/auth/{login,signup,verify}/page.tsx` (+ `auth` namespace in messages) |
| **onboarding** | `src/app/[locale]/(onboarding)/onboarding/*/page.tsx` (4 files) + `(onboarding)/layout.tsx` progress indicator |
| **app-dashboard** | `src/app/[locale]/(app)/app/page.tsx` |
| **app-menu (the big one)** | `src/app/[locale]/(app)/app/menu/page.tsx` |
| **app-order** | `src/app/[locale]/(app)/app/order/page.tsx` |
| **app-subscription** | `src/app/[locale]/(app)/app/subscription/page.tsx` |
| **app-account** (payment/addresses/profile/settings/history) | `src/app/[locale]/(app)/app/{payment,addresses,profile,settings,history}/page.tsx` |
| **seo/analytics** | `src/app/sitemap.ts`, `src/app/robots.ts`, analytics scripts injection (do **not** mutate the metadata block — extend it) |
| **qa/perf** | Lighthouse, axe, Playwright. Free to add scripts under `tests/` and CI workflows, but do not touch source. |

### Shared design system (everyone reads, no one mutates without coordination)
- `src/app/globals.css` — tokens
- `src/lib/{utils,fonts}.ts`
- `src/components/ui/*` — shadcn primitives
- `src/components/marketing/{Header,Footer,Logo,CtaButton,LanguageSwitcher}.tsx`
- `src/components/app/AppHeader.tsx`
- `src/components/placeholder/RoutePlaceholder.tsx`
- `src/i18n/routing.ts` (extend pathnames only when adding new routes)
- `src/middleware.ts`

### Coordination rules
- Need a new primitive? Add it under `src/components/ui/`; do not redefine variants inline.
- Need a new color/token? Add it in `globals.css` `@theme`. Do not introduce hex literals inside components — use `var(--color-*)`.
- Need a new i18n key? Add it to **all three** locale files in the same PR. Build will fail on missing keys at runtime; lint will not catch this.
- Need a new route? Register it in `routing.ts` `pathnames` so localized slugs work in all 3 languages.

---

## Commands

```bash
cd /Users/denisadam/Documents/dark_kitchen/foodly
pnpm install         # already done
pnpm dev             # http://localhost:3000  → redirects to /fr
pnpm typecheck       # 0 errors
pnpm lint            # 0 warnings
pnpm build           # 84 pages
pnpm format          # prettier write
```

## Routes you can hit right now

- `/` and `/fr` → French landing placeholder
- `/en`, `/pt` → English / Portuguese landing
- `/comment-ca-marche`, `/en/how-it-works`, `/pt/como-funciona` → localized How-it-works
- `/tarifs`, `/en/pricing`, `/pt/precos`
- `/legal/cgv`, `/en/legal/terms`, `/pt/legal/termos`
- `/onboarding/plan`, `/app`, `/auth/login` — all render with their correct shell layout

Foundation is yours. Ship.
