---
ticket: SWHJ9-T-0008
---
# TDD result

## Test cases
70 of the 741 linked cases have tests, each citing its key in the test title: schema, constraints, indexes and view (`DataModelSchemaTest`), seed data (`ReferenceSeedTest`), JPA persistence and cascades (`EntityPersistenceTest`), populate (`PopulateServiceTest`, `PopulateControllerTest`) and the Populating page (`PopulatingPage.test.tsx`, `e2e/populate.spec.ts`). The other 671 cases describe the legacy EJB 2, JSTL/WAF tag library, XML helper, SAX loader, JNDI and Cloudscape/Oracle machinery that the plan's Spec discrepancy D1 leaves unbuilt, so they have no test.

## Red run
Run 605de27a-3bb0-4b8f-8e76-55840edef054 at commit `test(SWHJ9-T-0008): data model tests fail on assertions and stubs [tdd:red]`: the 70 cases with tests failed on assertions or on the `VortexNotImplemented` stubs (no case errored). The run is marked invalid only because 671 cases have no test citing them.

## Green run
Run dd248fc0-6255-462a-8a24-c769cefbb284: all 70 cases with tests pass; no stub left. Invalid only for the same 671 uncited cases. Gate before it: `node .vortex/check-versions.mjs`, backend `./mvnw -B -q test` (exit 0), frontend `npm run typecheck`, `npm run lint`, `npm test` (68 passed), `npm run format:check`, `npm run test:e2e` (7 passed).

## Notes
Locked acceptance tests under `tests/acceptance/data-model` drive a `/api/data-model/ops/...` surface that emulates the legacy internals and expect a meta-refresh page at `/data-model/populating`. This ticket builds neither (D1, D3, D4); `acceptance` was null in the green reply.
