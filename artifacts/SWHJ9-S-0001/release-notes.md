---
artifact: release-notes
spec: 1
status: complete
author_role: planning
sprint: SWHJ9-S-0001
capability brief: SWHJ9-I-0001
branch: vortex/sprint/swhj9-s-0001-6441c8eb
upstream: [artifacts/SWHJ9-S-0001/qa-test-report.md]
---

# Release notes — SWHJ9-S-0001

## Added

- A landing page at the root route, open to signed-in and signed-out users, with the product name, a one-line description and a card for each area (SWHJ9-T-0002).
- A shared frame on every page: header with language, cart and account controls, a left navigation rail with a link back to Home, and a footer (SWHJ9-T-0002).
- A phone layout with a menu drawer, a cart icon with a count badge, and the language choice inside the drawer (SWHJ9-T-0002).
- Shared Empty, Error (with Try again), Loading and Access denied page states (SWHJ9-T-0002).
- A "coming soon" page inside the shell for each area not built yet, so no link is broken (SWHJ9-T-0002).

## Changed

- The "Hello, world" home page is gone; the root route shows the landing page, and navigation now lists Home, Catalog, Cart, Checkout, Account, Orders, Suppliers, Notifications, Nightly jobs and Reference data (SWHJ9-T-0002).

## Not included

- The cart count stays empty until the shopping cart exists, and the account menu does not yet show the customer's first name (SWHJ9-T-0002).
- The error frame shows no request ID.
- The Orders card reads "Orders — order administration", not the wording in the mockup.
- The areas themselves (catalog, cart, checkout and the rest) are separate capabilities.

## Verification

All five site-shell scenarios passed; see `artifacts/SWHJ9-S-0001/qa-test-report.md`.

## Compliance / Control Evidence

| Control / policy | Evidence produced | Location | Status | Exception |
| --- | --- | --- | --- | --- |
| Release verified | QA report, PASS | `artifacts/SWHJ9-S-0001/qa-test-report.md` | Satisfied | — |
| Open defects known | Resolution record | `artifacts/SWHJ9-S-0001/integration-defects-resolution.md` | Satisfied | — |
