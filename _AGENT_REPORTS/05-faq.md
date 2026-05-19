# Agent 05 — FAQ

> PRD 7.5. Search-enabled FAQ with 36 questions across 6 categories,
> trilingual (FR/EN/PT), Schema.org FAQPage JSON-LD on every locale.

---

## Deliverables shipped

### Files created
- `src/data/faq-questions.ts` — single source of truth: 6 categories × 6 entries (FR/EN/PT), plus a flat list helper for search/JSON-LD.
- `src/components/faq/FaqExperience.tsx` — client component: hero with `H1` + search, sticky category nav (with IntersectionObserver-driven active state), accordion list per category, empty state.
- `src/components/faq/FaqContactCta.tsx` — server component: forest-deep editorial CTA → `/contact`.

### Files modified
- `src/app/[locale]/(public)/faq/page.tsx` — server page: metadata, JSON-LD injection, locale resolution, embeds `FaqExperience` + `FaqContactCta`.
- `messages/{fr,en,pt}.json` — added the `faq` namespace (eyebrow, hero copy, search labels, results counts, empty state, categories label, CTA copy). Did not touch other namespaces.

### Files left untouched (foundation / other agents)
- `src/components/ui/accordion.tsx` reused as-is.
- No new dependencies installed.

---

## Structure decisions

- **Server vs client**: page is a server component. JSON-LD lives in the server tree so crawlers reading rendered HTML (and the Next.js prerender output) always see it. The whole interactive surface is wrapped in a single client component (`FaqExperience`) so React hydration is bounded and the rest of the page (header, footer, CTA, JSON-LD) stays static.
- **Search**: client-side accent-insensitive substring match across question + answer in the active locale. Normalises with `NFD` + diacritics strip, so "résiliation" matches a query of "resiliation".
- **Sticky category nav**: positioned `sticky top-16 sm:top-20` to align with the foundation header height. IntersectionObserver with `rootMargin: -30% 0px -55% 0px` highlights the section whose midline is closest to the viewport centre. On mobile it horizontally scrolls without scrollbar chrome. The active-state Sport Orange underline animates on `transform: scaleX` (compositor-friendly per coding rules).
- **Anchored scroll**: header-aware offset of 96px on category click.
- **Accordion**: Radix-based, with chevron rotate + open animation already provided by the UI primitive. Overridden trigger styling to use the display font, larger size, hover/open colour shift to Sport Orange.
- **Empty state**: dashed-border surface with an editorial empty title + invitation to try another keyword or write in.

---

## Schema.org FAQPage

JSON-LD is injected on **every locale** (FR/EN/PT), not just FR. Rationale: each locale has its own URL, so each market should be independently indexable. The schema uses the standard `FAQPage` → `mainEntity` → `Question` → `acceptedAnswer` (`Answer`) shape with all 36 questions for the requested locale.

Implementation: `dangerouslySetInnerHTML` with `JSON.stringify` of a typed payload built from the hard-coded dataset. No injection surface (no user input goes into the schema).

---

## Content (36 questions)

6 categories × 6 questions each, with 1–3 sentence answers in FR/EN/PT:

- **Le service / The service / O serviço** — what is Foodly, delivery zones, what makes it different, who cooks, trial, support.
- **Les plats / The dishes / Os pratos** — 10 fixed dishes, storage 0–4°C / 7-day shelf life, reheating, sourcing, weekly rotation, portion sizes.
- **La livraison / Delivery / Entrega** — Monday window, absent handling with safe drop, free delivery, address change cut-off, recyclable packaging, live tracking.
- **L'abonnement / Subscription / Assinatura** — monthly = no commitment, annual = 12 months with 12% off, skip week, pause up to 8 weeks, cancel, plan switch, gift cards.
- **Paiement & facturation / Payment & billing / Pagamento e faturação** — Stripe + Apple/Google Pay + SEPA on annual, billing Sundays, NIF-enabled invoices, retry on failure, refund policy, promo codes.
- **Régimes spéciaux & allergènes / Diets & allergens / Dietas e alergénios** — diet filters, 14 allergens flagged, all-vegan week, protein 25–40g, kid-friendly, pregnancy-safe pictogram.

Tone: PRD-aligned, second person tu/you/tu, short sentences, concrete details (specific °C, gram ranges, deadlines).

---

## Design quality bar

- Hero is subtle: soft orange blur behind H1, italic Sport Orange accent on the second clause, eyebrow in mono uppercase, search input gets the visual emphasis (paper surface, rounded pill, focus ring on Sport Orange + soft → elevated shadow lift on focus).
- Category nav uses scale-x underline animation, not background fill — keeps the rail editorial.
- Each category gets a numeric eyebrow (`01`, `02`, …) for grid-breaking editorial composition.
- Accordion items: large click target (`py-6`), display font for questions, ash body text with 1.7 line-height for answers, hover + open state coloured Sport Orange.
- Generous vertical rhythm between categories (`gap-20 sm:gap-24`).
- End CTA: forest-deep surface with dual orange + sage ambient blurs, eyebrow + H2 + body + pill CTA aligned at the bottom on `md+`.
- All animation runs on `transform` / `opacity` / `background-color`. Reduced-motion is honoured globally via `globals.css`.
- All colours read from CSS custom properties — no hex literals introduced.

---

## i18n

- All UI strings live in the `faq` namespace of `messages/{fr,en,pt}.json` with ICU plural messages for the search-results count (`results_count_one` / `results_count_other`).
- Question & answer content lives in `src/data/faq-questions.ts` (locale-keyed strings per entry), not in `messages/*.json` — keeps the locale files navigable.
- Page metadata uses the `faq` namespace title + subtitle as title/description.

---

## Quality gates

| Gate | Result |
|------|--------|
| `pnpm typecheck` | ✅ 0 errors |
| `pnpm lint` (whole project) | ✅ 0 errors for FAQ files; pre-existing warning in `src/components/auth/MagicLinkInfo.tsx` is from another agent. |
| `pnpm lint` scoped to FAQ files | ✅ 0 warnings, 0 errors |
| `pnpm build` | ⚠️ Currently red because of the **auth agent's** `SignupForm.tsx` (unused `UseFormRegisterReturn` import) and `MagicLinkInfo.tsx` (unused eslint-disable). My files compile clean. |

---

## Files (absolute paths)

- `/Users/denisadam/Documents/dark_kitchen/foodly/src/app/[locale]/(public)/faq/page.tsx`
- `/Users/denisadam/Documents/dark_kitchen/foodly/src/components/faq/FaqExperience.tsx`
- `/Users/denisadam/Documents/dark_kitchen/foodly/src/components/faq/FaqContactCta.tsx`
- `/Users/denisadam/Documents/dark_kitchen/foodly/src/data/faq-questions.ts`
- `/Users/denisadam/Documents/dark_kitchen/foodly/messages/fr.json` (added `faq` namespace)
- `/Users/denisadam/Documents/dark_kitchen/foodly/messages/en.json` (added `faq` namespace)
- `/Users/denisadam/Documents/dark_kitchen/foodly/messages/pt.json` (added `faq` namespace)
