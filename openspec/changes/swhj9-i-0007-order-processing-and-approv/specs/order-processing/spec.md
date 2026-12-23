## ADDED Requirements

### Requirement: Represent an exchanged order line item document with exactly [LI-ORDER-ENT-0001]
ID: SWHJ9-R-0891
Recovered from: LI-ORDER-ENT-0001
The system SHALL represent an exchanged order line item document with exactly these elements, in this order: `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice`, each holding plain text.

#### Scenario: LI-ORDER-ENT-0001 holds
ID: SWHJ9-R-0891.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL represent an exchanged order line item document with exactly these elements, in this order: `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice`, each holding plain text.

### Requirement: Exchange a line item (old 1 [XMLD-OP-INT-0106]
ID: SWHJ9-R-0894
Recovered from: XMLD-OP-INT-0106
The system SHALL exchange a line item (old 1.0 form) as the elements `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity` and `UnitPrice`, in that order, all text.

#### Scenario: XMLD-OP-INT-0106 holds
ID: SWHJ9-R-0894.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL exchange a line item (old 1.0 form) as the elements `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity` and `UnitPrice`, in that order, all text.

### Requirement: Exchange a third-party invoice document whose root element is [XMLD-ORDPROC-INT-0001]
ID: SWHJ9-R-2529
Recovered from: XMLD-ORDPROC-INT-0001
The system SHALL exchange a third-party invoice document whose root element is `Invoice` (namespace `http://blueprints.j2ee.sun.com/TPAInvoice`) containing, in order, `OrderId` (string), `UserId` (string), `OrderDate` (date), `ShippingDate` (date) and `LineItems`, where `LineItems` holds one or more line items; the DTD form also gives `Invoice` a `locale` attribute defaulting to `en_US`.

#### Scenario: XMLD-ORDPROC-INT-0001 holds
ID: SWHJ9-R-2529.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL exchange a third-party invoice document whose root element is `Invoice` (namespace `http://blueprints.j2ee.sun.com/TPAInvoice`) containing, in order, `OrderId` (string), `UserId` (string), `OrderDate` (date), `ShippingDate` (date) and `LineItems`, where `LineItems` holds one or more line items; the DTD form also gives `Invoice` a `locale` attribute defaulting to `en_US`.

### Requirement: LineItems SHALL contain at least one LineItem (minOccurs="1") and [XMLD-ORDPROC-INT-0002]
ID: SWHJ9-R-2530
Recovered from: XMLD-ORDPROC-INT-0002
GIVEN an invoice document, WHEN it is validated against its schema, THEN `LineItems` SHALL contain at least one `LineItem` (`minOccurs="1"`) and no two line items may share the same `itemId` (uniqueness constraint `itemIdUniqueness`).

#### Scenario: XMLD-ORDPROC-INT-0002 holds
ID: SWHJ9-R-2530.01
- **GIVEN** an invoice document,
- **WHEN** it is validated against its schema,
- **THEN** `LineItems` SHALL contain at least one `LineItem` (`minOccurs="1"`) and no two line items may share the same `itemId` (uniqueness constraint `itemIdUniqueness`).

### Requirement: Require each third-party line item (LineItem [XMLD-ORDPROC-INT-0005]
ID: SWHJ9-R-0155
Recovered from: XMLD-ORDPROC-INT-0005
The system SHALL require each third-party line item (`LineItem`, namespace `http://blueprints.j2ee.sun.com/TPALineItem`) to carry the attributes `categoryId`, `productId` and `itemId` (strings), `lineNo` (non-negative integer), `quantity` (positive integer) and `unitPrice` (decimal, minimum inclusive `0.0`), all required.

#### Scenario: XMLD-ORDPROC-INT-0005 holds
ID: SWHJ9-R-0155.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL require each third-party line item (`LineItem`, namespace `http://blueprints.j2ee.sun.com/TPALineItem`) to carry the attributes `categoryId`, `productId` and `itemId` (strings), `lineNo` (non-negative integer), `quantity` (positive integer) and `unitPrice` (decimal, minimum inclusive `0.0`), all required.

### Requirement: Define a purchase order document with root PurchaseOrder (attribute [XMLD-ORDPROC-INT-0006]
ID: SWHJ9-R-3071
Recovered from: XMLD-ORDPROC-INT-0006
The system SHALL define a purchase order document with root `PurchaseOrder` (attribute `locale` defaulting to `en_US`) containing, in order, `OrderId`, `UserId`, `EmailId`, `OrderDate`, `ShipAddress`, `BillAddress`, `TotalPrice`, `CreditCard` and one or more `LineItem`; each address holds `FirstName`, `LastName`, `Street`, `City`, `State`, `Country`, `ZipCode`; `CreditCard` holds `CardNumber`, `ExpiryDate` and `CardType`.

#### Scenario: XMLD-ORDPROC-INT-0006 holds
ID: SWHJ9-R-3071.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL define a purchase order document with root `PurchaseOrder` (attribute `locale` defaulting to `en_US`) containing, in order, `OrderId`, `UserId`, `EmailId`, `OrderDate`, `ShipAddress`, `BillAddress`, `TotalPrice`, `CreditCard` and one or more `LineItem`; each address holds `FirstName`, `LastName`, `Street`, `City`, `State`, `Country`, `ZipCode`; `CreditCard` holds `CardNumber`, `ExpiryDate` and `CardType`.

### Requirement: Define an order approval document with root OrderApproval holding [XMLD-ORDPROC-INT-0007]
ID: SWHJ9-R-0895
Recovered from: XMLD-ORDPROC-INT-0007
The system SHALL define an order approval document with root `OrderApproval` holding one or more `Order` elements, each with `OrderId` and `OrderStatus`.

#### Scenario: XMLD-ORDPROC-INT-0007 holds
ID: SWHJ9-R-0895.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL define an order approval document with root `OrderApproval` holding one or more `Order` elements, each with `OrderId` and `OrderStatus`.

### Requirement: Define a legacy invoice document with root Invoice (attribute [XMLD-ORDPROC-INT-0010]
ID: SWHJ9-R-0896
Recovered from: XMLD-ORDPROC-INT-0010
The system SHALL define a legacy invoice document with root `Invoice` (attribute `locale` defaulting to `en_US`) containing, in order, `OrderId`, `UserId`, `OrderDate`, `ShippingDate` and one or more `LineItem`, where `LineItem` holds `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity` and `UnitPrice` as child elements.

#### Scenario: XMLD-ORDPROC-INT-0010 holds
ID: SWHJ9-R-0896.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL define a legacy invoice document with root `Invoice` (attribute `locale` defaulting to `en_US`) containing, in order, `OrderId`, `UserId`, `OrderDate`, `ShippingDate` and one or more `LineItem`, where `LineItem` holds `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity` and `UnitPrice` as child elements.

### Requirement: SHALL [LDG-L2-2-014]
ID: SWHJ9-R-3062
Recovered from: LDG-L2-2-014
The system SHALL, WHEN setting up the invoice transition, look up the queue connection factory and the completed-order mail queue and build a queue helper. GIVEN the lookup fails, THEN the system SHALL raise a transition failure. The invoice transition SHALL send its message to the completed-order mail queue, despite source comments referring to order approval.

#### Scenario: LDG-L2-2-014 holds
ID: SWHJ9-R-3062.01
- **GIVEN** the lookup fails,
- **WHEN** setting up the invoice transition, look up the queue connection factory and the completed-order mail queue and build a queue helper
- **THEN** the system SHALL raise a transition failure. The invoice transition SHALL send its message to the completed-order mail queue, despite source comments referring to order approval.

### Requirement: SHALL [LDG-L2-2-015]
ID: SWHJ9-R-2477
Recovered from: LDG-L2-2-015
The system SHALL, WHEN the invoice transition is performed, send the XML message to the queue unconditionally, even if it is null. GIVEN a JMS error, THEN the system SHALL raise a transition failure.

#### Scenario: LDG-L2-2-015 holds
ID: SWHJ9-R-2477.01
- **GIVEN** a JMS error,
- **WHEN** the invoice transition is performed, send the XML message to the queue unconditionally, even if it is null
- **THEN** the system SHALL raise a transition failure.

### Requirement: SHALL [LDG-L2-3-005]
ID: SWHJ9-R-2478
Recovered from: LDG-L2-3-005
The system SHALL, on setup of the order approval transition, obtain the connection factory, the customer-relations mail order approval queue and the supplier purchase order queue, and prepare a helper for each. GIVEN a lookup fails during setup WHEN setup runs THEN the system SHALL rethrow it as a transition failure wrapping the cause.

#### Scenario: LDG-L2-3-005 holds
ID: SWHJ9-R-2478.01
- **GIVEN** a lookup fails during setup
- **WHEN** setup runs
- **THEN** the system SHALL rethrow it as a transition failure wrapping the cause.

### Requirement: SHALL [LDG-L2-3-006]
ID: SWHJ9-R-0862
Recovered from: LDG-L2-3-006
The system SHALL, on every order approval transition, send each purchase order of the batch to the supplier purchase order queue in iteration order, and then send the single XML message to the customer-relations mail queue unconditionally, even if it is null. GIVEN any send fails WHEN the transition runs THEN the system SHALL raise a transition failure wrapping the cause and SHALL stop the remaining sends. GIVEN a purchase order send fails THEN the customer mail SHALL NOT be sent and purchase orders already sent SHALL NOT be recalled. GIVEN the batch is null WHEN the transition runs THEN a null pointer error SHALL propagate.

#### Scenario: LDG-L2-3-006 holds
ID: SWHJ9-R-0862.01
- **GIVEN** any send fails
- **WHEN** the transition runs
- **THEN** the system SHALL raise a transition failure wrapping the cause and SHALL stop the remaining sends. GIVEN a purchase order send fails THEN the customer mail SHALL NOT be sent and purchase orders already sent SHALL NOT be recalled. GIVEN the batch is null WHEN the transition runs THEN a null pointer error SHALL propagate.

### Requirement: SHALL [LDG-L2-3-008]
ID: SWHJ9-R-2479
Recovered from: LDG-L2-3-008
The system SHALL, on setup of the purchase order transition, obtain the connection factory and the order approval queue and prepare a helper. GIVEN a lookup fails during setup WHEN setup runs THEN the system SHALL raise a transition failure wrapping the cause.

#### Scenario: LDG-L2-3-008 holds
ID: SWHJ9-R-2479.01
- **GIVEN** a lookup fails during setup
- **WHEN** setup runs
- **THEN** the system SHALL raise a transition failure wrapping the cause.

### Requirement: Send the XML order approval message to the order [LDG-L2-3-009]
ID: SWHJ9-R-2480
Recovered from: LDG-L2-3-009
The system SHALL send the XML order approval message to the order approval queue when it is not null, and SHALL send nothing when it is null. GIVEN sending fails WHEN the transition runs THEN the system SHALL raise a transition failure wrapping the cause.

#### Scenario: LDG-L2-3-009 holds
ID: SWHJ9-R-2480.01
- **GIVEN** sending fails
- **WHEN** the transition runs
- **THEN** the system SHALL raise a transition failure wrapping the cause.

### Requirement: Acquire no resources when the order approval transition is [LDG-L2-3-012]
ID: SWHJ9-R-2481
Recovered from: LDG-L2-3-012
The system SHALL acquire no resources when the order approval transition is constructed; the mail queue, supplier purchase order queue and their helpers SHALL stay unset until setup is called.

#### Scenario: LDG-L2-3-012 holds
ID: SWHJ9-R-2481.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL acquire no resources when the order approval transition is constructed; the mail queue, supplier purchase order queue and their helpers SHALL stay unset until setup is called.

### Requirement: Acquire no resources when the purchase order transition is [LDG-L2-3-013]
ID: SWHJ9-R-2482
Recovered from: LDG-L2-3-013
The system SHALL acquire no resources when the purchase order transition is constructed; the order approval queue and helper SHALL stay unset until setup is called.

#### Scenario: LDG-L2-3-013 holds
ID: SWHJ9-R-2482.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL acquire no resources when the purchase order transition is constructed; the order approval queue and helper SHALL stay unset until setup is called.

### Requirement: Deliver orders by listening on the queue jms/opc/OrderQueue [LDG-L0-13-003]
ID: SWHJ9-R-0849
Recovered from: LDG-L0-13-003
The system SHALL deliver orders by listening on the queue `jms/opc/OrderQueue`. The system SHALL map the connection factory `jms/QueueConnectionFactory` to `jms/opc/QueueConnectionFactory` with default principal `j2ee`. The system SHALL map the process manager reference to `ejb/opc/processmanager/ProcessManager`, the entity catalog URL `url/EntityCatalogURL` to `http://localhost:8000/opc/EntityCatalog.jsp`, and `jms/OrderApprovalQueue` to `jms/opc/OrderApprovalQueue`.

#### Scenario: LDG-L0-13-003 holds
ID: SWHJ9-R-0849.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL deliver orders by listening on the queue `jms/opc/OrderQueue`. The system SHALL map the connection factory `jms/QueueConnectionFactory` to `jms/opc/QueueConnectionFactory` with default principal `j2ee`. The system SHALL map the process manager reference to `ejb/opc/processmanager/ProcessManager`, the entity catalog URL `url/EntityCatalogURL` to `http://localhost:8000/opc/EntityCatalog.jsp`, and `jms/OrderApprovalQueue` to `jms/opc/OrderApprovalQueue`.

### Requirement: Listen on the topic jms/opc/InvoiceTopic via jms/TopicConnectionFactory for invoicing [LDG-L0-13-004]
ID: SWHJ9-R-2397
Recovered from: LDG-L0-13-004
The system SHALL listen on the topic `jms/opc/InvoiceTopic` via `jms/TopicConnectionFactory` for invoicing. The system SHALL map the process manager reference to `ejb/opc/processmanager/ProcessManager`, the queue factory to `jms/opc/QueueConnectionFactory` with principal `j2ee`, the entity catalog URL to `http://localhost:8000/opc/EntityCatalog.jsp`, and the completed order mail queue to `jms/opc/MailCompletedOrderQueue`.

#### Scenario: LDG-L0-13-004 holds
ID: SWHJ9-R-2397.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL listen on the topic `jms/opc/InvoiceTopic` via `jms/TopicConnectionFactory` for invoicing. The system SHALL map the process manager reference to `ejb/opc/processmanager/ProcessManager`, the queue factory to `jms/opc/QueueConnectionFactory` with principal `j2ee`, the entity catalog URL to `http://localhost:8000/opc/EntityCatalog.jsp`, and the completed order mail queue to `jms/opc/MailCompletedOrderQueue`.

### Requirement: Publish the process-state manager component under ejb/opc/processmanager/Manager [LDG-L0-14-002]
ID: SWHJ9-R-3059
Recovered from: LDG-L0-14-002
The system SHALL publish the process-state manager component under `ejb/opc/processmanager/Manager`, require `username_password` authentication in realm `default`, and support transport integrity, confidentiality, trust in target and client, and caller propagation (all `supported`).

#### Scenario: LDG-L0-14-002 holds
ID: SWHJ9-R-3059.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL publish the process-state manager component under `ejb/opc/processmanager/Manager`, require `username_password` authentication in realm `default`, and support transport integrity, confidentiality, trust in target and client, and caller propagation (all `supported`).

### Requirement: SHALL [LDG-L0-14-003]
ID: SWHJ9-R-2398
Recovered from: LDG-L0-14-003
The system SHALL, when storing a process manager record, update its status by order id.

#### Scenario: LDG-L0-14-003 holds
ID: SWHJ9-R-2398.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when storing a process manager record, update its status by order id.

### Requirement: SHALL [LDG-L0-14-004]
ID: SWHJ9-R-2399
Recovered from: LDG-L0-14-004
The system SHALL, when loading a process manager record, select its status by order id.

#### Scenario: LDG-L0-14-004 holds
ID: SWHJ9-R-2399.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when loading a process manager record, select its status by order id.

### Requirement: SHALL [LDG-L0-14-005]
ID: SWHJ9-R-2400
Recovered from: LDG-L0-14-005
The system SHALL, when removing a process manager record, delete the row by order id.

#### Scenario: LDG-L0-14-005 holds
ID: SWHJ9-R-2400.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when removing a process manager record, delete the row by order id.

### Requirement: SHALL [LDG-L0-14-006]
ID: SWHJ9-R-2401
Recovered from: LDG-L0-14-006
The system SHALL, when creating a process manager record, insert the order id and status.

#### Scenario: LDG-L0-14-006 holds
ID: SWHJ9-R-2401.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when creating a process manager record, insert the order id and status.

### Requirement: SHALL [LDG-L0-14-008]
ID: SWHJ9-R-2402
Recovered from: LDG-L0-14-008
The system SHALL, on find by primary key of a process manager record, select the order id matching the key.

#### Scenario: LDG-L0-14-008 holds
ID: SWHJ9-R-2402.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, on find by primary key of a process manager record, select the order id matching the key.

### Requirement: SHALL [LDG-L0-14-010]
ID: SWHJ9-R-2403
Recovered from: LDG-L0-14-010
The system SHALL, on finding orders by status, return the distinct order ids having the given status.

#### Scenario: LDG-L0-14-010 holds
ID: SWHJ9-R-2403.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, on finding orders by status, return the distinct order ids having the given status.

### Requirement: Publish the process manager component under ejb/opc/processmanager/ProcessManager [LDG-L0-14-011]
ID: SWHJ9-R-0850
Recovered from: LDG-L0-14-011
The system SHALL publish the process manager component under `ejb/opc/processmanager/ProcessManager`, map its `ejb/Manager` reference to `ejb/opc/processmanager/ProcessManager`, and apply the same security configuration as the manager component.

#### Scenario: LDG-L0-14-011 holds
ID: SWHJ9-R-0850.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL publish the process manager component under `ejb/opc/processmanager/ProcessManager`, map its `ejb/Manager` reference to `ejb/opc/processmanager/ProcessManager`, and apply the same security configuration as the manager component.

### Requirement: Publish the purchase order component as ejb/opc/po/PurchaseOrder [LDG-L0-14-028]
ID: SWHJ9-R-2404
Recovered from: LDG-L0-14-028
The system SHALL publish the purchase order component as `ejb/opc/po/PurchaseOrder`, and map its references to contact info, credit card and line item to `ejb/opc/po/ContactInfo`, `ejb/opc/po/CreditCard` and `ejb/opc/po/LineItem`.

#### Scenario: LDG-L0-14-028 holds
ID: SWHJ9-R-2404.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL publish the purchase order component as `ejb/opc/po/PurchaseOrder`, and map its references to contact info, credit card and line item to `ejb/opc/po/ContactInfo`, `ejb/opc/po/CreditCard` and `ejb/opc/po/LineItem`.

### Requirement: SHALL [LDG-L0-14-029]
ID: SWHJ9-R-0150
Recovered from: LDG-L0-14-029
The system SHALL, when storing a purchase order, update contact and credit card keys, poDate, poEmailId, poLocale, poUserId and poValue by poId.

#### Scenario: LDG-L0-14-029 holds
ID: SWHJ9-R-0150.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when storing a purchase order, update contact and credit card keys, poDate, poEmailId, poLocale, poUserId and poValue by poId.

### Requirement: SHALL [LDG-L0-14-030]
ID: SWHJ9-R-2405
Recovered from: LDG-L0-14-030
The system SHALL, when loading a purchase order, select its columns by poId.

#### Scenario: LDG-L0-14-030 holds
ID: SWHJ9-R-2405.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when loading a purchase order, select its columns by poId.

### Requirement: SHALL [LDG-L0-14-031]
ID: SWHJ9-R-2406
Recovered from: LDG-L0-14-031
The system SHALL, when removing a purchase order, delete it by poId.

#### Scenario: LDG-L0-14-031 holds
ID: SWHJ9-R-2406.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when removing a purchase order, delete it by poId.

### Requirement: SHALL [LDG-L0-14-032]
ID: SWHJ9-R-2407
Recovered from: LDG-L0-14-032
The system SHALL, when creating a purchase order, insert 8 columns.

#### Scenario: LDG-L0-14-032 holds
ID: SWHJ9-R-2407.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when creating a purchase order, insert 8 columns.

### Requirement: SHALL [LDG-L0-14-034]
ID: SWHJ9-R-2408
Recovered from: LDG-L0-14-034
The system SHALL, on find by primary key of a purchase order, select the poId matching the key.

#### Scenario: LDG-L0-14-034 holds
ID: SWHJ9-R-2408.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, on find by primary key of a purchase order, select the poId matching the key.

### Requirement: SHALL [LDG-L0-15-002]
ID: SWHJ9-R-2409
Recovered from: LDG-L0-15-002
The system SHALL, when finding purchase orders between dates with two long values, return the `poId` of purchase orders whose `poDate` is >= the first value and <= the second value (inclusive).

#### Scenario: LDG-L0-15-002 holds
ID: SWHJ9-R-2409.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when finding purchase orders between dates with two long values, return the `poId` of purchase orders whose `poDate` is >= the first value and <= the second value (inclusive).

### Requirement: SHALL [LDG-L4-2-001]
ID: SWHJ9-R-2496
Recovered from: LDG-L4-2-001
The system SHALL, when the invoice message bean is created, look up the purchase order home, create the process manager, read the XML entity catalog URL, the invoice validation flag and the XSD validation flag, build the invoice XML document handler, and set up the invoice transition delegate.

#### Scenario: LDG-L4-2-001 holds
ID: SWHJ9-R-2496.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the invoice message bean is created, look up the purchase order home, create the process manager, read the XML entity catalog URL, the invoice validation flag and the XSD validation flag, build the invoice XML document handler, and set up the invoice transition delegate.

### Requirement: Fail creation with an EJBException wrapping the cause [LDG-L4-2-002]
ID: SWHJ9-R-2497
Recovered from: LDG-L4-2-002
GIVEN a transition, service locator, create or XML document failure WHEN the invoice message bean is created THEN the system SHALL fail creation with an `EJBException` wrapping the cause.

#### Scenario: LDG-L4-2-002 holds
ID: SWHJ9-R-2497.01
- **GIVEN** a transition, service locator, create or XML document failure
- **WHEN** the invoice message bean is created
- **THEN** the system SHALL fail creation with an `EJBException` wrapping the cause.

### Requirement: Process the text of a received invoice text message [LDG-L4-2-003]
ID: SWHJ9-R-2498
Recovered from: LDG-L4-2-003
The system SHALL process the text of a received invoice text message; WHEN that processing returns a non-null result (order completed) THEN the system SHALL perform the completed-order transition, otherwise nothing further.

#### Scenario: LDG-L4-2-003 holds
ID: SWHJ9-R-2498.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** that processing returns a non-null result (order completed)
- **THEN** the system SHALL perform the completed-order transition, otherwise nothing further.

### Requirement: Fail with an EJBException wrapping the cause [LDG-L4-2-004]
ID: SWHJ9-R-0870
Recovered from: LDG-L4-2-004
GIVEN a transition, XML document, JMS or finder failure WHEN an invoice message is handled THEN the system SHALL fail with an `EJBException` wrapping the cause, and the message is not acknowledged and is redelivered by the container. GIVEN an incoming message that is not a text message WHEN handled THEN the `ClassCastException` SHALL not be caught and SHALL propagate as a runtime exception.

#### Scenario: LDG-L4-2-004 holds
ID: SWHJ9-R-0870.01
- **GIVEN** a transition, XML document, JMS or finder failure
- **WHEN** an invoice message is handled
- **THEN** the system SHALL fail with an `EJBException` wrapping the cause, and the message is not acknowledged and is redelivered by the container. GIVEN an incoming message that is not a text message WHEN handled THEN the `ClassCastException` SHALL not be caught and SHALL propagate as a runtime exception.

### Requirement: Parse the invoice [LDG-L4-2-005]
ID: SWHJ9-R-2499
Recovered from: LDG-L4-2-005
The system SHALL parse the invoice, find the purchase order by order id and record the shipped line items, failing with a finder error if the order is not found. WHEN all order items are shipped THEN the system SHALL set the order status to `COMPLETED` and return the order id; otherwise it SHALL set the status to `SHIPPED_PART` and return null.

#### Scenario: LDG-L4-2-005 holds
ID: SWHJ9-R-2499.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** all order items are shipped
- **THEN** the system SHALL set the order status to `COMPLETED` and return the order id; otherwise it SHALL set the status to `SHIPPED_PART` and return null.

### Requirement: Create transition info with the order id and pass [LDG-L4-2-006]
ID: SWHJ9-R-0871
Recovered from: LDG-L4-2-006
WHEN a non-null completed order id is given THEN the system SHALL create transition info with the order id and pass it to the transition delegate; the mail is not sent in this code. GIVEN a transition failure THEN the error SHALL propagate and be wrapped in an `EJBException`.

#### Scenario: LDG-L4-2-006 holds
ID: SWHJ9-R-0871.01
- **GIVEN** a transition failure
- **WHEN** a non-null completed order id is given
- **THEN** the system SHALL create transition info with the order id and pass it to the transition delegate; the mail is not sent in this code. GIVEN a transition failure THEN the error SHALL propagate and be wrapped in an `EJBException`.

### Requirement: Do nothing [LDG-L4-2-022]
ID: SWHJ9-R-2500
Recovered from: LDG-L4-2-022
WHEN the invoice message-driven bean is constructed THEN the system SHALL do nothing; all setup is deferred to creation.

#### Scenario: LDG-L4-2-022 holds
ID: SWHJ9-R-2500.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the invoice message-driven bean is constructed
- **THEN** the system SHALL do nothing; all setup is deferred to creation.

### Requirement: Perform no cleanup and release no resources [LDG-L4-2-023]
ID: SWHJ9-R-2501
Recovered from: LDG-L4-2-023
WHEN the invoice bean is removed THEN the system SHALL perform no cleanup and release no resources.

#### Scenario: LDG-L4-2-023 holds
ID: SWHJ9-R-2501.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the invoice bean is removed
- **THEN** the system SHALL perform no cleanup and release no resources.

### Requirement: SHALL [LDG-L4-5-008]
ID: SWHJ9-R-0152
Recovered from: LDG-L4-5-008
The system SHALL, WHEN a line item is created with explicit values, store the category, product, item id, line number, quantity, unit price and quantity shipped.

#### Scenario: LDG-L4-5-008 holds
ID: SWHJ9-R-0152.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a line item is created with explicit values, store the category, product, item id, line number, quantity, unit price and quantity shipped
- **THEN** The system SHALL, WHEN a line item is created with explicit values, store the category, product, item id, line number, quantity, unit price and quantity shipped.

### Requirement: SHALL [LDG-L4-5-009]
ID: SWHJ9-R-0153
Recovered from: LDG-L4-5-009
The system SHALL, WHEN a line item is created from a line item object and a quantity argument, copy the fields from the line item object, take the quantity from the line item object, and store the quantity argument as the quantity shipped.

#### Scenario: LDG-L4-5-009 holds
ID: SWHJ9-R-0153.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a line item is created from a line item object and a quantity argument, copy the fields from the line item object, take the quantity from the line item object, and store the quantity argument as the quantity shipped
- **THEN** The system SHALL, WHEN a line item is created from a line item object and a quantity argument, copy the fields from the line item object, take the quantity from the line item object, and store the quantity argument as the quantity shipped.

### Requirement: SHALL [LDG-L4-5-010]
ID: SWHJ9-R-3064
Recovered from: LDG-L4-5-010
The system SHALL, WHEN line item data is requested, return a line item object with the category, product, item, line number, quantity and unit price, and SHALL omit the quantity shipped. GIVEN a line item created with a quantity argument as quantity shipped, THEN the returned object SHALL NOT carry that value, so it does not round-trip.

#### Scenario: LDG-L4-5-010 holds
ID: SWHJ9-R-3064.01
- **GIVEN** a line item created with a quantity argument as quantity shipped,
- **WHEN** line item data is requested, return a line item object with the category, product, item, line number, quantity and unit price, and SHALL omit the quantity shipped
- **THEN** the returned object SHALL NOT carry that value, so it does not round-trip.

### Requirement: Identify order approval documents with public DTD id -//Sun [LDG-L4-6-003]
ID: SWHJ9-R-2502
Recovered from: LDG-L4-6-003
The system SHALL identify order approval documents with public DTD id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD Order Approval 1.0//EN`, system id `OrderApproval.dtd`, validation on (`true`) and root element name `OrderApproval`.

#### Scenario: LDG-L4-6-003 holds
ID: SWHJ9-R-2502.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL identify order approval documents with public DTD id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD Order Approval 1.0//EN`, system id `OrderApproval.dtd`, validation on (`true`) and root element name `OrderApproval`.

### Requirement: SHALL [LDG-L4-6-004]
ID: SWHJ9-R-2503
Recovered from: LDG-L4-6-004
The system SHALL, WHEN an order is added to an order approval, append it to the order list.

#### Scenario: LDG-L4-6-004 holds
ID: SWHJ9-R-2503.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** an order is added to an order approval, append it to the order list
- **THEN** The system SHALL, WHEN an order is added to an order approval, append it to the order list.

### Requirement: Serialize an order approval using the entity catalog when [LDG-L4-6-005]
ID: SWHJ9-R-2504
Recovered from: LDG-L4-6-005
The system SHALL serialize an order approval using the entity catalog when a catalog URL is non-null, and otherwise using the DTD system id `OrderApproval.dtd`, in default encoding.

#### Scenario: LDG-L4-6-005 holds
ID: SWHJ9-R-2504.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL serialize an order approval using the entity catalog when a catalog URL is non-null, and otherwise using the DTD system id `OrderApproval.dtd`, in default encoding.

### Requirement: SHALL [LDG-L4-6-006]
ID: SWHJ9-R-2505
Recovered from: LDG-L4-6-006
The system SHALL, WHEN serializing an order approval to a string fails, wrap any exception in an XML document exception.

#### Scenario: LDG-L4-6-006 holds
ID: SWHJ9-R-2505.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** serializing an order approval to a string fails, wrap any exception in an XML document exception
- **THEN** The system SHALL, WHEN serializing an order approval to a string fails, wrap any exception in an XML document exception.

### Requirement: SHALL [LDG-L4-6-007]
ID: SWHJ9-R-0872
Recovered from: LDG-L4-6-007
The system SHALL, WHEN parsing an order approval from a string throws an XML document exception, print the root cause message to stderr and throw a new XML document exception wrapping it. The system SHALL handle only that exception type, and SHALL enable validation by default only in the one-argument string form.

#### Scenario: LDG-L4-6-007 holds
ID: SWHJ9-R-0872.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** parsing an order approval from a string throws an XML document exception, print the root cause message to stderr and throw a new XML document exception wrapping it
- **THEN** The system SHALL, WHEN parsing an order approval from a string throws an XML document exception, print the root cause message to stderr and throw a new XML document exception wrapping it. The system SHALL handle only that exception type, and SHALL enable validation by default only in the one-argument string form.

### Requirement: Build an OrderApproval root element with one child per [LDG-L4-6-008]
ID: SWHJ9-R-2506
Recovered from: LDG-L4-6-008
The system SHALL build an `OrderApproval` root element with one child per order, as the root of a new document.

#### Scenario: LDG-L4-6-008 holds
ID: SWHJ9-R-2506.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL build an `OrderApproval` root element with one child per order, as the root of a new document.

### Requirement: SHALL [LDG-L4-6-009]
ID: SWHJ9-R-3065
Recovered from: LDG-L4-6-009
The system SHALL, WHEN a node is not an element named OrderApproval, throw an error with text `OrderApproval element expected.`; otherwise it SHALL read each Order child into the list, reading the first child first and then siblings, preserving child order.

#### Scenario: LDG-L4-6-009 holds
ID: SWHJ9-R-3065.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a node is not an element named OrderApproval, throw an error with text `OrderApproval element expected.`; otherwise it SHALL read each Order child into the list, reading the first child first and then siblings, preserving child order
- **THEN** The system SHALL, WHEN a node is not an element named OrderApproval, throw an error with text `OrderApproval element expected.`; otherwise it SHALL read each Order child into the list, reading the first child first and then siblings, preserving child order.

### Requirement: SHALL [LDG-L4-6-010]
ID: SWHJ9-R-0873
Recovered from: LDG-L4-6-010
The system SHALL, WHEN run with at most one argument, read the file (default `OrderApproval.xml`), print it as XML to stdout and exit `0`. GIVEN an I/O error or XML document error WHEN running THEN it SHALL print the exception (the root cause for XML errors) and exit `2`. GIVEN more than one argument THEN it SHALL print `Usage: ` plus `com.sun.j2ee.blueprints.xmldocuments.OrderApproval` and ` [file-name]` to stderr and exit `1`.

#### Scenario: LDG-L4-6-010 holds
ID: SWHJ9-R-0873.01
- **GIVEN** an I/O error or XML document error
- **WHEN** run with at most one argument, read the file (default `OrderApproval.xml`), print it as XML to stdout and exit `0`
- **THEN** it SHALL print the exception (the root cause for XML errors) and exit `2`. GIVEN more than one argument THEN it SHALL print `Usage: ` plus `com.sun.j2ee.blueprints.xmldocuments.OrderApproval` and ` [file-name]` to stderr and exit `1`.

### Requirement: SHALL [LDG-L4-6-012]
ID: SWHJ9-R-0874
Recovered from: LDG-L4-6-012
The system SHALL, WHEN an order approval is created, create it empty with an empty order list.

#### Scenario: LDG-L4-6-012 holds
ID: SWHJ9-R-0874.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** an order approval is created, create it empty with an empty order list
- **THEN** The system SHALL, WHEN an order approval is created, create it empty with an empty order list.

### Requirement: SHALL [LDG-L4-6-013]
ID: SWHJ9-R-0875
Recovered from: LDG-L4-6-013
The system SHALL, WHEN parsing an order approval from a source or string without options, use no entity catalog URL and validation enabled (`true`).

#### Scenario: LDG-L4-6-013 holds
ID: SWHJ9-R-0875.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** parsing an order approval from a source or string without options, use no entity catalog URL and validation enabled (`true`)
- **THEN** The system SHALL, WHEN parsing an order approval from a source or string without options, use no entity catalog URL and validation enabled (`true`).

### Requirement: Keep XML trace printing to stderr disabled (false) when [LDG-L5-6-001]
ID: SWHJ9-R-0876
Recovered from: LDG-L5-6-001
The system SHALL keep XML trace printing to stderr disabled (`false`) when producing or reading purchase order XML.

#### Scenario: LDG-L5-6-001 holds
ID: SWHJ9-R-0876.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL keep XML trace printing to stderr disabled (`false`) when producing or reading purchase order XML.

### Requirement: Use -//Sun Microsystems [LDG-L5-6-002]
ID: SWHJ9-R-2507
Recovered from: LDG-L5-6-002
The system SHALL use `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD PurchaseOrder 1.1//EN` as the DTD public id for purchase order XML.

#### Scenario: LDG-L5-6-002 holds
ID: SWHJ9-R-2507.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD PurchaseOrder 1.1//EN` as the DTD public id for purchase order XML.

### Requirement: Use /com/sun/j2ee/blueprints/purchaseorder/rsrc/schemas/PurchaseOrder [LDG-L5-6-003]
ID: SWHJ9-R-2508
Recovered from: LDG-L5-6-003
The system SHALL use `/com/sun/j2ee/blueprints/purchaseorder/rsrc/schemas/PurchaseOrder.dtd` as the DTD system id when no catalog URL is given.

#### Scenario: LDG-L5-6-003 holds
ID: SWHJ9-R-2508.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use `/com/sun/j2ee/blueprints/purchaseorder/rsrc/schemas/PurchaseOrder.dtd` as the DTD system id when no catalog URL is given.

### Requirement: Validate purchase order XML by default when parsing (true) [LDG-L5-6-004]
ID: SWHJ9-R-2509
Recovered from: LDG-L5-6-004
The system SHALL validate purchase order XML by default when parsing (`true`).

#### Scenario: LDG-L5-6-004 holds
ID: SWHJ9-R-2509.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL validate purchase order XML by default when parsing (`true`).

### Requirement: Name XML elements PurchaseOrder (root [LDG-L5-6-005]
ID: SWHJ9-R-2510
Recovered from: LDG-L5-6-005
The system SHALL name XML elements `PurchaseOrder` (root, with attribute `locale`) and children `OrderId`, `UserId`, `EmailId`, `OrderDate`, `ShippingInfo`, `BillingInfo`, `TotalPrice`, `CreditCard`.

#### Scenario: LDG-L5-6-005 holds
ID: SWHJ9-R-2510.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL name XML elements `PurchaseOrder` (root, with attribute `locale`) and children `OrderId`, `UserId`, `EmailId`, `OrderDate`, `ShippingInfo`, `BillingInfo`, `TotalPrice`, `CreditCard`.

### Requirement: Format and parse the order date as yyyy-MM-dd [LDG-L5-6-006]
ID: SWHJ9-R-2511
Recovered from: LDG-L5-6-006
The system SHALL format and parse the order date as `yyyy-MM-dd`.

#### Scenario: LDG-L5-6-006 holds
ID: SWHJ9-R-2511.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL format and parse the order date as `yyyy-MM-dd`.

### Requirement: Create an empty purchase order with locale defaulting to [LDG-L5-6-007]
ID: SWHJ9-R-2512
Recovered from: LDG-L5-6-007
The system SHALL create an empty purchase order with locale defaulting to `Locale.US`.

#### Scenario: LDG-L5-6-007 holds
ID: SWHJ9-R-2512.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL create an empty purchase order with locale defaulting to `Locale.US`.

### Requirement: Set the purchase order locale directly from a locale [LDG-L5-6-008]
ID: SWHJ9-R-2513
Recovered from: LDG-L5-6-008
The system SHALL set the purchase order locale directly from a locale value.

#### Scenario: LDG-L5-6-008 holds
ID: SWHJ9-R-2513.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL set the purchase order locale directly from a locale value.

### Requirement: Set the purchase order locale by converting a string [LDG-L5-6-009]
ID: SWHJ9-R-2514
Recovered from: LDG-L5-6-009
The system SHALL set the purchase order locale by converting a string.

#### Scenario: LDG-L5-6-009 holds
ID: SWHJ9-R-2514.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL set the purchase order locale by converting a string.

### Requirement: Store the order id [LDG-L5-6-010]
ID: SWHJ9-R-0154
Recovered from: LDG-L5-6-010
The system SHALL store the order id, user id, email id, order date, shipping info, billing info, total price and credit card on the purchase order.

#### Scenario: LDG-L5-6-010 holds
ID: SWHJ9-R-0154.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL store the order id, user id, email id, order date, shipping info, billing info, total price and credit card on the purchase order.

### Requirement: Create the list and append the line item [LDG-L5-6-011]
ID: SWHJ9-R-2515
Recovered from: LDG-L5-6-011
GIVEN the line item list is not yet created WHEN a line item is added THEN the system SHALL create the list and append the line item.

#### Scenario: LDG-L5-6-011 holds
ID: SWHJ9-R-2515.01
- **GIVEN** the line item list is not yet created
- **WHEN** a line item is added
- **THEN** the system SHALL create the list and append the line item.

### Requirement: Use no entity catalog URL when writing XML without [LDG-L5-6-012]
ID: SWHJ9-R-2516
Recovered from: LDG-L5-6-012
The system SHALL use no entity catalog URL when writing XML without a catalog URL.

#### Scenario: LDG-L5-6-012 holds
ID: SWHJ9-R-2516.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use no entity catalog URL when writing XML without a catalog URL.

### Requirement: Use the catalog URL [LDG-L5-6-013]
ID: SWHJ9-R-0877
Recovered from: LDG-L5-6-013
GIVEN an entity catalog URL is not null WHEN writing XML THEN the system SHALL use the catalog URL, otherwise the default DTD system id; in both cases the system SHALL pass the DTD public id and default encoding.

#### Scenario: LDG-L5-6-013 holds
ID: SWHJ9-R-0877.01
- **GIVEN** an entity catalog URL is not null
- **WHEN** writing XML
- **THEN** the system SHALL use the catalog URL, otherwise the default DTD system id; in both cases the system SHALL pass the DTD public id and default encoding.

### Requirement: Wrap it and throw an XML document exception [LDG-L5-6-014]
ID: SWHJ9-R-2517
Recovered from: LDG-L5-6-014
GIVEN any exception during serialization to a string WHEN toXML runs THEN the system SHALL wrap it and throw an XML document exception.

#### Scenario: LDG-L5-6-014 holds
ID: SWHJ9-R-2517.01
- **GIVEN** any exception during serialization to a string
- **WHEN** toXML runs
- **THEN** the system SHALL wrap it and throw an XML document exception.

### Requirement: SHALL [LDG-L5-6-015]
ID: SWHJ9-R-2518
Recovered from: LDG-L5-6-015
The system SHALL, when reading XML without options, validate and use no catalog; the Source variant SHALL parse using the DTD public id and then build the order from the DOM.

#### Scenario: LDG-L5-6-015 holds
ID: SWHJ9-R-2518.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when reading XML without options, validate and use no catalog; the Source variant SHALL parse using the DTD public id and then build the order from the DOM.

### Requirement: Print the root cause message to stderr and rewrap [LDG-L5-6-016]
ID: SWHJ9-R-3066
Recovered from: LDG-L5-6-016
GIVEN parsing a string fails with an XML document exception WHEN fromXML runs THEN the system SHALL print the root cause message to stderr and rewrap and throw the exception. GIVEN the root cause is null THEN a null pointer error occurs.

#### Scenario: LDG-L5-6-016 holds
ID: SWHJ9-R-3066.01
- **GIVEN** parsing a string fails with an XML document exception
- **WHEN** fromXML runs
- **THEN** the system SHALL print the root cause message to stderr and rewrap and throw the exception. GIVEN the root cause is null THEN a null pointer error occurs.

### Requirement: Create a document with the order root element appended [LDG-L5-6-017]
ID: SWHJ9-R-2519
Recovered from: LDG-L5-6-017
The system SHALL create a document with the order root element appended.

#### Scenario: LDG-L5-6-017 holds
ID: SWHJ9-R-2519.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL create a document with the order root element appended.

### Requirement: Write the PurchaseOrder element with attribute locale [LDG-L5-6-018]
ID: SWHJ9-R-0878
Recovered from: LDG-L5-6-018
The system SHALL write the `PurchaseOrder` element with attribute `locale`, then `OrderId`, `UserId`, `EmailId`, `OrderDate` (`yyyy-MM-dd`), `ShippingInfo`, `BillingInfo`, `TotalPrice`, `CreditCard`, then each line item in order. GIVEN a null order date, shipping info, billing info, credit card or line items THEN a null pointer error occurs.

#### Scenario: LDG-L5-6-018 holds
ID: SWHJ9-R-0878.01
- **GIVEN** a null order date, shipping info, billing info, credit card or line items
- **WHEN** the condition in the requirement arises
- **THEN** a null pointer error occurs.

### Requirement: Read the order from the document element of a [LDG-L5-6-019]
ID: SWHJ9-R-2520
Recovered from: LDG-L5-6-019
The system SHALL read the order from the document element of a document.

#### Scenario: LDG-L5-6-019 holds
ID: SWHJ9-R-2520.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL read the order from the document element of a document.

### Requirement: Read the locale attribute [LDG-L5-6-020]
ID: SWHJ9-R-0879
Recovered from: LDG-L5-6-020
GIVEN a node is a `PurchaseOrder` element WHEN read THEN the system SHALL read the `locale` attribute, then in order `OrderId`, `UserId`, `EmailId`, `OrderDate`, `ShippingInfo`, `BillingInfo`, `TotalPrice`, `CreditCard`, then zero or more `LineItem` children. GIVEN any exception locating or parsing `OrderDate` THEN the system SHALL set the order date to the current date, print `OrderDate: <message> reset to current date.` to stderr and continue parsing. GIVEN the node is not a `PurchaseOrder` element THEN the system SHALL throw an XML document exception with `PurchaseOrder element expected.`. GIVEN the locale attribute is absent THEN the system SHALL set the locale from an empty string instead of keeping `Locale.US`. GIVEN LineItem children THEN the first is required and later ones optional, so at least one is required and parsing ends at the first absent one.

#### Scenario: LDG-L5-6-020 holds
ID: SWHJ9-R-0879.01
- **GIVEN** a node is a `PurchaseOrder` element
- **WHEN** read
- **THEN** the system SHALL read the `locale` attribute, then in order `OrderId`, `UserId`, `EmailId`, `OrderDate`, `ShippingInfo`, `BillingInfo`, `TotalPrice`, `CreditCard`, then zero or more `LineItem` children. GIVEN any exception locating or parsing `OrderDate` THEN the system SHALL set the order date to the current date, print `OrderDate: <message> reset to current date.` to stderr and continue parsing. GIVEN the node is not a `PurchaseOrder` element THEN the system SHALL throw an XML document exception with `PurchaseOrder element expected.`. GIVEN the locale attribute is absent THEN the system SHALL set the locale from an empty string instead of keeping `Locale.US`. GIVEN LineItem children THEN the first is required and later ones optional, so at least one is required and parsing ends at the first absent one.

### Requirement: Read the file named by the argument or PurchaseOrder [LDG-L5-6-021]
ID: SWHJ9-R-0880
Recovered from: LDG-L5-6-021
GIVEN at most one argument WHEN the command line tool runs THEN the system SHALL read the file named by the argument or `PurchaseOrder.xml`, parse it, write XML to stdout, reparse via validating SAX, write again and exit `0`. WHEN the SAX filter starts the document during reparse THEN the system SHALL print `StartDocument` to stderr before forwarding. GIVEN an IOException, XML document exception or other exception THEN the system SHALL print the stack trace and exit `2`. GIVEN more than one argument (or the try block falls through) THEN the system SHALL print `Usage: com.sun.j2ee.blueprints.purchaseorder.ejb.PurchaseOrder [file-name]` to stderr and exit `1`.

#### Scenario: LDG-L5-6-021 holds
ID: SWHJ9-R-0880.01
- **GIVEN** at most one argument
- **WHEN** the command line tool runs
- **THEN** the system SHALL read the file named by the argument or `PurchaseOrder.xml`, parse it, write XML to stdout, reparse via validating SAX, write again and exit `0`. WHEN the SAX filter starts the document during reparse THEN the system SHALL print `StartDocument` to stderr before forwarding. GIVEN an IOException, XML document exception or other exception THEN the system SHALL print the stack trace and exit `2`. GIVEN more than one argument (or the try block falls through) THEN the system SHALL print `Usage: com.sun.j2ee.blueprints.purchaseorder.ejb.PurchaseOrder [file-name]` to stderr and exit `1`.

### Requirement: Forward the start of document to the content handler [LDG-L5-6-022]
ID: SWHJ9-R-2521
Recovered from: LDG-L5-6-022
WHEN a SAX document starts THEN the system SHALL forward the start of document to the content handler.

#### Scenario: LDG-L5-6-022 holds
ID: SWHJ9-R-2521.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a SAX document starts
- **THEN** the system SHALL forward the start of document to the content handler.

### Requirement: Return null rather than an empty collection [LDG-L5-6-023]
ID: SWHJ9-R-0881
Recovered from: LDG-L5-6-023
GIVEN no line item has been added WHEN line items are requested THEN the system SHALL return null rather than an empty collection.

#### Scenario: LDG-L5-6-023 holds
ID: SWHJ9-R-0881.01
- **GIVEN** no line item has been added
- **WHEN** line items are requested
- **THEN** the system SHALL return null rather than an empty collection.

### Requirement: SHALL [LDG-L12-1-003]
ID: SWHJ9-R-2475
Recovered from: LDG-L12-1-003
The system SHALL, when the controller bean is created, create a state machine bound to that bean and its session context.

#### Scenario: LDG-L12-1-003 holds
ID: SWHJ9-R-2475.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the controller bean is created, create a state machine bound to that bean and its session context.

### Requirement: SHALL [LDG-L12-1-004]
ID: SWHJ9-R-2476
Recovered from: LDG-L12-1-004
The system SHALL, when an event is processed, delegate it to the state machine and return the state machine's response. GIVEN the event handling fails with an event exception WHEN processing THEN the system SHALL propagate the exception to the caller.

#### Scenario: LDG-L12-1-004 holds
ID: SWHJ9-R-2476.01
- **GIVEN** the event handling fails with an event exception
- **WHEN** processing
- **THEN** the system SHALL propagate the exception to the caller.

### Requirement: SHALL [LDG-L12-1-005]
ID: SWHJ9-R-0859
Recovered from: LDG-L12-1-005
The system SHALL, when the controller bean is removed, clear its reference to the state machine so that no further events can be processed by it.

#### Scenario: LDG-L12-1-005 holds
ID: SWHJ9-R-0859.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the controller bean is removed, clear its reference to the state machine so that no further events can be processed by it.

### Requirement: Perform no action when the controller bean is constructed [LDG-L12-1-006]
ID: SWHJ9-R-0860
Recovered from: LDG-L12-1-006
The system SHALL perform no action when the controller bean is constructed, activated or passivated. GIVEN the bean has been constructed and not yet created WHEN it is examined THEN the state machine reference is null, because the state machine is created only on bean creation.

#### Scenario: LDG-L12-1-006 holds
ID: SWHJ9-R-0860.01
- **GIVEN** the bean has been constructed and not yet created
- **WHEN** it is examined
- **THEN** the state machine reference is null, because the state machine is created only on bean creation.

### Requirement: SHALL [LDG-L12-1-007]
ID: SWHJ9-R-0861
Recovered from: LDG-L12-1-007
The system SHALL, when the container supplies the session context, store it in the controller bean so that bean creation later passes it to the state machine.

#### Scenario: LDG-L12-1-007 holds
ID: SWHJ9-R-0861.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the container supplies the session context, store it in the controller bean so that bean creation later passes it to the state machine.

### Requirement: Include four EJB modules [LDG-L0-7-009]
ID: SWHJ9-R-2412
Recovered from: LDG-L0-7-009
The OPC enterprise application SHALL include four EJB modules: `opc-ejb.jar`, `po-ejb.jar`, `mailer-ejb.jar` and `processmanager-ejb.jar`. These SHALL include the process manager module `processmanager-ejb.jar`.

#### Scenario: LDG-L0-7-009 holds
ID: SWHJ9-R-2412.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The OPC enterprise application SHALL include four EJB modules: `opc-ejb.jar`, `po-ejb.jar`, `mailer-ejb.jar` and `processmanager-ejb.jar`. These SHALL include the process manager module `processmanager-ejb.jar`.

### Requirement: Deploy the OPC web module opc [LDG-L0-7-010]
ID: SWHJ9-R-2413
Recovered from: LDG-L0-7-010
The system SHALL deploy the OPC web module `opc.war` at the context root `opc`.

#### Scenario: LDG-L0-7-010 holds
ID: SWHJ9-R-2413.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL deploy the OPC web module `opc.war` at the context root `opc`.

### Requirement: Include the OPC EJB module opc-ejb [LDG-L0-7-014]
ID: SWHJ9-R-2414
Recovered from: LDG-L0-7-014
The OPC enterprise application SHALL include the OPC EJB module `opc-ejb.jar`.

#### Scenario: LDG-L0-7-014 holds
ID: SWHJ9-R-2414.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The OPC enterprise application SHALL include the OPC EJB module `opc-ejb.jar`.

### Requirement: Resolve a locale string as follows [LDG-L0-8-002]
ID: SWHJ9-R-2459
Recovered from: LDG-L0-8-002
The system SHALL resolve a locale string as follows. GIVEN the string is null WHEN parsed THEN the system SHALL return no locale. GIVEN the string equals `default` ignoring case WHEN parsed THEN the system SHALL return the JVM default locale. GIVEN the string has no underscore WHEN parsed THEN the system SHALL return no locale. GIVEN the string has one underscore WHEN parsed THEN the system SHALL take the text before it as language and the text after it as country, and SHALL return no locale if the length is not greater than the underscore index (not reachable in practice).

#### Scenario: LDG-L0-8-002 holds
ID: SWHJ9-R-2459.01
- **GIVEN** the string is null
- **WHEN** parsed
- **THEN** the system SHALL return no locale. GIVEN the string equals `default` ignoring case WHEN parsed THEN the system SHALL return the JVM default locale. GIVEN the string has no underscore WHEN parsed THEN the system SHALL return no locale. GIVEN the string has one underscore WHEN parsed THEN the system SHALL take the text before it as language and the text after it as country, and SHALL return no locale if the length is not greater than the underscore index (not reachable in practice).

### Requirement: Fail with a NullPointerException propagated to the caller [LDG-L0-8-003]
ID: SWHJ9-R-3055
Recovered from: LDG-L0-8-003
GIVEN a locale string has two or more underscores, such as `en_US_POSIX` WHEN parsed THEN the system SHALL fail with a NullPointerException propagated to the caller, because country is never set (stays null), variant is never parsed, and the locale is built with a null country; it SHALL NOT return a locale. GIVEN a locale string has a single underscore WHEN parsed, for example `en_` or `_US` THEN the system SHALL take the text before it as language and the text after it as country, either possibly empty, with no validation of content.

#### Scenario: LDG-L0-8-003 holds
ID: SWHJ9-R-3055.01
- **GIVEN** a locale string has two or more underscores, such as `en_US_POSIX`
- **WHEN** parsed
- **THEN** the system SHALL fail with a NullPointerException propagated to the caller, because country is never set (stays null), variant is never parsed, and the locale is built with a null country; it SHALL NOT return a locale. GIVEN a locale string has a single underscore WHEN parsed, for example `en_` or `_US` THEN the system SHALL take the text before it as language and the text after it as country, either possibly empty, with no validation of content.

### Requirement: Look up the purchase order component under the name [LDG-L0-8-004]
ID: SWHJ9-R-2460
Recovered from: LDG-L0-8-004
The system SHALL look up the purchase order component under the name `java:comp/env/ejb/PurchaseOrder` in the customer relations module.

#### Scenario: LDG-L0-8-004 holds
ID: SWHJ9-R-2460.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL look up the purchase order component under the name `java:comp/env/ejb/PurchaseOrder` in the customer relations module.

### Requirement: Read XML validation and entity catalog settings from java [LDG-L0-8-006]
ID: SWHJ9-R-2461
Recovered from: LDG-L0-8-006
The system SHALL read XML validation and entity catalog settings from `java:comp/env/param/xml/validation/Invoice`, `java:comp/env/param/xml/validation/OrderApproval`, `java:comp/env/param/xml/XSDValidation` and `java:comp/env/url/EntityCatalogURL`.

#### Scenario: LDG-L0-8-006 holds
ID: SWHJ9-R-2461.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL read XML validation and entity catalog settings from `java:comp/env/param/xml/validation/Invoice`, `java:comp/env/param/xml/validation/OrderApproval`, `java:comp/env/param/xml/XSDValidation` and `java:comp/env/url/EntityCatalogURL`.

### Requirement: Resolve the order processing names java [LDG-L0-8-007]
ID: SWHJ9-R-2462
Recovered from: LDG-L0-8-007
The system SHALL resolve the order processing names `java:comp/env/ejb/ProcessManager`, `java:comp/env/ejb/PurchaseOrder`, `java:comp/env/param/xml/validation/PurchaseOrder`, `java:comp/env/param/xml/validation/Invoice`, `java:comp/env/param/xml/validation/OrderApproval`, `java:comp/env/param/xml/XSDValidation`, `java:comp/env/url/EntityCatalogURL` and `java:comp/env/param/transitiondelegate/OrderApprovalTD`.

#### Scenario: LDG-L0-8-007 holds
ID: SWHJ9-R-2462.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL resolve the order processing names `java:comp/env/ejb/ProcessManager`, `java:comp/env/ejb/PurchaseOrder`, `java:comp/env/param/xml/validation/PurchaseOrder`, `java:comp/env/param/xml/validation/Invoice`, `java:comp/env/param/xml/validation/OrderApproval`, `java:comp/env/param/xml/XSDValidation`, `java:comp/env/url/EntityCatalogURL` and `java:comp/env/param/transitiondelegate/OrderApprovalTD`.

### Requirement: NOT allow the customer relations constants holder to be [LDG-L0-8-009]
ID: SWHJ9-R-2463
Recovered from: LDG-L0-8-009
The system SHALL NOT allow the customer relations constants holder to be instantiated.

#### Scenario: LDG-L0-8-009 holds
ID: SWHJ9-R-2463.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL NOT allow the customer relations constants holder to be instantiated.

### Requirement: NOT allow the order processing constants holder to be [LDG-L0-8-010]
ID: SWHJ9-R-2464
Recovered from: LDG-L0-8-010
The system SHALL NOT allow the order processing constants holder to be instantiated.

#### Scenario: LDG-L0-8-010 holds
ID: SWHJ9-R-2464.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL NOT allow the order processing constants holder to be instantiated.

### Requirement: Look up the queue connection factory under the name [LDG-L0-9-001]
ID: SWHJ9-R-2465
Recovered from: LDG-L0-9-001
The system SHALL look up the queue connection factory under the name `java:comp/env/jms/QueueConnectionFactory`.

#### Scenario: LDG-L0-9-001 holds
ID: SWHJ9-R-2465.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL look up the queue connection factory under the name `java:comp/env/jms/QueueConnectionFactory`.

### Requirement: Name the order approval queue java [LDG-L0-9-002]
ID: SWHJ9-R-2466
Recovered from: LDG-L0-9-002
The system SHALL name the order approval queue `java:comp/env/jms/OrderApprovalQueue`.

#### Scenario: LDG-L0-9-002 holds
ID: SWHJ9-R-2466.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL name the order approval queue `java:comp/env/jms/OrderApprovalQueue`.

### Requirement: Store the given connection factory and queue in the [LDG-L0-9-007]
ID: SWHJ9-R-2467
Recovered from: LDG-L0-9-007
The system SHALL store the given connection factory and queue in the queue helper for later sending.

#### Scenario: LDG-L0-9-007 holds
ID: SWHJ9-R-2467.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL store the given connection factory and queue in the queue helper for later sending.

### Requirement: SHALL [LDG-L0-9-008]
ID: SWHJ9-R-0858
Recovered from: LDG-L0-9-008
The system SHALL, when sending a message, open a connection, create a session with transacted=`true` and acknowledge mode `0` and a sender, and send a text message, and SHALL never commit the session. GIVEN a JMSException occurs WHEN sending THEN the system SHALL propagate it to the caller. WHEN a connection was opened (not null) THEN the system SHALL close it in a finally step. GIVEN closing fails THEN the system SHALL write `OPC.QueueHelper GOT EXCEPTION closing connection` plus the exception to stderr and SHALL NOT rethrow. WHEN a message is sent through the transacted session THEN, because commit is never called, the message may never be delivered.

#### Scenario: LDG-L0-9-008 holds
ID: SWHJ9-R-0858.01
- **GIVEN** a JMSException occurs
- **WHEN** sending
- **THEN** the system SHALL propagate it to the caller. WHEN a connection was opened (not null) THEN the system SHALL close it in a finally step. GIVEN closing fails THEN the system SHALL write `OPC.QueueHelper GOT EXCEPTION closing connection` plus the exception to stderr and SHALL NOT rethrow. WHEN a message is sent through the transacted session THEN, because commit is never called, the message may never be delivered.

### Requirement: Expose the JNDI names holder only as static name [LDG-L0-9-011]
ID: SWHJ9-R-2468
Recovered from: LDG-L0-9-011
The system SHALL expose the JNDI names holder only as static name constants and SHALL NOT allow it to be instantiated.

#### Scenario: LDG-L0-9-011 holds
ID: SWHJ9-R-2468.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL expose the JNDI names holder only as static name constants and SHALL NOT allow it to be instantiated.

### Requirement: Run the purchase order message processor with container-managed transactions [LDG-L0-10-003]
ID: SWHJ9-R-3057
Recovered from: LDG-L0-10-003
The system SHALL run the purchase order message processor with container-managed transactions, listening on a queue, with a declared reference to the order approval queue. GIVEN the purchase order processor, THEN it SHALL NOT have an XSD validation setting, unlike the invoice and order approval processors.

#### Scenario: LDG-L0-10-003 holds
ID: SWHJ9-R-3057.01
- **GIVEN** the purchase order processor,
- **WHEN** the condition in the requirement arises
- **THEN** it SHALL NOT have an XSD validation setting, unlike the invoice and order approval processors.

### Requirement: Control XML validation of purchase orders by a Boolean [LDG-L0-10-004]
ID: SWHJ9-R-0835
Recovered from: LDG-L0-10-004
The system SHALL control XML validation of purchase orders by a Boolean setting.

#### Scenario: LDG-L0-10-004 holds
ID: SWHJ9-R-0835.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL control XML validation of purchase orders by a Boolean setting.

### Requirement: Give the purchase order processor local references to the [LDG-L0-10-005]
ID: SWHJ9-R-2382
Recovered from: LDG-L0-10-005
The system SHALL give the purchase order processor local references to the process manager, purchase order, contact info, address, credit card and line item components.

#### Scenario: LDG-L0-10-005 holds
ID: SWHJ9-R-2382.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL give the purchase order processor local references to the process manager, purchase order, contact info, address, credit card and line item components.

### Requirement: Declare the queue connection factory and the catalog URL [LDG-L0-10-006]
ID: SWHJ9-R-0836
Recovered from: LDG-L0-10-006
The system SHALL declare the queue connection factory and the catalog URL resource both as container-authenticated, with only the queue connection factory shareable.

#### Scenario: LDG-L0-10-006 holds
ID: SWHJ9-R-0836.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL declare the queue connection factory and the catalog URL resource both as container-authenticated, with only the queue connection factory shareable.

### Requirement: Run the invoice message processor with container-managed transactions [LDG-L0-10-007]
ID: SWHJ9-R-0837
Recovered from: LDG-L0-10-007
The system SHALL run the invoice message processor with container-managed transactions, listening on a topic, with a declared reference to the completed order mail queue.

#### Scenario: LDG-L0-10-007 holds
ID: SWHJ9-R-0837.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run the invoice message processor with container-managed transactions, listening on a topic, with a declared reference to the completed order mail queue.

### Requirement: Control XML validation of invoices by a Boolean setting [LDG-L0-10-008]
ID: SWHJ9-R-0838
Recovered from: LDG-L0-10-008
The system SHALL control XML validation of invoices by a Boolean setting.

#### Scenario: LDG-L0-10-008 holds
ID: SWHJ9-R-0838.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL control XML validation of invoices by a Boolean setting.

### Requirement: Control XSD validation for invoices by a Boolean setting [LDG-L0-10-009]
ID: SWHJ9-R-0839
Recovered from: LDG-L0-10-009
The system SHALL control XSD validation for invoices by a Boolean setting.

#### Scenario: LDG-L0-10-009 holds
ID: SWHJ9-R-0839.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL control XSD validation for invoices by a Boolean setting.

### Requirement: Give the invoice processor local references to the process [LDG-L0-10-010]
ID: SWHJ9-R-2383
Recovered from: LDG-L0-10-010
The system SHALL give the invoice processor local references to the process manager, purchase order, contact info, address, credit card and line item components.

#### Scenario: LDG-L0-10-010 holds
ID: SWHJ9-R-2383.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL give the invoice processor local references to the process manager, purchase order, contact info, address, credit card and line item components.

### Requirement: Give the invoice processor a container-authenticated shareable queue connection [LDG-L0-10-011]
ID: SWHJ9-R-2384
Recovered from: LDG-L0-10-011
The system SHALL give the invoice processor a container-authenticated shareable queue connection factory and a catalog URL.

#### Scenario: LDG-L0-10-011 holds
ID: SWHJ9-R-2384.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL give the invoice processor a container-authenticated shareable queue connection factory and a catalog URL.

### Requirement: Run the order approval message processor with container-managed transactions [LDG-L0-10-012]
ID: SWHJ9-R-3058
Recovered from: LDG-L0-10-012
The system SHALL run the order approval message processor with container-managed transactions, listening on a queue, with declared references to the order approval mail queue and the purchase order queue. GIVEN the invoice and order approval processors, THEN each SHALL define its own Boolean XSD validation setting with its own value.

#### Scenario: LDG-L0-10-012 holds
ID: SWHJ9-R-3058.01
- **GIVEN** the invoice and order approval processors,
- **WHEN** the condition in the requirement arises
- **THEN** each SHALL define its own Boolean XSD validation setting with its own value.

### Requirement: Control XML validation of order approvals by a Boolean [LDG-L0-10-013]
ID: SWHJ9-R-0840
Recovered from: LDG-L0-10-013
The system SHALL control XML validation of order approvals by a Boolean setting.

#### Scenario: LDG-L0-10-013 holds
ID: SWHJ9-R-0840.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL control XML validation of order approvals by a Boolean setting.

### Requirement: Control XSD validation for order approvals by a Boolean [LDG-L0-10-014]
ID: SWHJ9-R-0841
Recovered from: LDG-L0-10-014
The system SHALL control XSD validation for order approvals by a Boolean setting.

#### Scenario: LDG-L0-10-014 holds
ID: SWHJ9-R-0841.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL control XSD validation for order approvals by a Boolean setting.

### Requirement: Name the transition delegate for order approvals by a [LDG-L0-10-015]
ID: SWHJ9-R-0842
Recovered from: LDG-L0-10-015
The system SHALL name the transition delegate for order approvals by a String setting.

#### Scenario: LDG-L0-10-015 holds
ID: SWHJ9-R-0842.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL name the transition delegate for order approvals by a String setting.

### Requirement: Give the order approval processor local references to the [LDG-L0-10-016]
ID: SWHJ9-R-2385
Recovered from: LDG-L0-10-016
The system SHALL give the order approval processor local references to the process manager, purchase order, contact info, address, credit card and line item components.

#### Scenario: LDG-L0-10-016 holds
ID: SWHJ9-R-2385.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL give the order approval processor local references to the process manager, purchase order, contact info, address, credit card and line item components.

### Requirement: Give the order approval processor a container-authenticated shareable queue [LDG-L0-10-017]
ID: SWHJ9-R-2386
Recovered from: LDG-L0-10-017
The system SHALL give the order approval processor a container-authenticated shareable queue connection factory and a catalog URL.

#### Scenario: LDG-L0-10-017 holds
ID: SWHJ9-R-2386.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL give the order approval processor a container-authenticated shareable queue connection factory and a catalog URL.

### Requirement: Execute it all or nothing within a transaction [LDG-L0-11-017]
ID: SWHJ9-R-2395
Recovered from: LDG-L0-11-017
GIVEN a message is delivered to the order, approval, invoice or mail handlers, WHEN the message handler runs, THEN the system SHALL execute it all or nothing within a transaction.

#### Scenario: LDG-L0-11-017 holds
ID: SWHJ9-R-2395.01
- **GIVEN** a message is delivered to the order, approval, invoice or mail handlers,
- **WHEN** the message handler runs,
- **THEN** the system SHALL execute it all or nothing within a transaction.

### Requirement: Allow all methods of the purchase order [LDG-L0-11-024]
ID: SWHJ9-R-0149
Recovered from: LDG-L0-11-024
The system SHALL allow all methods of the purchase order, invoice, order approval, invoice mail, approval mail and completed order mail message handlers to be called without role restriction.

#### Scenario: LDG-L0-11-024 holds
ID: SWHJ9-R-0149.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL allow all methods of the purchase order, invoice, order approval, invoice mail, approval mail and completed order mail message handlers to be called without role restriction.

### Requirement: Execute it all or nothing within a transaction [LDG-L0-11-025]
ID: SWHJ9-R-2396
Recovered from: LDG-L0-11-025
GIVEN a message is delivered to the order approval handler, invoice handler or the three mail handlers, WHEN the message handler runs, THEN the system SHALL execute it all or nothing within a transaction.

#### Scenario: LDG-L0-11-025 holds
ID: SWHJ9-R-2396.01
- **GIVEN** a message is delivered to the order approval handler, invoice handler or the three mail handlers,
- **WHEN** the message handler runs,
- **THEN** the system SHALL execute it all or nothing within a transaction.

### Requirement: Identify the TPA invoice document with DTD public id [LDG-L3-2-001]
ID: SWHJ9-R-0863
Recovered from: LDG-L3-2-001
The system SHALL identify the TPA invoice document with DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-Invoice 1.0//EN`, XSD public id and invoice namespace `http://blueprints.j2ee.sun.com/TPAInvoice`, line item namespace `http://blueprints.j2ee.sun.com/TPALineItem`, DTD system id `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.dtd` and XSD system id `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.xsd`.

#### Scenario: LDG-L3-2-001 holds
ID: SWHJ9-R-0863.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL identify the TPA invoice document with DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-Invoice 1.0//EN`, XSD public id and invoice namespace `http://blueprints.j2ee.sun.com/TPAInvoice`, line item namespace `http://blueprints.j2ee.sun.com/TPALineItem`, DTD system id `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.dtd` and XSD system id `/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.xsd`.

### Requirement: Use the invoice XML element and attribute names Invoice [LDG-L3-2-002]
ID: SWHJ9-R-2483
Recovered from: LDG-L3-2-002
The system SHALL use the invoice XML element and attribute names `Invoice`, `OrderId`, `LineItems`, `LineItem`, `itemId` and `quantity`.

#### Scenario: LDG-L3-2-002 holds
ID: SWHJ9-R-2483.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use the invoice XML element and attribute names `Invoice`, `OrderId`, `LineItems`, `LineItem`, `itemId` and `quantity`.

### Requirement: Construct the invoice document handler with an XML transformer [LDG-L3-2-003]
ID: SWHJ9-R-0864
Recovered from: LDG-L3-2-003
The system SHALL construct the invoice document handler with an XML transformer. GIVEN construction with (URL, boolean) THEN xsd is `false`. GIVEN the no-arg constructor THEN catalog is null, validating is `true` and xsd is `false`. WHEN the transformer cannot be created THEN the document exception propagates to the caller.

#### Scenario: LDG-L3-2-003 holds
ID: SWHJ9-R-0864.01
- **GIVEN** construction with (URL, boolean)
- **WHEN** the transformer cannot be created
- **THEN** xsd is `false`. GIVEN the no-arg constructor THEN catalog is null, validating is `true` and xsd is `false`. WHEN the transformer cannot be created THEN the document exception propagates to the caller.

### Requirement: SHALL [LDG-L3-2-004]
ID: SWHJ9-R-2484
Recovered from: LDG-L3-2-004
The system SHALL, WHEN setting an invoice document from a source, deserialize it using the XSD public id when XSD is supported and otherwise the DTD public id, reset the line item map and order id, then extract the data. GIVEN deserialization fails THEN it SHALL raise a document exception.

#### Scenario: LDG-L3-2-004 holds
ID: SWHJ9-R-2484.01
- **GIVEN** deserialization fails
- **WHEN** setting an invoice document from a source, deserialize it using the XSD public id when XSD is supported and otherwise the DTD public id, reset the line item map and order id, then extract the data
- **THEN** it SHALL raise a document exception.

### Requirement: SHALL [LDG-L3-2-005]
ID: SWHJ9-R-2485
Recovered from: LDG-L3-2-005
The system SHALL, WHEN an invoice document is given as text, read it as a stream source and set it as the document.

#### Scenario: LDG-L3-2-005 holds
ID: SWHJ9-R-2485.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** an invoice document is given as text, read it as a stream source and set it as the document
- **THEN** The system SHALL, WHEN an invoice document is given as text, read it as a stream source and set it as the document.

### Requirement: SHALL [LDG-L3-2-006]
ID: SWHJ9-R-2486
Recovered from: LDG-L3-2-006
The system SHALL, WHEN an invoice document has been set, return it as a DOM source. GIVEN no document was set THEN it SHALL fail with `No document source previously set.`

#### Scenario: LDG-L3-2-006 holds
ID: SWHJ9-R-2486.01
- **GIVEN** no document was set
- **WHEN** an invoice document has been set, return it as a DOM source
- **THEN** it SHALL fail with `No document source previously set.`

### Requirement: SHALL [LDG-L3-2-007]
ID: SWHJ9-R-0865
Recovered from: LDG-L3-2-007
The system SHALL, WHEN the root has local name `Invoice` in the invoice namespace, read `OrderId` and look up `LineItem` elements in the line item namespace under the `LineItems` sibling in the invoice namespace; helper exceptions propagate. GIVEN multiple `LineItem` elements share an `itemId` THEN the later quantity overwrites the earlier. GIVEN the root is not `Invoice` in the invoice namespace THEN it SHALL fail with `Invoice element expected.`; a root with no namespace causes a null pointer error instead.

#### Scenario: LDG-L3-2-007 holds
ID: SWHJ9-R-0865.01
- **GIVEN** multiple `LineItem` elements share an `itemId`
- **WHEN** the root has local name `Invoice` in the invoice namespace, read `OrderId` and look up `LineItem` elements in the line item namespace under the `LineItems` sibling in the invoice namespace; helper exceptions propagate
- **THEN** the later quantity overwrites the earlier. GIVEN the root is not `Invoice` in the invoice namespace THEN it SHALL fail with `Invoice element expected.`; a root with no namespace causes a null pointer error instead.

### Requirement: SHALL [LDG-L3-2-008]
ID: SWHJ9-R-2487
Recovered from: LDG-L3-2-008
The system SHALL, WHEN run with at most one argument, parse the file named by the argument (default `Invoice.xml`), print file name, order id and line item ids to stderr and exit with `0`. GIVEN an I/O or document exception while parsing THEN it SHALL print the error (root cause for document exceptions) to stderr and exit with `2`.

#### Scenario: LDG-L3-2-008 holds
ID: SWHJ9-R-2487.01
- **GIVEN** an I/O or document exception while parsing
- **WHEN** run with at most one argument, parse the file named by the argument (default `Invoice.xml`), print file name, order id and line item ids to stderr and exit with `0`
- **THEN** it SHALL print the error (root cause for document exceptions) to stderr and exit with `2`.

### Requirement: SHALL [LDG-L3-2-009]
ID: SWHJ9-R-3063
Recovered from: LDG-L3-2-009
The system SHALL, GIVEN more than one argument, print `Usage: com.sun.j2ee.blueprints.opc.ejb.TPAInvoiceXDE [file-name]` to stderr and exit with `1`. WHEN main parses a file THEN it SHALL use DTD validation with no entity catalog.

#### Scenario: LDG-L3-2-009 holds
ID: SWHJ9-R-3063.01
- **GIVEN** more than one argument, print `Usage: com.sun.j2ee.blueprints.opc.ejb.TPAInvoiceXDE [file-name]` to stderr and exit with `1`
- **WHEN** main parses a file
- **THEN** it SHALL use DTD validation with no entity catalog.

### Requirement: Use the fixed LineItem XML public DTD identifier -//Sun [LDG-L3-6-001]
ID: SWHJ9-R-2488
Recovered from: LDG-L3-6-001
The system SHALL use the fixed LineItem XML public DTD identifier `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD LineItem 1.1//EN`.

#### Scenario: LDG-L3-6-001 holds
ID: SWHJ9-R-2488.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use the fixed LineItem XML public DTD identifier `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD LineItem 1.1//EN`.

### Requirement: Use the fixed LineItem DTD system identifier /com/sun/j2ee/blueprints/lineitem/rsrc/schemas/LineItem [LDG-L3-6-002]
ID: SWHJ9-R-2489
Recovered from: LDG-L3-6-002
The system SHALL use the fixed LineItem DTD system identifier `/com/sun/j2ee/blueprints/lineitem/rsrc/schemas/LineItem.dtd`.

#### Scenario: LDG-L3-6-002 holds
ID: SWHJ9-R-2489.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use the fixed LineItem DTD system identifier `/com/sun/j2ee/blueprints/lineitem/rsrc/schemas/LineItem.dtd`.

### Requirement: Name the line item XML elements LineItem as root [LDG-L3-6-003]
ID: SWHJ9-R-2490
Recovered from: LDG-L3-6-003
The system SHALL name the line item XML elements `LineItem` as root with children `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice`.

#### Scenario: LDG-L3-6-003 holds
ID: SWHJ9-R-2490.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL name the line item XML elements `LineItem` as root with children `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice`.

### Requirement: SHALL [LDG-L3-6-004]
ID: SWHJ9-R-2491
Recovered from: LDG-L3-6-004
The system SHALL, WHEN a line item is constructed with all six values, store category id, product id, item id, line number, quantity and unit price; the no-argument construction SHALL leave fields unset for population from XML.

#### Scenario: LDG-L3-6-004 holds
ID: SWHJ9-R-2491.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a line item is constructed with all six values, store category id, product id, item id, line number, quantity and unit price; the no-argument construction SHALL leave fields unset for population from XML
- **THEN** The system SHALL, WHEN a line item is constructed with all six values, store category id, product id, item id, line number, quantity and unit price; the no-argument construction SHALL leave fields unset for population from XML.

### Requirement: SHALL [LDG-L3-6-005]
ID: SWHJ9-R-2492
Recovered from: LDG-L3-6-005
The system SHALL, WHEN a line item setter such as quantity is called, set the field without validation.

#### Scenario: LDG-L3-6-005 holds
ID: SWHJ9-R-2492.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a line item setter such as quantity is called, set the field without validation
- **THEN** The system SHALL, WHEN a line item setter such as quantity is called, set the field without validation.

### Requirement: SHALL [LDG-L3-6-006]
ID: SWHJ9-R-0866
Recovered from: LDG-L3-6-006
The system SHALL, WHEN a line item is converted to XML, create a `LineItem` element with children `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice` appended in that order; null-string handling is delegated to the shared XML helper and is not defined in this unit.

#### Scenario: LDG-L3-6-006 holds
ID: SWHJ9-R-0866.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a line item is converted to XML, create a `LineItem` element with children `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice` appended in that order; null-string handling is delegated to the shared XML helper and is not defined in this unit
- **THEN** The system SHALL, WHEN a line item is converted to XML, create a `LineItem` element with children `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice` appended in that order; null-string handling is delegated to the shared XML helper and is not defined in this unit.

### Requirement: SHALL [LDG-L3-6-007]
ID: SWHJ9-R-0867
Recovered from: LDG-L3-6-007
The system SHALL, WHEN reading a node that is an element named `LineItem`, read children in order `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice`, each required, with quantity as an integer and unit price as a decimal number; errors from child lookup or number format are raised by the shared XML helper and their exact behaviour is not defined in this unit. GIVEN a node that is not an element named `LineItem` THEN the system SHALL fail with `LineItem element expected.`. GIVEN children out of order or missing THEN reading SHALL fail, because each child is located as the next sibling of the previous one.

#### Scenario: LDG-L3-6-007 holds
ID: SWHJ9-R-0867.01
- **GIVEN** a node that is not an element named `LineItem`
- **WHEN** reading a node that is an element named `LineItem`, read children in order `CategoryId`, `ProductId`, `ItemId`, `LineNum`, `Quantity`, `UnitPrice`, each required, with quantity as an integer and unit price as a decimal number; errors from child lookup or number format are raised by the shared XML helper and their exact behaviour is not defined in this unit
- **THEN** the system SHALL fail with `LineItem element expected.`. GIVEN children out of order or missing THEN reading SHALL fail, because each child is located as the next sibling of the previous one.

### Requirement: SHALL [LDG-L3-6-008]
ID: SWHJ9-R-0868
Recovered from: LDG-L3-6-008
The system SHALL, WHEN a line item is default-constructed, hold `null` strings, quantity `0` and unit price `0.0` until set.

#### Scenario: LDG-L3-6-008 holds
ID: SWHJ9-R-0868.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a line item is default-constructed, hold `null` strings, quantity `0` and unit price `0.0` until set
- **THEN** The system SHALL, WHEN a line item is default-constructed, hold `null` strings, quantity `0` and unit price `0.0` until set.

### Requirement: Use XML elements Order [LDG-L3-8-009]
ID: SWHJ9-R-2493
Recovered from: LDG-L3-8-009
The system SHALL use XML elements `Order`, `OrderId` and `OrderStatus` for changed-order documents.

#### Scenario: LDG-L3-8-009 holds
ID: SWHJ9-R-2493.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use XML elements `Order`, `OrderId` and `OrderStatus` for changed-order documents.

### Requirement: Hold an order id and status in a changed [LDG-L3-8-010]
ID: SWHJ9-R-2494
Recovered from: LDG-L3-8-010
The system SHALL hold an order id and status in a changed order, with the id readable.

#### Scenario: LDG-L3-8-010 holds
ID: SWHJ9-R-2494.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL hold an order id and status in a changed order, with the id readable.

### Requirement: Serialise a changed order to an Order element containing [LDG-L3-8-011]
ID: SWHJ9-R-2495
Recovered from: LDG-L3-8-011
The system SHALL serialise a changed order to an `Order` element containing `OrderId` then `OrderStatus` children; the document form SHALL append it as root.

#### Scenario: LDG-L3-8-011 holds
ID: SWHJ9-R-2495.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL serialise a changed order to an `Order` element containing `OrderId` then `OrderStatus` children; the document form SHALL append it as root.

### Requirement: SHALL [LDG-L3-8-012]
ID: SWHJ9-R-0869
Recovered from: LDG-L3-8-012
The system SHALL, WHEN the node is an element with tag `Order`, read OrderId from the first child `OrderId` and OrderStatus from the next sibling `OrderStatus`, with non-optional flag false. GIVEN the node is not an `Order` element THEN the system SHALL throw an XML document exception `Order element expected.`

#### Scenario: LDG-L3-8-012 holds
ID: SWHJ9-R-0869.01
- **GIVEN** the node is not an `Order` element
- **WHEN** the node is an element with tag `Order`, read OrderId from the first child `OrderId` and OrderStatus from the next sibling `OrderStatus`, with non-optional flag false
- **THEN** the system SHALL throw an XML document exception `Order element expected.`

### Requirement: Configure a string setting for the order event handler [LDG-L0-48-006]
ID: SWHJ9-R-3060
Recovered from: LDG-L0-48-006
The system SHALL configure a string setting for the order event handler of the controller.

#### Scenario: LDG-L0-48-006 holds
ID: SWHJ9-R-3060.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL configure a string setting for the order event handler of the controller.

### Requirement: Let the controller use the unique id generator through [LDG-L0-48-012]
ID: SWHJ9-R-2410
Recovered from: LDG-L0-48-012
The system SHALL let the controller use the unique id generator through a local reference.

#### Scenario: LDG-L0-48-012 holds
ID: SWHJ9-R-2410.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL let the controller use the unique id generator through a local reference.

### Requirement: Let the controller use the asynchronous sender through a [LDG-L0-48-013]
ID: SWHJ9-R-2411
Recovered from: LDG-L0-48-013
The system SHALL let the controller use the asynchronous sender through a local reference.

#### Scenario: LDG-L0-48-013 holds
ID: SWHJ9-R-2411.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL let the controller use the asynchronous sender through a local reference.

### Requirement: Bind the async sender bean at ejb/petstore/asyncsender/AsyncSender with authentication [LDG-L0-50-031]
ID: SWHJ9-R-0851
Recovered from: LDG-L0-50-031
The system SHALL bind the async sender bean at `ejb/petstore/asyncsender/AsyncSender` with authentication `none`, not required, and caller propagation `none`.

#### Scenario: LDG-L0-50-031 holds
ID: SWHJ9-R-0851.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL bind the async sender bean at `ejb/petstore/asyncsender/AsyncSender` with authentication `none`, not required, and caller propagation `none`.

### Requirement: Map jms/QueueConnectionFactory to jms/petstore/QueueConnectionFactory with default principal j2ee [LDG-L0-50-032]
ID: SWHJ9-R-0852
Recovered from: LDG-L0-50-032
The system SHALL map `jms/QueueConnectionFactory` to `jms/petstore/QueueConnectionFactory` with default principal `j2ee`.

#### Scenario: LDG-L0-50-032 holds
ID: SWHJ9-R-0852.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL map `jms/QueueConnectionFactory` to `jms/petstore/QueueConnectionFactory` with default principal `j2ee`.

### Requirement: Map jms/AsyncSenderQueue to jms/opc/OrderQueue [LDG-L0-50-033]
ID: SWHJ9-R-0853
Recovered from: LDG-L0-50-033
The system SHALL map `jms/AsyncSenderQueue` to `jms/opc/OrderQueue`.

#### Scenario: LDG-L0-50-033 holds
ID: SWHJ9-R-0853.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL map `jms/AsyncSenderQueue` to `jms/opc/OrderQueue`.

### Requirement: Auto-approve orders up to a limit of 500 for [CONF-ORDER-PROCESSING-REQ-0001]
ID: SWHJ9-R-3056
Recovered from: CONF-ORDER-PROCESSING-REQ-0001
The system SHALL auto-approve orders up to a limit of `500` for locale `en_US` and `50000` for locale `ja_JP`.

#### Scenario: CONF-ORDER-PROCESSING-REQ-0001 holds
ID: SWHJ9-R-3056.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL auto-approve orders up to a limit of `500` for locale `en_US` and `50000` for locale `ja_JP`.

### Requirement: Validate exchanged purchase-order [CONF-ORDER-PROCESSING-REQ-0002]
ID: SWHJ9-R-0833
Recovered from: CONF-ORDER-PROCESSING-REQ-0002
The system SHALL validate exchanged purchase-order, invoice and order-approval XML documents (`opc.xml.validation.PurchaseOrder=true`, `opc.xml.validation.Invoice=true`, `opc.xml.validation.OrderApproval=true`) and SHALL NOT validate them against XSD (`opc.xml.xsdValidation=false`).

#### Scenario: CONF-ORDER-PROCESSING-REQ-0002 holds
ID: SWHJ9-R-0833.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL validate exchanged purchase-order, invoice and order-approval XML documents (`opc.xml.validation.PurchaseOrder=true`, `opc.xml.validation.Invoice=true`, `opc.xml.validation.OrderApproval=true`) and SHALL NOT validate them against XSD (`opc.xml.xsdValidation=false`).

### Requirement: Use the messaging destinations jms/opc/OrderQueue (order) [CONF-ORDER-PROCESSING-REQ-0003]
ID: SWHJ9-R-0834
Recovered from: CONF-ORDER-PROCESSING-REQ-0003
The system SHALL use the messaging destinations `jms/opc/OrderQueue` (order), `jms/opc/OrderApprovalQueue` (order approval), `jms/opc/InvoiceTopic` (invoice), `jms/supplier/PurchaseOrderQueue` (supplier purchase order) and `jms/opc/MailQueue` (mail).

#### Scenario: CONF-ORDER-PROCESSING-REQ-0003 holds
ID: SWHJ9-R-0834.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use the messaging destinations `jms/opc/OrderQueue` (order), `jms/opc/OrderApprovalQueue` (order approval), `jms/opc/InvoiceTopic` (invoice), `jms/supplier/PurchaseOrderQueue` (supplier purchase order) and `jms/opc/MailQueue` (mail).

### Requirement: Permit any caller to invoke any line item method [LDG-L0-72-015]
ID: SWHJ9-R-2415
Recovered from: LDG-L0-72-015
The system SHALL permit any caller to invoke any line item method without role checks.

#### Scenario: LDG-L0-72-015 holds
ID: SWHJ9-R-2415.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL permit any caller to invoke any line item method without role checks.

### Requirement: Run reading the line item category id inside a [LDG-L0-72-016]
ID: SWHJ9-R-2416
Recovered from: LDG-L0-72-016
The system SHALL run reading the line item category id inside a transaction.

#### Scenario: LDG-L0-72-016 holds
ID: SWHJ9-R-2416.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run reading the line item category id inside a transaction.

### Requirement: Run reading the line item product id inside a [LDG-L0-72-017]
ID: SWHJ9-R-2417
Recovered from: LDG-L0-72-017
The system SHALL run reading the line item product id inside a transaction.

#### Scenario: LDG-L0-72-017 holds
ID: SWHJ9-R-2417.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run reading the line item product id inside a transaction.

### Requirement: Run reading the line item item id inside a [LDG-L0-72-018]
ID: SWHJ9-R-2418
Recovered from: LDG-L0-72-018
The system SHALL run reading the line item item id inside a transaction.

#### Scenario: LDG-L0-72-018 holds
ID: SWHJ9-R-2418.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run reading the line item item id inside a transaction.

### Requirement: Run reading the line item line number inside a [LDG-L0-72-019]
ID: SWHJ9-R-2419
Recovered from: LDG-L0-72-019
The system SHALL run reading the line item line number inside a transaction.

#### Scenario: LDG-L0-72-019 holds
ID: SWHJ9-R-2419.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run reading the line item line number inside a transaction.

### Requirement: Run reading the line item quantity inside a transaction [LDG-L0-72-020]
ID: SWHJ9-R-2420
Recovered from: LDG-L0-72-020
The system SHALL run reading the line item quantity inside a transaction.

#### Scenario: LDG-L0-72-020 holds
ID: SWHJ9-R-2420.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run reading the line item quantity inside a transaction.

### Requirement: Run reading the line item unit price inside a [LDG-L0-72-021]
ID: SWHJ9-R-0151
Recovered from: LDG-L0-72-021
The system SHALL run reading the line item unit price inside a transaction.

#### Scenario: LDG-L0-72-021 holds
ID: SWHJ9-R-0151.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run reading the line item unit price inside a transaction.

### Requirement: Run reading the line item quantity shipped inside a [LDG-L0-72-022]
ID: SWHJ9-R-2421
Recovered from: LDG-L0-72-022
The system SHALL run reading the line item quantity shipped inside a transaction.

#### Scenario: LDG-L0-72-022 holds
ID: SWHJ9-R-2421.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run reading the line item quantity shipped inside a transaction.

### Requirement: Run setting the line item quantity shipped (int) inside [LDG-L0-72-023]
ID: SWHJ9-R-2422
Recovered from: LDG-L0-72-023
The system SHALL run setting the line item quantity shipped (int) inside a transaction.

#### Scenario: LDG-L0-72-023 holds
ID: SWHJ9-R-2422.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run setting the line item quantity shipped (int) inside a transaction.

### Requirement: Run creating a line item from the seven values [LDG-L0-72-024]
ID: SWHJ9-R-2423
Recovered from: LDG-L0-72-024
The system SHALL run creating a line item from the seven values (four strings, an int, a float, an int) inside a transaction.

#### Scenario: LDG-L0-72-024 holds
ID: SWHJ9-R-2423.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run creating a line item from the seven values (four strings, an int, a float, an int) inside a transaction.

### Requirement: Run creating a line item from a line item [LDG-L0-72-025]
ID: SWHJ9-R-2424
Recovered from: LDG-L0-72-025
The system SHALL run creating a line item from a line item and an int inside a transaction.

#### Scenario: LDG-L0-72-025 holds
ID: SWHJ9-R-2424.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run creating a line item from a line item and an int inside a transaction.

### Requirement: Run retrieving the line item data inside a transaction [LDG-L0-72-026]
ID: SWHJ9-R-2425
Recovered from: LDG-L0-72-026
The system SHALL run retrieving the line item data inside a transaction.

#### Scenario: LDG-L0-72-026 holds
ID: SWHJ9-R-2425.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run retrieving the line item data inside a transaction.

### Requirement: The setup procedure SHALL create these JMS queue destinations [SETUP-ORDER-PROCESSING-INTEGRATION-0001]
ID: SWHJ9-R-0892
Recovered from: SETUP-ORDER-PROCESSING-INTEGRATION-0001
The setup procedure SHALL create these JMS queue destinations for the order and supplier flows: `jms/opc/MailOrderApprovalQueue`, `jms/opc/MailCompletedOrderQueue`, `jms/opc/MailQueue`, `jms/opc/OrderApprovalQueue`, `jms/opc/OrderQueue` and `jms/supplier/PurchaseOrderQueue`, each of type queue, and one topic `jms/opc/InvoiceTopic`.

#### Scenario: SETUP-ORDER-PROCESSING-INTEGRATION-0001 holds
ID: SWHJ9-R-0892.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The setup procedure SHALL create these JMS queue destinations for the order and supplier flows: `jms/opc/MailOrderApprovalQueue`, `jms/opc/MailCompletedOrderQueue`, `jms/opc/MailQueue`, `jms/opc/OrderApprovalQueue`, `jms/opc/OrderQueue` and `jms/supplier/PurchaseOrderQueue`, each of type queue, and one topic `jms/opc/InvoiceTopic`.

### Requirement: The setup procedure SHALL register JMS connection factories jms/opc/QueueConnectionFactory [SETUP-ORDER-PROCESSING-INTEGRATION-0002]
ID: SWHJ9-R-0893
Recovered from: SETUP-ORDER-PROCESSING-INTEGRATION-0002
The setup procedure SHALL register JMS connection factories `jms/opc/QueueConnectionFactory`, `jms/supplier/QueueConnectionFactory`, `jms/petstore/QueueConnectionFactory` and `jms/admin/QueueConnectionFactory` of type queue, and `jms/opc/TopicConnectionFactory` and `jms/supplier/TopicConnectionFactory` of type topic.

#### Scenario: SETUP-ORDER-PROCESSING-INTEGRATION-0002 holds
ID: SWHJ9-R-0893.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The setup procedure SHALL register JMS connection factories `jms/opc/QueueConnectionFactory`, `jms/supplier/QueueConnectionFactory`, `jms/petstore/QueueConnectionFactory` and `jms/admin/QueueConnectionFactory` of type queue, and `jms/opc/TopicConnectionFactory` and `jms/supplier/TopicConnectionFactory` of type topic.

### Requirement: SHALL [LDG-L1-8-003]
ID: SWHJ9-R-2469
Recovered from: LDG-L1-8-003
The system SHALL, WHEN a process Manager is created, store the order id and status and return no primary key (null).

#### Scenario: LDG-L1-8-003 holds
ID: SWHJ9-R-2469.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a process Manager is created, store the order id and status and return no primary key (null)
- **THEN** The system SHALL, WHEN a process Manager is created, store the order id and status and return no primary key (null).

### Requirement: SHALL [LDG-L1-8-004]
ID: SWHJ9-R-2470
Recovered from: LDG-L1-8-004
The system SHALL, WHEN the Manager entity context is unset, clear the stored context.

#### Scenario: LDG-L1-8-004 holds
ID: SWHJ9-R-2470.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the Manager entity context is unset, clear the stored context
- **THEN** The system SHALL, WHEN the Manager entity context is unset, clear the stored context.

### Requirement: Instantiate a transition delegate from a given class name [LDG-L1-8-005]
ID: SWHJ9-R-2471
Recovered from: LDG-L1-8-005
The system SHALL instantiate a transition delegate from a given class name and return it. GIVEN any exception occurs (class not found, wrong type, instantiation failure) WHEN the delegate is created THEN the system SHALL fail with a transition error wrapping the original exception, with no detail message.

#### Scenario: LDG-L1-8-005 holds
ID: SWHJ9-R-2471.01
- **GIVEN** any exception occurs (class not found, wrong type, instantiation failure)
- **WHEN** the delegate is created
- **THEN** the system SHALL fail with a transition error wrapping the original exception, with no detail message.

### Requirement: Perform no additional initialisation after a Manager entity is [LDG-L1-8-008]
ID: SWHJ9-R-2472
Recovered from: LDG-L1-8-008
The system SHALL perform no additional initialisation after a Manager entity is created.

#### Scenario: LDG-L1-8-008 holds
ID: SWHJ9-R-2472.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL perform no additional initialisation after a Manager entity is created.

### Requirement: Perform no extra action WHEN a Manager entity is [LDG-L1-8-009]
ID: SWHJ9-R-2473
Recovered from: LDG-L1-8-009
The system SHALL perform no extra action WHEN a Manager entity is removed, and the removal is never rejected by the bean.

#### Scenario: LDG-L1-8-009 holds
ID: SWHJ9-R-2473.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a Manager entity is removed, and the removal is never rejected by the bean
- **THEN** The system SHALL perform no extra action WHEN a Manager entity is removed, and the removal is never rejected by the bean.

### Requirement: Initialise no state WHEN the transition delegate factory is [LDG-L1-8-010]
ID: SWHJ9-R-2474
Recovered from: LDG-L1-8-010
The system SHALL initialise no state WHEN the transition delegate factory is constructed.

#### Scenario: LDG-L1-8-010 holds
ID: SWHJ9-R-2474.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the transition delegate factory is constructed
- **THEN** The system SHALL initialise no state WHEN the transition delegate factory is constructed.

### Requirement: Use status PENDING for orders placed but not yet [LDG-L0-73-012]
ID: SWHJ9-R-2426
Recovered from: LDG-L0-73-012
The system SHALL use status `PENDING` for orders placed but not yet approved.

#### Scenario: LDG-L0-73-012 holds
ID: SWHJ9-R-2426.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use status `PENDING` for orders placed but not yet approved.

### Requirement: Use status APPROVED for approved orders [LDG-L0-73-013]
ID: SWHJ9-R-2427
Recovered from: LDG-L0-73-013
The system SHALL use status `APPROVED` for approved orders.

#### Scenario: LDG-L0-73-013 holds
ID: SWHJ9-R-2427.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use status `APPROVED` for approved orders.

### Requirement: Use status DENIED for denied orders [LDG-L0-73-014]
ID: SWHJ9-R-2428
Recovered from: LDG-L0-73-014
The system SHALL use status `DENIED` for denied orders.

#### Scenario: LDG-L0-73-014 holds
ID: SWHJ9-R-2428.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use status `DENIED` for denied orders.

### Requirement: Use status SHIPPED_PART for partly shipped orders [LDG-L0-73-015]
ID: SWHJ9-R-2429
Recovered from: LDG-L0-73-015
The system SHALL use status `SHIPPED_PART` for partly shipped orders.

#### Scenario: LDG-L0-73-015 holds
ID: SWHJ9-R-2429.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use status `SHIPPED_PART` for partly shipped orders.

### Requirement: Use status COMPLETED for completed orders [LDG-L0-73-016]
ID: SWHJ9-R-2430
Recovered from: LDG-L0-73-016
The system SHALL use status `COMPLETED` for completed orders.

#### Scenario: LDG-L0-73-016 holds
ID: SWHJ9-R-2430.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use status `COMPLETED` for completed orders.

### Requirement: SHALL [LDG-L0-74-001]
ID: SWHJ9-R-2431
Recovered from: LDG-L0-74-001
The system SHALL, WHEN a transition exception is created with a message and a wrapped exception, keep the detail message and store the wrapped exception.

#### Scenario: LDG-L0-74-001 holds
ID: SWHJ9-R-2431.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a transition exception is created with a message and a wrapped exception, keep the detail message and store the wrapped exception
- **THEN** The system SHALL, WHEN a transition exception is created with a message and a wrapped exception, keep the detail message and store the wrapped exception.

### Requirement: SHALL [LDG-L0-74-002]
ID: SWHJ9-R-2432
Recovered from: LDG-L0-74-002
The system SHALL, WHEN a transition exception is created with only a message, hold a wrapped exception of `null`.

#### Scenario: LDG-L0-74-002 holds
ID: SWHJ9-R-2432.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a transition exception is created with only a message, hold a wrapped exception of `null`
- **THEN** The system SHALL, WHEN a transition exception is created with only a message, hold a wrapped exception of `null`.

### Requirement: SHALL [LDG-L0-74-003]
ID: SWHJ9-R-2433
Recovered from: LDG-L0-74-003
The system SHALL, WHEN a transition exception is created with only an exception, set the detail message to `null` and wrap the exception.

#### Scenario: LDG-L0-74-003 holds
ID: SWHJ9-R-2433.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a transition exception is created with only an exception, set the detail message to `null` and wrap the exception
- **THEN** The system SHALL, WHEN a transition exception is created with only an exception, set the detail message to `null` and wrap the exception.

### Requirement: SHALL [LDG-L0-74-004]
ID: SWHJ9-R-2434
Recovered from: LDG-L0-74-004
The system SHALL, WHEN the wrapped exception is a transition exception, obtain the root cause recursively from the wrapped one. GIVEN the wrapped exception is not a transition exception, WHEN the wrapped exception is null THEN the system SHALL return the exception itself, otherwise the wrapped exception.

#### Scenario: LDG-L0-74-004 holds
ID: SWHJ9-R-2434.01
- **GIVEN** the wrapped exception is not a transition exception,
- **WHEN** the wrapped exception is a transition exception, obtain the root cause recursively from the wrapped one
- **THEN** the system SHALL return the exception itself, otherwise the wrapped exception.

### Requirement: SHALL [LDG-L0-74-005]
ID: SWHJ9-R-2435
Recovered from: LDG-L0-74-005
The system SHALL, WHEN the wrapped exception is a transition exception, give the string form of the wrapped exception, recursively. GIVEN the wrapped exception is not a transition exception, WHEN it is null THEN the system SHALL give the standard string form, otherwise the string form of the wrapped exception, leaving out its own message.

#### Scenario: LDG-L0-74-005 holds
ID: SWHJ9-R-2435.01
- **GIVEN** the wrapped exception is not a transition exception,
- **WHEN** the wrapped exception is a transition exception, give the string form of the wrapped exception, recursively
- **THEN** the system SHALL give the standard string form, otherwise the string form of the wrapped exception, leaving out its own message.

### Requirement: SHALL [LDG-L0-74-006]
ID: SWHJ9-R-2436
Recovered from: LDG-L0-74-006
The system SHALL, WHEN transition info is created with an XML message, store the message and leave the message batch unset.

#### Scenario: LDG-L0-74-006 holds
ID: SWHJ9-R-2436.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** transition info is created with an XML message, store the message and leave the message batch unset
- **THEN** The system SHALL, WHEN transition info is created with an XML message, store the message and leave the message batch unset.

### Requirement: SHALL [LDG-L0-74-007]
ID: SWHJ9-R-2437
Recovered from: LDG-L0-74-007
The system SHALL, WHEN transition info is created with a message batch, store the batch and leave the message unset.

#### Scenario: LDG-L0-74-007 holds
ID: SWHJ9-R-2437.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** transition info is created with a message batch, store the batch and leave the message unset
- **THEN** The system SHALL, WHEN transition info is created with a message batch, store the batch and leave the message unset.

### Requirement: SHALL [LDG-L0-74-008]
ID: SWHJ9-R-2438
Recovered from: LDG-L0-74-008
The system SHALL, WHEN transition info is created with a message and a batch, store both.

#### Scenario: LDG-L0-74-008 holds
ID: SWHJ9-R-2438.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** transition info is created with a message and a batch, store both
- **THEN** The system SHALL, WHEN transition info is created with a message and a batch, store both.

### Requirement: SHALL [LDG-L0-74-009]
ID: SWHJ9-R-0854
Recovered from: LDG-L0-74-009
The system SHALL, WHEN the wrapped exception is requested, return the directly wrapped exception, or `null` if none.

#### Scenario: LDG-L0-74-009 holds
ID: SWHJ9-R-0854.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the wrapped exception is requested, return the directly wrapped exception, or `null` if none
- **THEN** The system SHALL, WHEN the wrapped exception is requested, return the directly wrapped exception, or `null` if none.

### Requirement: SHALL [LDG-L0-74-010]
ID: SWHJ9-R-0855
Recovered from: LDG-L0-74-010
The system SHALL, WHEN the XML message is requested, return the stored XML message, or `null` if the transition info was created with only a batch.

#### Scenario: LDG-L0-74-010 holds
ID: SWHJ9-R-0855.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the XML message is requested, return the stored XML message, or `null` if the transition info was created with only a batch
- **THEN** The system SHALL, WHEN the XML message is requested, return the stored XML message, or `null` if the transition info was created with only a batch.

### Requirement: SHALL [LDG-L0-74-011]
ID: SWHJ9-R-0856
Recovered from: LDG-L0-74-011
The system SHALL, WHEN the message batch is requested, return the stored batch, or `null` if the transition info was created with only a message.

#### Scenario: LDG-L0-74-011 holds
ID: SWHJ9-R-0856.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the message batch is requested, return the stored batch, or `null` if the transition info was created with only a message
- **THEN** The system SHALL, WHEN the message batch is requested, return the stored batch, or `null` if the transition info was created with only a message.

### Requirement: Persist each process-manager record as a Manager entity with [LDG-L0-75-001]
ID: SWHJ9-R-2439
Recovered from: LDG-L0-75-001
The system SHALL persist each process-manager record as a Manager entity with container-managed persistence, keyed by a `String` `orderId`, non-reentrant, using the caller's identity.

#### Scenario: LDG-L0-75-001 holds
ID: SWHJ9-R-2439.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL persist each process-manager record as a Manager entity with container-managed persistence, keyed by a `String` `orderId`, non-reentrant, using the caller's identity.

### Requirement: Persist a status value on each Manager record [LDG-L0-75-002]
ID: SWHJ9-R-2440
Recovered from: LDG-L0-75-002
The system SHALL persist a `status` value on each Manager record.

#### Scenario: LDG-L0-75-002 holds
ID: SWHJ9-R-2440.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL persist a `status` value on each Manager record.

### Requirement: SHALL [LDG-L0-75-003]
ID: SWHJ9-R-2441
Recovered from: LDG-L0-75-003
The system SHALL, when finding orders by status with a status string, return the distinct Manager records whose status equals the supplied string.

#### Scenario: LDG-L0-75-003 holds
ID: SWHJ9-R-2441.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when finding orders by status with a status string, return the distinct Manager records whose status equals the supplied string.

### Requirement: Run the process manager as a stateless service with [LDG-L0-75-004]
ID: SWHJ9-R-2442
Recovered from: LDG-L0-75-004
The system SHALL run the process manager as a stateless service with all-or-nothing transactions managed by the container, using the caller's identity.

#### Scenario: LDG-L0-75-004 holds
ID: SWHJ9-R-2442.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run the process manager as a stateless service with all-or-nothing transactions managed by the container, using the caller's identity.

### Requirement: Let the process manager access Manager records through a [LDG-L0-75-005]
ID: SWHJ9-R-2443
Recovered from: LDG-L0-75-005
The system SHALL let the process manager access Manager records through a local reference.

#### Scenario: LDG-L0-75-005 holds
ID: SWHJ9-R-2443.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL let the process manager access Manager records through a local reference.

### Requirement: Allow any caller [LDG-L0-75-006]
ID: SWHJ9-R-3061
Recovered from: LDG-L0-75-006
The system SHALL allow any caller, with no role required, to invoke Manager operations remove(Object), getEJBLocalHome, setStatus, findByPrimaryKey, findOrdersByStatus, getOrderId, getStatus, getPrimaryKey, remove(), create(String,String) and isIdentical. GIVEN Manager creation THEN the system SHALL accept two `java.lang.String` parameters with no validation declared.

#### Scenario: LDG-L0-75-006 holds
ID: SWHJ9-R-3061.01
- **GIVEN** Manager creation
- **WHEN** the condition in the requirement arises
- **THEN** the system SHALL accept two `java.lang.String` parameters with no validation declared.

### Requirement: Allow any caller [LDG-L0-75-007]
ID: SWHJ9-R-0857
Recovered from: LDG-L0-75-007
The system SHALL allow any caller, with no role required, to invoke ProcessManager operations createManager, getPrimaryKey, getEJBLocalHome, remove, isIdentical, updateStatus, getStatus, getOrdersByStatus and create. GIVEN ProcessManager create, remove, getPrimaryKey, getEJBLocalHome or isIdentical, or Manager getPrimaryKey, getEJBLocalHome or isIdentical, THEN the system SHALL declare no transaction attribute.

#### Scenario: LDG-L0-75-007 holds
ID: SWHJ9-R-0857.01
- **GIVEN** ProcessManager create, remove, getPrimaryKey, getEJBLocalHome or isIdentical, or Manager getPrimaryKey, getEJBLocalHome or isIdentical,
- **WHEN** the condition in the requirement arises
- **THEN** the system SHALL declare no transaction attribute.

### Requirement: Run it in a transaction [LDG-L0-75-008]
ID: SWHJ9-R-2444
Recovered from: LDG-L0-75-008
GIVEN Manager creation with two strings WHEN called THEN the system SHALL run it in a transaction, joining the caller's or starting one.

#### Scenario: LDG-L0-75-008 holds
ID: SWHJ9-R-2444.01
- **GIVEN** Manager creation with two strings
- **WHEN** called
- **THEN** the system SHALL run it in a transaction, joining the caller's or starting one.

### Requirement: Run it in a transaction [LDG-L0-75-009]
ID: SWHJ9-R-2445
Recovered from: LDG-L0-75-009
GIVEN Manager getStatus WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-009 holds
ID: SWHJ9-R-2445.01
- **GIVEN** Manager getStatus
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-010]
ID: SWHJ9-R-2446
Recovered from: LDG-L0-75-010
GIVEN removal of a Manager by key via the home WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-010 holds
ID: SWHJ9-R-2446.01
- **GIVEN** removal of a Manager by key via the home
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-011]
ID: SWHJ9-R-2447
Recovered from: LDG-L0-75-011
GIVEN Manager remove() WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-011 holds
ID: SWHJ9-R-2447.01
- **GIVEN** Manager remove()
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-012]
ID: SWHJ9-R-2448
Recovered from: LDG-L0-75-012
GIVEN Manager find by primary key WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-012 holds
ID: SWHJ9-R-2448.01
- **GIVEN** Manager find by primary key
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-013]
ID: SWHJ9-R-2449
Recovered from: LDG-L0-75-013
GIVEN Manager find orders by status WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-013 holds
ID: SWHJ9-R-2449.01
- **GIVEN** Manager find orders by status
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-014]
ID: SWHJ9-R-2450
Recovered from: LDG-L0-75-014
GIVEN Manager setStatus WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-014 holds
ID: SWHJ9-R-2450.01
- **GIVEN** Manager setStatus
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-015]
ID: SWHJ9-R-2451
Recovered from: LDG-L0-75-015
GIVEN Manager getOrderId WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-015 holds
ID: SWHJ9-R-2451.01
- **GIVEN** Manager getOrderId
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-016]
ID: SWHJ9-R-2452
Recovered from: LDG-L0-75-016
GIVEN ProcessManager creates a Manager WHEN called THEN the system SHALL run it in a transaction, all or nothing.

#### Scenario: LDG-L0-75-016 holds
ID: SWHJ9-R-2452.01
- **GIVEN** ProcessManager creates a Manager
- **WHEN** called
- **THEN** the system SHALL run it in a transaction, all or nothing.

### Requirement: Run it in a transaction [LDG-L0-75-017]
ID: SWHJ9-R-2453
Recovered from: LDG-L0-75-017
GIVEN ProcessManager updateStatus WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-017 holds
ID: SWHJ9-R-2453.01
- **GIVEN** ProcessManager updateStatus
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-018]
ID: SWHJ9-R-2454
Recovered from: LDG-L0-75-018
GIVEN ProcessManager getStatus WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-018 holds
ID: SWHJ9-R-2454.01
- **GIVEN** ProcessManager getStatus
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Run it in a transaction [LDG-L0-75-019]
ID: SWHJ9-R-2455
Recovered from: LDG-L0-75-019
GIVEN ProcessManager getOrdersByStatus WHEN called THEN the system SHALL run it in a transaction.

#### Scenario: LDG-L0-75-019 holds
ID: SWHJ9-R-2455.01
- **GIVEN** ProcessManager getOrdersByStatus
- **WHEN** called
- **THEN** the system SHALL run it in a transaction.

### Requirement: Resolve the line item component under the name java [LDG-L0-76-003]
ID: SWHJ9-R-2456
Recovered from: LDG-L0-76-003
The system SHALL resolve the line item component under the name `java:comp/env/ejb/LineItem`.

#### Scenario: LDG-L0-76-003 holds
ID: SWHJ9-R-2456.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL resolve the line item component under the name `java:comp/env/ejb/LineItem`.

### Requirement: Run each of these purchase order operations inside a [LDG-L0-78-003]
ID: SWHJ9-R-2457
Recovered from: LDG-L0-78-003
The system SHALL run each of these purchase order operations inside a transaction, joining the caller's transaction or starting one (`Required`): get order id, get user id, get email id, get date, get locale, get value, get and set contact info, get and set credit card, get line items, add line item, get all items, get data.

#### Scenario: LDG-L0-78-003 holds
ID: SWHJ9-R-2457.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run each of these purchase order operations inside a transaction, joining the caller's transaction or starting one (`Required`): get order id, get user id, get email id, get date, get locale, get value, get and set contact info, get and set credit card, get line items, add line item, get all items, get data.

### Requirement: Run purchase order create [LDG-L0-78-004]
ID: SWHJ9-R-2458
Recovered from: LDG-L0-78-004
The system SHALL run purchase order create, find by primary key, and find orders between two dates (two long values) each inside a transaction (`Required`).

#### Scenario: LDG-L0-78-004 holds
ID: SWHJ9-R-2458.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL run purchase order create, find by primary key, and find orders between two dates (two long values) each inside a transaction (`Required`).

### Requirement: SHALL [LDG-L0-101-001]
ID: SWHJ9-R-2387
Recovered from: LDG-L0-101-001
The system SHALL, when a state machine is constructed, store the given EJB controller and session context, and create an empty attribute map and an empty action map.

#### Scenario: LDG-L0-101-001 holds
ID: SWHJ9-R-2387.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when a state machine is constructed, store the given EJB controller and session context, and create an empty attribute map and an empty action map.

### Requirement: SHALL [LDG-L0-101-002]
ID: SWHJ9-R-2388
Recovered from: LDG-L0-101-002
The system SHALL, when an attribute is set, store the value under the key in the attribute map, replacing any existing value.

#### Scenario: LDG-L0-101-002 holds
ID: SWHJ9-R-2388.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when an attribute is set, store the value under the key in the attribute map, replacing any existing value.

### Requirement: SHALL [LDG-L0-101-003]
ID: SWHJ9-R-2389
Recovered from: LDG-L0-101-003
The system SHALL, when an attribute is requested, return the value stored under the key, or null if none exists.

#### Scenario: LDG-L0-101-003 holds
ID: SWHJ9-R-2389.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when an attribute is requested, return the value stored under the key, or null if none exists.

### Requirement: SHALL [LDG-L0-101-004]
ID: SWHJ9-R-2390
Recovered from: LDG-L0-101-004
The system SHALL, when the action start hook is called, do nothing.

#### Scenario: LDG-L0-101-004 holds
ID: SWHJ9-R-2390.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the action start hook is called, do nothing.

### Requirement: SHALL [LDG-L0-101-005]
ID: SWHJ9-R-2391
Recovered from: LDG-L0-101-005
The system SHALL, when the action end hook is called, do nothing.

#### Scenario: LDG-L0-101-005 holds
ID: SWHJ9-R-2391.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the action end hook is called, do nothing.

### Requirement: SHALL [LDG-L0-101-006]
ID: SWHJ9-R-2392
Recovered from: LDG-L0-101-006
The system SHALL, on construction of the default web controller, perform no initialisation.

#### Scenario: LDG-L0-101-006 holds
ID: SWHJ9-R-2392.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, on construction of the default web controller, perform no initialisation.

### Requirement: SHALL [LDG-L0-101-007]
ID: SWHJ9-R-2393
Recovered from: LDG-L0-101-007
The system SHALL, when init is called with an HTTP session, do nothing.

#### Scenario: LDG-L0-101-007 holds
ID: SWHJ9-R-2393.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when init is called with an HTTP session, do nothing.

### Requirement: SHALL [LDG-L0-101-008]
ID: SWHJ9-R-2394
Recovered from: LDG-L0-101-008
The system SHALL, when an event mapping is created, store the event class name and the EJB action class name.

#### Scenario: LDG-L0-101-008 holds
ID: SWHJ9-R-2394.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when an event mapping is created, store the event class name and the EJB action class name.

### Requirement: SHALL [LDG-L0-101-009]
ID: SWHJ9-R-0843
Recovered from: LDG-L0-101-009
The system SHALL, when text is requested for an event mapping, return `[EventMapping: eventClass=<eventClass>, ejbActionClass=<ejbActionClass>]` with the stored values, showing a null value as `null`.

#### Scenario: LDG-L0-101-009 holds
ID: SWHJ9-R-0843.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when text is requested for an event mapping, return `[EventMapping: eventClass=<eventClass>, ejbActionClass=<ejbActionClass>]` with the stored values, showing a null value as `null`.

### Requirement: SHALL [LDG-L0-101-010]
ID: SWHJ9-R-0844
Recovered from: LDG-L0-101-010
The system SHALL, when an action is initialised with a state machine, store the given state machine for use by the action, with no null check.

#### Scenario: LDG-L0-101-010 holds
ID: SWHJ9-R-0844.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when an action is initialised with a state machine, store the given state machine for use by the action, with no null check.

### Requirement: SHALL [LDG-L0-101-011]
ID: SWHJ9-R-0845
Recovered from: LDG-L0-101-011
The system SHALL, when the EJB controller is requested, return the stored EJB controller.

#### Scenario: LDG-L0-101-011 holds
ID: SWHJ9-R-0845.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the EJB controller is requested, return the stored EJB controller.

### Requirement: SHALL [LDG-L0-101-012]
ID: SWHJ9-R-0846
Recovered from: LDG-L0-101-012
The system SHALL, when the session context is requested, return the stored session context.

#### Scenario: LDG-L0-101-012 holds
ID: SWHJ9-R-0846.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the session context is requested, return the stored session context.

### Requirement: SHALL [LDG-L0-101-013]
ID: SWHJ9-R-0847
Recovered from: LDG-L0-101-013
The system SHALL, when the action class name is requested, return the stored EJB action class name.

#### Scenario: LDG-L0-101-013 holds
ID: SWHJ9-R-0847.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the action class name is requested, return the stored EJB action class name.

### Requirement: SHALL [LDG-L0-101-014]
ID: SWHJ9-R-0848
Recovered from: LDG-L0-101-014
The system SHALL, when the event class name is requested, return the stored event class name.

#### Scenario: LDG-L0-101-014 holds
ID: SWHJ9-R-0848.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when the event class name is requested, return the stored event class name.

### Requirement: Track one processing status per order in order_manager [DDL2-DM-ENT-0004]
ID: SWHJ9-R-0018
Recovered from: DDL2-DM-ENT-0004
The system SHALL track one processing status per order in `order_manager`, keyed by a unique mandatory `order_id` (up to 40 characters) with a mandatory `status` (up to 20 characters).

#### Scenario: DDL2-DM-ENT-0004 holds
ID: SWHJ9-R-0018.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL track one processing status per order in `order_manager`, keyed by a unique mandatory `order_id` (up to 40 characters) with a mandatory `status` (up to 20 characters).

### Requirement: Refuse any order_manager [DDL2-DM-RULE-0005]
ID: SWHJ9-R-0019
Recovered from: DDL2-DM-RULE-0005
The system SHALL refuse any `order_manager.status` value other than `PENDING`, `APPROVED`, `DENIED` or `COMPLETED`.

#### Scenario: DDL2-DM-RULE-0005 holds
ID: SWHJ9-R-0019.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL refuse any `order_manager.status` value other than `PENDING`, `APPROVED`, `DENIED` or `COMPLETED`.

### Requirement: Return [LDG-L7-3-001]
ID: SWHJ9-R-2524
Recovered from: LDG-L7-3-001
The system SHALL return, as the result of order-approval work, the XML of mail order approvals together with the list of supplier purchase orders.

#### Scenario: LDG-L7-3-001 holds
ID: SWHJ9-R-2524.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL return, as the result of order-approval work, the XML of mail order approvals together with the list of supplier purchase orders.

### Requirement: SHALL [LDG-L7-3-002]
ID: SWHJ9-R-2525
Recovered from: LDG-L7-3-002
The system SHALL, on creation of the order approval handler, look up the purchase order home, create the process manager, read the entity catalog URL, the order-approval XML validation flag and the transition delegate class name, instantiate and set up the delegate, and build the supplier order XML document handler with the XSD validation setting. GIVEN a transition, service locator, create or XML document failure during creation, WHEN it occurs, THEN the system SHALL fail creation of the handler with the cause wrapped.

#### Scenario: LDG-L7-3-002 holds
ID: SWHJ9-R-2525.01
- **GIVEN** a transition, service locator, create or XML document failure during creation,
- **WHEN** it occurs,
- **THEN** the system SHALL fail creation of the handler with the cause wrapped.

### Requirement: Treat an incoming approval message as a text message [LDG-L7-3-003]
ID: SWHJ9-R-0886
Recovered from: LDG-L7-3-003
The system SHALL treat an incoming approval message as a text message, process the order approvals from its text, then perform the transition with the supplier purchase orders and mail approvals. WHEN no orders were processed THEN the system SHALL still perform the transition with an empty supplier list and empty mail XML. GIVEN a transition, XML document, JMS or finder failure, WHEN it occurs, THEN the system SHALL fail with the cause wrapped.

#### Scenario: LDG-L7-3-003 holds
ID: SWHJ9-R-0886.01
- **GIVEN** a transition, XML document, JMS or finder failure,
- **WHEN** no orders were processed
- **THEN** the system SHALL still perform the transition with an empty supplier list and empty mail XML. GIVEN a transition, XML document, JMS or finder failure, WHEN it occurs, THEN the system SHALL fail with the cause wrapped.

### Requirement: Perform no action in the handler constructor and on [LDG-L7-3-004]
ID: SWHJ9-R-0887
Recovered from: LDG-L7-3-004
The system SHALL perform no action in the handler constructor and on handler removal; setting the context only stores it.

#### Scenario: LDG-L7-3-004 holds
ID: SWHJ9-R-0887.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL perform no action in the handler constructor and on handler removal; setting the context only stores it.

### Requirement: Parse the order approval XML with validation per the [LDG-L7-3-005]
ID: SWHJ9-R-3068
Recovered from: LDG-L7-3-005
The system SHALL parse the order approval XML with validation per the configured setting and iterate each changed order, reading each order's current status from the process manager by order id. GIVEN the current status is not `PENDING`, WHEN the order is processed, THEN the system SHALL skip it: not add it to the mail list, not update its status and create no supplier PO. GIVEN the current status is `PENDING`, THEN the system SHALL add the order to the customer mail list and update the process manager status to the order's new status. GIVEN an unknown order id, THEN the status is not null-checked and a runtime error propagates uncaught by message handling.

#### Scenario: LDG-L7-3-005 holds
ID: SWHJ9-R-3068.01
- **GIVEN** the current status is not `PENDING`,
- **WHEN** the order is processed,
- **THEN** the system SHALL skip it: not add it to the mail list, not update its status and create no supplier PO. GIVEN the current status is `PENDING`, THEN the system SHALL add the order to the customer mail list and update the process manager status to the order's new status. GIVEN an unknown order id, THEN the status is not null-checked and a runtime error propagates uncaught by message handling.

### Requirement: SHALL [LDG-L7-3-006]
ID: SWHJ9-R-0888
Recovered from: LDG-L7-3-006
The system SHALL, WHEN an updated order status is `APPROVED`, find the purchase order by order id, build the supplier PO XML and add it to the supplier PO list; GIVEN the purchase order is not found, THEN a finder failure results. WHEN the new status is anything other than `APPROVED` (e.g. `DENIED`) and the current status is `PENDING`, THEN the system SHALL update the status and add the order to the mail list but build no supplier PO; the system SHALL NOT validate that the new status is `APPROVED` or `DENIED`. After the loop the system SHALL serialize the mail approvals list to XML, even if empty, and return it with the supplier PO list.

#### Scenario: LDG-L7-3-006 holds
ID: SWHJ9-R-0888.01
- **GIVEN** the purchase order is not found,
- **WHEN** an updated order status is `APPROVED`, find the purchase order by order id, build the supplier PO XML and add it to the supplier PO list; GIVEN the purchase order is not found,
- **THEN** a finder failure results. WHEN the new status is anything other than `APPROVED` (e.g. `DENIED`) and the current status is `PENDING`, THEN the system SHALL update the status and add the order to the mail list but build no supplier PO; the system SHALL NOT validate that the new status is `APPROVED` or `DENIED`. After the loop the system SHALL serialize the mail approvals list to XML, even if empty, and return it with the supplier PO list.

### Requirement: Have the transition delegate perform the transition with the [LDG-L7-3-007]
ID: SWHJ9-R-2526
Recovered from: LDG-L7-3-007
The system SHALL have the transition delegate perform the transition with the mail XML and the supplier PO list, and a transition failure SHALL be raised as a transition error.

#### Scenario: LDG-L7-3-007 holds
ID: SWHJ9-R-2526.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL have the transition delegate perform the transition with the mail XML and the supplier PO list, and a transition failure SHALL be raised as a transition error.

### Requirement: SHALL [LDG-L7-4-001]
ID: SWHJ9-R-2527
Recovered from: LDG-L7-4-001
The system SHALL, when the purchase order message handler is created, look up the purchase order home, create a process manager, read the XML entity catalog URL and the purchase-order XML validation flag, and set up the purchase order transition delegate. GIVEN a transition, service locator or create failure during this setup, THEN the system SHALL rethrow it as an EJBException wrapping the cause.

#### Scenario: LDG-L7-4-001 holds
ID: SWHJ9-R-2527.01
- **GIVEN** a transition, service locator or create failure during this setup,
- **WHEN** the condition in the requirement arises
- **THEN** the system SHALL rethrow it as an EJBException wrapping the cause.

### Requirement: SHALL [LDG-L7-4-002]
ID: SWHJ9-R-0889
Recovered from: LDG-L7-4-002
The system SHALL, WHEN a text message is received and order processing returns a non-null approval, send the approval XML onward via the transition. GIVEN the result is null, THEN the system SHALL send nothing and the order waits for admin approval or denial. GIVEN an XML document, create, transition or JMS failure while handling the message, THEN the system SHALL rethrow it as an EJBException wrapping the cause. GIVEN the received message is not a text message, THEN the resulting ClassCastException SHALL propagate and not be wrapped in an EJBException.

#### Scenario: LDG-L7-4-002 holds
ID: SWHJ9-R-0889.01
- **GIVEN** the result is null,
- **WHEN** a text message is received and order processing returns a non-null approval, send the approval XML onward via the transition
- **THEN** the system SHALL send nothing and the order waits for admin approval or denial. GIVEN an XML document, create, transition or JMS failure while handling the message, THEN the system SHALL rethrow it as an EJBException wrapping the cause. GIVEN the received message is not a text message, THEN the resulting ClassCastException SHALL propagate and not be wrapped in an EJBException.

### Requirement: Do nothing when the purchase order message handler is [LDG-L7-4-003]
ID: SWHJ9-R-0890
Recovered from: LDG-L7-4-003
The system SHALL do nothing when the purchase order message handler is removed.

#### Scenario: LDG-L7-4-003 holds
ID: SWHJ9-R-0890.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL do nothing when the purchase order message handler is removed.

### Requirement: SHALL [LDG-L7-4-004]
ID: SWHJ9-R-3069
Recovered from: LDG-L7-4-004
The system SHALL, WHEN a purchase order XML arrives, parse it, create the purchase order entity, then create a process manager entry with status `PENDING`, in that order. The system SHALL parse the XML using the entity catalog URL and validation flag read at creation, optionally validating it. GIVEN the order can be auto-approved, THEN the system SHALL build an order approval XML with the order marked `APPROVED` and return it; otherwise it SHALL return nothing.

#### Scenario: LDG-L7-4-004 holds
ID: SWHJ9-R-3069.01
- **GIVEN** the order can be auto-approved,
- **WHEN** a purchase order XML arrives, parse it, create the purchase order entity, then create a process manager entry with status `PENDING`, in that order
- **THEN** the system SHALL build an order approval XML with the order marked `APPROVED` and return it; otherwise it SHALL return nothing.

### Requirement: SHALL [LDG-L7-4-005]
ID: SWHJ9-R-2528
Recovered from: LDG-L7-4-005
The system SHALL, WHEN an approval XML is not null, perform the transition with it, sending it to the order approval queue.

#### Scenario: LDG-L7-4-005 holds
ID: SWHJ9-R-2528.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** an approval XML is not null, perform the transition with it, sending it to the order approval queue
- **THEN** The system SHALL, WHEN an approval XML is not null, perform the transition with it, sending it to the order approval queue.

### Requirement: Auto-approve an order WHEN the locale is US and [LDG-L7-4-006]
ID: SWHJ9-R-3070
Recovered from: LDG-L7-4-006
The system SHALL auto-approve an order WHEN the locale is US and the total price is below `500`, or the locale is Japan and the total price is below `50000`. GIVEN the total equals or exceeds the threshold (`500` US, `50000` Japan), or the locale is neither US nor Japan, THEN the system SHALL not auto-approve, send no approval, and leave the order waiting for admin. The system SHALL compare the total with no currency conversion.

#### Scenario: LDG-L7-4-006 holds
ID: SWHJ9-R-3070.01
- **GIVEN** the total equals or exceeds the threshold (`500` US, `50000` Japan), or the locale is neither US nor Japan,
- **WHEN** the locale is US and the total price is below `500`, or the locale is Japan and the total price is below `50000`
- **THEN** the system SHALL not auto-approve, send no approval, and leave the order waiting for admin. The system SHALL compare the total with no currency conversion.

### Requirement: Add a line item to the purchase order's collection [LDG-L6-3-001]
ID: SWHJ9-R-2522
Recovered from: LDG-L6-3-001
The system SHALL add a line item to the purchase order's collection of line items when a line item is added.

#### Scenario: LDG-L6-3-001 holds
ID: SWHJ9-R-2522.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL add a line item to the purchase order's collection of line items when a line item is added.

### Requirement: SHALL [LDG-L6-3-002]
ID: SWHJ9-R-0882
Recovered from: LDG-L6-3-002
The system SHALL, when creating a purchase order, store the order id taken from the supplied order, the user id, the email id, the order date as its time value, the locale as its text form, and the total price. GIVEN the order date or the locale is null WHEN the order is created THEN the system SHALL fail with a null pointer error. The key is not stated to be container-generated.

#### Scenario: LDG-L6-3-002 holds
ID: SWHJ9-R-0882.01
- **GIVEN** the order date or the locale is null
- **WHEN** the order is created
- **THEN** the system SHALL fail with a null pointer error. The key is not stated to be container-generated.

### Requirement: SHALL [LDG-L6-3-003]
ID: SWHJ9-R-3067
Recovered from: LDG-L6-3-003
The system SHALL, after a purchase order is created, create contact info from the shipping info and link it to the order, and create a credit card from the order's credit card and link it. The system SHALL persist only the shipping info as the contact info and SHALL NOT store the billing info.

#### Scenario: LDG-L6-3-003 holds
ID: SWHJ9-R-3067.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, after a purchase order is created, create contact info from the shipping info and link it to the order, and create a credit card from the order's credit card and link it. The system SHALL persist only the shipping info as the contact info and SHALL NOT store the billing info.

### Requirement: SHALL [LDG-L6-3-004]
ID: SWHJ9-R-0883
Recovered from: LDG-L6-3-004
The system SHALL, for each line item in the order's line items, create a line item with quantity shipped `0` and add it to the order. GIVEN a service locator failure WHEN the order is post-created THEN the system SHALL fail creation with the message `ServiceLocator Ex while persisting PO CMR :` followed by the cause message; other creation exceptions SHALL NOT be caught.

#### Scenario: LDG-L6-3-004 holds
ID: SWHJ9-R-0883.01
- **GIVEN** a service locator failure
- **WHEN** the order is post-created
- **THEN** the system SHALL fail creation with the message `ServiceLocator Ex while persisting PO CMR :` followed by the cause message; other creation exceptions SHALL NOT be caught.

### Requirement: Return null when the order's line item collection is [LDG-L6-3-005]
ID: SWHJ9-R-2523
Recovered from: LDG-L6-3-005
The system SHALL return null when the order's line item collection is null. Otherwise the system SHALL return a list of line item value objects, one per line item.

#### Scenario: LDG-L6-3-005 holds
ID: SWHJ9-R-2523.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL return null when the order's line item collection is null. Otherwise the system SHALL return a list of line item value objects, one per line item.

### Requirement: Return a purchase order with id [LDG-L6-3-006]
ID: SWHJ9-R-0884
Recovered from: LDG-L6-3-006
The system SHALL return a purchase order with id, user, email, date, locale, total, billing info taken from the contact info, shipping info set equal to the billing info, the credit card, and all line items as data objects. The shipping info SHALL be the same object as the billing info, so the stored shipping info is returned as both. GIVEN the line items, contact info or credit card is null WHEN the data is requested THEN the system SHALL fail with a null pointer error.

#### Scenario: LDG-L6-3-006 holds
ID: SWHJ9-R-0884.01
- **GIVEN** the line items, contact info or credit card is null
- **WHEN** the data is requested
- **THEN** the system SHALL fail with a null pointer error.

### Requirement: Perform no action in the entity removal [LDG-L6-3-007]
ID: SWHJ9-R-0885
Recovered from: LDG-L6-3-007
The system SHALL perform no action in the entity removal, activation, passivation, store, load and context-unset callbacks, and SHALL store the entity context when it is set.

#### Scenario: LDG-L6-3-007 holds
ID: SWHJ9-R-0885.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL perform no action in the entity removal, activation, passivation, store, load and context-unset callbacks, and SHALL store the entity context when it is set.

