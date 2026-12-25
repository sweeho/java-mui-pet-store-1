---
artifact: integration-test-result
spec: 1
status: complete
author_role: validation
sprint: SWHJ9-S-0002
capability brief: SWHJ9-I-0002
branch: vortex/sprint/swhj9-s-0002-6797944a
downstream: [artifacts/SWHJ9-S-0002/qa-test-report.md]
---

# Integration test result — SWHJ9-S-0002

## Commands run
```
$ npm run test:e2e        # as the last step of verify-full; Playwright project chromium, config playwright.config.ts
```
The e2e tests start the backend on :8180 and Vite on :5180 themselves.

## Results
| Spec | Result | Notes |
| --- | --- | --- |
| `e2e/a11y.spec.ts` | pass | 4 tests: `/` and `/catalog`, desktop and phone |
| `e2e/home.spec.ts` | pass | 2 tests: landing page shell, `/api` through the frontend |
| `e2e/populate.spec.ts` | pass | 1 test: `[SWHJ9-C-1785]` populating page loads the store data and leads to the landing page |

Playwright summary: `7 passed (17.9s)`

E2E-RESULT: chromium 7 passed, 0 failed, 0 skipped
