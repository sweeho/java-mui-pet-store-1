---
artifact: release-notes
spec: 1
status: complete
author_role: planning
sprint: SWHJ9-S-0002
capability brief: SWHJ9-I-0002
branch: vortex/sprint/swhj9-s-0002-6797944a
upstream: [artifacts/SWHJ9-S-0002/qa-test-report.md]
---

# Release notes — SWHJ9-S-0002

## Added
- A fresh store can hold the catalog (categories, products, items in English, Japanese and Chinese), customers, users, orders, supplier stock and counters (SWHJ9-T-0008).
- Orders accept only Pending, Approved, Denied or Completed; order lines need at least one unit; shipped quantity cannot exceed ordered; inventory cannot go below zero (SWHJ9-T-0008).
- An order status lookup view lists each order's id, customer, date, value and status (SWHJ9-T-0008).
- Sample catalog, users and customers load into a new store, or on demand by an Admin; the Populating page shows a "please wait" message, then opens the landing page (SWHJ9-T-0008).

## Upgrade notes
- `backend/src/main/resources/db/schema.sql`, `objects.sql` and `seed.sql` define the new tables, view and starting data.

## Not included
- The legacy "Tag Libraries" page and its two layouts, and the legacy EJB, XML-helper and dialect-file behaviour.
- The SHIPPED_PART status and card-number protection.

## Verification
All checks passed at integration QA; see `qa-test-report.md`.

## Compliance / Control Evidence
Evidence: `artifacts/SWHJ9-S-0002/qa-test-report.md`.
