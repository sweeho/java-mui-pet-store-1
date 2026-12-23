# Supplier fulfilment (extracted from legacy)

## Why
Recover the behaviour of the legacy supplier application: receiving a purchase order message, persisting it, shipping against inventory, producing invoices and publishing them to the invoice topic.

## What changes
Adds the `supplier-fulfilment` capability: 327 requirements recovered from the supplier, supplierpo, purchaseorder and xmldocuments components, configuration and the database schema, including 7 screen requirements.

## Impact
Covers the supplier order, line item and inventory data, the order fulfilment workflow, the supplier and invoice XML documents, and the supplier inventory pages.
