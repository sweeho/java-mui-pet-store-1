## ADDED Requirements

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

### Requirement: Record shipped items from an invoice [LDG-L4-2-005]
ID: SWHJ9-R-2499
Recovered from: LDG-L4-2-005
The system SHALL parse the invoice, find the purchase order by its order id and record the shipped line items, failing with a clear error if the order is not found. WHEN all order items are shipped THEN the system SHALL set the order status to `COMPLETED` and return the order id. WHEN only some of the items are shipped THEN the system SHALL leave the order status unchanged and return no order id.

#### Scenario: All items shipped
ID: SWHJ9-R-2499.02
- **GIVEN** an order whose items are all covered by the shipped quantities of an invoice
- **WHEN** the invoice is processed
- **THEN** the shipped line items are recorded, the order status becomes `COMPLETED` and the order id is returned

#### Scenario: Only some items shipped
ID: SWHJ9-R-2499.03
- **GIVEN** an order with a status and an invoice that ships only some of its items
- **WHEN** the invoice is processed
- **THEN** the shipped line items are recorded, the order status stays as it was and no order id is returned

#### Scenario: Order not found
ID: SWHJ9-R-2499.04
- **GIVEN** an invoice whose order id matches no purchase order
- **WHEN** the invoice is processed
- **THEN** processing fails with a clear error saying the order was not found and nothing is recorded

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

### Requirement: SHALL [LDG-L4-6-012]
ID: SWHJ9-R-0874
Recovered from: LDG-L4-6-012
The system SHALL, WHEN an order approval is created, create it empty with an empty order list.

#### Scenario: LDG-L4-6-012 holds
ID: SWHJ9-R-0874.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** an order approval is created, create it empty with an empty order list
- **THEN** The system SHALL, WHEN an order approval is created, create it empty with an empty order list.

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

### Requirement: Execute it all or nothing within a transaction [LDG-L0-11-017]
ID: SWHJ9-R-2395
Recovered from: LDG-L0-11-017
GIVEN a message is delivered to the order, approval, invoice or mail handlers, WHEN the message handler runs, THEN the system SHALL execute it all or nothing within a transaction.

#### Scenario: LDG-L0-11-017 holds
ID: SWHJ9-R-2395.01
- **GIVEN** a message is delivered to the order, approval, invoice or mail handlers,
- **WHEN** the message handler runs,
- **THEN** the system SHALL execute it all or nothing within a transaction.

### Requirement: Execute it all or nothing within a transaction [LDG-L0-11-025]
ID: SWHJ9-R-2396
Recovered from: LDG-L0-11-025
GIVEN a message is delivered to the order approval handler, invoice handler or the three mail handlers, WHEN the message handler runs, THEN the system SHALL execute it all or nothing within a transaction.

#### Scenario: LDG-L0-11-025 holds
ID: SWHJ9-R-2396.01
- **GIVEN** a message is delivered to the order approval handler, invoice handler or the three mail handlers,
- **WHEN** the message handler runs,
- **THEN** the system SHALL execute it all or nothing within a transaction.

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

### Requirement: Serialise a changed order to an Order element containing [LDG-L3-8-011]
ID: SWHJ9-R-2495
Recovered from: LDG-L3-8-011
The system SHALL serialise a changed order to an `Order` element containing `OrderId` then `OrderStatus` children; the document form SHALL append it as root.

#### Scenario: LDG-L3-8-011 holds
ID: SWHJ9-R-2495.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL serialise a changed order to an `Order` element containing `OrderId` then `OrderStatus` children; the document form SHALL append it as root.

### Requirement: Restrict line item access to administrators [LDG-L0-72-015]
ID: SWHJ9-R-2415
Recovered from: LDG-L0-72-015
The system SHALL allow only authenticated users with the role administrator to read or change the line items of an order through the system's interface. The system SHALL refuse any other caller, including a caller that is not authenticated or has another role, and SHALL record the refused attempt.

#### Scenario: Administrator reads line items
ID: SWHJ9-R-2415.05
- **GIVEN** a user is authenticated with the role administrator and an order has line items
- **WHEN** the user requests the line items of that order
- **THEN** the system returns the line items of the order

#### Scenario: Administrator changes a line item
ID: SWHJ9-R-2415.06
- **GIVEN** a user is authenticated with the role administrator and an order has a line item
- **WHEN** the user changes that line item
- **THEN** the system stores the change

#### Scenario: Authenticated user without the role is refused
ID: SWHJ9-R-2415.07
- **GIVEN** a user is authenticated with a role other than administrator
- **WHEN** the user requests or changes the line items of an order
- **THEN** the system refuses the request, changes nothing and records the attempt

#### Scenario: Unauthenticated caller is refused
ID: SWHJ9-R-2415.08
- **GIVEN** a caller is not authenticated
- **WHEN** the caller requests or changes the line items of an order
- **THEN** the system refuses the request, changes nothing and records the attempt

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

### Requirement: Use status COMPLETED for completed orders [LDG-L0-73-016]
ID: SWHJ9-R-2430
Recovered from: LDG-L0-73-016
The system SHALL use status `COMPLETED` for completed orders.

#### Scenario: LDG-L0-73-016 holds
ID: SWHJ9-R-2430.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL use status `COMPLETED` for completed orders.

### Requirement: SHALL [LDG-L0-75-003]
ID: SWHJ9-R-2441
Recovered from: LDG-L0-75-003
The system SHALL, when finding orders by status with a status string, return the distinct Manager records whose status equals the supplied string.

#### Scenario: LDG-L0-75-003 holds
ID: SWHJ9-R-2441.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when finding orders by status with a status string, return the distinct Manager records whose status equals the supplied string.

### Requirement: Restrict order status and removal to administrators and order processing [LDG-L0-75-006]
ID: SWHJ9-R-3061
Recovered from: LDG-L0-75-006
The system SHALL allow only an authenticated user with the role administrator, or the system's own order processing, to read or change the status of an order or to remove an order. The system SHALL refuse a call from anyone else and SHALL log the refused call.

#### Scenario: Administrator changes an order status
ID: SWHJ9-R-3061.05
- **GIVEN** a user is authenticated with the role administrator and an order is PENDING
- **WHEN** the user sets the status of the order to a permitted status
- **THEN** the system stores the new status

#### Scenario: Administrator reads an order status
ID: SWHJ9-R-3061.06
- **GIVEN** a user is authenticated with the role administrator and an order exists
- **WHEN** the user requests the status of the order
- **THEN** the system returns the status stored for that order

#### Scenario: Administrator removes an order
ID: SWHJ9-R-3061.07
- **GIVEN** a user is authenticated with the role administrator and an order exists
- **WHEN** the user removes the order
- **THEN** the system deletes that order's status record and leaves the records of other orders unchanged

#### Scenario: Order processing changes a status
ID: SWHJ9-R-3061.08
- **GIVEN** the system's own order processing handles an incoming order message
- **WHEN** it reads or changes the status of an order
- **THEN** the system performs the operation without requiring a user

#### Scenario: Other caller is refused and logged
ID: SWHJ9-R-3061.09
- **GIVEN** a caller is not an administrator and is not the system's own order processing
- **WHEN** the caller reads or changes the status of an order or removes an order
- **THEN** the system refuses the call, changes nothing and logs the refused call

### Requirement: SHALL [LDG-L0-101-003]
ID: SWHJ9-R-2389
Recovered from: LDG-L0-101-003
The system SHALL, when an attribute is requested, return the value stored under the key, or null if none exists.

#### Scenario: LDG-L0-101-003 holds
ID: SWHJ9-R-2389.01
- **GIVEN** the order-processing capability is in operation
- **WHEN** the situation the requirement describes arises
- **THEN** the behaviour holds: The system SHALL, when an attribute is requested, return the value stored under the key, or null if none exists.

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

### Requirement: Apply order status updates with supplier purchase order and notification [LDG-L7-3-006]
ID: SWHJ9-R-0888
Recovered from: LDG-L7-3-006
The system SHALL, WHEN an updated order status is `APPROVED`, find the purchase order by order id, build the supplier purchase order XML and add it to the supplier purchase order list. GIVEN the purchase order is not found THEN the update SHALL fail. WHEN the new status is an allowed status other than `APPROVED` (for example `DENIED`) and the current status is `PENDING`, the system SHALL update the status, add the order to the mail list and build no supplier purchase order; it SHALL refuse a new status that is not one of the allowed order statuses. After all orders, the system SHALL produce the XML of the mail approvals list, even if it is empty, and return it with the supplier purchase order list. A status change SHALL take effect only if its supplier purchase order (for approved orders) and its customer notification are both produced successfully; otherwise the status SHALL stay as it was and the failure SHALL be reported.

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

#### Scenario: Supplier purchase order fails
ID: SWHJ9-R-0888.08
- **GIVEN** a PENDING order with a stored purchase order whose supplier purchase order cannot be produced
- **WHEN** its status is updated to APPROVED
- **THEN** the status stays PENDING and the failure is reported

#### Scenario: No orders
ID: SWHJ9-R-0888.06
- **GIVEN** an update with no orders
- **WHEN** it is processed
- **THEN** an empty mail XML and an empty supplier list are returned

#### Scenario: Unknown new status is refused
ID: SWHJ9-R-0888.07
- **GIVEN** an order with current status `PENDING` and a changed order carrying the status `FOO`
- **WHEN** the order approval is processed
- **THEN** the status is not updated to `FOO` and the failure is reported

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

### Requirement: Create shipped line items when a purchase order is created [LDG-L6-3-004]
ID: SWHJ9-R-0883
Recovered from: LDG-L6-3-004
The system SHALL, when a purchase order is created, create one line item with quantity shipped `0` for each line item of the order and add it to the purchase order. IF a line item cannot be created, THEN the system SHALL NOT create the purchase order, SHALL save nothing, and SHALL show an error that says the order could not be created. The cause of the failure SHALL be written to the application log and SHALL NOT be shown in the error.

#### Scenario: One line item per order line item
ID: SWHJ9-R-0883.04
- **GIVEN** an order with three line items
- **WHEN** a purchase order is created for it
- **THEN** the purchase order holds three line items, each with quantity shipped `0`, one for each line item of the order

#### Scenario: Line item cannot be created
ID: SWHJ9-R-0883.05
- **GIVEN** an order with two line items of which the second cannot be created
- **WHEN** a purchase order is created for it
- **THEN** no purchase order and no line item is saved, the error says that the order could not be created, and the cause is written to the application log

#### Scenario: Order without line items
ID: SWHJ9-R-0883.06
- **GIVEN** an order with no line items
- **WHEN** a purchase order is created for it
- **THEN** the purchase order is created with no line items

### Requirement: Return one line item per order line item [LDG-L6-3-005]
ID: SWHJ9-R-2523
Recovered from: LDG-L6-3-005
The system SHALL, when the line items of an order are requested, return one line item data object for each line item of the order. WHEN the order has no line items, the system SHALL return an empty list and never a missing value.

#### Scenario: Order with line items
ID: SWHJ9-R-2523.02
- **GIVEN** an order with three line items
- **WHEN** its line items are requested
- **THEN** a list of three line item data objects is returned, one per line item

#### Scenario: Order without line items
ID: SWHJ9-R-2523.05
- **GIVEN** an order that has no line items at all
- **WHEN** its line items are requested
- **THEN** an empty list is returned, not a missing value

### Requirement: Return a purchase order with separate shipping and billing info [LDG-L6-3-006]
ID: SWHJ9-R-0884
Recovered from: LDG-L6-3-006
The system SHALL return a purchase order with its id, user, email, date, locale, total, billing info, its own stored shipping info kept separate from the billing info, its credit card and all its line items as data objects. GIVEN the contact info or credit card are missing WHEN the data is requested THEN the request SHALL fail with an error. GIVEN the order has no line items WHEN the data is requested THEN the system SHALL return an empty list of line items and SHALL NOT fail.

#### Scenario: Different shipping and billing
ID: SWHJ9-R-0884.02
- **GIVEN** an order with billing address A and shipping address B
- **WHEN** the order data is requested
- **THEN** billing info is A and shipping info is B

#### Scenario: Same address stored twice
ID: SWHJ9-R-0884.05
- **GIVEN** an order whose stored billing info and stored shipping info hold the same address
- **WHEN** the order data is requested
- **THEN** both are returned as stored, each as its own info

#### Scenario: Missing credit card
ID: SWHJ9-R-0884.03
- **GIVEN** an order without a credit card
- **WHEN** the order data is requested
- **THEN** the request fails with an error

#### Scenario: Missing contact info
ID: SWHJ9-R-0884.06
- **GIVEN** an order without contact info
- **WHEN** the order data is requested
- **THEN** the request fails with an error

#### Scenario: Order without line items
ID: SWHJ9-R-0884.04
- **GIVEN** a stored purchase order that has no line items
- **WHEN** its data is requested
- **THEN** the data is returned with an empty list of line items and the request does not fail

#### Scenario: Complete order data
ID: SWHJ9-R-0884.07
- **GIVEN** a stored purchase order with id, user, email, date, locale, total, billing info, shipping info, credit card and two line items
- **WHEN** its data is requested
- **THEN** all of these values are returned, with one line item data object per line item

### Requirement: Return the result of order approval processing [LDG-L7-3-001]
ID: SWHJ9-R-2524
Recovered from: LDG-L7-3-001
The system SHALL, as the result of processing order approvals, provide the XML of the customer mail approvals together with the list of supplier purchase orders built for the approved orders.

#### Scenario: Approvals processed
ID: SWHJ9-R-2524.02
- **GIVEN** order approvals in which some orders are approved and some are denied
- **WHEN** the approvals are processed
- **THEN** the result holds the XML of the customer mail approvals and the list of supplier purchase orders of the approved orders

#### Scenario: No supplier orders
ID: SWHJ9-R-2524.03
- **GIVEN** order approvals in which no order is approved
- **WHEN** the approvals are processed
- **THEN** the result holds the XML of the customer mail approvals and an empty list of supplier purchase orders
