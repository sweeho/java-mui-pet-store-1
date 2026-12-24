# Design notes: legacy implementation of supplier fulfilment

These notes describe how the legacy application implements the capability. They are not a target design.

## Legacy structure
- Supplier web application (`legacy-source/app/src/apps/supplier`): an entry page, a home page and an inventory update page rendered as JSPs, with a request servlet that forwards to `/index.jsp` on GET and handles `logout` and `updateinventory` screens inside a user transaction.
- Purchase order message-driven bean on queue `jms/supplier/PurchaseOrderQueue` hands the XML to a stateless order fulfilment facade, which parses the supplier order, persists it, ships against inventory and returns an invoice published to topic `jms/opc/InvoiceTopic`.
- Persistence is container-managed entity beans (SupplierOrder, LineItem, ContactInfo, Address, Inventory) with transaction attribute Required on nearly every method; the schema is in the DDL exports (supplier_order, po_line_item, inventory).
- XML documents (supplier order DTD/XSD, invoice DTD/XSD, TPA supplier order XSL) live in `components/xmldocuments`, `components/supplierpo` and `components/purchaseorder`.
- Configuration values (XML validation flags, schema names, entity catalog URL, transition delegate class) come from environment entries and the conf properties.

## Legacy quirks
- The inventory request servlet keeps a fromDoGet flag shared across concurrent requests.
- Reducing inventory does not check against the available quantity.
- Several lifecycle callbacks and constructors intentionally do nothing.

## Records by kind
- requirement: 52
- integration: 76
- business-rule: 142
- workflow: 18
- screen: 7
- entity: 32

## Target design

### Components
- Supplier order receiver: parses an incoming purchase order and stores a supplier order with its lines.
- Shipping service: sets quantity shipped and reduces inventory when stock is available.
- Invoice publisher: sends an invoice to `order-processing` when an order ships.
- Inventory pages: entry, home, inventory view and inventory update, restricted to the administrator role.

### Data
- Owns supplier order and inventory rows from `data-model`; inventory never below 0. Stock updates (`qty_<itemId>` values) run in one transaction.
- Open: the legacy application reduces inventory without checking availability; the rebuild must decide (PRD).

### Interfaces
- Screens: supplier entry, supplier home, inventory view, inventory updated.
- Endpoints (proposed): `GET /api/supplier/inventory`, `PUT /api/supplier/inventory`, both `hasRole` administrator.
- In: supplier purchase order from `order-processing`. Out: invoice. Transport is open (see `order-processing`).

### Stack choices
- Spring MVC and Spring Security 7.2.1 method security; Spring Data JPA 4.2.1 with a transaction on stock update.
- React 19.3.1, MUI 9.6.0 and MUI X Data Grid 9.19.0 for the inventory table.
- JUnit 6.1.3 for shipping and stock rules.
