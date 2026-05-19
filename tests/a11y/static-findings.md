# Static accessibility findings — grep audit

Date: 2026-05-19
Auditor: agent 15 (QA)
Method: read-only grep + targeted file reads against `src/**`

This file lists every finding produced by the static audit. Severity:
- **CRITICAL** — blocks WCAG 2.2 AA conformance; must fix before release
- **HIGH** — likely to fail axe; should fix before release
- **MEDIUM** — quality / consistency; fix in the next iteration
- **LOW** — nit / informational

## Summary

| Severity | Count |
|----------|-------|
| CRITICAL | 0     |
| HIGH     | 2     |
| MEDIUM   | 3     |
| LOW      | 2     |

---

## HIGH-1 · Nested `<main>` landmark on `/how-it-works`

- **File:** `src/app/[locale]/(public)/how-it-works/page.tsx:32`
- **Issue:** The page renders its own `<main>` element while the parent
  `(public)/layout.tsx` (line 9) already wraps `{children}` in
  `<main id="main">`. Two nested `<main>` landmarks fail
  [WCAG 1.3.1 / ARIA landmark rules](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/).
- **Severity:** HIGH (axe-core flags this as `landmark-no-duplicate-main`)
- **Fix:** Replace the inner `<main>` with `<>` (Fragment) or `<div>`. The
  `(public)/layout.tsx` already provides the landmark.

---

## HIGH-2 · framer-motion components do not respect `prefers-reduced-motion`

- **Files (framer-motion in use):**
  - `src/components/landing/Hero.tsx`
  - `src/components/landing/Reveal.tsx`
  - `src/components/auth/MagicLinkInfo.tsx`
  - `src/components/auth/VerifyClient.tsx`
  - `src/components/auth/EmailForm.tsx`
  - `src/components/onboarding/AddressForm.tsx`
  - `src/components/onboarding/PlanSelector.tsx`
  - `src/components/onboarding/ProgressIndicator.tsx`
  - (and more — 9 files total)
- **Issue:** The global CSS in `globals.css:135-143` only resets CSS
  `animation-duration` / `transition-duration`. Framer-motion drives animations
  imperatively from JavaScript and ignores these CSS overrides. Only
  `src/components/how-it-works/RevealOnView.tsx` correctly calls
  `useReducedMotion()` and short-circuits its motion.
- **Severity:** HIGH (WCAG 2.3.3 Animation from Interactions)
- **Fix options:**
  1. Wrap framer-motion with `<MotionConfig reducedMotion="user">` at a high
     point in the tree (e.g. inside `[locale]/layout.tsx`). This is the
     simplest and most complete fix — framer-motion then auto-disables
     transforms and uses immediate state changes.
  2. Audit each component that uses `motion.*` and add `useReducedMotion()` +
     short-circuit, similar to `RevealOnView`.
- **Recommendation:** Option 1 (one-line, project-wide).

---

## MEDIUM-1 · Hardcoded English aria-labels in i18n surfaces

- **Files & lines:**
  - `src/components/auth/SignupForm.tsx:143` — `aria-label={showPassword ? 'Hide password' : 'Show password'}`
  - `src/components/auth/PasswordForm.tsx:133` — same
  - `src/components/onboarding/ProgressIndicator.tsx:64` — `aria-label="Onboarding progression"`
  - `src/components/pricing/PlanCards.tsx:19` — `aria-label="Formules d'abonnement"` (FR)
  - `src/components/pricing/ComparisonTable.tsx:102,112` — `aria-label="Inclus"` / `"Non inclus"` (FR)
  - `src/components/marketing/Header.tsx:66,115` — `aria-label="Primary"` / `"Mobile"` (EN)
  - `src/components/marketing/Footer.tsx:112,121` — `aria-label="Instagram"` / `"Email"` (acceptable as proper nouns)
  - `src/components/marketing/Logo.tsx:21` — `aria-label="Foodly"` (proper noun, OK)
  - `src/components/auth/StepIndicator.tsx:21` — `aria-label="Onboarding steps"` (EN)
  - `src/components/landing/Testimonials.tsx:68` — `aria-label="Note 5 sur 5"` (FR)
  - `src/components/app/AppHeader.tsx:31` — `aria-label="App"` (EN)
  - `src/components/app/account/AccountTabs.tsx:24` — `aria-label="Account sections"` (EN)
  - `src/components/app/menu-selection/FilterBar.tsx:16` — `aria-label="Filtres"` (FR)
- **Issue:** Screen readers will announce these in the wrong language for
  users on a different locale (WCAG 3.1.2 Language of Parts).
- **Severity:** MEDIUM
- **Fix:** Move each label to `messages/{fr,en,pt}.json` and read via
  `useTranslations()`. Proper nouns ("Foodly", "Instagram", "Email") can stay
  hardcoded.

---

## MEDIUM-2 · Outline-none patterns without focus-visible recovery (2 cases)

- **Files & lines:**
  - `src/components/faq/FaqExperience.tsx:176` — `'outline-none placeholder:text-…'` on the search `<input>` inside a wrapper that has `focus-within:ring`. **Acceptable**, the parent ring covers focus, but the inner input still loses its native ring on browsers that don't support `:focus-within` (Safari < 13.1). LOW risk.
  - `src/components/marketing/Logo.tsx:23` — `'group inline-flex … rounded-md outline-none'` on the logo `<Link>` with no `focus-visible:` recovery. The logo has only an `aria-label="Foodly"` and no focus indicator — keyboard users cannot see when it has focus.
- **Severity:** MEDIUM (Logo) / LOW (FaqExperience)
- **Fix:** Add `focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]` to `Logo.tsx:23`.

---

## MEDIUM-3 · Missing `<h1>` on landing page

- **File:** `src/app/[locale]/(public)/page.tsx`
- **Issue:** Landing pages MUST have exactly one `<h1>`. The page composes
  9 components but only `Hero.tsx` declares an `<h1>` (line 79, `motion.h1`).
  This is **correct** — confirmed by reading. The audit initially flagged
  this as missing because `<motion.h1>` doesn't match `<h1` in plain grep.
  **Resolution: NOT A BUG.** Listed here so future audits won't re-flag.
- **Severity:** MEDIUM (downgraded to INFO after manual confirmation)

### Pages with confirmed exactly-one `<h1>` (by inspection)

| Page                 | `<h1>` source                            |
|----------------------|------------------------------------------|
| `/`                  | `Hero.tsx` `motion.h1#hero-heading` ✅    |
| `/comment-ca-marche` | `how-it-works/Hero.tsx` `<h1>` ✅         |
| `/menu`              | `menu-public/MenuHero.tsx` `<h1>` ✅      |
| `/tarifs`            | `pricing/PricingHero.tsx` `<h1>` ✅       |
| `/faq`               | `faq/FaqExperience.tsx` `<h1>` ✅         |
| `/contact`           | `contact/page.tsx` `<h1>` ✅              |
| `/a-propos`          | `about/AboutHero.tsx` `<h1>` ✅           |
| `/auth/*`            | `auth/AuthCard.tsx` `<h1>` ✅             |
| `/onboarding/plan`   | `onboarding/PlanSelector.tsx` `<h1>` ✅   |
| `/app/*` (placeholder) | `placeholder/RoutePlaceholder.tsx` `<h1>` ✅ (placeholder pages only) |
| 404                  | `not-found.tsx` `<h1>` ✅                 |

> **Action item for app/dashboard agent:** the real app pages (history,
> profile, settings, subscription, addresses, payment) still ship the
> placeholder `<h1>` from `RoutePlaceholder.tsx`. Once they are built out,
> each must declare exactly one `<h1>`.

---

## LOW-1 · `<Image alt="">` inside an `aria-label`ed button (DishCard)

- **File:** `src/components/app/menu-selection/DishCard.tsx:74-83`
- **Issue:** `<Image alt="">` inside a `<button aria-label={dish.name[locale]}>`.
  This is **technically correct** (decorative image inside an already-labeled
  interactive element) but per WCAG best practice, `alt=""` should be paired
  with `role="presentation"` for clarity.
- **Severity:** LOW (informational)
- **Fix:** Optional — add `role="presentation"` to the `<Image>` or set
  `alt={dish.name[locale]}` and remove the redundancy.

---

## LOW-2 · Skip-link styling has both `focus:` and no `focus-visible:`

- **File:** `src/app/[locale]/layout.tsx:113-118`
- **Issue:** The skip link uses `focus:not-sr-only focus:fixed …`. Modern
  practice prefers `focus-visible:` so the link is shown only on keyboard
  focus, not mouse focus. Mouse users will see it briefly when clicking the
  page, which is mildly unexpected.
- **Severity:** LOW
- **Fix:** Replace `focus:` with `focus-visible:` in all 6 utility classes
  on that anchor.

---

## Clean checks (no findings)

The following audits ran and produced **no** issues:

- `<img>` raw tag (0 usages — all images go through `next/image`)
- `role="button"` on non-`<button>` elements (0 usages)
- `<div onClick>` without keyboard handling (0 usages)
- Hardcoded hex colors inside `src/components/**/*.tsx` (0 in style code; 1 in
  legal text content `mentions-fr.ts:59` — a postal address string,
  unrelated)
- Color-only meaning (status colors are always paired with an icon and text)
- Form inputs without label association (every `<Input>` / `<input>` has
  `<Label htmlFor>` or `<label htmlFor>`)
- `<html lang>` attribute (set correctly in `[locale]/layout.tsx:107`)
- Toast announcements (Sonner mounted in root layout)
- `<main>` landmark presence (set in all four route group layouts:
  `(public)`, `(auth)`, `(onboarding)`, `(app)`)
- Skip-to-content link present in `[locale]/layout.tsx:113`
- Field errors use `role="alert"` (FieldError, ContactForm, AccountField,
  AddressForm)
- Live regions exist for dynamic content (FAQ search results, subscription
  status banner, address form success)

---

## Pages that could be audited (had source on disk on 2026-05-19)

All 27 routes had source available. The audit ran across:

- Public: `/`, `/menu`, `/comment-ca-marche`, `/tarifs`, `/faq`, `/contact`, `/a-propos`
- Legal: terms, privacy, cookies, mentions (4 routes)
- Auth: login, signup, verify (3 routes)
- Onboarding: plan, address, payment, welcome (4 routes)
- App: dashboard, menu, order, history, subscription, payment, addresses, profile, settings (9 routes)

No page was missing or empty at audit time.
