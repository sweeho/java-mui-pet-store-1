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
