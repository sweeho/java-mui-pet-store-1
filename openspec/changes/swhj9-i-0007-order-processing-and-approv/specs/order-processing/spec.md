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

### Requirement: Send a checked invoice message to the completed-order mail queue [LDG-L2-2-014]
ID: SWHJ9-R-3062
Recovered from: LDG-L2-2-014
The system SHALL, WHEN the invoice transition is set up, obtain the messaging connection and the completed-order mail queue. GIVEN either cannot be obtained, THEN the system SHALL fail with a transition failure that carries the cause. WHEN the invoice transition is performed, the system SHALL check the message first and SHALL send it to the completed-order mail queue only if it is not empty. The system SHALL never send an empty message.

#### Scenario: Message sent
ID: SWHJ9-R-3062.02
- **GIVEN** an invoice transition that is set up and a message with content
- **WHEN** the transition is performed
- **THEN** the message is sent to the completed-order mail queue

#### Scenario: Empty message
ID: SWHJ9-R-3062.03
- **GIVEN** an invoice transition that is set up and an empty message
- **WHEN** the transition is performed
- **THEN** nothing is sent

#### Scenario: Setup fails
ID: SWHJ9-R-3062.04
- **GIVEN** the completed-order mail queue cannot be obtained
- **WHEN** the invoice transition is set up
- **THEN** a transition failure that carries the cause is raised

### Requirement: Invoice transition never sends an empty message [LDG-L2-2-015]
ID: SWHJ9-R-2477
Recovered from: LDG-L2-2-015
The system SHALL, WHEN the invoice transition is performed with an XML message, send the message to the completed-order mail queue. WHEN the message is missing, the system SHALL send nothing and SHALL record the reason. WHEN sending fails, the system SHALL raise a transition failure that carries the cause.

#### Scenario: Message sent
ID: SWHJ9-R-2477.02
- **GIVEN** an invoice transition with an XML message
- **WHEN** the transition is performed
- **THEN** the message is sent to the completed-order mail queue

#### Scenario: Missing message skipped
ID: SWHJ9-R-2477.03
- **GIVEN** an invoice transition with no message
- **WHEN** the transition is performed
- **THEN** nothing is sent and the reason is recorded

#### Scenario: Sending fails
ID: SWHJ9-R-2477.04
- **GIVEN** an invoice transition with an XML message and a messaging error
- **WHEN** the transition is performed
- **THEN** a transition failure carrying the cause is raised

### Requirement: Prepare order approval sending and fail clearly when destinations are unavailable [LDG-L2-3-005]
ID: SWHJ9-R-2478
Recovered from: LDG-L2-3-005
The system SHALL, when the order approval transition is set up, make available the messaging connection, the customer-relations mail order approval queue and the supplier purchase order queue so that it can send to both queues. WHEN any of them cannot be obtained during setup, the system SHALL fail the setup with a transition failure that carries the cause.

#### Scenario: Setup succeeds
ID: SWHJ9-R-2478.02
- **GIVEN** the connection and both queues are available
- **WHEN** the order approval transition is set up
- **THEN** the transition can send to the supplier purchase order queue and the customer-relations mail order approval queue

#### Scenario: Queue unavailable at setup
ID: SWHJ9-R-2478.03
- **GIVEN** the supplier purchase order queue is not available
- **WHEN** the order approval transition is set up
- **THEN** setup fails with a transition failure carrying the cause

### Requirement: Send approval results all or nothing [LDG-L2-3-006]
ID: SWHJ9-R-0862
Recovered from: LDG-L2-3-006
The system SHALL, on every order approval, send each purchase order of the batch to the supplier purchase order queue in order, and then send the customer-relations mail message to the customer-relations mail queue. All these sends SHALL succeed or fail together: GIVEN any send fails THEN the system SHALL raise a transition failure that carries the cause, and no purchase order and no customer mail SHALL be sent.

#### Scenario: All sends succeed
ID: SWHJ9-R-0862.02
- **GIVEN** an approval with two purchase orders and a mail message
- **WHEN** the approval is processed
- **THEN** both purchase orders reach the supplier queue in order and the mail message reaches the mail queue

#### Scenario: Mail send fails
ID: SWHJ9-R-0862.03
- **GIVEN** an approval with two purchase orders and a mail queue that refuses the message
- **WHEN** the approval is processed
- **THEN** a transition failure with the cause is raised and no purchase order is left sent

#### Scenario: Second purchase order send fails
ID: SWHJ9-R-0862.04
- **GIVEN** an approval where the second purchase order cannot be sent
- **WHEN** the approval is processed
- **THEN** a transition failure with the cause is raised, no purchase order is left sent and no customer mail is sent

### Requirement: Prepare purchase order sending and fail clearly when the destination is unavailable [LDG-L2-3-008]
ID: SWHJ9-R-2479
Recovered from: LDG-L2-3-008
The system SHALL, when the purchase order transition is set up, make available the messaging connection and the order approval queue so that it can send to that queue. WHEN either cannot be obtained during setup, the system SHALL fail the setup with a transition failure that carries the cause.

#### Scenario: Setup succeeds
ID: SWHJ9-R-2479.02
- **GIVEN** the connection and the order approval queue are available
- **WHEN** the purchase order transition is set up
- **THEN** the transition can send to the order approval queue

#### Scenario: Connection unavailable at setup
ID: SWHJ9-R-2479.03
- **GIVEN** the messaging connection is not available
- **WHEN** the purchase order transition is set up
- **THEN** setup fails with a transition failure carrying the cause

### Requirement: Send the XML order approval message to the order [LDG-L2-3-009]
ID: SWHJ9-R-2480
Recovered from: LDG-L2-3-009
The system SHALL send the XML order approval message to the order approval queue when it is not null, and SHALL send nothing when it is null. GIVEN sending fails WHEN the transition runs THEN the system SHALL raise a transition failure wrapping the cause.

#### Scenario: LDG-L2-3-009 holds
ID: SWHJ9-R-2480.01
- **GIVEN** sending fails
- **WHEN** the transition runs
- **THEN** the system SHALL raise a transition failure wrapping the cause.

### Requirement: Receive invoices and take settings from environment configuration [LDG-L0-13-004]
ID: SWHJ9-R-2397
Recovered from: LDG-L0-13-004
The system SHALL receive invoices from the invoice topic. The entity catalog address and the messaging login SHALL be supplied as per-environment configuration, and each message consumer SHALL use its own credentials held in a secret store, not in the packaged application files.

#### Scenario: Invoice received from the topic
ID: SWHJ9-R-2397.02
- **GIVEN** the system is running with the invoice topic configured
- **WHEN** an invoice message is published on the invoice topic
- **THEN** the system receives and handles it

#### Scenario: Different address per environment
ID: SWHJ9-R-2397.03
- **GIVEN** two environments configured with different entity catalog addresses
- **WHEN** each environment handles an order document
- **THEN** each uses the entity catalog address configured for it, with no change to the application

#### Scenario: Consumer credentials
ID: SWHJ9-R-2397.04
- **GIVEN** a message consumer needs to log in to messaging
- **WHEN** it connects
- **THEN** it uses its own credentials read from the secret store, and no credential appears in the packaged application files

### Requirement: Require authentication for the process status service [LDG-L0-14-002]
ID: SWHJ9-R-3059
Recovered from: LDG-L0-14-002
The system SHALL require callers of the order process status operations to authenticate with a user name and password before the operations are performed. The system SHALL protect the connection of such callers for integrity and confidentiality where the caller's side supports it, and SHALL accept the identity of the original caller when it is passed on.

#### Scenario: Caller without credentials
ID: SWHJ9-R-3059.02
- **GIVEN** a caller that supplies no user name and password
- **WHEN** it calls a process status operation
- **THEN** the call is refused

#### Scenario: Caller with credentials
ID: SWHJ9-R-3059.03
- **GIVEN** a caller that supplies a valid user name and password
- **WHEN** it calls a process status operation
- **THEN** the operation is performed

### Requirement: Update an order's process status [LDG-L0-14-003]
ID: SWHJ9-R-2398
Recovered from: LDG-L0-14-003
The system SHALL, when the status of an order's process record is stored, replace the status of the record belonging to that order id and change no other order's record.

#### Scenario: Change the status of one order
ID: SWHJ9-R-2398.02
- **GIVEN** orders A and B each have a process record with status `PENDING`
- **WHEN** the status of order A is stored as `APPROVED`
- **THEN** order A has status `APPROVED` and order B still has `PENDING`

### Requirement: Read an order's process status [LDG-L0-14-004]
ID: SWHJ9-R-2399
Recovered from: LDG-L0-14-004
The system SHALL, when the process record of an order is loaded, return the status stored for that order id.

#### Scenario: Load the status of an order
ID: SWHJ9-R-2399.02
- **GIVEN** order A has a process record with status `APPROVED`
- **WHEN** the record of order A is loaded
- **THEN** the status `APPROVED` is returned

### Requirement: Remove an order's process record [LDG-L0-14-005]
ID: SWHJ9-R-2400
Recovered from: LDG-L0-14-005
The system SHALL, when the process record of an order is removed, delete the record of that order id and leave the records of other orders unchanged.

#### Scenario: Remove one record
ID: SWHJ9-R-2400.02
- **GIVEN** orders A and B each have a process record
- **WHEN** the record of order A is removed
- **THEN** no record exists for order A and the record of order B is unchanged

### Requirement: Create an order's process record [LDG-L0-14-006]
ID: SWHJ9-R-2401
Recovered from: LDG-L0-14-006
The system SHALL, when a process record is created, store the order id and the status given for it.

#### Scenario: Create a record
ID: SWHJ9-R-2401.02
- **GIVEN** no process record exists for order A
- **WHEN** a record is created for order A with status `PENDING`
- **THEN** loading the record of order A returns status `PENDING`

### Requirement: Find an order's process record by order id [LDG-L0-14-008]
ID: SWHJ9-R-2402
Recovered from: LDG-L0-14-008
The system SHALL, when a process record is looked up by order id, return the record of that order if it exists, and no record otherwise.

#### Scenario: Existing order
ID: SWHJ9-R-2402.02
- **GIVEN** order A has a process record
- **WHEN** the record is looked up by the order id of A
- **THEN** the record of order A is returned

#### Scenario: Unknown order
ID: SWHJ9-R-2402.03
- **GIVEN** no process record exists for order Z
- **WHEN** the record is looked up by the order id of Z
- **THEN** no record is returned

### Requirement: Update a stored purchase order [LDG-L0-14-029]
ID: SWHJ9-R-0150
Recovered from: LDG-L0-14-029
The system SHALL, when a purchase order is saved, update for the order with that order id its contact info, credit card, order date, email id, locale, user id and total value.

#### Scenario: Saved changes are kept
ID: SWHJ9-R-0150.02
- **GIVEN** a stored purchase order with order id PO-1
- **WHEN** its email id and total value are changed and the order is saved
- **THEN** reading PO-1 shows the new email id and total value

#### Scenario: Other orders untouched
ID: SWHJ9-R-0150.03
- **GIVEN** stored purchase orders PO-1 and PO-2
- **WHEN** PO-1 is saved with a new locale
- **THEN** PO-2 is unchanged

### Requirement: Load a purchase order [LDG-L0-14-030]
ID: SWHJ9-R-2405
Recovered from: LDG-L0-14-030
The system SHALL, when a purchase order is loaded by its id, return all stored values of that purchase order.

#### Scenario: Load a stored purchase order
ID: SWHJ9-R-2405.02
- **GIVEN** a purchase order with id P1 was stored with its user, email, date, locale, total, shipping info, billing info and credit card
- **WHEN** the purchase order P1 is loaded
- **THEN** all those values are returned as stored

### Requirement: Remove a purchase order [LDG-L0-14-031]
ID: SWHJ9-R-2406
Recovered from: LDG-L0-14-031
The system SHALL, when a purchase order is removed by its id, delete that purchase order and leave other purchase orders unchanged.

#### Scenario: Remove one purchase order
ID: SWHJ9-R-2406.02
- **GIVEN** purchase orders P1 and P2 exist
- **WHEN** P1 is removed
- **THEN** P1 can no longer be found and P2 is unchanged

### Requirement: Find a purchase order by id [LDG-L0-14-034]
ID: SWHJ9-R-2408
Recovered from: LDG-L0-14-034
The system SHALL, when a purchase order is looked up by its id, return the purchase order with that id if it exists, and none otherwise.

#### Scenario: Existing purchase order
ID: SWHJ9-R-2408.02
- **GIVEN** purchase order P1 exists
- **WHEN** it is looked up by id P1
- **THEN** purchase order P1 is returned

#### Scenario: Unknown purchase order
ID: SWHJ9-R-2408.03
- **GIVEN** no purchase order with id P9 exists
- **WHEN** it is looked up by id P9
- **THEN** no purchase order is returned

### Requirement: SHALL [LDG-L0-15-002]
ID: SWHJ9-R-2409
Recovered from: LDG-L0-15-002
The system SHALL, when finding purchase orders between dates with two long values, return the `poId` of purchase orders whose `poDate` is >= the first value and <= the second value (inclusive).

#### Scenario: LDG-L0-15-002 holds
ID: SWHJ9-R-2409.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when finding purchase orders between dates with two long values, return the `poId` of purchase orders whose `poDate` is >= the first value and <= the second value (inclusive).

### Requirement: Refuse to start the invoice handler when its setup fails [LDG-L4-2-002]
ID: SWHJ9-R-2497
Recovered from: LDG-L4-2-002
The system SHALL, WHEN the setup of the invoice handler fails because of a transition, a lookup, a creation or an XML document failure, fail to start the invoice handler and report the failure with its cause.

#### Scenario: Setup failure reported
ID: SWHJ9-R-2497.02
- **GIVEN** a destination needed by the invoice handler is unavailable
- **WHEN** the invoice handler is started
- **THEN** it does not start and the failure reported carries the cause

### Requirement: Process the text of a received invoice text message [LDG-L4-2-003]
ID: SWHJ9-R-2498
Recovered from: LDG-L4-2-003
The system SHALL process the text of a received invoice text message; WHEN that processing returns a non-null result (order completed) THEN the system SHALL perform the completed-order transition, otherwise nothing further.

#### Scenario: LDG-L4-2-003 holds
ID: SWHJ9-R-2498.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** that processing returns a non-null result (order completed)
- **THEN** the system SHALL perform the completed-order transition, otherwise nothing further.

### Requirement: Fail an invoice message that cannot be handled [LDG-L4-2-004]
ID: SWHJ9-R-0870
Recovered from: LDG-L4-2-004
The system SHALL, WHEN handling an invoice message fails because the completed-order transition, the invoice document, the messaging or the order lookup fails, report a failure that carries the cause, and the message SHALL NOT count as handled, so it is delivered again. GIVEN the incoming message is not a text message THEN handling SHALL fail with a runtime error that is not wrapped.

#### Scenario: Order lookup fails
ID: SWHJ9-R-0870.02
- **GIVEN** an invoice for an order that cannot be found
- **WHEN** the message is handled
- **THEN** the handling fails with the cause and the message is delivered again

#### Scenario: Invoice document unreadable
ID: SWHJ9-R-0870.03
- **GIVEN** an invoice message whose document cannot be read
- **WHEN** the message is handled
- **THEN** the handling fails with the cause and the message is delivered again

#### Scenario: Message is not text
ID: SWHJ9-R-0870.04
- **GIVEN** an invoice message that is not a text message
- **WHEN** the message is handled
- **THEN** the handling fails with a runtime error that does not wrap another

### Requirement: Parse the invoice [LDG-L4-2-005]
ID: SWHJ9-R-2499
Recovered from: LDG-L4-2-005
The system SHALL parse the invoice, find the purchase order by order id and record the shipped line items, failing with a finder error if the order is not found. WHEN all order items are shipped THEN the system SHALL set the order status to `COMPLETED` and return the order id; otherwise it SHALL set the status to `SHIPPED_PART` and return null.

#### Scenario: LDG-L4-2-005 holds
ID: SWHJ9-R-2499.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** all order items are shipped
- **THEN** the system SHALL set the order status to `COMPLETED` and return the order id; otherwise it SHALL set the status to `SHIPPED_PART` and return null.

### Requirement: Start the completed-order transition [LDG-L4-2-006]
ID: SWHJ9-R-0871
Recovered from: LDG-L4-2-006
The system SHALL, WHEN an invoice completes an order and the completed order id is not null, perform the completed-order transition for that order id. GIVEN the transition fails THEN the failure SHALL be reported with the cause.

#### Scenario: Completed order
ID: SWHJ9-R-0871.02
- **GIVEN** an invoice that completes order O-1
- **WHEN** the invoice is handled
- **THEN** the completed-order transition is performed for O-1

#### Scenario: Transition fails
ID: SWHJ9-R-0871.03
- **GIVEN** a completed order whose transition fails
- **WHEN** the invoice is handled
- **THEN** the failure is reported and carries the cause

### Requirement: SHALL [LDG-L4-5-008]
ID: SWHJ9-R-0152
Recovered from: LDG-L4-5-008
The system SHALL, WHEN a line item is created with explicit values, store the category, product, item id, line number, quantity, unit price and quantity shipped.

#### Scenario: LDG-L4-5-008 holds
ID: SWHJ9-R-0152.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** a line item is created with explicit values, store the category, product, item id, line number, quantity, unit price and quantity shipped
- **THEN** The system SHALL, WHEN a line item is created with explicit values, store the category, product, item id, line number, quantity, unit price and quantity shipped.

### Requirement: Create a line item from another line item and a shipped quantity [LDG-L4-5-009]
ID: SWHJ9-R-0153
Recovered from: LDG-L4-5-009
The system SHALL, WHEN a line item is created from an existing line item's data and a quantity shipped value, copy the category, product, item id, line number, quantity and unit price from the existing line item, keep the quantity of the existing line item as the quantity, and store the given value as the quantity shipped. WHEN the data of that new line item is requested, the returned data SHALL include the quantity shipped together with the category, product, item id, line number, quantity and unit price.

#### Scenario: Fields are copied and shipped quantity stored
ID: SWHJ9-R-0153.02
- **GIVEN** an existing line item with category C1, product P1, item I1, line number 2, quantity 5 and unit price 9.5
- **WHEN** a new line item is created from it with a quantity shipped value of 3
- **THEN** the new line item has category C1, product P1, item I1, line number 2, quantity 5, unit price 9.5 and quantity shipped 3

#### Scenario: Shipped quantity is returned with the data
ID: SWHJ9-R-0153.03
- **GIVEN** a line item created from an existing line item with quantity 5 and a quantity shipped value of 3
- **WHEN** the data of the new line item is requested
- **THEN** the returned data contains quantity 5 and quantity shipped 3 together with the other fields

### Requirement: Return line item data including quantity shipped [LDG-L4-5-010]
ID: SWHJ9-R-3064
Recovered from: LDG-L4-5-010
The system SHALL, WHEN line item data is requested, return the category, product, item id, line number, quantity, unit price and quantity shipped of the line item. GIVEN a line item stored with a quantity shipped value THEN the returned data SHALL carry that same value, so the value round-trips.

#### Scenario: Shipped quantity round-trips
ID: SWHJ9-R-3064.02
- **GIVEN** a line item stored with quantity 5 and quantity shipped 3
- **WHEN** the line item data is requested
- **THEN** the returned data has quantity shipped 3

#### Scenario: All other fields are returned
ID: SWHJ9-R-3064.03
- **GIVEN** a stored line item with category C1, product P1, item I1, line number 2, quantity 5 and unit price 9.5
- **WHEN** the line item data is requested
- **THEN** the returned data contains category C1, product P1, item I1, line number 2, quantity 5 and unit price 9.5 together with the quantity shipped

### Requirement: Identify order approval documents with public DTD id -//Sun [LDG-L4-6-003]
ID: SWHJ9-R-2502
Recovered from: LDG-L4-6-003
The system SHALL identify order approval documents with public DTD id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD Order Approval 1.0//EN`, system id `OrderApproval.dtd`, validation on (`true`) and root element name `OrderApproval`.

#### Scenario: LDG-L4-6-003 holds
ID: SWHJ9-R-2502.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL identify order approval documents with public DTD id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD Order Approval 1.0//EN`, system id `OrderApproval.dtd`, validation on (`true`) and root element name `OrderApproval`.

### Requirement: Add an order to an order approval [LDG-L4-6-004]
ID: SWHJ9-R-2503
Recovered from: LDG-L4-6-004
The system SHALL, WHEN an order is added to an order approval, place it at the end of the approval's list of orders.

#### Scenario: Order appended
ID: SWHJ9-R-2503.02
- **GIVEN** an order approval holding one order
- **WHEN** a second order is added
- **THEN** the approval lists the first order and then the second order

### Requirement: Serialize an order approval using the entity catalog when [LDG-L4-6-005]
ID: SWHJ9-R-2504
Recovered from: LDG-L4-6-005
The system SHALL serialize an order approval using the entity catalog when a catalog URL is non-null, and otherwise using the DTD system id `OrderApproval.dtd`, in default encoding.

#### Scenario: LDG-L4-6-005 holds
ID: SWHJ9-R-2504.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL serialize an order approval using the entity catalog when a catalog URL is non-null, and otherwise using the DTD system id `OrderApproval.dtd`, in default encoding.

### Requirement: Report a document error when an order approval cannot be written as text [LDG-L4-6-006]
ID: SWHJ9-R-2505
Recovered from: LDG-L4-6-006
The system SHALL, WHEN writing an order approval as text fails for any reason, report a document error that carries the original failure.

#### Scenario: Writing fails
ID: SWHJ9-R-2505.02
- **GIVEN** an order approval that cannot be written as text
- **WHEN** it is written as text
- **THEN** a document error carrying the original failure is reported

### Requirement: Report an unparsable order approval [LDG-L4-6-007]
ID: SWHJ9-R-0872
Recovered from: LDG-L4-6-007
The system SHALL, WHEN an order approval cannot be parsed, report the message of the underlying cause if there is one and otherwise the message of the error itself, and SHALL raise a document error that carries the original error. Parsing an order approval from text with only the text given SHALL validate it by default.

#### Scenario: Cause present
ID: SWHJ9-R-0872.02
- **GIVEN** an order approval text that fails because of an underlying cause
- **WHEN** it is parsed
- **THEN** the cause message is reported and a document error carrying the original error is raised

#### Scenario: No cause
ID: SWHJ9-R-0872.03
- **GIVEN** an order approval text that fails with an error that has no underlying cause
- **WHEN** it is parsed
- **THEN** the error's own message is reported and a document error carrying the original error is raised

#### Scenario: Default validation
ID: SWHJ9-R-0872.04
- **GIVEN** an invalid order approval text
- **WHEN** it is parsed with only the text given
- **THEN** it is refused

### Requirement: Build an OrderApproval root element with one child per [LDG-L4-6-008]
ID: SWHJ9-R-2506
Recovered from: LDG-L4-6-008
The system SHALL build an `OrderApproval` root element with one child per order, as the root of a new document.

#### Scenario: LDG-L4-6-008 holds
ID: SWHJ9-R-2506.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL build an `OrderApproval` root element with one child per order, as the root of a new document.

### Requirement: Read an order approval document [LDG-L4-6-009]
ID: SWHJ9-R-3065
Recovered from: LDG-L4-6-009
The system SHALL, WHEN a document does not have an `OrderApproval` element as its root, fail with a document error with the text `OrderApproval element expected.`. Otherwise it SHALL read each `Order` element of the root into the order approval, in the order in which they appear in the document.

#### Scenario: Wrong root
ID: SWHJ9-R-3065.02
- **GIVEN** a document whose root element is not `OrderApproval`
- **WHEN** it is read as an order approval
- **THEN** reading fails with the document error `OrderApproval element expected.`

#### Scenario: Orders in order
ID: SWHJ9-R-3065.03
- **GIVEN** an `OrderApproval` document with orders A, B and C in that sequence
- **WHEN** it is read
- **THEN** the order approval holds orders A, B and C in that sequence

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

### Requirement: Validate purchase order XML by default [LDG-L5-6-004]
ID: SWHJ9-R-2509
Recovered from: LDG-L5-6-004
The system SHALL validate purchase order XML when parsing it, unless validation is explicitly switched off.

#### Scenario: Default validates
ID: SWHJ9-R-2509.02
- **GIVEN** no validation choice given
- **WHEN** non-conforming purchase order XML is parsed
- **THEN** it is refused

#### Scenario: Validation off
ID: SWHJ9-R-2509.03
- **GIVEN** validation explicitly switched off
- **WHEN** non-conforming purchase order XML is parsed
- **THEN** conformance is not checked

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

### Requirement: Set the purchase order locale from a locale [LDG-L5-6-008]
ID: SWHJ9-R-2513
Recovered from: LDG-L5-6-008
The system SHALL let the locale of a purchase order be set to a given locale and SHALL return that locale when asked.

#### Scenario: Locale set
ID: SWHJ9-R-2513.02
- **GIVEN** a purchase order
- **WHEN** its locale is set to a given locale
- **THEN** the purchase order reports that locale

### Requirement: Set the purchase order locale from text [LDG-L5-6-009]
ID: SWHJ9-R-2514
Recovered from: LDG-L5-6-009
The system SHALL let the locale of a purchase order be set from a text value, converting the text to a locale as the system does for any locale text.

#### Scenario: Locale set from text
ID: SWHJ9-R-2514.02
- **GIVEN** a purchase order and a text with language and country joined by one underscore
- **WHEN** its locale is set from the text
- **THEN** the purchase order reports the locale with that language and country

### Requirement: Store the order id [LDG-L5-6-010]
ID: SWHJ9-R-0154
Recovered from: LDG-L5-6-010
The system SHALL store the order id, user id, email id, order date, shipping info, billing info, total price and credit card on the purchase order.

#### Scenario: LDG-L5-6-010 holds
ID: SWHJ9-R-0154.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL store the order id, user id, email id, order date, shipping info, billing info, total price and credit card on the purchase order.

### Requirement: Add a line item to an order without line items [LDG-L5-6-011]
ID: SWHJ9-R-2515
Recovered from: LDG-L5-6-011
The system SHALL, WHEN a line item is added to a purchase order that has no line items yet, give the order a list of line items containing that line item.

#### Scenario: First line item added
ID: SWHJ9-R-2515.02
- **GIVEN** a purchase order with no line items
- **WHEN** a line item is added
- **THEN** the order has exactly that one line item

### Requirement: Write purchase order XML without an entity catalog [LDG-L5-6-012]
ID: SWHJ9-R-2516
Recovered from: LDG-L5-6-012
The system SHALL, WHEN purchase order XML is written without an entity catalog address, use no entity catalog and point the document type to the default location of its DTD.

#### Scenario: No catalog given
ID: SWHJ9-R-2516.02
- **GIVEN** a purchase order
- **WHEN** it is written as XML without a catalog address
- **THEN** the document type points to the default DTD location

### Requirement: Choose the DTD location when writing XML [LDG-L5-6-013]
ID: SWHJ9-R-0877
Recovered from: LDG-L5-6-013
The system SHALL, when writing an XML document, point its document type to the entity catalog address if one is given and otherwise to the default DTD location of that document, and in both cases SHALL state the public identifier of the document type and use the default encoding.

#### Scenario: Catalog address given
ID: SWHJ9-R-0877.02
- **GIVEN** an entity catalog address
- **WHEN** an order approval is written to XML
- **THEN** the document type points to the catalog address and carries the public identifier

#### Scenario: No catalog address
ID: SWHJ9-R-0877.03
- **GIVEN** no entity catalog address
- **WHEN** an order approval is written to XML
- **THEN** the document type points to the default DTD location and carries the public identifier

### Requirement: Report a document error when a purchase order cannot be written as text [LDG-L5-6-014]
ID: SWHJ9-R-2517
Recovered from: LDG-L5-6-014
The system SHALL, WHEN writing a purchase order as text fails for any reason, report a document error that carries the original failure.

#### Scenario: Writing fails
ID: SWHJ9-R-2517.02
- **GIVEN** a purchase order that cannot be written as text
- **WHEN** it is written as text
- **THEN** a document error carrying the original failure is reported

### Requirement: Read purchase order XML with default options [LDG-L5-6-015]
ID: SWHJ9-R-2518
Recovered from: LDG-L5-6-015
The system SHALL, WHEN purchase order XML is read without options, validate it and use no entity catalog, read it against the purchase order DTD, and build the purchase order from it.

#### Scenario: Valid XML read
ID: SWHJ9-R-2518.02
- **GIVEN** valid purchase order XML
- **WHEN** it is read without options
- **THEN** the purchase order is built from it

#### Scenario: Invalid XML refused
ID: SWHJ9-R-2518.03
- **GIVEN** purchase order XML that does not conform
- **WHEN** it is read without options
- **THEN** it is refused

### Requirement: Report a clear error for an unreadable order document [LDG-L5-6-016]
ID: SWHJ9-R-3066
Recovered from: LDG-L5-6-016
The system SHALL, WHEN an order document cannot be parsed, report a document error that includes the message of the underlying cause when one exists. The system SHALL NOT fail with an unrelated null error when there is no underlying cause.

#### Scenario: Cause with message
ID: SWHJ9-R-3066.02
- **GIVEN** an order document that cannot be parsed and the parser reports a cause with a message
- **WHEN** the document is read
- **THEN** a document error is reported that includes the cause message

#### Scenario: No cause
ID: SWHJ9-R-3066.03
- **GIVEN** an order document that cannot be parsed and no underlying cause is available
- **WHEN** the document is read
- **THEN** a document error is reported and no null error occurs

### Requirement: Produce an XML document for a purchase order [LDG-L5-6-017]
ID: SWHJ9-R-2519
Recovered from: LDG-L5-6-017
The system SHALL be able to produce, for a purchase order, a new XML document whose root element is the purchase order element.

#### Scenario: Document produced
ID: SWHJ9-R-2519.02
- **GIVEN** a purchase order
- **WHEN** its XML document is produced
- **THEN** the document has the purchase order element as its root

### Requirement: Write a purchase order as XML [LDG-L5-6-018]
ID: SWHJ9-R-0878
Recovered from: LDG-L5-6-018
The system SHALL write a purchase order as a `PurchaseOrder` element with the attribute `locale`, followed by `OrderId`, `UserId`, `EmailId`, `OrderDate` (format `yyyy-MM-dd`), `ShippingInfo`, `BillingInfo`, `TotalPrice`, `CreditCard`, and then each line item in order. GIVEN the order lacks its order date, shipping info, billing info, credit card or line items THEN the system SHALL fail with a validation error that names the missing field.

#### Scenario: Complete order written
ID: SWHJ9-R-0878.02
- **GIVEN** a purchase order with all fields and two line items
- **WHEN** it is written as XML
- **THEN** the elements appear in the stated order and the date reads yyyy-MM-dd

#### Scenario: Missing order date
ID: SWHJ9-R-0878.03
- **GIVEN** a purchase order without an order date
- **WHEN** it is written as XML
- **THEN** it fails with a validation error naming the order date

#### Scenario: Missing credit card
ID: SWHJ9-R-0878.04
- **GIVEN** a purchase order without a credit card
- **WHEN** it is written as XML
- **THEN** it fails with a validation error naming the credit card

### Requirement: Read a purchase order from an XML document [LDG-L5-6-019]
ID: SWHJ9-R-2520
Recovered from: LDG-L5-6-019
The system SHALL read a purchase order from the top-level element of an XML document.

#### Scenario: Order read from document
ID: SWHJ9-R-2520.02
- **GIVEN** an XML document whose top-level element is a purchase order
- **WHEN** the order is read
- **THEN** the purchase order built holds the values of that element

### Requirement: Read a purchase order from XML [LDG-L5-6-020]
ID: SWHJ9-R-0879
Recovered from: LDG-L5-6-020
The system SHALL, WHEN reading a `PurchaseOrder` element, read its `locale` attribute, then in order `OrderId`, `UserId`, `EmailId`, `OrderDate`, `ShippingInfo`, `BillingInfo`, `TotalPrice`, `CreditCard`, and then one or more `LineItem` children, at least one being required. GIVEN the order date is missing or cannot be read THEN the system SHALL reject the purchase order with a message that names the order date as the problem and SHALL NOT replace it with the current date. GIVEN the element is not a `PurchaseOrder` element THEN the system SHALL fail with the document error `PurchaseOrder element expected.`. GIVEN the `locale` attribute is absent THEN the order SHALL NOT default to the US locale.

#### Scenario: Valid purchase order read
ID: SWHJ9-R-0879.02
- **GIVEN** a PurchaseOrder element with locale en_US, all children and two LineItem children
- **WHEN** it is read
- **THEN** the order holds all values and both line items in order

#### Scenario: Unreadable order date
ID: SWHJ9-R-0879.03
- **GIVEN** a PurchaseOrder whose OrderDate is not a valid date
- **WHEN** it is read
- **THEN** it is rejected with a message naming the order date and no current date is substituted

#### Scenario: Missing order date
ID: SWHJ9-R-0879.04
- **GIVEN** a PurchaseOrder without OrderDate
- **WHEN** it is read
- **THEN** it is rejected with a message naming the order date

#### Scenario: Wrong element
ID: SWHJ9-R-0879.05
- **GIVEN** an element named Other
- **WHEN** it is read as a purchase order
- **THEN** it fails with `PurchaseOrder element expected.`

#### Scenario: No line item
ID: SWHJ9-R-0879.06
- **GIVEN** a PurchaseOrder with no LineItem child
- **WHEN** it is read
- **THEN** it is rejected

#### Scenario: Locale absent
ID: SWHJ9-R-0879.07
- **GIVEN** a PurchaseOrder without the locale attribute
- **WHEN** it is read
- **THEN** the order does not carry the US locale by default

### Requirement: Return an empty list when an order has no line items [LDG-L5-6-023]
ID: SWHJ9-R-0881
Recovered from: LDG-L5-6-023
The system SHALL, WHEN the line items of an order are requested and the order has none, return an empty list and never a missing value.

#### Scenario: No line items
ID: SWHJ9-R-0881.02
- **GIVEN** an order to which no line item was added
- **WHEN** its line items are requested
- **THEN** an empty list is returned

#### Scenario: One line item
ID: SWHJ9-R-0881.03
- **GIVEN** an order with one added line item
- **WHEN** its line items are requested
- **THEN** a list with that line item is returned

### Requirement: Process an order event and return its response [LDG-L12-1-004]
ID: SWHJ9-R-2476
Recovered from: LDG-L12-1-004
The system SHALL, WHEN an event is submitted to the order event controller, handle it and return the response of that handling to the caller. WHEN handling the event fails, the system SHALL report that failure to the caller.

#### Scenario: Event handled
ID: SWHJ9-R-2476.02
- **GIVEN** an event the controller can handle
- **WHEN** the event is submitted
- **THEN** the response of the handling is returned

#### Scenario: Event handling fails
ID: SWHJ9-R-2476.03
- **GIVEN** an event whose handling fails
- **WHEN** the event is submitted
- **THEN** the caller receives the failure

### Requirement: Stop processing events after the controller is removed [LDG-L12-1-005]
ID: SWHJ9-R-0859
Recovered from: LDG-L12-1-005
The system SHALL, once an order event controller has been removed, process no further events through it.

#### Scenario: Event after removal
ID: SWHJ9-R-0859.02
- **GIVEN** an order event controller that has been removed
- **WHEN** an event is sent to it
- **THEN** the event is not processed

### Requirement: Serve the order processing web application under its path [LDG-L0-7-010]
ID: SWHJ9-R-2413
Recovered from: LDG-L0-7-010
The system SHALL make the order processing web application reachable under the path `opc` of the host that serves it.

#### Scenario: Reach the application
ID: SWHJ9-R-2413.02
- **GIVEN** the system is running
- **WHEN** a user requests the path `opc` on the host
- **THEN** the order processing web application responds

### Requirement: Resolve a locale from text [LDG-L0-8-002]
ID: SWHJ9-R-2459
Recovered from: LDG-L0-8-002
The system SHALL resolve a locale from a text value as follows. WHEN the text is missing, the system SHALL return no locale. WHEN the text equals `default` ignoring case, the system SHALL return the locale that the system itself uses by default. WHEN the text contains no underscore, the system SHALL return no locale. WHEN the text contains exactly one underscore, the system SHALL take the part before it as the language and the part after it as the country.

#### Scenario: Missing text gives no locale
ID: SWHJ9-R-2459.02
- **GIVEN** no text value
- **WHEN** a locale is resolved
- **THEN** no locale is returned

#### Scenario: Default keyword gives the system default locale
ID: SWHJ9-R-2459.03
- **GIVEN** the word default written with mixed capital and small letters
- **WHEN** a locale is resolved
- **THEN** the locale the system uses by default is returned

#### Scenario: Text without underscore gives no locale
ID: SWHJ9-R-2459.04
- **GIVEN** a text with letters only and no underscore
- **WHEN** a locale is resolved
- **THEN** no locale is returned

#### Scenario: Text with one underscore gives language and country
ID: SWHJ9-R-2459.05
- **GIVEN** a text with the language before one underscore and the country after it
- **WHEN** a locale is resolved
- **THEN** a locale with that language and that country is returned

### Requirement: Parse a locale with language, country and variant [LDG-L0-8-003]
ID: SWHJ9-R-3055
Recovered from: LDG-L0-8-003
GIVEN a locale text with two underscores, such as `en_US_POSIX`, WHEN it is parsed, THEN the system SHALL split it into language, country and variant and SHALL return a locale carrying all three parts. GIVEN a locale text with a single underscore, such as `en_` or `_US`, THEN the system SHALL take the text before it as the language and the text after it as the country, either possibly empty, without validating the content.

#### Scenario: Two underscores
ID: SWHJ9-R-3055.02
- **GIVEN** the locale text `en_US_POSIX`
- **WHEN** it is parsed
- **THEN** a locale with language en, country US and variant POSIX is returned

#### Scenario: Empty country
ID: SWHJ9-R-3055.03
- **GIVEN** the locale text `en_`
- **WHEN** it is parsed
- **THEN** a locale with language en and an empty country is returned

#### Scenario: Empty language
ID: SWHJ9-R-3055.04
- **GIVEN** the locale text `_US`
- **WHEN** it is parsed
- **THEN** a locale with an empty language and country US is returned

### Requirement: Configure XML validation and entity catalog settings [LDG-L0-8-006]
ID: SWHJ9-R-2461
Recovered from: LDG-L0-8-006
The system SHALL let an operator configure, outside the application code, whether invoice XML is validated, whether order approval XML is validated, whether XML is validated against its XSD schema, and the address of the entity catalog used to resolve XML document types.

#### Scenario: Operator changes invoice validation
ID: SWHJ9-R-2461.02
- **GIVEN** invoice validation configured as off
- **WHEN** an invoice that does not conform is received
- **THEN** its conformance is not checked

#### Scenario: Operator sets the entity catalog address
ID: SWHJ9-R-2461.03
- **GIVEN** an entity catalog address configured
- **WHEN** the system resolves the document type of an XML document
- **THEN** it resolves it through that address

### Requirement: Send a text message to a queue [LDG-L0-9-008]
ID: SWHJ9-R-0858
Recovered from: LDG-L0-9-008
The system SHALL send a text message to a queue. GIVEN sending fails WHEN a message is sent THEN the system SHALL report the failure to the caller. GIVEN the connection used to send cannot be closed afterwards THEN the system SHALL write a line to the error output that says closing the connection failed, followed by the exception, and SHALL NOT report that failure to the caller.

#### Scenario: Send succeeds
ID: SWHJ9-R-0858.02
- **GIVEN** a reachable queue
- **WHEN** a text message is sent to it
- **THEN** the call returns without error

#### Scenario: Send fails
ID: SWHJ9-R-0858.03
- **GIVEN** a queue that cannot accept the message
- **WHEN** a text message is sent to it
- **THEN** the caller receives the failure

#### Scenario: Close fails after send
ID: SWHJ9-R-0858.04
- **GIVEN** a send after which closing the connection fails
- **WHEN** the message is sent
- **THEN** the error output holds a line saying closing the connection failed followed by the exception, and the caller receives no failure

### Requirement: Process purchase order messages all or nothing [LDG-L0-10-003]
ID: SWHJ9-R-3057
Recovered from: LDG-L0-10-003
The system SHALL process each purchase order message all or nothing within a transaction. The system SHALL NOT offer an operator setting for validating purchase order XML against its XSD schema; the operator can only turn validation of purchase order XML on or off.

#### Scenario: Failure while processing
ID: SWHJ9-R-3057.02
- **GIVEN** a purchase order message whose processing fails part way
- **WHEN** the message is processed
- **THEN** none of its changes are stored

#### Scenario: No XSD setting
ID: SWHJ9-R-3057.03
- **GIVEN** the operator settings of the system
- **WHEN** they are listed
- **THEN** there is a setting for turning purchase order XML validation on or off and none for validating purchase order XML against its XSD schema

### Requirement: Switch validation of incoming purchase order XML [LDG-L0-10-004]
ID: SWHJ9-R-0835
Recovered from: LDG-L0-10-004
The system SHALL let an operator turn validation of purchase order XML on or off through a Boolean configuration setting. WHEN validation is on, purchase order XML that does not conform to its definition is refused; WHEN it is off, conformance is not checked.

#### Scenario: Validation on refuses bad document
ID: SWHJ9-R-0835.02
- **GIVEN** purchase order validation is switched on
- **WHEN** a purchase order XML that breaks its definition arrives
- **THEN** the system refuses it

#### Scenario: Validation off accepts document unchecked
ID: SWHJ9-R-0835.03
- **GIVEN** purchase order validation is switched off
- **WHEN** a purchase order XML that breaks its definition arrives
- **THEN** the system does not reject it for non-conformance

### Requirement: Switch validation of invoice XML [LDG-L0-10-008]
ID: SWHJ9-R-0838
Recovered from: LDG-L0-10-008
The system SHALL let an operator turn validation of invoice XML on or off through a Boolean configuration setting. WHEN validation is on, invoice XML that does not conform to its definition is refused; WHEN it is off, conformance is not checked.

#### Scenario: Validation on refuses bad invoice
ID: SWHJ9-R-0838.02
- **GIVEN** invoice validation is switched on
- **WHEN** an invoice XML that breaks its definition arrives
- **THEN** the system refuses it

#### Scenario: Validation off accepts invoice unchecked
ID: SWHJ9-R-0838.03
- **GIVEN** invoice validation is switched off
- **WHEN** an invoice XML that breaks its definition arrives
- **THEN** the system does not reject it for non-conformance

### Requirement: Switch schema validation of invoice XML [LDG-L0-10-009]
ID: SWHJ9-R-0839
Recovered from: LDG-L0-10-009
The system SHALL let an operator turn validation of invoice XML against its XSD schema on or off through a Boolean configuration setting. WHEN it is on, an invoice that does not conform to the schema is refused; WHEN it is off, the schema is not applied.

#### Scenario: Schema check on refuses invoice
ID: SWHJ9-R-0839.02
- **GIVEN** invoice schema validation is switched on
- **WHEN** an invoice that violates the schema arrives
- **THEN** the system refuses it

#### Scenario: Schema check off
ID: SWHJ9-R-0839.03
- **GIVEN** invoice schema validation is switched off
- **WHEN** an invoice that violates only the schema arrives
- **THEN** the system does not reject it on schema grounds

### Requirement: Process order approval messages all or nothing with own XSD settings [LDG-L0-10-012]
ID: SWHJ9-R-3058
Recovered from: LDG-L0-10-012
The system SHALL process each order approval message all or nothing within a transaction. The invoice handler and the order approval handler SHALL each have their own Boolean setting for validating XML against its XSD schema, and the value of one SHALL NOT change the other.

#### Scenario: Failure while processing
ID: SWHJ9-R-3058.02
- **GIVEN** an order approval message whose processing fails part way
- **WHEN** the message is processed
- **THEN** none of its changes are stored

#### Scenario: Independent XSD settings
ID: SWHJ9-R-3058.03
- **GIVEN** XSD validation is on for invoices and off for order approvals
- **WHEN** an invoice and an order approval are received
- **THEN** the invoice is validated against its XSD schema and the order approval is not

### Requirement: Switch validation of order approval XML [LDG-L0-10-013]
ID: SWHJ9-R-0840
Recovered from: LDG-L0-10-013
The system SHALL let an operator turn validation of order approval XML on or off through a Boolean configuration setting. WHEN validation is on, order approval XML that does not conform to its definition is refused; WHEN it is off, conformance is not checked.

#### Scenario: Validation on refuses bad approval
ID: SWHJ9-R-0840.02
- **GIVEN** order approval validation is switched on
- **WHEN** an order approval XML that breaks its definition arrives
- **THEN** the system refuses it

#### Scenario: Validation off accepts approval unchecked
ID: SWHJ9-R-0840.03
- **GIVEN** order approval validation is switched off
- **WHEN** an order approval XML that breaks its definition arrives
- **THEN** the system does not reject it for non-conformance

### Requirement: Switch schema validation of order approval XML [LDG-L0-10-014]
ID: SWHJ9-R-0841
Recovered from: LDG-L0-10-014
The system SHALL let an operator turn validation of order approval XML against its XSD schema on or off through a Boolean configuration setting. WHEN it is on, an order approval that does not conform to the schema is refused; WHEN it is off, the schema is not applied.

#### Scenario: Schema check on refuses approval
ID: SWHJ9-R-0841.02
- **GIVEN** order approval schema validation is switched on
- **WHEN** an order approval that violates the schema arrives
- **THEN** the system refuses it

#### Scenario: Schema check off
ID: SWHJ9-R-0841.03
- **GIVEN** order approval schema validation is switched off
- **WHEN** an order approval that violates only the schema arrives
- **THEN** the system does not reject it on schema grounds

### Requirement: Execute it all or nothing within a transaction [LDG-L0-11-017]
ID: SWHJ9-R-2395
Recovered from: LDG-L0-11-017
GIVEN a message is delivered to the order, approval, invoice or mail handlers, WHEN the message handler runs, THEN the system SHALL execute it all or nothing within a transaction.

#### Scenario: LDG-L0-11-017 holds
ID: SWHJ9-R-2395.01
- **GIVEN** a message is delivered to the order, approval, invoice or mail handlers,
- **WHEN** the message handler runs,
- **THEN** the system SHALL execute it all or nothing within a transaction.

### Requirement: Accept order messages without caller role [LDG-L0-11-024]
ID: SWHJ9-R-0149
Recovered from: LDG-L0-11-024
The system SHALL process messages delivered for purchase orders, invoices, order approvals, invoice mail, approval mail and completed order mail without requiring the sender to hold any role.

#### Scenario: Purchase order message without role
ID: SWHJ9-R-0149.02
- **GIVEN** a sender who holds no role
- **WHEN** the sender delivers a purchase order message
- **THEN** the system processes it and does not refuse it for lack of a role

#### Scenario: Invoice message without role
ID: SWHJ9-R-0149.03
- **GIVEN** a sender who holds no role
- **WHEN** the sender delivers an invoice message
- **THEN** the system processes it and does not refuse it for lack of a role

### Requirement: Execute it all or nothing within a transaction [LDG-L0-11-025]
ID: SWHJ9-R-2396
Recovered from: LDG-L0-11-025
GIVEN a message is delivered to the order approval handler, invoice handler or the three mail handlers, WHEN the message handler runs, THEN the system SHALL execute it all or nothing within a transaction.

#### Scenario: LDG-L0-11-025 holds
ID: SWHJ9-R-2396.01
- **GIVEN** a message is delivered to the order approval handler, invoice handler or the three mail handlers,
- **WHEN** the message handler runs,
- **THEN** the system SHALL execute it all or nothing within a transaction.

### Requirement: Identify the third-party invoice document [LDG-L3-2-001]
ID: SWHJ9-R-0863
Recovered from: LDG-L3-2-001
The system SHALL identify the third-party invoice document by the public identifier `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-Invoice 1.0//EN` for its DTD form, and by the namespace `http://blueprints.j2ee.sun.com/TPAInvoice` for the invoice and `http://blueprints.j2ee.sun.com/TPALineItem` for its line items, the invoice namespace also serving as the public identifier of its XSD form.

#### Scenario: Invoice in the invoice namespace accepted
ID: SWHJ9-R-0863.02
- **GIVEN** an invoice document whose root is Invoice in the namespace `http://blueprints.j2ee.sun.com/TPAInvoice`
- **WHEN** it is received
- **THEN** it is recognised as a third-party invoice

#### Scenario: Invoice in another namespace
ID: SWHJ9-R-0863.03
- **GIVEN** an invoice document whose root is in a different namespace
- **WHEN** it is received
- **THEN** it is not recognised as a third-party invoice

### Requirement: Use the invoice XML element and attribute names Invoice [LDG-L3-2-002]
ID: SWHJ9-R-2483
Recovered from: LDG-L3-2-002
The system SHALL use the invoice XML element and attribute names `Invoice`, `OrderId`, `LineItems`, `LineItem`, `itemId` and `quantity`.

#### Scenario: LDG-L3-2-002 holds
ID: SWHJ9-R-2483.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use the invoice XML element and attribute names `Invoice`, `OrderId`, `LineItems`, `LineItem`, `itemId` and `quantity`.

### Requirement: Accept an invoice document [LDG-L3-2-004]
ID: SWHJ9-R-2484
Recovered from: LDG-L3-2-004
The system SHALL, WHEN an invoice document is given, read it against the XSD form of the invoice document when XSD validation is supported and otherwise against the DTD form, discard the order id and line items of any earlier document, and make the order id and line items of the new document available. WHEN the document cannot be read, the system SHALL raise a document error.

#### Scenario: Valid invoice accepted
ID: SWHJ9-R-2484.02
- **GIVEN** a valid invoice document
- **WHEN** it is given to the system
- **THEN** its order id and line items are available

#### Scenario: Earlier document discarded
ID: SWHJ9-R-2484.03
- **GIVEN** an invoice document already accepted
- **WHEN** a second invoice document is given
- **THEN** only the order id and line items of the second document are available

#### Scenario: Unreadable invoice refused
ID: SWHJ9-R-2484.04
- **GIVEN** a document that cannot be read as an invoice
- **WHEN** it is given to the system
- **THEN** a document error is raised

### Requirement: Accept an invoice document given as text [LDG-L3-2-005]
ID: SWHJ9-R-2485
Recovered from: LDG-L3-2-005
The system SHALL accept an invoice document given as text and treat it exactly like an invoice document given from any other source.

#### Scenario: Invoice as text
ID: SWHJ9-R-2485.02
- **GIVEN** a valid invoice document as text
- **WHEN** it is given to the system
- **THEN** its order id and line items are available

#### Scenario: Unreadable text
ID: SWHJ9-R-2485.03
- **GIVEN** text that is not a valid invoice document
- **WHEN** it is given to the system
- **THEN** a document error is raised

### Requirement: Return the invoice document that was set [LDG-L3-2-006]
ID: SWHJ9-R-2486
Recovered from: LDG-L3-2-006
The system SHALL, WHEN an invoice document has been set, return that document. WHEN no document was set, the system SHALL fail with the message `No document source previously set.`

#### Scenario: Document returned
ID: SWHJ9-R-2486.02
- **GIVEN** an invoice document has been set
- **WHEN** the document is requested
- **THEN** that document is returned

#### Scenario: No document set
ID: SWHJ9-R-2486.03
- **GIVEN** no invoice document has been set
- **WHEN** the document is requested
- **THEN** the request fails with the message `No document source previously set.`

### Requirement: Read an invoice document [LDG-L3-2-007]
ID: SWHJ9-R-0865
Recovered from: LDG-L3-2-007
The system SHALL, WHEN the root of an invoice document is `Invoice` in the namespace `http://blueprints.j2ee.sun.com/TPAInvoice`, read its `OrderId` and the `LineItem` elements (namespace `http://blueprints.j2ee.sun.com/TPALineItem`) of its `LineItems` element, keeping the `quantity` of each `itemId`. GIVEN several `LineItem` elements share an `itemId` THEN the quantity of the later one SHALL replace the earlier. GIVEN the root is not `Invoice` in the invoice namespace, including a root with no namespace, THEN the system SHALL fail with the document error `Invoice element expected.`. Failures while reading the parts propagate to the caller.

#### Scenario: Valid invoice read
ID: SWHJ9-R-0865.02
- **GIVEN** an invoice with OrderId O-1 and line items itemId A quantity 2 and itemId B quantity 3
- **WHEN** the invoice is read
- **THEN** the order id is O-1 and the quantities are A 2 and B 3

#### Scenario: Duplicate item id
ID: SWHJ9-R-0865.03
- **GIVEN** an invoice with two line items of itemId A, quantity 2 then quantity 5
- **WHEN** the invoice is read
- **THEN** the quantity for A is 5

#### Scenario: Wrong root name
ID: SWHJ9-R-0865.04
- **GIVEN** a document whose root is Other in the invoice namespace
- **WHEN** it is read as an invoice
- **THEN** it fails with `Invoice element expected.`

#### Scenario: Root without namespace
ID: SWHJ9-R-0865.05
- **GIVEN** an invoice whose root `Invoice` has no namespace
- **WHEN** it is read as an invoice
- **THEN** it fails with the document error `Invoice element expected.`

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

### Requirement: Create a line item with or without values [LDG-L3-6-004]
ID: SWHJ9-R-2491
Recovered from: LDG-L3-6-004
The system SHALL, WHEN a line item is created with category id, product id, item id, line number, quantity and unit price, store those six values. WHEN a line item is created without values, its fields SHALL stay unset until they are set or read from an XML document.

#### Scenario: Created with six values
ID: SWHJ9-R-2491.02
- **GIVEN** a category id, product id, item id, line number, quantity and unit price
- **WHEN** a line item is created
- **THEN** the line item holds those six values

#### Scenario: Created without values
ID: SWHJ9-R-2491.03
- **GIVEN** no values
- **WHEN** a line item is created
- **THEN** its fields are unset until they are set or read from XML

### Requirement: Set line item fields without validation [LDG-L3-6-005]
ID: SWHJ9-R-2492
Recovered from: LDG-L3-6-005
The system SHALL, WHEN a field of a line item such as its quantity is set, store the given value without checking it.

#### Scenario: Quantity stored as given
ID: SWHJ9-R-2492.02
- **GIVEN** a line item
- **WHEN** its quantity is set to a negative number
- **THEN** the line item holds that negative quantity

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

### Requirement: A new line item starts empty [LDG-L3-6-008]
ID: SWHJ9-R-0868
Recovered from: LDG-L3-6-008
The system SHALL, WHEN a line item is created without values, hold no text values, a quantity of `0` and a unit price of `0.0` until they are set.

#### Scenario: Empty line item
ID: SWHJ9-R-0868.02
- **GIVEN** a line item created without values
- **WHEN** its fields are read
- **THEN** the text fields are absent, the quantity is 0 and the unit price is 0.0

#### Scenario: Values set later
ID: SWHJ9-R-0868.03
- **GIVEN** an empty line item
- **WHEN** quantity 4 is set
- **THEN** the quantity reads 4

### Requirement: Use XML elements Order [LDG-L3-8-009]
ID: SWHJ9-R-2493
Recovered from: LDG-L3-8-009
The system SHALL use XML elements `Order`, `OrderId` and `OrderStatus` for changed-order documents.

#### Scenario: LDG-L3-8-009 holds
ID: SWHJ9-R-2493.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use XML elements `Order`, `OrderId` and `OrderStatus` for changed-order documents.

### Requirement: Hold the order id and status of a changed order [LDG-L3-8-010]
ID: SWHJ9-R-2494
Recovered from: LDG-L3-8-010
The system SHALL hold an order id and a status for each changed order, and the order id SHALL be readable.

#### Scenario: Changed order holds id and status
ID: SWHJ9-R-2494.02
- **GIVEN** an order id and a status
- **WHEN** a changed order is created from them
- **THEN** the changed order holds both and its order id can be read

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

### Requirement: Restrict line item access to authorised roles [LDG-L0-72-015]
ID: SWHJ9-R-2415
Recovered from: LDG-L0-72-015
The system SHALL allow only authenticated users holding an authorised role (for example order staff) to read or change line items. The system SHALL refuse any other caller and SHALL record the attempt.

#### Scenario: Authorised user
ID: SWHJ9-R-2415.02
- **GIVEN** an authenticated user with the order staff role
- **WHEN** the user reads or changes a line item
- **THEN** the request is carried out

#### Scenario: Unauthenticated caller
ID: SWHJ9-R-2415.03
- **GIVEN** a caller who is not authenticated
- **WHEN** the caller reads a line item
- **THEN** the request is refused and the attempt is recorded

#### Scenario: Authenticated user without role
ID: SWHJ9-R-2415.04
- **GIVEN** an authenticated user with no authorised role
- **WHEN** the user changes a line item
- **THEN** the request is refused, the line item is unchanged and the attempt is recorded

### Requirement: Order operations are all-or-nothing [LDG-L0-72-016]
ID: SWHJ9-R-2416
Recovered from: LDG-L0-72-016
The system SHALL run every operation that reads or changes orders, process status records, purchase orders or line items as one all-or-nothing unit of work, reads included. WHEN the caller already has a unit of work open, the operation SHALL join it; otherwise the system SHALL start one for the operation. WHEN the operation fails, none of its changes SHALL be stored.

#### Scenario: Failed change stores nothing
ID: SWHJ9-R-2416.02
- **GIVEN** a change to a line item or process status record that fails part-way
- **WHEN** the failure occurs
- **THEN** none of the changes made by that operation are stored

#### Scenario: Joining the caller's unit of work
ID: SWHJ9-R-2416.03
- **GIVEN** a caller has opened a unit of work and calls a read operation and a change operation in it
- **WHEN** the caller's unit of work is cancelled
- **THEN** the change made by the operation is not stored

#### Scenario: Standalone read
ID: SWHJ9-R-2416.04
- **GIVEN** no unit of work is open
- **WHEN** an order value is read
- **THEN** the read completes and returns the stored value

### Requirement: Fail when the configured transition handler cannot be created [LDG-L1-8-005]
ID: SWHJ9-R-2471
Recovered from: LDG-L1-8-005
The system SHALL perform a transition with the transition handler named in its configuration. WHEN that handler cannot be created for any reason, the system SHALL fail with a transition failure that has no message and carries the original failure as its cause.

#### Scenario: Configured handler is created
ID: SWHJ9-R-2471.02
- **GIVEN** a configured name of an existing transition handler
- **WHEN** the handler is needed
- **THEN** that handler is created and used

#### Scenario: Unknown handler fails
ID: SWHJ9-R-2471.03
- **GIVEN** a configured name for which no handler exists
- **WHEN** the handler is needed
- **THEN** a transition failure with no message is raised and its cause is the original failure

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

### Requirement: Report a failed transition with message and cause [LDG-L0-74-001]
ID: SWHJ9-R-2431
Recovered from: LDG-L0-74-001
The system SHALL, when a transition failure is raised with a message and an underlying failure, keep the message as the failure's message and keep the underlying failure as its cause.

#### Scenario: Message and cause given
ID: SWHJ9-R-2431.02
- **GIVEN** a transition step fails because of an underlying failure
- **WHEN** the transition failure is raised with a message and that underlying failure
- **THEN** the failure reports the message and the underlying failure as its cause

### Requirement: Report a failed transition with a message only [LDG-L0-74-002]
ID: SWHJ9-R-2432
Recovered from: LDG-L0-74-002
The system SHALL, when a transition failure is raised with only a message, keep the message and report no underlying cause.

#### Scenario: Message only
ID: SWHJ9-R-2432.02
- **GIVEN** a transition step fails with no underlying failure
- **WHEN** the transition failure is raised with a message only
- **THEN** the failure reports the message and has no cause

### Requirement: Report a failed transition with a cause only [LDG-L0-74-003]
ID: SWHJ9-R-2433
Recovered from: LDG-L0-74-003
The system SHALL, when a transition failure is raised with only an underlying failure, report no message and keep the underlying failure as its cause.

#### Scenario: Cause only
ID: SWHJ9-R-2433.02
- **GIVEN** a transition step fails because of an underlying failure
- **WHEN** the transition failure is raised with that failure and no message
- **THEN** the failure has no message and reports the underlying failure as its cause

### Requirement: Report the root cause of a failed transition [LDG-L0-74-004]
ID: SWHJ9-R-2434
Recovered from: LDG-L0-74-004
The system SHALL report the root cause of a transition failure as follows. WHEN the failure wraps another transition failure, the root cause is the root cause of the wrapped failure. WHEN it wraps a failure that is not a transition failure, the root cause is that wrapped failure. WHEN it wraps nothing, the root cause is the failure itself.

#### Scenario: Nested transition failures
ID: SWHJ9-R-2434.02
- **GIVEN** transition failure A wraps transition failure B, which wraps an input error E
- **WHEN** the root cause of A is requested
- **THEN** E is returned

#### Scenario: Wrapped failure of another kind
ID: SWHJ9-R-2434.03
- **GIVEN** a transition failure wraps an input error E
- **WHEN** its root cause is requested
- **THEN** E is returned

#### Scenario: Nothing wrapped
ID: SWHJ9-R-2434.04
- **GIVEN** a transition failure that wraps nothing
- **WHEN** its root cause is requested
- **THEN** the transition failure itself is returned

### Requirement: Show the full text of a wrapping failure [LDG-L0-74-005]
ID: SWHJ9-R-2435
Recovered from: LDG-L0-74-005
The system SHALL, when the text of a failure that wraps another failure is shown, include the failure's own message followed by the message of the failure it wraps. WHEN nothing is wrapped, the text SHALL be the failure's own standard text.

#### Scenario: Wrapping failure with message
ID: SWHJ9-R-2435.02
- **GIVEN** a transition failure with message `Cannot send` wraps a failure with message `Queue unavailable`
- **WHEN** its text is shown
- **THEN** the text contains `Cannot send` followed by `Queue unavailable`

#### Scenario: Nothing wrapped
ID: SWHJ9-R-2435.03
- **GIVEN** a transition failure that wraps nothing
- **WHEN** its text is shown
- **THEN** the text is the failure's own standard text

### Requirement: SHALL [LDG-L0-75-003]
ID: SWHJ9-R-2441
Recovered from: LDG-L0-75-003
The system SHALL, when finding orders by status with a status string, return the distinct Manager records whose status equals the supplied string.

#### Scenario: LDG-L0-75-003 holds
ID: SWHJ9-R-2441.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when finding orders by status with a status string, return the distinct Manager records whose status equals the supplied string.

### Requirement: Restrict order status operations to authorised callers [LDG-L0-75-006]
ID: SWHJ9-R-3061
Recovered from: LDG-L0-75-006
The system SHALL allow only authenticated callers holding an appropriate role, for example order administrator or the order processing service, to read or change the status of an order or to remove an order. The system SHALL refuse a call from anyone else and SHALL log the refused call.

#### Scenario: Authorised caller
ID: SWHJ9-R-3061.02
- **GIVEN** an authenticated caller with the order administrator role
- **WHEN** it changes the status of an order
- **THEN** the status is changed

#### Scenario: Unauthenticated caller
ID: SWHJ9-R-3061.03
- **GIVEN** a caller that is not authenticated
- **WHEN** it reads the status of an order
- **THEN** the call is refused and the refusal is logged

#### Scenario: Authenticated caller without role
ID: SWHJ9-R-3061.04
- **GIVEN** an authenticated caller holding no appropriate role
- **WHEN** it removes an order
- **THEN** the order is not removed, the call is refused and the refusal is logged

### Requirement: Process status operations need no role [LDG-L0-75-007]
ID: SWHJ9-R-0857
Recovered from: LDG-L0-75-007
The system SHALL allow any caller, without requiring a role, to create a process status record for an order, update an order's status, read an order's status, list the orders that have a given status, and remove a process status record.

#### Scenario: Update status without role
ID: SWHJ9-R-0857.02
- **GIVEN** a caller who holds no role and an existing order
- **WHEN** the caller updates the order status
- **THEN** the system performs the update and does not refuse it for lack of a role

#### Scenario: List orders by status without role
ID: SWHJ9-R-0857.03
- **GIVEN** a caller who holds no role
- **WHEN** the caller lists orders with status PENDING
- **THEN** the system returns them and does not refuse the request

### Requirement: SHALL [LDG-L0-101-003]
ID: SWHJ9-R-2389
Recovered from: LDG-L0-101-003
The system SHALL, when an attribute is requested, return the value stored under the key, or null if none exists.

#### Scenario: LDG-L0-101-003 holds
ID: SWHJ9-R-2389.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when an attribute is requested, return the value stored under the key, or null if none exists.

### Requirement: Keep the event-to-action mapping [LDG-L0-101-008]
ID: SWHJ9-R-2394
Recovered from: LDG-L0-101-008
The system SHALL, when an event mapping is created, store the name of the event type and the name of the action that handles that event, and SHALL return both unchanged when the mapping is read.

#### Scenario: Create an event mapping
ID: SWHJ9-R-2394.02
- **GIVEN** no mapping exists for an event type
- **WHEN** a mapping is created with that event type name and an action name
- **THEN** the mapping holds both names exactly as given

### Requirement: Track one processing status per order [DDL2-DM-ENT-0004]
ID: SWHJ9-R-0018
Recovered from: DDL2-DM-ENT-0004
The system SHALL keep exactly one processing status for each order. The order id is mandatory, unique and at most 40 characters long. The status is mandatory and at most 20 characters long.

#### Scenario: Second status for same order refused
ID: SWHJ9-R-0018.02
- **GIVEN** an order with id ORD-1 already has a processing status
- **WHEN** a second status record is created for ORD-1
- **THEN** the system refuses it and the first status is unchanged

#### Scenario: Missing status refused
ID: SWHJ9-R-0018.03
- **GIVEN** an order id ORD-2
- **WHEN** a status record is created for ORD-2 without a status
- **THEN** the system refuses it and stores nothing

#### Scenario: Over-long order id refused
ID: SWHJ9-R-0018.04
- **GIVEN** an order id of 41 characters
- **WHEN** a status record is created with it
- **THEN** the system refuses it

#### Scenario: Over-long status refused
ID: SWHJ9-R-0018.05
- **GIVEN** a status text of 21 characters
- **WHEN** a status record is created with it
- **THEN** the system refuses it

### Requirement: Refuse any order_manager [DDL2-DM-RULE-0005]
ID: SWHJ9-R-0019
Recovered from: DDL2-DM-RULE-0005
The system SHALL refuse any `order_manager.status` value other than `PENDING`, `APPROVED`, `DENIED` or `COMPLETED`.

#### Scenario: DDL2-DM-RULE-0005 holds
ID: SWHJ9-R-0019.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL refuse any `order_manager.status` value other than `PENDING`, `APPROVED`, `DENIED` or `COMPLETED`.

### Requirement: Start the order approval handler [LDG-L7-3-002]
ID: SWHJ9-R-2525
Recovered from: LDG-L7-3-002
The system SHALL, when the order approval handler starts, obtain access to the purchase orders, obtain the service that keeps the processing status of orders, read the entity catalog address, the order approval XML validation setting and the name of the configured transition handler, set up that transition handler, and prepare the reading of supplier order XML with the XSD validation setting. GIVEN a transition, lookup, creation or XML document failure during this start, THEN the handler SHALL fail to start and the failure reported SHALL carry the original cause.

#### Scenario: Successful start
ID: SWHJ9-R-2525.02
- **GIVEN** all services and configuration are available
- **WHEN** the order approval handler starts
- **THEN** the handler is ready to process order approval messages

#### Scenario: Start fails with cause
ID: SWHJ9-R-2525.03
- **GIVEN** setting up the transition handler fails
- **WHEN** the order approval handler starts
- **THEN** the handler does not start and the reported failure carries the original cause

#### Scenario: Lookup failure at start
ID: SWHJ9-R-2525.04
- **GIVEN** the purchase orders cannot be reached
- **WHEN** the order approval handler starts
- **THEN** the handler does not start and the reported failure carries the original cause

### Requirement: Handle an order approval message [LDG-L7-3-003]
ID: SWHJ9-R-0886
Recovered from: LDG-L7-3-003
The system SHALL, WHEN an order approval message with text arrives, process the order approvals in its text and then perform the transition with the supplier purchase orders and the mail approvals. WHEN no orders were processed THEN the system SHALL still perform the transition with an empty supplier list and an empty mail XML. GIVEN a transition, document, messaging or order lookup failure WHEN this happens THEN the system SHALL fail and carry the cause.

#### Scenario: Approvals processed
ID: SWHJ9-R-0886.02
- **GIVEN** an approval message with one approved order
- **WHEN** it arrives
- **THEN** the transition is performed with that order's supplier purchase order and the mail approval

#### Scenario: Empty approval
ID: SWHJ9-R-0886.03
- **GIVEN** an approval message containing no orders
- **WHEN** it arrives
- **THEN** the transition is performed with an empty supplier list and empty mail XML

#### Scenario: Order lookup fails
ID: SWHJ9-R-0886.04
- **GIVEN** an approval for an order that cannot be found
- **WHEN** it arrives
- **THEN** handling fails and the failure carries the cause

### Requirement: Apply order approval status changes [LDG-L7-3-005]
ID: SWHJ9-R-3068
Recovered from: LDG-L7-3-005
The system SHALL read the order approval XML, validated according to the configured setting, and handle each changed order by reading the current status of the order by its order id. GIVEN the current status is not `PENDING`, THEN the system SHALL skip the order: it is not added to the customer mail list, its status is not updated and no supplier purchase order is created. GIVEN the current status is `PENDING`, THEN the system SHALL add the order to the customer mail list and set its status to the new status of the order. A status change SHALL take effect only if its supplier purchase order (for approved orders) and its customer notification are both produced successfully; otherwise the status SHALL stay as it was and the failure SHALL be reported. GIVEN an order id that matches no order, THEN processing of the message SHALL fail and the failure SHALL be reported.

#### Scenario: Pending order approved
ID: SWHJ9-R-3068.02
- **GIVEN** an order with status `PENDING` and an approval changing it to `APPROVED`
- **WHEN** the order approval is processed
- **THEN** the order is added to the customer mail list, a supplier purchase order is created and the status is `APPROVED`

#### Scenario: Order not pending
ID: SWHJ9-R-3068.03
- **GIVEN** an order whose status is not `PENDING`
- **WHEN** an approval for it is processed
- **THEN** the order is not added to the mail list, its status is unchanged and no supplier purchase order is created

#### Scenario: Notification fails
ID: SWHJ9-R-3068.04
- **GIVEN** an order with status `PENDING` and an approval for it, and the customer notification cannot be produced
- **WHEN** the order approval is processed
- **THEN** the status stays `PENDING` and the failure is reported

#### Scenario: Unknown order id
ID: SWHJ9-R-3068.05
- **GIVEN** an approval for an order id that does not exist
- **WHEN** the order approval is processed
- **THEN** processing fails and the failure is reported

### Requirement: Apply order status updates [LDG-L7-3-006]
ID: SWHJ9-R-0888
Recovered from: LDG-L7-3-006
The system SHALL, WHEN an updated order status is `APPROVED`, find the purchase order by order id, build the supplier purchase order XML and add it to the supplier purchase order list. GIVEN the purchase order is not found THEN the update SHALL fail. WHEN the new status is anything other than `APPROVED` (for example `DENIED`) and the current status is `PENDING`, the system SHALL update the status, add the order to the mail list and build no supplier purchase order; it SHALL NOT check that the new status is `APPROVED` or `DENIED`. After all orders, the system SHALL produce the XML of the mail approvals list, even if it is empty, and return it with the supplier purchase order list. A status change SHALL take effect only if its supplier purchase order (for approved orders) and its customer notification are both produced successfully; otherwise the status SHALL stay as it was and the failure SHALL be reported.

#### Scenario: Approved order
ID: SWHJ9-R-0888.02
- **GIVEN** a PENDING order with a stored purchase order
- **WHEN** its status is updated to APPROVED
- **THEN** a supplier purchase order is produced, the order is in the mail list and the status is APPROVED

#### Scenario: Denied order
ID: SWHJ9-R-0888.03
- **GIVEN** a PENDING order
- **WHEN** its status is updated to DENIED
- **THEN** the status is DENIED, the order is in the mail list and no supplier purchase order is produced

#### Scenario: Purchase order not found
ID: SWHJ9-R-0888.04
- **GIVEN** an approval for an order whose purchase order does not exist
- **WHEN** the status is updated to APPROVED
- **THEN** the update fails and the status is unchanged

#### Scenario: Notification fails
ID: SWHJ9-R-0888.05
- **GIVEN** an approval whose customer notification cannot be produced
- **WHEN** the status is updated
- **THEN** the status stays as it was and the failure is reported

#### Scenario: No orders
ID: SWHJ9-R-0888.06
- **GIVEN** an update with no orders
- **WHEN** it is processed
- **THEN** an empty mail XML and an empty supplier list are returned

### Requirement: Start the purchase order message handler [LDG-L7-4-001]
ID: SWHJ9-R-2527
Recovered from: LDG-L7-4-001
The system SHALL, when the purchase order message handler starts, obtain access to the purchase orders, obtain the service that keeps the processing status of orders, read the entity catalog address and the purchase order XML validation setting, and set up the purchase order transition handler. GIVEN a transition, lookup or creation failure during this start, THEN the handler SHALL fail to start and the failure reported SHALL carry the original cause.

#### Scenario: Successful start
ID: SWHJ9-R-2527.02
- **GIVEN** all services and configuration are available
- **WHEN** the purchase order message handler starts
- **THEN** the handler is ready to process purchase order messages

#### Scenario: Start fails with cause
ID: SWHJ9-R-2527.03
- **GIVEN** the status service cannot be created
- **WHEN** the purchase order message handler starts
- **THEN** the handler does not start and the reported failure carries the original cause

### Requirement: Handle a purchase order message [LDG-L7-4-002]
ID: SWHJ9-R-0889
Recovered from: LDG-L7-4-002
The system SHALL, WHEN a purchase order message with text arrives and order processing returns an approval, send the approval XML onward through the transition. GIVEN processing returns no approval THEN the system SHALL send nothing and the order SHALL wait for an administrator to approve or deny it. GIVEN a document, create, transition or messaging failure while handling THEN the system SHALL fail and carry the cause. GIVEN the message is not a text message THEN handling SHALL fail with a runtime error that does not wrap another.

#### Scenario: Auto-approved order
ID: SWHJ9-R-0889.02
- **GIVEN** a purchase order that can be auto-approved
- **WHEN** its message arrives
- **THEN** the approval XML is sent onward

#### Scenario: Order waits for admin
ID: SWHJ9-R-0889.03
- **GIVEN** a purchase order that cannot be auto-approved
- **WHEN** its message arrives
- **THEN** nothing is sent and the order waits for approval or denial

#### Scenario: Transition fails
ID: SWHJ9-R-0889.04
- **GIVEN** a transition that fails
- **WHEN** the message is handled
- **THEN** handling fails and carries the cause

#### Scenario: Message not text
ID: SWHJ9-R-0889.05
- **GIVEN** a message that is not a text message
- **WHEN** it arrives
- **THEN** handling fails with an unwrapped runtime error

### Requirement: SHALL [LDG-L7-4-004]
ID: SWHJ9-R-3069
Recovered from: LDG-L7-4-004
The system SHALL, WHEN a purchase order XML arrives, parse it, create the purchase order entity, then create a process manager entry with status `PENDING`, in that order. The system SHALL parse the XML using the entity catalog URL and validation flag read at creation, optionally validating it. GIVEN the order can be auto-approved, THEN the system SHALL build an order approval XML with the order marked `APPROVED` and return it; otherwise it SHALL return nothing.

#### Scenario: LDG-L7-4-004 holds
ID: SWHJ9-R-3069.01
- **GIVEN** the order can be auto-approved,
- **WHEN** a purchase order XML arrives, parse it, create the purchase order entity, then create a process manager entry with status `PENDING`, in that order
- **THEN** the system SHALL build an order approval XML with the order marked `APPROVED` and return it; otherwise it SHALL return nothing.

### Requirement: Auto-approve small orders [LDG-L7-4-006]
ID: SWHJ9-R-3070
Recovered from: LDG-L7-4-006
The system SHALL auto-approve an order WHEN the locale is US and the total price is below `500`, or the locale is Japan and the total price is below `50000`. GIVEN the total equals or exceeds the threshold (`500` for US, `50000` for Japan), or the locale is neither US nor Japan, THEN the system SHALL NOT auto-approve, SHALL send no approval and SHALL leave the order waiting for an administrator. The system SHALL compare the total with the threshold without any currency conversion.

#### Scenario: US below limit
ID: SWHJ9-R-3070.02
- **GIVEN** an order with US locale and total price 499.99
- **WHEN** the order is checked for auto-approval
- **THEN** the order is auto-approved

#### Scenario: US at limit
ID: SWHJ9-R-3070.03
- **GIVEN** an order with US locale and total price 500
- **WHEN** the order is checked
- **THEN** no approval is sent and the order waits for an administrator

#### Scenario: Japan below limit
ID: SWHJ9-R-3070.04
- **GIVEN** an order with Japan locale and total price 49999
- **WHEN** the order is checked
- **THEN** the order is auto-approved

#### Scenario: Japan at limit
ID: SWHJ9-R-3070.05
- **GIVEN** an order with Japan locale and total price 50000
- **WHEN** the order is checked
- **THEN** no approval is sent and the order waits for an administrator

#### Scenario: Other locale
ID: SWHJ9-R-3070.06
- **GIVEN** an order with another locale and a total price of 1
- **WHEN** the order is checked
- **THEN** no approval is sent and the order waits for an administrator

### Requirement: Add a line item to a purchase order [LDG-L6-3-001]
ID: SWHJ9-R-2522
Recovered from: LDG-L6-3-001
The system SHALL, WHEN a line item is added to a purchase order, include it among the line items of that purchase order.

#### Scenario: Line item added
ID: SWHJ9-R-2522.02
- **GIVEN** a stored purchase order
- **WHEN** a line item is added
- **THEN** the line items of the order include it

### Requirement: Create a purchase order [LDG-L6-3-002]
ID: SWHJ9-R-0882
Recovered from: LDG-L6-3-002
The system SHALL, when a purchase order is created, store the order id taken from the supplied order, the user id, the email id, the order date, the locale and the total price. GIVEN the order date or the locale is missing THEN creation SHALL fail and nothing SHALL be stored.

#### Scenario: Order created
ID: SWHJ9-R-0882.02
- **GIVEN** an order with id PO-1, user, email, date, locale en_US and total 100
- **WHEN** the purchase order is created
- **THEN** reading PO-1 returns those values

#### Scenario: Missing date
ID: SWHJ9-R-0882.03
- **GIVEN** an order without an order date
- **WHEN** the purchase order is created
- **THEN** creation fails and no order is stored

#### Scenario: Missing locale
ID: SWHJ9-R-0882.04
- **GIVEN** an order without a locale
- **WHEN** the purchase order is created
- **THEN** creation fails and no order is stored

### Requirement: Store billing and shipping info separately [LDG-L6-3-003]
ID: SWHJ9-R-3067
Recovered from: LDG-L6-3-003
The system SHALL, when a purchase order is created, store the shipping info, the billing info and the credit card of the order for that purchase order. The system SHALL store billing info and shipping info separately and SHALL return each exactly as stored, never substituting one for the other.

#### Scenario: Different addresses
ID: SWHJ9-R-3067.02
- **GIVEN** a purchase order with billing info A and shipping info B
- **WHEN** the purchase order is created and then read
- **THEN** the billing info returned is A and the shipping info returned is B

#### Scenario: Credit card stored
ID: SWHJ9-R-3067.03
- **GIVEN** a purchase order with a credit card
- **WHEN** the purchase order is created and then read
- **THEN** the credit card of the order is returned

### Requirement: Add line items when an order is created [LDG-L6-3-004]
ID: SWHJ9-R-0883
Recovered from: LDG-L6-3-004
The system SHALL, when a purchase order is created, create one line item with quantity shipped `0` for each line item of the order and add it to the order. GIVEN the lookup of the line item service fails during this step THEN creation SHALL fail with the message `ServiceLocator Ex while persisting PO CMR :` followed by the message of the cause. Other failures SHALL be reported unchanged.

#### Scenario: Line items added
ID: SWHJ9-R-0883.02
- **GIVEN** an order with two line items
- **WHEN** the purchase order is created
- **THEN** the order holds two line items each with quantity shipped 0

#### Scenario: Service lookup fails
ID: SWHJ9-R-0883.03
- **GIVEN** an order whose line item service cannot be found
- **WHEN** the purchase order is created
- **THEN** creation fails with `ServiceLocator Ex while persisting PO CMR :` followed by the cause message

### Requirement: Return the line items of an order [LDG-L6-3-005]
ID: SWHJ9-R-2523
Recovered from: LDG-L6-3-005
The system SHALL, when the line items of an order are requested, return one line item data object for each line item of the order. WHEN the order has no line item collection at all, the system SHALL return no list.

#### Scenario: Order with line items
ID: SWHJ9-R-2523.02
- **GIVEN** an order with three line items
- **WHEN** its line items are requested
- **THEN** a list of three line item data objects is returned, one per line item

#### Scenario: Order without a line item collection
ID: SWHJ9-R-2523.03
- **GIVEN** an order that has no line item collection
- **WHEN** its line items are requested
- **THEN** no list is returned

### Requirement: Return a purchase order with its own shipping info [LDG-L6-3-006]
ID: SWHJ9-R-0884
Recovered from: LDG-L6-3-006
The system SHALL return a purchase order with its id, user, email, date, locale, total, billing info, its own stored shipping info kept separate from the billing info, its credit card and all its line items as data objects. GIVEN the line items, contact info or credit card are missing WHEN the data is requested THEN the request SHALL fail with an error.

#### Scenario: Different shipping and billing
ID: SWHJ9-R-0884.02
- **GIVEN** an order with billing address A and shipping address B
- **WHEN** the order data is requested
- **THEN** billing info is A and shipping info is B

#### Scenario: Missing credit card
ID: SWHJ9-R-0884.03
- **GIVEN** an order without a credit card
- **WHEN** the order data is requested
- **THEN** the request fails with an error
