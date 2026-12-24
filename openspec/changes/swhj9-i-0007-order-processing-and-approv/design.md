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

## Target design

### Components
- Order intake: receives the placed purchase order and records it with status PENDING.
- Approval policy: approves automatically up to 500 for en_US and up to 50000 for ja_JP; larger orders wait for an administrator. Thresholds are configuration values.
- Status tracker: PENDING, APPROVED, DENIED, COMPLETED.
- Supplier hand-off: on approval builds and sends the supplier purchase order to `supplier-fulfilment`.
- Invoice handler: updates quantity shipped and completes the order.

### Data
- Owns the order status and order rows from `data-model`; reads locale and total of the order. No screens belong to this capability.
- Open: behaviour for locale strings with two or more underscores, which fails in the legacy application (manifest risk). Open: thresholds for locales other than the two named.

### Interfaces
- In: place order from `checkout-and-payment`; approve or deny from `order-administration`; invoice from `supplier-fulfilment`.
- Out: supplier purchase order; completed and approved events for `notifications`.
- Open: the transport. The stack records no message broker; an asynchronous hand-off would need a stack component request or an in-application mechanism backed by the database.

### Stack choices
- Spring Framework 7.1.1 services and transactions; Spring Data JPA 4.2.1 on SQL Server 2022.
- Spring RestClient 7.1.1 if the supplier is called over HTTP, with a timeout and bounded retries.
- Micrometer 1.18.1 counters for orders by status.
