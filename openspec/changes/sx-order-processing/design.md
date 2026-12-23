## Context

Legacy implementation notes for `order-processing`. This file describes how the legacy application does it, not the replacement.

## How the legacy application implements it

- Orders arrive on the JMS queue `jms/opc/OrderQueue` and are handled by a message-driven purchase order processor. It parses the purchase order XML, creates the purchase order entity and a process manager entry, and auto-approves by locale and total (limits `500` for `en_US`, `50000` for `ja_JP`).
- Approvals go to `jms/opc/OrderApprovalQueue`; an order approval processor updates statuses and, for `APPROVED` orders, builds supplier PO XML for the supplier queue. Invoices arrive on the topic `jms/opc/InvoiceTopic`; completed-order mail goes to `jms/opc/MailCompletedOrderQueue`.
- The process manager is a stateless session bean over a container-managed `Manager` entity, persisted in `order_manager` (status values `PENDING`, `APPROVED`, `DENIED`, `COMPLETED`; the code also names `SHIPPED_PART`, which the table's check does not allow).
- The line item is a container-managed entity with transactional accessors and no role checks. Purchase order, order approval and invoice documents are serialised and parsed by hand-written XML classes with DTD or XSD validation controlled by environment entries.
- Descriptor facts (JNDI names, resource and ejb references, transaction attributes) live in `sun-j2ee-ri.xml` and `ejb-jar.xml`; they are recorded as requirements where an operator sees them.
- The locale parser fails with a NullPointerException for strings with two or more underscores (`LDG-L0-8-003`); this looks like a legacy defect.

## User interface

No screen records were extracted for this capability; its user interface is unspecified.
