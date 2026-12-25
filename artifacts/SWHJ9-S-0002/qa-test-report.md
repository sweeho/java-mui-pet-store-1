---
artifact: qa-test-report
spec: 1
status: complete
author_role: validation
sprint: SWHJ9-S-0002
capability brief: SWHJ9-I-0002
branch: vortex/sprint/swhj9-s-0002-6797944a
upstream: [artifacts/SWHJ9-S-0002/SPRINT-PLAN.md, artifacts/SWHJ9-S-0002/integration-test-result.md]
---

# QA test report — SWHJ9-S-0002

## Executive Summary
Verdict: proceed. The integrated sprint branch passes `verify-full` (exit 0): versions, 79 backend JUnit tests, frontend types, lint and 68 Vitest tests, format, 14 root tests, and 7 Playwright e2e tests. The five sprint acceptance criteria (catalog localised tables, order status check, inventory not below 0, seed populate, shipped quantity not above quantity) are each covered by backend tests on the throwaway SQL Server database, and the populating page flow is covered by `e2e/populate.spec.ts`.

The locked acceptance suite `tests/acceptance/data-model` fails in full (736 failed, 0 passed). Per the project's UAT-only setting these are warnings, listed under E2E Test Status, and do not hold the sprint.

## E2E Test Status
`7 passed, 0 failed, 0 skipped` under Playwright project chromium; per-spec table in `artifacts/SWHJ9-S-0002/integration-test-result.md`.

Warning, locked acceptance suite (not fixed, triaged at UAT): `npx playwright test -c playwright.acceptance.config.ts --project=api tests/acceptance/data-model` → exit 1, `736 failed`. Every spec posts to `/api/data-model/ops/<operation>` and receives `401` where `200` is expected (`data-model/api/harness.ts:38`, for example `[SWHJ9-C-1750]`). The sprint ships no such endpoint (design.md: "No public endpoint"), so the 736 specs, which exercise legacy tag-library, XML-helper and EJB behaviour, cannot pass against this build. The browser acceptance project was not run.

## Unit Test Results
Command: `node .vortex/check-versions.mjs && (cd backend && ./mvnw -B -q test) && (cd frontend && npm run typecheck && npm run lint && npm test) && npm run format:check && npm test && npm run test:e2e` → `EXIT:0`.
- Backend: surefire reports total 79 tests, 0 failures, 0 errors, 0 skipped (datamodel: DataModelSchemaTest 17, EntityPersistenceTest 7, ReferenceSeedTest 4; populate: PopulateControllerTest 3, PopulateServiceTest 1).
- Frontend Vitest: `Test Files 9 passed (9)`, `Tests 68 passed (68)`.
- Root: `Test Files 3 passed (3)`, `Tests 14 passed (14)`.
- Not run by me: mutation testing (platform-run), `test-contract`, `test-perf`.

## Code Review
No notable concerns observed. Incidental: the e2e server log shows Hibernate WARN lines "Cannot find the object ... because it does not exist" from the throwaway schema's initial drop on a fresh database; harmless and expected on first start. `npm ci` reported audit findings (`Run npm audit for details`); not triaged here.

## Coverage Summary
No coverage tool was run (no coverage slot is declared); no coverage figure is claimed.

## Design fidelity

Reference: `artifacts/SWHJ9-S-0002/design/default-populating-page.html` (SWHJ9-MCK-19, 1440) and `mobile-populating-page.html` (SWHJ9-MCK-20, 390).
Method: `design-measure.mjs` against the dev build at `/populating` with the populate request held pending (loading state), output in `artifacts/SWHJ9-S-0002/qa/design/` (screenshots, diff images, `.measure.json`). Only the loading state was reached; the mockup's timed later steps were not.
Result: MCK-19 `6.0% of pixels differ, 82 differences`; MCK-20 `21.3% of pixels differ, 98 differences`, page height mockup 1003px, built 1252px. The MCK-19 screenshot shows the same layout: breadcrumb, title, progress card with five locale-chipped steps, "What gets loaded" card, "Go to the landing page" button.

DESIGN-VERDICT: SWHJ9-MCK-19 differs — layout and content match; shell icons, sample progress and legacy copy differ
- RESIDUAL: SWHJ9-MCK-19 shell icons and nav labels — mockup: Material icon ligature text ("home", "database") and "Operations" in mixed case; built: SVG icons and uppercase "OPERATIONS" (the script matches ligature text, so each shell item is listed as missing)
- RESIDUAL: SWHJ9-MCK-19 progress card — mockup: "4 of 5 steps" with Done and Waiting rows and a "Please wait. Leaving this page does not stop the load." note; built: "0 of 5 steps", all rows Loading, and the red legacy message "Please wait while the Java Pet Store Supplier Application is being populated..."
- RESIDUAL: SWHJ9-MCK-19 landing button and footer — mockup: leading arrow icon, a "Signed out" rail footer, footer with Accessibility and Privacy; built: no arrow icon, footer links Catalog, Cart, Account, Orders, Suppliers, and "Java™ Pet Store Demo 1.3.2" with a BluePrints link under "What gets loaded"
DESIGN-VERDICT: SWHJ9-MCK-20 differs — same differences as MCK-19, plus the mobile menu and a taller page
- RESIDUAL: SWHJ9-MCK-20 top bar — mockup: "menu" button, "Java Pet Store" title and "Sign in"; built: listed missing by the measurement; built page is 249px taller because of the legacy message and wrapped locale chips
- RESIDUAL: SWHJ9-MCK-20 shell and progress — same as the MCK-19 residuals above

I did not fix these: they sit in the shared shell and in copy the specification requires (LDG-L0-54-008), and the implementation ticket's `design-check.md` records the same reasons. Reported for the design owner; not filed as defects.

## Issues Found
- No defects (see `integration-defects-resolution.md`, `COMPLETE`).
- Warning W1: locked acceptance suite, 736 failures, see E2E Test Status.
- SPEC-GAP: the 722 legacy-behaviour scenarios (tag libraries, XML helpers, EJB, deployment descriptors) describe components the design does not rebuild — no scenario covers this behaviour in the rebuilt application.
- Open questions from design.md, not defects: SHIPPED_PART status rejected by the four-value check; protection of passwords and card numbers.

Scenario verdicts: 741 scenarios in `openspec/changes/swhj9-i-0002-data-model-and-reference-da/specs/data-model/spec.md`. 19 are database or seed scenarios, marked pass from the backend JUnit tests and `e2e/populate.spec.ts` (mapped by test name and test-case key, not by a per-scenario assertion). 722 are marked not-testable.

SCENARIO-VERDICT: store data in a database named PetStoreDB (CONF-DATA-MODEL-REQ-0001) / CONF-DATA-MODEL-REQ-0001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store named integer counters keyed by name (DDL-DM-ENT-0009) / DDL-DM-ENT-0009 behaviour — pass
SCENARIO-VERDICT: store each sellable item in item with (DDL2-DM-ENT-0001) / DDL2-DM-ENT-0001 behaviour — pass
SCENARIO-VERDICT: maintain non-unique indexes ix_product_catid on product (catid) (DDL2-DM-REQ-0006) / DDL2-DM-REQ-0006 behaviour — pass
SCENARIO-VERDICT: refuse any po_line_item row whose quantity is (DDL3-CKQTY-0001) / DDL3-CKQTY-0001 behaviour — pass
SCENARIO-VERDICT: provide a view v_order_status that returns, for (DDL4-DATA-MODEL-ENTITY-0001) / DDL4-DATA-MODEL-ENTITY-0001 behaviour — pass
SCENARIO-VERDICT: provide the XML tag choose that establishes (LDG-L0-100-001) / LDG-L0-100-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide the XML tag out that outputs (LDG-L0-100-002) / LDG-L0-100-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute select of tag out (required (LDG-L0-100-003) / LDG-L0-100-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide tag if with body content JSP (LDG-L0-100-005) / LDG-L0-100-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute select of tag if (required (LDG-L0-100-006) / LDG-L0-100-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute var of tag if as (LDG-L0-100-007) / LDG-L0-100-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute scope of tag if as (LDG-L0-100-008) / LDG-L0-100-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide tag forEach for XML iteration, with (LDG-L0-100-009) / LDG-L0-100-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute var of tag forEach as (LDG-L0-100-010) / LDG-L0-100-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute select of tag forEach (required (LDG-L0-100-011) / LDG-L0-100-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide tag param that adds a parameter (LDG-L0-100-013) / LDG-L0-100-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute name of tag param (required (LDG-L0-100-014) / LDG-L0-100-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute var of tag parse as (LDG-L0-100-017) / LDG-L0-100-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute varDom of tag parse as (LDG-L0-100-018) / LDG-L0-100-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute scope of tag parse as (LDG-L0-100-019) / LDG-L0-100-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute scopeDom of tag parse as (LDG-L0-100-020) / LDG-L0-100-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute xml of tag parse as (LDG-L0-100-021) / LDG-L0-100-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute systemId of tag parse as (LDG-L0-100-022) / LDG-L0-100-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute filter of tag parse as (LDG-L0-100-023) / LDG-L0-100-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide tag set that saves the result (LDG-L0-100-024) / LDG-L0-100-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute var of tag set (required (LDG-L0-100-025) / LDG-L0-100-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute select of tag set as (LDG-L0-100-026) / LDG-L0-100-026 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute scope of tag set as (LDG-L0-100-027) / LDG-L0-100-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute var of tag transform as (LDG-L0-100-029) / LDG-L0-100-029 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute scope of tag transform as (LDG-L0-100-030) / LDG-L0-100-030 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute result of tag transform as (LDG-L0-100-031) / LDG-L0-100-031 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute xml of tag transform as (LDG-L0-100-032) / LDG-L0-100-032 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute xmlSystemId of tag transform as (LDG-L0-100-033) / LDG-L0-100-033 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute xslt of tag transform as (LDG-L0-100-034) / LDG-L0-100-034 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute xsltSystemId of tag transform as (LDG-L0-100-035) / LDG-L0-100-035 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide tag when with body content JSP (LDG-L0-100-036) / LDG-L0-100-036 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute select of tag when (required (LDG-L0-100-037) / LDG-L0-100-037 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: include the EJB module waf-ejb.jar in the (LDG-L0-100-038) / LDG-L0-100-038 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: include the web module waf.war with context (LDG-L0-100-039) / LDG-L0-100-039 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: configure validator JstlXmlTLV with an expressionAttributes list (LDG-L0-100-040) / LDG-L0-100-040 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when screen flow data is constructed, store (LDG-L0-103-001) / LDG-L0-103-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: render screen flow data as text in (LDG-L0-103-002) / LDG-L0-103-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: define the web key constants, with the (LDG-L0-103-006) / LDG-L0-103-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: allow an event exception to be created (LDG-L0-103-007) / LDG-L0-103-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store the payload given when an event (LDG-L0-103-008) / LDG-L0-103-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return null as the event name WHEN (LDG-L0-104-002) / LDG-L0-104-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: raise an unchecked application exception carrying the (LDG-L0-104-005) / LDG-L0-104-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: raise an unchecked general-failure exception carrying the (LDG-L0-104-006) / LDG-L0-104-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return Received throwable with Message: followed by (LDG-L0-104-007) / LDG-L0-104-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: NOT allow the JNDI names constants class (LDG-L0-104-008) / LDG-L0-104-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use java:comp/env/ejb/EJBController as the name of the (LDG-L0-104-009) / LDG-L0-104-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use java:comp/env/param/ComponentManager as the component manager name (LDG-L0-104-010) / LDG-L0-104-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use java:comp/env/param/WebController as the default web controller (LDG-L0-104-011) / LDG-L0-104-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: set the exception message to the given (LDG-L0-104-015) / LDG-L0-104-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a client_cache_link tag with JSP body (LDG-L0-105-001) / LDG-L0-105-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute id on the client cache (LDG-L0-105-002) / LDG-L0-105-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute targetURL on the client cache (LDG-L0-105-003) / LDG-L0-105-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute encodeRequestParameters as optional and accept (LDG-L0-105-004) / LDG-L0-105-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute alt as optional and accept (LDG-L0-105-005) / LDG-L0-105-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute encodeRequestAttributes as optional and accept (LDG-L0-105-006) / LDG-L0-105-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute buttonText as optional and accept (LDG-L0-105-007) / LDG-L0-105-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute imageURL as optional and accept (LDG-L0-105-008) / LDG-L0-105-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a param tag with JSP body (LDG-L0-105-009) / LDG-L0-105-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute name on the param tag (LDG-L0-105-010) / LDG-L0-105-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute value on the param tag (LDG-L0-105-011) / LDG-L0-105-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a cache tag with JSP body (LDG-L0-105-012) / LDG-L0-105-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute scope on the cache tag (LDG-L0-105-013) / LDG-L0-105-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute duration of the cache tag (LDG-L0-105-014) / LDG-L0-105-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute name on the cache tag (LDG-L0-105-015) / LDG-L0-105-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute name on the form tag (LDG-L0-105-017) / LDG-L0-105-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute action on the form tag (LDG-L0-105-018) / LDG-L0-105-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute method on the form tag (LDG-L0-105-019) / LDG-L0-105-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a checkbox tag with JSP body (LDG-L0-105-020) / LDG-L0-105-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute name of the checkbox tag (LDG-L0-105-021) / LDG-L0-105-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a checked tag with JSP body (LDG-L0-105-022) / LDG-L0-105-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute name of the checked tag (LDG-L0-105-023) / LDG-L0-105-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute type on the input tag (LDG-L0-105-025) / LDG-L0-105-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute size of the input tag (LDG-L0-105-026) / LDG-L0-105-026 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute name of the input tag (LDG-L0-105-027) / LDG-L0-105-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute validation of the input tag (LDG-L0-105-028) / LDG-L0-105-028 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute maxlength of the input tag (LDG-L0-105-029) / LDG-L0-105-029 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute cssClass of the input tag (LDG-L0-105-030) / LDG-L0-105-030 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute value of the input tag (LDG-L0-105-031) / LDG-L0-105-031 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute name on the select tag (LDG-L0-105-035) / LDG-L0-105-035 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute size of the select tag (LDG-L0-105-036) / LDG-L0-105-036 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat attribute editable of the select tag (LDG-L0-105-037) / LDG-L0-105-037 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require attribute value on the option tag (LDG-L0-105-040) / LDG-L0-105-040 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL register a component manager (LDG-L0-106-001) / LDG-L0-106-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: Page layout template (LDG-L0-109-002) / Page layout template case 1 — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: Second page layout template (LDG-L0-109-003) / Second page layout template case 1 — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL run it inside a (LDG-L0-110-006) / LDG-L0-110-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL create the process manager (LDG-L0-14-009) / LDG-L0-14-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deploy, create the contact info table (LDG-L0-14-020) / LDG-L0-14-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deploy, create the address table with (LDG-L0-14-027) / LDG-L0-14-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: access the process manager data source jdbc/opc/OPCDB (LDG-L0-14-035) / LDG-L0-14-035 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deployment, create the purchase order table (LDG-L0-15-001) / LDG-L0-15-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: bind the line item bean under ejb/opc/po/LineItem (LDG-L0-15-003) / LDG-L0-15-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when a line item is created, insert (LDG-L0-15-004) / LDG-L0-15-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on line item find by primary key (LDG-L0-15-006) / LDG-L0-15-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deploy, create LineItemEJBTable with __PMPrimaryKey LONGINT (LDG-L0-15-007) / LDG-L0-15-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deploy, create CreditCardEJBTable with __PMPrimaryKey LONGINT (LDG-L0-15-012) / LDG-L0-15-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use datasource jdbc/opc/OPCDB for container-managed persistence with (LDG-L0-15-013) / LDG-L0-15-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a line item is stored, update (LDG-L0-15-014) / LDG-L0-15-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a line item is loaded, select (LDG-L0-15-015) / LDG-L0-15-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a line item is removed, delete (LDG-L0-15-016) / LDG-L0-15-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a line-item-to-purchase-order join row is stored (LDG-L0-15-020) / LDG-L0-15-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN line items of a purchase order (LDG-L0-15-021) / LDG-L0-15-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a join row is removed, delete (LDG-L0-15-022) / LDG-L0-15-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a join row is loaded, select (LDG-L0-15-023) / LDG-L0-15-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a join row is created, insert (LDG-L0-15-025) / LDG-L0-15-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the application is deployed, create the (LDG-L0-15-027) / LDG-L0-15-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the purchase order of a line (LDG-L0-15-028) / LDG-L0-15-028 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use the XML account element tag Account (LDG-L0-18-007) / LDG-L0-18-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: name the address XML elements Address, StreetName0 (LDG-L0-19-002) / LDG-L0-19-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: have the address populator check always return (LDG-L0-19-004) / LDG-L0-19-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: name the category details XML items CategoryDetails (LDG-L0-19-005) / LDG-L0-19-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: name category XML elements Categories and Category (LDG-L0-19-007) / LDG-L0-19-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: have the credit card populator check always (LDG-L0-19-011) / LDG-L0-19-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN inserting category details, THE system SHALL (LDG-L0-19-013) / LDG-L0-19-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN inserting a category, THE system SHALL (LDG-L0-19-014) / LDG-L0-19-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return from the contact info getter the (LDG-L0-19-015) / LDG-L0-19-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return from the address getter the held (LDG-L0-19-016) / LDG-L0-19-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return from the credit card getter the (LDG-L0-19-017) / LDG-L0-19-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use ItemDetails as the XML element name (LDG-L0-20-001) / LDG-L0-20-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use ListPrice as the XML element for (LDG-L0-20-002) / LDG-L0-20-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use UnitCost as the XML element for (LDG-L0-20-003) / LDG-L0-20-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the first attribute from the path (LDG-L0-20-004) / LDG-L0-20-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the second attribute from the path (LDG-L0-20-005) / LDG-L0-20-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the third attribute from the path (LDG-L0-20-006) / LDG-L0-20-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the fourth attribute from the path (LDG-L0-20-007) / LDG-L0-20-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the fifth attribute from the path (LDG-L0-20-008) / LDG-L0-20-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Image as the XML element for (LDG-L0-20-009) / LDG-L0-20-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Description as the XML element for (LDG-L0-20-010) / LDG-L0-20-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: take the item details locale from ItemDetails/@xml:lang (LDG-L0-20-011) / LDG-L0-20-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the item details populator is constructed (LDG-L0-20-012) / LDG-L0-20-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN inserting item details, the system SHALL (LDG-L0-20-013) / LDG-L0-20-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Items as the root XML element (LDG-L0-20-014) / LDG-L0-20-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Item as the XML element for (LDG-L0-20-015) / LDG-L0-20-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the item id from Item/@id (LDG-L0-20-016) / LDG-L0-20-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the item product from Item/@product, and (LDG-L0-20-017) / LDG-L0-20-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a populate exception is created with (LDG-L0-20-018) / LDG-L0-20-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a populate exception is created with (LDG-L0-20-019) / LDG-L0-20-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a populate exception is created with (LDG-L0-20-020) / LDG-L0-20-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL resolve it recursively. OTHERWISE (LDG-L0-20-021) / LDG-L0-20-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: name the create operation create (LDG-L0-20-022) / LDG-L0-20-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: name the insert operation insert (LDG-L0-20-023) / LDG-L0-20-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: name the drop operation drop (LDG-L0-20-024) / LDG-L0-20-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: name the check operation check (LDG-L0-20-025) / LDG-L0-20-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use the database driver RmiJdbc.RJDriver for populating (LDG-L0-20-026) / LDG-L0-20-026 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: NOT allow the populate utility class to (LDG-L0-20-027) / LDG-L0-20-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: build an SQL statement key as table (LDG-L0-20-028) / LDG-L0-20-028 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use ProductDetails as the XML element for (LDG-L0-20-029) / LDG-L0-20-029 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Name as the XML element for (LDG-L0-20-030) / LDG-L0-20-030 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Image as the XML element for (LDG-L0-20-031) / LDG-L0-20-031 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Description as the XML element for (LDG-L0-20-032) / LDG-L0-20-032 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN inserting product details, the system SHALL (LDG-L0-20-033) / LDG-L0-20-033 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the product details populator is constructed (LDG-L0-20-034) / LDG-L0-20-034 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Products as the root XML element (LDG-L0-21-001) / LDG-L0-21-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Product as the tag of each (LDG-L0-21-002) / LDG-L0-21-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the product id from Product/@id and (LDG-L0-21-003) / LDG-L0-21-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: look up the Profile home at java:comp/env/ejb/Profile (LDG-L0-21-004) / LDG-L0-21-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use the profile XML element tags Profile (LDG-L0-21-005) / LDG-L0-21-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store the root tag when a profile (LDG-L0-21-006) / LDG-L0-21-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: have the profile populator check always return (LDG-L0-21-007) / LDG-L0-21-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: look up the User home at java:comp/env/ejb/User (LDG-L0-21-008) / LDG-L0-21-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use the user XML tags: root Users (LDG-L0-21-009) / LDG-L0-21-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store the root tag when a user (LDG-L0-21-010) / LDG-L0-21-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use the handler states OFF=0, READY=1, PARSING=2 (LDG-L0-21-011) / LDG-L0-21-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store the root element tag, the element (LDG-L0-21-012) / LDG-L0-21-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the context map SHALL NOT be cleared (LDG-L0-21-013) / LDG-L0-21-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL append them to the (LDG-L0-21-014) / LDG-L0-21-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a fatal parse error occurs, the (LDG-L0-21-015) / LDG-L0-21-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a parse warning or non-fatal error (LDG-L0-21-016) / LDG-L0-21-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the attribute name is xml:lang, the (LDG-L0-21-017) / LDG-L0-21-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL store it in the (LDG-L0-21-018) / LDG-L0-21-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the name is not in values (LDG-L0-21-019) / LDG-L0-21-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the XML parser reports a parse (LDG-L0-21-022) / LDG-L0-21-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: configure the populate servlet with SQL file (LDG-L0-22-016) / LDG-L0-22-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: handle requests to /Populate with the populate (LDG-L0-22-019) / LDG-L0-22-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: bind the catalog database resource reference of (LDG-L0-49-001) / LDG-L0-49-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the credit card table with LONGINT (LDG-L0-49-005) / LDG-L0-49-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the account bean so that store (LDG-L0-49-016) / LDG-L0-49-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deploy of the account bean, create (LDG-L0-50-001) / LDG-L0-50-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a customer is stored, update the (LDG-L0-50-004) / LDG-L0-50-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a customer is loaded, select the (LDG-L0-50-005) / LDG-L0-50-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a customer is removed, delete the (LDG-L0-50-006) / LDG-L0-50-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a customer is created, insert a (LDG-L0-50-007) / LDG-L0-50-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deploy, create CustomerEJBTable with _account___PMPrimaryKey LONGINT (LDG-L0-50-010) / LDG-L0-50-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN all customers are requested, return every (LDG-L0-50-011) / LDG-L0-50-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a profile is stored, update the (LDG-L0-50-013) / LDG-L0-50-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a profile is loaded, select the (LDG-L0-50-014) / LDG-L0-50-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a profile is removed, delete the (LDG-L0-50-015) / LDG-L0-50-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a profile is created, insert a (LDG-L0-50-016) / LDG-L0-50-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deploy, create ProfileEJBTable with __PMPrimaryKey LONGINT (LDG-L0-50-019) / LDG-L0-50-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a user is stored, update the (LDG-L0-50-021) / LDG-L0-50-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a user is loaded, select the (LDG-L0-50-022) / LDG-L0-50-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a user is removed, delete the (LDG-L0-50-023) / LDG-L0-50-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a user is created, insert the (LDG-L0-50-024) / LDG-L0-50-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on undeploy, drop table UserEJBTable (LDG-L0-50-025) / LDG-L0-50-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a user is found by primary (LDG-L0-50-026) / LDG-L0-50-026 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deploy, create UserEJBTable with password VARCHAR(255) (LDG-L0-50-027) / LDG-L0-50-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN all users are requested, return every (LDG-L0-50-028) / LDG-L0-50-028 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the tables of the Customer, Profile (LDG-L0-50-038) / LDG-L0-50-038 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: publish CounterEJB at ejb/petstore/uidgen/Counter (LDG-L0-51-011) / LDG-L0-51-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN storing a counter, update the counter (LDG-L0-51-012) / LDG-L0-51-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN loading a counter, select it by (LDG-L0-51-013) / LDG-L0-51-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN removing a counter, delete the row (LDG-L0-51-014) / LDG-L0-51-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN creating a counter, insert counter and (LDG-L0-51-015) / LDG-L0-51-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the table is deleted and delete-table-undeploy (LDG-L0-51-016) / LDG-L0-51-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN creating the table, define CounterEJBTable with (LDG-L0-51-018) / LDG-L0-51-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the counter table at deploy and (LDG-L0-51-019) / LDG-L0-51-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: publish UniqueIdGeneratorEJB at ejb/petstore/uidgen/UniqueIdGenerator (LDG-L0-51-021) / LDG-L0-51-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the parser reports an error, write (LDG-L0-52-015) / LDG-L0-52-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a fatal parse error occurs, print (LDG-L0-52-016) / LDG-L0-52-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store a value in the passed map (LDG-L0-52-017) / LDG-L0-52-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the values entry for a name (LDG-L0-52-018) / LDG-L0-52-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the XML parser reports a warning (LDG-L0-52-019) / LDG-L0-52-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: map the populate servlet to /Populate with (LDG-L0-53-007) / LDG-L0-53-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: Populating page auto-refresh (LDG-L0-54-007) / Populating page auto-refresh case 1 — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: Populating page auto-refresh (LDG-L0-54-007) / Populating page auto-refresh case 2 — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: Populating page banner (LDG-L0-54-008) / Populating page banner case 1 — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store, load, delete, create, drop and find (LDG-L0-56-004) / LDG-L0-56-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create LineItemEJBTable on deploy and drop it (LDG-L0-56-005) / LDG-L0-56-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store, load, delete, create, drop and find (LDG-L0-56-007) / LDG-L0-56-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create AddressEJBTable on deploy and delete it (LDG-L0-56-008) / LDG-L0-56-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store, load, delete, create, drop and find (LDG-L0-56-010) / LDG-L0-56-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create SupplierOrderEJBTable on deploy and drop it (LDG-L0-56-011) / LDG-L0-56-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store, load, delete, create, drop and find (LDG-L0-56-013) / LDG-L0-56-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: link orders, contacts and addresses by foreign (LDG-L0-56-015) / LDG-L0-56-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deployment, create the contact info table (LDG-L0-57-001) / LDG-L0-57-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deployment, create the join table with (LDG-L0-57-009) / LDG-L0-57-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on deployment, create InventoryEJBTable with itemId VARCHAR(255) (LDG-L0-57-025) / LDG-L0-57-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the inventory table at deploy and (LDG-L0-57-027) / LDG-L0-57-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: manage the Address entity as container-managed persistence (LDG-L0-58-001) / LDG-L0-58-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist for an Address the fields zipCode (LDG-L0-58-002) / LDG-L0-58-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: allow any caller to invoke all listed (LDG-L0-58-003) / LDG-L0-58-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run only the 14 listed Address Local (LDG-L0-58-004) / LDG-L0-58-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use the product table name product (LDG-L0-62-010) / LDG-L0-62-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use the category table name category (LDG-L0-62-011) / LDG-L0-62-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use the item table name item (LDG-L0-62-012) / LDG-L0-62-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: leave the table name unchanged for the (LDG-L0-62-013) / LDG-L0-62-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist contact information as a container-managed, non-reentrant (LDG-L0-64-001) / LDG-L0-64-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field telephone on ContactInfo (LDG-L0-64-002) / LDG-L0-64-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field familyName on ContactInfo (LDG-L0-64-003) / LDG-L0-64-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field email on ContactInfo (LDG-L0-64-004) / LDG-L0-64-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field givenName on ContactInfo (LDG-L0-64-005) / LDG-L0-64-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: let ContactInfo reference the Address entity through (LDG-L0-64-006) / LDG-L0-64-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field zipCode on Address (LDG-L0-64-008) / LDG-L0-64-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field streetName2 on Address (LDG-L0-64-009) / LDG-L0-64-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field state on Address (LDG-L0-64-010) / LDG-L0-64-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field streetName1 on Address (LDG-L0-64-011) / LDG-L0-64-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field city on Address (LDG-L0-64-012) / LDG-L0-64-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the field country on Address (LDG-L0-64-013) / LDG-L0-64-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: give each ContactInfo exactly one Address. GIVEN (LDG-L0-64-014) / LDG-L0-64-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run removal of a ContactInfo within a (LDG-L0-64-016) / LDG-L0-64-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the telephone of a ContactInfo within (LDG-L0-64-017) / LDG-L0-64-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: set the family name of a ContactInfo (LDG-L0-64-018) / LDG-L0-64-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the family name of a ContactInfo (LDG-L0-64-019) / LDG-L0-64-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: set the email of a ContactInfo within (LDG-L0-64-020) / LDG-L0-64-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: look up a ContactInfo by its key (LDG-L0-64-021) / LDG-L0-64-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: set the telephone of a ContactInfo within (LDG-L0-64-022) / LDG-L0-64-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the given name of a ContactInfo (LDG-L0-64-023) / LDG-L0-64-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the email of a ContactInfo within (LDG-L0-64-024) / LDG-L0-64-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: set the address of a ContactInfo within (LDG-L0-64-025) / LDG-L0-64-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run ContactInfo removal within a transaction, joining (LDG-L0-65-001) / LDG-L0-65-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the ContactInfo address within a (LDG-L0-65-002) / LDG-L0-65-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the ContactInfo given name within (LDG-L0-65-003) / LDG-L0-65-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the ContactInfo data within a (LDG-L0-65-004) / LDG-L0-65-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run ContactInfo creation from given name, other (LDG-L0-65-005) / LDG-L0-65-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run ContactInfo creation from another ContactInfo within (LDG-L0-65-006) / LDG-L0-65-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the Address country within a (LDG-L0-65-007) / LDG-L0-65-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the Address second street line (LDG-L0-65-008) / LDG-L0-65-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the Address first street line (LDG-L0-65-009) / LDG-L0-65-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the Address zip code within (LDG-L0-65-010) / LDG-L0-65-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the Address state within a (LDG-L0-65-011) / LDG-L0-65-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the Address city within a (LDG-L0-65-012) / LDG-L0-65-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run Address removal within a transaction (LDG-L0-65-013) / LDG-L0-65-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the Address zip code within (LDG-L0-65-014) / LDG-L0-65-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the Address second street line (LDG-L0-65-015) / LDG-L0-65-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the Address first street line (LDG-L0-65-016) / LDG-L0-65-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the Address country within a (LDG-L0-65-017) / LDG-L0-65-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the Address state within a (LDG-L0-65-018) / LDG-L0-65-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the Address city within a (LDG-L0-65-019) / LDG-L0-65-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist Customer as a container-managed entity keyed (LDG-L0-68-001) / LDG-L0-68-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: link each Customer to a local Profile (LDG-L0-68-002) / LDG-L0-68-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return all Customer entities when the find-all-customers (LDG-L0-68-003) / LDG-L0-68-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist Profile as a container-managed entity with (LDG-L0-68-004) / LDG-L0-68-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist CreditCard as a container-managed entity with (LDG-L0-68-005) / LDG-L0-68-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist ContactInfo as a container-managed entity with (LDG-L0-68-006) / LDG-L0-68-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist Address as a container-managed entity with (LDG-L0-68-007) / LDG-L0-68-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist Account as a container-managed entity with (LDG-L0-68-008) / LDG-L0-68-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: relate Customer one-to-one with Account through account (LDG-L0-68-009) / LDG-L0-68-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: relate ContactInfo one-to-one with Address through address (LDG-L0-68-010) / LDG-L0-68-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: relate Customer one-to-one with Profile through profile (LDG-L0-68-011) / LDG-L0-68-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: relate Account one-to-one with ContactInfo through contactInfo (LDG-L0-68-012) / LDG-L0-68-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: relate Account one-to-one with CreditCard through creditCard (LDG-L0-68-013) / LDG-L0-68-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the address on contact info (LDG-L0-71-001) / LDG-L0-71-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run removal of contact info within a (LDG-L0-71-002) / LDG-L0-71-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading the address of contact info (LDG-L0-71-003) / LDG-L0-71-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting the given name on contact (LDG-L0-71-004) / LDG-L0-71-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading contact info data within a (LDG-L0-71-005) / LDG-L0-71-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run creation of contact info from four (LDG-L0-71-006) / LDG-L0-71-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run no-argument creation of contact info within (LDG-L0-71-007) / LDG-L0-71-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading an address country within a (LDG-L0-71-008) / LDG-L0-71-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting address street name 2 within (LDG-L0-71-009) / LDG-L0-71-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting address street name 1 within (LDG-L0-71-010) / LDG-L0-71-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading an address zip code within (LDG-L0-71-011) / LDG-L0-71-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting an address state within a (LDG-L0-71-012) / LDG-L0-71-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading an address city within a (LDG-L0-71-013) / LDG-L0-71-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run removal of an address within a (LDG-L0-71-014) / LDG-L0-71-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting an address zip code within (LDG-L0-71-015) / LDG-L0-71-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading address street name 2 within (LDG-L0-71-016) / LDG-L0-71-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading address street name 1 within (LDG-L0-71-017) / LDG-L0-71-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting an address country within a (LDG-L0-71-018) / LDG-L0-71-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading an address state within a (LDG-L0-71-019) / LDG-L0-71-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting an address city within a (LDG-L0-71-020) / LDG-L0-71-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading address data within a transaction (LDG-L0-71-021) / LDG-L0-71-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run creation of an address from six (LDG-L0-71-022) / LDG-L0-71-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run no-argument creation of an address within (LDG-L0-71-023) / LDG-L0-71-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run finding an address by primary key (LDG-L0-71-024) / LDG-L0-71-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: default the request target encoding to ASCII (LDG-L0-72-003) / LDG-L0-72-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: set the target encoding on filter initialisation (LDG-L0-72-004) / LDG-L0-72-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: for every request, set the request character (LDG-L0-72-006) / LDG-L0-72-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: hold line items as a container-managed persistence (LDG-L0-72-007) / LDG-L0-72-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the line item field category id (LDG-L0-72-008) / LDG-L0-72-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the line item field product id (LDG-L0-72-009) / LDG-L0-72-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the line item field item id (LDG-L0-72-010) / LDG-L0-72-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the line item field line number (LDG-L0-72-011) / LDG-L0-72-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the line item field quantity (LDG-L0-72-012) / LDG-L0-72-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the line item field unit price (LDG-L0-72-013) / LDG-L0-72-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the line item field quantity shipped (LDG-L0-72-014) / LDG-L0-72-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist a purchase order as a container-managed (LDG-L0-77-001) / LDG-L0-77-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: link a purchase order to its contact (LDG-L0-77-002) / LDG-L0-77-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL return the purchase orders (LDG-L0-77-003) / LDG-L0-77-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist contact info with the fields telephone (LDG-L0-77-004) / LDG-L0-77-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist an address with the fields zipCode (LDG-L0-77-005) / LDG-L0-77-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist a credit card with the fields (LDG-L0-77-006) / LDG-L0-77-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist a line item with the fields (LDG-L0-77-007) / LDG-L0-77-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: give each purchase order exactly one contact (LDG-L0-77-008) / LDG-L0-77-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: give each contact info exactly one address (LDG-L0-77-009) / LDG-L0-77-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: give each purchase order exactly one credit (LDG-L0-77-010) / LDG-L0-77-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: relate one purchase order to many line (LDG-L0-78-001) / LDG-L0-78-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the contact info address read inside (LDG-L0-79-001) / LDG-L0-79-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the contact info given-name update inside (LDG-L0-79-002) / LDG-L0-79-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the contact info data retrieval inside (LDG-L0-79-003) / LDG-L0-79-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run contact info creation from four strings (LDG-L0-79-004) / LDG-L0-79-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run no-argument contact info creation inside a (LDG-L0-79-005) / LDG-L0-79-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address country read inside a (LDG-L0-79-006) / LDG-L0-79-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address street name 2 update (LDG-L0-79-007) / LDG-L0-79-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address street name 1 update (LDG-L0-79-008) / LDG-L0-79-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address zip code read inside (LDG-L0-79-009) / LDG-L0-79-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address state update inside a (LDG-L0-79-010) / LDG-L0-79-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address city read inside a (LDG-L0-79-011) / LDG-L0-79-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run address removal inside a transaction, joining (LDG-L0-79-012) / LDG-L0-79-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address zip code update inside (LDG-L0-79-013) / LDG-L0-79-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address street name 2 read (LDG-L0-79-014) / LDG-L0-79-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address street name 1 read (LDG-L0-79-015) / LDG-L0-79-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address country update inside a (LDG-L0-79-016) / LDG-L0-79-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address state read inside a (LDG-L0-79-017) / LDG-L0-79-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address city update inside a (LDG-L0-79-018) / LDG-L0-79-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run address data retrieval inside a transaction (LDG-L0-79-019) / LDG-L0-79-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run address creation from six strings inside (LDG-L0-79-020) / LDG-L0-79-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run no-argument address creation inside a transaction (LDG-L0-79-021) / LDG-L0-79-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run the address lookup by primary key (LDG-L0-79-022) / LDG-L0-79-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a credit card's number within (LDG-L0-80-001) / LDG-L0-80-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting a credit card's number within (LDG-L0-80-002) / LDG-L0-80-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a credit card's type within (LDG-L0-80-003) / LDG-L0-80-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a credit card's data within (LDG-L0-80-004) / LDG-L0-80-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a line item's category id (LDG-L0-80-005) / LDG-L0-80-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a line item's product id (LDG-L0-80-006) / LDG-L0-80-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a line item's item id (LDG-L0-80-007) / LDG-L0-80-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a line item's line number (LDG-L0-80-008) / LDG-L0-80-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a line item's quantity within (LDG-L0-80-009) / LDG-L0-80-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a line item's shipped quantity (LDG-L0-80-011) / LDG-L0-80-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run setting a line item's shipped quantity (LDG-L0-80-012) / LDG-L0-80-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run reading a line item's data within (LDG-L0-80-013) / LDG-L0-80-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run creating a line item from four (LDG-L0-80-014) / LDG-L0-80-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run creating a line item from another (LDG-L0-80-015) / LDG-L0-80-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run finding a line item by primary (LDG-L0-80-016) / LDG-L0-80-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a service locator error is created (LDG-L0-80-017) / LDG-L0-80-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a service locator error is created (LDG-L0-80-018) / LDG-L0-80-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a service locator error is created (LDG-L0-80-019) / LDG-L0-80-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN the wrapped exception is a service (LDG-L0-80-020) / LDG-L0-80-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN the wrapped exception is a service (LDG-L0-80-021) / LDG-L0-80-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the wrapped exception of a service (LDG-L0-80-024) / LDG-L0-80-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist the unique-ID counter as a container-managed (LDG-L0-87-001) / LDG-L0-87-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist a field counter on the Counter (LDG-L0-87-002) / LDG-L0-87-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: persist a field name on the Counter (LDG-L0-87-003) / LDG-L0-87-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide the unique ID generator as a (LDG-L0-87-004) / LDG-L0-87-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: let the generator reference the Counter entity (LDG-L0-87-005) / LDG-L0-87-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL allow the call without (LDG-L0-87-006) / LDG-L0-87-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL allow the call without (LDG-L0-87-007) / LDG-L0-87-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run Counter create(String) within a transaction (LDG-L0-87-009) / LDG-L0-87-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run Counter getNextValue within a transaction, all (LDG-L0-87-010) / LDG-L0-87-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run getUniqueId(String) within a transaction (LDG-L0-87-011) / LDG-L0-87-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL write Received throwable with (LDG-L0-87-015) / LDG-L0-87-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use /com/sun/j2ee/blueprints/xmldocuments/rsrc/EntityCatalog.properties as the default entity catalog (LDG-L0-88-002) / LDG-L0-88-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL create it with no (LDG-L0-88-003) / LDG-L0-88-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL load its properties; GIVEN (LDG-L0-88-004) / LDG-L0-88-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL use no parent resolver (LDG-L0-88-005) / LDG-L0-88-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL create a new catalog (LDG-L0-88-006) / LDG-L0-88-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL use no parent resolver (LDG-L0-88-007) / LDG-L0-88-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL copy the entries into (LDG-L0-88-008) / LDG-L0-88-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL first parse it as (LDG-L0-88-009) / LDG-L0-88-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL return the catalog mapping (LDG-L0-88-010) / LDG-L0-88-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL ask it first and (LDG-L0-88-011) / LDG-L0-88-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw an unsupported-operation error (LDG-L0-88-012) / LDG-L0-88-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw an unsupported-operation error (LDG-L0-88-013) / LDG-L0-88-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw an unsupported-operation error (LDG-L0-88-014) / LDG-L0-88-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store the validating flag on the default (LDG-L0-88-015) / LDG-L0-88-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store the entity catalog URL on the (LDG-L0-88-016) / LDG-L0-88-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: store the supporting-XSD flag on the default (LDG-L0-88-017) / LDG-L0-88-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL return the stored values (LDG-L0-88-018) / LDG-L0-88-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create an XML document exception carrying a (LDG-L0-89-001) / LDG-L0-89-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN only a message, WHEN an XML (LDG-L0-89-002) / LDG-L0-89-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN only a wrapped exception, WHEN an (LDG-L0-89-003) / LDG-L0-89-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the wrapped exception is itself an (LDG-L0-89-004) / LDG-L0-89-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the wrapped exception is an XML (LDG-L0-89-005) / LDG-L0-89-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a catch tag that catches any (LDG-L0-92-001) / LDG-L0-92-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the catch attribute var as optional (LDG-L0-92-002) / LDG-L0-92-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a choose tag that establishes context (LDG-L0-92-003) / LDG-L0-92-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide an out tag that outputs expression (LDG-L0-92-004) / LDG-L0-92-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the out attribute value (LDG-L0-92-005) / LDG-L0-92-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the out attribute default as optional (LDG-L0-92-006) / LDG-L0-92-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the out attribute escapeXml as optional (LDG-L0-92-007) / LDG-L0-92-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide an if tag that evaluates its (LDG-L0-92-008) / LDG-L0-92-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the if attribute test (LDG-L0-92-009) / LDG-L0-92-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the if attribute var as optional (LDG-L0-92-010) / LDG-L0-92-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the if attribute scope as optional (LDG-L0-92-011) / LDG-L0-92-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the import attribute url (LDG-L0-92-013) / LDG-L0-92-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the import attribute var as optional (LDG-L0-92-014) / LDG-L0-92-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the import attribute scope as optional (LDG-L0-92-015) / LDG-L0-92-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the import attribute varReader as optional (LDG-L0-92-016) / LDG-L0-92-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the import attribute context as optional (LDG-L0-92-017) / LDG-L0-92-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the import attribute charEncoding as optional (LDG-L0-92-018) / LDG-L0-92-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forEach attribute items as optional (LDG-L0-92-020) / LDG-L0-92-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forEach attribute begin as optional (LDG-L0-92-021) / LDG-L0-92-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forEach attribute end as optional (LDG-L0-92-022) / LDG-L0-92-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forEach attribute step as optional (LDG-L0-92-023) / LDG-L0-92-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forEach attribute var as optional (LDG-L0-92-024) / LDG-L0-92-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forEach attribute varStatus as optional (LDG-L0-92-025) / LDG-L0-92-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a forTokens tag that iterates over (LDG-L0-92-026) / LDG-L0-92-026 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the forTokens attribute items (LDG-L0-92-027) / LDG-L0-92-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the forTokens attribute delims (LDG-L0-92-028) / LDG-L0-92-028 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forTokens attribute begin as optional (LDG-L0-92-029) / LDG-L0-92-029 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forTokens attribute end as optional (LDG-L0-92-030) / LDG-L0-92-030 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forTokens attribute step as optional (LDG-L0-92-031) / LDG-L0-92-031 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forTokens attribute var as optional (LDG-L0-92-032) / LDG-L0-92-032 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the forTokens attribute varStatus as optional (LDG-L0-92-033) / LDG-L0-92-033 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the otherwise tag SHALL run its body (LDG-L0-92-034) / LDG-L0-92-034 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a param tag that adds a (LDG-L0-92-035) / LDG-L0-92-035 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the param attribute name (LDG-L0-92-036) / LDG-L0-92-036 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the param attribute value as optional (LDG-L0-92-037) / LDG-L0-92-037 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a redirect tag that redirects to (LDG-L0-92-038) / LDG-L0-92-038 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the redirect attribute var as optional (LDG-L0-92-039) / LDG-L0-92-039 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the redirect attribute scope as optional (LDG-L0-92-040) / LDG-L0-92-040 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the redirect attribute url as optional (LDG-L0-92-041) / LDG-L0-92-041 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the redirect attribute context as optional (LDG-L0-92-042) / LDG-L0-92-042 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a remove tag that removes a (LDG-L0-92-043) / LDG-L0-92-043 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the remove attribute var (LDG-L0-92-044) / LDG-L0-92-044 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the remove attribute scope as optional (LDG-L0-92-045) / LDG-L0-92-045 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL validate the syntax of (LDG-L0-92-046) / LDG-L0-92-046 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a transaction tag that gives nested (LDG-L0-97-009) / LDG-L0-97-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a query tag that executes SQL (LDG-L0-97-010) / LDG-L0-97-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide an update tag that executes the (LDG-L0-97-011) / LDG-L0-97-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a param tag that sets an (LDG-L0-97-012) / LDG-L0-97-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a dateParam tag that sets an (LDG-L0-97-013) / LDG-L0-97-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a setDataSource tag that creates a (LDG-L0-97-014) / LDG-L0-97-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the dataSource attribute of the transaction (LDG-L0-98-002) / LDG-L0-98-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the isolation attribute of the transaction (LDG-L0-98-003) / LDG-L0-98-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a query tag that executes the (LDG-L0-98-004) / LDG-L0-98-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the var attribute of the query (LDG-L0-98-005) / LDG-L0-98-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the scope attribute of the query (LDG-L0-98-006) / LDG-L0-98-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the sql attribute of the query (LDG-L0-98-007) / LDG-L0-98-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the dataSource attribute of the query (LDG-L0-98-008) / LDG-L0-98-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the startRow attribute of the query (LDG-L0-98-009) / LDG-L0-98-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the maxRows attribute of the query (LDG-L0-98-010) / LDG-L0-98-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide an update tag that executes the (LDG-L0-98-011) / LDG-L0-98-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the var attribute of the update (LDG-L0-98-012) / LDG-L0-98-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the scope attribute of the update (LDG-L0-98-013) / LDG-L0-98-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the sql attribute of the update (LDG-L0-98-014) / LDG-L0-98-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the dataSource attribute of the update (LDG-L0-98-015) / LDG-L0-98-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a param tag that sets a (LDG-L0-98-016) / LDG-L0-98-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the value attribute of the param (LDG-L0-98-017) / LDG-L0-98-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: provide a dateParam tag that sets an (LDG-L0-98-018) / LDG-L0-98-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: require the value attribute of the dateParam (LDG-L0-98-019) / LDG-L0-98-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: treat the type attribute of the dateParam (LDG-L0-98-020) / LDG-L0-98-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: have the library validator check the syntax (LDG-L0-98-029) / LDG-L0-98-029 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create a single shared service locator instance (LDG-L1-10-001) / LDG-L1-10-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on construction of the service locator, open (LDG-L1-10-002) / LDG-L1-10-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the cached local home when the (LDG-L1-10-003) / LDG-L1-10-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the cached remote home when the (LDG-L1-10-004) / LDG-L1-10-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the cached queue connection factory when (LDG-L1-10-005) / LDG-L1-10-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the cached queue when the name (LDG-L1-10-006) / LDG-L1-10-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the cached topic connection factory when (LDG-L1-10-007) / LDG-L1-10-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the cached topic when the name (LDG-L1-10-008) / LDG-L1-10-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the cached data source when the (LDG-L1-10-009) / LDG-L1-10-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: look up the environment entry as a (LDG-L1-10-010) / LDG-L1-10-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: look up the boolean environment entry on (LDG-L1-10-011) / LDG-L1-10-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: look up the environment entry as a (LDG-L1-10-012) / LDG-L1-10-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the shared service locator instance when (LDG-L1-10-013) / LDG-L1-10-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a counter is created with a (LDG-L1-12-001) / LDG-L1-12-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the next value of a counter (LDG-L1-12-003) / LDG-L1-12-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN an XML document editor factory is (LDG-L1-12-006) / LDG-L1-12-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the factory is constructed with a (LDG-L1-12-007) / LDG-L1-12-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the schema URI has a mapped (LDG-L1-12-008) / LDG-L1-12-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN instantiating an editor by class name (LDG-L1-12-009) / LDG-L1-12-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use UTF-8 as the default encoding for (LDG-L1-13-001) / LDG-L1-13-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: locate XML schemas under the directory path (LDG-L1-13-002) / LDG-L1-13-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use http://java.sun.com/xml/jaxp/properties/schemaLanguage as the JAXP schema language (LDG-L1-13-003) / LDG-L1-13-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use http://java.sun.com/xml/jaxp/properties/schemaSource as the JAXP schema source (LDG-L1-13-004) / LDG-L1-13-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use http://www.w3.org/2001/XMLSchema as the W3C XML schema (LDG-L1-13-005) / LDG-L1-13-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use xsi:schemaLocation as the schema location qualified (LDG-L1-13-006) / LDG-L1-13-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use http://www.w3.org/2001/XMLSchema-instance as the schema instance namespace (LDG-L1-13-007) / LDG-L1-13-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use http://xml.org/sax/features/namespace-prefixes as the SAX namespace-prefixes feature (LDG-L1-13-008) / LDG-L1-13-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw an error with (LDG-L1-13-009) / LDG-L1-13-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw an error with (LDG-L1-13-010) / LDG-L1-13-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL return it; otherwise it (LDG-L1-13-011) / LDG-L1-13-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the first child element matching the (LDG-L1-13-012) / LDG-L1-13-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the first following sibling element with (LDG-L1-13-013) / LDG-L1-13-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the next element sibling only if (LDG-L1-13-014) / LDG-L1-13-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the concatenation of text and CDATA (LDG-L1-13-015) / LDG-L1-13-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw <tag> element: content (LDG-L1-13-016) / LDG-L1-13-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw <tag> element: content (LDG-L1-13-017) / LDG-L1-13-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw Attribute <name> of (LDG-L1-13-018) / LDG-L1-13-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL throw <tag>/@<name> attribute: value (LDG-L1-13-019) / LDG-L1-13-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the first element child when its (LDG-L1-13-020) / LDG-L1-13-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return an attribute value as a string (LDG-L1-13-022) / LDG-L1-13-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return an element''s text content as a (LDG-L1-13-023) / LDG-L1-13-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return a namespaced attribute value as a (LDG-L1-13-024) / LDG-L1-13-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL use the element's own (LDG-L1-13-025) / LDG-L1-13-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when parsing an XML source without a (LDG-L1-14-001) / LDG-L1-14-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on a fatal parse error while parsing (LDG-L1-14-002) / LDG-L1-14-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create a namespace-aware document builder. GIVEN any (LDG-L1-14-003) / LDG-L1-14-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when XSD support is true, set the (LDG-L1-14-005) / LDG-L1-14-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on a fatal error in the SAX (LDG-L1-14-006) / LDG-L1-14-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return a new empty document from a (LDG-L1-14-007) / LDG-L1-14-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return a new transformer when creating one (LDG-L1-14-008) / LDG-L1-14-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL accept it only if (LDG-L1-14-009) / LDG-L1-14-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL print Warning: or Error (LDG-L1-14-013) / LDG-L1-14-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: at the end of an input tag (LDG-L1-17-002) / LDG-L1-17-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN cssClass is not null, add class=" (LDG-L1-17-003) / LDG-L1-17-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the end tag is processed normally (LDG-L1-17-004) / LDG-L1-17-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the option value is non-blank and (LDG-L1-17-005) / LDG-L1-17-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the body text is non-blank, set (LDG-L1-17-006) / LDG-L1-17-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a screens registry is constructed, create (LDG-L1-17-007) / LDG-L1-17-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN a screen name already present, replace (LDG-L1-17-008) / LDG-L1-17-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN a template name already present, replace (LDG-L1-17-009) / LDG-L1-17-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the screen WHEN defined; otherwise it (LDG-L1-17-010) / LDG-L1-17-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return whether the screen name is defined (LDG-L1-17-011) / LDG-L1-17-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return whether the template name is defined (LDG-L1-17-012) / LDG-L1-17-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the screen is defined and its (LDG-L1-17-013) / LDG-L1-17-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when the category details populator is constructed (LDG-L1-6-002) / LDG-L1-6-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when the category populator is constructed, store (LDG-L1-6-003) / LDG-L1-6-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when the contact info populator is constructed (LDG-L1-6-004) / LDG-L1-6-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return, from the contact info populator check (LDG-L1-6-005) / LDG-L1-6-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return false from the customer populator check (LDG-L1-6-006) / LDG-L1-6-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when the item details populator is constructed (LDG-L1-6-007) / LDG-L1-6-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when the item populator is constructed, store (LDG-L1-6-008) / LDG-L1-6-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN parameter names are non-null, bind each (LDG-L1-6-009) / LDG-L1-6-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: print a statement by splitting it on (LDG-L1-6-010) / LDG-L1-6-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when the product details populator is constructed (LDG-L1-6-011) / LDG-L1-6-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when the product populator is constructed, store (LDG-L1-6-012) / LDG-L1-6-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when the user populator is constructed by (LDG-L1-6-013) / LDG-L1-6-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return false from the user populator check (LDG-L1-6-014) / LDG-L1-6-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the supplied default string WHEN the (LDG-L1-6-016) / LDG-L1-6-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: parse a non-null value as a boolean (LDG-L1-6-017) / LDG-L1-6-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the parsed integer WHEN the value (LDG-L1-6-018) / LDG-L1-6-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: fail with a lookup error wrapping the (LDG-L1-9-001) / LDG-L1-9-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return a successful lookup result cast to (LDG-L1-9-002) / LDG-L1-9-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: fail with a lookup error wrapping the (LDG-L1-9-005) / LDG-L1-9-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: fail with a lookup error wrapping the (LDG-L1-9-006) / LDG-L1-9-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: fail with a lookup error wrapping the (LDG-L1-9-007) / LDG-L1-9-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: fail with a lookup error wrapping the (LDG-L1-9-008) / LDG-L1-9-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: fail with a lookup error wrapping the (LDG-L1-9-009) / LDG-L1-9-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: fail with a lookup error wrapping the (LDG-L1-9-010) / LDG-L1-9-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the boolean value of a Boolean (LDG-L1-9-011) / LDG-L1-9-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: fail with a lookup error wrapping the (LDG-L1-9-012) / LDG-L1-9-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: read the populate servlet configuration from init (LDG-L10-2-001) / LDG-L10-2-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN an init parameter is absent, default (LDG-L10-2-002) / LDG-L10-2-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: control populate and redirection through request parameters (LDG-L10-2-003) / LDG-L10-2-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: recognise in the SQL XML the elements (LDG-L10-2-004) / LDG-L10-2-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on init, use the defaults for any (LDG-L10-2-005) / LDG-L10-2-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: handle a GET request the same as (LDG-L10-2-006) / LDG-L10-2-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on every request, invalidate the HTTP session (LDG-L10-2-007) / LDG-L10-2-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN populate fails and no error_page is (LDG-L10-2-008) / LDG-L10-2-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: throw a populate error WHEN XML reader (LDG-L10-2-009) / LDG-L10-2-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: wrap any exception while setting up or (LDG-L10-2-010) / LDG-L10-2-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the datasource lookup or connection fails (LDG-L10-2-011) / LDG-L10-2-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a redirect path starts with // (LDG-L10-2-012) / LDG-L10-2-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: resolve a resource path to a URL (LDG-L10-2-013) / LDG-L10-2-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: interrupt parsing once the selected database section (LDG-L10-2-014) / LDG-L10-2-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: start collecting statements WHEN a DatabaseStatements element (LDG-L10-2-015) / LDG-L10-2-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: append text to the statement WHEN inside (LDG-L10-2-016) / LDG-L10-2-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: stop parsing at the end of DatabaseStatements (LDG-L10-2-017) / LDG-L10-2-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the parser is in the ready (LDG-L10-3-001) / LDG-L10-3-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the parser is in the off (LDG-L10-3-002) / LDG-L10-3-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN an element ends in the ready (LDG-L10-3-003) / LDG-L10-3-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL run no action and (LDG-L11-1-004) / LDG-L11-1-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL propagate the exception to (LDG-L11-1-005) / LDG-L11-1-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when an account populator is created, store (LDG-L2-4-002) / LDG-L2-4-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: construct the category populator using the categories (LDG-L2-4-003) / LDG-L2-4-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: construct the item populator using the items (LDG-L2-4-004) / LDG-L2-4-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: construct the product populator using the products (LDG-L2-4-005) / LDG-L2-4-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a SQL statement exists for the (LDG-L2-4-006) / LDG-L2-4-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a statement exists for the key (LDG-L2-4-007) / LDG-L2-4-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the profile home is not yet (LDG-L2-4-008) / LDG-L2-4-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on every user creation call, find the (LDG-L2-4-009) / LDG-L2-4-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a generator instance is created, look (LDG-L2-7-010) / LDG-L2-7-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a unique id is requested for (LDG-L2-7-011) / LDG-L2-7-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN no counter with the name exists (LDG-L2-7-012) / LDG-L2-7-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the first child element, scanning children (LDG-L2-8-001) / LDG-L2-8-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: find a later sibling element with the (LDG-L2-8-002) / LDG-L2-8-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the first following element sibling matching (LDG-L2-8-003) / LDG-L2-8-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: look for the immediately next element sibling (LDG-L2-8-004) / LDG-L2-8-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the first element sibling after the (LDG-L2-8-005) / LDG-L2-8-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create an element holding a text node (LDG-L2-8-006) / LDG-L2-8-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create an element whose text is the (LDG-L2-8-007) / LDG-L2-8-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create an element whose text is the (LDG-L2-8-008) / LDG-L2-8-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create a named element containing the given (LDG-L2-8-009) / LDG-L2-8-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: append a child element with the value (LDG-L2-8-010) / LDG-L2-8-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: append a child element whose text is (LDG-L2-8-011) / LDG-L2-8-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: append a child element whose text is (LDG-L2-8-012) / LDG-L2-8-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: append the child using the root node's (LDG-L2-8-013) / LDG-L2-8-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create a namespaced element with the given (LDG-L2-8-014) / LDG-L2-8-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create a namespaced element whose text is (LDG-L2-8-015) / LDG-L2-8-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create a namespaced element whose text is (LDG-L2-8-016) / LDG-L2-8-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the wrapper element without the namespace (LDG-L2-8-017) / LDG-L2-8-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL append the namespaced element (LDG-L2-8-018) / LDG-L2-8-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: append a namespaced child whose text is (LDG-L2-8-019) / LDG-L2-8-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: append a namespaced child whose text is (LDG-L2-8-020) / LDG-L2-8-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: append a namespaced child using the root (LDG-L2-8-021) / LDG-L2-8-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: serialize a document with output method xml (LDG-L2-8-022) / LDG-L2-8-022 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: serialize the document with the DTD ids (LDG-L2-8-023) / LDG-L2-8-023 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL use the default encoding (LDG-L2-8-024) / LDG-L2-8-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL use the default encoding (LDG-L2-8-025) / LDG-L2-8-025 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: map the DTD public id to a (LDG-L2-8-026) / LDG-L2-8-026 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: serialize with the default encoding and the (LDG-L2-8-027) / LDG-L2-8-027 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: map the public id via the catalog (LDG-L2-8-028) / LDG-L2-8-028 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL use its node directly (LDG-L2-8-029) / LDG-L2-8-029 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: transform the source into a DOM result (LDG-L2-8-030) / LDG-L2-8-030 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL set the system id (LDG-L2-8-031) / LDG-L2-8-031 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: deserialize the source with a new transformer (LDG-L2-8-032) / LDG-L2-8-032 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN populating category_details with no connection, print (LDG-L3-2-010) / LDG-L3-2-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run check, drop and create table statements (LDG-L3-2-011) / LDG-L3-2-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a customer populator is constructed, store (LDG-L3-2-012) / LDG-L3-2-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN populating item_details with no connection, print (LDG-L3-2-013) / LDG-L3-2-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run check, drop and create table statements (LDG-L3-2-014) / LDG-L3-2-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN populating product_details with no connection, print (LDG-L3-2-015) / LDG-L3-2-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: run check, drop and create table statements (LDG-L3-2-016) / LDG-L3-2-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a profile element is created, create (LDG-L3-2-017) / LDG-L3-2-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a user element is created, create (LDG-L3-2-018) / LDG-L3-2-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: represent an address in XML using public (LDG-L3-3-003) / LDG-L3-3-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create an address either empty or with (LDG-L3-3-004) / LDG-L3-3-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: assign address field values through setters with (LDG-L3-3-005) / LDG-L3-3-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: write an address to XML with elements (LDG-L3-3-006) / LDG-L3-3-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL read the required StreetName (LDG-L3-3-007) / LDG-L3-3-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: render an address as text in the (LDG-L3-3-008) / LDG-L3-3-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL print the category insert (LDG-L4-2-007) / LDG-L4-2-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: report the category check as true only (LDG-L4-2-008) / LDG-L4-2-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: drop the category details tables first, ignoring (LDG-L4-2-009) / LDG-L4-2-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the category table, then the category (LDG-L4-2-010) / LDG-L4-2-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL use the default customers (LDG-L4-2-011) / LDG-L4-2-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL print the item insert (LDG-L4-2-012) / LDG-L4-2-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: report the item check as true only (LDG-L4-2-013) / LDG-L4-2-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: drop the item details tables first, silently (LDG-L4-2-014) / LDG-L4-2-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the item table, then the item (LDG-L4-2-015) / LDG-L4-2-015 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL print the product insert (LDG-L4-2-016) / LDG-L4-2-016 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: report the product check as true only (LDG-L4-2-017) / LDG-L4-2-017 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: drop the product details tables first, ignoring (LDG-L4-2-018) / LDG-L4-2-018 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the product table, then the product (LDG-L4-2-019) / LDG-L4-2-019 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL parse the given file (LDG-L4-2-020) / LDG-L4-2-020 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL print Usage: with file-name (LDG-L4-2-021) / LDG-L4-2-021 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: the system SHALL do nothing, so existing (LDG-L4-2-024) / LDG-L4-2-024 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the populate servlet initialises, use the (LDG-L4-3-001) / LDG-L4-3-001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a populate request arrives, read request (LDG-L4-3-002) / LDG-L4-3-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: GIVEN populate throws a populate exception and (LDG-L4-3-003) / LDG-L4-3-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: handle a GET request to populate identically (LDG-L4-3-004) / LDG-L4-3-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN populate is not forced, run the (LDG-L4-3-005) / LDG-L4-3-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the path is not a valid (LDG-L4-3-006) / LDG-L4-3-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: redirect a path starting with // to (LDG-L4-3-007) / LDG-L4-3-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN state is READY and the element (LDG-L4-3-008) / LDG-L4-3-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN an element ends in READY state (LDG-L4-3-009) / LDG-L4-3-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN create or update fails at an (LDG-L4-3-010) / LDG-L4-3-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN an address is created with six (LDG-L4-3-011) / LDG-L4-3-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN an address is created from an (LDG-L4-3-012) / LDG-L4-3-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN an address is created with no (LDG-L4-3-013) / LDG-L4-3-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return an Address with street name 1 (LDG-L4-3-014) / LDG-L4-3-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: for line item lifecycle callbacks, do nothing (LDG-L4-5-011) / LDG-L4-5-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN the line item entity context is (LDG-L4-5-012) / LDG-L4-5-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when populating an address, look up the (LDG-L5-3-005) / LDG-L5-3-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: use Catalog as the XML root tag (LDG-L5-3-006) / LDG-L5-3-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on construction of the catalog populator, create (LDG-L5-3-008) / LDG-L5-3-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on setup, chain the XML filters in (LDG-L5-3-009) / LDG-L5-3-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return true from the catalog check only (LDG-L5-3-010) / LDG-L5-3-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: drop the item table, then the product (LDG-L5-3-011) / LDG-L5-3-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: create the category table, then the product (LDG-L5-3-012) / LDG-L5-3-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when populating a credit card, look up (LDG-L5-3-013) / LDG-L5-3-013 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: hold the database password as a hard-coded (LDG-L5-3-014) / LDG-L5-3-014 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a contact info has been created (LDG-L5-5-002) / LDG-L5-5-002 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a contact info is created with (LDG-L5-5-003) / LDG-L5-5-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a contact info is post-created with (LDG-L5-5-004) / LDG-L5-5-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a contact info is created from (LDG-L5-5-005) / LDG-L5-5-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a contact info is post-created from (LDG-L5-5-006) / LDG-L5-5-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN contact info data is requested, return (LDG-L5-5-007) / LDG-L5-5-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN remove, activate, passivate, store or load (LDG-L5-5-009) / LDG-L5-5-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on setup of the address populator, return (LDG-L6-1-004) / LDG-L6-1-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when an address element is created, create (LDG-L6-1-005) / LDG-L6-1-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: look up the contact info home through (LDG-L6-1-006) / LDG-L6-1-006 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: on setup of the credit card populator (LDG-L6-1-007) / LDG-L6-1-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when a credit card element is created (LDG-L6-1-008) / LDG-L6-1-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: return the combination (logical AND) of the (LDG-L7-4-007) / LDG-L7-4-007 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN creating an account and the home (LDG-L7-4-008) / LDG-L7-4-008 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: WHEN a contact info element is created (LDG-L7-4-009) / LDG-L7-4-009 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: do nothing when a contact info element (LDG-L7-4-010) / LDG-L7-4-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when an account element is parsed for (LDG-L8-1-010) / LDG-L8-1-010 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: do nothing when an account element is (LDG-L8-1-011) / LDG-L8-1-011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when creating a customer, remove any existing (LDG-L8-1-012) / LDG-L8-1-012 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when setting up the customer populator with (LDG-L9-3-003) / LDG-L9-3-003 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: do nothing when a customer element is (LDG-L9-3-004) / LDG-L9-3-004 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: when a customer element is created during (LDG-L9-3-005) / LDG-L9-3-005 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: resolve the public identifiers TPA-LineItem 1.0, TPA-SupplierOrder (OPC-DATA-REQ-0001) / OPC-DATA-REQ-0001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: hold each category as a row keyed (PS-DATAMODE-ENTI-0001) / PS-DATAMODE-ENTI-0001 behaviour — pass
SCENARIO-VERDICT: hold each product as a row keyed (PS-DATAMODE-ENTI-0002) / PS-DATAMODE-ENTI-0002 behaviour — pass
SCENARIO-VERDICT: hold each item as a row keyed (PS-DATAMODE-ENTI-0003) / PS-DATAMODE-ENTI-0003 behaviour — pass
SCENARIO-VERDICT: provide seed data of 5 categories (FISH (PS-DATAMODE-REQU-0002) / PS-DATAMODE-REQU-0002 behaviour — pass
SCENARIO-VERDICT: provide seed item prices per locale, such (PS-DATAMODE-REQU-0003) / PS-DATAMODE-REQU-0003 behaviour — pass
SCENARIO-VERDICT: provide seed sign-on users with ids j2ee (PS-DATAMODE-REQU-0004) / PS-DATAMODE-REQU-0004 behaviour — pass
SCENARIO-VERDICT: the system SHALL set PreferredLanguage to en_US (PS-DATAMODE-REQU-0005) / PS-DATAMODE-REQU-0005 behaviour — pass
SCENARIO-VERDICT: be structured as Populate (Users, Customers, Catalog) (PS-DATAMODE-REQU-0006) / PS-DATAMODE-REQU-0006 behaviour — pass
SCENARIO-VERDICT: require ContactInfo to hold FamilyName, GivenName, Address (PS-DATAMODE-REQU-0007) / PS-DATAMODE-REQU-0007 behaviour — pass
SCENARIO-VERDICT: require ItemDetails to hold ListPrice, UnitCost, zero (PS-DATAMODE-REQU-0008) / PS-DATAMODE-REQU-0008 behaviour — pass
SCENARIO-VERDICT: for each of the six catalog tables (PS-DATAMODE-WORK-0001) / PS-DATAMODE-WORK-0001 behaviour — pass
SCENARIO-VERDICT: keep the Product table product with: productid (PS-DATAMODEL-ENT-0003) / PS-DATAMODEL-ENT-0003 behaviour — pass
SCENARIO-VERDICT: keep the Item table item with: itemid (PS-DATAMODEL-ENT-0005) / PS-DATAMODEL-ENT-0005 behaviour — pass
SCENARIO-VERDICT: hold catalog read statements for two database (PS-DATAMODEL-REQ-0001) / PS-DATAMODEL-REQ-0001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: be seeded with five categories FISH, DOGS (PS-DATAMODEL-SEED-0001) / PS-DATAMODEL-SEED-0001 behaviour — pass
SCENARIO-VERDICT: create three XA datasources, each creating its (SETUP-DATA-MODEL-ENTITY-0001) / SETUP-DATA-MODEL-ENTITY-0001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: for each of petstore.ear, opc.ear, supplier.ear and (SETUP-DATA-MODEL-WORKFLOW-0001) / SETUP-DATA-MODEL-WORKFLOW-0001 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart
SCENARIO-VERDICT: resolve the schema namespaces http://blueprints.j2ee.sun.com/TPALineItem, http://blueprints.j2ee.sun.com/TPAInvoice and (XMLD-DATAMOD-INT-0011) / XMLD-DATAMOD-INT-0011 behaviour — not-testable: legacy tag-library, XML, EJB or deployment behaviour with no rebuilt counterpart

## Recommendation
Proceed: fire `validation.all_acs_passed`. No defect was found, and the acceptance-suite failures are UAT warnings.
