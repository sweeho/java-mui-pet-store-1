# PLAN — SWHJ9-T-0002 Bootstrap, landing page and shared site shell

Change: `swhj9-i-0001-bootstrap-landing-page-and` (read its `design.md` first, then `specs/site-shell/spec.md`).
Builds system-design component **React** (web_app) with React 19.3.1, React Router 8.5.3, MUI 9.6.0, TanStack Query 5.108.7. Frontend only; no backend, no schema change, no new dependency.

## Objective
Extend the template's `AppShell` into the shell of the design guide (header, left rail grouped by job, footer), replace the "Hello, world" `HomePage` with the landing page, add one placeholder route per primary area, and add the shared Empty, Error, Loading and Access-denied frames.

## Stage-0 findings
- `frontend/src/App.tsx`: `createBrowserRouter` with `AppShell` as layout, routes `/` (HomePage, a "Hello, world" sample reading `/api/users/1`) and `/account` (AccountPage, keep).
- `frontend/src/components/AppShell.tsx`: top AppBar with Home/Account buttons and sign-in/out via `useSignIn()` (`auth/session.tsx`); no rail, no footer. `<main>` wraps `<Outlet/>`.
- `frontend/src/theme.ts` reads `design/tokens.mui.json`; no colours in components. `lib/api.ts` has `apiFetch`, `retryUnlessRefused`.
- Locked acceptance suite `tests/acceptance/site-shell/e2e/site-shell.spec.ts` (never edit) fixes: landing links found in `main` by name per area; `navigation` with a Home link on every page; `banner`, `contentinfo`, `main` in that document order; `data-testid="empty-frame"` / `"error-frame"`; error frame has a button named Retry or Try again that refetches the page's own failed `/api/**` request; empty frame shown when `/api/**` returns `[]`; non-empty `[{name|title}]` renders that text in `main`.
- CI (`.github/workflows/ci.yml`) already runs on pull requests to `vortex/**`: no CI phase needed.

## Steps (in tasks.md order)
1. **Boilerplate (1.1, 1.2).** Keep build, test, CI config untouched. Rewrite `e2e/home.spec.ts` and `e2e/a11y.spec.ts` for the landing page (home currently asserts "Hello, world" and a user read); delete `HomePage.tsx`/`HomePage.test.tsx` content in favour of `LandingPage`.
2. **Landing page (2.1, 2.2).** `pages/LandingPage.tsx` at `/`: product name, one-line description, one card per area. Card title starts with the rail label (`Catalog — browse and search`, `Suppliers — fulfilment and inventory`, `Orders — order administration`, `Reference data — …`, etc.). Each card is a router link; reachable by keyboard; open to signed-out users.
3. **Shell (3.1, 3.2).** In `AppShell.tsx`: `header` (banner) with, right-aligned in order: language menu (English, 日本語, 中文, shows current; choice kept in state, no translated content this capability), cart button (count badge only when a count is supplied; a `useCartCount()` hook returns `undefined` until the cart capability exists; accessible name "Cart, N items"), account control ("Sign in" signed out; first name with menu "Account" / "Sign out" signed in, via `useSignIn()`). Left rail `nav` 240px, grouped Store (Home, Catalog, Cart, Checkout, Account) and Operations (Orders, Suppliers, Notifications, Nightly jobs, Reference data), current item filled. `main` then `footer` (contentinfo). Below the `md` breakpoint the rail is a temporary Drawer opened by a menu button, language moves into the drawer, header shows menu button, product name and cart icon with badge. A route table in `routes.ts` is the single list of areas (key, label, path, group, card text) used by rail, landing and `App.tsx`.
4. **Frames (4.1–4.3).** `components/frames/`: `EmptyFrame` (`data-testid="empty-frame"`, message + action), `ErrorFrame` (`data-testid="error-frame"`, message + `Try again` button calling `onRetry`), `LoadingFrame`, `AccessDeniedFrame` (lock icon, "Sign in as administrator", "Back to home", no retry). A `QueryFrame` wrapper takes a TanStack Query result and renders loading / error (retry = `refetch`) / empty / children.
5. **Area placeholders.** `pages/AreaPage.tsx` mounted at each area path: queries `GET /api/<area-path-segment>` through `apiFetch`, parsed with `z.array(z.unknown())`; 404 or an empty array renders the EmptyFrame ("coming soon" with a Back to home action); other failures render the ErrorFrame; a non-empty array renders each item's `name` or `title` in a list. Later capabilities replace the route element, not the shell.

## Tests to add
Vitest + Testing Library beside each component (frames, AppShell rail/header/footer, LandingPage, AreaPage states, language menu, mobile drawer via a narrowed matchMedia). Playwright specs in `e2e/` for landing, navigation and a11y at 375 and 1280 widths on `/` and one area page (`expectNoSeriousA11yViolations`, A11Y-001).

## Design reference
Exported under `artifacts/SWHJ9-S-0001/design/` (see `MANIFEST.md`): landing `/` (`default-landing-page.html` 1440, `mobile-landing-page-mobile.html` 390); shell on `/catalog` (`default-site-shell.html`, `mobile-site-shell-mobile.html`); empty, error and access-denied frames (`default-*`, `mobile-*`). Render the route beside the mockup.

## Spec discrepancies
- D1. The delta spec and tasks cover only landing, navigation, layout and three frames. The brief (and mockups) also require a header with language, cart and account controls, a mobile drawer, and a fourth Access-denied frame. Planned as stated in the brief; the spec is not edited.
- D2. design.md says the shell has "no backend endpoint" and "Stores nothing", but the locked acceptance test requires an area page to read `/api/**` and render empty/error frames. Placeholder `AreaPage` therefore issues one GET per area (step 5); the backend may 404 until its capability ships, which is treated as "coming soon".
- D3. design.md lists nine areas (data-model … nightly-batch-operations) with no entry for order-processing and no "Home"; the brief's rail has ten labels. Rail follows the brief; order-processing gets no entry (open question in PRODUCT.md).
- D4. design.md says "keep the template's top navigation"; the design guide and brief require a left rail. The guide wins.
- D5. design.md says "sign-in frame only if the product has authentication"; the template already has sign-in (`auth/`), so the header uses it. No separate sign-in frame.

## File ownership
Create/modify: `frontend/src/App.tsx`, `frontend/src/routes.ts`, `frontend/src/components/AppShell.tsx` (+test), `frontend/src/components/frames/*` (+tests), `frontend/src/pages/LandingPage.tsx` (+test), `frontend/src/pages/AreaPage.tsx` (+test), `frontend/src/pages/AccountPage.tsx` (only if needed for shell), delete `frontend/src/pages/HomePage.tsx` and its test, `e2e/home.spec.ts`, `e2e/a11y.spec.ts`, new `e2e/site-shell.spec.ts` if wanted. Never edit `tests/acceptance/**`, `backend/**`, `.github/**`.

## Definition of Done
AC-1 to AC-5 of the ticket (one per scenario), plus: Vitest tests above green, Playwright e2e and a11y specs green at both widths, locked `tests/acceptance/site-shell` suite green, no new dependency.
