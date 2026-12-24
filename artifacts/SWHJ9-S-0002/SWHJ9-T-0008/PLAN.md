# PLAN — SWHJ9-T-0008 Data model and reference data

Change: `swhj9-i-0002-data-model-and-reference-da` (read `design.md` first, then the delta spec, `test-cases.md`).

## Objective
Give every other capability one agreed set of records and starting data: catalog, customers, orders, supplier stock, counters, lookup indexes, three-locale seed data, an operator-triggered populate, and the Populating page.

## Codebase findings
- Backend today has only `user/AppUser` (+repository, controller) with `db/schema.sql`, `objects.sql`, `seed.sql` (sample rows `app_user`). `SchemaTest` compares `schema.sql` to the entities; `DatabaseObjectsTest` covers `objects.sql`.
- Frontend has `routes.ts` (single area table), `App.tsx`, `pages/LandingPage`, `AreaPage`. No Populating page.
- CI (`.github/workflows/ci.yml`) already runs on pushes/PRs to `vortex/**`: no CI phase. Test harness exists (JUnit, Vitest, Playwright, acceptance suite).

## Steps (work `tasks.md` groups in order)
1. Catalog schema (tasks 1.1-1.5): entities `Category`, `CategoryDetails`, `Product`, `ProductDetails`, `Item`, `ItemDetails` (composite key id+locale), `Inventory`, `Counter`, `PurchaseOrder`, `PoLineItem`, `OrderStatus` under feature packages; CHECK constraints (quantity >= 1, inventory >= 0, shipped <= quantity, status in PENDING/APPROVED/DENIED/COMPLETED); non-unique indexes per `ix_*` requirements; `v_order_status` in `db/objects.sql`. Regenerate `db/schema.sql` (extra `regenerate-schema`). Constraints ship as SQL Server DDL in `schema.sql`/`objects.sql` and are tested on the throwaway DB.
2. Seed data (2.1-2.3): `db/seed.sql` with 5 categories, 16 products, 28 items in en_US/ja_JP/zh_CN (EST-15 has no ja_JP), four users/customers with profiles and sample accounts. Seed GO-separated; replaces the `app_user` sample rows only if `AppUser` is removed (keep it if the sign-in code needs it).
3. Persistence (3.1-3.3): JPA entities `Address`, `ContactInfo`, `CreditCard`, `Account`, `Customer`, `Profile`; cascade rules from design.md; `@Transactional` on services/repositories, not EJB descriptors.
4. Populate (4.1-4.3): backend `POST /api/populate` (Admin role via `@PreAuthorize`; parameters `forcefully`, success/error page) that loads the seed when empty or forced; error mapped to RFC 9457 problem details. Dialect statements and EJB/XML-DTD machinery are NOT rebuilt (see discrepancies).
5. Screens (5.1): `PopulatingPage.tsx` (MUI, route in `routes.ts`) with the "please wait" banner then navigation to the landing page; TanStack Query call through `apiFetch`. 5.2 Tag Libraries page and layouts: not built (see discrepancies).
6. Setup (6.1): one database (SQL Server schema) replaces the three datasources; document in README only if existing setup text names the old ones.

## File/module ownership
backend `catalog/ customer/ order/ supplier/ counter/ populate/` (+tests), `db/schema.sql`, `db/objects.sql`, `db/seed.sql`; frontend `pages/PopulatingPage*`, `routes.ts`, `App.tsx` route; `e2e/populate.spec.ts`. Root docs are not part of this ticket.

## Design reference
Approved mockups: SWHJ9-MCK-19 (Populating page, default, 1440) and SWHJ9-MCK-20 (Populating page, Mobile, 390). Route: the Populating page route added in `routes.ts` (`/populating`), state: loading ("please wait"). Exported and committed as `artifacts/SWHJ9-S-0002/design/default-populating-page.html` and `mobile-populating-page.html`.

## Definition of Done
AC-1..AC-30 of the ticket (listed in ticket acceptance criteria); backend JUnit tests on the throwaway DB for every constraint, `SchemaTest` green with regenerated `schema.sql`, Vitest test for the Populating page, a Playwright spec for populate-then-landing; the app builds and the full gate is green.

## Spec discrepancies
- D1: The delta spec (740 requirements) was extracted from the legacy EJB 2 / JSP code. About 700 describe framework internals: JSTL/XML/SQL/WAF tag libraries, EJB transaction attributes, JNDI names, service locators, entity resolvers, DOM/XML helpers, SAX loader state machines, Cloudscape/Oracle dialect files, RmiJdbc driver, EAR deployment. They have no equivalent in Spring Boot/JPA/SQL Server. The FEATURE's criteria therefore carry only the requirements that describe observable data behaviour and screens (30 criteria); the rest are intentionally unmapped and need a human decision at the planning gate (reject or mark not applicable).
- D2: Proposal says "records that only describe the vendored JSTL tag library... recommendation to reject": consistent with D1.
- D3: The Tag Libraries page and the two layout templates (LDG-L0-109-001..003) are kept as criteria verbatim but the brief states they are NOT rebuilt (demo-framework pages excluded by the PRD). Implementation does not build them; Validation should treat them as not applicable.
- D4: Requirements say the database is Derby (`jdbc:derby`, dialect cloudscape/oracle) and three XA datasources; the target is SQL Server 2022 with one schema. The Populating page text ("Java Pet Store Supplier Application", `Populate?success_page=//petstore/main.screen`) is legacy wording; follow the mockup for layout, keep the quoted message text.
- D5: Stack rule asks for one ticket per service; the adopted-spec instruction fixes one FEATURE for the change, so this ticket spans backend and a single frontend page.
- D6: Open in design.md: password and card-number protection; legacy `SHIPPED_PART` status rejected by the check. Implementation stores passwords only as a slow salted hash and card numbers as in the spec; does not add SHIPPED_PART.
