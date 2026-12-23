## ADDED Requirements

### Requirement: Behaviour ADM-ORDADM-REQ-0007: provide the admin client in English (default) and
ID: SWHJ9-R-3032
Recovered from: ADM-ORDADM-REQ-0007

The system SHALL provide the admin client in English (default) and German; the German bundle does not localize the order statuses (`APPROVED=Angenommen`, `DENIED=Abgelehnt`, `PENDING=Offen`, `COMPLETED=Erledigt`) or categories (`CATS=Katzen`, `BIRDS=Vögel`, `REPTILES=Reptilien`, `FISH=Fische`, `DOGS=Hunde`) in the client app, which the bundle comment says are not currently localized.

#### Scenario: ADM-ORDADM-REQ-0007 behaviour observed
ID: SWHJ9-R-3032.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL provide the admin client in English (default) and German; the German bundle does not localize the order statuses (`APPROVED=Angenommen`, `DENIED=Abgelehnt`, `PENDING=Offen`, `COMPLETED=Erledigt`) or categories (`CATS=Katzen`, `BIRDS=Vögel`, `REPTILES=Reptilien`, `FISH=Fische`, `DOGS=Hunde`) in the client app, which the bundle comment says are not currently localized.

### Requirement: Behaviour LDG-L0-1-006: GIVEN a POST WHEN the currentScreen parameter is
ID: SWHJ9-R-3033
Recovered from: LDG-L0-1-006

GIVEN a POST WHEN the `currentScreen` parameter is absent THEN the system SHALL return with no response content. WHEN the trimmed `currentScreen` equals `logout` THEN the system SHALL forward to `/logout.jsp`, and processing SHALL continue to the next check without returning after the forward. WHEN the trimmed `currentScreen` equals `manageorders` THEN the system SHALL respond with the generated JNLP file with content type `application/x-java-jnlp-file`, then flush and close the stream. WHEN `currentScreen` is neither `logout` nor `manageorders` THEN the system SHALL not forward and not write content, ending with an empty default response.

#### Scenario: LDG-L0-1-006 behaviour observed
ID: SWHJ9-R-3033.01
- **GIVEN** a POST
- **WHEN** the `currentScreen` parameter is absent
- **THEN** the outcome stated in the requirement holds: GIVEN a POST WHEN the `currentScreen` parameter is absent THEN the system SHALL return with no response content.

### Requirement: Behaviour LDG-L0-10-001: provide the order-processing admin facade as a stateless
ID: SWHJ9-R-3034
Recovered from: LDG-L0-10-001

The system SHALL provide the order-processing admin facade as a stateless component with container-managed transactions, exposed remotely through a remote home and remote interface.

#### Scenario: LDG-L0-10-001 behaviour observed
ID: SWHJ9-R-3034.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL provide the order-processing admin facade as a stateless component with container-managed transactions, exposed remotely through a remote home and remote interface.

### Requirement: Behaviour LDG-L0-3-025: , GIVEN the model view mode is null
ID: SWHJ9-R-3036
Recovered from: LDG-L0-3-025

The system SHALL, GIVEN the model view mode is `null`, use the top level view.

#### Scenario: LDG-L0-3-025 behaviour observed
ID: SWHJ9-R-3036.01
- **GIVEN** the model view mode is `null`, use the top level view.
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN the model view mode is `null`, use the top level view.

### Requirement: Behaviour LDG-L0-4-003: disable the refresh, about and exit actions WHEN
ID: SWHJ9-R-3037
Recovered from: LDG-L0-4-003

The system SHALL disable the refresh, about and exit actions WHEN the disable-actions property change occurs. The system SHALL enable the refresh, about and exit actions WHEN the enable-actions property change occurs. GIVEN any other property name, THEN no action changes.

#### Scenario: LDG-L0-4-003 behaviour observed
ID: SWHJ9-R-3037.01
- **GIVEN** any other property name
- **WHEN** the disable-actions property change occurs
- **THEN** the outcome stated in the requirement holds: The system SHALL disable the refresh, about and exit actions WHEN the disable-actions property change occurs.

### Requirement: Behaviour LDG-L0-5-020: , WHEN the header renderer is invoked for
ID: SWHJ9-R-3038
Recovered from: LDG-L0-5-020

The system SHALL, WHEN the header renderer is invoked for the sorting column, show a down arrow icon `/resources/arrowDown.gif` when ascending and an up arrow icon `/resources/arrowUp.gif` when descending.

#### Scenario: LDG-L0-5-020 behaviour observed
ID: SWHJ9-R-3038.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the header renderer is invoked for the sorting column, show a down arrow icon `/resources/arrowDown.gif` when ascending and an up arrow icon `/resources/arrowUp.gif` when descending.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the header renderer is invoked for the sorting column, show a down arrow icon `/resources/arrowDown.gif` when ascending and an up arrow icon `/resources/arrowUp.gif` when descending.

### Requirement: Behaviour LDG-L1-1-004: return null for any cell when orders is
ID: SWHJ9-R-3040
Recovered from: LDG-L1-1-004

The system SHALL return null for any cell when orders is null. WHEN column `0` is requested THEN the system SHALL return the order id as an Integer, and `-1` if the id is not numeric. WHEN column `1`, `2`, `3` or `4` is requested THEN the system SHALL return respectively the user id, the date, the amount as a Float, and the status. WHEN any other column is requested THEN the system SHALL write a message beginning `This shouldn''t happen: (` to standard error and return null. GIVEN orders is non-null and the row is beyond the row mapping or the mapping is not yet built THEN the system SHALL perform no bounds check and the access fails with an unhandled ArrayIndexOutOfBounds or NullPointerException.

#### Scenario: LDG-L1-1-004 behaviour observed
ID: SWHJ9-R-3040.01
- **GIVEN** orders is non-null and the row is beyond the row mapping or the mapping is not yet built
- **WHEN** column `0` is requested
- **THEN** the outcome stated in the requirement holds: The system SHALL return null for any cell when orders is null.

### Requirement: Behaviour LDG-L1-4-018: , WHEN attached to a table, disable column
ID: SWHJ9-R-3042
Recovered from: LDG-L1-4-018

The system SHALL, WHEN attached to a table, disable column selection, add a header click listener, and set the header default renderer to createDefaultRenderer(), which is not defined in this class (inherited or missing). WHEN the header is clicked at x, the system SHALL convert the view column index to the model index before sorting.

#### Scenario: LDG-L1-4-018 behaviour observed
ID: SWHJ9-R-3042.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** attached to a table, disable column selection, add a header click listener, and set the header default renderer to createDefaultRenderer(), which is not defined in this class (inherited or missing)
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN attached to a table, disable column selection, add a header click listener, and set the header default renderer to createDefaultRenderer(), which is not defined in this class (inherited or missing).

### Requirement: Behaviour LDG-L10-1-008: , for each Order element in an update
ID: SWHJ9-R-3043
Recovered from: LDG-L10-1-008

The system SHALL, for each `Order` element in an update request, add a changed order to approval only if both `OrderId` and `OrderStatus` are non-null. The system SHALL, WHEN the update succeeds, reply `<Type>UPDATEORDERS</Type>`, `<Status>SUCCESS</Status>`, `</Response>`. The system SHALL, WHEN an admin back-end exception occurs on update, reply `<Error>Exception while processing : ` followed by the message and `. Please try again</Error>` then `</Response>`. GIVEN an UPDATESTATUS request with no valid orders, the system SHALL still submit an empty approval; GIVEN a missing OrderId or OrderStatus child element, the request fails with an unhandled NullPointerException.

#### Scenario: LDG-L10-1-008 behaviour observed
ID: SWHJ9-R-3043.01
- **GIVEN** an UPDATESTATUS request with no valid orders, the system SHALL still submit an empty approval; GIVEN a missing OrderId or OrderStatus child element, the request fails with an unhandled NullPointerException.
- **WHEN** the update succeeds, reply `<Type>UPDATEORDERS</Type>`, `<Status>SUCCESS</Status>`, `</Response>`
- **THEN** the outcome stated in the requirement holds: The system SHALL, for each `Order` element in an update request, add a changed order to approval only if both `OrderId` and `OrderStatus` are non-null.

### Requirement: Behaviour LDG-L2-1-002: set the left inset to the widest label
ID: SWHJ9-R-3044
Recovered from: LDG-L2-1-002

The system SHALL set the left inset to the widest label + 2*EMPTY_SPACE + TIC_LEN, the top inset to font height + 2*EMPTY_SPACE + TIC_LEN, and the bar width to (panel width - 2*left inset) / number of keys. GIVEN all orders counts are `0` or there are no keys WHEN values are determined THEN the maximum value SHALL be `0`, the tick interval SHALL be `0` and all y-axis labels SHALL be `0.0`.

#### Scenario: LDG-L2-1-002 behaviour observed
ID: SWHJ9-R-3044.01
- **GIVEN** all orders counts are `0` or there are no keys
- **WHEN** values are determined
- **THEN** the outcome stated in the requirement holds: The system SHALL set the left inset to the widest label + 2*EMPTY_SPACE + TIC_LEN, the top inset to font height + 2*EMPTY_SPACE + TIC_LEN, and the bar width to (panel width - 2*left inset) / number of keys.

### Requirement: Behaviour LDG-L2-1-016: post an ORDERS sales request and read Category
ID: SWHJ9-R-3046
Recovered from: LDG-L2-1-016

The system SHALL post an `ORDERS` sales request and read `Category` elements when the category is null, otherwise `Item` elements, keyed by the `name` attribute. GIVEN a key is non-null and the order count is >= `0` THEN the entry SHALL be added to the sales result; other entries SHALL be skipped. The returned array SHALL contain only such entries in document order.

#### Scenario: LDG-L2-1-016 behaviour observed
ID: SWHJ9-R-3046.01
- **GIVEN** a key is non-null and the order count is >= `0`
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL post an `ORDERS` sales request and read `Category` elements when the category is null, otherwise `Item` elements, keyed by the `name` attribute.

### Requirement: Screen LDG-L2-2-001: present the orders approval table as sortable by
ID: SWHJ9-R-3047
Recovered from: LDG-L2-2-001

The system SHALL present the orders approval table as sortable by clicking column headers, with columns not reorderable, row selection allowed and an etched border, inside a scroll pane. The system SHALL give the column titled by the localized `OrdersTable.status` a combo-box cell editor and a status renderer, and SHALL set the row height to the combo box preferred height. GIVEN a status value that is not `APPROVED`, `DENIED` or `PENDING`, WHEN the status renderer is applied, THEN the system SHALL use default rendering; the renderer applies only to the status column.

#### Scenario: LDG-L2-2-001 behaviour observed
ID: SWHJ9-R-3047.01
- **GIVEN** a status value that is not `APPROVED`, `DENIED` or `PENDING`
- **WHEN** the status renderer is applied
- **THEN** the outcome stated in the requirement holds: The system SHALL present the orders approval table as sortable by clicking column headers, with columns not reorderable, row selection allowed and an etched border, inside a scroll pane.

### Requirement: Behaviour LDG-L3-1-004: draw nothing and show no message when the
ID: SWHJ9-R-3048
Recovered from: LDG-L3-1-004

The system SHALL draw nothing and show no message when the chart model keys are null (a no-data message is a TODO). GIVEN keys are present WHEN the chart is drawn THEN the system SHALL compute bar y as maxHeight - barHeight + INSET_TOP, advance x by barWidth for each bar, and truncate bar width and height to integers. GIVEN maxVal is zero WHEN bar heights are computed THEN the system SHALL apply no guard against division by zero.

#### Scenario: LDG-L3-1-004 behaviour observed
ID: SWHJ9-R-3048.01
- **GIVEN** keys are present
- **WHEN** the chart is drawn
- **THEN** the outcome stated in the requirement holds: The system SHALL draw nothing and show no message when the chart model keys are null (a no-data message is a TODO).

### Requirement: Behaviour LDG-L3-1-009: WHEN committing the approve table THEN the system
ID: SWHJ9-R-3049
Recovered from: LDG-L3-1-009

WHEN committing the approve table THEN the system SHALL collect each row whose column `4` value equals APPROVED as approved and each equal to DENIED as denied, ignoring other rows. GIVEN no approved and no denied rows THEN the system SHALL return without contacting the server. GIVEN updates exist THEN the system SHALL map approved and denied row indexes through the index mapping to the underlying orders arrays and run the update as a server action. WHEN commit runs THEN after the update the system SHALL refresh orders from the server and clear the status bar message.

#### Scenario: LDG-L3-1-009 behaviour observed
ID: SWHJ9-R-3049.01
- **GIVEN** no approved and no denied rows
- **WHEN** committing the approve table
- **THEN** the outcome stated in the requirement holds: WHEN committing the approve table THEN the system SHALL collect each row whose column `4` value equals APPROVED as approved and each equal to DENIED as denied, ignoring other rows.

### Requirement: Screen LDG-L4-1-010: , WHEN the toolbar is created, show orders
ID: SWHJ9-R-3050
Recovered from: LDG-L4-1-010

The system SHALL, WHEN the toolbar is created, show orders and sales toggle buttons in a mutually exclusive group, icon only with text cleared and tooltips from their short descriptions, followed by a separator, with the orders button initially selected. The system SHALL add refresh and about buttons after the separator, with tooltips from their short descriptions and a mouse listener.

#### Scenario: LDG-L4-1-010 behaviour observed
ID: SWHJ9-R-3050.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the toolbar is created, show orders and sales toggle buttons in a mutually exclusive group, icon only with text cleared and tooltips from their short descriptions, followed by a separator, with the orders button initially selected
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the toolbar is created, show orders and sales toggle buttons in a mutually exclusive group, icon only with text cleared and tooltips from their short descriptions, followed by a separator, with the orders button initially selected.

### Requirement: Behaviour LDG-L7-1-009: , GIVEN request is not REVENUE and category
ID: SWHJ9-R-3052
Recovered from: LDG-L7-1-009

The system SHALL, GIVEN request is not `REVENUE` and category is null, sum quantities (Integer) per category id; GIVEN category is not null, count only line items of that category and sum quantities per item id. GIVEN the finder fails for the period THEN the system SHALL throw a facade exception `Unable to find PurchaseOrders in given period : ` followed by the finder message. GIVEN a null request THEN a NullPointerException SHALL occur, as there is no null check.

#### Scenario: LDG-L7-1-009 behaviour observed
ID: SWHJ9-R-3052.01
- **GIVEN** request is not `REVENUE` and category is null, sum quantities (Integer) per category id; GIVEN category is not null, count only line items of that category and sum quantities per item id
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN request is not `REVENUE` and category is null, sum quantities (Integer) per category id; GIVEN category is not null, count only line items of that category and sum quantities per item id.

### Requirement: Behaviour LDG-L8-1-004: convert an order approval update to XML and
ID: SWHJ9-R-3053
Recovered from: LDG-L8-1-004

The system SHALL convert an order approval update to XML and send it asynchronously as a message. GIVEN the service locator fails looking up the async sender home THEN the system SHALL print the stack trace and raise an admin delegate error with the original message. GIVEN the XML conversion throws an XML document error THEN the system SHALL print the stack trace and raise an admin delegate error with the original message. GIVEN the sender create fails THEN the system SHALL raise an admin delegate error with the original message and SHALL NOT print a stack trace.

#### Scenario: LDG-L8-1-004 behaviour observed
ID: SWHJ9-R-3053.01
- **GIVEN** the service locator fails looking up the async sender home
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL convert an order approval update to XML and send it asynchronously as a message.

### Requirement: Behaviour LDG-L0-1-008: include an EJB module in the application and
ID: SWHJ9-R-0148
Recovered from: LDG-L0-1-008

The system SHALL include an EJB module in the application and SHALL declare the role `administrator`.

#### Scenario: LDG-L0-1-008 behaviour observed
ID: SWHJ9-R-0148.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL include an EJB module in the application and SHALL declare the role `administrator`.

### Requirement: Behaviour LDG-L0-11-016: allow all methods (*) of the OPC admin
ID: SWHJ9-R-3035
Recovered from: LDG-L0-11-016

The system SHALL allow all methods (`*`) of the OPC admin facade, the purchase order, invoice, order approval, invoice mail, approval mail and completed order mail message handlers to be called without any role restriction.

#### Scenario: LDG-L0-11-016 behaviour observed
ID: SWHJ9-R-3035.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL allow all methods (`*`) of the OPC admin facade, the purchase order, invoice, order approval, invoice mail, approval mail and completed order mail message handlers to be called without any role restriction.

### Requirement: Behaviour LDG-L0-6-006: serve the admin request processor at /AdminRequestProcessor and
ID: SWHJ9-R-3039
Recovered from: LDG-L0-6-006

The system SHALL serve the admin request processor at `/AdminRequestProcessor` and restrict GET and POST access to the `administrator` role.

#### Scenario: LDG-L0-6-006 behaviour observed
ID: SWHJ9-R-3039.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL serve the admin request processor at `/AdminRequestProcessor` and restrict GET and POST access to the `administrator` role.

### Requirement: Behaviour LDG-L1-2-016: request revenue with type REVENUE and include Category
ID: SWHJ9-R-3041
Recovered from: LDG-L1-2-016

The system SHALL request revenue with type `REVENUE` and include `Category` or `Item` entries only if the `name` is non-null and revenue is >= 0. GIVEN a float parse failure (`-1`) THEN the entry SHALL be filtered out. GIVEN a failed post returning a null document THEN a NullPointerException SHALL be thrown.

#### Scenario: LDG-L1-2-016 behaviour observed
ID: SWHJ9-R-3041.01
- **GIVEN** a float parse failure (`-1`)
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL request revenue with type `REVENUE` and include `Category` or `Item` entries only if the `name` is non-null and revenue is >= 0.

### Requirement: Behaviour LDG-L2-1-004: , GIVEN keys are null, return without recalculating
ID: SWHJ9-R-3045
Recovered from: LDG-L2-1-004

The system SHALL, GIVEN keys are null, return without recalculating and retain previous totals. GIVEN keys are present, reset total revenue and total orders to `0` and sum them across all keys.

#### Scenario: LDG-L2-1-004 behaviour observed
ID: SWHJ9-R-3045.01
- **GIVEN** keys are null, return without recalculating and retain previous totals
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN keys are null, return without recalculating and retain previous totals.

### Requirement: Behaviour LDG-L7-1-008: , when chart info is requested, get purchase
ID: SWHJ9-R-3051
Recovered from: LDG-L7-1-008

The system SHALL, when chart info is requested, get purchase orders between the start and end times from the finder (inclusivity determined by the finder) and iterate and aggregate every line item. GIVEN the request equals `REVENUE` and category is null THEN revenue (quantity*unit price, as Float, float arithmetic, no rounding) SHALL be summed per line item category id. GIVEN request is `REVENUE` and category is not null THEN only line items of that category SHALL be counted, with revenue summed per item id.

#### Scenario: LDG-L7-1-008 behaviour observed
ID: SWHJ9-R-3051.01
- **GIVEN** the request equals `REVENUE` and category is null
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when chart info is requested, get purchase orders between the start and end times from the finder (inclusivity determined by the finder) and iterate and aggregate every line item.

### Requirement: Behaviour LDG-L9-1-002: , WHEN the request equals REVENUE, emit one
ID: SWHJ9-R-3054
Recovered from: LDG-L9-1-002

The system SHALL, WHEN the request equals `REVENUE`, emit one element per map entry with a `name="…">` attribute and a float amount, sum the amounts starting at `0f`, then emit `<TotalSales>` with the float total `</TotalSales>\n`. WHEN the request is not `REVENUE` (orders), the system SHALL emit one element per entry with an integer quantity and `<TotalSales>` as the integer sum of quantities, in an element named `TotalSales` as for revenue. GIVEN any request value other than `REVENUE` THEN it SHALL be treated as orders with integer totals, with no validation of the request type, and Start, End and category values SHALL be echoed into the XML without escaping. WHEN an AdminBDException is raised THEN the system SHALL print the stack trace and return `null`.

#### Scenario: LDG-L9-1-002 behaviour observed
ID: SWHJ9-R-3054.01
- **GIVEN** any request value other than `REVENUE`
- **WHEN** the request equals `REVENUE`, emit one element per map entry with a `name="…">` attribute and a float amount, sum the amounts starting at `0f`, then emit `<TotalSales>` with the float total `</TotalSales>\n`
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the request equals `REVENUE`, emit one element per map entry with a `name="…">` attribute and a float amount, sum the amounts starting at `0f`, then emit `<TotalSales>` with the float total `</TotalSales>\n`.

### Requirement: Behaviour ADM-ORD-REQ-0008: package the admin application as the enterprise archive
ID: SWHJ9-R-0746
Recovered from: ADM-ORD-REQ-0008

The system SHALL package the admin application as the enterprise archive named `AdminEAR` (file `petstoreadmin.ear`) containing the web archive `petstoreadmin.war`, the order processing and async sender EJB jars and their client jars, the XML documents and service locator jars, and the client jar `AdminApp.jar`, with the target `core` running components, banner, compile, war and ear in order.

#### Scenario: ADM-ORD-REQ-0008 behaviour observed
ID: SWHJ9-R-0746.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL package the admin application as the enterprise archive named `AdminEAR` (file `petstoreadmin.ear`) containing the web archive `petstoreadmin.war`, the order processing and async sender EJB jars and their client jars, the XML documents and service locator jars, and the client jar `AdminApp.jar`, with the target `core` running components, banner, compile, war and ear in order.

### Requirement: Behaviour ADM-ORD-RULE-0010: GIVEN the environment variable J2EE_HOME is not set
ID: SWHJ9-R-0747
Recovered from: ADM-ORD-RULE-0010

GIVEN the environment variable J2EE_HOME is not set WHEN the build script runs THEN the system SHALL print `Please set J2EE_HOME.` and exit with code 1; GIVEN JAVA_HOME is not set and no java is on the path THEN it SHALL print `Cannot find JAVA. Please set your PATH.` and exit with code 1.

#### Scenario: ADM-ORD-RULE-0010 behaviour observed
ID: SWHJ9-R-0747.01
- **GIVEN** the environment variable J2EE_HOME is not set
- **WHEN** the build script runs
- **THEN** the outcome stated in the requirement holds: GIVEN the environment variable J2EE_HOME is not set WHEN the build script runs THEN the system SHALL print `Please set J2EE_HOME.` and exit with code 1; GIVEN JAVA_HOME is not set and no java is on the path THEN it SHALL print `Cannot find JAVA. Please set your PATH.` and exit with code 1.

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

### Requirement: Screen ADM-ORDADM-SCR-0001: present the admin landing page titled Java Pet
ID: SWHJ9-R-0751
Recovered from: ADM-ORDADM-SCR-0001

The system SHALL present the admin landing page titled `Java Pet Store Admin Page`, with the heading `Java Pet Store Admin Page` and a link labelled `Click here to enter Admin` that leads to the admin request entry point `/admin/AdminRequestProcessor`.

#### Scenario: ADM-ORDADM-SCR-0001 behaviour observed
ID: SWHJ9-R-0751.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL present the admin landing page titled `Java Pet Store Admin Page`, with the heading `Java Pet Store Admin Page` and a link labelled `Click here to enter Admin` that leads to the admin request entry point `/admin/AdminRequestProcessor`.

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

### Requirement: Behaviour ADM-ORDADM-WF-0008: build the admin application by compiling the OPC
ID: SWHJ9-R-0755
Recovered from: ADM-ORDADM-WF-0008

The system SHALL build the admin application by compiling the OPC, async sender, service locator and XML documents components first (`components`), then compiling, packaging the web archive `petstoreadmin.war` and the enterprise archive `petstoreadmin.ear` (`core`, also `all`); it SHALL support `verify` (verifier on the ear), `deploy` (generate SQL, then deploy the ear to the configured server), `undeploy` of application `AdminEAR`, and `clean`.

#### Scenario: ADM-ORDADM-WF-0008 behaviour observed
ID: SWHJ9-R-0755.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL build the admin application by compiling the OPC, async sender, service locator and XML documents components first (`components`), then compiling, packaging the web archive `petstoreadmin.war` and the enterprise archive `petstoreadmin.ear` (`core`, also `all`); it SHALL support `verify` (verifier on the ear), `deploy` (generate SQL, then deploy the ear to the configured server), `undeploy` of application `AdminEAR`, and `clean`.

### Requirement: Behaviour LDG-L0-1-009: name the application AdminEAR on deployment
ID: SWHJ9-R-0756
Recovered from: LDG-L0-1-009

The system SHALL name the application `AdminEAR` on deployment.

#### Scenario: LDG-L0-1-009 behaviour observed
ID: SWHJ9-R-0756.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL name the application `AdminEAR` on deployment.

### Requirement: Behaviour LDG-L0-11-018: run the order-by-status query of the OPC admin
ID: SWHJ9-R-0757
Recovered from: LDG-L0-11-018

The system SHALL run the order-by-status query of the OPC admin facade in a transaction.

#### Scenario: LDG-L0-11-018 behaviour observed
ID: SWHJ9-R-0757.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL run the order-by-status query of the OPC admin facade in a transaction.

### Requirement: Behaviour LDG-L0-2-003: load 10 Duke images from /resources/duke + i
ID: SWHJ9-R-0758
Recovered from: LDG-L0-2-003

The system SHALL load `10` Duke images from `/resources/duke` + i + `.gif` at class load. GIVEN an image resource is missing WHEN the class loads THEN the system SHALL have no handling and class initialization fails with an exception.

#### Scenario: LDG-L0-2-003 behaviour observed
ID: SWHJ9-R-0758.01
- **GIVEN** an image resource is missing
- **WHEN** the class loads
- **THEN** the outcome stated in the requirement holds: The system SHALL load `10` Duke images from `/resources/duke` + i + `.gif` at class load.

### Requirement: Screen LDG-L0-2-009: recreate the gradient background WHEN the size changed
ID: SWHJ9-R-0759
Recovered from: LDG-L0-2-009

The system SHALL recreate the gradient background WHEN the size changed or no paint is cached. The system SHALL select icon 0 WHEN the icon index is >= the icon count, otherwise the icon at the index, and draw it at the left inset with its bottom `6` px above the bottom inset. WHEN fading THEN the system SHALL draw the name with an alpha composite using the fade. WHEN not fading and the name y >= height - bottom inset - `22` THEN the system SHALL start fading and reset the icon index to 0. The system SHALL draw the name `5` px right of the icon with a red-to-blue gradient.

#### Scenario: LDG-L0-2-009 behaviour observed
ID: SWHJ9-R-0759.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the size changed or no paint is cached
- **THEN** the outcome stated in the requirement holds: The system SHALL recreate the gradient background WHEN the size changed or no paint is cached.

### Requirement: Behaviour LDG-L0-2-010: GIVEN the names array is empty or null
ID: SWHJ9-R-0760
Recovered from: LDG-L0-2-010

GIVEN the names array is empty or null WHEN the panel paints THEN the system SHALL perform no validation, and reading the name throws an exception and the modulo by the names length divides by zero.

#### Scenario: LDG-L0-2-010 behaviour observed
ID: SWHJ9-R-0760.01
- **GIVEN** the names array is empty or null
- **WHEN** the panel paints
- **THEN** the outcome stated in the requirement holds: GIVEN the names array is empty or null WHEN the panel paints THEN the system SHALL perform no validation, and reading the name throws an exception and the modulo by the names length divides by zero.

### Requirement: Behaviour LDG-L0-2-012: WHEN fading or the icon index <= the
ID: SWHJ9-R-0761
Recovered from: LDG-L0-2-012

WHEN fading or the icon index <= the icon count THEN the system SHALL increment the icon index. WHEN fading THEN the system SHALL decrease the fade by `0.05f` per tick. WHEN fade <= `0.0f` THEN the system SHALL move to the next name (wrapping), reset the name y to `-10`, set fading false and set fade to `1.0f`.

#### Scenario: LDG-L0-2-012 behaviour observed
ID: SWHJ9-R-0761.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** fading or the icon index <= the icon count
- **THEN** the outcome stated in the requirement holds: WHEN fading or the icon index <= the icon count THEN the system SHALL increment the icon index.

### Requirement: Behaviour LDG-L0-2-018: GIVEN the initial state has the icon index
ID: SWHJ9-R-0762
Recovered from: LDG-L0-2-018

GIVEN the initial state has the icon index equal to the icon count of `10` WHEN the animation runs THEN the system SHALL show icon 0 at rest until fading begins, which resets the index to 0, and then the index increments.

#### Scenario: LDG-L0-2-018 behaviour observed
ID: SWHJ9-R-0762.01
- **GIVEN** the initial state has the icon index equal to the icon count of `10`
- **WHEN** the animation runs
- **THEN** the outcome stated in the requirement holds: GIVEN the initial state has the icon index equal to the icon count of `10` WHEN the animation runs THEN the system SHALL show icon 0 at rest until fading begins, which resets the index to 0, and then the index increments.

### Requirement: Behaviour LDG-L0-3-002: start the bar chart maximum value, bar width
ID: SWHJ9-R-0763
Recovered from: LDG-L0-3-002

The system SHALL start the bar chart maximum value, bar width and value interval each at `0f`.

#### Scenario: LDG-L0-3-002 behaviour observed
ID: SWHJ9-R-0763.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL start the bar chart maximum value, bar width and value interval each at `0f`.

### Requirement: Behaviour LDG-L0-3-003: , WHEN drawing the bar chart axes, draw
ID: SWHJ9-R-0764
Recovered from: LDG-L0-3-003

The system SHALL, WHEN drawing the bar chart axes, draw a black y-axis and x-axis, and for each key draw a tic and a label centered below the x-axis, advancing by the bar width. The system SHALL draw the y-axis labels as follows: a loop draws NUM_TICS-1 tics from the bottom axis point, each labelled with the float string of the value, starting at `0.0` and increasing by the value interval; then a final tic is drawn at the top inset, labelled with the accumulated value, with the label y position taken from the accumulated y (so the label can be misaligned with the final tic). GIVEN the tic spacing is the integer division (height - 2*top inset)/(NUM_TICS-1), WHEN drawing THEN rounding error accumulates, which is why the last tic is drawn separately at the top inset.

#### Scenario: LDG-L0-3-003 behaviour observed
ID: SWHJ9-R-0764.01
- **GIVEN** the tic spacing is the integer division (height - 2*top inset)/(NUM_TICS-1)
- **WHEN** drawing the bar chart axes, draw a black y-axis and x-axis, and for each key draw a tic and a label centered below the x-axis, advancing by the bar width
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN drawing the bar chart axes, draw a black y-axis and x-axis, and for each key draw a tic and a label centered below the x-axis, advancing by the bar width.

### Requirement: Behaviour LDG-L0-3-019: default the chart start date to 1/1/2001 and
ID: SWHJ9-R-0765
Recovered from: LDG-L0-3-019

The system SHALL default the chart start date to `1/1/2001` and end date to `12/31/2002`. GIVEN source comments state a start of 1/12/2001 and an end defaulting to the present day, THEN the system SHALL still use the hardcoded `1/1/2001` and `12/31/2002`, so the end date does not default to the present day.

#### Scenario: LDG-L0-3-019 behaviour observed
ID: SWHJ9-R-0765.01
- **GIVEN** source comments state a start of 1/12/2001 and an end defaulting to the present day
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL default the chart start date to `1/1/2001` and end date to `12/31/2002`.

### Requirement: Behaviour LDG-L0-3-024: , WHEN a chart model is created, start
ID: SWHJ9-R-0766
Recovered from: LDG-L0-3-024

The system SHALL, WHEN a chart model is created, start with start date `1/1/2001`, end date `12/31/2002` and view mode `null` (top level view); the constructor does nothing itself.

#### Scenario: LDG-L0-3-024 behaviour observed
ID: SWHJ9-R-0766.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a chart model is created, start with start date `1/1/2001`, end date `12/31/2002` and view mode `null` (top level view); the constructor does nothing itself.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a chart model is created, start with start date `1/1/2001`, end date `12/31/2002` and view mode `null` (top level view); the constructor does nothing itself.

### Requirement: Behaviour LDG-L0-4-001: hold the developer names Joshua Outwater, Hans Muller
ID: SWHJ9-R-0767
Recovered from: LDG-L0-4-001

The system SHALL hold the developer names `Joshua Outwater`, `Hans Muller`, `Vijay Ramachandran`, `Shannon Hickey`, `Jeff Dinkins`, `Mark Davidson`, `Rene Schmidt` and `Norbert Lindenberg` in a static list; no About dialog use is shown.

#### Scenario: LDG-L0-4-001 behaviour observed
ID: SWHJ9-R-0767.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL hold the developer names `Joshua Outwater`, `Hans Muller`, `Vijay Ramachandran`, `Shannon Hickey`, `Jeff Dinkins`, `Mark Davidson`, `Rene Schmidt` and `Norbert Lindenberg` in a static list; no About dialog use is shown.

### Requirement: Behaviour LDG-L0-4-009: , GIVEN a status that is not one
ID: SWHJ9-R-0768
Recovered from: LDG-L0-4-009

The system SHALL, GIVEN a status that is not one of the four constants by reference comparison, do nothing and accept it without an exception. GIVEN a status string equal in text to a constant but a different String instance, THEN it counts as invalid by that comparison, and no exception is thrown either way.

#### Scenario: LDG-L0-4-009 behaviour observed
ID: SWHJ9-R-0768.01
- **GIVEN** a status that is not one of the four constants by reference comparison, do nothing and accept it without an exception
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN a status that is not one of the four constants by reference comparison, do nothing and accept it without an exception.

### Requirement: Behaviour LDG-L0-4-014: , WHEN the orders value is not -1
ID: SWHJ9-R-0769
Recovered from: LDG-L0-4-014

The system SHALL, WHEN the orders value is not `-1`, append ` orders=` with the orders value as a float (e.g. 5.0), and otherwise append ` revenue=` with the revenue.

#### Scenario: LDG-L0-4-014 behaviour observed
ID: SWHJ9-R-0769.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the orders value is not `-1`, append ` orders=` with the orders value as a float (e.g
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the orders value is not `-1`, append ` orders=` with the orders value as a float (e.g. 5.0), and otherwise append ` revenue=` with the revenue.

### Requirement: Behaviour LDG-L0-4-015: declare a date format MM/dd/yyyy in the pie
ID: SWHJ9-R-0770
Recovered from: LDG-L0-4-015

The system SHALL declare a date format `MM/dd/yyyy` in the pie chart panel; its use is not shown.

#### Scenario: LDG-L0-4-015 behaviour observed
ID: SWHJ9-R-0770.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL declare a date format `MM/dd/yyyy` in the pie chart panel; its use is not shown.

### Requirement: Behaviour LDG-L0-4-016: provide the mouse handler with an empty constructor
ID: SWHJ9-R-0771
Recovered from: LDG-L0-4-016

The system SHALL provide the mouse handler with an empty constructor that does nothing.

#### Scenario: LDG-L0-4-016 behaviour observed
ID: SWHJ9-R-0771.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL provide the mouse handler with an empty constructor that does nothing.

### Requirement: Behaviour LDG-L0-4-017: , WHEN the sales order count is read
ID: SWHJ9-R-0772
Recovered from: LDG-L0-4-017

The system SHALL, WHEN the sales order count is read, return the int orders value as a float.

#### Scenario: LDG-L0-4-017 behaviour observed
ID: SWHJ9-R-0772.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the sales order count is read, return the int orders value as a float.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the sales order count is read, return the int orders value as a float.

### Requirement: Behaviour LDG-L0-5-003: render the pie chart legend so that, for
ID: SWHJ9-R-0773
Recovered from: LDG-L0-5-003

The system SHALL render the pie chart legend so that, for each key index i, the box color is colorList[i % number of keys], the box is a square of side boxWH at x `10`, the text is drawn at x `10`+boxWH+`2` with baseline y+boxWH-descent in `Color.black`, and y advances by boxWH+`2`.

#### Scenario: LDG-L0-5-003 behaviour observed
ID: SWHJ9-R-0773.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL render the pie chart legend so that, for each key index i, the box color is colorList[i % number of keys], the box is a square of side boxWH at x `10`, the text is drawn at x `10`+boxWH+`2` with baseline y+boxWH-descent in `Color.black`, and y advances by boxWH+`2`.

### Requirement: Behaviour LDG-L0-5-010: forward value reads to the underlying model. GIVEN
ID: SWHJ9-R-0774
Recovered from: LDG-L0-5-010

The system SHALL forward value reads to the underlying model. GIVEN the model is not set (null) WHEN a value read, value write, column name, column class or cell editability request is made THEN the system SHALL fail with a NullPointerException, because there is no null check.

#### Scenario: LDG-L0-5-010 behaviour observed
ID: SWHJ9-R-0774.01
- **GIVEN** the model is not set (null)
- **WHEN** a value read, value write, column name, column class or cell editability request is made
- **THEN** the outcome stated in the requirement holds: The system SHALL forward value reads to the underlying model.

### Requirement: Behaviour LDG-L0-5-019: , WHEN the table and its header are
ID: SWHJ9-R-0775
Recovered from: LDG-L0-5-019

The system SHALL, WHEN the table and its header are non-null, give the header cell the header's foreground, background and font. WHEN the column is the sorting column and ascending THEN it SHALL show the down arrow icon `/resources/arrowDown.gif`. WHEN it is the sorting column and not ascending THEN it SHALL show the up arrow icon `/resources/arrowUp.gif`. GIVEN the column is not the sorting column WHEN the table and header are non-null THEN the icon SHALL be cleared (null); if the header is null the icon is left unchanged. The cell text SHALL be empty WHEN the value is null and otherwise the value's string, with the border `TableHeader.cellBorder`.

#### Scenario: LDG-L0-5-019 behaviour observed
ID: SWHJ9-R-0775.01
- **GIVEN** the column is not the sorting column
- **WHEN** the table and its header are non-null, give the header cell the header's foreground, background and font
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the table and its header are non-null, give the header cell the header's foreground, background and font.

### Requirement: Behaviour LDG-L0-5-022: , WHEN a property change named selected occurs
ID: SWHJ9-R-0776
Recovered from: LDG-L0-5-022

The system SHALL, WHEN a property change named `selected` occurs, set the button's selected state to the new value and ignore other properties. GIVEN a selected event with a null new value, or a null property name, THEN the system SHALL throw a NullPointerException.

#### Scenario: LDG-L0-5-022 behaviour observed
ID: SWHJ9-R-0776.01
- **GIVEN** a selected event with a null new value, or a null property name
- **WHEN** a property change named `selected` occurs, set the button's selected state to the new value and ignore other properties
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a property change named `selected` occurs, set the button's selected state to the new value and ignore other properties.

### Requirement: Behaviour LDG-L0-5-023: , WHEN the status bar instance is requested
ID: SWHJ9-R-0777
Recovered from: LDG-L0-5-023

The system SHALL, WHEN the status bar instance is requested or deserialized, always return the same single shared instance.

#### Scenario: LDG-L0-5-023 behaviour observed
ID: SWHJ9-R-0777.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the status bar instance is requested or deserialized, always return the same single shared instance.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the status bar instance is requested or deserialized, always return the same single shared instance.

### Requirement: Behaviour LDG-L0-6-005: make the worker wait while the queue is
ID: SWHJ9-R-0778
Recovered from: LDG-L0-6-005

The system SHALL make the worker wait while the queue is empty and not stopped, otherwise loop forever taking the first item and running it outside the lock in FIFO order. GIVEN stopped is true after wake WHEN the worker resumes THEN it SHALL return and not run any remaining queued items. GIVEN the worker is interrupted while waiting WHEN the interruption occurs THEN it SHALL set stopped to true and exit silently, swallowing the interruption. GIVEN a work item throws a RuntimeException WHEN it runs THEN the exception SHALL NOT be caught, the worker thread SHALL terminate and later items SHALL never run.

#### Scenario: LDG-L0-6-005 behaviour observed
ID: SWHJ9-R-0778.01
- **GIVEN** stopped is true after wake
- **WHEN** the worker resumes
- **THEN** the outcome stated in the requirement holds: The system SHALL make the worker wait while the queue is empty and not stopped, otherwise loop forever taking the first item and running it outside the lock in FIFO order.

### Requirement: Screen LDG-L0-6-015: show the admin page titled Javatm Pet Store
ID: SWHJ9-R-0779
Recovered from: LDG-L0-6-015

The system SHALL show the admin page titled `Java[tm] Pet Store Admin Page` with heading `Java Pet Store Admin Page`, and descriptive text on the Admin Client and Java WebStart with a link to `http://java.sun.com/products/javawebstart/`, stating that the admin can get sales, revenue, orders by state and approve/deny pending orders.

#### Scenario: LDG-L0-6-015 behaviour observed
ID: SWHJ9-R-0779.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL show the admin page titled `Java[tm] Pet Store Admin Page` with heading `Java Pet Store Admin Page`, and descriptive text on the Admin Client and Java WebStart with a link to `http://java.sun.com/products/javawebstart/`, stating that the admin can get sales, revenue, orders by state and approve/deny pending orders.

### Requirement: Behaviour LDG-L0-6-017: list index.html as the welcome file, although the
ID: SWHJ9-R-0780
Recovered from: LDG-L0-6-017

The system SHALL list `index.html` as the welcome file, although the page present is index.jsp.

#### Scenario: LDG-L0-6-017 behaviour observed
ID: SWHJ9-R-0780.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL list `index.html` as the welcome file, although the page present is index.jsp.

### Requirement: Behaviour LDG-L0-7-006: map the queue connection factory reference to the
ID: SWHJ9-R-0781
Recovered from: LDG-L0-7-006

The system SHALL map the queue connection factory reference to the admin queue connection factory. WHEN the AsyncSender component obtains the queue connection factory THEN the system SHALL use the default resource principal with name `j2ee` and a stored password.

#### Scenario: LDG-L0-7-006 behaviour observed
ID: SWHJ9-R-0781.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the AsyncSender component obtains the queue connection factory
- **THEN** the outcome stated in the requirement holds: The system SHALL map the queue connection factory reference to the admin queue connection factory.

### Requirement: Behaviour LDG-L0-8-001: build an order details value holding the order
ID: SWHJ9-R-0782
Recovered from: LDG-L0-8-001

The system SHALL build an order details value holding the order id, user id, order date, order value (float) and order status exactly as given, and SHALL return each of them exactly as supplied. GIVEN any argument is null or any float value is given WHEN the order details is constructed THEN the system SHALL accept it with no validation.

#### Scenario: LDG-L0-8-001 behaviour observed
ID: SWHJ9-R-0782.01
- **GIVEN** any argument is null or any float value is given
- **WHEN** the order details is constructed
- **THEN** the outcome stated in the requirement holds: The system SHALL build an order details value holding the order id, user id, order date, order value (float) and order status exactly as given, and SHALL return each of them exactly as supplied.

### Requirement: Behaviour LDG-L0-8-008: expose the orders transfer object as a read-only
ID: SWHJ9-R-0783
Recovered from: LDG-L0-8-008

The system SHALL expose the orders transfer object as a read-only collection offering iterator, size, contains, containsAll, equals, hashCode, isEmpty and toArray, with a mutable list-backed collection as its only implementation.

#### Scenario: LDG-L0-8-008 behaviour observed
ID: SWHJ9-R-0783.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL expose the orders transfer object as a read-only collection offering iterator, size, contains, containsAll, equals, hashCode, isEmpty and toArray, with a mutable list-backed collection as its only implementation.

### Requirement: Behaviour LDG-L1-1-003: , when the orders view model is updated
ID: SWHJ9-R-0784
Recovered from: LDG-L1-1-003

The system SHALL, when the orders view model is updated and orders is not null, rebuild the row mapping so that it holds the indices of orders whose status matches an entry of the status list, adding an order once for each matching status-list entry (duplicates possible). GIVEN orders is null THEN the mapping SHALL NOT be rebuilt. The system SHALL always, even when orders is null, fire the orders-data-changed notification `ORDER_DATA_CHANGED`.

#### Scenario: LDG-L1-1-003 behaviour observed
ID: SWHJ9-R-0784.01
- **GIVEN** orders is null
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the orders view model is updated and orders is not null, rebuild the row mapping so that it holds the indices of orders whose status matches an entry of the status list, adding an order once for each matching status-list entry (duplicates possible).

### Requirement: Behaviour LDG-L1-1-006: WHEN a status value is set on a
ID: SWHJ9-R-0785
Recovered from: LDG-L1-1-006

WHEN a status value is set on a row of the approve table THEN the system SHALL replace the order locally with a new order having the same id, user, date and amount and the new status, and fire a row-updated event without refreshing all data. The system SHALL cast the value to a string without validating the status, make the change locally only with no server update in this operation, and ignore the column argument, always replacing the status. GIVEN the value is not a string THEN the operation fails with an unhandled ClassCastException.

#### Scenario: LDG-L1-1-006 behaviour observed
ID: SWHJ9-R-0785.01
- **GIVEN** the value is not a string
- **WHEN** a status value is set on a row of the approve table
- **THEN** the outcome stated in the requirement holds: WHEN a status value is set on a row of the approve table THEN the system SHALL replace the order locally with a new order having the same id, user, date and amount and the new status, and fire a row-updated event without refreshing all data.

### Requirement: Behaviour LDG-L1-1-010: WHEN a refresh-chart response arrives THEN the system
ID: SWHJ9-R-0786
Recovered from: LDG-L1-1-010

WHEN a refresh-chart response arrives THEN the system SHALL cast the returned value to a sales array and store it only for a pie or bar chart model (neither otherwise), then update the model, set the status bar message to null and fire `ENABLE_ACTIONS`. GIVEN the value is not a sales array THEN an unhandled ClassCastException occurs.

#### Scenario: LDG-L1-1-010 behaviour observed
ID: SWHJ9-R-0786.01
- **GIVEN** the value is not a sales array
- **WHEN** a refresh-chart response arrives
- **THEN** the outcome stated in the requirement holds: WHEN a refresh-chart response arrives THEN the system SHALL cast the returned value to a sales array and store it only for a pie or bar chart model (neither otherwise), then update the model, set the status bar message to null and fire `ENABLE_ACTIONS`.

### Requirement: Behaviour LDG-L1-1-011: create a pie chart model with default construction
ID: SWHJ9-R-0787
Recovered from: LDG-L1-1-011

The system SHALL create a pie chart model with default construction through the base chart model.

#### Scenario: LDG-L1-1-011 behaviour observed
ID: SWHJ9-R-0787.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create a pie chart model with default construction through the base chart model.

### Requirement: Behaviour LDG-L1-1-012: create a bar chart model with default construction
ID: SWHJ9-R-0788
Recovered from: LDG-L1-1-012

The system SHALL create a bar chart model with default construction through the base chart model.

#### Scenario: LDG-L1-1-012 behaviour observed
ID: SWHJ9-R-0788.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create a bar chart model with default construction through the base chart model.

### Requirement: Behaviour LDG-L1-2-002: format request dates and parse order dates using
ID: SWHJ9-R-0789
Recovered from: LDG-L1-2-002

The system SHALL format request dates and parse order dates using the pattern `MM/dd/yyyy`. GIVEN unparseable date text WHEN parsing THEN the system SHALL yield null without raising an exception.

#### Scenario: LDG-L1-2-002 behaviour observed
ID: SWHJ9-R-0789.01
- **GIVEN** unparseable date text
- **WHEN** parsing
- **THEN** the outcome stated in the requirement holds: The system SHALL format request dates and parse order dates using the pattern `MM/dd/yyyy`.

### Requirement: Behaviour LDG-L1-2-004: send each request as a POST with Content-Type
ID: SWHJ9-R-0790
Recovered from: LDG-L1-2-004

The system SHALL send each request as a `POST` with `Content-Type` `application/x-www-form-urlencoded` and a `JSESSIONID` header of `HAHAHAHA`, with caches off and output on, then connect. The system SHALL write the request body using the low byte of each character, read the response one character at a time using the platform default charset, and parse it as XML. GIVEN any exception during connect, send, read or parse WHEN posting THEN the system SHALL disconnect if a connection exists, swallow the exception and return `null`. WHEN finished THEN the system SHALL close output and input streams if non-null and ignore IOExceptions on close.

#### Scenario: LDG-L1-2-004 behaviour observed
ID: SWHJ9-R-0790.01
- **GIVEN** any exception during connect, send, read or parse
- **WHEN** posting
- **THEN** the outcome stated in the requirement holds: The system SHALL send each request as a `POST` with `Content-Type` `application/x-www-form-urlencoded` and a `JSESSIONID` header of `HAHAHAHA`, with caches off and output on, then connect.

### Requirement: Behaviour LDG-L1-2-006: return the first child's value of a node
ID: SWHJ9-R-0791
Recovered from: LDG-L1-2-006

The system SHALL return the first child's value of a node as its body. GIVEN any exception, including a null node, WHEN reading the body THEN the system SHALL print the stack trace and return `null`. The document variant SHALL take the first element with the given tag and return `null` on failure.

#### Scenario: LDG-L1-2-006 behaviour observed
ID: SWHJ9-R-0791.01
- **GIVEN** any exception, including a null node
- **WHEN** reading the body
- **THEN** the outcome stated in the requirement holds: The system SHALL return the first child's value of a node as its body.

### Requirement: Behaviour LDG-L1-2-007: parse a date from a node using MM/dd/yyyy
ID: SWHJ9-R-0792
Recovered from: LDG-L1-2-007

The system SHALL parse a date from a node using `MM/dd/yyyy`, yielding `null` for unparseable text. GIVEN an exception such as a null body WHEN parsing THEN the system SHALL print the stack trace and return `null`.

#### Scenario: LDG-L1-2-007 behaviour observed
ID: SWHJ9-R-0792.01
- **GIVEN** an exception such as a null body
- **WHEN** parsing
- **THEN** the outcome stated in the requirement holds: The system SHALL parse a date from a node using `MM/dd/yyyy`, yielding `null` for unparseable text.

### Requirement: Behaviour LDG-L1-2-012: parse an order node by iterating element children
ID: SWHJ9-R-0793
Recovered from: LDG-L1-2-012

The system SHALL parse an order node by iterating element children only, mapping `OrderId`, `UserId`, `OrderDate`, `OrderAmount` (default `-1.0f`) and `OrderStatus` to the order's fields. GIVEN an `OrderStatus` text not among the known values WHEN parsing THEN the status SHALL be null. GIVEN a null `OrderStatus` body THEN a NullPointerException SHALL abort parsing.

#### Scenario: LDG-L1-2-012 behaviour observed
ID: SWHJ9-R-0793.01
- **GIVEN** an `OrderStatus` text not among the known values
- **WHEN** parsing
- **THEN** the outcome stated in the requirement holds: The system SHALL parse an order node by iterating element children only, mapping `OrderId`, `UserId`, `OrderDate`, `OrderAmount` (default `-1.0f`) and `OrderStatus` to the order's fields.

### Requirement: Behaviour LDG-L1-2-013: request orders with <Type>GETORDERS</Type> and <Status> status </Status>
ID: SWHJ9-R-0794
Recovered from: LDG-L1-2-013

The system SHALL request orders with `<Type>GETORDERS</Type>` and `<Status>` status `</Status>` (status inserted unescaped), and parse every element named `Order` into an order, including all. GIVEN the HTTP post fails and returns null WHEN getting orders THEN the system SHALL throw a NullPointerException.

#### Scenario: LDG-L1-2-013 behaviour observed
ID: SWHJ9-R-0794.01
- **GIVEN** the HTTP post fails and returns null
- **WHEN** getting orders
- **THEN** the outcome stated in the requirement holds: The system SHALL request orders with `<Type>GETORDERS</Type>` and `<Status>` status `</Status>` (status inserted unescaped), and parse every element named `Order` into an order, including all.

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

### Requirement: Behaviour LDG-L1-3-007: return false for a point-containment test WHEN there
ID: SWHJ9-R-0798
Recovered from: LDG-L1-3-007

The system SHALL return `false` for a point-containment test WHEN there are no arcs. GIVEN the point lies within an arc WHEN tested THEN the system SHALL set the tooltip to the key followed by ` (`, the percentage formatted with the decimal format, and `%)`, and return `true`; the system SHALL continue through all arcs so the last matching arc wins, and SHALL return `false` if none match.

#### Scenario: LDG-L1-3-007 behaviour observed
ID: SWHJ9-R-0798.01
- **GIVEN** the point lies within an arc
- **WHEN** there are no arcs
- **THEN** the outcome stated in the requirement holds: The system SHALL return `false` for a point-containment test WHEN there are no arcs.

### Requirement: Behaviour LDG-L1-4-001: , WHEN a table sorter is created without
ID: SWHJ9-R-0799
Recovered from: LDG-L1-4-001

The system SHALL, WHEN a table sorter is created without a model, start with an empty row index mapping (`new int[0]`), no model set and no sorting columns.

#### Scenario: LDG-L1-4-001 behaviour observed
ID: SWHJ9-R-0799.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a table sorter is created without a model, start with an empty row index mapping (`new int[0]`), no model set and no sorting columns.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a table sorter is created without a model, start with an empty row index mapping (`new int[0]`), no model set and no sorting columns.

### Requirement: Behaviour LDG-L1-4-005: compare String columns by compareTo result normalised to
ID: SWHJ9-R-0800
Recovered from: LDG-L1-4-005

The system SHALL compare String columns by compareTo result normalised to `-1`, `1` or `0`. The system SHALL compare Boolean columns as: equal gives `0`; first true gives `1`; otherwise `-1` (false is less than true). The system SHALL compare any other column class by toString() values as strings giving `-1`, `1` or `0`. GIVEN a column class that is a Number subclass but not a direct subclass, or a Date subclass such as java.sql.Timestamp, WHEN compared THEN the system SHALL use the toString string comparison.

#### Scenario: LDG-L1-4-005 behaviour observed
ID: SWHJ9-R-0800.01
- **GIVEN** a column class that is a Number subclass but not a direct subclass, or a Date subclass such as java.sql.Timestamp
- **WHEN** compared
- **THEN** the outcome stated in the requirement holds: The system SHALL compare String columns by compareTo result normalised to `-1`, `1` or `0`.

### Requirement: Behaviour LDG-L1-4-008: , WHEN the model changes, reallocate indexes, resort
ID: SWHJ9-R-0801
Recovered from: LDG-L1-4-008

The system SHALL, WHEN the model changes, reallocate indexes, resort, then forward the event to listeners. The re-sort SHALL use the previously chosen sorting columns and direction; GIVEN none chosen, order SHALL stay identity.

#### Scenario: LDG-L1-4-008 behaviour observed
ID: SWHJ9-R-0801.01
- **GIVEN** none chosen, order SHALL stay identity.
- **WHEN** the model changes, reallocate indexes, resort, then forward the event to listeners
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the model changes, reallocate indexes, resort, then forward the event to listeners. The re-sort SHALL use the previously chosen sorting columns and direction; GIVEN none chosen, order SHALL stay identity.

### Requirement: Behaviour LDG-L1-4-011: , WHEN the alternative quadratic sort is called
ID: SWHJ9-R-0802
Recovered from: LDG-L1-4-011

The system SHALL, WHEN the alternative quadratic sort is called (not used by the normal sort), swap a pair when compare returns `-1`.

#### Scenario: LDG-L1-4-011 behaviour observed
ID: SWHJ9-R-0802.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the alternative quadratic sort is called (not used by the normal sort), swap a pair when compare returns `-1`.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the alternative quadratic sort is called (not used by the normal sort), swap a pair when compare returns `-1`.

### Requirement: Behaviour LDG-L1-4-015: , WHEN a value is written, check the
ID: SWHJ9-R-0803
Recovered from: LDG-L1-4-015

The system SHALL, WHEN a value is written, check the model first (printing the message on mismatch), then write to the model at the mapped row.

#### Scenario: LDG-L1-4-015 behaviour observed
ID: SWHJ9-R-0803.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a value is written, check the model first (printing the message on mismatch), then write to the model at the mapped row.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a value is written, check the model first (printing the message on mismatch), then write to the model at the mapped row.

### Requirement: Behaviour LDG-L1-4-019: , WHEN the click count is exactly 1
ID: SWHJ9-R-0804
Recovered from: LDG-L1-4-019

The system SHALL, WHEN the click count is exactly `1` and the column is not `-1`, sort ascending when the shift mask is `0`, else descending. The system SHALL repaint on every click regardless.

#### Scenario: LDG-L1-4-019 behaviour observed
ID: SWHJ9-R-0804.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the click count is exactly `1` and the column is not `-1`, sort ascending when the shift mask is `0`, else descending
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the click count is exactly `1` and the column is not `-1`, sort ascending when the shift mask is `0`, else descending.

### Requirement: Behaviour LDG-L10-1-003: , GIVEN no session exists, WHEN a request
ID: SWHJ9-R-0805
Recovered from: LDG-L10-1-003

The system SHALL, GIVEN no session exists, WHEN a request is received, write the header plus `<Error>Session Timed Out; Please exit and login as admin from the login page</Error>` inside Response, without setting the content type, and not process the request. The system SHALL, GIVEN a session exists, set the content type to `text/xml`, read the request body line by line appending `\n` after each line until end of input, then write the processed response.

#### Scenario: LDG-L10-1-003 behaviour observed
ID: SWHJ9-R-0805.01
- **GIVEN** no session exists
- **WHEN** a request is received, write the header plus `<Error>Session Timed Out; Please exit and login as admin from the login page</Error>` inside Response, without setting the content type, and not process the request
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN no session exists, WHEN a request is received, write the header plus `<Error>Session Timed Out; Please exit and login as admin from the login page</Error>` inside Response, without setting the content type, and not process the request.

### Requirement: Behaviour LDG-L10-1-004: , GIVEN the orders listing returns null (no
ID: SWHJ9-R-0806
Recovered from: LDG-L10-1-004

The system SHALL, GIVEN the orders listing returns null (no orders or a back-end admin exception), WHEN the request is processed, print the string `null` to the client with no XML error reply.

#### Scenario: LDG-L10-1-004 behaviour observed
ID: SWHJ9-R-0806.01
- **GIVEN** the orders listing returns null (no orders or a back-end admin exception)
- **WHEN** the request is processed, print the string `null` to the client with no XML error reply.
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN the orders listing returns null (no orders or a back-end admin exception), WHEN the request is processed, print the string `null` to the client with no XML error reply.

### Requirement: Behaviour LDG-L10-1-007: , WHEN orders for the requested Status are
ID: SWHJ9-R-0807
Recovered from: LDG-L10-1-007

The system SHALL, WHEN orders for the requested `Status` are null, return null with no response body. The system SHALL, WHEN orders are found, reply with `<Type>GETORDERS</Type>`, `<Status>`, `<TotalCount>`, and per `<Order>` the `<OrderId>`, `<UserId>`, `<OrderDate>`, `<OrderAmount>` and `<OrderStatus>`, ending with `</Response>`. The system SHALL, WHEN an admin back-end exception occurs while getting orders, print the stack trace and return null. The system SHALL append Status and order values to the XML without escaping.

#### Scenario: LDG-L10-1-007 behaviour observed
ID: SWHJ9-R-0807.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** orders for the requested `Status` are null, return null with no response body
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN orders for the requested `Status` are null, return null with no response body.

### Requirement: Behaviour LDG-L2-1-001: , when determining chart values, start the maximum
ID: SWHJ9-R-0808
Recovered from: LDG-L2-1-001

The system SHALL, when determining chart values, start the maximum value at `0f` and set it to the largest orders count among all keys; set the y-axis tick interval to the maximum value divided by (number of ticks - 1); find the widest y-axis label string width by iterating over the keys (not the tick count), with label values starting at `0f` and increasing by the tick interval and rendered as float strings.

#### Scenario: LDG-L2-1-001 behaviour observed
ID: SWHJ9-R-0808.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when determining chart values, start the maximum value at `0f` and set it to the largest orders count among all keys; set the y-axis tick interval to the maximum value divided by (number of ticks - 1); find the widest y-axis label string width by iterating over the keys (not the tick count), with label values starting at `0f` and increasing by the tick interval and rendered as float strings.

### Requirement: Behaviour LDG-L2-1-003: return false for a point hit-test when there
ID: SWHJ9-R-0809
Recovered from: LDG-L2-1-003

The system SHALL return false for a point hit-test when there are no bars. GIVEN bars exist WHEN a point is tested THEN the system SHALL check every bar containing the point (not stopping at the first match), set the tooltip to the order count truncated to an integer followed by ` orders` for each matching bar (last match wins), and return true.

#### Scenario: LDG-L2-1-003 behaviour observed
ID: SWHJ9-R-0809.01
- **GIVEN** bars exist
- **WHEN** a point is tested
- **THEN** the outcome stated in the requirement holds: The system SHALL return false for a point hit-test when there are no bars.

### Requirement: Behaviour LDG-L2-1-006: , on construction of the data source, assign
ID: SWHJ9-R-0810
Recovered from: LDG-L2-1-006

The system SHALL, on construction of the data source, assign the parent only after setup completes. GIVEN an exception is caught WHEN constructing THEN the exception SHALL only be printed as a stack trace and the parent and server SHALL remain null.

#### Scenario: LDG-L2-1-006 behaviour observed
ID: SWHJ9-R-0810.01
- **GIVEN** an exception is caught
- **WHEN** constructing
- **THEN** the outcome stated in the requirement holds: The system SHALL, on construction of the data source, assign the parent only after setup completes.

### Requirement: Screen LDG-L2-2-005: present the orders view table with a sorter
ID: SWHJ9-R-0811
Recovered from: LDG-L2-2-005

The system SHALL present the orders view table with a sorter, sorting by header click, columns not reorderable, row selection allowed and an etched border, inside a scroll pane. No cell editor is set on it; read-only is not enforced by this code and depends on the table model.

#### Scenario: LDG-L2-2-005 behaviour observed
ID: SWHJ9-R-0811.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL present the orders view table with a sorter, sorting by header click, columns not reorderable, row selection allowed and an etched border, inside a scroll pane. No cell editor is set on it; read-only is not enforced by this code and depends on the table model.

### Requirement: Screen LDG-L2-2-007: , WHEN the about dialog has not yet
ID: SWHJ9-R-0812
Recovered from: LDG-L2-2-007

The system SHALL, WHEN the about dialog has not yet been created, create it with the title `About.title` and message `About.message`, center it relative to the window and show it. GIVEN the about dialog already exists, WHEN about is invoked, THEN the system SHALL reuse it, re-center it and show it again. The dialog is created modal (`true`).

#### Scenario: LDG-L2-2-007 behaviour observed
ID: SWHJ9-R-0812.01
- **GIVEN** the about dialog already exists
- **WHEN** the about dialog has not yet been created, create it with the title `About.title` and message `About.message`, center it relative to the window and show it
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the about dialog has not yet been created, create it with the title `About.title` and message `About.message`, center it relative to the window and show it.

### Requirement: Behaviour LDG-L2-2-008: use the first character of the localized string
ID: SWHJ9-R-0813
Recovered from: LDG-L2-2-008

The system SHALL use the first character of the localized string for a key as its mnemonic. GIVEN the localized string is empty, WHEN the mnemonic is requested, THEN a StringIndexOutOfBounds error occurs, is not handled and propagates to the caller.

#### Scenario: LDG-L2-2-008 behaviour observed
ID: SWHJ9-R-0813.01
- **GIVEN** the localized string is empty
- **WHEN** the mnemonic is requested
- **THEN** the outcome stated in the requirement holds: The system SHALL use the first character of the localized string for a key as its mnemonic.

### Requirement: Behaviour LDG-L2-2-009: return -1 after printing the stack trace WHEN
ID: SWHJ9-R-0814
Recovered from: LDG-L2-2-009

The system SHALL return `-1` after printing the stack trace WHEN reading the localized string throws or its value is not an integer (number format error or any other exception); the default result is `-1`.

#### Scenario: LDG-L2-2-009 behaviour observed
ID: SWHJ9-R-0814.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** reading the localized string throws or its value is not an integer (number format error or any other exception); the default result is `-1`.
- **THEN** the outcome stated in the requirement holds: The system SHALL return `-1` after printing the stack trace WHEN reading the localized string throws or its value is not an integer (number format error or any other exception); the default result is `-1`.

### Requirement: Behaviour LDG-L2-7-006: , WHEN an administrator requests orders of a
ID: SWHJ9-R-0815
Recovered from: LDG-L2-7-006

The system SHALL, WHEN an administrator requests orders of a given status, return the collection returned by the Manager finder for that status, with no distinctness enforced. GIVEN the finder fails THEN the finder error propagates.

#### Scenario: LDG-L2-7-006 behaviour observed
ID: SWHJ9-R-0815.01
- **GIVEN** the finder fails
- **WHEN** an administrator requests orders of a given status, return the collection returned by the Manager finder for that status, with no distinctness enforced
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN an administrator requests orders of a given status, return the collection returned by the Manager finder for that status, with no distinctness enforced.

### Requirement: Behaviour LDG-L3-1-001: read the bar chart tic count from the
ID: SWHJ9-R-0816
Recovered from: LDG-L3-1-001

The system SHALL read the bar chart tic count from the setting `BarChart.numTics` as an integer; the `-1` fallback is not shown in the code.

#### Scenario: LDG-L3-1-001 behaviour observed
ID: SWHJ9-R-0816.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL read the bar chart tic count from the setting `BarChart.numTics` as an integer; the `-1` fallback is not shown in the code.

### Requirement: Behaviour LDG-L3-1-008: GIVEN a refresh fails WHEN the exception is
ID: SWHJ9-R-0817
Recovered from: LDG-L3-1-008

GIVEN a refresh fails WHEN the exception is handled THEN the system SHALL print the stack trace and report a fatal server error with the exception message; the dialog and exit code 1 are not visible in this code.

#### Scenario: LDG-L3-1-008 behaviour observed
ID: SWHJ9-R-0817.01
- **GIVEN** a refresh fails
- **WHEN** the exception is handled
- **THEN** the outcome stated in the requirement holds: GIVEN a refresh fails WHEN the exception is handled THEN the system SHALL print the stack trace and report a fatal server error with the exception message; the dialog and exit code 1 are not visible in this code.

### Requirement: Behaviour LDG-L3-1-013: GIVEN an update fails WHEN the exception is
ID: SWHJ9-R-0818
Recovered from: LDG-L3-1-013

GIVEN an update fails WHEN the exception is handled THEN the system SHALL print the stack trace and report a fatal server error with the exception message; dialog and exit code 1 are not shown here.

#### Scenario: LDG-L3-1-013 behaviour observed
ID: SWHJ9-R-0818.01
- **GIVEN** an update fails
- **WHEN** the exception is handled
- **THEN** the outcome stated in the requirement holds: GIVEN an update fails WHEN the exception is handled THEN the system SHALL print the stack trace and report a fatal server error with the exception message; dialog and exit code 1 are not shown here.

### Requirement: Behaviour LDG-L3-1-015: GIVEN a chart refresh fails WHEN the exception
ID: SWHJ9-R-0819
Recovered from: LDG-L3-1-015

GIVEN a chart refresh fails WHEN the exception is handled THEN the system SHALL print the stack trace and report a fatal server error with the exception message; dialog and exit code 1 are not shown here.

#### Scenario: LDG-L3-1-015 behaviour observed
ID: SWHJ9-R-0819.01
- **GIVEN** a chart refresh fails
- **WHEN** the exception is handled
- **THEN** the outcome stated in the requirement holds: GIVEN a chart refresh fails WHEN the exception is handled THEN the system SHALL print the stack trace and report a fatal server error with the exception message; dialog and exit code 1 are not shown here.

### Requirement: Screen LDG-L3-1-016: show a menu bar with a File menu
ID: SWHJ9-R-0820
Recovered from: LDG-L3-1-016

The system SHALL show a menu bar with a File menu (name `FileAction.name`, mnemonic `FileAction.mnemonic`) containing the exit action with mnemonic `ExitAction.mnemonic`. The system SHALL set a tooltip only on the Orders item (from the orders action short description); Sales has none.

#### Scenario: LDG-L3-1-016 behaviour observed
ID: SWHJ9-R-0820.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL show a menu bar with a File menu (name `FileAction.name`, mnemonic `FileAction.mnemonic`) containing the exit action with mnemonic `ExitAction.mnemonic`.

### Requirement: Behaviour LDG-L3-1-018: GIVEN keys are null THEN the system SHALL
ID: SWHJ9-R-0821
Recovered from: LDG-L3-1-018

GIVEN keys are null THEN the system SHALL draw nothing. GIVEN keys are present THEN the system SHALL compute each percentage as revenue / totalRevenue * `100`; a zero total gives non-finite values. GIVEN width differs from height THEN the system SHALL size the pie to the smaller dimension with offset (height-width)/2 as truncated integer division, and no offset when equal. WHEN drawing slices THEN the system SHALL start at angle `0`, give each slice extent percentage*`360`/`100`, fill with colorList[i % percentages.length], outline in black, then render the legend.

#### Scenario: LDG-L3-1-018 behaviour observed
ID: SWHJ9-R-0821.01
- **GIVEN** keys are null
- **WHEN** drawing slices
- **THEN** the outcome stated in the requirement holds: GIVEN keys are null THEN the system SHALL draw nothing.

### Requirement: Screen LDG-L3-1-019: WHEN the About action is performed THEN the
ID: SWHJ9-R-0822
Recovered from: LDG-L3-1-019

WHEN the About action is performed THEN the system SHALL open the About dialog, created on first use with title `About.title` and message `About.message`, then reused.

#### Scenario: LDG-L3-1-019 behaviour observed
ID: SWHJ9-R-0822.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the About action is performed
- **THEN** the outcome stated in the requirement holds: WHEN the About action is performed THEN the system SHALL open the About dialog, created on first use with title `About.title` and message `About.message`, then reused.

### Requirement: Screen LDG-L4-1-006: , WHEN the order approval button panel is
ID: SWHJ9-R-0823
Recovered from: LDG-L4-1-006

The system SHALL, WHEN the order approval button panel is created, show Approve, Deny and Commit buttons in that order in a flow layout, with labels and mnemonics taken from localized resources. No error path is shown in this code.

#### Scenario: LDG-L4-1-006 behaviour observed
ID: SWHJ9-R-0823.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the order approval button panel is created, show Approve, Deny and Commit buttons in that order in a flow layout, with labels and mnemonics taken from localized resources
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the order approval button panel is created, show Approve, Deny and Commit buttons in that order in a flow layout, with labels and mnemonics taken from localized resources. No error path is shown in this code.

### Requirement: Behaviour LDG-L4-1-007: , WHEN Approve is clicked, set the value
ID: SWHJ9-R-0824
Recovered from: LDG-L4-1-007

The system SHALL, WHEN Approve is clicked, set the value in column index `4` to `APPROVED` for each selected table row and repaint the table after each row. GIVEN no selection, THEN nothing happens.

#### Scenario: LDG-L4-1-007 behaviour observed
ID: SWHJ9-R-0824.01
- **GIVEN** no selection
- **WHEN** Approve is clicked, set the value in column index `4` to `APPROVED` for each selected table row and repaint the table after each row
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN Approve is clicked, set the value in column index `4` to `APPROVED` for each selected table row and repaint the table after each row.

### Requirement: Behaviour LDG-L4-1-008: , WHEN Deny is clicked, set the value
ID: SWHJ9-R-0825
Recovered from: LDG-L4-1-008

The system SHALL, WHEN Deny is clicked, set the value in column index `4` to `DENIED` for each selected table row and repaint the table after each row. GIVEN no selection, THEN nothing happens.

#### Scenario: LDG-L4-1-008 behaviour observed
ID: SWHJ9-R-0825.01
- **GIVEN** no selection
- **WHEN** Deny is clicked, set the value in column index `4` to `DENIED` for each selected table row and repaint the table after each row
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN Deny is clicked, set the value in column index `4` to `DENIED` for each selected table row and repaint the table after each row.

### Requirement: Screen LDG-L5-1-001: , when the bar chart panel is built
ID: SWHJ9-R-0826
Recovered from: LDG-L5-1-001

The system SHALL, when the bar chart panel is built, show a north panel containing a label made of the `BarChart.description` text, a space and the `Chart.from` text, a start date field, a `Chart.to` label and an end date field, both date fields initialised from the model dates. The system SHALL add a submit button labelled with the `SubmitButton.text` text to that north panel (not placed separately) and place the bar chart in the center.

#### Scenario: LDG-L5-1-001 behaviour observed
ID: SWHJ9-R-0826.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the bar chart panel is built, show a north panel containing a label made of the `BarChart.description` text, a space and the `Chart.from` text, a start date field, a `Chart.to` label and an end date field, both date fields initialised from the model dates.

### Requirement: Screen LDG-L7-1-002: wire listeners so that the client listens to
ID: SWHJ9-R-0827
Recovered from: LDG-L7-1-002

The system SHALL wire listeners so that the client listens to enable/disable actions; the orders view panel to order data changes; the approve panel to order data changes and enable/disable; the pie chart panel to pie data changes and enable/disable; the bar chart panel to bar data changes and enable/disable. GIVEN the admin client UI is created THEN the sales tabbed pane (pie and bar charts) is built but not added to the content pane by this creation step.

#### Scenario: LDG-L7-1-002 behaviour observed
ID: SWHJ9-R-0827.01
- **GIVEN** the admin client UI is created
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL wire listeners so that the client listens to enable/disable actions; the orders view panel to order data changes; the approve panel to order data changes and enable/disable; the pie chart panel to pie data changes and enable/disable; the bar chart panel to bar data changes and enable/disable.

### Requirement: Behaviour LDG-L7-1-006: , when orders of a given status are
ID: SWHJ9-R-0828
Recovered from: LDG-L7-1-006

The system SHALL, when orders of a given status are requested, find for each manager entry returned by the process manager for that status the purchase order by order id, and add an order detail with po id, user id, date, value and the requested status (not read from the order). The system SHALL format the order date as month/day/year with no zero padding, using `(month+1)/date/(year+1900)` with `/` separators.

#### Scenario: LDG-L7-1-006 behaviour observed
ID: SWHJ9-R-0828.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when orders of a given status are requested, find for each manager entry returned by the process manager for that status the purchase order by order id, and add an order detail with po id, user id, date, value and the requested status (not read from the order).

### Requirement: Behaviour LDG-L7-1-007: , GIVEN a purchase order or orders cannot
ID: SWHJ9-R-0829
Recovered from: LDG-L7-1-007

The system SHALL, GIVEN a purchase order or orders cannot be found, throw a facade exception with message `Unable to find PurchaseOrders of given status : ` followed by the finder message, and also write the finder message to standard error as `finder Ex while getOrdByStat :` followed by the message (getChartInfo writes `finder Ex while getChart :`).

#### Scenario: LDG-L7-1-007 behaviour observed
ID: SWHJ9-R-0829.01
- **GIVEN** a purchase order or orders cannot be found, throw a facade exception with message `Unable to find PurchaseOrders of given status : ` followed by the finder message, and also write the finder message to standard error as `finder Ex while getOrdByStat :` followed by the message (getChartInfo writes `finder Ex while getChart :`).
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN a purchase order or orders cannot be found, throw a facade exception with message `Unable to find PurchaseOrders of given status : ` followed by the finder message, and also write the finder message to standard error as `finder Ex while getOrdByStat :` followed by the message (getChartInfo writes `finder Ex while getChart :`).

### Requirement: Behaviour LDG-L7-1-010: perform no action in the facade bean default
ID: SWHJ9-R-0830
Recovered from: LDG-L7-1-010

The system SHALL perform no action in the facade bean default constructor.

#### Scenario: LDG-L7-1-010 behaviour observed
ID: SWHJ9-R-0830.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL perform no action in the facade bean default constructor.

### Requirement: Behaviour LDG-L8-1-005: return the chart map from the OPC admin
ID: SWHJ9-R-0831
Recovered from: LDG-L8-1-005

The system SHALL return the chart map from the OPC admin facade for the given request, start date, end date and category. GIVEN a remote exception THEN the system SHALL print the stack trace and raise an admin delegate error with the original message. GIVEN an OPC admin facade exception THEN the system SHALL print the stack trace and raise an admin delegate error with the original message.

#### Scenario: LDG-L8-1-005 behaviour observed
ID: SWHJ9-R-0831.01
- **GIVEN** a remote exception
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL return the chart map from the OPC admin facade for the given request, start date, end date and category.

### Requirement: Behaviour LDG-L9-1-001: , WHEN chart info is requested, read the
ID: SWHJ9-R-0832
Recovered from: LDG-L9-1-001

The system SHALL, WHEN chart info is requested, read the `Start`, `End` and `ReqCategory` element values from the request and fetch chart data for the request type, start date, end date and category. The reply SHALL start with the reply header, then echo `<Type>`…`</Type>\n`, `<Start>`…`</Start>\n` and `<End>`…`</End>\n`. GIVEN category is null THEN entries SHALL be named `Category` and an empty `<ReqCategory/>\n` SHALL be emitted; otherwise entries SHALL be named `Item` and `<ReqCategory>`…`</ReqCategory>\n` SHALL hold the category. GIVEN the `ReqCategory` element has no text content THEN the category SHALL be null, giving `Category` entries and `<ReqCategory/>\n`. The reply SHALL be closed with `</Response>\n`.

#### Scenario: LDG-L9-1-001 behaviour observed
ID: SWHJ9-R-0832.01
- **GIVEN** category is null
- **WHEN** chart info is requested, read the `Start`, `End` and `ReqCategory` element values from the request and fetch chart data for the request type, start date, end date and category
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN chart info is requested, read the `Start`, `End` and `ReqCategory` element values from the request and fetch chart data for the request type, start date, end date and category. The reply SHALL start with the reply header, then echo `<Type>`…`</Type>\n`, `<Start>`…`</Start>\n` and `<End>`…`</End>\n`.

### Requirement: Behaviour LDG-L0-1-001: allow an admin exception to be created with
ID: SWHJ9-R-2200
Recovered from: LDG-L0-1-001

The system SHALL allow an admin exception to be created with no message.

#### Scenario: LDG-L0-1-001 behaviour observed
ID: SWHJ9-R-2200.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL allow an admin exception to be created with no message.

### Requirement: Behaviour LDG-L0-1-002: allow an admin exception to be created with
ID: SWHJ9-R-2201
Recovered from: LDG-L0-1-002

The system SHALL allow an admin exception to be created with a detail message.

#### Scenario: LDG-L0-1-002 behaviour observed
ID: SWHJ9-R-2201.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL allow an admin exception to be created with a detail message.

### Requirement: Behaviour LDG-L0-1-003: generate a JNLP document that starts with <?xml
ID: SWHJ9-R-2202
Recovered from: LDG-L0-1-003

The system SHALL generate a JNLP document that starts with `<?xml version="1.0" encoding="UTF-8"?>` and a `<jnlp codebase="http://` element whose codebase is built from the request's server name and server port followed by `/admin">`. The system SHALL include an information block with `<title>Pet Store Admin Rich Client</title>`, `<vendor>J2EE BluePrints</vendor>`, `<description>Example of Java Web Start Enabled Rich Client For a J2EE application</description>` and an empty `<description kind="short"></description>`. The system SHALL include a resources block listing `<j2se version="1.4"/>`, `<j2se version="1.3"/>`, `<jar href="AdminApp.jar"/>`, `<jar href="jaxp.jar"/>` and `<jar href="crimson.jar"/>`.

#### Scenario: LDG-L0-1-003 behaviour observed
ID: SWHJ9-R-2202.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL generate a JNLP document that starts with `<?xml version="1.0" encoding="UTF-8"?>` and a `<jnlp codebase="http://` element whose codebase is built from the request's server name and server port followed by `/admin">`.

### Requirement: Behaviour LDG-L0-1-004: include in the JNLP an application-desc with main
ID: SWHJ9-R-2203
Recovered from: LDG-L0-1-004

The system SHALL include in the JNLP an application-desc with main class `com.sun.j2ee.blueprints.admin.client.PetStoreAdminClient` and arguments `com.sun.j2ee.blueprints.admin.client.HttpPostPetStoreProxy`, the server name, the server port and the session id, creating a session if none exists so the client attaches to the session, closed by `</application-desc>` and `</jnlp>`.

#### Scenario: LDG-L0-1-004 behaviour observed
ID: SWHJ9-R-2203.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL include in the JNLP an application-desc with main class `com.sun.j2ee.blueprints.admin.client.PetStoreAdminClient` and arguments `com.sun.j2ee.blueprints.admin.client.HttpPostPetStoreProxy`, the server name, the server port and the session id, creating a session if none exists so the client attaches to the session, closed by `</application-desc>` and `</jnlp>`.

### Requirement: Behaviour LDG-L0-1-005: GIVEN a GET request WHEN the admin request
ID: SWHJ9-R-2204
Recovered from: LDG-L0-1-005

GIVEN a GET request WHEN the admin request processor receives it THEN the system SHALL forward to `/index.jsp`.

#### Scenario: LDG-L0-1-005 behaviour observed
ID: SWHJ9-R-2204.01
- **GIVEN** a GET request
- **WHEN** the admin request processor receives it
- **THEN** the outcome stated in the requirement holds: GIVEN a GET request WHEN the admin request processor receives it THEN the system SHALL forward to `/index.jsp`.

### Requirement: Behaviour LDG-L0-1-007: include a web module with context root admin
ID: SWHJ9-R-2205
Recovered from: LDG-L0-1-007

The system SHALL include a web module with context root `admin` in the application.

#### Scenario: LDG-L0-1-007 behaviour observed
ID: SWHJ9-R-2205.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL include a web module with context root `admin` in the application.

### Requirement: Behaviour LDG-L0-10-002: give the admin facade local references to the
ID: SWHJ9-R-2206
Recovered from: LDG-L0-10-002

The system SHALL give the admin facade local references to the process manager, contact info, address, purchase order, credit card and line item components.

#### Scenario: LDG-L0-10-002 behaviour observed
ID: SWHJ9-R-2206.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL give the admin facade local references to the process manager, contact info, address, purchase order, credit card and line item components.

### Requirement: Behaviour LDG-L0-12-001: run the remote admin chart information operation, called
ID: SWHJ9-R-2207
Recovered from: LDG-L0-12-001

The system SHALL run the remote admin chart information operation, called with arguments (text, date, date, text), inside a transaction that joins the caller's transaction if one exists and otherwise starts a new one, so that its work is all or nothing.

#### Scenario: LDG-L0-12-001 behaviour observed
ID: SWHJ9-R-2207.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL run the remote admin chart information operation, called with arguments (text, date, date, text), inside a transaction that joins the caller's transaction if one exists and otherwise starts a new one, so that its work is all or nothing.

### Requirement: Behaviour LDG-L0-13-001: expose the order-processing administration facade remote interface under
ID: SWHJ9-R-2208
Recovered from: LDG-L0-13-001

The system SHALL expose the order-processing administration facade remote interface under the lookup name `ejb/opc/opc/OPCAdminFacadeEJBRemote`.

#### Scenario: LDG-L0-13-001 behaviour observed
ID: SWHJ9-R-2208.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL expose the order-processing administration facade remote interface under the lookup name `ejb/opc/opc/OPCAdminFacadeEJBRemote`.

### Requirement: Behaviour LDG-L0-13-002: resolve the admin facade references as follows ejb/PurchaseOrder
ID: SWHJ9-R-2209
Recovered from: LDG-L0-13-002

The system SHALL resolve the admin facade references as follows: `ejb/PurchaseOrder` to `ejb/opc/po/PurchaseOrder`, `ejb/Address` to `ejb/opc/po/Address`, `ejb/CreditCard` to `ejb/opc/po/CreditCard`, `ejb/LineItem` to `ejb/opc/po/LineItem`, and `ejb/ProcessManager` to `ejb/opc/processmanager/ProcessManager`.

#### Scenario: LDG-L0-13-002 behaviour observed
ID: SWHJ9-R-2209.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL resolve the admin facade references as follows: `ejb/PurchaseOrder` to `ejb/opc/po/PurchaseOrder`, `ejb/Address` to `ejb/opc/po/Address`, `ejb/CreditCard` to `ejb/opc/po/CreditCard`, `ejb/LineItem` to `ejb/opc/po/LineItem`, and `ejb/ProcessManager` to `ejb/opc/processmanager/ProcessManager`.

### Requirement: Screen LDG-L0-2-001: show the About dialog at a fixed size
ID: SWHJ9-R-2210
Recovered from: LDG-L0-2-001

The system SHALL show the About dialog at a fixed size of `320` by `150`, not resizable, with the display text label at the north of the content.

#### Scenario: LDG-L0-2-001 behaviour observed
ID: SWHJ9-R-2210.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL show the About dialog at a fixed size of `320` by `150`, not resizable, with the display text label at the north of the content.

### Requirement: Behaviour LDG-L0-2-002: start the animation timer WHEN the About dialog
ID: SWHJ9-R-2211
Recovered from: LDG-L0-2-002

The system SHALL start the animation timer WHEN the About dialog is made visible, otherwise stop the timer, and then set the visibility.

#### Scenario: LDG-L0-2-002 behaviour observed
ID: SWHJ9-R-2211.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the About dialog is made visible, otherwise stop the timer, and then set the visibility.
- **THEN** the outcome stated in the requirement holds: The system SHALL start the animation timer WHEN the About dialog is made visible, otherwise stop the timer, and then set the visibility.

### Requirement: Screen LDG-L0-2-004: use a background gradient end color of RGB
ID: SWHJ9-R-2212
Recovered from: LDG-L0-2-004

The system SHALL use a background gradient end color of RGB `120`,`120`,`255`, starting from white.

#### Scenario: LDG-L0-2-004 behaviour observed
ID: SWHJ9-R-2212.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL use a background gradient end color of RGB `120`,`120`,`255`, starting from white.

### Requirement: Screen LDG-L0-2-005: draw names in bold Dialog font at size
ID: SWHJ9-R-2213
Recovered from: LDG-L0-2-005

The system SHALL draw names in bold `Dialog` font at size `25`.

#### Scenario: LDG-L0-2-005 behaviour observed
ID: SWHJ9-R-2213.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL draw names in bold `Dialog` font at size `25`.

### Requirement: Behaviour LDG-L0-2-006: tick the animation every 80 ms
ID: SWHJ9-R-2214
Recovered from: LDG-L0-2-006

The system SHALL tick the animation every `80` ms.

#### Scenario: LDG-L0-2-006 behaviour observed
ID: SWHJ9-R-2214.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL tick the animation every `80` ms.

### Requirement: Behaviour LDG-L0-2-007: start a name at y -10 with fade
ID: SWHJ9-R-2215
Recovered from: LDG-L0-2-007

The system SHALL start a name at y `-10` with fade opacity `1.0f`.

#### Scenario: LDG-L0-2-007 behaviour observed
ID: SWHJ9-R-2215.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL start a name at y `-10` with fade opacity `1.0f`.

### Requirement: Screen LDG-L0-2-008: store the names list in the panel, make
ID: SWHJ9-R-2216
Recovered from: LDG-L0-2-008

The system SHALL store the names list in the panel, make the panel opaque, and give it a lowered bevel border.

#### Scenario: LDG-L0-2-008 behaviour observed
ID: SWHJ9-R-2216.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL store the names list in the panel, make the panel opaque, and give it a lowered bevel border.

### Requirement: Behaviour LDG-L0-2-011: start the timer on start and stop the
ID: SWHJ9-R-2217
Recovered from: LDG-L0-2-011

The system SHALL start the timer on start and stop the timer on stop.

#### Scenario: LDG-L0-2-011 behaviour observed
ID: SWHJ9-R-2217.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL start the timer on start and stop the timer on stop.

### Requirement: Screen LDG-L0-2-013: paint the label with a white background at
ID: SWHJ9-R-2218
Recovered from: LDG-L0-2-013

The system SHALL paint the label with a white background at `0.6f` opacity, then the text, antialiased.

#### Scenario: LDG-L0-2-013 behaviour observed
ID: SWHJ9-R-2218.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL paint the label with a white background at `0.6f` opacity, then the text, antialiased.

### Requirement: Screen LDG-L0-2-014: center the label and wrap its text as
ID: SWHJ9-R-2219
Recovered from: LDG-L0-2-014

The system SHALL center the label and wrap its text as black Dialog HTML.

#### Scenario: LDG-L0-2-014 behaviour observed
ID: SWHJ9-R-2219.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL center the label and wrap its text as black Dialog HTML.

### Requirement: Behaviour LDG-L0-2-015: create the action with the given name
ID: SWHJ9-R-2220
Recovered from: LDG-L0-2-015

The system SHALL create the action with the given name.

#### Scenario: LDG-L0-2-015 behaviour observed
ID: SWHJ9-R-2220.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create the action with the given name.

### Requirement: Behaviour LDG-L0-2-016: WHEN the new selected value differs from the
ID: SWHJ9-R-2221
Recovered from: LDG-L0-2-016

WHEN the new selected value differs from the old THEN the system SHALL update the selection and fire a `selected` property change.

#### Scenario: LDG-L0-2-016 behaviour observed
ID: SWHJ9-R-2221.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the new selected value differs from the old
- **THEN** the outcome stated in the requirement holds: WHEN the new selected value differs from the old THEN the system SHALL update the selection and fire a `selected` property change.

### Requirement: Behaviour LDG-L0-2-017: format dates as MM/dd/yyyy
ID: SWHJ9-R-2222
Recovered from: LDG-L0-2-017

The system SHALL format dates as `MM/dd/yyyy`.

#### Scenario: LDG-L0-2-017 behaviour observed
ID: SWHJ9-R-2222.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL format dates as `MM/dd/yyyy`.

### Requirement: Behaviour LDG-L0-3-001: , GIVEN the bar chart panel receives a
ID: SWHJ9-R-2223
Recovered from: LDG-L0-3-001

The system SHALL, GIVEN the bar chart panel receives a property change event, WHEN the event is named `DISABLE_ACTIONS` THEN disable the submit button; WHEN named `ENABLE_ACTIONS` THEN enable the submit button; WHEN named `BAR_CHART_DATA_CHANGED` THEN repaint the bar chart.

#### Scenario: LDG-L0-3-001 behaviour observed
ID: SWHJ9-R-2223.01
- **GIVEN** the bar chart panel receives a property change event
- **WHEN** the event is named `DISABLE_ACTIONS`
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN the bar chart panel receives a property change event, WHEN the event is named `DISABLE_ACTIONS` THEN disable the submit button; WHEN named `ENABLE_ACTIONS` THEN enable the submit button; WHEN named `BAR_CHART_DATA_CHANGED` THEN repaint the bar chart.

### Requirement: Behaviour LDG-L0-3-004: , WHEN creating the bar chart tooltip, bind
ID: SWHJ9-R-2224
Recovered from: LDG-L0-3-004

The system SHALL, WHEN creating the bar chart tooltip, bind the shared tooltip to the chart and return it.

#### Scenario: LDG-L0-3-004 behaviour observed
ID: SWHJ9-R-2224.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** creating the bar chart tooltip, bind the shared tooltip to the chart and return it.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN creating the bar chart tooltip, bind the shared tooltip to the chart and return it.

### Requirement: Behaviour LDG-L0-3-005: , WHEN tooltip text is set, set the
ID: SWHJ9-R-2225
Recovered from: LDG-L0-3-005

The system SHALL, WHEN tooltip text is set, set the text on both the tooltip and the component.

#### Scenario: LDG-L0-3-005 behaviour observed
ID: SWHJ9-R-2225.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** tooltip text is set, set the text on both the tooltip and the component.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN tooltip text is set, set the text on both the tooltip and the component.

### Requirement: Behaviour LDG-L0-3-006: , WHEN the tooltip is shown, position it
ID: SWHJ9-R-2226
Recovered from: LDG-L0-3-006

The system SHALL, WHEN the tooltip is shown, position it at the mouse x and at the mouse y minus the tooltip height (above the cursor).

#### Scenario: LDG-L0-3-006 behaviour observed
ID: SWHJ9-R-2226.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the tooltip is shown, position it at the mouse x and at the mouse y minus the tooltip height (above the cursor).
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the tooltip is shown, position it at the mouse x and at the mouse y minus the tooltip height (above the cursor).

### Requirement: Behaviour LDG-L0-3-007: give the bar chart the string form Bar
ID: SWHJ9-R-2227
Recovered from: LDG-L0-3-007

The system SHALL give the bar chart the string form `Bar Chart`.

#### Scenario: LDG-L0-3-007 behaviour observed
ID: SWHJ9-R-2227.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL give the bar chart the string form `Bar Chart`.

### Requirement: Behaviour LDG-L0-3-008: use a chart palette of five RGB colors
ID: SWHJ9-R-2228
Recovered from: LDG-L0-3-008

The system SHALL use a chart palette of five RGB colors: `(170,170,178)`, `(170,139,232)`, `(229,223,129)`, `(136,184,224)`, `(142,232,158)`.

#### Scenario: LDG-L0-3-008 behaviour observed
ID: SWHJ9-R-2228.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL use a chart palette of five RGB colors: `(170,170,178)`, `(170,139,232)`, `(229,223,129)`, `(136,184,224)`, `(142,232,158)`.

### Requirement: Behaviour LDG-L0-3-009: start total revenue at 0f
ID: SWHJ9-R-2229
Recovered from: LDG-L0-3-009

The system SHALL start total revenue at `0f`.

#### Scenario: LDG-L0-3-009 behaviour observed
ID: SWHJ9-R-2229.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL start total revenue at `0f`.

### Requirement: Behaviour LDG-L0-3-010: , WHEN a chart is created, set its
ID: SWHJ9-R-2230
Recovered from: LDG-L0-3-010

The system SHALL, WHEN a chart is created, set its background color to RGB (`196`,`194`,`195`) and store the model.

#### Scenario: LDG-L0-3-010 behaviour observed
ID: SWHJ9-R-2230.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a chart is created, set its background color to RGB (`196`,`194`,`195`) and store the model.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a chart is created, set its background color to RGB (`196`,`194`,`195`) and store the model.

### Requirement: Behaviour LDG-L0-3-011: use the property names ORDER_DATA_CHANGED, PIE_CHART_DATA_CHANGED, BAR_CHART_DATA_CHANGED, ENABLE_ACTIONS
ID: SWHJ9-R-2231
Recovered from: LDG-L0-3-011

The system SHALL use the property names `ORDER_DATA_CHANGED`, `PIE_CHART_DATA_CHANGED`, `BAR_CHART_DATA_CHANGED`, `ENABLE_ACTIONS`, `DISABLE_ACTIONS` for admin data events.

#### Scenario: LDG-L0-3-011 behaviour observed
ID: SWHJ9-R-2231.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL use the property names `ORDER_DATA_CHANGED`, `PIE_CHART_DATA_CHANGED`, `BAR_CHART_DATA_CHANGED`, `ENABLE_ACTIONS`, `DISABLE_ACTIONS` for admin data events.

### Requirement: Behaviour LDG-L0-3-012: , WHEN a listener is added with or
ID: SWHJ9-R-2232
Recovered from: LDG-L0-3-012

The system SHALL, WHEN a listener is added with or without a property name, register it for all properties or for the named property.

#### Scenario: LDG-L0-3-012 behaviour observed
ID: SWHJ9-R-2232.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a listener is added with or without a property name, register it for all properties or for the named property.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a listener is added with or without a property name, register it for all properties or for the named property.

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

### Requirement: Behaviour LDG-L0-3-015: type the order table columns as column 0
ID: SWHJ9-R-2235
Recovered from: LDG-L0-3-015

The system SHALL type the order table columns as: column 0 Integer, 1 String, 2 Date, 3 Float, 4 String. GIVEN any other column index, THEN the system SHALL use Object and print `This shouldn''t happen: (col). Defaulting to Object.class` to stderr.

#### Scenario: LDG-L0-3-015 behaviour observed
ID: SWHJ9-R-2235.01
- **GIVEN** any other column index
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL type the order table columns as: column 0 Integer, 1 String, 2 Date, 3 Float, 4 String.

### Requirement: Behaviour LDG-L0-3-016: report the row count as the length of
ID: SWHJ9-R-2236
Recovered from: LDG-L0-3-016

The system SHALL report the row count as the length of the index mapping when present, otherwise `0`.

#### Scenario: LDG-L0-3-016 behaviour observed
ID: SWHJ9-R-2236.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL report the row count as the length of the index mapping when present, otherwise `0`.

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

### Requirement: Behaviour LDG-L0-3-020: return the start and end dates as copies
ID: SWHJ9-R-2239
Recovered from: LDG-L0-3-020

The system SHALL return the start and end dates as copies.

#### Scenario: LDG-L0-3-020 behaviour observed
ID: SWHJ9-R-2239.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL return the start and end dates as copies.

### Requirement: Behaviour LDG-L0-3-021: have the refresh action store its chart model
ID: SWHJ9-R-2240
Recovered from: LDG-L0-3-021

The system SHALL have the refresh action store its chart model.

#### Scenario: LDG-L0-3-021 behaviour observed
ID: SWHJ9-R-2240.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL have the refresh action store its chart model.

### Requirement: Behaviour LDG-L0-3-022: , WHEN the pie model is updated, set
ID: SWHJ9-R-2241
Recovered from: LDG-L0-3-022

The system SHALL, WHEN the pie model is updated, set sales to the pie sales, reset keys to null and fire `PIE_CHART_DATA_CHANGED`.

#### Scenario: LDG-L0-3-022 behaviour observed
ID: SWHJ9-R-2241.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the pie model is updated, set sales to the pie sales, reset keys to null and fire `PIE_CHART_DATA_CHANGED`.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the pie model is updated, set sales to the pie sales, reset keys to null and fire `PIE_CHART_DATA_CHANGED`.

### Requirement: Behaviour LDG-L0-3-023: , WHEN the bar model is updated, set
ID: SWHJ9-R-2242
Recovered from: LDG-L0-3-023

The system SHALL, WHEN the bar model is updated, set sales to the bar sales, reset keys to null and fire `BAR_CHART_DATA_CHANGED`.

#### Scenario: LDG-L0-3-023 behaviour observed
ID: SWHJ9-R-2242.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the bar model is updated, set sales to the bar sales, reset keys to null and fire `BAR_CHART_DATA_CHANGED`.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the bar model is updated, set sales to the bar sales, reset keys to null and fire `BAR_CHART_DATA_CHANGED`.

### Requirement: Behaviour LDG-L0-4-002: , GIVEN the resource bundle is not yet
ID: SWHJ9-R-2243
Recovered from: LDG-L0-4-002

The system SHALL, GIVEN the resource bundle is not yet loaded, load the bundle `resources.petstore` once and reuse it.

#### Scenario: LDG-L0-4-002 behaviour observed
ID: SWHJ9-R-2243.01
- **GIVEN** the resource bundle is not yet loaded, load the bundle `resources.petstore` once and reuse it.
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN the resource bundle is not yet loaded, load the bundle `resources.petstore` once and reuse it.

### Requirement: Behaviour LDG-L0-4-004: terminate the application with exit code 0 WHEN
ID: SWHJ9-R-2244
Recovered from: LDG-L0-4-004

The system SHALL terminate the application with exit code `0` WHEN the exit action is performed.

#### Scenario: LDG-L0-4-004 behaviour observed
ID: SWHJ9-R-2244.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the exit action is performed.
- **THEN** the outcome stated in the requirement holds: The system SHALL terminate the application with exit code `0` WHEN the exit action is performed.

### Requirement: Behaviour LDG-L0-4-005: , WHEN the orders action is performed, later
ID: SWHJ9-R-2245
Recovered from: LDG-L0-4-005

The system SHALL, WHEN the orders action is performed, later on the UI thread remove the sales tabbed pane if showing, add the orders tabbed pane at the center if not showing, then revalidate and repaint.

#### Scenario: LDG-L0-4-005 behaviour observed
ID: SWHJ9-R-2245.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the orders action is performed, later on the UI thread remove the sales tabbed pane if showing, add the orders tabbed pane at the center if not showing, then revalidate and repaint.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the orders action is performed, later on the UI thread remove the sales tabbed pane if showing, add the orders tabbed pane at the center if not showing, then revalidate and repaint.

### Requirement: Behaviour LDG-L0-4-006: , WHEN the sales action is performed, later
ID: SWHJ9-R-2246
Recovered from: LDG-L0-4-006

The system SHALL, WHEN the sales action is performed, later on the UI thread remove the orders tabbed pane if showing, add the sales tabbed pane at the center if not showing, then revalidate and repaint.

#### Scenario: LDG-L0-4-006 behaviour observed
ID: SWHJ9-R-2246.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the sales action is performed, later on the UI thread remove the orders tabbed pane if showing, add the sales tabbed pane at the center if not showing, then revalidate and repaint.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the sales action is performed, later on the UI thread remove the orders tabbed pane if showing, add the sales tabbed pane at the center if not showing, then revalidate and repaint.

### Requirement: Behaviour LDG-L0-4-007: define the order statuses PENDING, DENIED, APPROVED and
ID: SWHJ9-R-2247
Recovered from: LDG-L0-4-007

The system SHALL define the order statuses `PENDING`, `DENIED`, `APPROVED` and `COMPLETED`.

#### Scenario: LDG-L0-4-007 behaviour observed
ID: SWHJ9-R-2247.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL define the order statuses `PENDING`, `DENIED`, `APPROVED` and `COMPLETED`.

### Requirement: Behaviour LDG-L0-4-008: , WHEN an order is constructed, check the
ID: SWHJ9-R-2248
Recovered from: LDG-L0-4-008

The system SHALL, WHEN an order is constructed, check the status and then store id, userId, date, amount and status.

#### Scenario: LDG-L0-4-008 behaviour observed
ID: SWHJ9-R-2248.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** an order is constructed, check the status and then store id, userId, date, amount and status.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN an order is constructed, check the status and then store id, userId, date, amount and status.

### Requirement: Behaviour LDG-L0-4-010: , GIVEN a non-null value, append a space
ID: SWHJ9-R-2249
Recovered from: LDG-L0-4-010

The system SHALL, GIVEN a non-null value, append a space, the name, `=` and the value, wrapping String values in `"` quotes, and SHALL omit null values.

#### Scenario: LDG-L0-4-010 behaviour observed
ID: SWHJ9-R-2249.01
- **GIVEN** a non-null value, append a space, the name, `=` and the value, wrapping String values in `"` quotes, and SHALL omit null values.
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN a non-null value, append a space, the name, `=` and the value, wrapping String values in `"` quotes, and SHALL omit null values.

### Requirement: Behaviour LDG-L0-4-011: render an order as , the class name
ID: SWHJ9-R-2250
Recovered from: LDG-L0-4-011

The system SHALL render an order as `[`, the class name, the properties `id`, `userId`, `date`, `status`, `amount` in that order, then `]`.

#### Scenario: LDG-L0-4-011 behaviour observed
ID: SWHJ9-R-2250.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL render an order as `[`, the class name, the properties `id`, `userId`, `date`, `status`, `amount` in that order, then `]`.

### Requirement: Behaviour LDG-L0-4-012: set orders to -1 WHEN Sales is built
ID: SWHJ9-R-2251
Recovered from: LDG-L0-4-012

The system SHALL set orders to `-1` WHEN Sales is built with a revenue.

#### Scenario: LDG-L0-4-012 behaviour observed
ID: SWHJ9-R-2251.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** Sales is built with a revenue.
- **THEN** the outcome stated in the requirement holds: The system SHALL set orders to `-1` WHEN Sales is built with a revenue.

### Requirement: Behaviour LDG-L0-4-013: set revenue to -1.0f WHEN Sales is built
ID: SWHJ9-R-2252
Recovered from: LDG-L0-4-013

The system SHALL set revenue to `-1.0f` WHEN Sales is built with an order count.

#### Scenario: LDG-L0-4-013 behaviour observed
ID: SWHJ9-R-2252.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** Sales is built with an order count.
- **THEN** the outcome stated in the requirement holds: The system SHALL set revenue to `-1.0f` WHEN Sales is built with an order count.

### Requirement: Behaviour LDG-L0-5-001: disable the pie chart panel's submit button WHEN
ID: SWHJ9-R-2253
Recovered from: LDG-L0-5-001

The system SHALL disable the pie chart panel's submit button WHEN a DISABLE_ACTIONS property change occurs, enable it WHEN an ENABLE_ACTIONS property change occurs, and repaint the pie chart WHEN a PIE_CHART_DATA_CHANGED property change occurs.

#### Scenario: LDG-L0-5-001 behaviour observed
ID: SWHJ9-R-2253.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a DISABLE_ACTIONS property change occurs, enable it WHEN an ENABLE_ACTIONS property change occurs, and repaint the pie chart WHEN a PIE_CHART_DATA_CHANGED property change occurs.
- **THEN** the outcome stated in the requirement holds: The system SHALL disable the pie chart panel's submit button WHEN a DISABLE_ACTIONS property change occurs, enable it WHEN an ENABLE_ACTIONS property change occurs, and repaint the pie chart WHEN a PIE_CHART_DATA_CHANGED property change occurs.

### Requirement: Behaviour LDG-L0-5-002: , WHEN a tooltip is created for the
ID: SWHJ9-R-2254
Recovered from: LDG-L0-5-002

The system SHALL, WHEN a tooltip is created for the pie chart, attach the shared tooltip to the chart as its component and return it.

#### Scenario: LDG-L0-5-002 behaviour observed
ID: SWHJ9-R-2254.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a tooltip is created for the pie chart, attach the shared tooltip to the chart as its component and return it.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a tooltip is created for the pie chart, attach the shared tooltip to the chart as its component and return it.

### Requirement: Behaviour LDG-L0-5-004: , WHEN tooltip text is set on the
ID: SWHJ9-R-2255
Recovered from: LDG-L0-5-004

The system SHALL, WHEN tooltip text is set on the pie chart, set the text on both the internal tooltip and the component.

#### Scenario: LDG-L0-5-004 behaviour observed
ID: SWHJ9-R-2255.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** tooltip text is set on the pie chart, set the text on both the internal tooltip and the component.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN tooltip text is set on the pie chart, set the text on both the internal tooltip and the component.

### Requirement: Behaviour LDG-L0-5-005: locate the pie chart tooltip at the mouse
ID: SWHJ9-R-2256
Recovered from: LDG-L0-5-005

The system SHALL locate the pie chart tooltip at the mouse x and at the mouse y minus the tooltip height, above the cursor.

#### Scenario: LDG-L0-5-005 behaviour observed
ID: SWHJ9-R-2256.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL locate the pie chart tooltip at the mouse x and at the mouse y minus the tooltip height, above the cursor.

### Requirement: Behaviour LDG-L0-5-006: give the pie chart the string form Pie
ID: SWHJ9-R-2257
Recovered from: LDG-L0-5-006

The system SHALL give the pie chart the string form `Pie Chart`.

#### Scenario: LDG-L0-5-006 behaviour observed
ID: SWHJ9-R-2257.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL give the pie chart the string form `Pie Chart`.

### Requirement: Behaviour LDG-L0-5-007: , WHEN the status bar is created, set
ID: SWHJ9-R-2258
Recovered from: LDG-L0-5-007

The system SHALL, WHEN the status bar is created, set its initial text to `TEST`.

#### Scenario: LDG-L0-5-007 behaviour observed
ID: SWHJ9-R-2258.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the status bar is created, set its initial text to `TEST`.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the status bar is created, set its initial text to `TEST`.

### Requirement: Behaviour LDG-L0-5-008: , WHEN a status bar message is set
ID: SWHJ9-R-2259
Recovered from: LDG-L0-5-008

The system SHALL, WHEN a status bar message is set, show a single space ` ` if the message is null and otherwise show the message, and then repaint.

#### Scenario: LDG-L0-5-008 behaviour observed
ID: SWHJ9-R-2259.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a status bar message is set, show a single space ` ` if the message is null and otherwise show the message, and then repaint.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a status bar message is set, show a single space ` ` if the message is null and otherwise show the message, and then repaint.

### Requirement: Behaviour LDG-L0-5-009: , WHEN a model is set on the
ID: SWHJ9-R-2260
Recovered from: LDG-L0-5-009

The system SHALL, WHEN a model is set on the table map, store the model and register the table map as a listener on it.

#### Scenario: LDG-L0-5-009 behaviour observed
ID: SWHJ9-R-2260.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a model is set on the table map, store the model and register the table map as a listener on it.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a model is set on the table map, store the model and register the table map as a listener on it.

### Requirement: Behaviour LDG-L0-5-011: forward value writes to the underlying model
ID: SWHJ9-R-2261
Recovered from: LDG-L0-5-011

The system SHALL forward value writes to the underlying model.

#### Scenario: LDG-L0-5-011 behaviour observed
ID: SWHJ9-R-2261.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL forward value writes to the underlying model.

### Requirement: Behaviour LDG-L0-5-012: report a row count of 0 WHEN the
ID: SWHJ9-R-2262
Recovered from: LDG-L0-5-012

The system SHALL report a row count of `0` WHEN the model is null, and otherwise the model's row count.

#### Scenario: LDG-L0-5-012 behaviour observed
ID: SWHJ9-R-2262.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the model is null, and otherwise the model's row count.
- **THEN** the outcome stated in the requirement holds: The system SHALL report a row count of `0` WHEN the model is null, and otherwise the model's row count.

### Requirement: Behaviour LDG-L0-5-013: report a column count of 0 WHEN the
ID: SWHJ9-R-2263
Recovered from: LDG-L0-5-013

The system SHALL report a column count of `0` WHEN the model is null, and otherwise the model's column count.

#### Scenario: LDG-L0-5-013 behaviour observed
ID: SWHJ9-R-2263.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the model is null, and otherwise the model's column count.
- **THEN** the outcome stated in the requirement holds: The system SHALL report a column count of `0` WHEN the model is null, and otherwise the model's column count.

### Requirement: Behaviour LDG-L0-5-014: forward column name requests to the underlying model
ID: SWHJ9-R-2264
Recovered from: LDG-L0-5-014

The system SHALL forward column name requests to the underlying model.

#### Scenario: LDG-L0-5-014 behaviour observed
ID: SWHJ9-R-2264.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL forward column name requests to the underlying model.

### Requirement: Behaviour LDG-L0-5-015: forward column class requests to the underlying model
ID: SWHJ9-R-2265
Recovered from: LDG-L0-5-015

The system SHALL forward column class requests to the underlying model.

#### Scenario: LDG-L0-5-015 behaviour observed
ID: SWHJ9-R-2265.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL forward column class requests to the underlying model.

### Requirement: Behaviour LDG-L0-5-016: forward cell editability requests to the underlying model
ID: SWHJ9-R-2266
Recovered from: LDG-L0-5-016

The system SHALL forward cell editability requests to the underlying model.

#### Scenario: LDG-L0-5-016 behaviour observed
ID: SWHJ9-R-2266.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL forward cell editability requests to the underlying model.

### Requirement: Behaviour LDG-L0-5-017: , WHEN the model signals a change event
ID: SWHJ9-R-2267
Recovered from: LDG-L0-5-017

The system SHALL, WHEN the model signals a change event, forward the event to all listeners.

#### Scenario: LDG-L0-5-017 behaviour observed
ID: SWHJ9-R-2267.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the model signals a change event, forward the event to all listeners.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the model signals a change event, forward the event to all listeners.

### Requirement: Behaviour LDG-L0-5-018: , WHEN the default header renderer is created
ID: SWHJ9-R-2268
Recovered from: LDG-L0-5-018

The system SHALL, WHEN the default header renderer is created, center the label horizontally and position its text to the left of the icon.

#### Scenario: LDG-L0-5-018 behaviour observed
ID: SWHJ9-R-2268.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the default header renderer is created, center the label horizontally and position its text to the left of the icon.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the default header renderer is created, center the label horizontally and position its text to the left of the icon.

### Requirement: Behaviour LDG-L0-5-021: , WHEN the toggle action listener is created
ID: SWHJ9-R-2269
Recovered from: LDG-L0-5-021

The system SHALL, WHEN the toggle action listener is created, store the button to keep in sync.

#### Scenario: LDG-L0-5-021 behaviour observed
ID: SWHJ9-R-2269.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the toggle action listener is created, store the button to keep in sync.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the toggle action listener is created, store the button to keep in sync.

### Requirement: Behaviour LDG-L0-6-001: start a worker thread carrying the queue's name
ID: SWHJ9-R-2270
Recovered from: LDG-L0-6-001

The system SHALL start a worker thread carrying the queue's name when a work queue is constructed with a name.

#### Scenario: LDG-L0-6-001 behaviour observed
ID: SWHJ9-R-2270.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL start a worker thread carrying the queue's name when a work queue is constructed with a name.

### Requirement: Behaviour LDG-L0-6-002: append an enqueued work item to the end
ID: SWHJ9-R-2271
Recovered from: LDG-L0-6-002

The system SHALL append an enqueued work item to the end of the queue under the queue lock, and SHALL then wake the waiting worker thread.

#### Scenario: LDG-L0-6-002 behaviour observed
ID: SWHJ9-R-2271.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL append an enqueued work item to the end of the queue under the queue lock, and SHALL then wake the waiting worker thread.

### Requirement: Behaviour LDG-L0-6-003: , when stop is called, set the stopped
ID: SWHJ9-R-2272
Recovered from: LDG-L0-6-003

The system SHALL, when stop is called, set the stopped flag to `true` and wake the worker thread so it can exit.

#### Scenario: LDG-L0-6-003 behaviour observed
ID: SWHJ9-R-2272.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when stop is called, set the stopped flag to `true` and wake the worker thread so it can exit.

### Requirement: Behaviour LDG-L0-6-004: name the worker thread with the given name
ID: SWHJ9-R-2273
Recovered from: LDG-L0-6-004

The system SHALL name the worker thread with the given name and set it to minimum priority (`Thread.MIN_PRIORITY`).

#### Scenario: LDG-L0-6-004 behaviour observed
ID: SWHJ9-R-2273.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL name the worker thread with the given name and set it to minimum priority (`Thread.MIN_PRIORITY`).

### Requirement: Behaviour LDG-L0-6-007: serve the Appl request processor at /ApplRequestProcessor with
ID: SWHJ9-R-2274
Recovered from: LDG-L0-6-007

The system SHALL serve the Appl request processor at `/ApplRequestProcessor` with no security constraint.

#### Scenario: LDG-L0-6-007 behaviour observed
ID: SWHJ9-R-2274.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL serve the Appl request processor at `/ApplRequestProcessor` with no security constraint.

### Requirement: Behaviour LDG-L0-6-012: reference the remote session bean ejb/OPCAdminFacadeRemote from the
ID: SWHJ9-R-2275
Recovered from: LDG-L0-6-012

The system SHALL reference the remote session bean `ejb/OPCAdminFacadeRemote` from the admin web application.

#### Scenario: LDG-L0-6-012 behaviour observed
ID: SWHJ9-R-2275.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL reference the remote session bean `ejb/OPCAdminFacadeRemote` from the admin web application.

### Requirement: Behaviour LDG-L0-6-013: reference the local session bean ejb/AsyncSender linked to
ID: SWHJ9-R-2276
Recovered from: LDG-L0-6-013

The system SHALL reference the local session bean `ejb/AsyncSender` linked to `AsyncSenderEJB`.

#### Scenario: LDG-L0-6-013 behaviour observed
ID: SWHJ9-R-2276.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL reference the local session bean `ejb/AsyncSender` linked to `AsyncSenderEJB`.

### Requirement: Screen LDG-L0-6-016: , on submit of the Launch button (Launch
ID: SWHJ9-R-2277
Recovered from: LDG-L0-6-016

The system SHALL, on submit of the Launch button (`Launch Rich Client`, text `To launch the JAVA Web Start based Rich Client click here :`), post to the admin request processor with currentScreen `manageorders`. The system SHALL, on submit of the logout button (`logout`, text `To logout of Pet Store Admin click here :`), post with currentScreen `logout`.

#### Scenario: LDG-L0-6-016 behaviour observed
ID: SWHJ9-R-2277.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, on submit of the Launch button (`Launch Rich Client`, text `To launch the JAVA Web Start based Rich Client click here :`), post to the admin request processor with currentScreen `manageorders`.

### Requirement: Behaviour LDG-L0-7-004: resolve the admin web module's reference to the
ID: SWHJ9-R-2278
Recovered from: LDG-L0-7-004

The system SHALL resolve the admin web module's reference to the OPC admin facade remote component to the name `ejb/opc/opc/OPCAdminFacadeEJBRemote`.

#### Scenario: LDG-L0-7-004 behaviour observed
ID: SWHJ9-R-2278.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL resolve the admin web module's reference to the OPC admin facade remote component to the name `ejb/opc/opc/OPCAdminFacadeEJBRemote`.

### Requirement: Behaviour LDG-L0-7-005: bind the AsyncSender component to the name ejb/admin/asyncsender/AsyncSender
ID: SWHJ9-R-2279
Recovered from: LDG-L0-7-005

The system SHALL bind the AsyncSender component to the name `ejb/admin/asyncsender/AsyncSender`.

#### Scenario: LDG-L0-7-005 behaviour observed
ID: SWHJ9-R-2279.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL bind the AsyncSender component to the name `ejb/admin/asyncsender/AsyncSender`.

### Requirement: Behaviour LDG-L0-7-007: map the AsyncSender queue reference to the queue
ID: SWHJ9-R-2280
Recovered from: LDG-L0-7-007

The system SHALL map the AsyncSender queue reference to the queue named `jms/opc/OrderApprovalQueue`.

#### Scenario: LDG-L0-7-007 behaviour observed
ID: SWHJ9-R-2280.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL map the AsyncSender queue reference to the queue named `jms/opc/OrderApprovalQueue`.

### Requirement: Behaviour LDG-L0-7-011: GIVEN an OPC admin facade failure is raised
ID: SWHJ9-R-2281
Recovered from: LDG-L0-7-011

GIVEN an OPC admin facade failure is raised with a message WHEN the exception is constructed with that message THEN the system SHALL carry the given message in a checked exception.

#### Scenario: LDG-L0-7-011 behaviour observed
ID: SWHJ9-R-2281.01
- **GIVEN** an OPC admin facade failure is raised with a message
- **WHEN** the exception is constructed with that message
- **THEN** the outcome stated in the requirement holds: GIVEN an OPC admin facade failure is raised with a message WHEN the exception is constructed with that message THEN the system SHALL carry the given message in a checked exception.

### Requirement: Behaviour LDG-L0-7-012: WHEN the admin facade exception is constructed without
ID: SWHJ9-R-2282
Recovered from: LDG-L0-7-012

WHEN the admin facade exception is constructed without arguments THEN the system SHALL create a checked exception with no message.

#### Scenario: LDG-L0-7-012 behaviour observed
ID: SWHJ9-R-2282.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the admin facade exception is constructed without arguments
- **THEN** the outcome stated in the requirement holds: WHEN the admin facade exception is constructed without arguments THEN the system SHALL create a checked exception with no message.

### Requirement: Behaviour LDG-L0-7-013: resolve the AsyncSender component's queue connection factory reference
ID: SWHJ9-R-2283
Recovered from: LDG-L0-7-013

The system SHALL resolve the AsyncSender component's queue connection factory reference to the admin queue connection factory `jms/admin/QueueConnectionFactory`.

#### Scenario: LDG-L0-7-013 behaviour observed
ID: SWHJ9-R-2283.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL resolve the AsyncSender component's queue connection factory reference to the admin queue connection factory `jms/admin/QueueConnectionFactory`.

### Requirement: Behaviour LDG-L1-1-001: build each bar chart on the bar chart
ID: SWHJ9-R-2284
Recovered from: LDG-L1-1-001

The system SHALL build each bar chart on the bar chart model it is given, delegating construction to the base chart.

#### Scenario: LDG-L1-1-001 behaviour observed
ID: SWHJ9-R-2284.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL build each bar chart on the bar chart model it is given, delegating construction to the base chart.

### Requirement: Behaviour LDG-L1-1-002: create the orders view table model once, on
ID: SWHJ9-R-2285
Recovered from: LDG-L1-1-002

The system SHALL create the orders view table model once, on first request, and return the same instance on every later request.

#### Scenario: LDG-L1-1-002 behaviour observed
ID: SWHJ9-R-2285.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create the orders view table model once, on first request, and return the same instance on every later request.

### Requirement: Behaviour LDG-L1-1-005: list in the approve table model only orders
ID: SWHJ9-R-2286
Recovered from: LDG-L1-1-005

The system SHALL list in the approve table model only orders with status `PENDING`.

#### Scenario: LDG-L1-1-005 behaviour observed
ID: SWHJ9-R-2286.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL list in the approve table model only orders with status `PENDING`.

### Requirement: Behaviour LDG-L1-1-007: return null for chart keys when sales is
ID: SWHJ9-R-2287
Recovered from: LDG-L1-1-007

The system SHALL return null for chart keys when sales is null; otherwise it SHALL build the keys from sales on first request and cache them.

#### Scenario: LDG-L1-1-007 behaviour observed
ID: SWHJ9-R-2287.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL return null for chart keys when sales is null; otherwise it SHALL build the keys from sales on first request and cache them.

### Requirement: Behaviour LDG-L1-1-008: return 0f as the orders for a category
ID: SWHJ9-R-2288
Recovered from: LDG-L1-1-008

The system SHALL return `0f` as the orders for a category when sales is null or no category matches; otherwise it SHALL return the orders of the last matching entry.

#### Scenario: LDG-L1-1-008 behaviour observed
ID: SWHJ9-R-2288.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL return `0f` as the orders for a category when sales is null or no category matches; otherwise it SHALL return the orders of the last matching entry.

### Requirement: Behaviour LDG-L1-1-009: return 0f as the revenue for a category
ID: SWHJ9-R-2289
Recovered from: LDG-L1-1-009

The system SHALL return `0f` as the revenue for a category when sales is null or no category matches; otherwise it SHALL return the revenue of the last matching entry.

#### Scenario: LDG-L1-1-009 behaviour observed
ID: SWHJ9-R-2289.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL return `0f` as the revenue for a category when sales is null or no category matches; otherwise it SHALL return the revenue of the last matching entry.

### Requirement: Behaviour LDG-L1-2-001: begin every request document sent to the pet
ID: SWHJ9-R-2290
Recovered from: LDG-L1-2-001

The system SHALL begin every request document sent to the pet store with the XML declaration header `<?xml version="1.0" encoding="ISO-8859-1" standalone="yes"?>`.

#### Scenario: LDG-L1-2-001 behaviour observed
ID: SWHJ9-R-2290.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL begin every request document sent to the pet store with the XML declaration header `<?xml version="1.0" encoding="ISO-8859-1" standalone="yes"?>`.

### Requirement: Behaviour LDG-L1-2-003: build the target URL as http// + host
ID: SWHJ9-R-2291
Recovered from: LDG-L1-2-003

The system SHALL build the target URL as `http://` + host + `:` + port + `/admin/ApplRequestProcessor;jsessionid=` + session id. GIVEN a malformed URL or an XML document builder that cannot be created WHEN setup is called THEN the system SHALL print the stack trace, continue, and leave the URL or builder null without rethrowing.

#### Scenario: LDG-L1-2-003 behaviour observed
ID: SWHJ9-R-2291.01
- **GIVEN** a malformed URL or an XML document builder that cannot be created
- **WHEN** setup is called
- **THEN** the outcome stated in the requirement holds: The system SHALL build the target URL as `http://` + host + `:` + port + `/admin/ApplRequestProcessor;jsessionid=` + session id.

### Requirement: Behaviour LDG-L1-2-005: build each request as the XML header, then
ID: SWHJ9-R-2292
Recovered from: LDG-L1-2-005

The system SHALL build each request as the XML header, then `<Request>` and a newline, then the body, then `</Request>` and a newline.

#### Scenario: LDG-L1-2-005 behaviour observed
ID: SWHJ9-R-2292.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL build each request as the XML header, then `<Request>` and a newline, then the body, then `</Request>` and a newline.

### Requirement: Behaviour LDG-L1-2-008: parse an integer from a node and return
ID: SWHJ9-R-2293
Recovered from: LDG-L1-2-008

The system SHALL parse an integer from a node and return `-1` on exception.

#### Scenario: LDG-L1-2-008 behaviour observed
ID: SWHJ9-R-2293.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL parse an integer from a node and return `-1` on exception.

### Requirement: Behaviour LDG-L1-2-009: parse a float from a node and return
ID: SWHJ9-R-2294
Recovered from: LDG-L1-2-009

The system SHALL parse a float from a node and return `-1.0f` on exception.

#### Scenario: LDG-L1-2-009 behaviour observed
ID: SWHJ9-R-2294.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL parse a float from a node and return `-1.0f` on exception.

### Requirement: Behaviour LDG-L1-2-010: return an attribute's value if the node has
ID: SWHJ9-R-2295
Recovered from: LDG-L1-2-010

The system SHALL return an attribute's value if the node has attributes and the named attribute exists; otherwise `null`.

#### Scenario: LDG-L1-2-010 behaviour observed
ID: SWHJ9-R-2295.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL return an attribute's value if the node has attributes and the named attribute exists; otherwise `null`.

### Requirement: Behaviour LDG-L1-2-011: map the status strings PENDING, APPROVED, DENIED and
ID: SWHJ9-R-2296
Recovered from: LDG-L1-2-011

The system SHALL map the status strings `PENDING`, `APPROVED`, `DENIED` and `COMPLETED` to the corresponding order status constants and return null for any other value. GIVEN null input THEN a NullPointerException is thrown.

#### Scenario: LDG-L1-2-011 behaviour observed
ID: SWHJ9-R-2296.01
- **GIVEN** null input
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL map the status strings `PENDING`, `APPROVED`, `DENIED` and `COMPLETED` to the corresponding order status constants and return null for any other value.

### Requirement: Behaviour LDG-L1-2-014: GIVEN a non-null value WHEN appending an element
ID: SWHJ9-R-2297
Recovered from: LDG-L1-2-014

GIVEN a non-null value WHEN appending an element THEN the system SHALL emit `<tag>value</tag>` followed by a newline. GIVEN a null value THEN the system SHALL emit `<tag/>` without a newline.

#### Scenario: LDG-L1-2-014 behaviour observed
ID: SWHJ9-R-2297.01
- **GIVEN** a non-null value
- **WHEN** appending an element
- **THEN** the outcome stated in the requirement holds: GIVEN a non-null value WHEN appending an element THEN the system SHALL emit `<tag>value</tag>` followed by a newline.

### Requirement: Behaviour LDG-L1-2-017: GIVEN the proxy is constructed THEN the system
ID: SWHJ9-R-2298
Recovered from: LDG-L1-2-017

GIVEN the proxy is constructed THEN the system SHALL do nothing, leaving the target URL and XML document builder `null` until setup is called with host, port and session id.

#### Scenario: LDG-L1-2-017 behaviour observed
ID: SWHJ9-R-2298.01
- **GIVEN** the proxy is constructed
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: GIVEN the proxy is constructed THEN the system SHALL do nothing, leaving the target URL and XML document builder `null` until setup is called with host, port and session id.

### Requirement: Behaviour LDG-L1-3-001: return the localized string for a given key
ID: SWHJ9-R-2299
Recovered from: LDG-L1-3-001

The system SHALL return the localized string for a given key from the resource bundle. GIVEN the key is missing or any other exception occurs WHEN the lookup runs THEN the system SHALL print the stack trace, swallow the exception and return `null`.

#### Scenario: LDG-L1-3-001 behaviour observed
ID: SWHJ9-R-2299.01
- **GIVEN** the key is missing or any other exception occurs
- **WHEN** the lookup runs
- **THEN** the outcome stated in the requirement holds: The system SHALL return the localized string for a given key from the resource bundle.

### Requirement: Behaviour LDG-L1-3-004: , WHEN the orders item state changes, set
ID: SWHJ9-R-2300
Recovered from: LDG-L1-3-004

The system SHALL, WHEN the orders item state changes, set the selection to `true` if the state is SELECTED and `false` otherwise, updating all objects sharing the item.

#### Scenario: LDG-L1-3-004 behaviour observed
ID: SWHJ9-R-2300.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the orders item state changes, set the selection to `true` if the state is SELECTED and `false` otherwise, updating all objects sharing the item.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the orders item state changes, set the selection to `true` if the state is SELECTED and `false` otherwise, updating all objects sharing the item.

### Requirement: Behaviour LDG-L1-3-005: , WHEN the sales item state changes, set
ID: SWHJ9-R-2301
Recovered from: LDG-L1-3-005

The system SHALL, WHEN the sales item state changes, set the selection to `true` if the state is SELECTED and `false` otherwise, updating all objects sharing the item.

#### Scenario: LDG-L1-3-005 behaviour observed
ID: SWHJ9-R-2301.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the sales item state changes, set the selection to `true` if the state is SELECTED and `false` otherwise, updating all objects sharing the item.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the sales item state changes, set the selection to `true` if the state is SELECTED and `false` otherwise, updating all objects sharing the item.

### Requirement: Behaviour LDG-L1-3-006: create a pie chart from a given model
ID: SWHJ9-R-2302
Recovered from: LDG-L1-3-006

The system SHALL create a pie chart from a given model by passing the model to the base chart.

#### Scenario: LDG-L1-3-006 behaviour observed
ID: SWHJ9-R-2302.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create a pie chart from a given model by passing the model to the base chart.

### Requirement: Behaviour LDG-L1-3-008: create a server action with no arguments, a
ID: SWHJ9-R-2303
Recovered from: LDG-L1-3-008

The system SHALL create a server action with no arguments, a name, or a name and icon by delegating to the base action constructor.

#### Scenario: LDG-L1-3-008 behaviour observed
ID: SWHJ9-R-2303.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create a server action with no arguments, a name, or a name and icon by delegating to the base action constructor.

### Requirement: Behaviour LDG-L1-3-009: , WHEN an action is performed, enqueue the
ID: SWHJ9-R-2304
Recovered from: LDG-L1-3-009

The system SHALL, WHEN an action is performed, enqueue the request on the shared work queue so it runs off the event thread.

#### Scenario: LDG-L1-3-009 behaviour observed
ID: SWHJ9-R-2304.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** an action is performed, enqueue the request on the shared work queue so it runs off the event thread.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN an action is performed, enqueue the request on the shared work queue so it runs off the event thread.

### Requirement: Behaviour LDG-L1-3-010: , WHEN a request completes, store the result
ID: SWHJ9-R-2305
Recovered from: LDG-L1-3-010

The system SHALL, WHEN a request completes, store the result and later invoke the response on the event thread with the stored value. GIVEN the request throws an exception WHEN it runs THEN the system SHALL schedule the exception handler on the event thread and SHALL still schedule the response afterward, with the stale or previous value.

#### Scenario: LDG-L1-3-010 behaviour observed
ID: SWHJ9-R-2305.01
- **GIVEN** the request throws an exception
- **WHEN** a request completes, store the result and later invoke the response on the event thread with the stored value
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a request completes, store the result and later invoke the response on the event thread with the stored value.

### Requirement: Behaviour LDG-L1-3-011: , WHEN the response runnable runs, call the
ID: SWHJ9-R-2306
Recovered from: LDG-L1-3-011

The system SHALL, WHEN the response runnable runs, call the response with the stored value.

#### Scenario: LDG-L1-3-011 behaviour observed
ID: SWHJ9-R-2306.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the response runnable runs, call the response with the stored value.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the response runnable runs, call the response with the stored value.

### Requirement: Behaviour LDG-L1-3-012: , WHEN no work queue exists, create one
ID: SWHJ9-R-2307
Recovered from: LDG-L1-3-012

The system SHALL, WHEN no work queue exists, create one shared work queue named `ServerAction` and reuse it.

#### Scenario: LDG-L1-3-012 behaviour observed
ID: SWHJ9-R-2307.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** no work queue exists, create one shared work queue named `ServerAction` and reuse it.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN no work queue exists, create one shared work queue named `ServerAction` and reuse it.

### Requirement: Behaviour LDG-L1-3-013: , GIVEN the default is not overridden, return
ID: SWHJ9-R-2308
Recovered from: LDG-L1-3-013

The system SHALL, GIVEN the default is not overridden, return `null` from the request, and the response and exception handling SHALL do nothing.

#### Scenario: LDG-L1-3-013 behaviour observed
ID: SWHJ9-R-2308.01
- **GIVEN** the default is not overridden, return `null` from the request, and the response and exception handling SHALL do nothing.
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, GIVEN the default is not overridden, return `null` from the request, and the response and exception handling SHALL do nothing.

### Requirement: Behaviour LDG-L1-4-002: , WHEN a table sorter is created with
ID: SWHJ9-R-2309
Recovered from: LDG-L1-4-002

The system SHALL, WHEN a table sorter is created with a model, set that model on the sorter.

#### Scenario: LDG-L1-4-002 behaviour observed
ID: SWHJ9-R-2309.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a table sorter is created with a model, set that model on the sorter.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a table sorter is created with a model, set that model on the sorter.

### Requirement: Behaviour LDG-L1-4-003: , WHEN a model is set, store the
ID: SWHJ9-R-2310
Recovered from: LDG-L1-4-003

The system SHALL, WHEN a model is set, store the model, register the sorter as its listener via the parent, then reallocate the index mapping to identity.

#### Scenario: LDG-L1-4-003 behaviour observed
ID: SWHJ9-R-2310.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a model is set, store the model, register the sorter as its listener via the parent, then reallocate the index mapping to identity.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a model is set, store the model, register the sorter as its listener via the parent, then reallocate the index mapping to identity.

### Requirement: Behaviour LDG-L1-4-004: compare two cells so that both null gives
ID: SWHJ9-R-2311
Recovered from: LDG-L1-4-004

The system SHALL compare two cells so that: both null gives `0`; first null gives `-1` (null is less than everything); second null gives `1`. GIVEN a column class that is a direct subclass of Number, the system SHALL compare as double values giving `-1`, `1` or `0`. GIVEN a column class java.util.Date, the system SHALL compare by time in milliseconds giving `-1`, `1` or `0`.

#### Scenario: LDG-L1-4-004 behaviour observed
ID: SWHJ9-R-2311.01
- **GIVEN** a column class that is a direct subclass of Number, the system SHALL compare as double values giving `-1`, `1` or `0`
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL compare two cells so that: both null gives `0`; first null gives `-1` (null is less than everything); second null gives `1`.

### Requirement: Behaviour LDG-L1-4-006: compare two rows by each sorting column in
ID: SWHJ9-R-2312
Recovered from: LDG-L1-4-006

The system SHALL compare two rows by each sorting column in order, the first non-zero result deciding, returning `0` if all are equal, and incrementing the compare counter. WHEN order is descending, the system SHALL negate the result.

#### Scenario: LDG-L1-4-006 behaviour observed
ID: SWHJ9-R-2312.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** order is descending, the system SHALL negate the result.
- **THEN** the outcome stated in the requirement holds: The system SHALL compare two rows by each sorting column in order, the first non-zero result deciding, returning `0` if all are equal, and incrementing the compare counter.

### Requirement: Behaviour LDG-L1-4-007: , WHEN reallocating, create a new index array
ID: SWHJ9-R-2313
Recovered from: LDG-L1-4-007

The system SHALL, WHEN reallocating, create a new index array sized to the model row count with identity mapping.

#### Scenario: LDG-L1-4-007 behaviour observed
ID: SWHJ9-R-2313.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** reallocating, create a new index array sized to the model row count with identity mapping.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN reallocating, create a new index array sized to the model row count with identity mapping.

### Requirement: Behaviour LDG-L1-4-009: , WHEN the index array length differs from
ID: SWHJ9-R-2314
Recovered from: LDG-L1-4-009

The system SHALL, WHEN the index array length differs from the model row count, write `Sorter not informed of a change in model.` to standard error and continue processing without raising an exception.

#### Scenario: LDG-L1-4-009 behaviour observed
ID: SWHJ9-R-2314.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the index array length differs from the model row count, write `Sorter not informed of a change in model.` to standard error and continue processing without raising an exception.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the index array length differs from the model row count, write `Sorter not informed of a change in model.` to standard error and continue processing without raising an exception.

### Requirement: Behaviour LDG-L1-4-010: , WHEN a sort is requested, check the
ID: SWHJ9-R-2315
Recovered from: LDG-L1-4-010

The system SHALL, WHEN a sort is requested, check the model, reset the compare counter to `0`, and perform a stable merge sort on the indexes.

#### Scenario: LDG-L1-4-010 behaviour observed
ID: SWHJ9-R-2315.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a sort is requested, check the model, reset the compare counter to `0`, and perform a stable merge sort on the indexes.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a sort is requested, check the model, reset the compare counter to `0`, and perform a stable merge sort on the indexes.

### Requirement: Behaviour LDG-L1-4-012: , WHEN a range has fewer than 2
ID: SWHJ9-R-2316
Recovered from: LDG-L1-4-012

The system SHALL, WHEN a range has fewer than `2` elements, return without action. WHEN a range has `4` or more elements and the last of the first half is <= the first of the second half, the system SHALL copy the range without merging. Otherwise in the merge, the system SHALL take from the left when the right is exhausted or left <= right (stable), else from the right.

#### Scenario: LDG-L1-4-012 behaviour observed
ID: SWHJ9-R-2316.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a range has fewer than `2` elements, return without action
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a range has fewer than `2` elements, return without action.

### Requirement: Behaviour LDG-L1-4-013: , WHEN swapping, exchange two index entries
ID: SWHJ9-R-2317
Recovered from: LDG-L1-4-013

The system SHALL, WHEN swapping, exchange two index entries.

#### Scenario: LDG-L1-4-013 behaviour observed
ID: SWHJ9-R-2317.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** swapping, exchange two index entries.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN swapping, exchange two index entries.

### Requirement: Behaviour LDG-L1-4-014: , WHEN a value is read, check the
ID: SWHJ9-R-2318
Recovered from: LDG-L1-4-014

The system SHALL, WHEN a value is read, check the model then return the model value at the mapped row.

#### Scenario: LDG-L1-4-014 behaviour observed
ID: SWHJ9-R-2318.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a value is read, check the model then return the model value at the mapped row.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a value is read, check the model then return the model value at the mapped row.

### Requirement: Behaviour LDG-L1-4-016: , WHEN sorting by column without a direction
ID: SWHJ9-R-2319
Recovered from: LDG-L1-4-016

The system SHALL, WHEN sorting by column without a direction, sort ascending (`true`).

#### Scenario: LDG-L1-4-016 behaviour observed
ID: SWHJ9-R-2319.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** sorting by column without a direction, sort ascending (`true`).
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN sorting by column without a direction, sort ascending (`true`).

### Requirement: Behaviour LDG-L1-4-017: , WHEN sorting by a column, record the
ID: SWHJ9-R-2320
Recovered from: LDG-L1-4-017

The system SHALL, WHEN sorting by a column, record the column and direction, replace the sorting columns with only that column, sort, and notify listeners of the change.

#### Scenario: LDG-L1-4-017 behaviour observed
ID: SWHJ9-R-2320.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** sorting by a column, record the column and direction, replace the sorting columns with only that column, sort, and notify listeners of the change.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN sorting by a column, record the column and direction, replace the sorting columns with only that column, sort, and notify listeners of the change.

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

### Requirement: Behaviour LDG-L10-1-011: perform no initialisation when the rich-client request servlet
ID: SWHJ9-R-2325
Recovered from: LDG-L10-1-011

The system SHALL perform no initialisation when the rich-client request servlet is initialised.

#### Scenario: LDG-L10-1-011 behaviour observed
ID: SWHJ9-R-2325.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL perform no initialisation when the rich-client request servlet is initialised.

### Requirement: Screen LDG-L2-1-005: show orders table headers id, user id, date
ID: SWHJ9-R-2326
Recovered from: LDG-L2-1-005

The system SHALL show orders table headers id, user id, date, amount, status, taken from localized strings.

#### Scenario: LDG-L2-1-005 behaviour observed
ID: SWHJ9-R-2326.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL show orders table headers id, user id, date, amount, status, taken from localized strings.

### Requirement: Behaviour LDG-L2-1-007: retrieve order data for statuses PENDING, APPROVED, DENIED
ID: SWHJ9-R-2327
Recovered from: LDG-L2-1-007

The system SHALL retrieve order data for statuses `PENDING`, `APPROVED`, `DENIED`, `COMPLETED` in that order and concatenate them into one array.

#### Scenario: LDG-L2-1-007 behaviour observed
ID: SWHJ9-R-2327.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL retrieve order data for statuses `PENDING`, `APPROVED`, `DENIED`, `COMPLETED` in that order and concatenate them into one array.

### Requirement: Behaviour LDG-L2-1-008: , WHEN a server communication error occurs, show
ID: SWHJ9-R-2328
Recovered from: LDG-L2-1-008

The system SHALL, WHEN a server communication error occurs, show an error dialog titled with the localized `ServerErrorDialog.title` and the error message, then exit the application with code `1`.

#### Scenario: LDG-L2-1-008 behaviour observed
ID: SWHJ9-R-2328.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a server communication error occurs, show an error dialog titled with the localized `ServerErrorDialog.title` and the error message, then exit the application with code `1`.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a server communication error occurs, show an error dialog titled with the localized `ServerErrorDialog.title` and the error message, then exit the application with code `1`.

### Requirement: Behaviour LDG-L2-1-009: create the orders approve table model on first
ID: SWHJ9-R-2329
Recovered from: LDG-L2-1-009

The system SHALL create the orders approve table model on first request and reuse it afterwards.

#### Scenario: LDG-L2-1-009 behaviour observed
ID: SWHJ9-R-2329.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create the orders approve table model on first request and reuse it afterwards.

### Requirement: Behaviour LDG-L2-1-010: create the pie chart model on first request
ID: SWHJ9-R-2330
Recovered from: LDG-L2-1-010

The system SHALL create the pie chart model on first request and reuse it afterwards.

#### Scenario: LDG-L2-1-010 behaviour observed
ID: SWHJ9-R-2330.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create the pie chart model on first request and reuse it afterwards.

### Requirement: Behaviour LDG-L2-1-011: create the bar chart model on first request
ID: SWHJ9-R-2331
Recovered from: LDG-L2-1-011

The system SHALL create the bar chart model on first request and reuse it afterwards.

#### Scenario: LDG-L2-1-011 behaviour observed
ID: SWHJ9-R-2331.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL create the bar chart model on first request and reuse it afterwards.

### Requirement: Screen LDG-L2-1-012: give the refresh action a localized name, tooltip
ID: SWHJ9-R-2332
Recovered from: LDG-L2-1-012

The system SHALL give the refresh action a localized name, tooltip and description and the icon `/resources/Refresh24.gif`.

#### Scenario: LDG-L2-1-012 behaviour observed
ID: SWHJ9-R-2332.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL give the refresh action a localized name, tooltip and description and the icon `/resources/Refresh24.gif`.

### Requirement: Behaviour LDG-L2-1-013: treat data as uncommitted WHEN any row of
ID: SWHJ9-R-2333
Recovered from: LDG-L2-1-013

The system SHALL treat data as uncommitted WHEN any row of the approve table has a status (column `4`) other than `PENDING`. GIVEN uncommitted data exists WHEN refresh is requested THEN the system SHALL show an OK/Cancel warning confirm dialog with title `RefreshWarningDialog.title` and message `RefreshWarningDialog.message`. GIVEN no uncommitted data or the user confirms OK THEN the system SHALL disable actions, show status `Status.retrieve` in the status bar and perform the refresh request; GIVEN the user cancels THEN nothing happens.

#### Scenario: LDG-L2-1-013 behaviour observed
ID: SWHJ9-R-2333.01
- **GIVEN** uncommitted data exists
- **WHEN** any row of the approve table has a status (column `4`) other than `PENDING`
- **THEN** the outcome stated in the requirement holds: The system SHALL treat data as uncommitted WHEN any row of the approve table has a status (column `4`) other than `PENDING`.

### Requirement: Behaviour LDG-L2-1-014: , WHEN the refresh response arrives, clear the
ID: SWHJ9-R-2334
Recovered from: LDG-L2-1-014

The system SHALL, WHEN the refresh response arrives, clear the status message, replace orders and sales data, update each existing model, and enable actions.

#### Scenario: LDG-L2-1-014 behaviour observed
ID: SWHJ9-R-2334.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the refresh response arrives, clear the status message, replace orders and sales data, update each existing model, and enable actions.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the refresh response arrives, clear the status message, replace orders and sales data, update each existing model, and enable actions.

### Requirement: Behaviour LDG-L2-1-015: , WHEN a chart refresh is performed, disable
ID: SWHJ9-R-2335
Recovered from: LDG-L2-1-015

The system SHALL, WHEN a chart refresh is performed, disable actions, show status `Status.retrieve`, then run the request without a warning.

#### Scenario: LDG-L2-1-015 behaviour observed
ID: SWHJ9-R-2335.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a chart refresh is performed, disable actions, show status `Status.retrieve`, then run the request without a warning.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a chart refresh is performed, disable actions, show status `Status.retrieve`, then run the request without a warning.

### Requirement: Behaviour LDG-L2-1-017: send an update request containing Type = UPDATESTATUS
ID: SWHJ9-R-2336
Recovered from: LDG-L2-1-017

The system SHALL send an update request containing `Type` = `UPDATESTATUS`, `TotalCount`, and per order an `<Order>` element with `OrderId` and `OrderStatus` closed by `</Order>`. GIVEN the response `Status` is not `SUCCESS` THEN nothing happens: the failure is ignored and no exception is thrown.

#### Scenario: LDG-L2-1-017 behaviour observed
ID: SWHJ9-R-2336.01
- **GIVEN** the response `Status` is not `SUCCESS`
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL send an update request containing `Type` = `UPDATESTATUS`, `TotalCount`, and per order an `<Order>` element with `OrderId` and `OrderStatus` closed by `</Order>`.

### Requirement: Behaviour LDG-L2-1-018: , WHEN a single order status is updated
ID: SWHJ9-R-2337
Recovered from: LDG-L2-1-018

The system SHALL, WHEN a single order status is updated, perform the array update with that one order.

#### Scenario: LDG-L2-1-018 behaviour observed
ID: SWHJ9-R-2337.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a single order status is updated, perform the array update with that one order.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a single order status is updated, perform the array update with that one order.

### Requirement: Screen LDG-L2-2-002: render a status cell in the orders approval
ID: SWHJ9-R-2338
Recovered from: LDG-L2-2-002

The system SHALL render a status cell in the orders approval table with a green background and the status text WHEN the status equals `APPROVED`, with a red background and the status text WHEN it equals `DENIED`, and with a yellow background and the status text WHEN it equals `PENDING`. GIVEN any other value, THEN the system SHALL use default rendering.

#### Scenario: LDG-L2-2-002 behaviour observed
ID: SWHJ9-R-2338.01
- **GIVEN** any other value
- **WHEN** the status equals `APPROVED`, with a red background and the status text WHEN it equals `DENIED`, and with a yellow background and the status text WHEN it equals `PENDING`
- **THEN** the outcome stated in the requirement holds: The system SHALL render a status cell in the orders approval table with a green background and the status text WHEN the status equals `APPROVED`, with a red background and the status text WHEN it equals `DENIED`, and with a yellow background and the status text WHEN it equals `PENDING`.

### Requirement: Behaviour LDG-L2-2-003: , WHEN an order data changed event occurs
ID: SWHJ9-R-2339
Recovered from: LDG-L2-2-003

The system SHALL, WHEN an order data changed event occurs, notify the sorter of the table change and reset the editor and renderer of the status column titled by `OrdersTable.status`. The system SHALL disable the approve, deny and commit buttons WHEN a disable actions event occurs, and SHALL enable them WHEN an enable actions event occurs.

#### Scenario: LDG-L2-2-003 behaviour observed
ID: SWHJ9-R-2339.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** an order data changed event occurs, notify the sorter of the table change and reset the editor and renderer of the status column titled by `OrdersTable.status`
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN an order data changed event occurs, notify the sorter of the table change and reset the editor and renderer of the status column titled by `OrdersTable.status`.

### Requirement: Screen LDG-L2-2-004: build the orders view panel with a border
ID: SWHJ9-R-2340
Recovered from: LDG-L2-2-004

The system SHALL build the orders view panel with a border layout, a lowered soft bevel border and the orders table in the center, using the table model supplied at construction.

#### Scenario: LDG-L2-2-004 behaviour observed
ID: SWHJ9-R-2340.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL build the orders view panel with a border layout, a lowered soft bevel border and the orders table in the center, using the table model supplied at construction.

### Requirement: Behaviour LDG-L2-2-006: notify the sorter of the table change WHEN
ID: SWHJ9-R-2341
Recovered from: LDG-L2-2-006

The system SHALL notify the sorter of the table change WHEN an order data changed event occurs in the orders view panel.

#### Scenario: LDG-L2-2-006 behaviour observed
ID: SWHJ9-R-2341.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** an order data changed event occurs in the orders view panel.
- **THEN** the outcome stated in the requirement holds: The system SHALL notify the sorter of the table change WHEN an order data changed event occurs in the orders view panel.

### Requirement: Screen LDG-L2-2-010: take the exit action name, tooltip and description
ID: SWHJ9-R-2342
Recovered from: LDG-L2-2-010

The system SHALL take the exit action name, tooltip and description from the localized values for `ExitAction.name`, `ExitAction.tooltip` and `ExitAction.description`.

#### Scenario: LDG-L2-2-010 behaviour observed
ID: SWHJ9-R-2342.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL take the exit action name, tooltip and description from the localized values for `ExitAction.name`, `ExitAction.tooltip` and `ExitAction.description`.

### Requirement: Screen LDG-L2-2-011: take the orders action name, tooltip and description
ID: SWHJ9-R-2343
Recovered from: LDG-L2-2-011

The system SHALL take the orders action name, tooltip and description from the localized values for `OrdersAction.name`, `OrdersAction.tooltip` and `OrdersAction.description`, with the icon `/resources/orders.gif`.

#### Scenario: LDG-L2-2-011 behaviour observed
ID: SWHJ9-R-2343.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL take the orders action name, tooltip and description from the localized values for `OrdersAction.name`, `OrdersAction.tooltip` and `OrdersAction.description`, with the icon `/resources/orders.gif`.

### Requirement: Screen LDG-L2-2-012: take the sales action name, tooltip and description
ID: SWHJ9-R-2344
Recovered from: LDG-L2-2-012

The system SHALL take the sales action name, tooltip and description from the localized values for `SalesAction.name`, `SalesAction.tooltip` and `SalesAction.description`, with the icon `/resources/sales.gif`.

#### Scenario: LDG-L2-2-012 behaviour observed
ID: SWHJ9-R-2344.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL take the sales action name, tooltip and description from the localized values for `SalesAction.name`, `SalesAction.tooltip` and `SalesAction.description`, with the icon `/resources/sales.gif`.

### Requirement: Screen LDG-L2-2-013: take the about action name, tooltip and description
ID: SWHJ9-R-2345
Recovered from: LDG-L2-2-013

The system SHALL take the about action name, tooltip and description from the localized values for `AboutAction.name`, `AboutAction.tooltip` and `AboutAction.description`, with the icon `/resources/About24.gif`.

#### Scenario: LDG-L2-2-013 behaviour observed
ID: SWHJ9-R-2345.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL take the about action name, tooltip and description from the localized values for `AboutAction.name`, `AboutAction.tooltip` and `AboutAction.description`, with the icon `/resources/About24.gif`.

### Requirement: Behaviour LDG-L3-1-002: read the bar chart tic length from the
ID: SWHJ9-R-2346
Recovered from: LDG-L3-1-002

The system SHALL read the bar chart tic length from the setting `BarChart.ticLen` as an integer.

#### Scenario: LDG-L3-1-002 behaviour observed
ID: SWHJ9-R-2346.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL read the bar chart tic length from the setting `BarChart.ticLen` as an integer.

### Requirement: Behaviour LDG-L3-1-003: read the bar chart empty space from the
ID: SWHJ9-R-2347
Recovered from: LDG-L3-1-003

The system SHALL read the bar chart empty space from the setting `BarChart.emptySpace` as an integer.

#### Scenario: LDG-L3-1-003 behaviour observed
ID: SWHJ9-R-2347.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL read the bar chart empty space from the setting `BarChart.emptySpace` as an integer.

### Requirement: Behaviour LDG-L3-1-005: fetch pie chart data from the server as
ID: SWHJ9-R-2348
Recovered from: LDG-L3-1-005

The system SHALL fetch pie chart data from the server as revenue for the pie model's start date, end date and view mode.

#### Scenario: LDG-L3-1-005 behaviour observed
ID: SWHJ9-R-2348.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL fetch pie chart data from the server as revenue for the pie model's start date, end date and view mode.

### Requirement: Behaviour LDG-L3-1-006: fetch bar chart data from the server as
ID: SWHJ9-R-2349
Recovered from: LDG-L3-1-006

The system SHALL fetch bar chart data from the server as orders for the bar model's start date, end date and view mode.

#### Scenario: LDG-L3-1-006 behaviour observed
ID: SWHJ9-R-2349.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL fetch bar chart data from the server as orders for the bar model's start date, end date and view mode.

### Requirement: Behaviour LDG-L3-1-007: provide a new refresh action that retrieves all
ID: SWHJ9-R-2350
Recovered from: LDG-L3-1-007

The system SHALL provide a new refresh action that retrieves all data from the server, updates the table models and notifies listeners.

#### Scenario: LDG-L3-1-007 behaviour observed
ID: SWHJ9-R-2350.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL provide a new refresh action that retrieves all data from the server, updates the table models and notifies listeners.

### Requirement: Behaviour LDG-L3-1-010: WHEN the update action is performed THEN the
ID: SWHJ9-R-2351
Recovered from: LDG-L3-1-010

WHEN the update action is performed THEN the system SHALL tell listeners to disable actions, show the `Status.update` text in the status bar, then queue the request.

#### Scenario: LDG-L3-1-010 behaviour observed
ID: SWHJ9-R-2351.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the update action is performed
- **THEN** the outcome stated in the requirement holds: WHEN the update action is performed THEN the system SHALL tell listeners to disable actions, show the `Status.update` text in the status bar, then queue the request.

### Requirement: Behaviour LDG-L3-1-011: WHEN the request runs THEN the system SHALL
ID: SWHJ9-R-2352
Recovered from: LDG-L3-1-011

WHEN the request runs THEN the system SHALL send approved orders with status APPROVED only if any exist, then denied orders with status DENIED only if any exist, then re-fetch all order data and return it.

#### Scenario: LDG-L3-1-011 behaviour observed
ID: SWHJ9-R-2352.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the request runs
- **THEN** the outcome stated in the requirement holds: WHEN the request runs THEN the system SHALL send approved orders with status APPROVED only if any exist, then denied orders with status DENIED only if any exist, then re-fetch all order data and return it.

### Requirement: Behaviour LDG-L3-1-012: WHEN the update response is received THEN the
ID: SWHJ9-R-2353
Recovered from: LDG-L3-1-012

WHEN the update response is received THEN the system SHALL replace the orders, update the view and approve table models if they exist, clear the status bar and tell listeners to enable actions.

#### Scenario: LDG-L3-1-012 behaviour observed
ID: SWHJ9-R-2353.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the update response is received
- **THEN** the outcome stated in the requirement holds: WHEN the update response is received THEN the system SHALL replace the orders, update the view and approve table models if they exist, clear the status bar and tell listeners to enable actions.

### Requirement: Behaviour LDG-L3-1-014: WHEN dates are set on a chart model
ID: SWHJ9-R-2354
Recovered from: LDG-L3-1-014

WHEN dates are set on a chart model THEN the system SHALL store the start and end dates and then refresh the chart data from the server.

#### Scenario: LDG-L3-1-014 behaviour observed
ID: SWHJ9-R-2354.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** dates are set on a chart model
- **THEN** the outcome stated in the requirement holds: WHEN dates are set on a chart model THEN the system SHALL store the start and end dates and then refresh the chart data from the server.

### Requirement: Behaviour LDG-L3-1-017: read the pie chart indent from the setting
ID: SWHJ9-R-2355
Recovered from: LDG-L3-1-017

The system SHALL read the pie chart indent from the setting `PieChart.indent` as an integer.

#### Scenario: LDG-L3-1-017 behaviour observed
ID: SWHJ9-R-2355.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL read the pie chart indent from the setting `PieChart.indent` as an integer.

### Requirement: Behaviour LDG-L4-1-001: , WHEN the start or end date text
ID: SWHJ9-R-2356
Recovered from: LDG-L4-1-001

The system SHALL, WHEN the start or end date text of the bar chart cannot be parsed, show an error dialog with the localized message `DateFormatErrorDialog.message` and title `DateFormatErrorDialog.title` and leave the chart dates unchanged. WHEN both dates parse, the system SHALL set the bar chart dates and retrieve the data from the server.

#### Scenario: LDG-L4-1-001 behaviour observed
ID: SWHJ9-R-2356.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the start or end date text of the bar chart cannot be parsed, show an error dialog with the localized message `DateFormatErrorDialog.message` and title `DateFormatErrorDialog.title` and leave the chart dates unchanged
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the start or end date text of the bar chart cannot be parsed, show an error dialog with the localized message `DateFormatErrorDialog.message` and title `DateFormatErrorDialog.title` and leave the chart dates unchanged.

### Requirement: Behaviour LDG-L4-1-002: render the chart only WHEN the graphics context
ID: SWHJ9-R-2357
Recovered from: LDG-L4-1-002

The system SHALL render the chart only WHEN the graphics context is a 2D graphics context; GIVEN it is not, THEN nothing is rendered.

#### Scenario: LDG-L4-1-002 behaviour observed
ID: SWHJ9-R-2357.01
- **GIVEN** it is not
- **WHEN** the graphics context is a 2D graphics context; GIVEN it is not
- **THEN** the outcome stated in the requirement holds: The system SHALL render the chart only WHEN the graphics context is a 2D graphics context; GIVEN it is not, THEN nothing is rendered.

### Requirement: Behaviour LDG-L4-1-003: , WHEN a refresh is requested, fetch orders
ID: SWHJ9-R-2358
Recovered from: LDG-L4-1-003

The system SHALL, WHEN a refresh is requested, fetch orders, then pie chart sales, then bar chart sales from the server, in that order.

#### Scenario: LDG-L4-1-003 behaviour observed
ID: SWHJ9-R-2358.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a refresh is requested, fetch orders, then pie chart sales, then bar chart sales from the server, in that order.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN a refresh is requested, fetch orders, then pie chart sales, then bar chart sales from the server, in that order.

### Requirement: Behaviour LDG-L4-1-004: , WHEN the pie chart model fetches data
ID: SWHJ9-R-2359
Recovered from: LDG-L4-1-004

The system SHALL, WHEN the pie chart model fetches data, use the pie chart server data.

#### Scenario: LDG-L4-1-004 behaviour observed
ID: SWHJ9-R-2359.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the pie chart model fetches data, use the pie chart server data.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the pie chart model fetches data, use the pie chart server data.

### Requirement: Behaviour LDG-L4-1-005: , WHEN the bar chart model fetches data
ID: SWHJ9-R-2360
Recovered from: LDG-L4-1-005

The system SHALL, WHEN the bar chart model fetches data, use the bar chart server data.

#### Scenario: LDG-L4-1-005 behaviour observed
ID: SWHJ9-R-2360.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the bar chart model fetches data, use the bar chart server data.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the bar chart model fetches data, use the bar chart server data.

### Requirement: Behaviour LDG-L4-1-009: , WHEN Commit is clicked, invoke the commit
ID: SWHJ9-R-2361
Recovered from: LDG-L4-1-009

The system SHALL, WHEN Commit is clicked, invoke the commit of the table model.

#### Scenario: LDG-L4-1-009 behaviour observed
ID: SWHJ9-R-2361.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** Commit is clicked, invoke the commit of the table model.
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN Commit is clicked, invoke the commit of the table model.

### Requirement: Behaviour LDG-L4-1-011: , WHEN the pie chart dates cannot be
ID: SWHJ9-R-2362
Recovered from: LDG-L4-1-011

The system SHALL, WHEN the pie chart dates cannot be parsed, show an error dialog with message `DateFormatErrorDialog.message` and title `DateFormatErrorDialog.title` and not update the model. WHEN the dates parse, the system SHALL set the pie chart dates and retrieve the server data.

#### Scenario: LDG-L4-1-011 behaviour observed
ID: SWHJ9-R-2362.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the pie chart dates cannot be parsed, show an error dialog with message `DateFormatErrorDialog.message` and title `DateFormatErrorDialog.title` and not update the model
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the pie chart dates cannot be parsed, show an error dialog with message `DateFormatErrorDialog.message` and title `DateFormatErrorDialog.title` and not update the model.

### Requirement: Behaviour LDG-L5-1-002: , when the bar chart submit button is
ID: SWHJ9-R-2363
Recovered from: LDG-L5-1-002

The system SHALL, when the bar chart submit button is clicked, update the model dates from the text fields.

#### Scenario: LDG-L5-1-002 behaviour observed
ID: SWHJ9-R-2363.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the bar chart submit button is clicked, update the model dates from the text fields.

### Requirement: Behaviour LDG-L5-1-003: , when a chart refresh is requested, request
ID: SWHJ9-R-2364
Recovered from: LDG-L5-1-003

The system SHALL, when a chart refresh is requested, request the chart data from the server.

#### Scenario: LDG-L5-1-003 behaviour observed
ID: SWHJ9-R-2364.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when a chart refresh is requested, request the chart data from the server.

### Requirement: Screen LDG-L5-1-004: , when the orders approve panel is built
ID: SWHJ9-R-2365
Recovered from: LDG-L5-1-004

The system SHALL, when the orders approve panel is built, offer the status options in the order `PENDING`, `APPROVED`, `DENIED`, with the table in the center and the button panel in the south.

#### Scenario: LDG-L5-1-004 behaviour observed
ID: SWHJ9-R-2365.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the orders approve panel is built, offer the status options in the order `PENDING`, `APPROVED`, `DENIED`, with the table in the center and the button panel in the south.

### Requirement: Screen LDG-L5-1-005: , when the pie chart panel is built
ID: SWHJ9-R-2366
Recovered from: LDG-L5-1-005

The system SHALL, when the pie chart panel is built, show a label made of the `PieChart.description` text, a space and the `Chart.from` text, a start date field, a `Chart.to` label and an end date field, both initialised from the model dates. The system SHALL add a submit button labelled `SubmitButton.text` and place the pie chart in the center.

#### Scenario: LDG-L5-1-005 behaviour observed
ID: SWHJ9-R-2366.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the pie chart panel is built, show a label made of the `PieChart.description` text, a space and the `Chart.from` text, a start date field, a `Chart.to` label and an end date field, both initialised from the model dates.

### Requirement: Behaviour LDG-L5-1-006: , when the pie chart submit button is
ID: SWHJ9-R-2367
Recovered from: LDG-L5-1-006

The system SHALL, when the pie chart submit button is clicked, update the model dates from the text fields.

#### Scenario: LDG-L5-1-006 behaviour observed
ID: SWHJ9-R-2367.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the pie chart submit button is clicked, update the model dates from the text fields.

### Requirement: Screen LDG-L6-1-001: , when the bar chart panel is constructed
ID: SWHJ9-R-2368
Recovered from: LDG-L6-1-001

The system SHALL, when the bar chart panel is constructed, keep the given bar chart model and then build its user interface.

#### Scenario: LDG-L6-1-001 behaviour observed
ID: SWHJ9-R-2368.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the bar chart panel is constructed, keep the given bar chart model and then build its user interface.

### Requirement: Screen LDG-L6-1-002: , when the orders approve panel is constructed
ID: SWHJ9-R-2369
Recovered from: LDG-L6-1-002

The system SHALL, when the orders approve panel is constructed, keep the given table model and then build its user interface.

#### Scenario: LDG-L6-1-002 behaviour observed
ID: SWHJ9-R-2369.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the orders approve panel is constructed, keep the given table model and then build its user interface.

### Requirement: Screen LDG-L6-1-003: , when the pie chart panel is constructed
ID: SWHJ9-R-2370
Recovered from: LDG-L6-1-003

The system SHALL, when the pie chart panel is constructed, create a decimal format limited to `2` fraction digits, keep the given model and then build its user interface.

#### Scenario: LDG-L6-1-003 behaviour observed
ID: SWHJ9-R-2370.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the pie chart panel is constructed, create a decimal format limited to `2` fraction digits, keep the given model and then build its user interface.

### Requirement: Screen LDG-L7-1-001: , when the admin client UI is created
ID: SWHJ9-R-2371
Recovered from: LDG-L7-1-001

The system SHALL, when the admin client UI is created, show an Orders tabbed pane with two tabs titled by the texts for `OrdersViewPanel.title` and `OrdersApprovePanel.title`, and a Sales tabbed pane with two tabs titled by the texts for `PieChart.title` and `BarChart.title`. The system SHALL lay out the window in a border layout with the menu bar and toolbar at north, the orders tabbed pane at center (sales pane not initially shown) and the status bar at south.

#### Scenario: LDG-L7-1-001 behaviour observed
ID: SWHJ9-R-2371.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the admin client UI is created, show an Orders tabbed pane with two tabs titled by the texts for `OrdersViewPanel.title` and `OrdersApprovePanel.title`, and a Sales tabbed pane with two tabs titled by the texts for `PieChart.title` and `BarChart.title`.

### Requirement: Behaviour LDG-L7-1-003: obtain the purchase order local home from javacomp/env/ejb/PurchaseOrder
ID: SWHJ9-R-2372
Recovered from: LDG-L7-1-003

The system SHALL obtain the purchase order local home from `java:comp/env/ejb/PurchaseOrder`.

#### Scenario: LDG-L7-1-003 behaviour observed
ID: SWHJ9-R-2372.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL obtain the purchase order local home from `java:comp/env/ejb/PurchaseOrder`.

### Requirement: Behaviour LDG-L7-1-004: obtain the process manager home from javacomp/env/ejb/ProcessManager
ID: SWHJ9-R-2373
Recovered from: LDG-L7-1-004

The system SHALL obtain the process manager home from `java:comp/env/ejb/ProcessManager`.

#### Scenario: LDG-L7-1-004 behaviour observed
ID: SWHJ9-R-2373.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL obtain the process manager home from `java:comp/env/ejb/ProcessManager`.

### Requirement: Behaviour LDG-L7-1-005: , when the facade bean is created, look
ID: SWHJ9-R-2374
Recovered from: LDG-L7-1-005

The system SHALL, when the facade bean is created, look up the purchase order home and process manager home, create a process manager instance and cache them. GIVEN the lookup fails or process manager creation fails THEN creation SHALL fail with an EJBException wrapping the cause.

#### Scenario: LDG-L7-1-005 behaviour observed
ID: SWHJ9-R-2374.01
- **GIVEN** the lookup fails or process manager creation fails
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, when the facade bean is created, look up the purchase order home and process manager home, create a process manager instance and cache them.

### Requirement: Behaviour LDG-L8-1-001: have the admin business delegate locate the remote
ID: SWHJ9-R-2375
Recovered from: LDG-L8-1-001

The system SHALL have the admin business delegate locate the remote OPC admin facade under the name `java:comp/env/ejb/OPCAdminFacadeRemote`.

#### Scenario: LDG-L8-1-001 behaviour observed
ID: SWHJ9-R-2375.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL have the admin business delegate locate the remote OPC admin facade under the name `java:comp/env/ejb/OPCAdminFacadeRemote`.

### Requirement: Behaviour LDG-L8-1-002: , on construction of the admin business delegate
ID: SWHJ9-R-2376
Recovered from: LDG-L8-1-002

The system SHALL, on construction of the admin business delegate, look up the remote home of the OPC admin facade and create the facade instance. GIVEN the service locator lookup fails WHEN constructing THEN the system SHALL print the stack trace and raise an admin delegate error carrying the original message. GIVEN the facade create fails THEN the system SHALL print the stack trace and raise an admin delegate error with the original message. GIVEN a remote call fails THEN the system SHALL print the stack trace and raise an admin delegate error with the original message.

#### Scenario: LDG-L8-1-002 behaviour observed
ID: SWHJ9-R-2376.01
- **GIVEN** the service locator lookup fails
- **WHEN** constructing
- **THEN** the outcome stated in the requirement holds: The system SHALL, on construction of the admin business delegate, look up the remote home of the OPC admin facade and create the facade instance.

### Requirement: Behaviour LDG-L8-1-003: return the orders of the requested status from
ID: SWHJ9-R-2377
Recovered from: LDG-L8-1-003

The system SHALL return the orders of the requested status from the OPC admin facade. GIVEN a remote failure WHEN requesting orders by status THEN the system SHALL raise an admin delegate error with the original message. GIVEN a facade exception THEN the system SHALL raise an admin delegate error with the original message.

#### Scenario: LDG-L8-1-003 behaviour observed
ID: SWHJ9-R-2377.01
- **GIVEN** a remote failure
- **WHEN** requesting orders by status
- **THEN** the outcome stated in the requirement holds: The system SHALL return the orders of the requested status from the OPC admin facade.

### Requirement: Screen LDG-L8-1-006: , on constructing the admin client, show a
ID: SWHJ9-R-2378
Recovered from: LDG-L8-1-006

The system SHALL, on constructing the admin client, show a window titled by the `PetStore.title` text, sized `640` x `480`, exiting the application on close, creating the data source, building the UI, showing it and triggering an initial refresh.

#### Scenario: LDG-L8-1-006 behaviour observed
ID: SWHJ9-R-2378.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL, on constructing the admin client, show a window titled by the `PetStore.title` text, sized `640` x `480`, exiting the application on close, creating the data source, building the UI, showing it and triggering an initial refresh.

### Requirement: Behaviour LDG-L9-1-003: return null WHEN a node has no first
ID: SWHJ9-R-2379
Recovered from: LDG-L9-1-003

The system SHALL return `null` WHEN a node has no first child, otherwise the child node value.

#### Scenario: LDG-L9-1-003 behaviour observed
ID: SWHJ9-R-2379.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** a node has no first child, otherwise the child node value.
- **THEN** the outcome stated in the requirement holds: The system SHALL return `null` WHEN a node has no first child, otherwise the child node value.

### Requirement: Behaviour LDG-L9-1-004: parse a date as month/day/year split on /
ID: SWHJ9-R-2380
Recovered from: LDG-L9-1-004

The system SHALL parse a date as month/day/year split on `/` and build the date with year minus `1900` and month minus `1`. GIVEN missing tokens or null input THEN unhandled exceptions SHALL be thrown.

#### Scenario: LDG-L9-1-004 behaviour observed
ID: SWHJ9-R-2380.01
- **GIVEN** missing tokens or null input
- **WHEN** that function is exercised
- **THEN** the outcome stated in the requirement holds: The system SHALL parse a date as month/day/year split on `/` and build the date with year minus `1900` and month minus `1`.

### Requirement: Behaviour LDG-L9-1-005: , WHEN the admin client is started with
ID: SWHJ9-R-2381
Recovered from: LDG-L9-1-005

The system SHALL, WHEN the admin client is started with a number of arguments other than four, print `Usage: java PetStoreAdminClient <class name for petstore proxy> <hostname> <port> <session id>` and exit with code `1`. WHEN four arguments are given the system SHALL create the client with the proxy class name, hostname, port and session id.

#### Scenario: LDG-L9-1-005 behaviour observed
ID: SWHJ9-R-2381.01
- **GIVEN** the legacy order administration function described by this requirement
- **WHEN** the admin client is started with a number of arguments other than four, print `Usage: java PetStoreAdminClient <class name for petstore proxy> <hostname> <port> <session id>` and exit with code `1`
- **THEN** the outcome stated in the requirement holds: The system SHALL, WHEN the admin client is started with a number of arguments other than four, print `Usage: java PetStoreAdminClient <class name for petstore proxy> <hostname> <port> <session id>` and exit with code `1`.
