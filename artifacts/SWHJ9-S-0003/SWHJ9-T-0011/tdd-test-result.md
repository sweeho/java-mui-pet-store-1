# TDD result SWHJ9-T-0011

## Test cases
`EntityPersistenceTest.purchaseOrderLinesAreProtected` and `supplierOrderLinesAreProtected` (constructor copy, getter rejects add); `purchaseOrder` (persist, reload, cascade delete, now without `getLineItems().add`). No linked test case exists, so a2a_run_tests refused to record runs.

## Red run
`cd backend && ./mvnw -B -q test -Dtest=EntityPersistenceTest` at commit 991efbb:
`Tests run: 9, Failures: 2` — `EntityPersistenceTest.purchaseOrderLinesAreProtected:159`, `supplierOrderLinesAreProtected:170` (assertion failures).

## Green run
`cd backend && ./mvnw -B -q test` exit 0, then `./mvnw -B -q compile spotbugs:check` exit 0 (no findings), at the fix commit.

## Notes
Frontend untouched; no schema change.

TDD-RESULT: 9 passed, 0 failed
