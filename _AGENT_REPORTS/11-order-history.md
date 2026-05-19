# Agent 11/15 — Order in progress + History

> Status: shipped. PRD §7.11 (`/app/order`) and §7.12 (`/app/history`) are fully
> built with no shared-file edits, no new deps, and a local i18n dict so the
> three agent-owned `messages/*.json` slots stay untouched.

## Files owned & created

### Pages (replaced placeholders)

- `src/app/[locale]/(app)/app/order/page.tsx`
- `src/app/[locale]/(app)/app/history/page.tsx`

### Data

- `src/data/sample-orders.ts` — 12 weeks spread May 2024 → May 2026; 9 delivered,
  2 paused, 1 cancelled; each entry exposes 10 real dish ids (resolved against
  `sample-dishes.ts`) plus 4 mini-thumbnail Unsplash URLs (180 × 180, q=70).
  Helpers: `getOrderById`, `listOrderYears`.

### Order components — `src/components/app/order/`

- `dictionary.ts` — FR / EN / PT copy, status step enum, `getOrderDict`,
  `parseStatus`, `STEP_ORDER`, `stepIndex`.
- `OrderStatusTimeline.tsx` — horizontal 5-step timeline (md+) with gradient
  connector (Forest → Sport Orange) and an animated current-node pulse, plus a
  vertical layout for narrow viewports. Server component, derives state from
  `current` + `STEP_ORDER` only.
- `OrderDishList.tsx` — 10-dish card with image 64 × 64, name, allergen pills,
  macro line in mono, hover row tint, allergen i18n labels keyed by locale.
- `OrderAddressCard.tsx` — 2 × 2 grid with address, créneau (accent surface in
  Sport Orange), livreur with tel: link, gestion d'absence copy.
- `OrderTrackerCard.tsx` — static SVG route (Caparica → Lisbon), 4 named stops,
  gradient active path, courier puck positioned by step ratio. Includes the
  required "v2" note pill.
- `OrderTipsCard.tsx` — side card on Forest-deep gradient surface with two
  ambient orbs, 3 numbered tips.
- `ReportProblemDialog.tsx` — `react-hook-form` + `zod` (already in deps), opens
  a `Dialog`, validates subject ≥ 3 and message ≥ 20, simulates submit and
  emits the PRD-specified toast ("Reçu. On revient vers toi en moins de 2h.")
  via sonner.
- `DebugStatusToggle.tsx` — only rendered when `?debug=1`, lets reviewers swap
  states by clicking pills that point to `/app/order?status=<step>&debug=1`.

### History components — `src/components/app/history/`

- `dictionary.ts` — FR / EN / PT copy, locale-aware week range formatter (FR
  "Semaine du 11 au 17 mai 2026", EN "Week of May 11 – 17, 2026", PT "Semana de
  11 a 17 de maio de 2026"), and `formatEuros` using `Intl.NumberFormat`.
- `HistoryList.tsx` — client component owning filter state (year, status),
  pagination (`PAGE_SIZE = 12`, prev/next only — no number spam), selected-row
  state, modal trigger, empty state surface (kept for completeness even though
  default data has 12 rows).
- `HistoryDetailDialog.tsx` — full recap modal with editorial gradient header
  (Forest-deep + Sport Orange glow), status pill with icon, compact timeline
  (Delivered → 3 steps green; Cancelled / Paused → 2 steps with red
  "interrupted" marker), 2-column dishes grid, address card, invoice CTA
  (placeholder `href="#"`, disabled for non-delivered orders).

## Design quality bar — choices

- Timeline nodes use Forest-filled circles with `Check` for done, a Sport
  Orange ring + pulsing puck for current, Mist outline for upcoming.
  Connector is a real gradient (Forest → Sport Orange) that fills with
  `progress` percentage — not a one-color line.
- Mobile timeline collapses to a vertical chain with the same node design and
  segment color states.
- History rows: dense but elegant. Thumbnails are stacked-and-overlapped
  avatars (4 mini dishes), total in mono tabular nums, hover row tint in
  Forest 4 % wash, arrow nudges 2 px on hover.
- Detail modal opens with editorial banner instead of a flat title — keeps
  the "premium, intentional" bar from the design rules.
- Pagination uses prev/next + page count only (no page-number spam),
  consistent with the "minimal buttons" requirement.
- Status badges differ across the row (small pill with dot) and the modal
  (larger pill with icon), so the modal feels like an upgrade rather than a
  repeated chrome element.
- All colours via `var(--color-*)` tokens. Zero hex literals at call sites.

## i18n

- All copy is provided in FR, EN, PT via local dictionaries (same pattern as
  `components/menu-public/dictionary.ts` and `components/contact/dict.ts`).
- No edits to `messages/{fr,en,pt}.json`. The empty `app` namespace is
  preserved for future consolidation.

## Search params + demo controls

- `/app/order?status=selection-validated|preparation|in-kitchen|in-delivery|delivered`
  (default `preparation`).
- `/app/order?debug=1` renders the `DebugStatusToggle` at the bottom with
  one-click pills that preserve `debug=1`.

## Quality gates

| Gate | Result | Notes |
|------|--------|-------|
| `pnpm typecheck` | clean on my files | Pre-existing failures in
  `tests/a11y/axe.spec.ts` are from the QA agent, not mine. |
| `pnpm lint` | clean on my files | Only remaining error is in
  `components/app/menu-selection/MenuSelectionPage.tsx` (agent 10 surface). |
| `pnpm build` | compile phase ✓ | Next type-check phase is currently blocked
  on agent 10's `cutoff` prop mismatch in
  `app/[locale]/(app)/app/menu/page.tsx`, which is outside my ownership. My
  surfaces compile and pass type-check in isolation. |

## Notes for other agents

- The `app` namespace in `messages/{fr,en,pt}.json` is still `{}`. If a future
  consolidation pass wants centralised translations, the move is a mechanical
  swap from `getOrderDict(locale)` / `getHistoryDict(locale)` to
  `useTranslations('app.order' | 'app.history')`. Both dictionaries are
  pure-data, no logic.
- `sample-orders.ts` resolves dish ids from `sample-dishes.ts`. If the dish
  roster is rotated, the helper `pick10()` will keep cycling deterministically.
- The order page reads the most recent entry of `SAMPLE_ORDERS` to drive the
  dish list of the live order, so deleting or re-ordering entries automatically
  updates the order view without further wiring.
