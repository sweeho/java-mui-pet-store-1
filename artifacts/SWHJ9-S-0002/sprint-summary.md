---
artifact: sprint-summary
spec: 1
status: complete
author_role: planning
sprint: SWHJ9-S-0002
capability brief: SWHJ9-I-0002
branch: vortex/sprint/swhj9-s-0002-6797944a
upstream: [artifacts/SWHJ9-S-0002/SPRINT-PLAN.md, artifacts/SWHJ9-S-0002/qa-test-report.md]
---

# Sprint summary — SWHJ9-S-0002

Goal: "SWHJ9-I-0002: Data model and reference data".

## Tickets
| Key | Type | Title | Outcome |
| --- | --- | --- | --- |
| SWHJ9-T-0008 | feature | Data model and reference data: schema, seed data, populate | Done, merged |
| SWHJ9-T-0009 | task | Integration QA report | Done, verdict proceed |
| SWHJ9-T-0010 | task | Sprint close bundle | This record |

## What shipped
- JPA entities for catalog, customer, order, supplier and counter records, with the checks (quantity at least 1, shipped not above ordered, inventory not below 0, four order statuses) and the `ix_*` indexes in the regenerated `db/schema.sql`; `db/objects.sql` adds the `v_order_status` view.
- `db/seed.sql`: 5 categories, 16 products, 28 items in en_US, ja_JP and zh_CN, stock, four users with hashed passwords, customers, profiles and accounts. It can be re-run.
- `POST /api/populate?forcefully=` (Admin only) loads the seed in one transaction; failures return an RFC 9457 problem document.
- The Populating page at `/populating` and `/data-model/populating`, built from mockups SWHJ9-MCK-19 and -20.

## Divergence from plan
- Legacy EJB, JSTL, XML-helper, dialect-file and datasource criteria, the Tag Libraries page and its layouts, and the `Populate?success_page=` meta refresh were not built (plan decisions D1, D3, D4). The SHIPPED_PART status and card-number protection stay open (D6).
- Order lines map their order bidirectionally to avoid a repeated `po_id` column. Credit-card columns are not null, following the architecture schema rather than test case 2428.

## Verification
Integration QA verdict: proceed. `verify-full` exit 0 (79 backend tests, 68 Vitest, 14 root tests, 7 Playwright e2e). See `qa-test-report.md` and `integration-defects-resolution.md` (no defects).

## Defects Raised
None.

## Retrospective
Went well: the plan fixed the scope early, so the single feature landed in one pass with red/green evidence for 70 cases, and the seed is repeatable.
Could improve: the locked acceptance suite `tests/acceptance/data-model` (736 specs) expects legacy behaviour behind `/api/data-model/ops/*` that the design excludes, so it fails in full (warning under UAT-only). 671 legacy cases have no test and need a human decision on whether to retire or defer them. Mutation testing, contract and perf checks were not run by QA.

## Compliance / Control Evidence
| Control | Evidence |
| --- | --- |
| Integration verification | `artifacts/SWHJ9-S-0002/qa-test-report.md` |
| Per-ticket test evidence | `artifacts/SWHJ9-S-0002/SWHJ9-T-0008/tdd-test-result.md` |
| Design fidelity | `artifacts/SWHJ9-S-0002/qa/design/` |
| Access control | Populate restricted to Admin role (T-0008 summary) |
