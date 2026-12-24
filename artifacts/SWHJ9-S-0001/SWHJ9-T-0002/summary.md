---
ticket: SWHJ9-T-0002
---
# Summary

## What changed
Frontend only. `AppShell` now has the header (brand, language menu, cart, account), a 240px rail grouped Store/Operations, footer and a mobile drawer. `/` is the new `LandingPage`; `routes.ts` is the single area list used by rail, landing and router; `AreaPage` is the placeholder for every other area. Shared frames: Empty, Error ("Try again" refetches the page query), Loading, Access denied, and `QueryFrame`. `HomePage` removed. Tokens (`design/tokens.mui.json`) changed to the mockups' type sizes and un-uppercased buttons; theme sets button heights.

## Files
`frontend/src/{App.tsx,routes.ts,theme.ts}`, `components/{AppShell,icons,useCartCount}`, `components/frames/*`, `pages/{LandingPage,AreaPage}` with tests, `e2e/{home,a11y}.spec.ts`, `design/tokens.mui.json`.

## AC coverage
- AC-1 landing links: LandingPage.test, locked C-2462. AC-2 navigation: AppShell.test, C-2463. AC-3 layout: AppShell.test, C-2464. AC-4 empty: AreaPage/frames tests, C-2465. AC-5 error+retry: C-2466.
- Rules: A11Y-001 axe e2e at 375/1280 on / and /catalog; UX-101 semantic landmarks and labels; UX-104 mobile layout from 390px mockups; UX-105 status/alert roles.

## Verification
check-versions, backend test, frontend typecheck/lint/test (63), format:check, root test (14), test:e2e (6), locked site-shell acceptance (5): all pass.

## Deviations
Orders card reads "Orders — order administration" (locked test). Request ID in the error frame not built (backend has none). Account menu shows no user name (sign-in state has none). See design-check.md.

CODE-REVIEW: sub-agent — fixed: first-render mobile flash (noSsr), duplicate frame heading ids; rejected: drawer-only nav on phones (matches mobile mockup, footer nav is the mockup's five links), AccountPage error frame (outside this ticket's file ownership), 404 treated as empty and non-array body as error (planned in PLAN.md step 5), retry feedback/focus and drawer reopen on same path (minor, not in ACs)
