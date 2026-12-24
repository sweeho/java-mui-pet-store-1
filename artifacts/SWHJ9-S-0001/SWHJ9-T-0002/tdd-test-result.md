---
ticket: SWHJ9-T-0002
---
# TDD result

## Test cases
- SWHJ9-C-2462 landing links: `pages/LandingPage.test.tsx` (2 tests)
- SWHJ9-C-2463 navigation with Home link: `components/AppShell.test.tsx`
- SWHJ9-C-2464 content inside header, nav, footer: `components/AppShell.test.tsx`
- SWHJ9-C-2465 empty frame: `pages/AreaPage.test.tsx`, `components/frames/frames.test.tsx`
- SWHJ9-C-2466 error frame and retry: `pages/AreaPage.test.tsx`, `components/frames/frames.test.tsx`

## Red run
Commit 25544ad `[tdd:red]`, recorded run b96889b0-cd4e-42c3-b494-4e19f466f9dc: valid. C-2462, C-2465, C-2466 failed on the VortexNotImplemented stubs; C-2463 and C-2464 failed on assertions.

## Green run
Recorded by the platform at the `[tdd:green]` commit (see the ticket comment for the run id). Local gate: check-versions, backend `./mvnw test`, frontend typecheck, lint and Vitest (63 passed), format:check, root tests (14 passed), `npm run test:e2e` (6 passed). Locked `tests/acceptance/site-shell`: 5 passed.

## Notes
Run ids: red b96889b0-cd4e-42c3-b494-4e19f466f9dc; green recorded on the platform.
