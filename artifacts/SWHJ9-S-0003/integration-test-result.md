---
artifact: integration-test-result
spec: 1
status: complete
author_role: validation
sprint: SWHJ9-S-0003
capability brief: Not Provided
branch: vortex/sprint/swhj9-s-0003-f079da8b
upstream: [artifacts/SWHJ9-S-0003/SPRINT-PLAN.md]
downstream: [artifacts/SWHJ9-S-0003/qa-test-report.md]
---

# Integration test result — SWHJ9-S-0003

Command: `npm run test:e2e` (as the last step of `verify-full`, at commit 49e4e59). Playwright started the backend on :8180 and Vite on :5180 itself.

Playwright summary line: `7 passed (9.4s)`

| Spec | Tests | Result |
| --- | --- | --- |
| e2e/a11y.spec.ts | 4 (/ and /catalog, phone and desktop) | pass |
| e2e/home.spec.ts | 2 | pass |
| e2e/populate.spec.ts | 1 | pass |

Skipped: 0. No spec file ran zero tests. No failures, so no trace or screenshot paths.

E2E-RESULT: chromium 7 passed, 0 failed, 0 skipped
