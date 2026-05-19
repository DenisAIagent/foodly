# Foodly accessibility audit

This folder is the **QA + accessibility audit harness** for the Foodly MVP, owned by
agent 15. It contains:

| File                       | What it does                                                                          |
|----------------------------|---------------------------------------------------------------------------------------|
| `README.md`                | You are here. Audit scope, how to run.                                                |
| `axe.spec.ts.template`     | Playwright + @axe-core/playwright spec — rename to `.ts` and run when deps are added  |
| `manual-audit.md`          | Step-by-step manual audit playbook (keyboard / SR / contrast)                         |
| `static-findings.md`       | Static findings recorded by the grep audit run on 2026-05-19                          |

> The audit was performed **without installing any new dependencies**. The
> Playwright + axe spec is committed with a `.template` suffix so it does
> **not** break the current TypeScript build (which would otherwise fail on
> the missing `@playwright/test` and `@axe-core/playwright` imports). Once
> the QA owner installs those deps, simply rename the file to `axe.spec.ts`.

## How to run later (after deps are added)

```bash
# install
pnpm add -D @playwright/test @axe-core/playwright
pnpm exec playwright install --with-deps chromium

# activate the spec (one-time)
mv tests/a11y/axe.spec.ts.template tests/a11y/axe.spec.ts

# run dev server in one terminal
pnpm dev

# in a second terminal — runs axe across all critical pages
pnpm exec playwright test tests/a11y/axe.spec.ts
```

The spec targets the dev server on `http://localhost:3000` and walks the most
important routes (landing, public surfaces, auth, onboarding, app). Each page is
asserted against the **WCAG 2.2 A + AA** ruleset.

## What was audited statically (without running the app)

See `static-findings.md`. Audit covered:

1. Missing/empty `alt` on `<Image>` / `<img>` elements
2. Icon-only buttons missing accessible name
3. Form input → label association
4. Color-only meaning
5. Focus visibility (`outline-none` without `focus-visible:ring`)
6. Heading hierarchy per page (single h1, no skipped levels)
7. `role="button"` misuse on non-button elements
8. Reduced motion handling for framer-motion components
9. Hardcoded hex colors inside components (token policy)
10. `lang` attribute on the document

## What needs the running app (manual audit)

See `manual-audit.md`. These cannot be checked from source alone:

- Live focus indicator visibility (depends on rendered background contrast)
- Tab order across complex composed forms and Radix portals
- Screen reader announcement of dynamic state (basket, toasts, validation)
- Reduced-motion behavior end-to-end (framer-motion components are the risk)
- Color contrast of every actual rendered token pair
- Mobile keyboard / touch behaviour
