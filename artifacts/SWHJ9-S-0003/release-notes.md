---
artifact: release-notes
spec: 1
status: complete
author_role: planning
sprint: SWHJ9-S-0003
capability brief: Not Provided
branch: vortex/sprint/swhj9-s-0003-f079da8b
upstream: [artifacts/SWHJ9-S-0003/qa-test-report.md]
---

# Release notes — SWHJ9-S-0003

## Fixed
- The SpotBugs CI job on `dev` is green again. Purchase orders and supplier orders now keep their own copy of the line list and expose it read-only (SWHJ9-T-0011).

## Changed
- `PurchaseOrder.getLineItems()` and `SupplierOrder.getLineItems()` return an unmodifiable list. Code that added lines through the getter must persist the line item, which holds the order reference, instead. No such code remains in the application.
- Four reviewed-safe SpotBugs findings in the populate classes are excluded with reasons in `backend/spotbugs-exclude.xml`.

## Added
Nothing user-visible.

## Not included
- The locked acceptance suite failures noted in the sprint summary are not addressed here.

## Upgrade and migration
None. No schema, API or configuration change.
