# Agent 15 — QA: Accessibility + UX audit

Date: 2026-05-19
Agent: 15 / 15 (QA — Accessibility + UX)
Mode: static (grep + targeted file reads) — no app run, no deps installed

---

## Executive summary

| Severity | Count | Status |
|----------|-------|--------|
| CRITICAL | 0     | —      |
| HIGH     | 2     | Open   |
| MEDIUM   | 3     | Open   |
| LOW      | 2     | Open   |

The codebase is in **good shape for accessibility**. The foundation set the
right tone (focus-visible rings, semantic landmarks, label association, ARIA
live regions, `prefers-reduced-motion` CSS reset, skip link), and the 14
parallel feature agents broadly followed it. There are **no CRITICAL blockers**
and the issues found can be resolved in a focused single-PR follow-up pass.

The two HIGH findings are both **systemic and one-line fixes**:

1. Double `<main>` landmark on `/how-it-works`.
2. framer-motion bypasses the CSS `prefers-reduced-motion` reset.

Everything else is polish.

---

## Findings — table

| # | Severity | File | Line | Recommendation |
|---|----------|------|------|----------------|
| 1 | HIGH     | `src/app/[locale]/(public)/how-it-works/page.tsx` | 32 | Replace inner `<main>` with `<>` Fragment — `(public)/layout.tsx` already provides the `<main>` landmark. |
| 2 | HIGH     | global (9 framer-motion files) | n/a | Wrap children in `<MotionConfig reducedMotion="user">` inside `src/app/[locale]/layout.tsx`. Single line, fixes every framer-motion call site at once. |
| 3 | MEDIUM   | 14 files with hardcoded aria-labels (see static-findings.md MEDIUM-1) | various | Move labels into `messages/{fr,en,pt}.json` and read via `useTranslations()`. Proper nouns (Foodly, Instagram, Email) may stay. |
| 4 | MEDIUM   | `src/components/marketing/Logo.tsx` | 23 | Add `focus-visible:ring-2 focus-visible:ring-[color:var(--color-sport-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]` to the Logo `<Link>`. |
| 5 | MEDIUM   | placeholder app pages (history/profile/settings/subscription/addresses/payment) | n/a | When app agent fills these in, ensure each page declares exactly one `<h1>` (not delegated to `RoutePlaceholder.tsx`). |
| 6 | LOW      | `src/components/app/menu-selection/DishCard.tsx` | 76 | `<Image alt="">` is acceptable inside an aria-labeled `<button>`, but adding `role="presentation"` makes the intent explicit. |
| 7 | LOW      | `src/app/[locale]/layout.tsx` | 113–118 | Skip link uses `focus:` instead of `focus-visible:` — mouse focus briefly shows the link. Switch to `focus-visible:` on all 6 utility classes. |

Full evidence (file paths, code excerpts, fix rationale) lives in
[`tests/a11y/static-findings.md`](../tests/a11y/static-findings.md).

---

## Clean checks (no findings)

The following high-value checks ran and produced zero issues:

- Raw `<img>` tags (0 — everything uses `next/image`)
- `role="button"` on non-`<button>` elements (0)
- `<div onClick>` without keyboard handling (0)
- Hardcoded hex colors in components (1, in a legal **content** string — not a styling violation)
- Color-only status meaning (every status color is paired with icon + text)
- Form input → label association (every input has `<Label htmlFor>` or `<label htmlFor>`)
- Form errors announced (`FieldError`, `ContactForm`, `AccountField`, `AddressForm` all use `role="alert"`)
- `<html lang>` set correctly (driven by route param)
- Skip-to-content link present in root locale layout
- `<main>` landmark present in all four route group layouts
- Live regions exist for dynamic content (FAQ search, status banner, address out-of-zone)
- Focus-visible rings on all interactive primitives (Button, Input, Select, Tabs, Accordion, Dialog, DropdownMenu, Sheet) — verified by grep

---

## Manual audit reference

The static audit cannot cover live keyboard tab order, screen reader speech,
reduced-motion behaviour, color contrast at the rendered pixel, or mobile
touch hit-targets. A complete playbook is in:

→ [`tests/a11y/manual-audit.md`](../tests/a11y/manual-audit.md)

It is organized as a checklist per route, with screen-reader-specific
expectations and a 14-pair color-contrast verification matrix derived from the
design tokens in `globals.css`.

---

## Lighthouse readiness reference

The Lighthouse / Core Web Vitals pre-flight, bundle-size budget, image
optimization, and INP-risk inventory are in:

→ [`tests/perf/lighthouse-checklist.md`](../tests/perf/lighthouse-checklist.md)

Key points:
- LCP elements identified per route (hero images on `/`, `/comment-ca-marche`, `/a-propos`)
- `priority` flag verified on all above-the-fold images
- Stripe SDK should code-split — needs runtime verification
- framer-motion should not land in the shared layout chunk — needs runtime verification

---

## Automated harness ready to run

A Playwright + @axe-core/playwright spec is committed at:

→ [`tests/a11y/axe.spec.ts.template`](../tests/a11y/axe.spec.ts.template)

It walks all 25 FR routes and asserts zero WCAG 2.2 A + AA violations. The
file is named `.template` so it does **not** get picked up by `tsc` /
`next build` (its imports would otherwise fail with the missing
`@playwright/test` and `@axe-core/playwright` modules). Once the QA owner
adds those deps, rename it to `axe.spec.ts`. Full instructions in
[`tests/a11y/README.md`](../tests/a11y/README.md).

---

## Pages audited (source available on disk at audit time)

All 27 routes had source. Nothing was skipped due to missing files.

| Group     | Routes                                                                              |
|-----------|-------------------------------------------------------------------------------------|
| Public    | `/`, `/menu`, `/comment-ca-marche`, `/tarifs`, `/faq`, `/contact`, `/a-propos`      |
| Legal     | `/legal/cgv`, `/legal/confidentialite`, `/legal/cookies`, `/legal/mentions-legales` |
| Auth      | `/auth/login`, `/auth/signup`, `/auth/verify`                                       |
| Onboarding| `/onboarding/plan`, `/onboarding/address`, `/onboarding/payment`, `/onboarding/welcome` |
| App       | `/app`, `/app/menu`, `/app/order`, `/app/history`, `/app/subscription`, `/app/payment`, `/app/addresses`, `/app/profile`, `/app/settings` |

Coverage = **100% of routes that existed in the foundation handover**.

> The five "account" app routes (history, payment, addresses, profile,
> settings) currently render the foundation's `RoutePlaceholder`. Their h1 is
> contributed by the placeholder; once the app-account agent finalizes them in
> a follow-up iteration, re-run this audit.

---

## Suggested follow-up — concrete TODOs for the next pass

These are scoped, small, and can be done in a single follow-up branch.

### Follow-up A · One-liner systemic fixes (HIGH severity)

1. **Remove duplicate `<main>` landmark** on `/comment-ca-marche`.
   - File: `src/app/[locale]/(public)/how-it-works/page.tsx`
   - Change `<main>` → `<>` and matching closing tag.

2. **Wrap framer-motion in `<MotionConfig reducedMotion="user">`**.
   - File: `src/app/[locale]/layout.tsx`
   - Import `MotionConfig` from `framer-motion`. Wrap `{children}` (and the
     skip-link + Toaster) inside it. This auto-honors `prefers-reduced-motion`
     for every `motion.*` in the tree.

### Follow-up B · i18n the aria-labels (MEDIUM)

Move the 14 hardcoded aria-labels (see static-findings.md MEDIUM-1) to the
`a11y` namespace in `messages/{fr,en,pt}.json`. Suggested keys:

- `a11y.hide_password`, `a11y.show_password`
- `a11y.onboarding_progress`, `a11y.onboarding_steps`
- `a11y.nav_primary`, `a11y.nav_mobile`, `a11y.nav_app`, `a11y.nav_account_sections`
- `a11y.rating_label` (with placeholder for value)
- `a11y.filter_bar`, `a11y.plans_list`, `a11y.comparison_included`, `a11y.comparison_not_included`

### Follow-up C · Polish (LOW)

- Add `focus-visible` ring to the Logo `<Link>` (`marketing/Logo.tsx:23`).
- Switch skip-link `focus:` utilities to `focus-visible:` in
  `[locale]/layout.tsx:113-118`.
- Add `role="presentation"` to `<Image alt="">` in
  `app/menu-selection/DishCard.tsx:74`.

### Follow-up D · After the app-account pages are filled in

Re-run this audit, paying particular attention to:

- New `<h1>` on each of `/app/{history,profile,settings,subscription,addresses,payment}`
- Tab order across complex composed forms (subscription change, address book)
- Modal focus traps in `ChangePlanDialog`, `DishDetailDialog`, `ConfirmDialog`
- aria-live announcements for the basket counter on `/app/menu`

### Follow-up E · Once dependencies are allowed to be added

- Install `@playwright/test` + `@axe-core/playwright`
- Run `tests/a11y/axe.spec.ts` against the live dev server
- Address any axe violations that the static audit could not detect (live
  contrast, dynamic ARIA values, computed accessible names)
- Wire into CI as a quality gate

---

## Files this agent created (read-only deliverables)

- `tests/a11y/README.md` — how to run, what was covered
- `tests/a11y/axe.spec.ts.template` — Playwright + axe spec (rename to `.ts` after deps install)
- `tests/a11y/manual-audit.md` — manual audit playbook
- `tests/a11y/static-findings.md` — full evidence for every finding
- `tests/perf/lighthouse-checklist.md` — performance pre-flight
- `_AGENT_REPORTS/15-qa-accessibility.md` — this report

No source file outside `tests/` and `_AGENT_REPORTS/` was modified.
No dependencies were added.
No `package.json`, `tsconfig.json`, `next.config.ts`, messages, i18n, lib,
components, or pages were touched.
