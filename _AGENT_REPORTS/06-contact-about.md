# Agent 06 — Contact + About

> Owner: AGENT 6/15 (CONTACT-ABOUT)
> Status: **shipped, green**
> Date: 2026-05-19

---

## Quality gates

| Gate | Result | Notes |
|------|--------|-------|
| `pnpm typecheck` | clean | 0 errors |
| `pnpm lint` | clean for owned files | the two `MagicLinkInfo.tsx` warnings come from another agent's surface (auth), not from this PR |
| `pnpm build` | green | `/[locale]/contact` 11 kB / 182 kB First Load · `/[locale]/about` 3.49 kB / 122 kB First Load · all 3 locales (`fr`, `en`, `pt`) prerendered as SSG |

---

## Files created

### Contact
- `src/components/contact/dict.ts` — local i18n dict (FR / EN / PT) for heading, form labels, validation messages, subject options, toast, sidebar, partner band.
- `src/components/contact/ContactForm.tsx` — **client** component. `react-hook-form` + `zod` resolver. Locale-aware schema (errors built from the `copy` object). UI-only submit: `await new Promise(r => setTimeout(r, 800))`, then success Toast via Sonner, form reset. Accessible: `aria-invalid`, `aria-describedby`, inline `role="alert"` errors. Sport-Orange focus ring inherited from the design system.
- `src/components/contact/ContactSidebar.tsx` — Forest-background info card with ambient orange + sage glows. lucide icons (Mail / MessageCircle / MapPin / Clock). Email is a `mailto:` link. WhatsApp number normalized to digits for `wa.me/` link.
- `src/components/contact/PartnerBand.tsx` — bottom band on Cream. 3 columns: Producteurs / Nutritionnistes / Chefs invités. Each card has number eyebrow, title, body, and an animated `partners@foodly.app` mailto CTA with `ArrowUpRight` micro-animation on hover.

### About
- `src/components/about/dict.ts` — local i18n dict (FR / EN / PT) for hero, manifesto (5 paragraphs + pullquote), 4 team members, 5 producers, 3 commitment blocks, join CTA.
- `src/components/about/AboutHero.tsx` — editorial 2-column hero with H1 set up to clamp to ~88px, lede max-width 55ch, side photo via `next/image` (Unsplash whitelisted in `next.config.ts`) at `aspect-[4/5]` / `lg:aspect-[3/4]`, `priority`, `sizes` set.
- `src/components/about/Manifesto.tsx` — narrative section on Paper background. Sticky title column on desktop. Body column max-width 65ch, line-height 1.7. First paragraph uses a `first-letter` drop cap in Forest/Display font. Sport-Orange-accented pull quote between paragraphs 3 and 4.
- `src/components/about/TeamSection.tsx` — 4 cards on Cream. Square aspect avatar (grayscale → color on group hover, slight scale via compositor transform). Numbered eyebrow. Note: avatar host `i.pravatar.cc` is **not** in `next.config.ts` `remotePatterns`; rather than touch the foundation config (forbidden), I use a plain `<img>` with a single inline ESLint disable. Avatars are small lazy-loaded portraits, no LCP impact.
- `src/components/about/ProducersMap.tsx` — vertical "map-style" list on Forest-Deep background with ambient glows. Each row has an indexed MapPin pin and a vertical connector line that stops at the last item. Two-column layout on desktop with a sticky title column.
- `src/components/about/Commitments.tsx` — 3-column grid on Cream. Each card has a tinted icon tile using `color-mix(in oklab, ...)` against the secondary palette (sage / terracotta / sport-orange), numbered eyebrow.
- `src/components/about/JoinCta.tsx` — Forest band with a primary Sport-Orange button (`Button asChild` wrapping a `mailto:jobs@foodly.app` anchor) and `ArrowUpRight` icon.

### Pages
- `src/app/[locale]/(public)/contact/page.tsx` — server component. Loads copy, sets request locale, renders 2-col grid (form / sidebar) and the partner band. `generateMetadata` returns the localized `Contact` title and intro.
- `src/app/[locale]/(public)/about/page.tsx` — server component. Loads copy, renders hero → manifesto → team → producers → commitments → join CTA. `generateMetadata` returns the localized `About` title and hero lede.

---

## Design decisions worth flagging

1. **No backend wiring** — the contact form is explicit UI demo with the `ui_only_note` printed under the textarea in all 3 locales. Hooking it to Resend / a serverless endpoint is a one-function change inside `ContactForm.onSubmit`.
2. **Locale-aware zod schema** — schema is rebuilt per render via `buildSchema(copy)` so validation messages are translated. No string keys leak into the schema.
3. **Subject value vs label** — internal enum (`general | order_issue | diet | partnership | other`) so the future backend gets stable values regardless of locale, while labels stay localized.
4. **No i18n namespaces touched** — all copy lives in two new `dict.ts` files. `messages/{fr,en,pt}.json` were not modified, matching the local-dict pattern set by the LANDING agent.
5. **Avatars** — using `i.pravatar.cc` placeholders for v1. Switching to real PNG/WebP assets would require either adding them to `/public` (next/image friendly) or extending the foundation's `remotePatterns`. I deliberately did not touch the foundation config.
6. **Skip-link target** — the public layout already exposes `<main id="main">`, so my pages do **not** redeclare `id="main"`. They render fragments / sections directly inside the layout's main.
7. **Anti-template signals**: drop cap on the manifesto, pullquote on a Sport-Orange rule, grayscale→color group hover on team avatars, vertical timeline pin layout for producers, ambient blur glows on dark sections, numbered eyebrows everywhere, icon tiles using `color-mix` for tinted backgrounds. No uniform gray cards, no centered hero.

---

## Routes verified

- `/contact`, `/en/contact`, `/pt/contacto`
- `/a-propos`, `/en/about`, `/pt/sobre`

All six prerender as SSG and pass type/lint.
