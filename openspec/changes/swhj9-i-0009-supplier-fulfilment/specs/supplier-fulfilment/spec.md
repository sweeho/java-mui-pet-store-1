## ADDED Requirements

### Requirement: read inventory populate XML using root InventoryList, element Inventory (LDG-L0-52-007)
ID: SWHJ9-R-0928
Recovered from: LDG-L0-52-007
The system SHALL read inventory populate XML using root `InventoryList`, element `Inventory`, id path `Inventory/@id` and quantity path `Inventory/@quantity`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0928.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Show the supplier home page after an inventory update [SWHJ9-R-2627]
ID: SWHJ9-R-2627
Recovered from: LDG-L0-53-016
After an inventory update the system SHALL show a page titled `Java Pet Store - Supplier Home Page` (without any leading character) with the heading `Java Pet Store - Supplier Home Page` and the message `Inventory was updated successfully !!!!!`. The page SHALL offer the prompt `To view current inventory, click here :` with a button `Display Inventory` that shows the current inventory, and the prompt `To logout of Pet Store Supplier, click here :` with a button `Logout` that logs the user out.

#### Scenario: Page content
ID: SWHJ9-R-2627.02
- **GIVEN** an inventory update succeeded
- **WHEN** the result page is shown
- **THEN** title and heading are `Java Pet Store - Supplier Home Page` and the message `Inventory was updated successfully !!!!!` is shown

#### Scenario: Display inventory
ID: SWHJ9-R-2627.03
- **GIVEN** the page is shown
- **WHEN** the user clicks `Display Inventory`
- **THEN** the current inventory is shown

#### Scenario: Logout
ID: SWHJ9-R-2627.04
- **GIVEN** the page is shown
- **WHEN** the user clicks `Logout`
- **THEN** the user is logged out

### Requirement: display the supplier home page titled and headed Java (LDG-L0-54-002)
ID: SWHJ9-R-2628
Recovered from: LDG-L0-54-002
The system SHALL display the supplier home page titled and headed `Java Pet Store - Supplier Home Page`, explaining that the application enables updating inventory items, filling items marked `Back Ordered`.

#### Scenario: Surface displayed and used
ID: SWHJ9-R-2628.01
- **GIVEN** the user opens this page
- **WHEN** the page is displayed and its controls are used
- **THEN** the title, text, fields and controls stated above are shown, and each control behaves as stated

### Requirement: Offer inventory display and logout buttons [SWHJ9-R-2629]
ID: SWHJ9-R-2629
Recovered from: LDG-L0-54-003
The system SHALL offer a button `Display Inventory` with the prompt `To view current inventory, click here :` that shows the current inventory, and a button `Logout` with the prompt `To logout of Pet Store Supplier, click here :` that logs the user out.

#### Scenario: Display inventory button
ID: SWHJ9-R-2629.02
- **GIVEN** the supplier home page is shown
- **WHEN** the user clicks `Display Inventory`
- **THEN** the current inventory is shown

#### Scenario: Logout button
ID: SWHJ9-R-2629.03
- **GIVEN** the supplier home page is shown
- **WHEN** the user clicks `Logout`
- **THEN** the user is logged out

### Requirement: Data operations are all-or-nothing [SWHJ9-R-2634]
ID: SWHJ9-R-2634
Recovered from: LDG-L0-55-009
Every operation of the supplier fulfilment that reads or changes data, and the handling of each incoming supplier order message, SHALL run as one all-or-nothing unit of work: when it fails none of its changes remain, and when its caller already works inside a unit of work it SHALL take part in that one instead of starting another.

#### Scenario: Operation fails midway
ID: SWHJ9-R-2634.02
- **GIVEN** an operation that changes two records and fails after the first
- **WHEN** it ends
- **THEN** neither record is changed

#### Scenario: Called inside a unit of work
ID: SWHJ9-R-2634.03
- **GIVEN** a caller that already works in a unit of work and calls the operation
- **WHEN** the caller's unit of work is rolled back
- **THEN** the changes of the operation are rolled back too

#### Scenario: Message handling fails
ID: SWHJ9-R-2634.04
- **GIVEN** a supplier order message whose handling fails after some changes
- **WHEN** handling ends
- **THEN** none of its changes remain

### Requirement: Find order ids by status [SWHJ9-R-2653]
ID: SWHJ9-R-2653
Recovered from: LDG-L0-56-012
WHEN orders are looked up by a status text, the system SHALL return the order id of every order whose status equals that text, each id listed once.

#### Scenario: Matching orders
ID: SWHJ9-R-2653.02
- **GIVEN** orders O1 and O2 with status `PENDING` and O3 with status `COMPLETED`
- **WHEN** order ids are looked up for `PENDING`
- **THEN** O1 and O2 are returned, each once

#### Scenario: No match
ID: SWHJ9-R-2653.03
- **GIVEN** no order has status `APPROVED`
- **WHEN** order ids are looked up for `APPROVED`
- **THEN** the result is empty

### Requirement: Store a changed inventory quantity [SWHJ9-R-2669]
ID: SWHJ9-R-2669
Recovered from: LDG-L0-57-019
WHEN the quantity of an inventory item is changed, the system SHALL store the new quantity for that item id.

#### Scenario: Quantity changed
ID: SWHJ9-R-2669.02
- **GIVEN** item `EST-1` with quantity 10
- **WHEN** its quantity is changed to 7
- **THEN** the stored quantity of `EST-1` is 7 and other items are unchanged

### Requirement: Load the quantity of an inventory item [SWHJ9-R-2670]
ID: SWHJ9-R-2670
Recovered from: LDG-L0-57-020
WHEN an inventory item is loaded, the system SHALL return the stored quantity for its item id.

#### Scenario: Load quantity
ID: SWHJ9-R-2670.02
- **GIVEN** item `EST-1` stored with quantity 10
- **WHEN** the item is loaded
- **THEN** its quantity is 10

### Requirement: Remove an inventory item [SWHJ9-R-2671]
ID: SWHJ9-R-2671
Recovered from: LDG-L0-57-021
WHEN an inventory item is removed, the system SHALL delete the stock record of that item id and no other.

#### Scenario: Remove item
ID: SWHJ9-R-2671.02
- **GIVEN** items `EST-1` and `EST-2` exist
- **WHEN** `EST-1` is removed
- **THEN** `EST-1` no longer exists and `EST-2` is unchanged

### Requirement: Create an inventory item [SWHJ9-R-2672]
ID: SWHJ9-R-2672
Recovered from: LDG-L0-57-022
WHEN an inventory item is created, the system SHALL store its item id and quantity.

#### Scenario: Create item
ID: SWHJ9-R-2672.02
- **GIVEN** no item `EST-30`
- **WHEN** it is created with quantity 50
- **THEN** `EST-30` exists with quantity 50

### Requirement: Find an inventory item by item id [SWHJ9-R-2673]
ID: SWHJ9-R-2673
Recovered from: LDG-L0-57-024
WHEN an inventory item is looked up by its item id, the system SHALL return that item if it exists.

#### Scenario: Item exists
ID: SWHJ9-R-2673.02
- **GIVEN** item `EST-1` exists
- **WHEN** it is looked up by `EST-1`
- **THEN** the item is returned

#### Scenario: Item missing
ID: SWHJ9-R-2673.03
- **GIVEN** no item `EST-99`
- **WHEN** it is looked up by `EST-99`
- **THEN** no item is returned and the caller is told it was not found

### Requirement: give an order that is placed but not yet (LDG-L0-83-005)
ID: SWHJ9-R-2680
Recovered from: LDG-L0-83-005
The system SHALL give an order that is placed but not yet approved the status `PENDING`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2680.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Give a completed supplier order the status COMPLETED [SWHJ9-R-2683]
ID: SWHJ9-R-2683
Recovered from: LDG-L0-83-008
The system SHALL give a completed order the status `COMPLETED`. The supplier order lifecycle SHALL be `PENDING` to `COMPLETED`.

#### Scenario: Supplier order is completed
ID: SWHJ9-R-2683.02
- **GIVEN** a supplier order with status `PENDING` whose lines are all shipped
- **WHEN** the order is completed
- **THEN** its status becomes `COMPLETED`

#### Scenario: Other status is refused
ID: SWHJ9-R-2683.03
- **GIVEN** a supplier order with status `PENDING`
- **WHEN** its status is set to a value other than `PENDING` or `COMPLETED`
- **THEN** the change is refused and the order keeps status `PENDING`

### Requirement: Store supplier orders with date and status [SWHJ9-R-0942]
ID: SWHJ9-R-0942
Recovered from: LDG-L0-84-001
The system SHALL store each supplier order under a unique text order id together with its order date and order status. Operations on supplier order, contact info, address and line item data SHALL be carried out with the identity of the caller.

#### Scenario: Store and read an order
ID: SWHJ9-R-0942.02
- **GIVEN** no order PO-1 exists
- **WHEN** an order PO-1 with a date and status PENDING is stored and read
- **THEN** the id, date and status are returned as stored

#### Scenario: Operation runs as the caller
ID: SWHJ9-R-0942.03
- **GIVEN** a caller with a given identity
- **WHEN** it reads a supplier order
- **THEN** access is judged for that caller's identity and not for a different one

### Requirement: Find supplier orders by status [SWHJ9-R-2686]
ID: SWHJ9-R-2686
Recovered from: LDG-L0-84-003
WHEN supplier orders are looked up by a status text, the system SHALL return the supplier orders whose status equals that text, each order once.

#### Scenario: Matching orders
ID: SWHJ9-R-2686.02
- **GIVEN** orders O1 and O2 with status `PENDING` and O3 with status `COMPLETED`
- **WHEN** orders are looked up for `PENDING`
- **THEN** O1 and O2 are returned, each once

#### Scenario: No match
ID: SWHJ9-R-2686.03
- **GIVEN** no order has status `DENIED`
- **WHEN** orders are looked up for `DENIED`
- **THEN** the result is empty

### Requirement: Store contact info with its address [SWHJ9-R-0943]
ID: SWHJ9-R-0943
Recovered from: LDG-L0-84-004
The system SHALL store contact info with telephone, family name, email and given name, linked to one address.

#### Scenario: Store and read contact info
ID: SWHJ9-R-0943.02
- **GIVEN** an address exists
- **WHEN** contact info with telephone, family name, email, given name and that address is stored
- **THEN** reading it returns all those values and its address

### Requirement: Store an address [SWHJ9-R-2687]
ID: SWHJ9-R-2687
Recovered from: LDG-L0-84-005
The system SHALL store an address with zip code, first street name, second street name, state, city and country.

#### Scenario: Store full address
ID: SWHJ9-R-2687.02
- **GIVEN** an address with all six values
- **WHEN** it is stored and loaded
- **THEN** all six values come back unchanged

### Requirement: Delete contact info with its supplier order [SWHJ9-R-2689]
ID: SWHJ9-R-2689
Recovered from: LDG-L0-84-007
The system SHALL give each supplier order exactly one contact info, and WHEN a supplier order is deleted THEN the system SHALL delete its contact info as well.

#### Scenario: Order deleted with its contact
ID: SWHJ9-R-2689.02
- **GIVEN** a supplier order with a contact info
- **WHEN** the supplier order is deleted
- **THEN** the contact info of that order no longer exists

#### Scenario: Other orders unaffected
ID: SWHJ9-R-2689.03
- **GIVEN** two supplier orders, each with its own contact info
- **WHEN** one order is deleted
- **THEN** the contact info of the other order is still stored

### Requirement: Contact info owns one address [SWHJ9-R-0944]
ID: SWHJ9-R-0944
Recovered from: LDG-L0-84-008
The system SHALL relate each contact info to exactly one address, and WHEN the contact info is deleted THEN the system SHALL delete its address as well.

#### Scenario: Address deleted with contact
ID: SWHJ9-R-0944.02
- **GIVEN** a contact info with an address
- **WHEN** the contact info is deleted
- **THEN** the address no longer exists

#### Scenario: Contact reads its address
ID: SWHJ9-R-0944.03
- **GIVEN** a contact info with an address
- **WHEN** its address is read
- **THEN** that one address is returned

### Requirement: Supplier order owns its line items [SWHJ9-R-0945]
ID: SWHJ9-R-0945
Recovered from: LDG-L0-84-009
The system SHALL relate each supplier order to many line items, and WHEN the order is deleted THEN the system SHALL delete its line items as well. A line item need not know the order it belongs to.

#### Scenario: Line items deleted with order
ID: SWHJ9-R-0945.02
- **GIVEN** an order with three line items
- **WHEN** the order is deleted
- **THEN** none of the three line items exists any more

#### Scenario: Order lists its line items
ID: SWHJ9-R-0945.03
- **GIVEN** an order with three line items
- **WHEN** its line items are requested
- **THEN** all three are returned

### Requirement: Restrict supplier order data to administrators [SWHJ9-R-0165]
ID: SWHJ9-R-0165
Recovered from: LDG-L0-84-010
The system SHALL allow access to supplier order, contact info, address and line item data only to a signed-in user with the role `administrator`. The system SHALL refuse every other caller, including a caller who is not signed in and a signed-in user without that role, and SHALL NOT read or change any of that data for a refused caller.

#### Scenario: Administrator reads supplier order data
ID: SWHJ9-R-0165.04
- **GIVEN** a user is signed in with the role `administrator` and a supplier order exists
- **WHEN** the user requests the supplier order with its contact info, address and line items
- **THEN** the system returns the supplier order data

#### Scenario: Administrator changes supplier order data
ID: SWHJ9-R-0165.05
- **GIVEN** a user is signed in with the role `administrator` and a supplier order exists
- **WHEN** the user changes the contact info of that order
- **THEN** the system stores the change

#### Scenario: Signed-in user without the role is refused
ID: SWHJ9-R-0165.06
- **GIVEN** a user is signed in without the role `administrator`
- **WHEN** the user requests supplier order, contact info, address or line item data
- **THEN** the system refuses the request and returns no data

#### Scenario: Caller who is not signed in is refused
ID: SWHJ9-R-0165.07
- **GIVEN** a caller is not signed in
- **WHEN** the caller tries to change supplier order, contact info, address or line item data
- **THEN** the system refuses the request and the stored data stays unchanged

### Requirement: Run each data operation as all-or-nothing [SWHJ9-R-0946]
ID: SWHJ9-R-0946
Recovered from: LDG-L0-85-005
Every operation that reads or changes supplier order, contact info, address, line item or inventory data SHALL run as one all-or-nothing unit of work: when the operation fails, none of its changes remain, and when its caller already works inside a unit of work the operation SHALL take part in that one instead of starting another.

#### Scenario: Failure leaves no partial change
ID: SWHJ9-R-0946.02
- **GIVEN** an operation that changes several records of one supplier order
- **WHEN** it fails after changing the first record
- **THEN** none of its changes are stored

#### Scenario: Operation joins the caller's work
ID: SWHJ9-R-0946.03
- **GIVEN** a caller that has started its own unit of work and then calls such an operation
- **WHEN** the caller's unit of work is undone
- **THEN** the changes of the operation are undone with it

#### Scenario: Read inside a unit of work
ID: SWHJ9-R-0946.04
- **GIVEN** a supplier order exists
- **WHEN** its data is read
- **THEN** the read returns a consistent view of the order and its related contact info and line items

### Requirement: Refuse an inventory reduction larger than the stock [SWHJ9-R-2748]
ID: SWHJ9-R-2748
Recovered from: LDG-L1-6-019
WHEN the inventory of an item is reduced by a given amount, the system SHALL set the stock quantity of that item to the current quantity minus the amount. IF the amount is larger than the quantity on hand, THEN the system SHALL refuse the reduction and leave the stock quantity unchanged.

#### Scenario: Reduction within stock
ID: SWHJ9-R-2748.02
- **GIVEN** an item has a stock quantity of 10
- **WHEN** the inventory is reduced by 4
- **THEN** the stock quantity of the item is 6

#### Scenario: Reduction to exactly zero
ID: SWHJ9-R-2748.03
- **GIVEN** an item has a stock quantity of 10
- **WHEN** the inventory is reduced by 10
- **THEN** the stock quantity of the item is 0

#### Scenario: Reduction larger than stock
ID: SWHJ9-R-2748.04
- **GIVEN** an item has a stock quantity of 10
- **WHEN** the inventory is reduced by 11
- **THEN** the reduction is refused and the stock quantity of the item is still 10

### Requirement: Report whether inventory has been loaded [SWHJ9-R-2751]
ID: SWHJ9-R-2751
Recovered from: LDG-L1-6-023
WHEN the system is asked whether the inventory has been populated, it SHALL answer false if there are no inventory items and true if there is at least one. IF the check itself fails for any reason, THEN the system SHALL answer false and not report the failure to the caller.

#### Scenario: Inventory present
ID: SWHJ9-R-2751.02
- **GIVEN** at least one inventory item exists
- **WHEN** the populated check is run
- **THEN** the answer is true

#### Scenario: No inventory
ID: SWHJ9-R-2751.03
- **GIVEN** no inventory item exists
- **WHEN** the populated check is run
- **THEN** the answer is false

#### Scenario: Check fails
ID: SWHJ9-R-2751.04
- **GIVEN** the inventory cannot be read because of an error
- **WHEN** the populated check is run
- **THEN** the answer is false and no error is reported to the caller

### Requirement: WHEN the value is not null and parses as (LDG-L1-7-003)
ID: SWHJ9-R-2755
Recovered from: LDG-L1-7-003
The system SHALL, WHEN the value is not null and parses as an integer, return that integer. GIVEN the value is null or not a number THEN the system SHALL return the default int and ignore the NumberFormatException.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2755.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Add shipped quantities without exceeding the order [SWHJ9-R-0950]
ID: SWHJ9-R-0950
Recovered from: LDG-L1-8-006
WHEN an invoice is processed and a line item's item id is among the shipped items, the system SHALL add the shipped quantity of that item to the quantity shipped of the line, cumulatively over successive invoices. The system SHALL NOT let the quantity shipped of a line exceed the ordered quantity: an over-shipment is rejected or flagged for review, and an order is complete only when every line is shipped exactly as ordered.

#### Scenario: Shipments accumulate
ID: SWHJ9-R-0950.02
- **GIVEN** a line ordered with quantity 10 and quantity shipped 0
- **WHEN** shipments of 3 and then 4 are processed for its item
- **THEN** the quantity shipped of the line is 7

#### Scenario: Shipped never exceeds ordered
ID: SWHJ9-R-0950.03
- **GIVEN** a line ordered with quantity 10 and quantity shipped 8
- **WHEN** a shipment of 5 is processed for its item
- **THEN** the quantity shipped of the line is not greater than 10

#### Scenario: Unmatched line unchanged
ID: SWHJ9-R-0950.04
- **GIVEN** a line whose item id is not among the shipped items
- **WHEN** an invoice is processed
- **THEN** its quantity shipped is unchanged

### Requirement: Report order completeness and refuse over-shipment [SWHJ9-R-0951]
ID: SWHJ9-R-0951
Recovered from: LDG-L1-8-007
The system SHALL report an order as not complete (false) WHEN any line item has a quantity different from its quantity shipped, and as completely fulfilled (true) WHEN the order has at least one line item and all line items have a quantity equal to their quantity shipped; an order with no line items is reported as false. The system SHALL NOT let the shipped quantity of a line exceed the ordered quantity; an over-shipment is rejected or flagged for review, and an order is complete only when every line is shipped exactly as ordered.

#### Scenario: Partly shipped order
ID: SWHJ9-R-0951.02
- **GIVEN** an order with a line of quantity 10 and quantity shipped 6
- **WHEN** completeness is reported
- **THEN** the report is false

#### Scenario: Fully shipped order
ID: SWHJ9-R-0951.03
- **GIVEN** an order whose every line has quantity equal to quantity shipped
- **WHEN** completeness is reported
- **THEN** the report is true

#### Scenario: Order with no line items
ID: SWHJ9-R-0951.05
- **GIVEN** a supplier order that has no line items
- **WHEN** the completeness of the order is requested
- **THEN** the system reports false and the order is not marked COMPLETED

#### Scenario: Over-shipment is not accepted as complete
ID: SWHJ9-R-0951.06
- **GIVEN** an order with a line of quantity 10 and quantity shipped 6
- **WHEN** a shipment of 5 more for that line is recorded
- **THEN** the line does not end with a shipped quantity of 11 counted as fulfilled and the order is not reported as complete

### Requirement: Report failure to retrieve inventory [SWHJ9-R-0952]
ID: SWHJ9-R-0952
Recovered from: LDG-L2-4-011
The system SHALL return all inventory items when inventory is retrieved. WHEN retrieving inventory fails, THEN the system SHALL report an error to the caller and log it, so that a failure is distinguishable from an inventory that is genuinely empty.

#### Scenario: Inventory returned
ID: SWHJ9-R-0952.02
- **GIVEN** three inventory items exist
- **WHEN** inventory is retrieved
- **THEN** all three are returned

#### Scenario: Empty inventory
ID: SWHJ9-R-0952.03
- **GIVEN** no inventory items exist
- **WHEN** inventory is retrieved
- **THEN** an empty result is returned and no error is reported

#### Scenario: Retrieval fails
ID: SWHJ9-R-0952.04
- **GIVEN** the inventory store cannot be reached
- **WHEN** inventory is retrieved
- **THEN** the caller receives an error and the failure is logged

### Requirement: Create inventory replacing any existing entry [SWHJ9-R-0953]
ID: SWHJ9-R-0953
Recovered from: LDG-L2-4-012
WHEN inventory is created for an item id with a quantity, the system SHALL first remove any existing inventory for that item id, ignoring any failure of that removal, and then create the inventory with the given id and quantity. WHEN any step fails, THEN the system SHALL report an inventory population error whose message is `Could not create: <message>`, where <message> is the message of the cause.

#### Scenario: Create new inventory
ID: SWHJ9-R-0953.02
- **GIVEN** no inventory for EST-1
- **WHEN** inventory EST-1 with quantity 50 is created
- **THEN** EST-1 has quantity 50

#### Scenario: Replace existing inventory
ID: SWHJ9-R-0953.03
- **GIVEN** inventory EST-1 with quantity 50
- **WHEN** inventory EST-1 with quantity 70 is created
- **THEN** EST-1 has quantity 70 and exists once

#### Scenario: Creation fails
ID: SWHJ9-R-0953.04
- **GIVEN** the store refuses the creation with message 'disk full'
- **WHEN** inventory is created
- **THEN** an error with message 'Could not create: disk full' is reported

### Requirement: Update the status of a supplier order [SWHJ9-R-2763]
ID: SWHJ9-R-2763
Recovered from: LDG-L2-7-004
WHEN a status update is requested for a supplier order id, the system SHALL set the status of that supplier order to the given status, which MUST be PENDING or COMPLETED. The system SHALL refuse any other status and the order SHALL keep its status. IF no supplier order with that id exists, THEN the system SHALL report the not-found error to the caller.

#### Scenario: Set status to COMPLETED
ID: SWHJ9-R-2763.04
- **GIVEN** a supplier order exists with status PENDING
- **WHEN** a status update to COMPLETED is requested for its order id
- **THEN** the status of that supplier order is COMPLETED

#### Scenario: Set status to PENDING
ID: SWHJ9-R-2763.05
- **GIVEN** a supplier order exists with status COMPLETED
- **WHEN** a status update to PENDING is requested for its order id
- **THEN** the status of that supplier order is PENDING

#### Scenario: Refuse an unknown status
ID: SWHJ9-R-2763.06
- **GIVEN** a supplier order exists with status PENDING
- **WHEN** a status update to SHIPPED is requested for its order id
- **THEN** the request is refused and the order keeps the status PENDING

#### Scenario: Order not found on update
ID: SWHJ9-R-2763.07
- **GIVEN** no supplier order exists with the given order id
- **WHEN** a status update is requested for that order id
- **THEN** the caller receives the not-found error and no order is changed

### Requirement: Return the status of a supplier order [SWHJ9-R-2764]
ID: SWHJ9-R-2764
Recovered from: LDG-L2-7-005
WHEN the status of a supplier order is requested by order id, the system SHALL return the status stored for that order, which is PENDING or COMPLETED. IF no supplier order with that id exists, THEN the system SHALL report the not-found error to the caller.

#### Scenario: Status of a pending order
ID: SWHJ9-R-2764.04
- **GIVEN** a supplier order exists with status PENDING
- **WHEN** its status is requested by order id
- **THEN** the system returns PENDING

#### Scenario: Status of a completed order
ID: SWHJ9-R-2764.05
- **GIVEN** a supplier order exists with status COMPLETED
- **WHEN** its status is requested by order id
- **THEN** the system returns COMPLETED

#### Scenario: Order not found on status request
ID: SWHJ9-R-2764.06
- **GIVEN** no supplier order exists with the given order id
- **WHEN** the status is requested for that order id
- **THEN** the caller receives the not-found error

### Requirement: Show the inventory update page [SWHJ9-R-0958]
ID: SWHJ9-R-0958
Recovered from: LDG-L3-3-001
The system SHALL display the inventory update page titled `Update Inventory` with the heading `Inventory Update Page` and the instruction text `The existing inventory of all items is displayed below. Please enter the new quantity, check the adjacent box and, when all updates are done, click "submit" button`. GIVEN the user is in the role `administrator`, THEN the page SHALL offer a form that submits the inventory update request. GIVEN the user is not in the role `administrator`, THEN the page SHALL show a message saying that the user is not authorised to update the inventory.

#### Scenario: Administrator sees the update form
ID: SWHJ9-R-0958.02
- **GIVEN** a user in the role administrator
- **WHEN** the inventory update page is opened
- **THEN** the title, heading and instruction text are shown and a form that submits the update is offered

#### Scenario: Other user told they may not update inventory
ID: SWHJ9-R-0958.03
- **GIVEN** a user not in the role administrator
- **WHEN** the inventory update page is opened
- **THEN** a message says the user is not authorised to update the inventory, and it does not speak of orders

### Requirement: List inventory for updating [SWHJ9-R-0959]
ID: SWHJ9-R-0959
Recovered from: LDG-L3-3-002
GIVEN inventory items exist, THEN the system SHALL display a table with the column headers `Item Id`, `Existing Quantity`, `New Quantity` and `Update`, and for each item a row with the item id, the existing quantity, a text input six characters wide for the new quantity, and a checkbox marking the item for update. The form SHALL end with an image submit button. The text inputs SHALL have no prefilled value and the page SHALL NOT validate quantities. A ticked checkbox SHALL be submitted as true, and an unticked one SHALL NOT be submitted as selected. GIVEN no inventory is returned, THEN the system SHALL show `There are no items in inventory at all !!!!!!`.

#### Scenario: Table of items
ID: SWHJ9-R-0959.02
- **GIVEN** items EST-1 with 10000 and EST-2 with 5 exist
- **WHEN** an administrator opens the update page
- **THEN** the headers appear and one row per item shows its id and existing quantity, an empty new-quantity input and a checkbox

#### Scenario: Ticked box is selected
ID: SWHJ9-R-0959.03
- **GIVEN** the page is shown for EST-1
- **WHEN** the administrator ticks the box of EST-1 and submits
- **THEN** EST-1 is submitted as selected for update

#### Scenario: Unticked box is not selected
ID: SWHJ9-R-0959.04
- **GIVEN** the page is shown for EST-2
- **WHEN** the administrator leaves the box of EST-2 unticked and submits
- **THEN** EST-2 is not submitted as selected

#### Scenario: No inventory
ID: SWHJ9-R-0959.05
- **GIVEN** no inventory is returned
- **WHEN** the page is opened
- **THEN** the message There are no items in inventory at all !!!!!! is shown

### Requirement: format invoice dates as yyyy-MM-dd (LDG-L3-9-006)
ID: SWHJ9-R-2784
Recovered from: LDG-L3-9-006
The system SHALL format invoice dates as `yyyy-MM-dd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2784.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: create the order date and shipping date elements formatted (LDG-L3-9-014)
ID: SWHJ9-R-2790
Recovered from: LDG-L3-9-014
The system SHALL create the order date and shipping date elements formatted `yyyy-MM-dd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2790.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Reject a missing order or shipping date [SWHJ9-R-3087]
ID: SWHJ9-R-3087
Recovered from: LDG-L3-9-017
The system SHALL, WHEN an order date or a shipping date is missing, reject the request with a clear validation message naming the missing date, and SHALL NOT create or change the supplier order.

#### Scenario: Missing order date
ID: SWHJ9-R-3087.02
- **GIVEN** a supplier order request without an order date
- **WHEN** it is submitted
- **THEN** it is rejected with a message naming the order date and no order is created or changed

#### Scenario: Missing shipping date
ID: SWHJ9-R-3087.03
- **GIVEN** a request without a shipping date
- **WHEN** it is submitted
- **THEN** it is rejected with a message naming the shipping date and nothing is created or changed

### Requirement: use the fixed DTD public id -//Sun Microsystems, Inc (LDG-L3-10-001)
ID: SWHJ9-R-2766
Recovered from: LDG-L3-10-001
The system SHALL use the fixed DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-SupplierOrder 1.0//EN` for the supplier order document.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2766.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: format order dates as yyyy-MM-dd (LDG-L3-10-008)
ID: SWHJ9-R-2773
Recovered from: LDG-L3-10-008
The system SHALL format order dates as `yyyy-MM-dd`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2773.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: write and read the order date in format yyyy-MM-dd (LDG-L5-7-006)
ID: SWHJ9-R-0965
Recovered from: LDG-L5-7-006
The system SHALL write and read the order date in format `yyyy-MM-dd`. GIVEN an unparseable date WHEN read THEN the system SHALL replace it with the current date.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0965.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Add a line item to a stored supplier order [SWHJ9-R-2806]
ID: SWHJ9-R-2806
Recovered from: LDG-L6-4-001
WHEN a line item is added to a stored supplier order, the system SHALL append it to the line items of that order.

#### Scenario: Line item appended
ID: SWHJ9-R-2806.02
- **GIVEN** a stored order with one line item
- **WHEN** another line item is added
- **THEN** the order has both line items

### Requirement: WHEN a supplier order is created from a supplier (LDG-L6-4-002)
ID: SWHJ9-R-2807
Recovered from: LDG-L6-4-002
The system SHALL, WHEN a supplier order is created from a supplier order data object, copy the order id, copy the order date as time from epoch, and set the status to the pending status `PENDING`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2807.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Create a supplier order with its contact info and line items [SWHJ9-R-3088]
ID: SWHJ9-R-3088
Recovered from: LDG-L6-4-003
WHEN a supplier order is created, the system SHALL create a contact info from the shipping info of the order data and link it to the order, and SHALL then create a line item with quantity shipped `0` for each line item of the order data and add it to the order. WHEN the order data has no line items (missing or empty), the system SHALL create the order with no line items and without an error. IF the contact info or any line item cannot be created, THEN the system SHALL NOT create the order, SHALL save nothing, and SHALL return an error saying that the supplier order could not be created; the cause SHALL be written to the application log.

#### Scenario: Order with line items
ID: SWHJ9-R-3088.02
- **GIVEN** order data with shipping info and two line items, one with quantity 5 and one with quantity 3
- **WHEN** the supplier order is created
- **THEN** the order exists with a contact info made from the shipping info, and two line items with quantity 5 and 3, each with quantity shipped 0

#### Scenario: Order data with an empty line item list
ID: SWHJ9-R-3088.06
- **GIVEN** order data with shipping info and an empty list of line items
- **WHEN** the supplier order is created
- **THEN** the order is created with its contact info, has no line items, and no error is returned

#### Scenario: Order data without a line item list
ID: SWHJ9-R-3088.07
- **GIVEN** order data with shipping info and no line item list at all
- **WHEN** the supplier order is created
- **THEN** the order is created with its contact info, has no line items, and no error is returned

#### Scenario: Line item cannot be created
ID: SWHJ9-R-3088.08
- **GIVEN** order data with two line items where the second one cannot be created
- **WHEN** the supplier order is created
- **THEN** no order, contact info or line item is saved, the error says that the supplier order could not be created, and the cause is in the application log

#### Scenario: Contact info cannot be created
ID: SWHJ9-R-3088.09
- **GIVEN** order data whose shipping info cannot be stored as a contact info
- **WHEN** the supplier order is created
- **THEN** no order is saved, the error says that the supplier order could not be created, and the cause is in the application log

### Requirement: Return all line items of a supplier order [SWHJ9-R-2808]
ID: SWHJ9-R-2808
Recovered from: LDG-L6-4-004
The system SHALL, WHEN all line items of a supplier order are requested, return a new list holding the data of each line item of the order. WHEN the order has no line items, including when it has no line item collection, the system SHALL return an empty list and never a missing value.

#### Scenario: Order with line items
ID: SWHJ9-R-2808.02
- **GIVEN** a stored supplier order with three line items
- **WHEN** all line items of the order are requested
- **THEN** a new list with the data of those three line items is returned

#### Scenario: Order without line items
ID: SWHJ9-R-2808.05
- **GIVEN** a stored supplier order that has no line items and no line item collection
- **WHEN** all line items of the order are requested
- **THEN** an empty list is returned and not a missing value

### Requirement: Return supplier order data with shipping info and status [SWHJ9-R-0977]
ID: SWHJ9-R-0977
Recovered from: LDG-L6-4-005
WHEN supplier order data is requested for a stored order, the system SHALL return the order id, order date, the shipping info taken from the order's stored contact info, the status, and the data of every line item. IF the order has no line item collection, THEN the request SHALL return no line items and SHALL NOT fail with an unexpected error.

#### Scenario: Full order data
ID: SWHJ9-R-0977.02
- **GIVEN** a stored order with contact info, status `PENDING` and two line items
- **WHEN** its data is requested
- **THEN** the data holds the order id, date, shipping info from the contact info, the status and both line items

#### Scenario: Order without line items
ID: SWHJ9-R-0977.03
- **GIVEN** a stored order whose line item collection does not exist
- **WHEN** its data is requested
- **THEN** the data is returned with no line items and no unexpected error occurs

### Requirement: build the supplier PO with the order id, the (LDG-L7-3-008)
ID: SWHJ9-R-0980
Recovered from: LDG-L7-3-008
The system SHALL build the supplier PO with the order id, the date converted from the stored long value to a date, and the shipping address from contact info (given and family names, street name 1, city, state, country, zip, email, telephone); street name 2 SHALL NOT be sent. For each line item the system SHALL add category, product, item id, line number, quantity and unit price, and return the document as a string.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0980.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Reserve inventory for a line item [SWHJ9-R-3089]
ID: SWHJ9-R-3089
Recovered from: LDG-L7-5-002
The system SHALL look up the inventory of the line item's item id. WHEN the inventory quantity is less than the line item quantity, the system SHALL answer `false` and leave the inventory unchanged. Otherwise the system SHALL reduce the inventory by the line item quantity and answer `true`; an inventory quantity equal to the line quantity SHALL count as sufficient. IF no inventory record exists for the item, THEN the system SHALL answer `false` without reporting an error, so the item is not fulfilled now.

#### Scenario: Not enough stock
ID: SWHJ9-R-3089.02
- **GIVEN** inventory of 3 and a line quantity of 5
- **WHEN** the check is made
- **THEN** false is answered and inventory stays 3

#### Scenario: Exactly enough stock
ID: SWHJ9-R-3089.03
- **GIVEN** inventory of 5 and a line quantity of 5
- **WHEN** the check is made
- **THEN** true is answered and inventory becomes 0

#### Scenario: More than enough
ID: SWHJ9-R-3089.04
- **GIVEN** inventory of 8 and a line quantity of 5
- **WHEN** the check is made
- **THEN** true is answered and inventory becomes 3

#### Scenario: Unknown item
ID: SWHJ9-R-3089.05
- **GIVEN** no inventory record for the item
- **WHEN** the check is made
- **THEN** false is answered and no error is reported

### Requirement: create an invoice with the order id from the (LDG-L7-5-003)
ID: SWHJ9-R-2810
Recovered from: LDG-L7-5-003
The system SHALL create an invoice with the order id from the purchase order, the order date from the purchase order date, and the shipping date set to the current date. The system SHALL set the invoice user id to `Dear PetStore Customer`. WHEN a purchase order line item's item id is among the shipped items, the system SHALL add that line item (category, product, item id, line number, quantity, unit price) to the invoice and SHALL omit all others.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-2810.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Ship line items when an order is processed [SWHJ9-R-0981]
ID: SWHJ9-R-0981
Recovered from: LDG-L7-5-004
WHEN an order is processed, the system SHALL skip every line item whose quantity equals its quantity shipped. For each other line item the system SHALL check inventory: IF the check fails, the order SHALL be treated as not fully available and the item SHALL stay unshipped; IF the check succeeds, the system SHALL set the quantity shipped to the quantity, record the item as completed and mark an invoice as required. The system SHALL set the purchase order status to `COMPLETED` only when the order has at least one line item and every line item is fully shipped. An order with no line items SHALL NOT be marked `COMPLETED`.

#### Scenario: All lines shipped
ID: SWHJ9-R-0981.02
- **GIVEN** an order with two lines and enough inventory for both
- **WHEN** the order is processed
- **THEN** both lines have quantity shipped equal to quantity, an invoice is required and the status is `COMPLETED`

#### Scenario: One line short of stock
ID: SWHJ9-R-0981.03
- **GIVEN** an order with two lines and enough inventory for only one
- **WHEN** the order is processed
- **THEN** the first line is shipped, the second stays unshipped and the status is not `COMPLETED`

#### Scenario: Already shipped line skipped
ID: SWHJ9-R-0981.04
- **GIVEN** an order whose lines are all already fully shipped
- **WHEN** the order is processed
- **THEN** no inventory is reduced, no invoice is required and the status is `COMPLETED`

#### Scenario: Order without lines
ID: SWHJ9-R-0981.05
- **GIVEN** an order with no line items
- **WHEN** the order is processed
- **THEN** the status is not set to `COMPLETED`

### Requirement: Create the invoice or undo the fulfilment [SWHJ9-R-0982]
ID: SWHJ9-R-0982
Recovered from: LDG-L7-5-005
WHEN at least one line item was shipped while processing an order, the system SHALL create the invoice and return its XML; otherwise it SHALL return null. IF the invoice cannot be created, THEN the system SHALL undo the whole fulfilment of that order (inventory reductions, quantities shipped and status) and SHALL report the failure to the caller. WHEN some line items cannot be fulfilled, the system SHALL leave the order status unchanged (not `COMPLETED`), keep the order eligible for later fulfilment and keep the items shipped so far.

#### Scenario: Invoice created
ID: SWHJ9-R-0982.02
- **GIVEN** an order of which one line is shipped
- **WHEN** the order is processed
- **THEN** the invoice XML is returned

#### Scenario: Nothing shipped
ID: SWHJ9-R-0982.03
- **GIVEN** an order for which no line can be shipped
- **WHEN** the order is processed
- **THEN** null is returned and nothing changes

#### Scenario: Invoice creation fails
ID: SWHJ9-R-0982.04
- **GIVEN** an order whose lines are shipped but whose invoice cannot be created
- **WHEN** the order is processed
- **THEN** inventory, quantities shipped and status are as before processing and the failure is reported

#### Scenario: Partial shipment
ID: SWHJ9-R-0982.05
- **GIVEN** an order where only some lines can be fulfilled
- **WHEN** the order is processed
- **THEN** the shipped lines stay shipped, the status stays unchanged and the order can be fulfilled later

### Requirement: Process a purchase order received as XML [SWHJ9-R-2811]
ID: SWHJ9-R-2811
Recovered from: LDG-L7-5-006
The system SHALL, WHEN purchase order XML is received, read it as a supplier order, store it, try to fulfil it and return the invoice XML, or nothing (null) if no invoice results. IF storing the order fails or the XML cannot be handled, THEN the system SHALL report that error to the caller.

#### Scenario: Order fully or partly shipped
ID: SWHJ9-R-2811.02
- **GIVEN** a valid purchase order XML whose items are in stock
- **WHEN** the XML is processed
- **THEN** the order is stored, fulfilment is attempted and the invoice XML is returned

#### Scenario: Nothing shipped
ID: SWHJ9-R-2811.03
- **GIVEN** a valid purchase order XML whose items are out of stock
- **WHEN** the XML is processed
- **THEN** the order is stored and null is returned

#### Scenario: Invalid XML
ID: SWHJ9-R-2811.04
- **GIVEN** purchase order XML that cannot be read
- **WHEN** the XML is processed
- **THEN** an XML document error is reported to the caller

#### Scenario: Storing fails
ID: SWHJ9-R-2811.05
- **GIVEN** the order cannot be stored
- **WHEN** the XML is processed
- **THEN** the creation error is reported to the caller

### Requirement: Fulfil pending orders [SWHJ9-R-3081]
ID: SWHJ9-R-3081
Recovered from: LDG-L7-5-007
The system SHALL find the orders with status `PENDING` and attempt to fulfil each, returning a collection of the invoices produced and leaving out orders that produce none. IF an order fails because of a document error, THEN the system SHALL record the failure in the application's error log or alert together with the order id, and SHALL still process the remaining pending orders. IF no pending orders are found or none yield an invoice, THEN the system SHALL return an empty collection. IF finding the pending orders fails, THEN the system SHALL report the error to the caller.

#### Scenario: Invoices collected
ID: SWHJ9-R-3081.02
- **GIVEN** three pending orders, two of which ship
- **WHEN** pending orders are processed
- **THEN** a collection of two invoices is returned

#### Scenario: Document error on one order
ID: SWHJ9-R-3081.03
- **GIVEN** three pending orders and the second has a document error
- **WHEN** pending orders are processed
- **THEN** the failure is recorded with the second order's id and the other two are still processed

#### Scenario: No pending orders
ID: SWHJ9-R-3081.04
- **GIVEN** no order has status `PENDING`
- **WHEN** pending orders are processed
- **THEN** an empty collection is returned

#### Scenario: Search fails
ID: SWHJ9-R-3081.05
- **GIVEN** the search for pending orders fails
- **WHEN** pending orders are processed
- **THEN** the error is reported to the caller

### Requirement: Update inventory quantities from the update page [SWHJ9-R-0983]
ID: SWHJ9-R-0983
Recovered from: LDG-L8-2-002
WHEN the inventory update page is submitted, the system SHALL, for each item marked for update, set the item's stock quantity to the new quantity entered, except that an item with a blank new quantity SHALL be skipped without change and a negative quantity SHALL be ignored; a quantity of 0 or more SHALL be applied. After the updates the system SHALL process the pending purchase orders. IF an item cannot be found during the update, or an invoice cannot be sent, THEN the system SHALL roll back all changes made by that request and report the failure to the user. IF a new quantity is not a number, THEN the system SHALL roll back all changes and show an error page.

#### Scenario: Valid update
ID: SWHJ9-R-0983.02
- **GIVEN** items A and B exist and both are marked with new quantities 5 and 0
- **WHEN** the page is submitted
- **THEN** A has quantity 5, B has quantity 0 and pending purchase orders are processed

#### Scenario: Blank and negative quantities
ID: SWHJ9-R-0983.03
- **GIVEN** item A has a blank new quantity and item B has -3
- **WHEN** the page is submitted
- **THEN** neither item changes

#### Scenario: Unknown item
ID: SWHJ9-R-0983.04
- **GIVEN** item A is valid and item B does not exist
- **WHEN** the page is submitted
- **THEN** item A is not changed either and the user is told the update failed

#### Scenario: Invoice cannot be sent
ID: SWHJ9-R-0983.05
- **GIVEN** a valid update that makes a pending order fulfilable but the invoice cannot be sent
- **WHEN** the page is submitted
- **THEN** all changes of the request are rolled back and the failure is reported

#### Scenario: Non-numeric quantity
ID: SWHJ9-R-0983.06
- **GIVEN** an item marked for update with the text `abc`
- **WHEN** the page is submitted
- **THEN** no change remains and an error page is shown

### Requirement: Roll back and report failure when an item or invoice fails [SWHJ9-R-2818]
ID: SWHJ9-R-2818
Recovered from: LDG-L8-2-003
The system SHALL, WHEN processing an inventory update request, send an invoice for each invoice produced by the pending purchase order processing. IF an item cannot be found during the inventory update or an invoice cannot be sent, THEN the system SHALL roll back all changes made by that request and report the failure to the user.

#### Scenario: Invoices sent
ID: SWHJ9-R-2818.02
- **GIVEN** an inventory update that produces two invoices and both can be sent
- **WHEN** the request is processed
- **THEN** both invoices are sent and the changes are kept

#### Scenario: Invoice cannot be sent
ID: SWHJ9-R-2818.03
- **GIVEN** an inventory update that produces an invoice which cannot be sent
- **WHEN** the request is processed
- **THEN** all changes of the request are rolled back and the failure is reported to the user

#### Scenario: Item not found
ID: SWHJ9-R-2818.04
- **GIVEN** an inventory update naming an item that does not exist
- **WHEN** the request is processed
- **THEN** all changes of the request are rolled back and the failure is reported to the user

### Requirement: Apply an inventory update request all or nothing [SWHJ9-R-3090]
ID: SWHJ9-R-3090
Recovered from: LDG-L8-2-006
The system SHALL, WHEN the inventory update is submitted, update the inventory, process the pending purchase orders and send the invoices as one all-or-nothing operation, and then show the inventory-updated page. IF any step fails, including a non-numeric quantity, THEN the system SHALL roll back the whole operation, make no changes and show the user an error page. IF the submitted screen is not recognised, THEN the system SHALL respond with a clear error or the default page, not an empty response. The logout and inventory display requests SHALL work independently of the update request.

#### Scenario: Successful update
ID: SWHJ9-R-3090.02
- **GIVEN** valid new quantities for items
- **WHEN** the update is submitted
- **THEN** inventory is updated, pending orders processed, invoices sent, and the inventory-updated page is shown

#### Scenario: Non-numeric quantity
ID: SWHJ9-R-3090.03
- **GIVEN** a new quantity of `abc`
- **WHEN** the update is submitted
- **THEN** nothing is changed and an error page is shown

#### Scenario: Invoice cannot be sent
ID: SWHJ9-R-3090.04
- **GIVEN** an update whose invoice cannot be sent
- **WHEN** the update is submitted
- **THEN** all changes are rolled back and an error page is shown

#### Scenario: Unrecognised screen
ID: SWHJ9-R-3090.05
- **GIVEN** a request naming an unknown screen
- **WHEN** it is submitted
- **THEN** a clear error or the default page is shown, not an empty response

### Requirement: Process a received supplier order message [SWHJ9-R-2822]
ID: SWHJ9-R-2822
Recovered from: LDG-L8-2-008
The system SHALL, WHEN a text message is received, process the purchase order XML it holds. WHEN processing returns an invoice, the system SHALL send the invoice. WHEN processing returns nothing (the order was not shipped), the system SHALL send nothing and the order waits for inventory. IF sending the invoice, storing the order, reading the XML or reading the message fails, THEN the system SHALL fail the handling of the message with a runtime error that carries the cause.

#### Scenario: Invoice produced
ID: SWHJ9-R-2822.02
- **GIVEN** a message with a purchase order that can be shipped
- **WHEN** the message is received
- **THEN** the invoice is sent

#### Scenario: Not shipped
ID: SWHJ9-R-2822.03
- **GIVEN** a message with a purchase order that cannot be shipped
- **WHEN** the message is received
- **THEN** nothing is sent and the order waits for inventory

#### Scenario: Invalid XML
ID: SWHJ9-R-2822.04
- **GIVEN** a message with unreadable XML
- **WHEN** the message is received
- **THEN** handling fails with a runtime error carrying the cause

#### Scenario: Invoice cannot be sent
ID: SWHJ9-R-2822.05
- **GIVEN** an invoice is produced but sending fails
- **WHEN** the message is received
- **THEN** handling fails with a runtime error carrying the cause

### Requirement: Show the supplier entry page [SWHJ9-R-0995]
ID: SWHJ9-R-0995
Recovered from: SUP-SUPPLIER-FULFILMENT-SCREEN-0001
The system SHALL show an entry page titled `Java Pet Store - Supplier application` with a link `Click here to enter Supplier`; following the link SHALL lead the user into the supplier application's order processing.

#### Scenario: Entry page shown
ID: SWHJ9-R-0995.02
- **GIVEN** a user opens the supplier application's entry page
- **WHEN** the page loads
- **THEN** the title is `Java Pet Store - Supplier application` and the link `Click here to enter Supplier` is shown

#### Scenario: Follow the link
ID: SWHJ9-R-0995.03
- **GIVEN** the entry page is shown
- **WHEN** the user clicks `Click here to enter Supplier`
- **THEN** the user reaches the supplier application's first screen

### Requirement: start the supplier's inventory with 29 inventory rows, EST-1 (SUP-DATA-MODEL-ENTITY-0001)
ID: SWHJ9-R-0990
Recovered from: SUP-DATA-MODEL-ENTITY-0001
The system SHALL start the supplier's inventory with 29 inventory rows, `EST-1` to `EST-29`, each with quantity `10000`; every `Inventory` requires an `id` and a `quantity`, and an inventory list holds at least one inventory.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0990.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: Store stock quantity per item [SWHJ9-R-0021]
ID: SWHJ9-R-0021
Recovered from: DDL-DM-ENT-0008
The system SHALL store stock per item, identified by an item id of at most 10 characters, with a required whole-number quantity.

#### Scenario: Store an item with quantity
ID: SWHJ9-R-0021.02
- **GIVEN** no stock exists for item id EST-1
- **WHEN** stock for EST-1 with quantity 10000 is stored
- **THEN** the stock of EST-1 reads back as 10000

#### Scenario: Refuse stock without quantity
ID: SWHJ9-R-0021.03
- **GIVEN** a stock record with item id EST-2 and no quantity
- **WHEN** it is stored
- **THEN** it is refused and nothing is stored

#### Scenario: Refuse item id longer than ten characters
ID: SWHJ9-R-0021.04
- **GIVEN** an item id of 11 characters
- **WHEN** stock for it is stored
- **THEN** it is refused and nothing is stored

### Requirement: Store order lines with two-decimal prices [SWHJ9-R-0161]
ID: SWHJ9-R-0161
Recovered from: DDL2-DM-ENT-0003
The system SHALL store supplier order lines one per order id and line number, each requiring a category id, product id, item id, quantity, unit price and quantity shipped, and the order id of a line SHALL refer to an existing supplier order. All unit prices and order values SHALL be stored as fixed-scale decimals with two decimal places, identically in every database the system runs on.

#### Scenario: Price keeps two decimals exactly
ID: SWHJ9-R-0161.02
- **GIVEN** an order line with unit price 10.10
- **WHEN** the line is stored and read back, and the price multiplied by quantity 3 is summed
- **THEN** the price reads 10.10 and the total is exactly 30.30 with no rounding error

#### Scenario: Refuse a line for an unknown order
ID: SWHJ9-R-0161.03
- **GIVEN** no supplier order PO-9 exists
- **WHEN** a line for PO-9 is stored
- **THEN** it is refused

#### Scenario: Same result in every database
ID: SWHJ9-R-0161.04
- **GIVEN** the same line is stored in each supported database
- **WHEN** it is read back
- **THEN** the unit price is identical in all of them

### Requirement: Store supplier orders [SWHJ9-R-0025]
ID: SWHJ9-R-0025
Recovered from: DDL3-SORD-0001
The system SHALL store each supplier order with a unique order id, an order date, an order status of at most 20 characters and a contact that refers to an existing contact info. Order id, order date, status and contact SHALL all be required.

#### Scenario: Store a complete order
ID: SWHJ9-R-0025.02
- **GIVEN** a contact info exists
- **WHEN** a supplier order with id, date, status and that contact is stored
- **THEN** the order reads back with those values

#### Scenario: Refuse a duplicate order id
ID: SWHJ9-R-0025.03
- **GIVEN** supplier order PO-1 is stored
- **WHEN** another order with id PO-1 is stored
- **THEN** it is refused

#### Scenario: Refuse an unknown contact
ID: SWHJ9-R-0025.04
- **GIVEN** no contact info with the given reference exists
- **WHEN** an order referring to it is stored
- **THEN** it is refused

#### Scenario: Refuse a status longer than 20 characters
ID: SWHJ9-R-0025.05
- **GIVEN** a status of 21 characters
- **WHEN** an order with it is stored
- **THEN** it is refused

#### Scenario: Refuse an order without date
ID: SWHJ9-R-0025.06
- **GIVEN** an order with no order date
- **WHEN** it is stored
- **THEN** it is refused

### Requirement: Store supplier order lines [SWHJ9-R-0024]
ID: SWHJ9-R-0024
Recovered from: DDL3-SLI-0001
The system SHALL store each supplier order line, identified by the supplier order id together with the line number, and the order id of a line SHALL refer to an existing supplier order. Each line SHALL require a category id, product id, item id, quantity, unit price and quantity shipped; a line missing any of them SHALL be refused.

#### Scenario: Store a complete line
ID: SWHJ9-R-0024.02
- **GIVEN** supplier order PO-1 exists
- **WHEN** line 1 of PO-1 is stored with category, product, item id, quantity, unit price and quantity shipped
- **THEN** line 1 of PO-1 can be read back with those values

#### Scenario: Refuse a line for an unknown order
ID: SWHJ9-R-0024.03
- **GIVEN** no supplier order PO-9 exists
- **WHEN** a line for PO-9 is stored
- **THEN** it is refused and nothing is stored

#### Scenario: Refuse a line with a missing value
ID: SWHJ9-R-0024.04
- **GIVEN** supplier order PO-1 exists
- **WHEN** a line without unit price is stored
- **THEN** it is refused

#### Scenario: Refuse a duplicate line number
ID: SWHJ9-R-0024.05
- **GIVEN** line 1 of PO-1 is stored
- **WHEN** another line 1 for PO-1 is stored
- **THEN** it is refused

### Requirement: refuse any po_line_item row whose quantity_shipped is greater than (DDL3-CKSHIP-0001)
ID: SWHJ9-R-0022
Recovered from: DDL3-CKSHIP-0001
The system SHALL refuse any `po_line_item` row whose `quantity_shipped` is greater than `quantity`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0022.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes

### Requirement: refuse any supplier_order row whose po_status is not PENDING (DDL3-CKSTAT-0001)
ID: SWHJ9-R-0023
Recovered from: DDL3-CKSTAT-0001
The system SHALL refuse any `supplier_order` row whose `po_status` is not `PENDING` or `COMPLETED`.

#### Scenario: Behaviour as recovered
ID: SWHJ9-R-0023.01
- **GIVEN** the condition stated in the requirement holds
- **WHEN** the described operation or event occurs
- **THEN** the behaviour stated above holds exactly, including every value, name and message it quotes
