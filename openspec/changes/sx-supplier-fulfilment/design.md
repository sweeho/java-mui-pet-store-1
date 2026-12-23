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
