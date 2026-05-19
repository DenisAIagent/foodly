# Agent 03 — Menu Public Teaser

> Scope: PRD §7.3 — public read-only weekly menu used to prove food quality.
> Owner files: `src/app/[locale]/(public)/menu/page.tsx`, `src/components/menu-public/*`, `src/data/sample-dishes.ts` + `src/data/dishes/*`.

---

## Quality gates

| Gate | Result |
|---|---|
| `pnpm typecheck` | 0 errors (verified twice) |
| `pnpm lint` (owned files) | 0 errors / 0 warnings |
| `pnpm build` | not run (per instructions) |
| Largest owned file | `src/data/dishes/dinner.ts` — 549 lines (well under the 800 ceiling) |

Existing lint errors in `src/components/app/order/OrderStatusTimeline.tsx` and `src/components/seo/JsonLd.tsx` are out of scope (other agents own them).

---

## What ships

### Page composition (`src/app/[locale]/(public)/menu/page.tsx`)
Server component. Reads `locale` from `params`, resolves a local dictionary, then renders, in order:
1. `MenuHero` — compact editorial hero with eyebrow, H1, lede, and a forest-deep mono week-counter card pinned to the right.
2. `FilterChips` — decorative-only chip row (PRD explicitly notes "no actual filtering needed in v1"). Mobile horizontal scroll, hidden scrollbar, keyboard-focusable but disabled. Active "All" chip rendered in forest fill.
3. `DishCardGrid` — client island owning the dish grid + the detail dialog state.
4. `EndCtaBand` — forest-deep CTA band with primary "Subscribe" (orange) → `/onboarding/plan` and secondary "FAQ" link.
5. `StickyCta` — glass-blur bottom CTA, visible on all breakpoints (documented decision in the component header).

### Dish dialog (`src/components/menu-public/DishDetail.tsx`)
Opens on card click. Contains:
- Hero image with gradient overlay + category tag.
- Tag pills with semantic color mapping (tokens, not hex).
- Two-paragraph description (the second paragraph is a localized cook/delivery promise).
- Two-column ingredients list (FR/EN/PT, 10 items per dish).
- Allergen row with `lucide-react` icons in terracotta, or a "no major allergen" placeholder.
- 8-row nutrition table (kcal, protein, carbs, fat, fiber, sugar, salt — fiber/sugar/salt only when defined; `noUncheckedIndexedAccess`-clean).
- Réchauffage block (Microwave icon) + Provenance block (MapPin icon).
- Soft dashed read-only note "Abonne-toi pour commander" — no "Add to cart" CTA, by design.

### Design notes
- All colors via `var(--color-*)`. Zero hex literals inside components.
- Macros rendered in `font-mono` with `tabular-nums` for alignment.
- Tag pill colors mapped per PRD: high-protein = sport-orange, veggie = sage, vegan = forest, low-carb = apricot, gluten-free = terracotta, omega3 = sage tint, comfort = mist neutral. Mapping centralized in `tag-styles.ts`.
- Card hover: `-translate-y-0.5` + soft shadow + image scale 1.03, all guarded by `motion-reduce`.
- Image aspect 4:3 on cards, 3:2 in dialog hero. `next/image` with explicit `sizes`. First 3 cards get `priority` for LCP.
- Filter row scrollable on mobile.
- Reduced-motion respected — only `transform`/`opacity` animations, global media query already disables them.

### i18n strategy
Local dictionary at `src/components/menu-public/dictionary.ts` rather than mutating shared `messages/*.json`. Reason: the shared message files are owned by foundation and other feature agents fill their dedicated namespaces (`auth`, `onboarding`, `app`, `legal`). Adding a `menu_public` namespace would require touching all three locale files — out of scope for this agent. The local dictionary keeps blast radius zero; a future i18n consolidation only needs to swap the `getMenuDict()` call site.

FR / EN / PT coverage for: eyebrow, title, lede (count formatter), week range, filter labels, category labels, tag labels, macro labels, units, modal section labels, allergen labels, sticky CTA + end CTA copy.

### File ownership (final)
```
src/app/[locale]/(public)/menu/page.tsx           91 lines
src/components/menu-public/dictionary.ts         311 lines
src/components/menu-public/tag-styles.ts          22 lines
src/components/menu-public/MenuHero.tsx           69 lines
src/components/menu-public/FilterChips.tsx        67 lines
src/components/menu-public/DishCardGrid.tsx      256 lines
src/components/menu-public/DishDetail.tsx        370 lines
src/components/menu-public/StickyCta.tsx          71 lines
src/components/menu-public/EndCtaBand.tsx        110 lines
src/data/sample-dishes.ts                         30 lines  (re-export entry)
src/data/dishes/types.ts                          65 lines
src/data/dishes/shared.ts                         52 lines
src/data/dishes/lunch.ts                         431 lines  (7 dishes)
src/data/dishes/dinner.ts                        549 lines  (9 dishes)
```

The catalogue is sharded across `lunch.ts` + `dinner.ts` to keep every module under 800 lines. Consumers continue to import `{ SAMPLE_DISHES, Dish, ... } from '@/data/sample-dishes'`.

---

## Sample dishes (id, slug, image)

Reusable by the menu-selection agent. All Unsplash images are already whitelisted in `next.config.ts`. Pattern: `https://images.unsplash.com/photo-{photoId}?auto=format&fit=crop&w=900&q=80`.

### Lunch (7)
| id / slug | photoId |
|---|---|
| `salmon-teriyaki-bowl` | `1467003909585-2f8a72700288` |
| `chicken-tikka-cauliflower-rice` | `1565557623262-b51c2513a641` |
| `vegan-buddha-bowl` | `1512621776951-a57141f2eefd` |
| `tuna-poke` | `1546069901-ba9599a7e63c` |
| `salade-nicoise` | `1540420773420-3366772f4999` |
| `falafel-plate` | `1540713304937-18ee0c92aada` |
| `salmon-poke` | `1563379091339-03b21ab4a4f8` |

### Dinner (9)
| id / slug | photoId |
|---|---|
| `lentil-moussaka` | `1565299624946-b28f40a0ae38` |
| `beef-pho` | `1582878826629-29b7ad1cdc43` |
| `mushroom-risotto` | `1476124369491-e7addf5db371` |
| `quinoa-stuffed-peppers` | `1631898039964-5cc8c8af3947` |
| `harissa-shrimp` | `1559847844-5315695dadae` |
| `miso-glazed-cod` | `1485921325833-c519f76c4927` |
| `ratatouille` | `1572441713132-51c75654db73` |
| `sesame-chicken` | `1569058242253-92a9c755a0ec` |
| `butternut-curry` | `1604908176997-125f25cc6f3d` |

Total: **16 dishes** (PRD asked for 15–18). Each dish carries: trilingual name + description + ingredients + provenance + reheating, 4 base + up to 3 optional macros, an allergen list, 2–4 diet tags, and a category.

To reuse, import:
```ts
import { SAMPLE_DISHES } from '@/data/sample-dishes';
// or, for a category-only subset
import { LUNCH_DISHES } from '@/data/dishes/lunch';
import { DINNER_DISHES } from '@/data/dishes/dinner';
```

---

## Decisions worth flagging

1. **Sticky CTA on all breakpoints** — not only mobile. The public menu is the highest-conversion surface in the funnel; the glass-blur pill stays compact enough not to crowd desktop content. Documented in the component header so reviewers can flip the breakpoint logic in one place.
2. **Filter chips inert in v1** — buttons disabled, `aria-pressed` reflects the static state, comment in `FilterChips.tsx` explains why. Re-wire it to a `useState`/`URLSearchParams` flow in a follow-up if filter logic becomes a product requirement.
3. **No `messages/*.json` edits** — local dictionary keeps the agent's blast radius zero and avoids merge contention with other parallel agents.
4. **No `pnpm build`** — per instructions; typecheck + lint were the contracted gates and both are green.
