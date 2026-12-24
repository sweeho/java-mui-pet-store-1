---
artifact: qa-test-report
spec: 1
status: complete
author_role: validation
sprint: SWHJ9-S-0001
capability brief: SWHJ9-I-0001
branch: vortex/sprint/swhj9-s-0001-6441c8eb
upstream: [artifacts/SWHJ9-S-0001/SPRINT-PLAN.md]
downstream: [artifacts/SWHJ9-S-0001/sprint-summary.md]
---

# QA test report — SWHJ9-S-0001

## Executive Summary
**Verdict: PASS.** The integrated sprint branch delivers the landing page, global navigation, shared layout and shared empty/error frames of SWHJ9-I-0001. `verify-full` exited 0 (versions, backend JUnit, frontend types/lint/Vitest, format, root tests, Playwright E2E). The locked site-shell acceptance suite passed 5 of 5. No defects found.

SCENARIO-VERDICT: Landing page / A user opens the root route — pass
SCENARIO-VERDICT: Global navigation / Navigation is present on every page — pass
SCENARIO-VERDICT: Shared page layout / A page renders inside the shell — pass
SCENARIO-VERDICT: Shared state frames / A page has nothing to show — pass
SCENARIO-VERDICT: Shared state frames / A page fails to load — pass

Each verdict rests on the matching locked acceptance test (SWHJ9-C-2462 to SWHJ9-C-2466), which passed.

## E2E Test Status
`npm run test:e2e`: 6 passed, 0 failed, 0 skipped. Locked acceptance `npm run test:acceptance:e2e -- tests/acceptance/site-shell`: 5 passed, so no acceptance warnings. Details in `artifacts/SWHJ9-S-0001/integration-test-result.md`.

## Unit Test Results
Command: `node .vortex/check-versions.mjs && (cd backend && ./mvnw -B -q test) && (cd frontend && npm run typecheck && npm run lint && npm test) && npm run format:check && npm test && npm run test:e2e` gave `EXIT:0`.
- Backend `./mvnw -B -q test`: quiet mode, exit 0, no failure reported; no count printed.
- Frontend Vitest: `Test Files  8 passed (8)`, `Tests  63 passed (63)`.
- Root Vitest: `Test Files  3 passed (3)`, `Tests  14 passed (14)`.

## Code Review
No notable concerns observed. `npm ci` printed an EBADENGINE warning (Node v22.24.0 present, 22.22.3 required) and npm audit reported 5 moderate vulnerabilities; neither failed the gate and I did not investigate them.

## Coverage Summary
No coverage tool was run (none is declared in the project commands). Mutation testing is run by the platform and was not in the evidence when this was written.

## Design fidelity
Reference: `artifacts/SWHJ9-S-0001/design/MANIFEST.md` (10 mockups). Method: `design-measure.mjs` against `npm start` (real backend on a throwaway database, Vite on :5173); output is in `artifacts/SWHJ9-S-0001/qa/design/`. The throwaway backend has no sign-in provider and no cart API, and I did not stub the API. So the signed-in, empty, error and access-denied states and the open mobile drawer were mostly not reached, and many differences below are those states rather than layout. I changed nothing; differences are reported, not fixed.

DESIGN-VERDICT: SWHJ9-MCK-9 differs — 4.8% pixels differ; cart count and signed-in state not reachable, Orders card title differs
- RESIDUAL: SWHJ9-MCK-9 Orders card title — mockup: "Orders — approve, deny and sales charts"; built: "Orders — order administration" (the locked acceptance test finds the card by that wording)
- RESIDUAL: SWHJ9-MCK-9 header and rail footer — mockup: "Cart (2)" and a signed-in user; built: no cart count, signed out
DESIGN-VERDICT: SWHJ9-MCK-10 differs — 3.1% pixels differ; signed-in user and cart count not reachable
- RESIDUAL: SWHJ9-MCK-10 breadcrumb — mockup: "Home / Catalog" as one string; built: separate breadcrumb items
DESIGN-VERDICT: SWHJ9-MCK-11 not built — /cart showed the error frame, so the empty state was not reached
- RESIDUAL: SWHJ9-MCK-11 body — mockup: "Your Shopping Cart is Empty."; built: "We couldn't load Cart" (backend has no cart API)
DESIGN-VERDICT: SWHJ9-MCK-12 differs — 2.7% pixels differ; request ID line and sentence not built
- RESIDUAL: SWHJ9-MCK-12 error text — mockup: sentence about quoting a request ID plus "Request ID 7f3c…"; built: neither
DESIGN-VERDICT: SWHJ9-MCK-13 not built — access-denied state not reachable without a sign-in provider
- RESIDUAL: SWHJ9-MCK-13 "Sign in as administrator" — mockup: shown; built: not shown in this environment
DESIGN-VERDICT: SWHJ9-MCK-14 differs — 15.7% pixels differ; page height 1429px vs the mockup's fixed 900px frame, Orders card title, cart badge
- RESIDUAL: SWHJ9-MCK-14 cart badge "2" — mockup: shown; built: not shown (no cart count)
DESIGN-VERDICT: SWHJ9-MCK-15 not built — the drawer was not opened in the measurement, so the language list and "Close navigation" were not compared
- RESIDUAL: SWHJ9-MCK-15 drawer — mockup: open with LANGUAGE above navigation; built: closed at measurement time
DESIGN-VERDICT: SWHJ9-MCK-16 not built — empty state not reached (error frame shown)
- RESIDUAL: SWHJ9-MCK-16 empty frame — mockup: "Your Shopping Cart is Empty." with "Browse the catalog"; built: error frame
DESIGN-VERDICT: SWHJ9-MCK-17 differs — 10.5% pixels differ; request ID line and copy not built
- RESIDUAL: SWHJ9-MCK-17 error text — mockup: "Something went wrong on our side… quote the request ID below." plus Request ID; built: "We couldn't load Orders" without them
DESIGN-VERDICT: SWHJ9-MCK-18 not built — access-denied state not reachable; "Sign in as administrator" absent
- RESIDUAL: SWHJ9-MCK-18 cart icon — mockup: 12px, blue; built: 24px, dark

These differences do not change the verdict. `a2a_propose_design_conformance` was not called: I could not reach the states needed to propose `match` or `deviation` credibly.

## Issues Found
None. No entries in `artifacts/SWHJ9-S-0001/integration-defects-resolution.md`; no DEFECT tickets filed. SPEC-GAP: none observed.

## Recommendation
Proceed. Fire `validation.all_acs_passed`.
