# Agent 10 — Dashboard + Menu Selection

> Owner: Agent 10/15 (dashboard + menu selection).
> Working directory: `/Users/denisadam/Documents/dark_kitchen/foodly/`
> Date: 2026-05-19

---

## Scope shipped

### Dashboard `/app`
- `src/app/[locale]/(app)/app/page.tsx` (server component, async `params`)
- `src/components/app/dashboard/Dashboard.tsx` (client root)
- `src/components/app/dashboard/DashboardHero.tsx` — "Bonjour Carla" with name read from `localStorage.foodly_onboarding_address` (`firstName` → `name` fallback → anonymous "Bonjour"), week-of date, meals planned counter.
- `src/components/app/dashboard/StatusCard.tsx` — large order-status hero on `forest-deep` with ambient orange glow for active states. State machine covers all 5 states (`awaiting-selection` / `preparation` / `in-kitchen` / `in-delivery` / `delivered`) with contextual CTAs to `/app/menu`, `/app/order`, `/app/history`. Default is `awaiting-selection`.
- `src/components/app/dashboard/InfoCards.tsx` — 3-card row: NextDelivery (date + window), CurrentMenu (4 dish thumbnails, click → `/app/menu`), Shortcuts (3 deep links).
- `src/components/app/dashboard/WeekPreview.tsx` — 6-tile editorial grid with image + name + macros (locale-aware), CTA "Voir tous mes plats".

### Menu selection `/app/menu`
- `src/app/[locale]/(app)/app/menu/page.tsx` (server, passes data to the client root)
- `src/components/app/menu-selection/MenuSelectionPage.tsx` — branch on day mode, two-column desktop layout (grid + sticky basket sidebar), full mobile sticky bottom bar.
- `src/components/app/menu-selection/DishCard.tsx` — photography-first card (4:3 image), top-left tag badges, top-right "selected" indicator, 4-col mono macros row, primary "Ajouter"/"Retirer" CTA, opens detail on body tap.
- `src/components/app/menu-selection/DishDetailDialog.tsx` — 16:9 hero, ingredients chips, allergens, macros grid, provenance + reheating, bottom add/remove CTA.
- `src/components/app/menu-selection/FilterBar.tsx` — 8 pills, AND-combined, "Tout" resets, horizontal scroll on mobile, Sport Orange active state.
- `src/components/app/menu-selection/BasketSidebar.tsx` — 360px sticky basket, dark `forest-deep` header with macro totals, dish list with thumb + remove, helper text (`{n} plats à choisir` / `Maximum 10 plats` / ready), validate CTA.
- `src/components/app/menu-selection/MobileBasket.tsx` — sticky bottom pill that opens a bottom sheet (uses `src/components/ui/sheet.tsx`).
- `src/components/app/menu-selection/ConfirmDialog.tsx` — full recap (5-col image grid, sum macros), confirm → toast + redirect `/app/order`.
- `src/components/app/menu-selection/PreviewMode.tsx` — blurred dish wall + live countdown to thursday drop.
- `src/components/app/menu-selection/LockedMode.tsx` — read-only locked grid + delivery date prominent + CTA to `/app/order`.
- `src/components/app/menu-selection/ConsumingMode.tsx` — celebratory empty state.
- `src/components/app/menu-selection/DebugSwitch.tsx` — dev-only mode toggler, mounted only when `?debug=1`.
- `src/components/app/menu-selection/use-day-mode.ts` — reads `?mode=` on mount, defaults to `'open'`.
- `src/components/app/menu-selection/menu-helpers.ts` — pure helpers: `filterDishes`, `sumMacros`, `formatLongDate`, `formatShortDate`, `formatRange`, `diffParts`, `interpolate` (supports ICU-style `{n, plural, one {…} other {…}}` and named tokens like `{name}` / `{date}` / `{count}`).
- `src/components/app/menu-selection/menu-i18n.ts` — local `{ fr, en, pt }` dictionary (PRD-required since `messages/*.json` is foundation-owned and the `app` namespace was intentionally left empty).

### Client store
- `src/lib/menu-state.ts` — `useMenuSelection()` hook backed by `useState` + `useEffect` syncing to `localStorage.foodly_menu_selection`. No new dependency. Cap enforced at `MAX_SELECTION = 10`. API surface: `selectedIds`, `count`, `isFull`, `remaining`, `hydrated`, `has`, `add`, `remove`, `toggle`, `clear`.

### Data
- `src/data/menu-week.ts` — week metadata (start/end/cutoff/delivery), countdown anchor, and `SOLD_OUT_DISH_IDS = ['salmon-poke','mushroom-risotto']` overlay so the rupture state is visible without mutating Agent 3's read-only `sample-dishes.ts`.

---

## Data sources

- Dish catalogue: `src/data/sample-dishes.ts` (Agent 3) — 16 dishes, used as-is. **Not** mutated.
- Sold-out overlay: `src/data/menu-week.ts` (this agent) — declares two dish ids out of stock.
- Demo week constants: `src/data/menu-week.ts` — anchors all date formatting and the thursday-drop countdown so SSR and CSR render the same dates.

---

## How to demo each day mode

The menu page reads `?mode=` on mount. Replace `/fr` with `/en` or `/pt` for the other locales.

| Mode | URL | What you see |
|------|-----|--------------|
| `open` (default) | `http://localhost:3000/fr/app/menu` | Full selection grid, filter bar, basket sidebar, mobile sheet, detail modal, confirm flow. |
| `preview` | `http://localhost:3000/fr/app/menu?mode=preview` | Blurred dish wall, "menu arrive jeudi" copy, live countdown to `NEXT_THURSDAY_DROP`. |
| `locked` | `http://localhost:3000/fr/app/menu?mode=locked` | Read-only grid of currently-selected dishes, delivery date prominent, CTA to `/app/order`. |
| `consuming` | `http://localhost:3000/fr/app/menu?mode=consuming` | "Bon appétit" empty state, sober. |

Append `&debug=1` to any URL (e.g. `…/menu?mode=open&debug=1`) to mount the dev-only `DebugSwitch` in the bottom-right corner. The switch live-mutates the local `mode` state without reloading the page — useful for screenshot tours.

---

## localStorage keys touched

| Key | Owner | Shape |
|-----|-------|-------|
| `foodly_menu_selection` | this agent | `{ ids: string[], updatedAt: ISO date }` |
| `foodly_onboarding_address` | onboarding agent (read-only here) | `{ firstName?: string, name?: string, … }` |

The dashboard hero is defensive: if the onboarding key is absent or malformed, it falls back to the locale-default `Bonjour` / `Hi` / `Olá` greeting.

---

## Design highlights

- Photography-first dish cards: image is the hero, text decoration restrained, hover surfaces a sober gradient and lifts the card by 4px.
- Filter pills use Sport Orange for the active state with subtle elevation, plain `paper` for inactive — no dark-on-white default look.
- Basket header is a dark `forest-deep` slab with mono macro totals; the validate CTA only goes Sport Orange when exactly 10 are picked, otherwise stays disabled grey with helper copy.
- Mobile basket is a sticky pill that opens a bottom sheet — handles touch-first UX as the PRD demanded.
- All transitions respect `prefers-reduced-motion` (inherited from `globals.css`).
- Empty filter, empty basket, locked, consuming, preview and sold-out states all have first-class designs.

---

## Quality gates (Agent 10 scope only)

- `pnpm typecheck` — **clean** for all files owned by this agent. Remaining errors in `tests/a11y/axe.spec.ts` belong to the QA agent (missing `@playwright/test` deps).
- `pnpm lint` — **clean**, no warnings or errors anywhere.
- `pnpm build` — compiles successfully (`Compiled successfully in ~4s`). Static export currently fails on `/app/history` and `/app/subscription` due to issues in other agents' code; the dashboard and menu pages compile cleanly and would prerender once those upstream errors are fixed.

---

## Hand-off notes

- When `messages/*.json` is later opened to feature agents, the strings in `src/components/app/menu-selection/menu-i18n.ts` can be lifted under a single `app` namespace 1:1; the dict object shape was kept flat to make that migration trivial.
- The `?mode=` query is intentionally client-only so it does not affect SSR caching. If real day-mode dispatch lands server-side, pass the resolved mode as a prop through `MenuSelectionPage` and keep the hook as the fallback for previewing.
- The `useMenuSelection` API is intentionally minimal. If a future agent needs cross-tab sync, listen to the `storage` event in the same hook — the shape on disk is already versioned with `updatedAt`.
