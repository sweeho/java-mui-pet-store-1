## Legacy implementation notes

- Catalog schema: `category`, `category_details`, `product`, `product_details`, `item`, `item_details` in Cloudscape and Oracle DDL scripts (Oracle uses varchar for the char(10) columns). Order-side objects (`po_line_item`, `purchase_order`, `order_manager`, `v_order_status`, indexes) come from the DDL export of the inventory.
- Catalog reads and table lifecycle (check, create, insert, drop) are SQL statements in a dialect-keyed XML file (`cloudscape`, `oracle`), loaded by the populate servlet at `/Populate`.
- Seed data lives in `Populate-UTF8.xml` (Users, Customers, Catalog). The populate servlet parses it with a SAX handler chain (category, product, item, user, profile, account, contact info, credit card, address populators).
- Order processing (OPC) and supplier modules persist through EJB 2 container-managed persistence: abstract schemas `PurchaseOrder`, `ContactInfo`, `Address`, `CreditCard`, `LineItem`, `Counter`, `Customer`, `Profile`, `Account`; tables are created on deploy and dropped on undeploy by the vendor deployment descriptors, with relationships and cascade deletes declared in `ejb-jar.xml`.
- Container-managed transaction attributes on those beans are declared per method in `ejb-jar.xml`.
- The `xmldocuments` component serialises and parses address, line item, supplier order and invoice documents against bundled DTD and XSD files, resolved through an entity catalog.
- JSTL (`c`, `sql`, `x`) and the WAF tag library are TLD declarations shipped with the application; the JSTL ones are third-party.
- Setup (Ant) creates three XA datasources `jdbc/petstore/PetStoreDB`, `jdbc/supplier/SupplierDB`, `jdbc/opc/OPCDB` and deploys the four EARs in order.
- The page layout templates carry a misspelled `bgccolor` attribute, so the sidebar gray background is never applied.
- The records `PS-DATAMODE-*` were consolidated from the PS-DATAMODEL pass records; their wording was written from the consolidated statements and should be checked against the seed files.

## Target design

### Components
- Entities and repositories: Spring Data JPA entities for category, product, item, their per-locale details, inventory, customer, account, profile, contact, address, credit card, purchase order, line item, order status and supplier order, each in its feature package.
- Schema definition: `db/schema.sql` regenerated from the entities, plus `db/objects.sql` for views and `db/seed.sql` for reference data.
- Seed loader: loads categories, products, items, users and customers in en_US, ja_JP and zh_CN from one definition (PRD goal; manifest "Seed data").

### Data
- Owns all persistent data of the product; every other capability reads and writes through it.
- Constraints enforced by the database: keys and foreign keys; one details row per locale for category, product and item; order status limited to PENDING, APPROVED, DENIED or COMPLETED; inventory quantity not below 0; quantity shipped not above quantity.
- Open: protection of passwords and card numbers (PRD, Open questions). Open: the status SHIPPED_PART that the legacy code names but the status check rejects; the PRD states the four-value check as current.
- Production data migration is out of scope.

### Interfaces
- No public endpoint. Offers the schema and the seed load to the other capabilities. The seed load runs at start-up or from an operator action; which is open.

### Stack choices
- SQL Server 2022 with the Microsoft JDBC driver 13.6.3.jre11 and HikariCP 7.1.0.
- Hibernate ORM 7.4.18.Final and Spring Data JPA 4.2.1; `ddl-auto` stays `validate`, schema changes ship as the committed schema file.
- JUnit 6.1.3 and Spring Boot Test 4.2.1 for entity and constraint tests on the throwaway database.
