---
artifact: integration-test-result
spec: 1
status: complete
author_role: validation
sprint: SWHJ9-S-0001
capability brief: SWHJ9-I-0001
branch: vortex/sprint/swhj9-s-0001-6441c8eb
upstream: [artifacts/SWHJ9-S-0001/SPRINT-PLAN.md]
downstream: [artifacts/SWHJ9-S-0001/qa-test-report.md]
---

# Integration test result — SWHJ9-S-0001

Command (last step of `verify-full`, after the earlier steps passed): `npm run test:e2e`
Playwright summary, verbatim: `6 passed (8.2s)`

| Spec | Test | Result |
| --- | --- | --- |
| e2e/a11y.spec.ts | / no serious a11y violations (desktop) | passed |
| e2e/a11y.spec.ts | / no serious a11y violations (phone) | passed |
| e2e/a11y.spec.ts | /catalog no serious a11y violations (desktop) | passed |
| e2e/a11y.spec.ts | /catalog no serious a11y violations (phone) | passed |
| e2e/home.spec.ts | the landing page shows the shell and links to the catalog | passed |
| e2e/home.spec.ts | the API still answers through the frontend's /api | passed |

No spec file skipped. Locked acceptance suite (informational at this project; enforced at UAT):
`npm run test:acceptance:e2e -- tests/acceptance/site-shell` gave `5 passed (15.2s)`, tests SWHJ9-C-2462 to SWHJ9-C-2466.

E2E-RESULT: chromium 6 passed, 0 failed, 0 skipped
