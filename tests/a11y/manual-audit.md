# Manual accessibility audit playbook

> Steps the static grep audit cannot cover. Run this end-to-end with the dev
> server live (`pnpm dev`). All routes are listed in their FR slug; flip the
> locale prefix for EN/PT spot checks.

---

## 1 · Keyboard navigation

For each route below, do a full Tab walk **starting from the address bar**:

| Route                       | Specific checks                                                              |
|-----------------------------|------------------------------------------------------------------------------|
| `/`                         | Tab 1 must hit the "Skip to content" link. Enter jumps to `<main id="main">` |
| `/`                         | Walk through Header → Hero CTAs → ProofBar → How it works → Plans → FAQ → Footer |
| `/comment-ca-marche`        | Timeline section: each step card focusable; no keyboard traps                |
| `/menu`                     | FilterChips: each chip reachable; `aria-pressed` toggles; arrow keys (Radix?)|
| `/menu` (Dish detail open)  | Esc closes; focus returns to the chip that opened it                         |
| `/tarifs`                   | Plan cards reachable; CTAs operable                                          |
| `/faq`                      | Search input first; category chips; accordions: Enter & Space open/close     |
| `/contact`                  | Name → Email → Subject (Select via arrow keys) → Message → Submit, in order  |
| `/auth/login` & `/signup`   | Tabs: arrow-left/right switch tabs; form fields linear; show/hide pwd works  |
| `/onboarding/*`             | Progress bar non-focusable; primary CTAs reachable; back button works        |
| `/app/menu`                 | Dish cards + basket: every action reachable; basket open/close keyboard ops  |
| `/app/subscription`         | Plan change dialog: Esc closes; focus restored to trigger                    |
| Footer                      | Social icons each receive focus; language switcher operable via keyboard     |

Visual focus checks:
- [ ] Sport-orange ring (`var(--color-sport-orange)`) visible on EVERY focusable element
- [ ] No element styles `outline-none` without `focus-visible:` recovery
- [ ] Focus ring visible on cream, paper, forest, forest-deep, mist backgrounds
- [ ] Disabled buttons not in tab order

Modals / dialogs (Radix-based: `Dialog`, `Sheet`, `Dropdown`):
- [ ] Opening moves focus inside the dialog
- [ ] Tab cycles only within the dialog
- [ ] Esc closes and returns focus to the trigger
- [ ] Background is `inert` (no tab leakage)

---

## 2 · Screen reader testing

Test with **VoiceOver** (macOS: Cmd+F5) and **NVDA** (Windows). Record any
unannounced or mis-announced element.

### Landing (`/`)
- [ ] Page title reads "Foodly — …" (locale-correct)
- [ ] Skip link is announced as the first focusable element
- [ ] Hero `<h1>` announced as "heading level 1"
- [ ] Section landmarks announced (Hero, Proof bar, How it works, Menu preview, Plans, Philosophy, Testimonials, FAQ, Final CTA)
- [ ] Stats `<dl>` reads as a definition list (label + value)
- [ ] Decorative SVG / blurs are skipped (`aria-hidden="true"` set on visual layers)
- [ ] Hero photo alt text is meaningful in the active locale

### Public menu (`/menu`)
- [ ] FilterChips announce pressed state (`aria-pressed`)
- [ ] Dish cards announce dish name (button accessible name) + macros (`<dl>`)
- [ ] Dish detail dialog announces dialog title; close button labeled

### Onboarding `/onboarding/address`
- [ ] Out-of-zone banner read as a region with title and body
- [ ] Submit success state announced via `role="status"` / `aria-live="polite"`

### Auth `/auth/login`, `/signup`, `/verify`
- [ ] Tab switcher (Magic link / Password) announces tab list + selected state
- [ ] Field errors announced via `role="alert"` (FieldError component)
- [ ] Show/hide password button announces "Show password" / "Hide password"
  - ⚠ Currently hardcoded EN — flag for future i18n pass (LOW)

### App `/app/menu`
- [ ] Basket sidebar announces item count and total when it changes
- [ ] Selected dish state announced (`aria-pressed` or visual badge backed by text)
- [ ] Confirmation dialog announces dish name on open

### Cookie banner
- [ ] Region announced on first visit
- [ ] Toggle switches: `role="switch"` + `aria-checked` correctly read

---

## 3 · Reduced motion

Enable system reduced-motion:

- macOS: System Settings → Accessibility → Display → "Reduce motion" ON
- Windows: Settings → Accessibility → Visual effects → "Animation effects" OFF

Then visit each animated surface and verify motion is suppressed:

| Surface                         | Library    | Expected behavior with reduced motion             |
|---------------------------------|------------|---------------------------------------------------|
| `/` Hero                        | framer-motion | Final state should appear without animation     |
| `/` Reveal scroll-in components | framer-motion | Elements should be visible immediately          |
| `/comment-ca-marche` RevealOnView | framer-motion (✅ uses useReducedMotion) | OK |
| `/menu` DishCardGrid hover scale | CSS (`motion-reduce:`) | OK — scale is canceled              |
| `/app/menu` BasketSidebar       | framer-motion | Should not slide; should fade or appear instantly |
| Cookie banner enter             | tailwindcss-animate (`motion-reduce:animate-none`) | OK |

**Known risk (HIGH):** framer-motion does not pick up the global CSS
`transition-duration: 0.001ms` reset. Components using `motion.*` without
`useReducedMotion()` will continue animating. Currently only
`RevealOnView` calls `useReducedMotion()`. All other framer-motion users
(Hero, Reveal, MagicLinkInfo, VerifyClient, EmailForm, AddressForm,
PlanSelector, ProgressIndicator, StickyVisuals, BasketSidebar, dialogs)
need an audit in the follow-up pass.

---

## 4 · Color contrast verification

Use Chrome DevTools → Elements → Styles → click on a color swatch → contrast
ratio. Required: **4.5:1 normal text**, **3:1 large text + UI components**.

Token pairs to verify (from `src/app/globals.css`):

| Foreground               | Background           | Where                    | Required |
|--------------------------|----------------------|--------------------------|----------|
| `--color-espresso`       | `--color-cream`      | Body text on cream       | 4.5:1    |
| `--color-espresso`       | `--color-paper`      | Card body                | 4.5:1    |
| `--color-ash`            | `--color-cream`      | Secondary text           | 4.5:1    |
| `--color-stone`          | `--color-cream`      | Tertiary / labels        | 3:1 (UI) |
| `--color-cream`          | `--color-forest`     | Hero body, footer text   | 4.5:1    |
| `--color-cream`          | `--color-forest-deep`| Footer, CTA bands        | 4.5:1    |
| `--color-cream` 80% opacity | `--color-forest`  | Hero sub copy            | 4.5:1    |
| `--color-cream` 55% opacity | `--color-forest`  | Hero stat labels         | 3:1      |
| `--color-cream` 50% opacity | `--color-forest-deep` | Footer eyebrows      | 3:1      |
| White                    | `--color-sport-orange` | Primary CTA buttons    | 4.5:1    |
| `--color-forest-deep`    | `--color-sport-orange` | Active filter chip     | 4.5:1    |
| `--color-danger`         | `--color-cream`      | Error text               | 4.5:1    |
| `--color-warning`        | `--color-apricot`/30 | Out-of-zone callout      | 4.5:1    |
| `--color-success`        | `--color-cream`      | Success messages         | 4.5:1    |
| `--color-forest`         | `--color-cream`      | Inline links             | 4.5:1    |
| `--color-sport-orange` (focus ring) | any         | Focus indicator (UI)     | 3:1      |

Flag any pair below the requirement. Pay special attention to:
- Text on `var(--color-cream)/55` over forest backgrounds (used in Hero meta labels)
- Stone text over cream (often borderline)
- Placeholder text — `var(--color-stone)` may fail 4.5:1

---

## 5 · Mobile viewport tests

Set viewport in Chrome DevTools / responsive mode for each:

| Width  | Device         | Checks                                                        |
|--------|----------------|---------------------------------------------------------------|
| 320 px | iPhone SE 1    | No horizontal overflow on any page; tap targets ≥ 44 × 44 px  |
| 375 px | iPhone 14      | Header collapses to burger; FilterChips horizontally scrollable |
| 768 px | iPad portrait  | Two-col layouts engage where designed                         |
| 1024 px| iPad landscape | Grid breaks correct; sticky cta visible                       |
| 1440 px| Laptop         | Container max-widths visible (no edge-to-edge stretching)     |
| 1920 px| Desktop        | No empty whitespace breaking the editorial rhythm             |

Specific surfaces at 320 px:
- [ ] `/onboarding/plan` PlanSelector cards stack vertically
- [ ] `/auth/signup` form fields not clipped
- [ ] `/app/menu` BasketSidebar should be bottom sheet, not side panel
- [ ] `/contact` form labels remain above inputs (no overlap)
- [ ] Cookie banner does not cover primary CTA

Touch:
- [ ] All interactive controls have ≥ 44 px hit area (WCAG 2.5.5 / 2.5.8)
- [ ] Filter chips and switches not too close together (no accidental taps)

---

## 6 · Forms

For every form (`/contact`, `/auth/login`, `/auth/signup`, `/onboarding/*`):

- [ ] Every input has a `<label htmlFor>` association OR an `aria-label`/`aria-labelledby`
- [ ] Required fields marked visually AND with `required`/`aria-required="true"`
- [ ] Errors announced via `role="alert"` or `aria-live="polite"` (FieldError component ✅)
- [ ] Error messages reference the field they belong to via `aria-describedby` (✅)
- [ ] `aria-invalid="true"` set on the input itself (✅)
- [ ] Submit button shows loading state and is announced (`aria-busy`) (✅ on Contact)
- [ ] Toast feedback (Sonner) has the correct ARIA live region (Sonner adds `role="status"` by default; confirm by inspecting DOM)
- [ ] Tab order matches visual order (no `tabIndex={1+}`)
- [ ] Autocomplete attributes are present and correct (`autocomplete="email"`, `name`, `new-password`, `current-password`)

---

## 7 · Locale & RTL

- [ ] `<html lang>` reflects active locale (`fr` / `en` / `pt`) — currently driven by `[locale]/layout.tsx` ✅
- [ ] Locale switcher updates `<html lang>` after route change
- [ ] No mixed locale strings on a single page (e.g. hardcoded EN aria-label on a FR page — currently 14 instances; see static-findings.md)
- [ ] No directional CSS that assumes LTR (Foodly target locales are LTR but check anyway)

---

## 8 · Reporting template

```
ROUTE: /tarifs
SEVERITY: HIGH
RULE: focus visibility on "Choose plan" CTA
SUMMARY: Focus ring not visible against orange button
REPRO: Tab into the active plan, observe orange-on-orange ring
SUGGESTED FIX: Add ring-offset of cream OR switch ring color to forest-deep
```
