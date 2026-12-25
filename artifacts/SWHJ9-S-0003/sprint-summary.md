---
artifact: sprint-summary
spec: 1
status: complete
author_role: planning
sprint: SWHJ9-S-0003
capability brief: Not Provided
branch: vortex/sprint/swhj9-s-0003-f079da8b
upstream: [artifacts/SWHJ9-S-0003/SPRINT-PLAN.md, artifacts/SWHJ9-S-0003/qa-test-report.md]
---

# Sprint summary — SWHJ9-S-0003

Goal: "Bugfix & Improvement — SWHJ9-T-0011: The spotbugs CI job is red on dev: 8 findings from SWHJ9-S-0002".

## Tickets
| Key | Type | Title | Outcome |
| --- | --- | --- | --- |
| SWHJ9-T-0011 | defect | The spotbugs CI job is red on dev: 8 findings from SWHJ9-S-0002 | Done, merged |
| SWHJ9-T-0013 | task | Integration QA report | Done, verdict PASS |
| SWHJ9-T-0014 | task | Sprint close bundle | This record |

## What shipped
- `PurchaseOrder` and `SupplierOrder` copy the caller's line list in the constructor and return an unmodifiable view (4 real SpotBugs findings, EI_EXPOSE_REP and EI_EXPOSE_REP2).
- `backend/spotbugs-exclude.xml`: four reviewed-safe exclusions, one per class and pattern, each with a reason (`PopulateController` EI_EXPOSE_REP2; `PopulateService` EI_EXPOSE_REP2 and SQL_INJECTION_SPRING_JDBC). None is wildcard or class-wide.
- `EntityPersistenceTest`: `purchaseOrder` now persists the line item directly; two new tests, `purchaseOrderLinesAreProtected` and `supplierOrderLinesAreProtected`.
- No schema change, no frontend change, no behaviour change (`skip_specs: true`, no delta specs).

## Divergence from plan
None. The plan's steps were followed as written.

## Verification
- Red run: 2 failures in `EntityPersistenceTest` before the fix. Green: backend tests and `spotbugs:check` exit 0.
- Integration QA at 49e4e59: `spotbugs:check` reports no findings, `verify-full` exit 0, E2E 7 passed, 0 failed. No defects found.

## Known Issues
- Not caused by this sprint: the locked acceptance suite (`npm run test:acceptance`) ended with 2190 failed and 45 did not run at 49e4e59, across capabilities this sprint did not touch. It is warning-only at this project's setting and is left for release UAT triage. No ticket was raised by Validation.

## Retrospective
Went well:
- The root cause was found once and the fix stayed in four files.
- The regression tests failed before the fix and pass after it.

Could improve:
- SWHJ9-S-0002 merged with SpotBugs red, so CI on dev was broken for a sprint. Run `spotbugs:check` in the ticket's own gate.
- The acceptance suite failure count is large and unexplained. Triage it before the next feature sprint so it does not hide real regressions.
- No test case was linked to the ticket, so the red-green run could not be recorded through the platform.
