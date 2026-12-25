## ADDED Requirements

### Requirement: Translate statuses and categories [SWHJ9-R-3032]
ID: SWHJ9-R-3032
Recovered from: ADM-ORDADM-REQ-0007
The system SHALL provide the admin client in English (default) and German, and SHALL show the order statuses Approved, Denied, Pending and Completed and the pet categories Cats, Birds, Reptiles, Fish and Dogs translated in both languages, so that no label is left untranslated.

#### Scenario: German statuses
ID: SWHJ9-R-3032.02
- **GIVEN** the client runs in German
- **WHEN** an order status is shown
- **THEN** it reads Angenommen, Abgelehnt, Offen or Erledigt for Approved, Denied, Pending or Completed

#### Scenario: German categories
ID: SWHJ9-R-3032.03
- **GIVEN** the client runs in German
- **WHEN** a category is shown
- **THEN** it reads Katzen, Vögel, Reptilien, Fische or Hunde for Cats, Birds, Reptiles, Fish or Dogs

#### Scenario: English
ID: SWHJ9-R-3032.04
- **GIVEN** the client runs in English
- **WHEN** statuses and categories are shown
- **THEN** they read Approved, Denied, Pending, Completed, Cats, Birds, Reptiles, Fish and Dogs

### Requirement: Handle the admin launcher request [SWHJ9-R-3033]
ID: SWHJ9-R-3033
Recovered from: LDG-L0-1-006
WHEN a POST arrives without a screen choice, the system SHALL return no content. WHEN the screen choice (trimmed) is logout, the system SHALL send the user to the logout page and then stop, with no further checks or output. WHEN the choice (trimmed) is the order management, the system SHALL answer with the generated launch file with content type `application/x-java-jnlp-file`, then flush and close the output. WHEN the choice is any other value, the system SHALL forward nowhere and write no content.

#### Scenario: No choice
ID: SWHJ9-R-3033.02
- **GIVEN** a POST without a screen choice
- **WHEN** it is processed
- **THEN** the response has no content

#### Scenario: Logout
ID: SWHJ9-R-3033.03
- **GIVEN** the screen choice is logout, with surrounding spaces
- **WHEN** it is processed
- **THEN** the user is sent to the logout page and no further output is produced

#### Scenario: Order management
ID: SWHJ9-R-3033.04
- **GIVEN** the screen choice is the order management
- **WHEN** it is processed
- **THEN** the response is the launch file with content type `application/x-java-jnlp-file`

#### Scenario: Other choice
ID: SWHJ9-R-3033.05
- **GIVEN** an unknown screen choice
- **WHEN** it is processed
- **THEN** nothing is forwarded and no content is written

### Requirement: Default to the top level view [SWHJ9-R-3036]
ID: SWHJ9-R-3036
Recovered from: LDG-L0-3-025
WHEN a chart has no view mode set, the system SHALL use the top level view.

#### Scenario: No view mode
ID: SWHJ9-R-3036.02
- **GIVEN** a chart whose view mode is not set
- **WHEN** its data is requested
- **THEN** the top level view is used

### Requirement: Disable and enable client actions [SWHJ9-R-3037]
ID: SWHJ9-R-3037
Recovered from: LDG-L0-4-003
WHEN actions are disabled, the system SHALL disable the Refresh, About and Exit actions. WHEN actions are enabled, it SHALL enable them. Any other change SHALL leave the actions as they are.

#### Scenario: Disable
ID: SWHJ9-R-3037.02
- **GIVEN** a request to the server starts
- **WHEN** actions are disabled
- **THEN** Refresh, About and Exit cannot be used

#### Scenario: Enable
ID: SWHJ9-R-3037.03
- **GIVEN** actions are disabled
- **WHEN** actions are enabled
- **THEN** Refresh, About and Exit can be used again

#### Scenario: Unrelated change
ID: SWHJ9-R-3037.04
- **GIVEN** some other value changes
- **WHEN** the change is announced
- **THEN** no action changes

### Requirement: Values of the non-pending orders table [SWHJ9-R-3040]
ID: SWHJ9-R-3040
Recovered from: LDG-L1-1-004
WHEN there are no orders, the system SHALL return no value for any cell. Otherwise the system SHALL return, for column 0 the order id as a whole number (-1 if the id is not numeric), for column 1 the user id, for column 2 the date, for column 3 the amount as a decimal number and for column 4 the status. For any other column the system SHALL write a message beginning `This shouldn't happen: (` to the error output and return no value. WHEN the row mapping is not built or the row is out of range, reads SHALL return no value and updates SHALL be ignored, with no unhandled error.

#### Scenario: Known column
ID: SWHJ9-R-3040.02
- **GIVEN** an order with id 7
- **WHEN** column 0 of its row is read
- **THEN** the value is 7

#### Scenario: Non-numeric id
ID: SWHJ9-R-3040.03
- **GIVEN** an order whose id is not numeric
- **WHEN** column 0 is read
- **THEN** the value is -1

#### Scenario: No orders
ID: SWHJ9-R-3040.04
- **GIVEN** no orders are held
- **WHEN** any cell is read
- **THEN** no value is returned

#### Scenario: Row out of range
ID: SWHJ9-R-3040.05
- **GIVEN** three orders
- **WHEN** row 10 is read or updated
- **THEN** a read returns no value, an update is ignored and nothing fails

#### Scenario: Unknown column
ID: SWHJ9-R-3040.06
- **GIVEN** orders are held
- **WHEN** column 9 is read
- **THEN** a message beginning `This shouldn't happen: (` is written to the error output and no value is returned

### Requirement: Process an order update request [SWHJ9-R-3043]
ID: SWHJ9-R-3043
Recovered from: LDG-L10-1-008
For each `Order` element in an update request, the system SHALL add the order to the approval only if it has both `OrderId` and `OrderStatus`. WHEN an order lacks either, the system SHALL skip or reject it and reply with a clear error naming it, without crashing. WHEN no valid orders remain, the system SHALL NOT submit an approval and SHALL reply with a message saying nothing was updated. WHEN the update succeeds, the system SHALL reply `<Type>UPDATEORDERS</Type>`, `<Status>SUCCESS</Status>`, `</Response>`. WHEN the back end fails, the system SHALL reply `<Error>Exception while processing : ` followed by the message and `. Please try again</Error>` then `</Response>`.

#### Scenario: Valid update
ID: SWHJ9-R-3043.02
- **GIVEN** an update with one complete order
- **WHEN** it is processed
- **THEN** the reply holds `<Type>UPDATEORDERS</Type>` and `<Status>SUCCESS</Status>`

#### Scenario: Missing status
ID: SWHJ9-R-3043.03
- **GIVEN** an order without `OrderStatus`
- **WHEN** the update is processed
- **THEN** that order is not approved, the reply names it as an error and nothing crashes

#### Scenario: Nothing valid
ID: SWHJ9-R-3043.04
- **GIVEN** an update with no valid orders
- **WHEN** it is processed
- **THEN** no approval is submitted and the reply says nothing was updated

#### Scenario: Back end failure
ID: SWHJ9-R-3043.05
- **GIVEN** the back end fails with message M
- **WHEN** an update is processed
- **THEN** the reply is `<Error>Exception while processing : ` M `. Please try again</Error>` then `</Response>`

### Requirement: Bar chart margins and bar width [SWHJ9-R-3044]
ID: SWHJ9-R-3044
Recovered from: LDG-L2-1-002
The system SHALL leave a left margin equal to the width of the widest vertical axis label plus twice the empty space plus the tic length, and a top margin equal to the font height plus twice the empty space plus the tic length. The bar width SHALL be (panel width minus twice the left margin) divided by the number of keys. WHEN all order counts are 0 or there are no keys, the maximum value SHALL be 0, the tic interval 0 and every vertical axis label `0.0`. WHEN there are no keys the chart SHALL draw no bars, and the bar width SHALL never be negative or undefined, however narrow the panel.

#### Scenario: Margins
ID: SWHJ9-R-3044.02
- **GIVEN** a bar chart with data
- **WHEN** it is drawn
- **THEN** the left and top margins follow the stated sums

#### Scenario: No keys
ID: SWHJ9-R-3044.03
- **GIVEN** a chart with no keys
- **WHEN** it is drawn
- **THEN** no bars are drawn and the axis labels read `0.0`

#### Scenario: Narrow panel
ID: SWHJ9-R-3044.04
- **GIVEN** a panel narrower than twice the left margin
- **WHEN** the chart is drawn
- **THEN** the bar width is not negative and nothing invalid is drawn

#### Scenario: All counts zero
ID: SWHJ9-R-3044.05
- **GIVEN** every category has 0 orders
- **WHEN** the chart is drawn
- **THEN** the maximum is 0, the interval is 0 and the labels read `0.0`

### Requirement: Behaviour LDG-L2-1-016: post an ORDERS sales request and read Category
ID: SWHJ9-R-3046
Recovered from: LDG-L2-1-016

The system SHALL post an `ORDERS` sales request and read `Category` elements when the category is null, otherwise `Item` elements, keyed by the `name` attribute. GIVEN a key is non-null and the order count is >= `0` THEN the entry SHALL be added to the sales result; other entries SHALL be skipped. The returned array SHALL contain only such entries in document order.

#### Scenario: LDG-L2-1-016 behaviour observed
ID: SWHJ9-R-3046.01
- **GIVEN** a key is non-null and the order count is >= `0`
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL post an `ORDERS` sales request and read `Category` elements when the category is null, otherwise `Item` elements, keyed by the `name` attribute.

### Requirement: Orders approval table behaviour [SWHJ9-R-3047]
ID: SWHJ9-R-3047
Recovered from: LDG-L2-2-001
The system SHALL show the orders approval table inside a scrolling area with an etched border. The user SHALL be able to sort it by clicking a column header and to select rows, but SHALL NOT be able to reorder the columns. The column titled `Status` SHALL use a choice list for editing, and its row height SHALL fit the choice list. WHEN the status is `APPROVED`, `DENIED` or `PENDING`, the cell SHALL be shown with the status colouring. Any other status value SHALL be shown with default rendering. Only the status column SHALL be shown this way.

#### Scenario: Sorting
ID: SWHJ9-R-3047.02
- **GIVEN** the approval table is shown
- **WHEN** the user clicks a header
- **THEN** the rows are sorted by that column

#### Scenario: Column order fixed
ID: SWHJ9-R-3047.03
- **GIVEN** the approval table is shown
- **WHEN** the user drags a header
- **THEN** the columns do not move

#### Scenario: Unknown status
ID: SWHJ9-R-3047.04
- **GIVEN** a status other than the three known
- **WHEN** the cell is drawn
- **THEN** default rendering is used

#### Scenario: Other columns
ID: SWHJ9-R-3047.05
- **GIVEN** any column other than status
- **WHEN** its cells are drawn
- **THEN** no status colouring is applied

### Requirement: Draw the bar chart bars [SWHJ9-R-3048]
ID: SWHJ9-R-3048
Recovered from: LDG-L3-1-004
The system SHALL draw nothing and show no message when the chart has no keys. WHEN keys are present, the system SHALL draw one bar per key; each bar's top edge SHALL be at the chart's maximum height minus the bar height plus the top inset, each following bar SHALL start one bar width to the right of the previous one, and bar width and height SHALL be truncated to whole numbers. WHEN the maximum value is zero, the system SHALL draw every bar with zero height and SHALL NOT fail or draw an invalid shape. Bar colours SHALL cycle through the colour list, using the list's own length to wrap around.

#### Scenario: No keys draws nothing
ID: SWHJ9-R-3048.02
- **GIVEN** a bar chart whose model has no keys
- **WHEN** the chart is drawn
- **THEN** nothing is drawn and no message is shown

#### Scenario: Bars positioned by value
ID: SWHJ9-R-3048.03
- **GIVEN** a chart with three keys and a positive maximum value
- **WHEN** the chart is drawn
- **THEN** each bar's top is at maximum height minus bar height plus the top inset, each bar starts one bar width after the previous, and sizes are whole numbers

#### Scenario: Zero maximum value
ID: SWHJ9-R-3048.04
- **GIVEN** a chart with keys whose order counts are all zero
- **WHEN** the chart is drawn
- **THEN** every bar has zero height and the chart does not fail or draw invalid shapes

#### Scenario: More keys than colours
ID: SWHJ9-R-3048.05
- **GIVEN** a chart with more keys than colours in the colour list
- **WHEN** the chart is drawn
- **THEN** bar colours repeat from the start of the list in order

### Requirement: Behaviour LDG-L3-1-009: WHEN committing the approve table THEN the system
ID: SWHJ9-R-3049
Recovered from: LDG-L3-1-009

WHEN committing the approve table THEN the system SHALL collect each row whose column `4` value equals APPROVED as approved and each equal to DENIED as denied, ignoring other rows. GIVEN no approved and no denied rows THEN the system SHALL return without contacting the server. GIVEN updates exist THEN the system SHALL map approved and denied row indexes through the index mapping to the underlying orders arrays and run the update as a server action. WHEN commit runs THEN after the update the system SHALL refresh orders from the server and clear the status bar message.

#### Scenario: LDG-L3-1-009 behaviour observed
ID: SWHJ9-R-3049.01
- **GIVEN** no approved and no denied rows
- **WHEN** committing the approve table
- **THEN** the outcome stated in the requirement holds: WHEN committing the approve table THEN the system SHALL collect each row whose column `4` value equals APPROVED as approved and each equal to DENIED as denied, ignoring other rows.

### Requirement: Show the toolbar buttons [SWHJ9-R-3050]
ID: SWHJ9-R-3050
Recovered from: LDG-L4-1-010
WHEN the admin client toolbar is shown, it SHALL contain an Orders toggle button and a Sales toggle button, of which at most one is selected at a time, showing only their icons with no text and with tooltips taken from their short descriptions. A separator SHALL follow them, and the Orders button SHALL be initially selected. After the separator the toolbar SHALL contain a Refresh button and an About button, each with a tooltip taken from its short description and each showing the action's long description in the status bar while the pointer is over it.

#### Scenario: Initial toolbar state
ID: SWHJ9-R-3050.02
- **GIVEN** the admin client has just started
- **WHEN** the toolbar is shown
- **THEN** the Orders button is selected, the Sales button is not, both show icons only, and a separator follows them

#### Scenario: Exclusive selection
ID: SWHJ9-R-3050.03
- **GIVEN** the Orders button is selected
- **WHEN** the user selects the Sales button
- **THEN** the Sales button is selected and the Orders button is not

#### Scenario: Tooltips on buttons
ID: SWHJ9-R-3050.04
- **GIVEN** the toolbar is shown
- **WHEN** the pointer rests on the Refresh button
- **THEN** the tooltip shows the Refresh action's short description

### Requirement: Compute order quantities and validate chart request type [SWHJ9-R-3052]
ID: SWHJ9-R-3052
Recovered from: LDG-L7-1-009
The system SHALL accept only the defined chart request types, revenue and quantity; a missing or any other value SHALL be rejected with a clear error. GIVEN the request type is quantity and no category is given, the system SHALL sum quantities as whole numbers per category. GIVEN a category is given, the system SHALL count only line items of that category and sum quantities per item. GIVEN the lookup of purchase orders for the period fails, the system SHALL fail the request with the message `Unable to find PurchaseOrders in given period : ` followed by the message of the lookup failure.

#### Scenario: Quantity per category
ID: SWHJ9-R-3052.02
- **GIVEN** orders in the period and no category
- **WHEN** quantity chart data is requested
- **THEN** whole-number quantity totals per category are returned

#### Scenario: Quantity per item
ID: SWHJ9-R-3052.03
- **GIVEN** a category is given
- **WHEN** quantity chart data is requested
- **THEN** only that category's line items are counted, totals per item

#### Scenario: Lookup failure
ID: SWHJ9-R-3052.04
- **GIVEN** the purchase order lookup fails with message M
- **WHEN** chart data is requested
- **THEN** the request fails with `Unable to find PurchaseOrders in given period : M`

#### Scenario: Missing request type
ID: SWHJ9-R-3052.05
- **GIVEN** a chart request without a type
- **WHEN** it is processed
- **THEN** it is rejected with a clear error

#### Scenario: Unknown request type
ID: SWHJ9-R-3052.06
- **GIVEN** a chart request with an undefined type
- **WHEN** it is processed
- **THEN** it is rejected with a clear error

### Requirement: Send order approval updates [SWHJ9-R-3053]
ID: SWHJ9-R-3053
Recovered from: LDG-L8-1-004
The system SHALL convert an order approval update to XML and send it asynchronously as a message. WHEN locating or creating the message sender fails, or the conversion to XML fails, the system SHALL record the error details in the log and then fail with an admin error carrying the original failure message.

#### Scenario: Update sent
ID: SWHJ9-R-3053.02
- **GIVEN** an order approval update
- **WHEN** it is submitted
- **THEN** it is converted to XML and sent as an asynchronous message

#### Scenario: Sender cannot be found
ID: SWHJ9-R-3053.03
- **GIVEN** the message sender cannot be located
- **WHEN** an update is submitted
- **THEN** the error details are logged and an admin error with the original message is raised

#### Scenario: Sender creation fails
ID: SWHJ9-R-3053.04
- **GIVEN** creating the message sender fails
- **WHEN** an update is submitted
- **THEN** the error details are logged and an admin error with the original message is raised

#### Scenario: XML conversion fails
ID: SWHJ9-R-3053.05
- **GIVEN** conversion to XML fails
- **WHEN** an update is submitted
- **THEN** the error details are logged and an admin error with the original message is raised

### Requirement: Restrict admin order operations [SWHJ9-R-3035]
ID: SWHJ9-R-3035
Recovered from: LDG-L0-11-016
The system SHALL allow only signed-in users holding the administrator role to call the admin order operations, SHALL let the internal order processing handlers accept messages only from trusted internal senders, and SHALL refuse every other caller.

#### Scenario: Administrator
ID: SWHJ9-R-3035.02
- **GIVEN** a signed-in user with the administrator role
- **WHEN** the user calls an admin order operation
- **THEN** the operation runs

#### Scenario: Other user
ID: SWHJ9-R-3035.03
- **GIVEN** a user without the administrator role or not signed in
- **WHEN** the user calls an admin order operation
- **THEN** the call is refused

#### Scenario: Untrusted message
ID: SWHJ9-R-3035.04
- **GIVEN** a message from a sender that is not a trusted internal sender
- **WHEN** it reaches an order processing handler
- **THEN** it is refused

### Requirement: Read revenue from the store server [SWHJ9-R-3041]
ID: SWHJ9-R-3041
Recovered from: LDG-L1-2-016
The system SHALL request revenue from the store server with the request type `REVENUE` and SHALL include a `Category` or `Item` entry in the result only if its `name` is present and its revenue is 0 or more. An entry whose revenue cannot be read as a number SHALL be left out. WHEN the request to the store server fails, the system SHALL report a clear error to the user, log the cause and not crash.

#### Scenario: Valid entries
ID: SWHJ9-R-3041.02
- **GIVEN** a reply with a named entry of revenue 12.5
- **WHEN** revenue is read
- **THEN** the entry is in the result

#### Scenario: Unreadable revenue
ID: SWHJ9-R-3041.03
- **GIVEN** a reply entry whose revenue is not a number
- **WHEN** revenue is read
- **THEN** the entry is left out

#### Scenario: Missing name
ID: SWHJ9-R-3041.04
- **GIVEN** a reply entry without a name
- **WHEN** revenue is read
- **THEN** the entry is left out

#### Scenario: Failed request
ID: SWHJ9-R-3041.05
- **GIVEN** the store server cannot be reached
- **WHEN** revenue is requested
- **THEN** the user sees a clear error, the cause is logged and the client keeps running

### Requirement: Chart totals [SWHJ9-R-3045]
ID: SWHJ9-R-3045
Recovered from: LDG-L2-1-004
WHEN a chart has no keys (no sales data), the system SHALL keep the previous total revenue and total orders. WHEN keys are present, the system SHALL set total revenue and total orders to 0 and then add up the values of all keys.

#### Scenario: No keys
ID: SWHJ9-R-3045.02
- **GIVEN** totals of 100 revenue and 5 orders and no sales data
- **WHEN** totals are calculated
- **THEN** the totals stay at 100 and 5

#### Scenario: With keys
ID: SWHJ9-R-3045.03
- **GIVEN** two keys with revenue 10 and 20
- **WHEN** totals are calculated
- **THEN** total revenue is 30, recomputed from 0

### Requirement: Compute revenue for chart requests [SWHJ9-R-3051]
ID: SWHJ9-R-3051
Recovered from: LDG-L7-1-008
WHEN chart information is requested for a start time and end time, the system SHALL take the purchase orders placed in that period and aggregate every line item of them. GIVEN the request type is `REVENUE` and no category is given, the system SHALL sum revenue per line item category. GIVEN the request type is `REVENUE` and a category is given, the system SHALL count only line items of that category and sum revenue per item. Revenue of a line item SHALL be quantity times unit price, computed with exact decimal arithmetic, and each revenue total SHALL be rounded to the currency's minor unit.

#### Scenario: Revenue per category
ID: SWHJ9-R-3051.02
- **GIVEN** orders in the period with line items in two categories and no category requested
- **WHEN** revenue is requested
- **THEN** one total per category is returned, each equal to the exact sum of quantity times unit price rounded to the minor unit

#### Scenario: Revenue per item of a category
ID: SWHJ9-R-3051.03
- **GIVEN** a category is requested
- **WHEN** revenue is requested
- **THEN** only line items of that category are counted and totals are given per item

#### Scenario: No float drift
ID: SWHJ9-R-3051.04
- **GIVEN** a line item with quantity 3 and unit price 0.10
- **WHEN** revenue is requested
- **THEN** the revenue is exactly 0.30

### Requirement: Return chart information as XML [SWHJ9-R-3054]
ID: SWHJ9-R-3054
Recovered from: LDG-L9-1-002
WHEN the request type is `REVENUE`, the system SHALL return one element per entry carrying the entry's name and its decimal revenue, followed by a `TotalSales` element holding the sum of the revenues. WHEN the request type is orders, the system SHALL return one element per entry with its whole-number quantity, followed by a `TotalSales` element holding the sum of the quantities. Start, End and category values written into the XML SHALL be escaped. Any other request type SHALL be rejected with a clear error. WHEN the admin data service fails, the system SHALL log the failure and return a clear error response to the caller, never `null`.

#### Scenario: Revenue response
ID: SWHJ9-R-3054.02
- **GIVEN** revenue entries 10.5 and 4.5
- **WHEN** REVENUE is requested
- **THEN** two entries with their amounts and TotalSales 15.0 are returned

#### Scenario: Orders response
ID: SWHJ9-R-3054.03
- **GIVEN** order entries 3 and 4
- **WHEN** orders are requested
- **THEN** two entries with whole-number quantities and TotalSales 7 are returned

#### Scenario: Special characters escaped
ID: SWHJ9-R-3054.04
- **GIVEN** a category containing `<&>`
- **WHEN** chart data is requested
- **THEN** the category appears escaped in the XML and the document stays well formed

#### Scenario: Unknown request type
ID: SWHJ9-R-3054.05
- **GIVEN** a request type that is neither REVENUE nor orders
- **WHEN** it is processed
- **THEN** it is rejected with a clear error

#### Scenario: Data service failure
ID: SWHJ9-R-3054.06
- **GIVEN** the admin data service fails
- **WHEN** chart data is requested
- **THEN** the failure is logged and the caller receives a clear error response

### Requirement: Behaviour ADM-ORDADM-BR-0005: GIVEN a date entered in the sales tab
ID: SWHJ9-R-0748
Recovered from: ADM-ORDADM-BR-0005

GIVEN a date entered in the sales tab is not in the expected format, WHEN data is requested, THEN the system SHALL show an error dialog titled `Error` with the message `Dates must be in the format of MM/dd/yyyy`.

#### Scenario: ADM-ORDADM-BR-0005 behaviour observed
ID: SWHJ9-R-0748.01
- **GIVEN** a date entered in the sales tab is not in the expected format
- **WHEN** data is requested
- **THEN** the outcome stated in the requirement holds: GIVEN a date entered in the sales tab is not in the expected format, WHEN data is requested, THEN the system SHALL show an error dialog titled `Error` with the message `Dates must be in the format of MM/dd/yyyy`.

### Requirement: Behaviour ADM-ORDADM-BR-0006: GIVEN uncommitted order decisions exist, WHEN the administrator
ID: SWHJ9-R-0749
Recovered from: ADM-ORDADM-BR-0006

GIVEN uncommitted order decisions exist, WHEN the administrator chooses Refresh, THEN the system SHALL warn with a dialog titled `Warning` and the message `Data is not committed. Are you sure you want to refresh?`; a server failure SHALL show a dialog titled `Fatal Error!`; the status bar SHALL show `Retrieving data from the server...` while reading and `Updating data on the server...` while writing.

#### Scenario: ADM-ORDADM-BR-0006 behaviour observed
ID: SWHJ9-R-0749.01
- **GIVEN** uncommitted order decisions exist
- **WHEN** the administrator chooses Refresh
- **THEN** the outcome stated in the requirement holds: GIVEN uncommitted order decisions exist, WHEN the administrator chooses Refresh, THEN the system SHALL warn with a dialog titled `Warning` and the message `Data is not committed. Are you sure you want to refresh?`; a server failure SHALL show a dialog titled `Fatal Error!`; the status bar SHALL show `Retrieving data from the server...` while reading and `Updating data on the server...` while writing.

### Requirement: Behaviour ADM-ORDADM-RULE-0001: GIVEN uncommitted changes exist WHEN the administrator refreshes
ID: SWHJ9-R-0750
Recovered from: ADM-ORDADM-RULE-0001

GIVEN uncommitted changes exist WHEN the administrator refreshes THEN the system SHALL warn `Data is not committed. Are you sure you want to refresh?` under the title `Warning`.

#### Scenario: ADM-ORDADM-RULE-0001 behaviour observed
ID: SWHJ9-R-0750.01
- **GIVEN** uncommitted changes exist
- **WHEN** the administrator refreshes
- **THEN** the outcome stated in the requirement holds: GIVEN uncommitted changes exist WHEN the administrator refreshes THEN the system SHALL warn `Data is not committed. Are you sure you want to refresh?` under the title `Warning`.

### Requirement: Show the admin landing page [SWHJ9-R-0751]
ID: SWHJ9-R-0751
Recovered from: ADM-ORDADM-SCR-0001
The system SHALL present an admin landing page titled `Java Pet Store Admin Page` with the heading `Java Pet Store Admin Page` and a link labelled `Click here to enter Admin` that leads an administrator to the admin request entry point.

#### Scenario: Landing page content
ID: SWHJ9-R-0751.02
- **GIVEN** a visitor opens the admin landing page
- **WHEN** the page is displayed
- **THEN** the page title and heading read `Java Pet Store Admin Page` and a link labelled `Click here to enter Admin` is shown

#### Scenario: Enter admin
ID: SWHJ9-R-0751.03
- **GIVEN** the landing page is displayed
- **WHEN** the visitor follows the link `Click here to enter Admin`
- **THEN** the visitor reaches the admin request entry point

### Requirement: Screen ADM-ORDADM-SCR-0002: present the admin client with a window titled
ID: SWHJ9-R-0752
Recovered from: ADM-ORDADM-SCR-0002

The system SHALL present the admin client with a window titled `Pet Store Administration`, a File menu with an Exit action (`Exit Pet Store Admin`), a View menu with Orders (`Show Orders Information`) and Sales (`Show Sales Information`) actions, a Refresh action (`Refresh Data`) and an About action (`About Pet Store Admin`); the About dialog is titled `About the Pet Store Admin Client` with the message `Swing/J2EE Pet Store Administration<br>Client App Demo`.

#### Scenario: ADM-ORDADM-SCR-0002 behaviour observed
ID: SWHJ9-R-0752.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL present the admin client with a window titled `Pet Store Administration`, a File menu with an Exit action (`Exit Pet Store Admin`), a View menu with Orders (`Show Orders Information`) and Sales (`Show Sales Information`) actions, a Refresh action (`Refresh Data`) and an About action (`About Pet Store Admin`); the About dialog is titled `About the Pet Store Admin Client` with the message `Swing/J2EE Pet Store Administration<br>Client App Demo`.

### Requirement: Screen ADM-ORDADM-SCR-0003: show an orders view titled View Non-Pending Orders
ID: SWHJ9-R-0753
Recovered from: ADM-ORDADM-SCR-0003

The system SHALL show an orders view titled `View Non-Pending Orders` for orders already decided, and an approval panel titled `Process Pending Orders` for pending orders, with buttons `Approve`, `Deny` and `Commit`, and an orders table with columns `ID`, `User ID`, `Date`, `Amount` and `Status`.

#### Scenario: ADM-ORDADM-SCR-0003 behaviour observed
ID: SWHJ9-R-0753.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL show an orders view titled `View Non-Pending Orders` for orders already decided, and an approval panel titled `Process Pending Orders` for pending orders, with buttons `Approve`, `Deny` and `Commit`, and an orders table with columns `ID`, `User ID`, `Date`, `Amount` and `Status`.

### Requirement: Screen ADM-ORDADM-SCR-0004: show a sales tab offering Pie Chart and
ID: SWHJ9-R-0754
Recovered from: ADM-ORDADM-SCR-0004

The system SHALL show a sales tab offering `Pie Chart` and `Bar Chart` representations (`Showing total % of sales per category` and `Showing total # of sales per category`), with inputs `Start Date` and `End Date`, a `Get Data` button and `from`/`to` labels; the pie chart uses indent `40`, the bar chart `5` tics, tic length `3` and empty space `3`.

#### Scenario: ADM-ORDADM-SCR-0004 behaviour observed
ID: SWHJ9-R-0754.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL show a sales tab offering `Pie Chart` and `Bar Chart` representations (`Showing total % of sales per category` and `Showing total # of sales per category`), with inputs `Start Date` and `End Date`, a `Get Data` button and `from`/`to` labels; the pie chart uses indent `40`, the bar chart `5` tics, tic length `3` and empty space `3`.

### Requirement: Read orders by status within a transaction [SWHJ9-R-0757]
ID: SWHJ9-R-0757
Recovered from: LDG-L0-11-018
The system SHALL run the request for orders of a given status as one unit of work that joins the caller's transaction if one exists and otherwise starts a new one, so that its work is all or nothing.

#### Scenario: Read inside caller transaction
ID: SWHJ9-R-0757.02
- **GIVEN** a caller holding a transaction
- **WHEN** the caller requests orders of a status
- **THEN** the read takes part in that transaction

#### Scenario: Read without caller transaction
ID: SWHJ9-R-0757.03
- **GIVEN** a caller without a transaction
- **WHEN** the caller requests orders of a status
- **THEN** the read runs in a new transaction that ends when the request ends

### Requirement: About panel with no names [SWHJ9-R-0760]
ID: SWHJ9-R-0760
Recovered from: LDG-L0-2-010
The system SHALL, WHEN the list of names shown in the About panel is empty or missing, show no name and keep running without raising an error.

#### Scenario: Empty list of names
ID: SWHJ9-R-0760.02
- **GIVEN** the About panel has an empty list of names
- **WHEN** the panel is drawn
- **THEN** no name is shown and no error occurs

#### Scenario: Missing list of names
ID: SWHJ9-R-0760.03
- **GIVEN** the About panel has no list of names
- **WHEN** the panel is drawn repeatedly by the animation
- **THEN** no name is shown and no error occurs

### Requirement: Animate the names in the About panel [SWHJ9-R-0761]
ID: SWHJ9-R-0761
Recovered from: LDG-L0-2-012
The system SHALL, on every animation tick of the About panel, advance the icon index by one while fading is active or the icon index is at most the icon count. WHILE fading, the system SHALL decrease the fade level by `0.05f` per tick. WHEN the fade level is `0.0f` or lower, the system SHALL move to the next name, wrapping to the first after the last, reset the vertical position of the name to `-10`, stop fading and set the fade level to `1.0f`.

#### Scenario: Fade step
ID: SWHJ9-R-0761.02
- **GIVEN** a name is fading with fade level 1.0f
- **WHEN** one tick passes
- **THEN** the fade level is 0.95f

#### Scenario: Move to next name
ID: SWHJ9-R-0761.03
- **GIVEN** the last name is fading and the fade level drops to 0.0f or lower
- **WHEN** the tick is processed
- **THEN** the first name is shown, its vertical position is -10, fading is off and the fade level is 1.0f

### Requirement: Draw the bar chart axes [SWHJ9-R-0764]
ID: SWHJ9-R-0764
Recovered from: LDG-L0-3-003
The system SHALL draw the bar chart with a black vertical axis and a black horizontal axis. For each key it SHALL draw a tic and a label centered below the horizontal axis, advancing by the bar width. The system SHALL label the vertical axis starting at `0.0` at the bottom and increasing by the value interval at each tic up to the configured number of tics, the last tic being at the top of the chart. The label of the last tic SHALL be positioned at the same height as the tic line drawn at the top of the chart.

#### Scenario: Axes and key labels
ID: SWHJ9-R-0764.02
- **GIVEN** a bar chart with three keys
- **WHEN** the chart is drawn
- **THEN** black axes are drawn and each key has a tic and a label centered below the horizontal axis

#### Scenario: Last label aligned
ID: SWHJ9-R-0764.03
- **GIVEN** a bar chart is drawn
- **WHEN** the top tic and its label are drawn
- **THEN** the label is at the same height as the top tic line

#### Scenario: First label
ID: SWHJ9-R-0764.04
- **GIVEN** a bar chart is drawn
- **WHEN** the vertical axis labels are drawn
- **THEN** the lowest label reads `0.0`

### Requirement: Behaviour LDG-L0-3-019: default the chart start date to 1/1/2001 and
ID: SWHJ9-R-0765
Recovered from: LDG-L0-3-019

The system SHALL default the chart start date to `1/1/2001` and end date to `12/31/2002`. GIVEN source comments state a start of 1/12/2001 and an end defaulting to the present day, THEN the system SHALL still use the hardcoded `1/1/2001` and `12/31/2002`, so the end date does not default to the present day.

#### Scenario: LDG-L0-3-019 behaviour observed
ID: SWHJ9-R-0765.01
- **GIVEN** source comments state a start of 1/12/2001 and an end defaulting to the present day
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL default the chart start date to `1/1/2001` and end date to `12/31/2002`.

### Requirement: Default chart dates and view [SWHJ9-R-0766]
ID: SWHJ9-R-0766
Recovered from: LDG-L0-3-024
WHEN a chart model is created, the system SHALL set its start date to `1/1/2001`, its end date to `12/31/2002` and its view to the top level view.

#### Scenario: New chart model
ID: SWHJ9-R-0766.02
- **GIVEN** a chart model has just been created
- **WHEN** its dates and view are read
- **THEN** the start date is 1/1/2001, the end date is 12/31/2002 and the view is the top level view

### Requirement: Validate the order status [SWHJ9-R-0768]
ID: SWHJ9-R-0768
Recovered from: LDG-L0-4-009
The system SHALL accept an order status only if its text equals one of `PENDING`, `DENIED`, `APPROVED` or `COMPLETED`. A status whose text matches none of the four SHALL be rejected with an illegal-argument error. A status with matching text SHALL be accepted however it was produced.

#### Scenario: Unknown status
ID: SWHJ9-R-0768.02
- **GIVEN** an order is created with status `SHIPPED`
- **WHEN** the status is checked
- **THEN** an illegal-argument error is raised

#### Scenario: Equal text accepted
ID: SWHJ9-R-0768.03
- **GIVEN** an order is created with a status text built at run time that reads `APPROVED`
- **WHEN** the status is checked
- **THEN** the status is accepted

### Requirement: Describe a sales entry as text [SWHJ9-R-0769]
ID: SWHJ9-R-0769
Recovered from: LDG-L0-4-014
The system SHALL describe a sales entry as text that ends with ` orders=` followed by the order count as a decimal number (for example 5.0) when the entry holds an order count, and otherwise with ` revenue=` followed by the revenue.

#### Scenario: Entry with order count
ID: SWHJ9-R-0769.02
- **GIVEN** a sales entry holding an order count of 5
- **WHEN** it is described as text
- **THEN** the text ends with ` orders=5.0`

#### Scenario: Entry with revenue
ID: SWHJ9-R-0769.03
- **GIVEN** a sales entry holding a revenue and no order count
- **WHEN** it is described as text
- **THEN** the text ends with ` revenue=` followed by that revenue

### Requirement: Report the sales order count as a decimal number [SWHJ9-R-0772]
ID: SWHJ9-R-0772
Recovered from: LDG-L0-4-017
The system SHALL report the order count of a sales entry as a decimal number, so that a count of 5 is reported as 5.0.

#### Scenario: Count reported as decimal
ID: SWHJ9-R-0772.02
- **GIVEN** a sales entry with 5 orders
- **WHEN** its order count is read
- **THEN** the value is 5.0

### Requirement: Draw the pie chart legend [SWHJ9-R-0773]
ID: SWHJ9-R-0773
Recovered from: LDG-L0-5-003
The system SHALL draw a legend for the pie chart with one entry per key. Each entry SHALL be a filled square of side boxWH at x `10`, coloured with entry i's colour taken from the colour list at position i modulo the number of colours in the list, followed by the key text at x `10`+boxWH+`2` in black, aligned to the bottom of the square. Each following entry SHALL be placed boxWH+`2` below the previous one. Every entry SHALL get a colour even when there are more keys than colours.

#### Scenario: More keys than colours
ID: SWHJ9-R-0773.02
- **GIVEN** a pie chart with 7 keys and 5 colours
- **WHEN** the legend is drawn
- **THEN** entries 6 and 7 use the first and second colour

#### Scenario: Legend spacing
ID: SWHJ9-R-0773.03
- **GIVEN** a legend with two entries
- **WHEN** it is drawn
- **THEN** the second entry is boxWH+2 below the first

### Requirement: Forward value reads to the underlying table data [SWHJ9-R-0774]
ID: SWHJ9-R-0774
Recovered from: LDG-L0-5-010
The system SHALL return, for a value read on a table that wraps another table data source, the value held by that underlying source for the same row and column.

#### Scenario: Read forwarded
ID: SWHJ9-R-0774.02
- **GIVEN** a wrapping table over a source whose cell at row 2, column 1 holds `X`
- **WHEN** the value at row 2, column 1 is read
- **THEN** `X` is returned

### Requirement: Show the sort direction in the column header [SWHJ9-R-0775]
ID: SWHJ9-R-0775
Recovered from: LDG-L0-5-019
The system SHALL draw each column header cell with the foreground colour, background colour and font of the table header. For the sorted column the header SHALL show a down arrow when ascending and an up arrow when descending; other columns SHALL show no arrow. The header text SHALL be empty when the value is null and otherwise the value as text, with the standard table header cell border.

#### Scenario: Ascending column
ID: SWHJ9-R-0775.02
- **GIVEN** a table sorted ascending by the Date column
- **WHEN** the headers are drawn
- **THEN** the Date header shows a down arrow and the other headers show none

#### Scenario: Descending column
ID: SWHJ9-R-0775.03
- **GIVEN** a table sorted descending by the Amount column
- **WHEN** the headers are drawn
- **THEN** the Amount header shows an up arrow

#### Scenario: Empty header value
ID: SWHJ9-R-0775.04
- **GIVEN** a column whose header value is null
- **WHEN** the header is drawn
- **THEN** the header text is empty

### Requirement: Run queued work in order until stopped [SWHJ9-R-0778]
ID: SWHJ9-R-0778
Recovered from: LDG-L0-6-005
The system SHALL run queued work items one at a time, away from the user interface, in the order they were queued, waiting while the queue is empty. WHEN the queue is stopped, the system SHALL run no remaining queued items. WHEN the wait is interrupted, the system SHALL stop the queue and end quietly without reporting an error. WHEN a work item fails with an unexpected error, the system SHALL not catch it, the processing SHALL end and later items SHALL never run.

#### Scenario: First in first out
ID: SWHJ9-R-0778.02
- **GIVEN** items A, B and C queued in that order
- **WHEN** the queue is processed
- **THEN** A, B, C run in that order

#### Scenario: Stopped queue
ID: SWHJ9-R-0778.03
- **GIVEN** items waiting in a stopped queue
- **WHEN** processing resumes
- **THEN** none of the waiting items run

#### Scenario: Interrupted wait
ID: SWHJ9-R-0778.04
- **GIVEN** processing waits on an empty queue
- **WHEN** the wait is interrupted
- **THEN** the queue is stopped and no error is shown

#### Scenario: Failing item
ID: SWHJ9-R-0778.05
- **GIVEN** items A, B, C where B fails unexpectedly
- **WHEN** the queue is processed
- **THEN** A runs, B fails, and C never runs

### Requirement: Show the admin information page [SWHJ9-R-0779]
ID: SWHJ9-R-0779
Recovered from: LDG-L0-6-015
The system SHALL show an admin page titled `Java[tm] Pet Store Admin Page` with the heading `Java Pet Store Admin Page` and descriptive text on the Admin Client and Java WebStart, with a link to `http://java.sun.com/products/javawebstart/`, stating that the admin can get sales, revenue, orders by state and approve or deny pending orders.

#### Scenario: Page content
ID: SWHJ9-R-0779.02
- **GIVEN** an administrator opens the admin page
- **WHEN** the page is displayed
- **THEN** the title and heading are shown and the text says the admin can get sales, revenue, orders by state and approve or deny pending orders

#### Scenario: WebStart link
ID: SWHJ9-R-0779.03
- **GIVEN** the admin page is displayed
- **WHEN** the administrator follows the Java WebStart link
- **THEN** the administrator reaches `http://java.sun.com/products/javawebstart/`

### Requirement: Show the landing page at the admin site root [SWHJ9-R-0780]
ID: SWHJ9-R-0780
Recovered from: LDG-L0-6-017
WHEN a visitor opens the root of the admin site, the system SHALL show the admin landing page.

#### Scenario: Open site root
ID: SWHJ9-R-0780.02
- **GIVEN** the admin site is running
- **WHEN** a visitor opens its root address
- **THEN** the admin landing page is shown and no not-found error occurs

### Requirement: Hold the details of an order unchanged [SWHJ9-R-0782]
ID: SWHJ9-R-0782
Recovered from: LDG-L0-8-001
The system SHALL hold an order's id, user id, order date, order value (decimal) and order status exactly as given and SHALL return each of them exactly as supplied. The system SHALL accept any of them, including empty values and any decimal value, without validation.

#### Scenario: Values returned as given
ID: SWHJ9-R-0782.02
- **GIVEN** an order created with id `7`, user `u1`, date `01/02/2002`, value 9.5 and status `PENDING`
- **WHEN** each field is read
- **THEN** each field equals the value supplied

#### Scenario: No validation
ID: SWHJ9-R-0782.03
- **GIVEN** an order created with an empty user id and a negative value
- **WHEN** it is created
- **THEN** it is accepted

### Requirement: Filter the orders table by status [SWHJ9-R-0784]
ID: SWHJ9-R-0784
Recovered from: LDG-L1-1-003
WHEN the orders shown are updated, the system SHALL show in the orders table each order whose status is in the status filter, in the order they were received, and SHALL show each such order at most once even if its status is listed more than once in the filter. WHEN there are no orders, the table SHALL show no rows. In both cases the system SHALL tell the table that the order data changed.

#### Scenario: Duplicate filter entry
ID: SWHJ9-R-0784.02
- **GIVEN** a status filter listing `APPROVED` twice and one approved order
- **WHEN** the orders are updated
- **THEN** the table shows that order once

#### Scenario: No orders
ID: SWHJ9-R-0784.03
- **GIVEN** no orders are available
- **WHEN** the orders are updated
- **THEN** the table shows no rows and is told the order data changed

### Requirement: Set the status of an order in the approval table [SWHJ9-R-0785]
ID: SWHJ9-R-0785
Recovered from: LDG-L1-1-006
WHEN a status is set on a row of the approval table, the system SHALL replace that order locally with an order having the same id, user, date and amount and the new status, update that row on screen without reloading all data, and make no update on the server in this step. The column given SHALL not matter: the status is always replaced. WHEN there are no orders, the row mapping is not built or the row is out of range, reads SHALL return no value and updates SHALL be ignored without an unhandled error.

#### Scenario: Set status
ID: SWHJ9-R-0785.02
- **GIVEN** a row for order 5 with status `PENDING`
- **WHEN** the status `APPROVED` is set on that row
- **THEN** order 5 shows `APPROVED` with unchanged id, user, date and amount, and no server update is made

#### Scenario: Row out of range
ID: SWHJ9-R-0785.03
- **GIVEN** the table has two rows
- **WHEN** a status is set on row 9
- **THEN** the update is ignored and no error is shown

#### Scenario: No orders
ID: SWHJ9-R-0785.04
- **GIVEN** no orders are loaded
- **WHEN** a row is read
- **THEN** no value is returned

### Requirement: Apply the refreshed chart data [SWHJ9-R-0786]
ID: SWHJ9-R-0786
Recovered from: LDG-L1-1-010
WHEN the server's chart data arrives, the system SHALL store the sales data in the pie chart or bar chart being refreshed, update that chart, clear the status bar message and enable the actions again.

#### Scenario: Pie chart refreshed
ID: SWHJ9-R-0786.02
- **GIVEN** a pie chart refresh is under way
- **WHEN** the sales data arrives
- **THEN** the pie chart shows the new data, the status bar message is cleared and the actions are enabled

#### Scenario: Bar chart refreshed
ID: SWHJ9-R-0786.03
- **GIVEN** a bar chart refresh is under way
- **WHEN** the sales data arrives
- **THEN** the bar chart shows the new data, the status bar message is cleared and the actions are enabled

### Requirement: Behaviour LDG-L1-2-002: format request dates and parse order dates using
ID: SWHJ9-R-0789
Recovered from: LDG-L1-2-002

The system SHALL format request dates and parse order dates using the pattern `MM/dd/yyyy`. GIVEN unparseable date text WHEN parsing THEN the system SHALL yield null without raising an exception.

#### Scenario: LDG-L1-2-002 behaviour observed
ID: SWHJ9-R-0789.01
- **GIVEN** unparseable date text
- **WHEN** parsing
- **THEN** the outcome stated in the requirement holds: The system SHALL format request dates and parse order dates using the pattern `MM/dd/yyyy`.

### Requirement: Post requests to the store server [SWHJ9-R-0790]
ID: SWHJ9-R-0790
Recovered from: LDG-L1-2-004
The system SHALL send each request to the store server as a `POST` with `Content-Type` `application/x-www-form-urlencoded` and a `JSESSIONID` header of `HAHAHAHA`, and SHALL read the reply as XML. WHEN a request to the store server fails at connecting, sending, reading or parsing, the system SHALL report a clear error to the user, log the cause, release the connection and not crash while reading orders or revenue.

#### Scenario: Request format
ID: SWHJ9-R-0790.02
- **GIVEN** a request is sent to the store server
- **WHEN** the server receives it
- **THEN** it is a POST with content type application/x-www-form-urlencoded and header JSESSIONID of HAHAHAHA

#### Scenario: Server unreachable
ID: SWHJ9-R-0790.03
- **GIVEN** the store server cannot be reached
- **WHEN** orders are requested
- **THEN** the user sees a clear error, the cause is logged and the application keeps running

### Requirement: Read the text of an element in a reply [SWHJ9-R-0791]
ID: SWHJ9-R-0791
Recovered from: LDG-L1-2-006
The system SHALL return the text content of the first child of a given element of a reply, or of the first element with a given tag in a document. WHEN the element is missing or cannot be read, the system SHALL log the failure and return no value.

#### Scenario: Text present
ID: SWHJ9-R-0791.02
- **GIVEN** an element holding the text `abc`
- **WHEN** its body is read
- **THEN** `abc` is returned

#### Scenario: Element missing
ID: SWHJ9-R-0791.03
- **GIVEN** no such element
- **WHEN** its body is read
- **THEN** no value is returned and the failure is logged

### Requirement: Read an order from the store server reply [SWHJ9-R-0793]
ID: SWHJ9-R-0793
Recovered from: LDG-L1-2-012
The system SHALL read an order from the store server's reply by taking the child elements `OrderId`, `OrderStatus`, `UserId`, `OrderDate` and `OrderAmount` as the order's id, status, user id, date and amount. The amount SHALL be `-1.0f` when it cannot be read. WHEN the status text is not one of the known statuses, the order SHALL have no status.

#### Scenario: Complete order
ID: SWHJ9-R-0793.02
- **GIVEN** an order element with id 5, user `u1`, date 01/02/2002, amount 9.5 and status `APPROVED`
- **WHEN** it is read
- **THEN** the order has those values

#### Scenario: Unknown status
ID: SWHJ9-R-0793.03
- **GIVEN** an order element whose status text is `SHIPPED`
- **WHEN** it is read
- **THEN** the order has no status

#### Scenario: Unreadable amount
ID: SWHJ9-R-0793.04
- **GIVEN** an order element whose amount is not a number
- **WHEN** it is read
- **THEN** the amount is -1.0f

### Requirement: Request orders of a status from the store server [SWHJ9-R-0794]
ID: SWHJ9-R-0794
Recovered from: LDG-L1-2-013
The system SHALL request orders from the store server with a request holding `<Type>GETORDERS</Type>` and the wanted status in `<Status>`, and SHALL read every `Order` element of the reply as one order. WHEN the request to the store server fails, the system SHALL report a clear error to the user, log the cause and not crash while reading orders.

#### Scenario: Orders returned
ID: SWHJ9-R-0794.02
- **GIVEN** the store server holds three orders of status `PENDING`
- **WHEN** orders of `PENDING` are requested
- **THEN** three orders are returned

#### Scenario: Server failure
ID: SWHJ9-R-0794.03
- **GIVEN** the store server cannot be reached
- **WHEN** orders are requested
- **THEN** the user sees a clear error, the cause is logged and the application keeps running

### Requirement: Behaviour LDG-L1-2-015: build a sales request from Type, Start, End
ID: SWHJ9-R-0795
Recovered from: LDG-L1-2-015

The system SHALL build a sales request from `Type`, `Start`, `End` and `ReqCategory` elements. GIVEN a null category THEN the system SHALL emit `<ReqCategory/>` with no newline. GIVEN a null start or end date THEN a NullPointerException SHALL propagate from date formatting.

#### Scenario: LDG-L1-2-015 behaviour observed
ID: SWHJ9-R-0795.01
- **GIVEN** a null category
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL build a sales request from `Type`, `Start`, `End` and `ReqCategory` elements.

### Requirement: Behaviour LDG-L1-3-002: set the status bar message to the action's
ID: SWHJ9-R-0796
Recovered from: LDG-L1-3-002

The system SHALL set the status bar message to the action's long description WHEN the mouse enters a button that has an action. GIVEN the source is not a button or its action is null WHEN the mouse enters THEN the system SHALL leave the status bar message unchanged.

#### Scenario: LDG-L1-3-002 behaviour observed
ID: SWHJ9-R-0796.01
- **GIVEN** the source is not a button or its action is null
- **WHEN** the mouse enters a button that has an action
- **THEN** the outcome stated in the requirement holds: The system SHALL set the status bar message to the action's long description WHEN the mouse enters a button that has an action.

### Requirement: Behaviour LDG-L1-3-003: set the status bar message to null WHEN
ID: SWHJ9-R-0797
Recovered from: LDG-L1-3-003

The system SHALL set the status bar message to `null` WHEN the mouse exits any component.

#### Scenario: LDG-L1-3-003 behaviour observed
ID: SWHJ9-R-0797.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the mouse exits any component.
- **THEN** the outcome stated in the requirement holds: The system SHALL set the status bar message to `null` WHEN the mouse exits any component.

### Requirement: Show a tooltip for a pie chart slice [SWHJ9-R-0798]
ID: SWHJ9-R-0798
Recovered from: LDG-L1-3-007
WHEN the pointer is over a slice of the pie chart, the system SHALL show the tooltip text `key (percentage%)`, where the percentage is formatted with two fraction digits at most. WHEN slices overlap at the pointer, the last matching slice SHALL win. WHEN the pointer is over no slice, or the chart has no slices, the system SHALL show no slice tooltip.

#### Scenario: Over a slice
ID: SWHJ9-R-0798.02
- **GIVEN** a pie chart with a slice `Cats` of 12.5 percent
- **WHEN** the pointer is over that slice
- **THEN** the tooltip reads `Cats (12.5%)`

#### Scenario: Over no slice
ID: SWHJ9-R-0798.03
- **GIVEN** a pie chart with slices
- **WHEN** the pointer is outside every slice
- **THEN** no slice tooltip is shown

#### Scenario: No slices
ID: SWHJ9-R-0798.04
- **GIVEN** a pie chart without slices
- **WHEN** the pointer moves over it
- **THEN** no slice tooltip is shown

### Requirement: Compare column values for sorting [SWHJ9-R-0800]
ID: SWHJ9-R-0800
Recovered from: LDG-L1-4-005
The system SHALL compare two values of a text column by their text ordering, giving `-1`, `1` or `0`. The system SHALL compare two values of a yes/no column so that equal values give `0`, and otherwise the true value is greater (`1`) than the false value (`-1`). The system SHALL compare values of any other column by their text form, giving `-1`, `1` or `0`.

#### Scenario: Text values
ID: SWHJ9-R-0800.02
- **GIVEN** values `apple` and `banana` in a text column
- **WHEN** they are compared
- **THEN** the result is -1

#### Scenario: Yes/no values
ID: SWHJ9-R-0800.03
- **GIVEN** true and false in a yes/no column
- **WHEN** true is compared with false
- **THEN** the result is 1

#### Scenario: Other values
ID: SWHJ9-R-0800.04
- **GIVEN** two values of another column type
- **WHEN** they are compared
- **THEN** their text forms are compared and the result is -1, 1 or 0

### Requirement: Keep the table sorted when its data changes [SWHJ9-R-0801]
ID: SWHJ9-R-0801
Recovered from: LDG-L1-4-008
WHEN the data of a sortable table changes, the system SHALL recompute the row order, sort again by the previously chosen sorting columns and direction, and then tell the table's listeners about the change. WHEN no sorting column has been chosen, the rows SHALL stay in their original order.

#### Scenario: Data changes while sorted
ID: SWHJ9-R-0801.02
- **GIVEN** a table sorted by Amount descending
- **WHEN** a new order is added to the data
- **THEN** the rows are shown sorted by Amount descending including the new order

#### Scenario: Data changes unsorted
ID: SWHJ9-R-0801.03
- **GIVEN** a table with no sorting column chosen
- **WHEN** the data changes
- **THEN** the rows are in their original order

### Requirement: Write a value through the sorted table [SWHJ9-R-0803]
ID: SWHJ9-R-0803
Recovered from: LDG-L1-4-015
WHEN a value is written to a sorted table, the system SHALL first check that the sorted view matches the underlying data, printing a message when it does not, and then write the value to the underlying data at the row that the displayed row stands for.

#### Scenario: Write in sorted view
ID: SWHJ9-R-0803.02
- **GIVEN** a table sorted so that displayed row 0 is underlying row 3
- **WHEN** a value is written to displayed row 0
- **THEN** the value is stored in underlying row 3

### Requirement: Sort by clicking a column header [SWHJ9-R-0804]
ID: SWHJ9-R-0804
Recovered from: LDG-L1-4-019
WHEN a column header is clicked exactly once and the click is on a column, the system SHALL sort by that column ascending, or descending when the shift key is held. The table SHALL be redrawn on every click.

#### Scenario: Plain click
ID: SWHJ9-R-0804.02
- **GIVEN** a table with a header
- **WHEN** the Date header is clicked once without shift
- **THEN** the rows are sorted by Date ascending

#### Scenario: Shift click
ID: SWHJ9-R-0804.03
- **GIVEN** a table with a header
- **WHEN** the Date header is clicked once with shift held
- **THEN** the rows are sorted by Date descending

#### Scenario: Double click
ID: SWHJ9-R-0804.04
- **GIVEN** a table with a header
- **WHEN** a header is double clicked
- **THEN** the sort does not change and the table is redrawn

### Requirement: Refuse requests without a session [SWHJ9-R-0805]
ID: SWHJ9-R-0805
Recovered from: LDG-L10-1-003
WHEN a request arrives and no session exists, the system SHALL reply as XML with content type `text/xml`, holding the message `Session Timed Out; Please exit and login as admin from the login page` as an error inside the reply, and SHALL not process the request. WHEN a session exists, the system SHALL process the request body and reply as XML with content type `text/xml`.

#### Scenario: No session
ID: SWHJ9-R-0805.02
- **GIVEN** no session exists
- **WHEN** a request arrives
- **THEN** the reply has content type text/xml, holds the error `Session Timed Out; Please exit and login as admin from the login page`, and the request is not processed

#### Scenario: With session
ID: SWHJ9-R-0805.03
- **GIVEN** a session exists
- **WHEN** a request arrives
- **THEN** it is processed and the reply has content type text/xml

### Requirement: Reply to an orders listing request [SWHJ9-R-0806]
ID: SWHJ9-R-0806
Recovered from: LDG-L10-1-004
WHEN the order listing for a requested status fails, the system SHALL return an XML error reply that names the failure. WHEN there are no orders for the requested status, the system SHALL return a normal reply with a total count of zero. The system SHALL never output the text 'null' as a reply. The status and order values placed in the XML reply SHALL be escaped.

#### Scenario: Listing fails
ID: SWHJ9-R-0806.02
- **GIVEN** the back end cannot list orders
- **WHEN** an administrator client asks for the orders of a status
- **THEN** the reply is an XML error reply naming the failure and does not contain the text 'null'

#### Scenario: No orders for the status
ID: SWHJ9-R-0806.03
- **GIVEN** no order has the requested status
- **WHEN** the orders of that status are requested
- **THEN** the reply is a normal reply with a total count of 0

#### Scenario: Special characters are escaped
ID: SWHJ9-R-0806.04
- **GIVEN** a status value or order value contains the characters < and &
- **WHEN** the orders are returned
- **THEN** those characters appear escaped in the XML and the XML stays well formed

### Requirement: Return the orders of a status as XML [SWHJ9-R-0807]
ID: SWHJ9-R-0807
Recovered from: LDG-L10-1-007
WHEN orders of the requested status are found, the system SHALL reply with `<Type>GETORDERS</Type>`, `<Status>`, `<TotalCount>`, and for each order an `<Order>` holding `<OrderId>`, `<UserId>`, `<OrderDate>`, `<OrderAmount>` and `<OrderStatus>`, ending with `</Response>`. WHEN no orders have the status, the system SHALL return this reply as a valid response with zero orders. WHEN the orders cannot be retrieved, the system SHALL return a clear error response with a failure status. All values placed in the XML SHALL be escaped.

#### Scenario: Orders found
ID: SWHJ9-R-0807.02
- **GIVEN** two orders have status PENDING
- **WHEN** the orders of status PENDING are requested
- **THEN** the reply holds GETORDERS, the status, a total count of 2 and two order entries each with order id, user id, order date, order amount and order status

#### Scenario: No orders found
ID: SWHJ9-R-0807.03
- **GIVEN** no order has the requested status
- **WHEN** the orders of that status are requested
- **THEN** the reply is valid, has a total count of 0 and no order entries

#### Scenario: Retrieval fails
ID: SWHJ9-R-0807.04
- **GIVEN** the back end cannot retrieve orders
- **WHEN** the orders are requested
- **THEN** the reply is an error response with a failure status

#### Scenario: Values are escaped
ID: SWHJ9-R-0807.05
- **GIVEN** an order value contains the character &
- **WHEN** the orders are returned
- **THEN** the character appears escaped in the XML

### Requirement: Scale the bar chart vertical axis [SWHJ9-R-0808]
ID: SWHJ9-R-0808
Recovered from: LDG-L2-1-001
The system SHALL take as the maximum value the largest orders count among all categories, starting from 0. The system SHALL set the interval between vertical axis ticks to the maximum value divided by (number of ticks - 1). The vertical axis labels SHALL start at 0 at the bottom and increase by that interval at each tick, shown as decimal numbers. The width reserved for the vertical axis labels SHALL be based on the widest label among the ticks actually drawn.

#### Scenario: Interval from the largest count
ID: SWHJ9-R-0808.02
- **GIVEN** the largest orders count is 40 and 5 ticks are configured
- **WHEN** the bar chart is drawn
- **THEN** the vertical axis labels are 0.0, 10.0, 20.0, 30.0 and 40.0

#### Scenario: Few categories, many ticks
ID: SWHJ9-R-0808.03
- **GIVEN** 2 categories and 5 ticks
- **WHEN** the chart is drawn
- **THEN** all 5 tick labels fit in the reserved label width

#### Scenario: Many categories, few ticks
ID: SWHJ9-R-0808.04
- **GIVEN** 8 categories and 3 ticks whose widest label is narrow
- **WHEN** the chart is drawn
- **THEN** the reserved label width fits the widest of the 3 drawn labels and not the number of categories

### Requirement: Show a tooltip with the order count of a bar [SWHJ9-R-0809]
ID: SWHJ9-R-0809
Recovered from: LDG-L2-1-003
WHEN the pointer is over one or more bars of the bar chart, the system SHALL show a tooltip with the order count of the bar, truncated to a whole number, followed by ` orders`. WHEN several bars contain the pointer, the system SHALL show the text of the last such bar. WHEN the chart has no bars, or the pointer is over no bar, the system SHALL show no bar tooltip.

#### Scenario: Pointer over a bar
ID: SWHJ9-R-0809.02
- **GIVEN** a bar with order count 5.0
- **WHEN** the pointer is over that bar
- **THEN** the tooltip reads '5 orders'

#### Scenario: Overlapping bars
ID: SWHJ9-R-0809.03
- **GIVEN** two bars both contain the pointer, with counts 3.0 and 7.0 in drawing order
- **WHEN** the pointer is over the overlap
- **THEN** the tooltip reads '7 orders'

#### Scenario: No bars
ID: SWHJ9-R-0809.04
- **GIVEN** the chart has no bars
- **WHEN** the pointer moves over the chart
- **THEN** no tooltip is shown

### Requirement: Report a failed server connection [SWHJ9-R-0810]
ID: SWHJ9-R-0810
Recovered from: LDG-L2-1-006
WHEN the connection to the store server cannot be set up, the system SHALL tell the user that the connection failed, SHALL log the cause, and SHALL NOT continue with an unusable connection.

#### Scenario: Connection cannot be set up
ID: SWHJ9-R-0810.02
- **GIVEN** the store server address cannot be used
- **WHEN** the admin client starts and tries to connect
- **THEN** the user is told the connection failed and no data is requested through that connection

### Requirement: Present the non-pending orders table [SWHJ9-R-0811]
ID: SWHJ9-R-0811
Recovered from: LDG-L2-2-005
The system SHALL present the orders table of the view of non-pending orders in a scrollable area with an etched border. The user SHALL be able to sort it by clicking a column header and to select rows. The user SHALL NOT be able to reorder the columns.

#### Scenario: Sort by header click
ID: SWHJ9-R-0811.02
- **GIVEN** the orders table shows several orders
- **WHEN** the user clicks a column header
- **THEN** the rows are sorted by that column

#### Scenario: Columns fixed
ID: SWHJ9-R-0811.03
- **GIVEN** the orders table is shown
- **WHEN** the user drags a column header to another position
- **THEN** the column order does not change

#### Scenario: Select a row
ID: SWHJ9-R-0811.04
- **GIVEN** the orders table shows orders
- **WHEN** the user clicks a row
- **THEN** the row is selected

### Requirement: Show the About dialog [SWHJ9-R-0812]
ID: SWHJ9-R-0812
Recovered from: LDG-L2-2-007
WHEN the user chooses About, the system SHALL show a modal dialog with the about title and the about message, centered relative to the application window. WHEN the dialog was shown before and the user chooses About again, the system SHALL show it again, centered relative to the window.

#### Scenario: First time
ID: SWHJ9-R-0812.02
- **GIVEN** About has not been chosen yet
- **WHEN** the user chooses About
- **THEN** a modal dialog with the about title and message appears centered on the window

#### Scenario: Second time
ID: SWHJ9-R-0812.03
- **GIVEN** the About dialog was shown and closed
- **WHEN** the user chooses About again
- **THEN** the dialog appears again centered on the window

### Requirement: Keyboard shortcut of a label [SWHJ9-R-0813]
ID: SWHJ9-R-0813
Recovered from: LDG-L2-2-008
The system SHALL use the first character of a label as its keyboard mnemonic. WHEN a label has no text, the system SHALL use no keyboard mnemonic for it and continue normally without error.

#### Scenario: Label with text
ID: SWHJ9-R-0813.02
- **GIVEN** a button label 'Approve'
- **WHEN** the button is shown
- **THEN** its keyboard mnemonic is 'A'

#### Scenario: Label without text
ID: SWHJ9-R-0813.03
- **GIVEN** a label whose text is empty
- **WHEN** the label is shown
- **THEN** it has no mnemonic and the application keeps working without error

### Requirement: Reject an unreadable whole-number setting [SWHJ9-R-0814]
ID: SWHJ9-R-0814
Recovered from: LDG-L2-2-009
WHEN a configured whole-number value cannot be read or is not a whole number, the system SHALL report a clear error (or an explicit 'no value') instead of using a substitute number, and SHALL record the failure in the log.

#### Scenario: Value is not a number
ID: SWHJ9-R-0814.02
- **GIVEN** a setting whose value is 'abc' but a whole number is expected
- **WHEN** the value is read
- **THEN** a clear error is reported, the failure is logged and no substitute number is used

#### Scenario: Value cannot be read
ID: SWHJ9-R-0814.03
- **GIVEN** a setting that cannot be read
- **WHEN** the value is read
- **THEN** a clear error or an explicit no-value result is returned and the failure is logged

### Requirement: Get orders of a status for an administrator [SWHJ9-R-0815]
ID: SWHJ9-R-0815
Recovered from: LDG-L2-7-006
WHEN an administrator requests the orders of a given status, the system SHALL return the orders found with that status without removing duplicates. WHEN the lookup fails, the system SHALL pass the failure on to the caller.

#### Scenario: Orders found
ID: SWHJ9-R-0815.02
- **GIVEN** three orders have status DENIED
- **WHEN** the orders of status DENIED are requested
- **THEN** all three are returned

#### Scenario: Lookup fails
ID: SWHJ9-R-0815.03
- **GIVEN** the order lookup fails
- **WHEN** the orders of a status are requested
- **THEN** the caller receives the failure

### Requirement: Show the menu bar [SWHJ9-R-0820]
ID: SWHJ9-R-0820
Recovered from: LDG-L3-1-016
The system SHALL show a menu bar with a File menu, with its keyboard mnemonic, containing the Exit action with its keyboard mnemonic. The Orders menu item SHALL show a tooltip with the short description of the orders action. The Sales menu item SHALL show no tooltip.

#### Scenario: File menu
ID: SWHJ9-R-0820.02
- **GIVEN** the admin client is open
- **WHEN** the user opens the File menu
- **THEN** it contains the Exit action with its mnemonic

#### Scenario: Orders tooltip
ID: SWHJ9-R-0820.03
- **GIVEN** the admin client is open
- **WHEN** the pointer rests on the Orders menu item
- **THEN** a tooltip with the orders short description appears

#### Scenario: Sales has no tooltip
ID: SWHJ9-R-0820.04
- **GIVEN** the admin client is open
- **WHEN** the pointer rests on the Sales menu item
- **THEN** no tooltip appears

### Requirement: Draw the sales pie chart [SWHJ9-R-0821]
ID: SWHJ9-R-0821
Recovered from: LDG-L3-1-018
WHEN there are no categories, the system SHALL draw nothing. Otherwise the system SHALL compute each category's percentage as revenue / total revenue * `100`. WHEN total revenue is zero, every percentage SHALL be treated as 0 and no slices SHALL be drawn, so no invalid value is shown. The pie diameter SHALL be the smaller of the chart width and height; WHEN width and height differ, the pie SHALL be offset by (height - width) / 2 as truncated integer division, and WHEN they are equal there SHALL be no offset. The system SHALL draw slices starting at angle `0`, each with an extent of percentage * `360` / `100`, filled with the colour at position i modulo the number of slices from the colour list, outlined in black, and then draw the legend.

#### Scenario: No categories
ID: SWHJ9-R-0821.02
- **GIVEN** the chart has no categories
- **WHEN** it is drawn
- **THEN** nothing is drawn

#### Scenario: Two slices
ID: SWHJ9-R-0821.03
- **GIVEN** revenues 25 and 75
- **WHEN** the chart is drawn
- **THEN** slices of 25% and 75% (90 and 270 degrees) start at angle 0, are outlined in black and the legend follows

#### Scenario: Zero total revenue
ID: SWHJ9-R-0821.04
- **GIVEN** all revenues are 0
- **WHEN** the chart is drawn
- **THEN** no slices are drawn and no invalid value is shown

#### Scenario: Non-square area
ID: SWHJ9-R-0821.05
- **GIVEN** width 200 and height 300
- **WHEN** the chart is drawn
- **THEN** the pie diameter is 200 and it is offset by 50

### Requirement: Show the order approval buttons [SWHJ9-R-0823]
ID: SWHJ9-R-0823
Recovered from: LDG-L4-1-006
WHEN the order approval panel is shown, the system SHALL show the buttons Approve, Deny and Commit in that order, laid out in a row, with labels and keyboard mnemonics taken from the localized texts.

#### Scenario: Button order
ID: SWHJ9-R-0823.02
- **GIVEN** the approval panel is shown
- **WHEN** the user looks at the buttons
- **THEN** they appear in a row as Approve, Deny, Commit

#### Scenario: Mnemonics
ID: SWHJ9-R-0823.03
- **GIVEN** the approval panel is shown
- **WHEN** the user uses the mnemonic of a button
- **THEN** the button is activated

### Requirement: Approve selected orders [SWHJ9-R-0824]
ID: SWHJ9-R-0824
Recovered from: LDG-L4-1-007
WHEN the user clicks Approve, the system SHALL set the status of each selected row of the approval table to APPROVED and redraw the table after each row. WHEN no row is selected, nothing SHALL happen.

#### Scenario: Approve two rows
ID: SWHJ9-R-0824.02
- **GIVEN** two rows are selected
- **WHEN** the user clicks Approve
- **THEN** both rows show status APPROVED

#### Scenario: No selection
ID: SWHJ9-R-0824.03
- **GIVEN** no row is selected
- **WHEN** the user clicks Approve
- **THEN** nothing changes

### Requirement: Deny selected orders [SWHJ9-R-0825]
ID: SWHJ9-R-0825
Recovered from: LDG-L4-1-008
WHEN the user clicks Deny, the system SHALL set the status of each selected row of the approval table to DENIED and redraw the table after each row. WHEN no row is selected, nothing SHALL happen.

#### Scenario: Deny two rows
ID: SWHJ9-R-0825.02
- **GIVEN** two rows are selected
- **WHEN** the user clicks Deny
- **THEN** both rows show status DENIED

#### Scenario: No selection
ID: SWHJ9-R-0825.03
- **GIVEN** no row is selected
- **WHEN** the user clicks Deny
- **THEN** nothing changes

### Requirement: Lay out the bar chart panel [SWHJ9-R-0826]
ID: SWHJ9-R-0826
Recovered from: LDG-L5-1-001
WHEN the bar chart panel is shown, the system SHALL show at the top a label made of the bar chart description text, a space and the 'from' text, a start date field, a 'to' label and an end date field, both date fields filled from the chart's start and end dates, and a submit button labelled with the submit button text in that same top area. The bar chart SHALL fill the centre.

#### Scenario: Top area
ID: SWHJ9-R-0826.02
- **GIVEN** the chart has start 1/1/2001 and end 12/31/2002
- **WHEN** the panel is shown
- **THEN** the top area shows the description label, the two date fields with those dates, and the submit button

#### Scenario: Chart in centre
ID: SWHJ9-R-0826.03
- **GIVEN** the panel is shown
- **WHEN** the user looks below the top area
- **THEN** the bar chart fills the centre

### Requirement: Keep screens in step with data and action state [SWHJ9-R-0827]
ID: SWHJ9-R-0827
Recovered from: LDG-L7-1-002
WHEN order data changes, the orders view and the approval panel SHALL update. WHEN pie chart data changes, the pie chart panel SHALL update. WHEN bar chart data changes, the bar chart panel SHALL update. WHEN actions are disabled or enabled, the client, the approval panel, the pie chart panel and the bar chart panel SHALL all disable or enable their controls. WHEN the admin client is first shown, the Orders tabs SHALL be shown and the Sales tabs SHALL NOT be shown until the user chooses Sales.

#### Scenario: Order data changes
ID: SWHJ9-R-0827.02
- **GIVEN** the orders views are open
- **WHEN** order data changes
- **THEN** both the orders view and the approval panel show the new data

#### Scenario: Actions disabled
ID: SWHJ9-R-0827.03
- **GIVEN** a refresh is in progress
- **WHEN** actions are disabled
- **THEN** the controls of the client and of all four panels are disabled until actions are enabled

#### Scenario: Initial screen
ID: SWHJ9-R-0827.04
- **GIVEN** the admin client has just started
- **WHEN** it is shown
- **THEN** the Orders tabs are visible and the Sales tabs are not

### Requirement: List the orders of a status with details [SWHJ9-R-0828]
ID: SWHJ9-R-0828
Recovered from: LDG-L7-1-006
WHEN the orders of a given status are requested, the system SHALL return for each order of that status the order id, user id, date, value and the requested status. The order date SHALL be shown in a standard, locale-appropriate date format with consistent zero padding.

#### Scenario: Order details
ID: SWHJ9-R-0828.02
- **GIVEN** an order with id 7, user 'j2ee', value 12.5 and status PENDING
- **WHEN** the PENDING orders are requested
- **THEN** the list holds an entry with id 7, user j2ee, its date, value 12.5 and status PENDING

#### Scenario: Date format
ID: SWHJ9-R-0828.03
- **GIVEN** an order placed on 3 February 2002
- **WHEN** the orders are listed
- **THEN** the date is shown in the standard format of the locale with zero padding applied consistently

### Requirement: Fail when orders of a status cannot be found [SWHJ9-R-0829]
ID: SWHJ9-R-0829
Recovered from: LDG-L7-1-007
WHEN a purchase order or the orders of a status cannot be found, the system SHALL fail with the message `Unable to find PurchaseOrders of given status : ` followed by the message of the lookup failure, and SHALL also write the lookup message to the error log as `finder Ex while getOrdByStat :` followed by the message. For a chart request the log line SHALL start with `finder Ex while getChart :`.

#### Scenario: Orders not found
ID: SWHJ9-R-0829.02
- **GIVEN** the lookup of orders of a status fails with message 'x'
- **WHEN** the orders are requested
- **THEN** the request fails with 'Unable to find PurchaseOrders of given status : x' and the log holds 'finder Ex while getOrdByStat :' followed by x

#### Scenario: Chart lookup fails
ID: SWHJ9-R-0829.03
- **GIVEN** the lookup for a chart fails with message 'y'
- **WHEN** chart data is requested
- **THEN** the log holds 'finder Ex while getChart :' followed by y

### Requirement: Return chart data to the caller [SWHJ9-R-0831]
ID: SWHJ9-R-0831
Recovered from: LDG-L8-1-005
WHEN chart data is requested for a request type, start date, end date and category, the system SHALL return the chart data for them. WHEN the call to the back end fails or the back end reports an administration failure, the system SHALL log the failure and fail the request with an administration error carrying the original message.

#### Scenario: Chart data returned
ID: SWHJ9-R-0831.02
- **GIVEN** sales exist in the date range
- **WHEN** chart data is requested
- **THEN** the chart data is returned

#### Scenario: Back end unreachable
ID: SWHJ9-R-0831.03
- **GIVEN** the call to the back end fails with message 'down'
- **WHEN** chart data is requested
- **THEN** the failure is logged and the request fails with an administration error with message 'down'

#### Scenario: Administration failure
ID: SWHJ9-R-0831.04
- **GIVEN** the back end reports an administration failure with message 'bad'
- **WHEN** chart data is requested
- **THEN** the failure is logged and the request fails with an administration error with message 'bad'

### Requirement: Reply to a chart information request [SWHJ9-R-0832]
ID: SWHJ9-R-0832
Recovered from: LDG-L9-1-001
WHEN chart information is requested, the system SHALL read the values of `Start`, `End` and `ReqCategory` from the request and fetch chart data for the request type, start date, end date and category. All date problems in the request SHALL be caught and returned as a clear validation error, and the request SHALL NOT be processed with invalid dates. The reply SHALL start with `<?xml version="1.0" standalone="yes"?>` and `<Response>`, then echo `<Type>`…`</Type>`, `<Start>`…`</Start>` and `<End>`…`</End>`, each followed by a newline. WHEN the category is null, entries SHALL be named `Category` and an empty `<ReqCategory/>` followed by a newline SHALL be emitted. Otherwise entries SHALL be named `Item` and `<ReqCategory>`…`</ReqCategory>` followed by a newline SHALL hold the category. WHEN `ReqCategory` has no text, the category SHALL be null. The reply SHALL end with `</Response>` followed by a newline.

#### Scenario: Request without category
ID: SWHJ9-R-0832.02
- **GIVEN** a request with a start, an end and an empty ReqCategory
- **WHEN** chart information is requested
- **THEN** the reply echoes type, start and end, holds an empty ReqCategory and names entries Category

#### Scenario: Request with category
ID: SWHJ9-R-0832.03
- **GIVEN** a request with category Cats
- **WHEN** chart information is requested
- **THEN** the reply holds ReqCategory with Cats and names entries Item

#### Scenario: Invalid date
ID: SWHJ9-R-0832.04
- **GIVEN** a request whose start date is 'abc'
- **WHEN** chart information is requested
- **THEN** a clear validation error is returned and no chart data is fetched

### Requirement: Generate the launch document of the rich client [SWHJ9-R-2202]
ID: SWHJ9-R-2202
Recovered from: LDG-L0-1-003
The system SHALL generate a Java Web Start launch document that starts with `<?xml version="1.0" encoding="UTF-8"?>` and a `<jnlp codebase="http://` element whose codebase is the request's server name and server port followed by `/admin">`. It SHALL hold an information block with `<title>Pet Store Admin Rich Client</title>`, `<vendor>J2EE BluePrints</vendor>`, `<description>Example of Java Web Start Enabled Rich Client For a J2EE application</description>` and an empty `<description kind="short"></description>`. It SHALL hold a resources block listing `<j2se version="1.4"/>`, `<j2se version="1.3"/>`, `<jar href="AdminApp.jar"/>`, `<jar href="jaxp.jar"/>` and `<jar href="crimson.jar"/>`. Every request-derived value placed in the document (server name, port, session id) SHALL be escaped for XML, so special characters appear as text and cannot change the document structure.

#### Scenario: Normal request
ID: SWHJ9-R-2202.02
- **GIVEN** a request to server shop.example on port 8080
- **WHEN** the launch document is requested
- **THEN** it starts with the XML declaration and a jnlp element with codebase http://shop.example:8080/admin and holds the information and resources blocks

#### Scenario: Special characters in server name
ID: SWHJ9-R-2202.03
- **GIVEN** a request whose server name contains the characters " and <
- **WHEN** the launch document is requested
- **THEN** those characters appear escaped and the document structure is unchanged

### Requirement: Show the landing page for a GET request [SWHJ9-R-2204]
ID: SWHJ9-R-2204
Recovered from: LDG-L0-1-005
WHEN the admin request processor receives a GET request, the system SHALL show the admin landing page.

#### Scenario: GET request
ID: SWHJ9-R-2204.02
- **GIVEN** an administrator is signed in
- **WHEN** a GET request is sent to the admin request processor
- **THEN** the admin landing page is shown

### Requirement: Behaviour LDG-L0-1-007: include a web module with context root admin
ID: SWHJ9-R-2205
Recovered from: LDG-L0-1-007

The system SHALL include a web module with context root `admin` in the application.

#### Scenario: LDG-L0-1-007 behaviour observed
ID: SWHJ9-R-2205.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL include a web module with context root `admin` in the application.

### Requirement: Administration operations are all or nothing [SWHJ9-R-2207]
ID: SWHJ9-R-2207
Recovered from: LDG-L0-12-001
Every administration operation, whether it reads or changes data, SHALL run as one unit of work that joins the caller's transaction if one exists and otherwise starts a new one, so that its work is all or nothing.

#### Scenario: Failure part way
ID: SWHJ9-R-2207.02
- **GIVEN** an administration operation fails after part of its work
- **WHEN** the operation ends
- **THEN** none of its changes are kept

#### Scenario: Caller already in a transaction
ID: SWHJ9-R-2207.03
- **GIVEN** the caller has a transaction open
- **WHEN** the operation runs
- **THEN** its work is committed or undone together with the caller's work

### Requirement: Fix the About dialog size [SWHJ9-R-2210]
ID: SWHJ9-R-2210
Recovered from: LDG-L0-2-001
The system SHALL show the About dialog at a fixed size of `320` by `150`, which the user cannot resize, with the message text at the top of its content.

#### Scenario: Size
ID: SWHJ9-R-2210.02
- **GIVEN** the About dialog is shown
- **WHEN** the user looks at it
- **THEN** it is 320 wide and 150 high

#### Scenario: Resize
ID: SWHJ9-R-2210.03
- **GIVEN** the About dialog is shown
- **WHEN** the user drags its border
- **THEN** its size does not change

### Requirement: Run the About animation only while visible [SWHJ9-R-2211]
ID: SWHJ9-R-2211
Recovered from: LDG-L0-2-002
WHEN the About dialog is made visible, the system SHALL start its animation. WHEN it is hidden, the system SHALL stop the animation.

#### Scenario: Shown
ID: SWHJ9-R-2211.02
- **GIVEN** the About dialog is hidden
- **WHEN** it is shown
- **THEN** the animation runs

#### Scenario: Hidden
ID: SWHJ9-R-2211.03
- **GIVEN** the About dialog is shown with animation running
- **WHEN** it is hidden
- **THEN** the animation stops

### Requirement: About background gradient [SWHJ9-R-2212]
ID: SWHJ9-R-2212
Recovered from: LDG-L0-2-004
The system SHALL paint the About background as a gradient from white to the colour with red `120`, green `120` and blue `255`.

#### Scenario: Gradient
ID: SWHJ9-R-2212.02
- **GIVEN** the About dialog is shown
- **WHEN** the background is drawn
- **THEN** it blends from white to RGB (120,120,255)

### Requirement: About name font [SWHJ9-R-2213]
ID: SWHJ9-R-2213
Recovered from: LDG-L0-2-005
The system SHALL draw the names in the About dialog in bold Dialog font at size `25`.

#### Scenario: Name font
ID: SWHJ9-R-2213.02
- **GIVEN** a name is shown in the About dialog
- **WHEN** it is drawn
- **THEN** it is in bold Dialog font at size 25

### Requirement: About animation speed [SWHJ9-R-2214]
ID: SWHJ9-R-2214
Recovered from: LDG-L0-2-006
The system SHALL advance the About animation every `80` milliseconds.

#### Scenario: Tick interval
ID: SWHJ9-R-2214.02
- **GIVEN** the About animation is running
- **WHEN** time passes
- **THEN** the animation advances once every 80 ms

### Requirement: Paint the About message label [SWHJ9-R-2218]
ID: SWHJ9-R-2218
Recovered from: LDG-L0-2-013
The system SHALL paint the About message label with a white background at 60% opacity (`0.6f`), then draw its text on top, with smoothed (antialiased) edges.

#### Scenario: Label look
ID: SWHJ9-R-2218.02
- **GIVEN** the About dialog is shown
- **WHEN** the message label is drawn
- **THEN** a translucent white background is drawn first and the antialiased text over it

### Requirement: Align the About message text [SWHJ9-R-2219]
ID: SWHJ9-R-2219
Recovered from: LDG-L0-2-014
The system SHALL center the About message label and show its text in black in the Dialog font.

#### Scenario: Text style
ID: SWHJ9-R-2219.02
- **GIVEN** the About message is shown
- **WHEN** the label is drawn
- **THEN** the text is centered, black and in the Dialog font

### Requirement: Date format of the bar chart panel [SWHJ9-R-2222]
ID: SWHJ9-R-2222
Recovered from: LDG-L0-2-017
The system SHALL show and read the dates of the bar chart panel in the format `MM/dd/yyyy`.

#### Scenario: Shown dates
ID: SWHJ9-R-2222.02
- **GIVEN** the chart start date is 1 January 2001
- **WHEN** the bar chart panel is shown
- **THEN** the start field shows 01/01/2001

### Requirement: Bar chart panel follows action state and data [SWHJ9-R-2223]
ID: SWHJ9-R-2223
Recovered from: LDG-L0-3-001
WHEN actions are disabled, the system SHALL disable the submit button of the bar chart panel. WHEN actions are enabled, it SHALL enable the button. WHEN the bar chart data changes, it SHALL redraw the bar chart.

#### Scenario: Disable
ID: SWHJ9-R-2223.02
- **GIVEN** the submit button is enabled
- **WHEN** actions are disabled
- **THEN** the submit button is disabled

#### Scenario: Enable
ID: SWHJ9-R-2223.03
- **GIVEN** the submit button is disabled
- **WHEN** actions are enabled
- **THEN** the submit button is enabled

#### Scenario: Data changes
ID: SWHJ9-R-2223.04
- **GIVEN** the bar chart is shown
- **WHEN** its data changes
- **THEN** the chart is redrawn with the new data

### Requirement: Place the bar chart tooltip above the pointer [SWHJ9-R-2226]
ID: SWHJ9-R-2226
Recovered from: LDG-L0-3-006
WHEN the bar chart tooltip is shown, the system SHALL place it at the horizontal position of the pointer and with its bottom edge at the vertical position of the pointer, so that it appears above the cursor.

#### Scenario: Tooltip position
ID: SWHJ9-R-2226.02
- **GIVEN** the pointer is at x 100, y 80 and the tooltip is 20 high
- **WHEN** the tooltip is shown
- **THEN** it is placed at x 100 and y 60

### Requirement: Behaviour LDG-L0-3-008: use a chart palette of five RGB colors
ID: SWHJ9-R-2228
Recovered from: LDG-L0-3-008

The system SHALL use a chart palette of five RGB colors: `(170,170,178)`, `(170,139,232)`, `(229,223,129)`, `(136,184,224)`, `(142,232,158)`.

#### Scenario: LDG-L0-3-008 behaviour observed
ID: SWHJ9-R-2228.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL use a chart palette of five RGB colors: `(170,170,178)`, `(170,139,232)`, `(229,223,129)`, `(136,184,224)`, `(142,232,158)`.

### Requirement: Give new charts a grey background [SWHJ9-R-2230]
ID: SWHJ9-R-2230
Recovered from: LDG-L0-3-010
The system SHALL give every newly created chart a background colour of RGB (196,194,195).

#### Scenario: Pie chart background
ID: SWHJ9-R-2230.02
- **GIVEN** the admin client shows the sales tab
- **WHEN** the pie chart is displayed
- **THEN** its background colour is RGB (196,194,195)

#### Scenario: Bar chart background
ID: SWHJ9-R-2230.03
- **GIVEN** the admin client shows the sales tab
- **WHEN** the bar chart is displayed
- **THEN** its background colour is RGB (196,194,195)

### Requirement: Behaviour LDG-L0-3-013: format order dates as MM/dd/yyyy
ID: SWHJ9-R-2233
Recovered from: LDG-L0-3-013

The system SHALL format order dates as `MM/dd/yyyy`.

#### Scenario: LDG-L0-3-013 behaviour observed
ID: SWHJ9-R-2233.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL format order dates as `MM/dd/yyyy`.

### Requirement: Behaviour LDG-L0-3-014: , WHEN the orders model is created, offer
ID: SWHJ9-R-2234
Recovered from: LDG-L0-3-014

The system SHALL, WHEN the orders model is created, offer status choices `APPROVED`, `COMPLETED`, `DENIED` in that order.

#### Scenario: LDG-L0-3-014 behaviour observed
ID: SWHJ9-R-2234.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the orders model is created, offer status choices `APPROVED`, `COMPLETED`, `DENIED` in that order.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the orders model is created, offer status choices `APPROVED`, `COMPLETED`, `DENIED` in that order.

### Requirement: Type the orders table columns [SWHJ9-R-2235]
ID: SWHJ9-R-2235
Recovered from: LDG-L0-3-015
The system SHALL treat the five columns of the orders table as: column 0 whole number, column 1 text, column 2 date, column 3 decimal number, column 4 text. GIVEN any other column index, THEN the system SHALL treat it as a generic value and write the message `This shouldn't happen: (col). Defaulting to Object.class` to the error output.

#### Scenario: Known column types
ID: SWHJ9-R-2235.02
- **GIVEN** the orders table
- **WHEN** the type of column 0, 1, 2, 3 and 4 is asked
- **THEN** they are whole number, text, date, decimal number and text in that order

#### Scenario: Unknown column
ID: SWHJ9-R-2235.03
- **GIVEN** the orders table
- **WHEN** the type of a column index beyond the five columns is asked
- **THEN** a generic value type is used and the message `This shouldn't happen: (col). Defaulting to Object.class` is written to the error output

### Requirement: Show as many rows as there are orders [SWHJ9-R-2236]
ID: SWHJ9-R-2236
Recovered from: LDG-L0-3-016
The system SHALL show in the orders table one row per order currently held, and no rows when there is no order data.

#### Scenario: Rows match orders
ID: SWHJ9-R-2236.02
- **GIVEN** 3 orders are loaded
- **WHEN** the table is shown
- **THEN** 3 rows are shown

#### Scenario: No data
ID: SWHJ9-R-2236.03
- **GIVEN** no order data has been loaded
- **WHEN** the table is shown
- **THEN** 0 rows are shown

### Requirement: Behaviour LDG-L0-3-017: , in view mode, make no cell editable
ID: SWHJ9-R-2237
Recovered from: LDG-L0-3-017

The system SHALL, in view mode, make no cell editable (`false`).

#### Scenario: LDG-L0-3-017 behaviour observed
ID: SWHJ9-R-2237.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, in view mode, make no cell editable (`false`).

### Requirement: Behaviour LDG-L0-3-018: , in approve mode, make only column 4
ID: SWHJ9-R-2238
Recovered from: LDG-L0-3-018

The system SHALL, in approve mode, make only column `4` (status) editable.

#### Scenario: LDG-L0-3-018 behaviour observed
ID: SWHJ9-R-2238.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, in approve mode, make only column `4` (status) editable.

### Requirement: Protect chart dates from outside changes [SWHJ9-R-2239]
ID: SWHJ9-R-2239
Recovered from: LDG-L0-3-020
The system SHALL ensure that changing a start or end date obtained from a chart does not change the dates the chart holds.

#### Scenario: Altered copy
ID: SWHJ9-R-2239.02
- **GIVEN** a chart with start date 1/1/2001
- **WHEN** the start date is read and the read value is changed
- **THEN** the chart still has start date 1/1/2001

### Requirement: Show new pie chart data [SWHJ9-R-2241]
ID: SWHJ9-R-2241
Recovered from: LDG-L0-3-022
The system SHALL, WHEN new pie chart data is received, hold it as the sales data of the pie chart, recompute the category labels from it on next use, and tell the pie chart panel that its data changed so that the chart is redrawn.

#### Scenario: Pie data replaced
ID: SWHJ9-R-2241.02
- **GIVEN** the pie chart shows old data
- **WHEN** new pie chart data is received
- **THEN** the pie chart is redrawn from the new data and its category labels match the new data

### Requirement: Show new bar chart data [SWHJ9-R-2242]
ID: SWHJ9-R-2242
Recovered from: LDG-L0-3-023
The system SHALL, WHEN new bar chart data is received, hold it as the sales data of the bar chart, recompute the category labels from it on next use, and tell the bar chart panel that its data changed so that the chart is redrawn.

#### Scenario: Bar data replaced
ID: SWHJ9-R-2242.02
- **GIVEN** the bar chart shows old data
- **WHEN** new bar chart data is received
- **THEN** the bar chart is redrawn from the new data and its category labels match the new data

### Requirement: Exit the application [SWHJ9-R-2244]
ID: SWHJ9-R-2244
Recovered from: LDG-L0-4-004
The system SHALL, WHEN the user performs the exit action, terminate the application with exit code `0`.

#### Scenario: Exit chosen
ID: SWHJ9-R-2244.02
- **GIVEN** the admin client is open
- **WHEN** the user chooses Exit Pet Store Admin
- **THEN** the application ends with exit code 0

### Requirement: Switch the view to orders [SWHJ9-R-2245]
ID: SWHJ9-R-2245
Recovered from: LDG-L0-4-005
The system SHALL, WHEN the user chooses the orders action, remove the sales tabs from view if they are shown, show the orders tabs in the centre of the window if they are not shown, and redraw the window, without blocking the user interface.

#### Scenario: From sales to orders
ID: SWHJ9-R-2245.02
- **GIVEN** the sales tabs are shown
- **WHEN** the user chooses Orders
- **THEN** the sales tabs disappear and the orders tabs appear in the centre

#### Scenario: Orders already shown
ID: SWHJ9-R-2245.03
- **GIVEN** the orders tabs are shown
- **WHEN** the user chooses Orders
- **THEN** the orders tabs remain shown once and the window is redrawn

### Requirement: Switch the view to sales [SWHJ9-R-2246]
ID: SWHJ9-R-2246
Recovered from: LDG-L0-4-006
The system SHALL, WHEN the user chooses the sales action, remove the orders tabs from view if they are shown, show the sales tabs in the centre of the window if they are not shown, and redraw the window, without blocking the user interface.

#### Scenario: From orders to sales
ID: SWHJ9-R-2246.02
- **GIVEN** the orders tabs are shown
- **WHEN** the user chooses Sales
- **THEN** the orders tabs disappear and the sales tabs appear in the centre

#### Scenario: Sales already shown
ID: SWHJ9-R-2246.03
- **GIVEN** the sales tabs are shown
- **WHEN** the user chooses Sales
- **THEN** the sales tabs remain shown once and the window is redrawn

### Requirement: Behaviour LDG-L0-4-007: define the order statuses PENDING, DENIED, APPROVED and
ID: SWHJ9-R-2247
Recovered from: LDG-L0-4-007

The system SHALL define the order statuses `PENDING`, `DENIED`, `APPROVED` and `COMPLETED`.

#### Scenario: LDG-L0-4-007 behaviour observed
ID: SWHJ9-R-2247.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL define the order statuses `PENDING`, `DENIED`, `APPROVED` and `COMPLETED`.

### Requirement: Create an order only with an allowed status [SWHJ9-R-2248]
ID: SWHJ9-R-2248
Recovered from: LDG-L0-4-008
The system SHALL, WHEN an order is created from an id, a user id, a date, an amount and a status text, check that the status text equals one of `PENDING`, `DENIED`, `APPROVED` or `COMPLETED`, and only then keep the id, user id, date, amount and status. A status text matching none of the four SHALL be refused with an illegal-argument error and no order is created. A status with matching text SHALL be accepted however the text was produced.

#### Scenario: Valid status
ID: SWHJ9-R-2248.02
- **GIVEN** an id, user id, date and amount
- **WHEN** an order is created with status text APPROVED
- **THEN** the order exists holding all five values

#### Scenario: Status text built at run time
ID: SWHJ9-R-2248.03
- **GIVEN** a status text assembled from characters equal to DENIED
- **WHEN** an order is created with it
- **THEN** the order is accepted

#### Scenario: Unknown status
ID: SWHJ9-R-2248.04
- **GIVEN** an id, user id, date and amount
- **WHEN** an order is created with status text SHIPPED
- **THEN** an illegal-argument error is raised and no order is created

### Requirement: Sales entry with revenue only has order count -1 [SWHJ9-R-2251]
ID: SWHJ9-R-2251
Recovered from: LDG-L0-4-012
The system SHALL report an order count of `-1` for a sales entry that was created with a category and a revenue only.

#### Scenario: Revenue entry
ID: SWHJ9-R-2251.02
- **GIVEN** a sales entry for category Cats with revenue 10.5
- **WHEN** its order count is read
- **THEN** it is -1

### Requirement: Sales entry with order count only has revenue -1 [SWHJ9-R-2252]
ID: SWHJ9-R-2252
Recovered from: LDG-L0-4-013
The system SHALL report a revenue of `-1.0f` for a sales entry that was created with a category and an order count only.

#### Scenario: Order-count entry
ID: SWHJ9-R-2252.02
- **GIVEN** a sales entry for category Cats with order count 5
- **WHEN** its revenue is read
- **THEN** it is -1.0

### Requirement: Show the pie chart tooltip above the pointer [SWHJ9-R-2256]
ID: SWHJ9-R-2256
Recovered from: LDG-L0-5-005
The system SHALL place the pie chart tooltip at the horizontal position of the pointer, with its bottom edge at the vertical position of the pointer, so that it appears above the cursor.

#### Scenario: Tooltip position
ID: SWHJ9-R-2256.02
- **GIVEN** the pointer is at x=100, y=80 over a slice and the tooltip is 20 high
- **WHEN** the tooltip is shown
- **THEN** it is placed at x=100, y=60

### Requirement: Show a neutral initial status message [SWHJ9-R-2258]
ID: SWHJ9-R-2258
Recovered from: LDG-L0-5-007
The system SHALL, WHEN the status bar is created, show the neutral initial message `Ready` and not the debugging text `TEST`.

#### Scenario: Initial status
ID: SWHJ9-R-2258.02
- **GIVEN** the admin client has just started
- **WHEN** the status bar is first shown
- **THEN** it shows Ready and not TEST

### Requirement: Show status bar messages [SWHJ9-R-2259]
ID: SWHJ9-R-2259
Recovered from: LDG-L0-5-008
The system SHALL, WHEN a status bar message is set, show a single space ` ` if the message is null and otherwise show the message, and then redraw the status bar.

#### Scenario: Message set
ID: SWHJ9-R-2259.02
- **GIVEN** the status bar is shown
- **WHEN** the message Updating data on the server... is set
- **THEN** that text is shown

#### Scenario: Null message
ID: SWHJ9-R-2259.03
- **GIVEN** the status bar shows a message
- **WHEN** the message is set to null
- **THEN** a single space is shown

### Requirement: Store values written to a wrapped table [SWHJ9-R-2261]
ID: SWHJ9-R-2261
Recovered from: LDG-L0-5-011
The system SHALL, WHEN a value is written to a table that wraps another table data source, store the value in that underlying source at the same row and column.

#### Scenario: Write through
ID: SWHJ9-R-2261.02
- **GIVEN** a table wrapping an underlying data source
- **WHEN** a value is written at row 2, column 4
- **THEN** the underlying source holds that value at row 2, column 4

### Requirement: Lay out sortable column headers [SWHJ9-R-2268]
ID: SWHJ9-R-2268
Recovered from: LDG-L0-5-018
The system SHALL, in the default header of a sortable table, centre the label horizontally and place its text to the left of the sort arrow.

#### Scenario: Header layout
ID: SWHJ9-R-2268.02
- **GIVEN** a sorted column header with an arrow
- **WHEN** the header is drawn
- **THEN** the label is horizontally centred and the text is left of the arrow

### Requirement: Stop the work queue [SWHJ9-R-2272]
ID: SWHJ9-R-2272
Recovered from: LDG-L0-6-003
The system SHALL, WHEN the work queue is stopped, run no further queued items and let the waiting processing end.

#### Scenario: Stop while waiting
ID: SWHJ9-R-2272.02
- **GIVEN** the queue is empty and processing is waiting
- **WHEN** the queue is stopped
- **THEN** the processing ends and no item runs

#### Scenario: Stop with items left
ID: SWHJ9-R-2272.03
- **GIVEN** items are still queued
- **WHEN** the queue is stopped
- **THEN** the remaining items do not run

### Requirement: Restrict the administration request entry point [SWHJ9-R-2274]
ID: SWHJ9-R-2274
Recovered from: LDG-L0-6-007
The system SHALL make the administration request entry point available only to signed-in users holding the administrator role, and SHALL refuse every other caller.

#### Scenario: Administrator
ID: SWHJ9-R-2274.02
- **GIVEN** a signed-in user with the administrator role
- **WHEN** the user calls the administration request entry point
- **THEN** the request is processed

#### Scenario: Anonymous
ID: SWHJ9-R-2274.03
- **GIVEN** a caller who is not signed in
- **WHEN** the caller calls the entry point
- **THEN** the request is refused

#### Scenario: Other role
ID: SWHJ9-R-2274.04
- **GIVEN** a signed-in user without the administrator role
- **WHEN** the user calls the entry point
- **THEN** the request is refused

### Requirement: Launch and logout buttons on the landing page [SWHJ9-R-2277]
ID: SWHJ9-R-2277
Recovered from: LDG-L0-6-016
The system SHALL show on the admin landing page a button labelled `Launch Rich Client` with the text `To launch the JAVA Web Start based Rich Client click here :`, which on submit sends the administration request to open the rich client order management, and a button labelled `logout` with the text `To logout of Pet Store Admin click here :`, which on submit sends the administration request to log out.

#### Scenario: Launch
ID: SWHJ9-R-2277.02
- **GIVEN** the landing page is shown
- **WHEN** the administrator submits Launch Rich Client
- **THEN** the administration request for the order management screen is sent

#### Scenario: Logout
ID: SWHJ9-R-2277.03
- **GIVEN** the landing page is shown
- **WHEN** the administrator submits logout
- **THEN** the administration request to log out is sent

### Requirement: Report admin facade failures with their message [SWHJ9-R-2281]
ID: SWHJ9-R-2281
Recovered from: LDG-L0-7-011
The system SHALL, WHEN an order administration failure is raised with a message, report that failure to the caller as a failure that carries the given message.

#### Scenario: Failure with message
ID: SWHJ9-R-2281.02
- **GIVEN** an administration operation fails with the message `boom`
- **WHEN** the caller receives the failure
- **THEN** the failure carries the message `boom`

### Requirement: Behaviour LDG-L1-1-005: list in the approve table model only orders
ID: SWHJ9-R-2286
Recovered from: LDG-L1-1-005

The system SHALL list in the approve table model only orders with status `PENDING`.

#### Scenario: LDG-L1-1-005 behaviour observed
ID: SWHJ9-R-2286.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL list in the approve table model only orders with status `PENDING`.

### Requirement: Provide the chart category labels [SWHJ9-R-2287]
ID: SWHJ9-R-2287
Recovered from: LDG-L1-1-007
The system SHALL provide no category labels for a chart that has no sales data; otherwise it SHALL provide the category labels taken from the sales data, in the same order, and keep the same labels until new sales data replaces them.

#### Scenario: No sales
ID: SWHJ9-R-2287.02
- **GIVEN** a chart with no sales data
- **WHEN** category labels are requested
- **THEN** none are provided

#### Scenario: With sales
ID: SWHJ9-R-2287.03
- **GIVEN** sales for Cats, Dogs and Fish
- **WHEN** category labels are requested
- **THEN** Cats, Dogs and Fish are provided

### Requirement: Look up the orders of a category [SWHJ9-R-2288]
ID: SWHJ9-R-2288
Recovered from: LDG-L1-1-008
The system SHALL return `0f` as the orders for a category when the chart has no sales data or no entry matches the category; otherwise it SHALL return the orders of the last matching entry.

#### Scenario: No match
ID: SWHJ9-R-2288.02
- **GIVEN** sales for Cats and Dogs
- **WHEN** orders for Fish are requested
- **THEN** 0 is returned

#### Scenario: Duplicate category
ID: SWHJ9-R-2288.03
- **GIVEN** two entries for Cats with orders 3 and 7
- **WHEN** orders for Cats are requested
- **THEN** 7 is returned

### Requirement: Look up the revenue of a category [SWHJ9-R-2289]
ID: SWHJ9-R-2289
Recovered from: LDG-L1-1-009
The system SHALL return `0f` as the revenue for a category when the chart has no sales data or no entry matches the category; otherwise it SHALL return the revenue of the last matching entry.

#### Scenario: No match
ID: SWHJ9-R-2289.02
- **GIVEN** sales for Cats and Dogs
- **WHEN** revenue for Fish is requested
- **THEN** 0 is returned

#### Scenario: Duplicate category
ID: SWHJ9-R-2289.03
- **GIVEN** two entries for Cats with revenue 30.0 and 70.0
- **WHEN** revenue for Cats is requested
- **THEN** 70.0 is returned

### Requirement: Behaviour LDG-L1-2-001: begin every request document sent to the pet
ID: SWHJ9-R-2290
Recovered from: LDG-L1-2-001

The system SHALL begin every request document sent to the pet store with the XML declaration header `<?xml version="1.0" encoding="ISO-8859-1" standalone="yes"?>`.

#### Scenario: LDG-L1-2-001 behaviour observed
ID: SWHJ9-R-2290.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL begin every request document sent to the pet store with the XML declaration header `<?xml version="1.0" encoding="ISO-8859-1" standalone="yes"?>`.

### Requirement: Report a failed connection setup [SWHJ9-R-2291]
ID: SWHJ9-R-2291
Recovered from: LDG-L1-2-003
The system SHALL build the address of the store server's administration request endpoint from the host, the port and the session id it is given. WHEN that address or the XML document builder cannot be created, the system SHALL report the failure to the caller, log it, and not continue with an unusable connection.

#### Scenario: Valid setup
ID: SWHJ9-R-2291.02
- **GIVEN** a host, a port and a session id
- **WHEN** setup is done
- **THEN** requests are directed to the administration endpoint of that host and port, within that session

#### Scenario: Malformed address
ID: SWHJ9-R-2291.03
- **GIVEN** a host that yields a malformed address
- **WHEN** setup is done
- **THEN** the caller is told the setup failed, the cause is logged, and no request is sent

### Requirement: Behaviour LDG-L1-2-005: build each request as the XML header, then
ID: SWHJ9-R-2292
Recovered from: LDG-L1-2-005

The system SHALL build each request as the XML header, then `<Request>` and a newline, then the body, then `</Request>` and a newline.

#### Scenario: LDG-L1-2-005 behaviour observed
ID: SWHJ9-R-2292.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL build each request as the XML header, then `<Request>` and a newline, then the body, then `</Request>` and a newline.

### Requirement: Read a whole number from a reply [SWHJ9-R-2293]
ID: SWHJ9-R-2293
Recovered from: LDG-L1-2-008
The system SHALL read a whole number from the text of a reply node and return `-1` when it cannot be read.

#### Scenario: Valid number
ID: SWHJ9-R-2293.02
- **GIVEN** a node with text 42
- **WHEN** it is read as a whole number
- **THEN** 42 is returned

#### Scenario: Unreadable
ID: SWHJ9-R-2293.03
- **GIVEN** a node with text abc
- **WHEN** it is read as a whole number
- **THEN** -1 is returned

### Requirement: Read a decimal number from a reply [SWHJ9-R-2294]
ID: SWHJ9-R-2294
Recovered from: LDG-L1-2-009
The system SHALL read a decimal number from the text of a reply node and return `-1.0f` when it cannot be read.

#### Scenario: Valid decimal
ID: SWHJ9-R-2294.02
- **GIVEN** a node with text 12.5
- **WHEN** it is read as a decimal
- **THEN** 12.5 is returned

#### Scenario: Unreadable
ID: SWHJ9-R-2294.03
- **GIVEN** a node with text abc
- **WHEN** it is read as a decimal
- **THEN** -1.0 is returned

### Requirement: Behaviour LDG-L1-2-010: return an attribute's value if the node has
ID: SWHJ9-R-2295
Recovered from: LDG-L1-2-010

The system SHALL return an attribute's value if the node has attributes and the named attribute exists; otherwise `null`.

#### Scenario: LDG-L1-2-010 behaviour observed
ID: SWHJ9-R-2295.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL return an attribute's value if the node has attributes and the named attribute exists; otherwise `null`.

### Requirement: Recognise an order status text [SWHJ9-R-2296]
ID: SWHJ9-R-2296
Recovered from: LDG-L1-2-011
The system SHALL map the status texts `PENDING`, `APPROVED`, `DENIED` and `COMPLETED` to the corresponding order status and SHALL yield no status for any other text. WHEN the status text is missing (null), the system SHALL treat it like any other unrecognised text and yield no status, without raising an error.

#### Scenario: Known status text
ID: SWHJ9-R-2296.02
- **GIVEN** the status text is APPROVED
- **WHEN** the text is converted to an order status
- **THEN** the Approved order status is returned

#### Scenario: Unknown status text
ID: SWHJ9-R-2296.03
- **GIVEN** the status text is SHIPPED
- **WHEN** the text is converted to an order status
- **THEN** no status is returned

#### Scenario: Missing status text
ID: SWHJ9-R-2296.04
- **GIVEN** the status text is missing
- **WHEN** the text is converted to an order status
- **THEN** no status is returned and no error is raised

### Requirement: Behaviour LDG-L1-2-014: GIVEN a non-null value WHEN appending an element
ID: SWHJ9-R-2297
Recovered from: LDG-L1-2-014

GIVEN a non-null value WHEN appending an element THEN the system SHALL emit `<tag>value</tag>` followed by a newline. GIVEN a null value THEN the system SHALL emit `<tag/>` without a newline.

#### Scenario: LDG-L1-2-014 behaviour observed
ID: SWHJ9-R-2297.01
- **GIVEN** a non-null value
- **WHEN** appending an element
- **THEN** the outcome stated in the requirement holds: GIVEN a non-null value WHEN appending an element THEN the system SHALL emit `<tag>value</tag>` followed by a newline.

### Requirement: Show localized text with a fallback [SWHJ9-R-2299]
ID: SWHJ9-R-2299
Recovered from: LDG-L1-3-001
The system SHALL return the localized text for a given text key. WHEN the key is missing or the lookup fails, the system SHALL log the problem and SHALL return the key itself as the text.

#### Scenario: Key found
ID: SWHJ9-R-2299.02
- **GIVEN** a text key that has a localized text
- **WHEN** the text is requested
- **THEN** the localized text is returned

#### Scenario: Key missing
ID: SWHJ9-R-2299.03
- **GIVEN** a text key without a localized text
- **WHEN** the text is requested
- **THEN** the problem is logged and the key itself is returned

#### Scenario: Lookup fails
ID: SWHJ9-R-2299.04
- **GIVEN** the localized texts cannot be read
- **WHEN** a text is requested
- **THEN** the failure is logged and the key itself is returned, with no error shown to the user

### Requirement: Keep the Orders selection state in step [SWHJ9-R-2300]
ID: SWHJ9-R-2300
Recovered from: LDG-L1-3-004
The system SHALL mark the Orders choice (menu item and toolbar button) as selected WHEN it becomes selected and as not selected WHEN it becomes deselected, so that every control offering Orders shows the same state.

#### Scenario: Orders chosen
ID: SWHJ9-R-2300.02
- **GIVEN** the Orders menu item is not selected
- **WHEN** the user selects it
- **THEN** the Orders toolbar button also shows as selected

#### Scenario: Orders deselected
ID: SWHJ9-R-2300.03
- **GIVEN** the Orders choice is selected
- **WHEN** the sales view is chosen instead
- **THEN** the Orders menu item and toolbar button both show as not selected

### Requirement: Keep the Sales selection state in step [SWHJ9-R-2301]
ID: SWHJ9-R-2301
Recovered from: LDG-L1-3-005
The system SHALL mark the Sales choice (menu item and toolbar button) as selected WHEN it becomes selected and as not selected WHEN it becomes deselected, so that every control offering Sales shows the same state.

#### Scenario: Sales chosen
ID: SWHJ9-R-2301.02
- **GIVEN** the Sales menu item is not selected
- **WHEN** the user selects it
- **THEN** the Sales toolbar button also shows as selected

#### Scenario: Sales deselected
ID: SWHJ9-R-2301.03
- **GIVEN** the Sales choice is selected
- **WHEN** the orders view is chosen instead
- **THEN** the Sales menu item and toolbar button both show as not selected

### Requirement: Run user requests without blocking the window [SWHJ9-R-2304]
ID: SWHJ9-R-2304
Recovered from: LDG-L1-3-009
The system SHALL, WHEN the user performs an action that needs the server, run the request in the background so that the window stays responsive while the request is processed.

#### Scenario: Window responsive during request
ID: SWHJ9-R-2304.02
- **GIVEN** the user has started a refresh that takes several seconds
- **WHEN** the user moves or redraws the window
- **THEN** the window responds normally until the result arrives

### Requirement: Deliver the result of a request, or only its error [SWHJ9-R-2305]
ID: SWHJ9-R-2305
Recovered from: LDG-L1-3-010
The system SHALL, WHEN a background request completes successfully, deliver its result to the part of the screen that asked for it. WHEN the request fails, the system SHALL show the error to the user and SHALL NOT deliver any result, neither the previous nor a stale value.

#### Scenario: Request succeeds
ID: SWHJ9-R-2305.02
- **GIVEN** a request that returns data
- **WHEN** it completes
- **THEN** the screen shows the returned data

#### Scenario: Request fails
ID: SWHJ9-R-2305.03
- **GIVEN** a request that raises an error
- **WHEN** it runs
- **THEN** the error is shown and the data on screen is not replaced by a previous or stale value

### Requirement: Show the result when a request completes [SWHJ9-R-2306]
ID: SWHJ9-R-2306
Recovered from: LDG-L1-3-011
The system SHALL, WHEN a background request completes successfully, hand the returned value to the screen so that it is shown to the user.

#### Scenario: Returned value shown
ID: SWHJ9-R-2306.02
- **GIVEN** a request that returns a list of orders
- **WHEN** the request completes
- **THEN** the screen shows those orders

### Requirement: Compare two table cells for sorting [SWHJ9-R-2311]
ID: SWHJ9-R-2311
Recovered from: LDG-L1-4-004
The system SHALL compare two cells so that: both empty gives `0`; only the first empty gives `-1` (empty is less than everything); only the second empty gives `1`. Cells of any numeric column, whatever the specific numeric type, SHALL be compared by numeric value giving `-1`, `1` or `0`. Cells of a date column SHALL be compared by point in time giving `-1`, `1` or `0`.

#### Scenario: Both cells empty
ID: SWHJ9-R-2311.02
- **GIVEN** two empty cells
- **WHEN** they are compared
- **THEN** the result is 0

#### Scenario: First cell empty
ID: SWHJ9-R-2311.03
- **GIVEN** an empty cell and a filled cell
- **WHEN** the empty cell is compared first
- **THEN** the result is -1

#### Scenario: Second cell empty
ID: SWHJ9-R-2311.04
- **GIVEN** a filled cell and an empty cell
- **WHEN** the filled cell is compared first
- **THEN** the result is 1

#### Scenario: Whole and decimal numbers
ID: SWHJ9-R-2311.05
- **GIVEN** a column of whole numbers and a column of decimal numbers
- **WHEN** 5 is compared with 7 and 7.5 with 7.25
- **THEN** the results are -1 and 1

#### Scenario: Dates
ID: SWHJ9-R-2311.06
- **GIVEN** a date column
- **WHEN** an earlier date is compared with a later date
- **THEN** the result is -1

### Requirement: Compare rows by the chosen sorting columns [SWHJ9-R-2312]
ID: SWHJ9-R-2312
Recovered from: LDG-L1-4-006
The system SHALL compare two rows by each chosen sorting column in order, the first non-zero result deciding, and SHALL give `0` if all are equal. WHEN the order is descending, the system SHALL negate the result.

#### Scenario: Second column breaks a tie
ID: SWHJ9-R-2312.02
- **GIVEN** two rows equal in the first sorting column and different in the second
- **WHEN** they are compared ascending
- **THEN** the second column decides

#### Scenario: All equal
ID: SWHJ9-R-2312.03
- **GIVEN** two rows equal in all sorting columns
- **WHEN** they are compared
- **THEN** the result is 0

#### Scenario: Descending
ID: SWHJ9-R-2312.04
- **GIVEN** two rows where the first is smaller
- **WHEN** they are compared descending
- **THEN** the result is positive

### Requirement: Start a sorted view in original row order [SWHJ9-R-2313]
ID: SWHJ9-R-2313
Recovered from: LDG-L1-4-007
The system SHALL, WHEN the data of a sortable table is read again, give the sorted view exactly one position for each row of the data, initially in the original row order.

#### Scenario: Rows added
ID: SWHJ9-R-2313.02
- **GIVEN** a sorted table of 3 rows
- **WHEN** the data changes to 5 rows
- **THEN** the view shows 5 rows, in original order until sorted again

### Requirement: Keep the sorted view in step with the data [SWHJ9-R-2314]
ID: SWHJ9-R-2314
Recovered from: LDG-L1-4-009
The system SHALL, WHEN the number of rows in the sorted view differs from the number of rows in the data, rebuild the sorted view from the data before continuing, or report an explicit error. It SHALL NOT continue with a mismatched view.

#### Scenario: Data grew unnoticed
ID: SWHJ9-R-2314.02
- **GIVEN** a sorted view built for 3 rows while the data now has 4
- **WHEN** a value is read or a sort is requested
- **THEN** the view is rebuilt for 4 rows before the read or sort proceeds

### Requirement: Sort rows stably on request [SWHJ9-R-2315]
ID: SWHJ9-R-2315
Recovered from: LDG-L1-4-010
The system SHALL, WHEN a sort is requested, first make sure the view matches the data and then order the rows so that rows that compare equal keep their previous relative order.

#### Scenario: Equal rows keep order
ID: SWHJ9-R-2315.02
- **GIVEN** rows A, B, C where A and C have equal sort values
- **WHEN** the table is sorted by that value
- **THEN** A stays before C

### Requirement: Order and merge rows stably [SWHJ9-R-2316]
ID: SWHJ9-R-2316
Recovered from: LDG-L1-4-012
The system SHALL leave a table with fewer than `2` rows unchanged. WHEN sorting, the system SHALL place a row from the lower part before an equal row from the upper part, so the order of equal rows is stable, and an already ordered table SHALL stay as it is.

#### Scenario: Single row
ID: SWHJ9-R-2316.02
- **GIVEN** a table with 1 row
- **WHEN** it is sorted
- **THEN** it is unchanged

#### Scenario: Already ordered
ID: SWHJ9-R-2316.03
- **GIVEN** a table whose rows are already in sort order
- **WHEN** it is sorted
- **THEN** the order is unchanged

#### Scenario: Equal values
ID: SWHJ9-R-2316.04
- **GIVEN** two rows with equal sort values
- **WHEN** sorted
- **THEN** they keep their earlier relative order

### Requirement: Read cells of a sorted table [SWHJ9-R-2318]
ID: SWHJ9-R-2318
Recovered from: LDG-L1-4-014
The system SHALL, WHEN a cell value of a sorted table is read, first make sure the view matches the data and then return the value of the underlying row that the displayed row stands for.

#### Scenario: Read after sort
ID: SWHJ9-R-2318.02
- **GIVEN** a table sorted so that the underlying 3rd row is shown first
- **WHEN** the first displayed row is read
- **THEN** the value of the underlying 3rd row is returned

### Requirement: Sort ascending by default [SWHJ9-R-2319]
ID: SWHJ9-R-2319
Recovered from: LDG-L1-4-016
The system SHALL, WHEN the table is sorted by a column without a stated direction, sort ascending.

#### Scenario: No direction given
ID: SWHJ9-R-2319.02
- **GIVEN** a table with numbers 3, 1, 2 in a column
- **WHEN** it is sorted by that column without a direction
- **THEN** the rows show 1, 2, 3

### Requirement: Sort the table by one column [SWHJ9-R-2320]
ID: SWHJ9-R-2320
Recovered from: LDG-L1-4-017
The system SHALL, WHEN the table is sorted by a column, remember that column and the direction, use only that column as the sort criterion in place of earlier ones, sort the rows and tell the table's viewers that the table changed so it is redrawn.

#### Scenario: Replaces earlier sort
ID: SWHJ9-R-2320.02
- **GIVEN** a table sorted by Date
- **WHEN** the user sorts by Amount descending
- **THEN** rows are ordered by Amount descending only and the table is redrawn

### Requirement: Behaviour LDG-L10-1-001: start every XML reply of the admin rich-client
ID: SWHJ9-R-2321
Recovered from: LDG-L10-1-001

The system SHALL start every XML reply of the admin rich-client request endpoint with the header `<?xml version="1.0" standalone="yes"?>` followed by `<Response>`.

#### Scenario: LDG-L10-1-001 behaviour observed
ID: SWHJ9-R-2321.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL start every XML reply of the admin rich-client request endpoint with the header `<?xml version="1.0" standalone="yes"?>` followed by `<Response>`.

### Requirement: Behaviour LDG-L10-1-002: handle a GET request to the admin rich-client
ID: SWHJ9-R-2322
Recovered from: LDG-L10-1-002

The system SHALL handle a GET request to the admin rich-client request endpoint exactly as a POST request.

#### Scenario: LDG-L10-1-002 behaviour observed
ID: SWHJ9-R-2322.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL handle a GET request to the admin rich-client request endpoint exactly as a POST request.

### Requirement: Behaviour LDG-L10-1-005: , WHEN the request XML is parsed, dispatch
ID: SWHJ9-R-2323
Recovered from: LDG-L10-1-005

The system SHALL, WHEN the request XML is parsed, dispatch on the first `Type` element: `GETORDERS` returns the orders listing; `UPDATESTATUS` updates order statuses; `REVENUE` or `ORDERS` returns chart information for that type.

#### Scenario: LDG-L10-1-005 behaviour observed
ID: SWHJ9-R-2323.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the request XML is parsed, dispatch on the first `Type` element: `GETORDERS` returns the orders listing; `UPDATESTATUS` updates order statuses; `REVENUE` or `ORDERS` returns chart information for that type.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the request XML is parsed, dispatch on the first `Type` element: `GETORDERS` returns the orders listing; `UPDATESTATUS` updates order statuses; `REVENUE` or `ORDERS` returns chart information for that type.

### Requirement: Behaviour LDG-L10-1-006: , WHEN the Type is any other value
ID: SWHJ9-R-2324
Recovered from: LDG-L10-1-006

The system SHALL, WHEN the Type is any other value, reply `<Error>Unable to process request : Unknown request type - ` followed by the type and `</Error>` then `</Response>`. The system SHALL, WHEN a parser configuration, SAX parse or IO failure occurs, return in the reply `<Error>Exception while processing : ` followed by the exception message and `. Please try again</Error>` then `</Response>`, without throwing.

#### Scenario: LDG-L10-1-006 behaviour observed
ID: SWHJ9-R-2324.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the Type is any other value, reply `<Error>Unable to process request : Unknown request type - ` followed by the type and `</Error>` then `</Response>`
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the Type is any other value, reply `<Error>Unable to process request : Unknown request type - ` followed by the type and `</Error>` then `</Response>`.

### Requirement: Retrieve orders of all statuses in a fixed order [SWHJ9-R-2327]
ID: SWHJ9-R-2327
Recovered from: LDG-L2-1-007
The system SHALL retrieve the orders for the statuses `PENDING`, `APPROVED`, `DENIED` and `COMPLETED`, in that order, and SHALL combine them into one list in that same order.

#### Scenario: Combined order
ID: SWHJ9-R-2327.02
- **GIVEN** the server holds orders of all four statuses
- **WHEN** orders are retrieved
- **THEN** one list is returned with the pending orders first, then approved, denied and completed

### Requirement: Stay open when the server cannot be reached [SWHJ9-R-2328]
ID: SWHJ9-R-2328
Recovered from: LDG-L2-1-008
The system SHALL, WHEN communication with the server fails, show an error dialog with the localized server-error title and the error message, keep the application open with the user's current data intact, re-enable the actions and let the user retry.

#### Scenario: Server unreachable
ID: SWHJ9-R-2328.02
- **GIVEN** the server cannot be reached
- **WHEN** the user refreshes
- **THEN** an error dialog with the localized title and the error message is shown, the window stays open with the data unchanged

#### Scenario: Retry
ID: SWHJ9-R-2328.03
- **GIVEN** the error dialog was closed
- **WHEN** the user refreshes again
- **THEN** the request is sent again and the actions are enabled

### Requirement: Show a failed approval or status change [SWHJ9-R-2332]
ID: SWHJ9-R-2332
Recovered from: LDG-L2-1-012
The system SHALL, WHEN the server does not confirm an order approval or status change, show the failure to the administrator and leave the displayed order status unchanged.

#### Scenario: Not confirmed
ID: SWHJ9-R-2332.02
- **GIVEN** the administrator commits an approval and the server does not confirm it
- **WHEN** the answer arrives
- **THEN** a failure is shown and the displayed status of the order is unchanged

#### Scenario: Confirmed
ID: SWHJ9-R-2332.03
- **GIVEN** the server confirms the change
- **WHEN** the answer arrives
- **THEN** the order is shown with its new status

### Requirement: Warn before refreshing uncommitted decisions [SWHJ9-R-2333]
ID: SWHJ9-R-2333
Recovered from: LDG-L2-1-013
The system SHALL treat order data as uncommitted WHEN any row of the approval table has a status other than `PENDING`. WHEN refresh is requested and uncommitted data exists, the system SHALL show an OK/Cancel confirmation titled `Warning` with the message `Data is not committed. Are you sure you want to refresh?`. WHEN there is no uncommitted data or the user confirms OK, the system SHALL disable the actions, show `Retrieving data from the server...` in the status bar and request the refresh. WHEN the user cancels, nothing SHALL happen.

#### Scenario: Uncommitted and confirmed
ID: SWHJ9-R-2333.02
- **GIVEN** one approval row has status APPROVED
- **WHEN** the user refreshes and presses OK
- **THEN** actions are disabled, the status bar shows Retrieving data from the server... and the refresh is requested

#### Scenario: Uncommitted and cancelled
ID: SWHJ9-R-2333.03
- **GIVEN** one approval row has status DENIED
- **WHEN** the user refreshes and presses Cancel
- **THEN** nothing happens

#### Scenario: Nothing uncommitted
ID: SWHJ9-R-2333.04
- **GIVEN** all approval rows are PENDING
- **WHEN** the user refreshes
- **THEN** no warning is shown and the refresh is requested

### Requirement: Show refreshed data [SWHJ9-R-2334]
ID: SWHJ9-R-2334
Recovered from: LDG-L2-1-014
The system SHALL, WHEN the refreshed data arrives, clear the status bar message, replace the orders and sales data shown, update every view that is open and enable the actions.

#### Scenario: Refresh arrives
ID: SWHJ9-R-2334.02
- **GIVEN** a refresh is in progress
- **WHEN** the data arrives
- **THEN** the status bar message is cleared, the orders and sales views show the new data and the actions are enabled

### Requirement: Refresh a chart without a warning [SWHJ9-R-2335]
ID: SWHJ9-R-2335
Recovered from: LDG-L2-1-015
The system SHALL, WHEN a chart refresh is requested, disable the actions, show `Retrieving data from the server...` in the status bar and request the chart data without showing a warning.

#### Scenario: Chart refresh
ID: SWHJ9-R-2335.02
- **GIVEN** uncommitted order decisions exist
- **WHEN** the user refreshes a chart
- **THEN** no warning is shown, actions are disabled and the status bar shows Retrieving data from the server...

### Requirement: Send order status updates to the server [SWHJ9-R-2336]
ID: SWHJ9-R-2336
Recovered from: LDG-L2-1-017
The system SHALL send an update request containing `Type` = `UPDATESTATUS`, `TotalCount`, and per order an `<Order>` element with `OrderId` and `OrderStatus` closed by `</Order>`. WHEN the server answers with a `Status` other than `SUCCESS`, or gives no usable answer, the system SHALL report the failure to the user and SHALL NOT treat the orders as updated.

#### Scenario: Update succeeds
ID: SWHJ9-R-2336.02
- **GIVEN** two orders with new statuses
- **WHEN** the update is sent and the server answers SUCCESS
- **THEN** the orders are treated as updated

#### Scenario: Update refused
ID: SWHJ9-R-2336.03
- **GIVEN** two orders with new statuses
- **WHEN** the server answers with a Status other than SUCCESS
- **THEN** the user is told it failed and the orders are not treated as updated

#### Scenario: No usable answer
ID: SWHJ9-R-2336.04
- **GIVEN** an update was sent
- **WHEN** no usable answer arrives
- **THEN** the user is told it failed

### Requirement: Update the status of a single order [SWHJ9-R-2337]
ID: SWHJ9-R-2337
Recovered from: LDG-L2-1-018
The system SHALL, WHEN the status of a single order is updated, send the same update as for a list of orders, containing that one order.

#### Scenario: One order
ID: SWHJ9-R-2337.02
- **GIVEN** one order and a new status
- **WHEN** its status is updated
- **THEN** the server receives an update request with a total count of 1 and that order

### Requirement: Screen LDG-L2-2-002: render a status cell in the orders approval
ID: SWHJ9-R-2338
Recovered from: LDG-L2-2-002

The system SHALL render a status cell in the orders approval table with a green background and the status text WHEN the status equals `APPROVED`, with a red background and the status text WHEN it equals `DENIED`, and with a yellow background and the status text WHEN it equals `PENDING`. GIVEN any other value, THEN the system SHALL use default rendering.

#### Scenario: LDG-L2-2-002 behaviour observed
ID: SWHJ9-R-2338.01
- **GIVEN** any other value
- **WHEN** the status equals `APPROVED`, with a red background and the status text WHEN it equals `DENIED`, and with a yellow background and the status text WHEN it equals `PENDING`
- **THEN** the outcome stated in the requirement holds: The system SHALL render a status cell in the orders approval table with a green background and the status text WHEN the status equals `APPROVED`, with a red background and the status text WHEN it equals `DENIED`, and with a yellow background and the status text WHEN it equals `PENDING`.

### Requirement: Keep the approval table in step with events [SWHJ9-R-2339]
ID: SWHJ9-R-2339
Recovered from: LDG-L2-2-003
The system SHALL, WHEN order data changes, redraw the approval table and keep the status column showing its choice editor and status colouring. The system SHALL disable the Approve, Deny and Commit buttons WHEN actions are disabled, and SHALL enable them WHEN actions are enabled.

#### Scenario: Data changes
ID: SWHJ9-R-2339.02
- **GIVEN** the approval table is shown
- **WHEN** order data changes
- **THEN** the table shows the new data and the status column still has its choice editor and colours

#### Scenario: Actions disabled
ID: SWHJ9-R-2339.03
- **GIVEN** the buttons are enabled
- **WHEN** actions are disabled
- **THEN** Approve, Deny and Commit are disabled

#### Scenario: Actions enabled
ID: SWHJ9-R-2339.04
- **GIVEN** the buttons are disabled
- **WHEN** actions are enabled
- **THEN** Approve, Deny and Commit are enabled

### Requirement: Lay out the orders view panel [SWHJ9-R-2340]
ID: SWHJ9-R-2340
Recovered from: LDG-L2-2-004
The system SHALL show the orders table of the view of non-pending orders in the centre of the panel, inside a lowered soft bevel border, showing the orders that were supplied.

#### Scenario: Panel shown
ID: SWHJ9-R-2340.02
- **GIVEN** the orders view is opened
- **WHEN** it is displayed
- **THEN** the table fills the centre of the panel inside a lowered soft bevel border

### Requirement: Show the localized Exit action texts [SWHJ9-R-2342]
ID: SWHJ9-R-2342
Recovered from: LDG-L2-2-010
The system SHALL show the Exit action with its localized name, tooltip and description.

#### Scenario: Exit texts
ID: SWHJ9-R-2342.02
- **GIVEN** the client runs with a language
- **WHEN** the File menu is opened
- **THEN** Exit shows the localized name and tooltip

### Requirement: Show the localized Orders action texts and icon [SWHJ9-R-2343]
ID: SWHJ9-R-2343
Recovered from: LDG-L2-2-011
The system SHALL show the Orders action with its localized name, tooltip and description and with the orders icon.

#### Scenario: Orders texts
ID: SWHJ9-R-2343.02
- **GIVEN** the client runs
- **WHEN** the View menu and toolbar are shown
- **THEN** Orders shows the localized name, tooltip and the orders icon

### Requirement: Show the localized Sales action texts and icon [SWHJ9-R-2344]
ID: SWHJ9-R-2344
Recovered from: LDG-L2-2-012
The system SHALL show the Sales action with its localized name, tooltip and description and with the sales icon.

#### Scenario: Sales texts
ID: SWHJ9-R-2344.02
- **GIVEN** the client runs
- **WHEN** the View menu and toolbar are shown
- **THEN** Sales shows the localized name, tooltip and the sales icon

### Requirement: Show the localized About action texts and icon [SWHJ9-R-2345]
ID: SWHJ9-R-2345
Recovered from: LDG-L2-2-013
The system SHALL show the About action with its localized name, tooltip and description and with the about icon.

#### Scenario: About texts
ID: SWHJ9-R-2345.02
- **GIVEN** the client runs
- **WHEN** the toolbar is shown
- **THEN** About shows the localized tooltip and the about icon

### Requirement: Configurable bar chart tic length [SWHJ9-R-2346]
ID: SWHJ9-R-2346
Recovered from: LDG-L3-1-002
The system SHALL take the length of the tic marks on the bar chart axes from a configured whole-number value.

#### Scenario: Configured length is used
ID: SWHJ9-R-2346.02
- **GIVEN** the configured bar chart tic length is 3
- **WHEN** the bar chart is drawn
- **THEN** each tic mark on the axes is 3 units long

### Requirement: Configurable bar chart empty space [SWHJ9-R-2347]
ID: SWHJ9-R-2347
Recovered from: LDG-L3-1-003
The system SHALL take the empty space around the bar chart axes and labels from a configured whole-number value.

#### Scenario: Configured space is used
ID: SWHJ9-R-2347.02
- **GIVEN** the configured bar chart empty space is 3
- **WHEN** the bar chart is drawn
- **THEN** the space left around the axes and labels is 3 units

### Requirement: Fetch pie chart revenue data [SWHJ9-R-2348]
ID: SWHJ9-R-2348
Recovered from: LDG-L3-1-005
The system SHALL obtain the data of the pie chart from the store server as the revenue per category for the start date, the end date and the view mode currently held by the pie chart.

#### Scenario: Revenue for the chosen period
ID: SWHJ9-R-2348.02
- **GIVEN** the pie chart holds a start date, an end date and a view mode
- **WHEN** the pie chart data is fetched
- **THEN** the request asks the store server for revenue for exactly those dates and that view mode

### Requirement: Fetch bar chart order data [SWHJ9-R-2349]
ID: SWHJ9-R-2349
Recovered from: LDG-L3-1-006
The system SHALL obtain the data of the bar chart from the store server as the order count per category for the start date, the end date and the view mode currently held by the bar chart.

#### Scenario: Orders for the chosen period
ID: SWHJ9-R-2349.02
- **GIVEN** the bar chart holds a start date, an end date and a view mode
- **WHEN** the bar chart data is fetched
- **THEN** the request asks the store server for orders for exactly those dates and that view mode

### Requirement: Refresh all data from the server [SWHJ9-R-2350]
ID: SWHJ9-R-2350
Recovered from: LDG-L3-1-007
The system SHALL offer a refresh that retrieves all data from the store server, replaces the data held for the order tables and charts, and tells every open view that the data changed.

#### Scenario: Refresh updates the views
ID: SWHJ9-R-2350.02
- **GIVEN** the admin client is open
- **WHEN** the administrator refreshes
- **THEN** orders and sales data are retrieved from the server and the order tables and charts show the new data

### Requirement: Start of an order status update [SWHJ9-R-2351]
ID: SWHJ9-R-2351
Recovered from: LDG-L3-1-010
WHEN the administrator commits order decisions, the system SHALL disable the actions, show `Updating data on the server...` in the status bar, and then send the update to the server in the background.

#### Scenario: Update starts
ID: SWHJ9-R-2351.02
- **GIVEN** the administrator has decided on pending orders
- **WHEN** the update is performed
- **THEN** actions are disabled, the status bar shows `Updating data on the server...` and the update request is sent without blocking the window

### Requirement: Behaviour LDG-L3-1-011: WHEN the request runs THEN the system SHALL
ID: SWHJ9-R-2352
Recovered from: LDG-L3-1-011

WHEN the request runs THEN the system SHALL send approved orders with status APPROVED only if any exist, then denied orders with status DENIED only if any exist, then re-fetch all order data and return it.

#### Scenario: LDG-L3-1-011 behaviour observed
ID: SWHJ9-R-2352.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the request runs
- **THEN** the outcome stated in the requirement holds: WHEN the request runs THEN the system SHALL send approved orders with status APPROVED only if any exist, then denied orders with status DENIED only if any exist, then re-fetch all order data and return it.

### Requirement: Result of an order status update [SWHJ9-R-2353]
ID: SWHJ9-R-2353
Recovered from: LDG-L3-1-012
WHEN the server answers an order update, the system SHALL replace the orders held with the orders in the answer, update the non-pending orders view and the approval table if they exist, clear the status bar message and enable the actions.

#### Scenario: Answer arrives
ID: SWHJ9-R-2353.02
- **GIVEN** an update was sent and the actions are disabled
- **WHEN** the answer with the current orders arrives
- **THEN** the order tables show the orders of the answer, the status bar message is cleared and the actions are enabled

### Requirement: Setting chart dates reloads chart data [SWHJ9-R-2354]
ID: SWHJ9-R-2354
Recovered from: LDG-L3-1-014
WHEN a start date and an end date are set for a chart, the system SHALL keep both dates and then retrieve the chart data for them from the server.

#### Scenario: New dates reload data
ID: SWHJ9-R-2354.02
- **GIVEN** a chart shows data for some period
- **WHEN** new start and end dates are set
- **THEN** the chart holds the new dates and requests its data for them from the server

### Requirement: Bar chart date errors name the field [SWHJ9-R-2356]
ID: SWHJ9-R-2356
Recovered from: LDG-L4-1-001
WHEN the start date text or the end date text of the bar chart cannot be read as a date, the system SHALL show an error dialog titled `Error` with the message `Dates must be in the format of MM/dd/yyyy` that also names the field that is wrong (start date or end date), and SHALL leave the chart dates and chart data unchanged. WHEN both dates can be read, the system SHALL set the bar chart dates and retrieve the data from the server.

#### Scenario: Start date unreadable
ID: SWHJ9-R-2356.02
- **GIVEN** the start date field holds text that is not a date
- **WHEN** the user submits the bar chart dates
- **THEN** an error dialog names the start date as wrong, and dates and data stay unchanged

#### Scenario: End date unreadable
ID: SWHJ9-R-2356.03
- **GIVEN** the end date field holds text that is not a date
- **WHEN** the user submits the bar chart dates
- **THEN** an error dialog names the end date as wrong, and dates and data stay unchanged

#### Scenario: Both dates valid
ID: SWHJ9-R-2356.04
- **GIVEN** both fields hold dates in the form MM/dd/yyyy
- **WHEN** the user submits
- **THEN** the bar chart dates are set and its data is retrieved from the server

### Requirement: Order of data fetches on refresh [SWHJ9-R-2358]
ID: SWHJ9-R-2358
Recovered from: LDG-L4-1-003
WHEN a refresh is requested, the system SHALL fetch the orders from the server first, then the pie chart sales data, then the bar chart sales data.

#### Scenario: Fetch order
ID: SWHJ9-R-2358.02
- **GIVEN** a refresh is requested
- **WHEN** the system contacts the server
- **THEN** it requests orders first, then pie chart sales, then bar chart sales, each after the previous one

### Requirement: Pie chart date errors name the field [SWHJ9-R-2362]
ID: SWHJ9-R-2362
Recovered from: LDG-L4-1-011
WHEN the start date text or the end date text of the pie chart cannot be read as a date, the system SHALL show an error dialog titled `Error` with the message `Dates must be in the format of MM/dd/yyyy` that also names the field that is wrong (start date or end date), and SHALL leave the chart dates and chart data unchanged. WHEN both dates can be read, the system SHALL set the pie chart dates and retrieve the data from the server.

#### Scenario: Start date unreadable
ID: SWHJ9-R-2362.02
- **GIVEN** the pie chart start date field holds text that is not a date
- **WHEN** the user submits
- **THEN** an error dialog names the start date as wrong, and dates and data stay unchanged

#### Scenario: End date unreadable
ID: SWHJ9-R-2362.03
- **GIVEN** the pie chart end date field holds text that is not a date
- **WHEN** the user submits
- **THEN** an error dialog names the end date as wrong, and dates and data stay unchanged

#### Scenario: Both dates valid
ID: SWHJ9-R-2362.04
- **GIVEN** both fields hold dates in the form MM/dd/yyyy
- **WHEN** the user submits
- **THEN** the pie chart dates are set and its data is retrieved from the server

### Requirement: Bar chart submit applies the dates [SWHJ9-R-2363]
ID: SWHJ9-R-2363
Recovered from: LDG-L5-1-002
WHEN the user clicks the submit button of the bar chart, the system SHALL take the start date and end date from the text fields as the dates of the bar chart.

#### Scenario: Dates taken from fields
ID: SWHJ9-R-2363.02
- **GIVEN** the user typed 01/01/2001 and 12/31/2001 into the bar chart date fields
- **WHEN** the user clicks the submit button
- **THEN** the bar chart uses those dates

### Requirement: Approval panel layout and status choices [SWHJ9-R-2365]
ID: SWHJ9-R-2365
Recovered from: LDG-L5-1-004
The system SHALL show the orders approval panel with the orders table filling the main area and the button area below it, and SHALL offer the status choices in the order PENDING, APPROVED, DENIED.

#### Scenario: Choice order
ID: SWHJ9-R-2365.02
- **GIVEN** the approval panel is shown
- **WHEN** the user opens the status choices of a row
- **THEN** the choices are listed as PENDING, APPROVED, DENIED in that order

#### Scenario: Layout
ID: SWHJ9-R-2365.03
- **GIVEN** the approval panel is shown
- **WHEN** the user looks at it
- **THEN** the table fills the main area and the buttons are below it

### Requirement: Show the pie chart panel [SWHJ9-R-2366]
ID: SWHJ9-R-2366
Recovered from: LDG-L5-1-005
The system SHALL show the pie chart panel with, at the top, a label made of the text `Showing total % of sales per category`, a space and the text `from`, a start date field, the label `to`, an end date field, both fields filled from the pie chart start and end dates, and a submit button labelled `Get Data`. The pie chart SHALL fill the centre.

#### Scenario: Top area
ID: SWHJ9-R-2366.02
- **GIVEN** the pie chart has start date 1/1/2001 and end date 12/31/2002
- **WHEN** the pie chart panel is shown
- **THEN** the fields show those dates, the labels and the `Get Data` button appear in the top area

#### Scenario: Chart in the centre
ID: SWHJ9-R-2366.03
- **GIVEN** the pie chart panel is shown
- **WHEN** the user looks at it
- **THEN** the pie chart fills the centre

### Requirement: Pie chart submit applies the dates [SWHJ9-R-2367]
ID: SWHJ9-R-2367
Recovered from: LDG-L5-1-006
WHEN the user clicks the submit button of the pie chart, the system SHALL take the start date and end date from the text fields as the dates of the pie chart.

#### Scenario: Dates taken from fields
ID: SWHJ9-R-2367.02
- **GIVEN** the user typed 01/01/2001 and 12/31/2001 into the pie chart date fields
- **WHEN** the user clicks the submit button
- **THEN** the pie chart uses those dates

### Requirement: Admin client tabs and window layout [SWHJ9-R-2371]
ID: SWHJ9-R-2371
Recovered from: LDG-L7-1-001
The system SHALL show in the admin client an orders area with two tabs titled `View Non-Pending Orders` and `Process Pending Orders`, and a sales area with two tabs titled `Pie Chart` and `Bar Chart`. The menu bar and toolbar SHALL be at the top, the orders area in the centre (the sales area not shown at first) and the status bar at the bottom.

#### Scenario: Initial window
ID: SWHJ9-R-2371.02
- **GIVEN** the admin client has just started
- **WHEN** the window is shown
- **THEN** the menu bar and toolbar are at the top, the two orders tabs are in the centre, the status bar is at the bottom and the sales tabs are not shown

#### Scenario: Sales tabs titles
ID: SWHJ9-R-2371.03
- **GIVEN** the user chose Sales
- **WHEN** the sales area is shown
- **THEN** its tabs are titled `Pie Chart` and `Bar Chart`

### Requirement: Admin client window on start [SWHJ9-R-2378]
ID: SWHJ9-R-2378
Recovered from: LDG-L8-1-006
WHEN the admin client starts, the system SHALL show a window titled `Pet Store Administration`, sized 640 by 480, SHALL end the application when the window is closed, and SHALL retrieve the data from the server once the window is shown.

#### Scenario: Start
ID: SWHJ9-R-2378.02
- **GIVEN** the admin client is started
- **WHEN** the window appears
- **THEN** it is titled `Pet Store Administration`, is 640 by 480, and a first data retrieval from the server is started

#### Scenario: Close
ID: SWHJ9-R-2378.03
- **GIVEN** the window is open
- **WHEN** the user closes it
- **THEN** the application ends

### Requirement: Validate dates as month/day/year [SWHJ9-R-2380]
ID: SWHJ9-R-2380
Recovered from: LDG-L9-1-004
The system SHALL read a date entered as month/day/year and build the corresponding calendar date. WHEN a value is missing or not a valid month/day/year date, the system SHALL reject it with a clear validation error and SHALL NOT fail with an unhandled error.

#### Scenario: Valid date
ID: SWHJ9-R-2380.02
- **GIVEN** the text 12/31/2002
- **WHEN** it is read as a date
- **THEN** the date is December 31, 2002

#### Scenario: Missing part
ID: SWHJ9-R-2380.03
- **GIVEN** the text 12/31
- **WHEN** it is read as a date
- **THEN** a clear validation error is reported

#### Scenario: No value
ID: SWHJ9-R-2380.04
- **GIVEN** no date text
- **WHEN** it is read as a date
- **THEN** a clear validation error is reported and nothing crashes
