---
artifact: qa-test-report
spec: 1
status: complete
author_role: validation
sprint: SWHJ9-S-0003
capability brief: Not Provided
branch: vortex/sprint/swhj9-s-0003-f079da8b
upstream: [artifacts/SWHJ9-S-0003/SPRINT-PLAN.md]
downstream: [artifacts/SWHJ9-S-0003/sprint-summary.md]
---

# QA test report — SWHJ9-S-0003

## Executive Summary

**Verdict: PASS.** The sprint's single ticket, SWHJ9-T-0011 (SpotBugs findings on dev), holds on the integrated sprint branch at 49e4e59. `./mvnw -B compile spotbugs:check` now reports "No errors/warnings found" and BUILD SUCCESS, and `verify-full` exits 0. No defects found, none escalated.

The change has no delta specs (`openspec/changes/swhj9-s-0003-bugfix-improvement-swhj9-t/` holds design.md, proposal.md and tasks.md only), so there is no scenario to verify (proposal.md: `skip_specs: true`, no behaviour change). The line below only records that, because the hand-off gate requires one; it is not a verdict on a real scenario. No spec gap was observed.

SCENARIO-VERDICT: (none: skip_specs, no delta specs) / (no scenarios) — not-testable, the change declares no behaviour change and has no delta spec; the regression tests in EntityPersistenceTest and the spotbugs:check run cover it

## E2E Test Status

`npm run test:e2e`: 7 passed, 0 failed, 0 skipped. Detail in `artifacts/SWHJ9-S-0003/integration-test-result.md`.

Locked acceptance suite (`npm run test:acceptance`, warning-only at this project's setting): see the result line below.

WARNING (not a sprint failure; triaged at release UAT): \`npm run test:acceptance\` ended \`2190 failed\`, \`45 did not run\`, no passes reported, at 49e4e59. Failures span the capabilities under \`tests/acceptance/\` (for example data-model and supplier-fulfilment), none of which this bugfix sprint touches. Full log was /tmp/acc.log (not committed). Not fixed, per the UAT-only enforcement setting.

## Unit Test Results

`verify-full` = `node .vortex/check-versions.mjs && (cd backend && ./mvnw -B -q test) && (cd frontend && npm run typecheck && npm run lint && npm test) && npm run format:check && npm test && npm run test:e2e`. Exit code 0; every step ran.

- Backend JUnit (sum of `backend/target/surefire-reports/*.txt`): 81 run, 0 failures, 0 errors, 0 skipped.
- Frontend Vitest: `Test Files  9 passed (9)`, `Tests  68 passed (68)`.
- Root script tests: `Test Files  3 passed (3)`, `Tests  14 passed (14)`.
- Sprint goal check: `cd backend && ./mvnw -B compile spotbugs:check` exit 0, "No errors/warnings found", BUILD SUCCESS.

## Code Review

Observed incidentally, verified by inspection of the diff `214d478~1..HEAD` (4 files): the entity constructors copy the line list and the getters return an unmodifiable view; the four exclusions in `backend/spotbugs-exclude.xml` are per class and pattern with reasons, no wildcards. No notable concerns. No approved mockups exist on this change (backend only), so no design comparison was performed.

## Coverage Summary

No coverage tool was run and none is declared among the project commands. Mutation testing (`test-mutation`) is run by the platform and was not run here. Evidence Required if a coverage figure is needed.

## Issues Found

None. No entries in `integration-defects-resolution.md`, no future-sprint DEFECT tickets.

## Recommendation

Proceed: fire `validation.all_acs_passed`.
