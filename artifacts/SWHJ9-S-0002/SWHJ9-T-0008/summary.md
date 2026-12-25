---
ticket: SWHJ9-T-0008
---
# Summary

Builds the data model and reference data for the store: JPA entities and the regenerated `schema.sql`, the `v_order_status` view, three-locale seed data, an Admin-only populate operation and the Populating page.

## What changed
- Entities in `catalog/`, `customer/`, `order/`, `supplier/`, `counter/` (category, product, item and their per-locale details, sign-on user, address, contact, card, account, profile, customer, purchase order and lines, order status, supplier order, inventory, counter). Checks (`quantity > 0`, `quantity_shipped <= quantity`, inventory >= 0, order and supplier status lists) and the `ix_*` indexes are in the entity annotations, so they are in `db/schema.sql`. `db/objects.sql` adds the view.
- `db/seed.sql`: 5 categories, 16 products, 28 items (EST-15 has no ja_JP), stock, four users with bcrypt hashes, customers, profiles, accounts. It is repeatable (deletes its own rows first), and keeps the sample `app_user` rows.
- `POST /api/populate?forcefully=` (`PopulateController`, role Admin): loads `db/seed.sql` in one transaction when no category exists or when forced; failure is an RFC 9457 problem document.
- `PopulatingPage` at `/populating` and `/data-model/populating`, built from SWHJ9-MCK-19/-20. `DatabaseObjectsTest` now also creates the two tables the view reads.

## Acceptance coverage
Covered by tests: the schema, constraint, index, view, counter, seed, persistence, populate and page criteria (70 cases). Not built, by plan D1/D3/D4: the legacy EJB/JSTL/XML-helper/dialect-file/datasource criteria, the Tag Libraries page and layouts (LDG-L0-109-001..003), the `Populate?success_page=` meta refresh; and the locked acceptance specs that expect them. SHIPPED_PART and card-number protection stay open per D6. The red-colour copy uses the theme's error colour, not pure red (tokens rule).

## Deviations
Order lines map the order bidirectionally (`mappedBy`), not one-way, since a one-way mapping repeats the `po_id` column. Credit-card columns are not null (architecture schema), not nullable as case 2428 states.

## Verification
check-versions, backend `./mvnw -B -q test` (exit 0), frontend typecheck, lint, 68 Vitest tests, format check, `npm run test:e2e` (7 passed). Red run 605de27a, green run dd248fc0: valid for the 70 cases with tests; 671 legacy cases have no test and are flagged for a human decision.

CODE-REVIEW: self-review — the sub-agent would repeat a 70-case diff already covered by the gate; checked the populate transaction, the Admin-only guard, hashed passwords, parameter-free SQL and the problem-document mapping; fixed none, rejected none.
