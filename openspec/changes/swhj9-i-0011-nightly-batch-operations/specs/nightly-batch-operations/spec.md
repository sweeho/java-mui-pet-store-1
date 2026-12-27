## ADDED Requirements

### Requirement: Back up the database daily and prune old backups [SWHJ9-R-0663]
ID: SWHJ9-R-0663
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-WORKFLOW-0001
The system SHALL run an online backup of the pet store database every day at 01:00 into a folder named `PetStoreDB_YYYYMMDD` (YYYYMMDD is the run date) under the backup directory, replacing any folder of the same day. The system SHALL delete backup folders named `PetStoreDB_*` that are older than the configured number of days to keep backups. WHEN the backup fails, the job SHALL log `FAILED: backup` and end with exit code `8`. On success it SHALL log `end OK backup=<folder>` and end with exit code `0`.

#### Scenario: Daily backup created
ID: SWHJ9-R-0663.02
- **GIVEN** the database is available
- **WHEN** the backup job runs at 01:00
- **THEN** a folder `PetStoreDB_<run date>` holding the backup exists under the backup directory, the job logs `end OK backup=<folder>` and ends with exit code 0

#### Scenario: Same-day folder replaced
ID: SWHJ9-R-0663.03
- **GIVEN** a folder `PetStoreDB_<run date>` already exists
- **WHEN** the backup job runs
- **THEN** the folder holds only the new backup

#### Scenario: Old backups removed
ID: SWHJ9-R-0663.04
- **GIVEN** backup folders older than the configured keep period exist
- **WHEN** the backup job runs
- **THEN** those folders are deleted and newer ones remain

#### Scenario: Backup fails
ID: SWHJ9-R-0663.05
- **GIVEN** the backup cannot be made
- **WHEN** the backup job runs
- **THEN** the job logs `FAILED: backup` and ends with exit code 8

### Requirement: Backup job outcome
ID: SWHJ9-R-0655
Recovered from: BATCH-NBO-REQ-0002

GIVEN the backup step fails WHEN `PS_DB_BACKUP` runs THEN the system SHALL log `FAILED: backup` and end with exit code `8`; on success it SHALL log `end OK backup=<dir>` and exit `0`.

#### Scenario: Backup job outcome
ID: SWHJ9-R-0655.01
- **GIVEN** the backup step fails
- **WHEN** `PS_DB_BACKUP` runs
- **THEN** `FAILED: backup` is logged and the exit code is `8`

### Requirement: Back up the database while in use into a dated folder [SWHJ9-R-0683]
ID: SWHJ9-R-0683
Recovered from: DBB-NBO-REQ-0008
The system SHALL back up the pet store database while it remains in use, into the configured backup directory (by default `/var/petstore/backup`), and SHALL then place the backup in the dated backup folder of the run.

#### Scenario: Backup while in use
ID: SWHJ9-R-0683.02
- **GIVEN** the store database is in use and no backup directory has been configured
- **WHEN** the backup job runs
- **THEN** a complete backup is placed in a dated folder under the default backup directory and the database stays available

#### Scenario: Backup directory changed
ID: SWHJ9-R-0683.03
- **GIVEN** the operator configured another backup directory
- **WHEN** the backup runs
- **THEN** the backup is written under the configured directory and not under the default backup directory

#### Scenario: Backup placed in the dated folder of the run
ID: SWHJ9-R-0683.04
- **GIVEN** the backup job runs on a given day
- **WHEN** the backup has been written
- **THEN** the backup is found in the dated backup folder of that run and not directly in the backup directory

### Requirement: Backup failure mail
ID: SWHJ9-R-2114
Recovered from: CTM-BATCH-BKP-0002

WHEN `PS_DB_BACKUP` ends NOTOK, the system SHALL send an urgent (`URGENCY="U"`) mail to `ps-ops@example.invalid` with subject `PS_DB_BACKUP failed` and message `Petstore DB backup failed, order extract is held`.

#### Scenario: Backup failure mail
ID: SWHJ9-R-2114.01
- **GIVEN** `PS_DB_BACKUP` ends NOTOK
- **WHEN** the scheduler handles the end of the job
- **THEN** an urgent mail to `ps-ops@example.invalid` is sent with subject `PS_DB_BACKUP failed` and message `Petstore DB backup failed, order extract is held`

### Requirement: Backup job schedule
ID: SWHJ9-R-0701
Recovered from: PSB-NBO-WF-0001

The system SHALL run the database backup job at `0100` every day, keeping `7` days of backups, and on failure (`NOTOK`) SHALL send an urgent mail to `ps-ops@example.invalid` with subject `PS_DB_BACKUP failed` and message `Petstore DB backup failed, order extract is held`; the job may be rerun at most `2` times and is critical.

#### Scenario: Backup job schedule
ID: SWHJ9-R-0701.01
- **GIVEN** it is 0100 on any day
- **WHEN** the scheduler starts the backup job
- **THEN** it runs as a critical job with at most `2` reruns and keeps `7` days of backups; on NOTOK the urgent mail is sent

### Requirement: Export yesterday's orders for Finance nightly [SWHJ9-R-3009]
ID: SWHJ9-R-3009
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-INTEGRATION-0002
The system SHALL export yesterday's purchase orders every day at 01:30, after the backup, to a file named `orders_YYYYMMDD.csv` (YYYYMMDD is yesterday's date) in the extract directory for Finance. The export covers orders from yesterday's midnight up to today's midnight. The file SHALL have no header line. Its last line SHALL be `TRAILER,YYYYMMDD,<row count>`, where the row count is the number of lines in the file before the trailer was added. WHEN the export fails THEN the job SHALL log `FAILED: export` and end with code `8`; otherwise it SHALL end with code `0`.

#### Scenario: Successful export
ID: SWHJ9-R-3009.02
- **GIVEN** the backup has finished and there are 3 orders from yesterday
- **WHEN** the export runs at 01:30
- **THEN** the extract directory holds orders_ with yesterday's date as a .csv file with 3 lines and no header, followed by the line TRAILER, yesterday's date, 3, and the job ends with code 0

#### Scenario: No orders yesterday
ID: SWHJ9-R-3009.03
- **GIVEN** there were no orders yesterday
- **WHEN** the export runs
- **THEN** the file contains only the line TRAILER, yesterday's date, 0 and the job ends with code 0

#### Scenario: Export fails
ID: SWHJ9-R-3009.04
- **GIVEN** the export cannot be produced
- **WHEN** the job runs
- **THEN** it logs `FAILED: export` and ends with code 8

### Requirement: Order extract trailer
ID: SWHJ9-R-3008
Recovered from: BATCH-NBO-REQ-0004

The system SHALL write the order extract file with no header line and a final line `TRAILER,YYYYMMDD,<row count>`, where the row count is the number of lines of the file before the trailer is appended.

#### Scenario: Order extract trailer
ID: SWHJ9-R-3008.01
- **GIVEN** an extract with 3 order lines
- **WHEN** the trailer is appended
- **THEN** the first line is data, not a header, and the last line is `TRAILER,YYYYMMDD,3`

### Requirement: Order extract job outcome
ID: SWHJ9-R-0656
Recovered from: BATCH-NBO-REQ-0005

GIVEN the export fails WHEN `PS_ORDER_EXTRACT` runs THEN the system SHALL log `FAILED: export` and end with exit code `8`; on success it SHALL log `end OK file=<file> rows=<n>` and exit `0`.

#### Scenario: Order extract job outcome
ID: SWHJ9-R-0656.01
- **GIVEN** the export fails
- **WHEN** `PS_ORDER_EXTRACT` runs
- **THEN** `FAILED: export` is logged and the exit code is `8`; on success `end OK file=<file> rows=<n>` is logged and the exit code is `0`

### Requirement: Extract query window and columns
ID: SWHJ9-R-0147
Recovered from: DBB-NBO-REQ-0014

The system SHALL export yesterday's purchase orders (where `po_date` is at least `:LO_MS` (yesterday 00:00) and below `:HI_MS` (today 00:00), in epoch milliseconds) for Finance as a CSV with columns po id, user id, date, locale, value, line item count and order status, ordered by po id.

#### Scenario: Extract query window and columns
ID: SWHJ9-R-0147.01
- **GIVEN** orders dated before yesterday 00:00, within yesterday, and at or after today 00:00
- **WHEN** the extract query runs
- **THEN** only orders within yesterday are returned, with the seven columns, ordered by po id

### Requirement: Extract file format
ID: SWHJ9-R-3015
Recovered from: DBB-NBO-REQ-0015

The system SHALL write the order extract with field delimiter `,`, quote character `"` and encoding `UTF-8` to `:OUT_FILE`, and the script renames the file to `orders_YYYYMMDD.csv`.

#### Scenario: Extract file format
ID: SWHJ9-R-3015.01
- **GIVEN** the extract query has produced output
- **WHEN** the file is written
- **THEN** it uses delimiter `,`, quote `"` and `UTF-8`, and is renamed to `orders_YYYYMMDD.csv`

### Requirement: Extract failure mail
ID: SWHJ9-R-3010
Recovered from: CTM-BATCH-EXT-0002

WHEN `PS_ORDER_EXTRACT` ends NOTOK, the system SHALL send a mail (`URGENCY="R"`) to `ps-finance@example.invalid` with subject `PS_ORDER_EXTRACT failed` and message `Order extract for Finance not produced`.

#### Scenario: Extract failure mail
ID: SWHJ9-R-3010.01
- **GIVEN** `PS_ORDER_EXTRACT` ends NOTOK
- **WHEN** the scheduler handles the end of the job
- **THEN** a mail with `URGENCY="R"` to `ps-finance@example.invalid` is sent with subject `PS_ORDER_EXTRACT failed` and message `Order extract for Finance not produced`

### Requirement: Extract job schedule and conditions
ID: SWHJ9-R-0702
Recovered from: PSB-NBO-WF-0002

The system SHALL run the order extract at `0130` every day, only after condition `PS_DB_BACKUP-OK` exists, exporting yesterday's purchase orders to `orders_YYYYMMDD.csv` for Finance; the job may be rerun at most `1` time; on completion it SHALL remove `PS_DB_BACKUP-OK` and add `PS_ORDER_EXTRACT-OK`; on failure (`NOTOK`) it SHALL mail `ps-finance@example.invalid` (urgency `R`) with subject `PS_ORDER_EXTRACT failed` and message `Order extract for Finance not produced`.

#### Scenario: Extract job schedule and conditions
ID: SWHJ9-R-0702.01
- **GIVEN** it is 0130 and `PS_DB_BACKUP-OK` does not exist
- **WHEN** the scheduler considers the extract
- **THEN** the job does not start; once the condition exists it runs, then removes `PS_DB_BACKUP-OK` and adds `PS_ORDER_EXTRACT-OK`

### Requirement: Daily order aging report
ID: SWHJ9-R-0664
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-WORKFLOW-0003

The system SHALL run an order aging report daily at 01:45, after the order extract, that lists to `order_aging_YYYYMMDD.txt` orders not COMPLETED or DENIED after `24` hours (the configured stuck-order hours), using a cutoff of now minus that many hours. WHEN the output file contains a line beginning `STUCK ` or `MISMATCH ` THEN the job logs `end WARNING stuck orders listed in <file>` and ends with code `4`; WHEN the report cannot be produced THEN it logs `FAILED` and ends with code `8`; otherwise it ends with code `0`.

#### Scenario: Daily order aging report
ID: SWHJ9-R-0664.01
- **GIVEN** the report file contains a line beginning `STUCK `
- **WHEN** the 01:45 job finishes
- **THEN** `end WARNING stuck orders listed in <file>` is logged and the exit code is `4`

### Requirement: Aging report exit codes
ID: SWHJ9-R-0657
Recovered from: BATCH-NBO-REQ-0007

GIVEN the aging report file contains a line beginning `STUCK ` or `MISMATCH ` WHEN `PS_ORDER_AGING_REPORT` finishes THEN the system SHALL log `end WARNING` and exit with code `4`; otherwise it SHALL exit `0`, and if the report query fails it SHALL log `FAILED` and exit `8`.

#### Scenario: Aging report exit codes
ID: SWHJ9-R-0657.01
- **GIVEN** the report file has no line beginning `STUCK ` or `MISMATCH `
- **WHEN** `PS_ORDER_AGING_REPORT` finishes
- **THEN** the exit code is `0`; if the query failed instead, `FAILED` is logged and the exit code is `8`

### Requirement: Stuck order rows
ID: SWHJ9-R-0680
Recovered from: DBB-NBO-BR-0011

The system SHALL, in the order aging report, list as rows starting with `STUCK` each order whose status is `PENDING` or `APPROVED` and whose `po_date` is before `:CUTOFF_MS` (now minus 24 hours in epoch milliseconds), with po id, user id, locale, value and status, ordered by `po_date`.

#### Scenario: Stuck order rows
ID: SWHJ9-R-0680.01
- **GIVEN** a `PENDING` order dated 30 hours ago and an `APPROVED` order dated 2 hours ago
- **WHEN** the report runs
- **THEN** only the 30-hour-old order is listed as a `STUCK` row with po id, user id, locale, value and status

### Requirement: Count orders per status in the aging report [SWHJ9-R-0686]
ID: SWHJ9-R-0686
Recovered from: DBB-NBO-REQ-0012
The system SHALL, in the order aging report, output the number of orders for each order status, ordered by status.

#### Scenario: Counts per status
ID: SWHJ9-R-0686.02
- **GIVEN** 2 orders are APPROVED and 1 is PENDING
- **WHEN** the order aging report runs
- **THEN** the report shows APPROVED 2 and PENDING 1, ordered by status

### Requirement: Status mismatch rows
ID: SWHJ9-R-0681
Recovered from: DBB-NBO-BR-0013

The system SHALL, in the order aging report, list as rows starting with `MISMATCH` each order whose supplier order `po_status` is `COMPLETED` while its `order_manager` status is not `COMPLETED`, with order id, status and supplier status.

#### Scenario: Status mismatch rows
ID: SWHJ9-R-0681.01
- **GIVEN** an order whose supplier order `po_status` is `COMPLETED` and whose `order_manager` status is `PENDING`
- **WHEN** the report runs
- **THEN** a `MISMATCH` row with order id, status and supplier status is listed

### Requirement: Aging report warning mail
ID: SWHJ9-R-0672
Recovered from: CTM-BATCH-AGE-0002

WHEN `PS_ORDER_AGING_REPORT` ends with `COMPSTAT=4`, the system SHALL send a mail (`URGENCY="R"`) to `ps-ops@example.invalid` with subject `Petstore stuck orders found` and message `See /var/petstore/extract/order_aging_YYYYMMDD.txt`.

#### Scenario: Aging report warning mail
ID: SWHJ9-R-0672.01
- **GIVEN** `PS_ORDER_AGING_REPORT` ends with `COMPSTAT=4`
- **WHEN** the scheduler handles the end of the job
- **THEN** a mail with `URGENCY="R"` to `ps-ops@example.invalid` is sent with subject `Petstore stuck orders found` and message `See /var/petstore/extract/order_aging_YYYYMMDD.txt`

### Requirement: Run the order aging report nightly and mail on stuck orders [SWHJ9-R-0703]
ID: SWHJ9-R-0703
Recovered from: PSB-NBO-WF-0003
The system SHALL run the order aging report every day at 01:45, after the order extract has completed successfully, listing orders stuck as `PENDING` or `APPROVED` for more than 24 hours. WHEN the report ends with the warning result (exit code `4`), the system SHALL mail `ps-ops@example.invalid` with subject `Petstore stuck orders found` and message `See /var/petstore/extract/order_aging_YYYYMMDD.txt`.

#### Scenario: Runs after extract
ID: SWHJ9-R-0703.02
- **GIVEN** the order extract completed successfully
- **WHEN** it is 01:45
- **THEN** the aging report runs

#### Scenario: Not run without extract
ID: SWHJ9-R-0703.03
- **GIVEN** the order extract did not complete successfully
- **WHEN** it is 01:45
- **THEN** the aging report does not run

#### Scenario: Stuck orders mailed
ID: SWHJ9-R-0703.04
- **GIVEN** the report ends with the warning result
- **WHEN** the job ends
- **THEN** a mail with subject `Petstore stuck orders found` and message `See /var/petstore/extract/order_aging_YYYYMMDD.txt` is sent to `ps-ops@example.invalid`

#### Scenario: No stuck orders
ID: SWHJ9-R-0703.05
- **GIVEN** the report ends with exit code 0
- **WHEN** the job ends
- **THEN** no mail is sent

### Requirement: Run the daily low-stock inventory report [SWHJ9-R-0665]
ID: SWHJ9-R-0665
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-WORKFLOW-0004
The system SHALL run an inventory report every day at 01:50, after the order extract, that lists supplier items whose stock is below the configured low-stock quantity into the file `inventory_YYYYMMDD.txt` (YYYYMMDD is the run date) in the extract directory. WHEN the report cannot be produced, the job SHALL log `FAILED` and end with exit code `8`. Otherwise it SHALL log `end OK file=<file>` and end with exit code `0`.

#### Scenario: Report written
ID: SWHJ9-R-0665.02
- **GIVEN** the order extract has completed and some supplier items are below the low-stock quantity
- **WHEN** the inventory report runs at 01:50
- **THEN** `inventory_<run date>.txt` in the extract directory lists those items, the job logs `end OK file=<file>` and ends with exit code 0

#### Scenario: Report fails
ID: SWHJ9-R-0665.03
- **GIVEN** the report cannot be produced
- **WHEN** the inventory report runs
- **THEN** the job logs `FAILED` and ends with exit code 8

### Requirement: Report the outcome of the inventory report job [SWHJ9-R-0658]
ID: SWHJ9-R-0658
Recovered from: BATCH-NBO-REQ-0009
WHEN the inventory report job cannot produce the report, the system SHALL log `FAILED` and end with exit code `8`. Otherwise it SHALL log `end OK file=<file>` and end with exit code `0`.

#### Scenario: Report produced
ID: SWHJ9-R-0658.02
- **GIVEN** the inventory data can be read
- **WHEN** the inventory report job runs
- **THEN** the job logs `end OK file=<file>` naming the report file and ends with exit code 0

#### Scenario: Report cannot be produced
ID: SWHJ9-R-0658.03
- **GIVEN** the inventory data cannot be read
- **WHEN** the inventory report job runs
- **THEN** the job logs `FAILED` and ends with exit code 8

### Requirement: List supplier items with low stock [SWHJ9-R-0684]
ID: SWHJ9-R-0684
Recovered from: DBB-NBO-REQ-0009
The system SHALL, in the inventory report, list each supplier item whose stock quantity is below the configured low-stock quantity, showing item id, product id, the English (en_US) description and the quantity, ordered by quantity from lowest first and then by item id.

#### Scenario: Low items listed in order
ID: SWHJ9-R-0684.02
- **GIVEN** the low-stock quantity is 500 and items A1 with 10 units, A2 with 10 units and A3 with 3 units exist, and A4 has 500 units
- **WHEN** the inventory report runs
- **THEN** the report lists A3, A1, A2 in that order, each with item id, product id, en_US description and quantity, and does not list A4

### Requirement: Show inventory totals in the report [SWHJ9-R-0685]
ID: SWHJ9-R-0685
Recovered from: DBB-NBO-REQ-0010
The system SHALL, in the inventory report, also output the number of inventory entries as `items_tracked` and the sum of the stock quantities as `units_in_stock`.

#### Scenario: Totals shown
ID: SWHJ9-R-0685.02
- **GIVEN** 3 inventory entries hold 10, 20 and 30 units
- **WHEN** the inventory report runs
- **THEN** the report shows `items_tracked` 3 and `units_in_stock` 60

### Requirement: Run the inventory report nightly after the extract [SWHJ9-R-0704]
ID: SWHJ9-R-0704
Recovered from: PSB-NBO-WF-0004
The system SHALL run the inventory report every day at 01:50, after the order extract has completed successfully, listing supplier items with stock below 500 units. No mail SHALL be sent when it fails.

#### Scenario: Runs after extract
ID: SWHJ9-R-0704.02
- **GIVEN** the order extract completed successfully
- **WHEN** it is 01:50
- **THEN** the inventory report runs and lists supplier items below 500 units

#### Scenario: Not run without extract
ID: SWHJ9-R-0704.03
- **GIVEN** the order extract did not complete successfully
- **WHEN** it is 01:50
- **THEN** the inventory report does not run

#### Scenario: Failure sends no mail
ID: SWHJ9-R-0704.04
- **GIVEN** the report fails
- **WHEN** the job ends
- **THEN** no mail is sent

### Requirement: Purge old completed and denied orders weekly [SWHJ9-R-3005]
ID: SWHJ9-R-3005
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-BUSINESS-RULE-0005
The system SHALL purge weekly on Sunday at 02:00, after the order extract, COMPLETED and DENIED orders older than `180` days that have contact information (the configured retention days, cutoff at midnight that many days ago) together with their lines and supplier orders, and SHALL delete their contact information, addresses and payment cards only when no order outside the purged set still references them, appending output to the order purge log. WHEN the purge fails THEN it logs `FAILED` and ends with code `8`; otherwise it logs `end OK` and ends with code `0`.

#### Scenario: Purged order shares a contact with a live order
ID: SWHJ9-R-3005.02
- **GIVEN** an old COMPLETED order whose contact information is also used by an order that is not purged
- **WHEN** the weekly purge runs
- **THEN** the order is deleted, the shared contact, address and card stay, and the purge completes

#### Scenario: Unshared contact data is deleted
ID: SWHJ9-R-3005.03
- **GIVEN** a DENIED order older than 180 days whose contact information, address and payment card are used by no other order
- **WHEN** the weekly purge runs
- **THEN** the order with its lines and supplier orders is deleted, and so are its contact information, address and payment card

#### Scenario: Order inside the retention period is kept
ID: SWHJ9-R-3005.04
- **GIVEN** a COMPLETED order 179 days old
- **WHEN** the weekly purge runs
- **THEN** the order is not deleted

#### Scenario: Purge succeeds
ID: SWHJ9-R-3005.05
- **GIVEN** the weekly purge finishes without error
- **WHEN** it ends
- **THEN** it logs `end OK`, ends with code `0`, and its output is appended to the order purge log

#### Scenario: Purge fails
ID: SWHJ9-R-3005.06
- **GIVEN** the purge cannot complete
- **WHEN** it ends
- **THEN** it logs `FAILED` and ends with code `8`

### Requirement: Report the outcome of the order purge job [SWHJ9-R-0659]
ID: SWHJ9-R-0659
Recovered from: BATCH-NBO-REQ-0011
WHEN the order purge fails, the system SHALL log `FAILED` and end with exit code `8`. Otherwise it SHALL log `end OK` and end with exit code `0`. The output of the purge SHALL be appended to the order purge log `order_purge.log` in the log directory.

#### Scenario: Purge succeeds
ID: SWHJ9-R-0659.02
- **GIVEN** the purge can complete
- **WHEN** the order purge job runs
- **THEN** the job logs `end OK`, ends with exit code 0 and its output is appended to `order_purge.log`

#### Scenario: Purge fails
ID: SWHJ9-R-0659.03
- **GIVEN** the purge cannot complete
- **WHEN** the order purge job runs
- **THEN** the job logs `FAILED`, ends with exit code 8 and its output is appended to `order_purge.log`

#### Scenario: Earlier purge output kept
ID: SWHJ9-R-0659.04
- **GIVEN** `order_purge.log` already holds output of an earlier run
- **WHEN** the order purge job runs again
- **THEN** the earlier content is still present and the new output follows it

### Requirement: Select old completed and denied orders for purge [SWHJ9-R-3012]
ID: SWHJ9-R-3012
Recovered from: DBB-NBO-BR-0016
The system SHALL delete orders whose status is `COMPLETED` or `DENIED`, that have contact information, and whose `po_date` is before `:CUTOFF_MS` (retention limit, 180 days per the comment), and SHALL run this only after the order extract.

#### Scenario: Old completed order without contact information
ID: SWHJ9-R-3012.02
- **GIVEN** a COMPLETED order older than the cutoff that has no contact information
- **WHEN** the order purge runs
- **THEN** the order is not selected and not deleted

#### Scenario: Old denied order with contact information
ID: SWHJ9-R-3012.03
- **GIVEN** a DENIED order older than the cutoff that has contact information
- **WHEN** the order purge runs
- **THEN** the order is deleted

#### Scenario: Old pending order
ID: SWHJ9-R-3012.04
- **GIVEN** a PENDING order older than the cutoff that has contact information
- **WHEN** the order purge runs
- **THEN** the order is not deleted

#### Scenario: Purge waits for the extract
ID: SWHJ9-R-3012.05
- **GIVEN** the order extract of the day has not yet completed
- **WHEN** the purge time arrives
- **THEN** the purge does not run until the order extract has completed

### Requirement: Do not purge orders without contact information [SWHJ9-R-3013]
ID: SWHJ9-R-3013
Recovered from: DBB-NBO-BR-0017
WHEN orders are selected for purge, the system SHALL NOT select an order that has no contact information, so that order SHALL NOT be deleted.

#### Scenario: Order without contact information
ID: SWHJ9-R-3013.02
- **GIVEN** an old COMPLETED order has no contact information
- **WHEN** the purge runs
- **THEN** the order is not deleted

#### Scenario: Order with contact information
ID: SWHJ9-R-3013.03
- **GIVEN** an old COMPLETED order has contact information
- **WHEN** the purge runs
- **THEN** the order is eligible and deleted

### Requirement: Purge each order completely and all or nothing [SWHJ9-R-3014]
ID: SWHJ9-R-3014
Recovered from: DBB-NBO-BR-0018
WHEN an order is purged, the system SHALL delete its supplier line items, its supplier order, its order line items, its order manager row and its purchase order, and SHALL delete its contact, address and credit card records only if no other order or record still references them. Shared records SHALL be kept and the purge SHALL still complete. The purge SHALL be all or nothing: if it fails, nothing of it is saved.

#### Scenario: Order with its own records
ID: SWHJ9-R-3014.02
- **GIVEN** a purged order has a contact, address and credit card used by no one else
- **WHEN** the purge runs
- **THEN** the order, its lines, supplier order, order manager row, contact, address and credit card are all deleted

#### Scenario: Order with shared records
ID: SWHJ9-R-3014.03
- **GIVEN** a purged order shares its credit card with another order that is kept
- **WHEN** the purge runs
- **THEN** the order and its lines are deleted, the credit card stays and the purge completes

#### Scenario: Purge fails midway
ID: SWHJ9-R-3014.04
- **GIVEN** the purge fails while deleting
- **WHEN** the job ends
- **THEN** no deletion of this run is saved

### Requirement: Keep shared records when purging orders [SWHJ9-R-3006]
ID: SWHJ9-R-3006
Recovered from: DBB-PRG-REQ-0003
WHEN orders are purged, the system SHALL delete a contact, address or credit card record of a purged order only if no order outside the purged set still references it. Records that another order still references SHALL stay in place, and the purge SHALL still complete.

#### Scenario: Record used only by purged orders
ID: SWHJ9-R-3006.02
- **GIVEN** a purged order has a contact, an address and a credit card that no other order references
- **WHEN** the purge runs
- **THEN** those contact, address and credit card records are deleted

#### Scenario: Record shared with a kept order
ID: SWHJ9-R-3006.03
- **GIVEN** a purged order shares its address with an order that is not purged
- **WHEN** the purge runs
- **THEN** the purged order is deleted, the shared address still exists and the kept order still shows it

### Requirement: Purge schedule
ID: SWHJ9-R-0705
Recovered from: PSB-NBO-WF-0005

The system SHALL run the order purge at `0200` on Sundays only (`WEEKDAYS=0`) after condition `PS_ORDER_EXTRACT-OK`, deleting `COMPLETED` and `DENIED` orders older than `180` days.

#### Scenario: Purge schedule
ID: SWHJ9-R-0705.01
- **GIVEN** it is Monday 0200
- **WHEN** the scheduler considers the purge
- **THEN** the purge does not run; on Sunday at `0200` with `PS_ORDER_EXTRACT-OK` it runs

### Requirement: Daily catalog integrity check
ID: SWHJ9-R-0666
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-WORKFLOW-0006

The system SHALL run catalog integrity checks daily at 06:00, before the store opens, appending the results to the catalog check log. WHEN the check output contains a line beginning `C1`..`C5` followed by a space THEN the job logs `FAILED: integrity check found rows` and ends with code `4`; otherwise it logs `end OK` and ends with code `0`.

#### Scenario: Daily catalog integrity check
ID: SWHJ9-R-0666.01
- **GIVEN** the check output has no line beginning `C1` to `C5`
- **WHEN** the 06:00 check finishes
- **THEN** results are appended to the catalog check log, `end OK` is logged and the exit code is `0`

### Requirement: Catalog check outcome
ID: SWHJ9-R-0661
Recovered from: BATCH-NBO-REQ-0016

GIVEN a check output line begins `C1` to `C5` followed by a space WHEN `PS_CATALOG_CHECK` finishes THEN the system SHALL log `FAILED: integrity check found rows` and exit with code `4`; otherwise it SHALL log `end OK` and exit `0`; the output SHALL be appended to `catalog_check.log`.

#### Scenario: Catalog check outcome
ID: SWHJ9-R-0661.01
- **GIVEN** an output line begins `C2 `
- **WHEN** `PS_CATALOG_CHECK` finishes
- **THEN** `FAILED: integrity check found rows` is logged and the exit code is `4`

### Requirement: Load the catalog for the first time when it is missing [SWHJ9-R-0662]
ID: SWHJ9-R-0662
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-BUSINESS-RULE-0007
WHEN the daily catalog check finds that the catalog tables do not exist, the system SHALL log `catalog tables missing, requesting first load`, request a first load of the catalog from the store (not a forced reload, so existing data is not replaced), and then run the integrity check again. WHEN that request fails, the system SHALL log `FAILED: populate` and end with exit code `8`.

#### Scenario: First load succeeds
ID: SWHJ9-R-0662.02
- **GIVEN** the catalog tables do not exist and the store accepts the first-load request
- **WHEN** the daily catalog check runs
- **THEN** the job logs `catalog tables missing, requesting first load` and runs the integrity check again after the load

#### Scenario: First load fails
ID: SWHJ9-R-0662.03
- **GIVEN** the catalog tables do not exist and the first-load request fails
- **WHEN** the daily catalog check runs
- **THEN** the job logs `FAILED: populate` and ends with exit code 8

#### Scenario: Not a forced reload
ID: SWHJ9-R-0662.04
- **GIVEN** the catalog tables do not exist
- **WHEN** the first load is requested
- **THEN** the request asks for a first load only and not a forced reload

### Requirement: C1 category without product
ID: SWHJ9-R-0675
Recovered from: DBB-NBO-BR-0001

The system SHALL, in the catalog check job, report each category that has no product as a row starting with `C1`.

#### Scenario: C1 category without product
ID: SWHJ9-R-0675.01
- **GIVEN** a category with no product
- **WHEN** the catalog check runs
- **THEN** a row starting with `C1` is reported for it

### Requirement: C2 product without item
ID: SWHJ9-R-0676
Recovered from: DBB-NBO-BR-0002

The system SHALL, in the catalog check job, report each product that has no item as a row starting with `C2`.

#### Scenario: C2 product without item
ID: SWHJ9-R-0676.01
- **GIVEN** a product with no item
- **WHEN** the catalog check runs
- **THEN** a row starting with `C2` is reported for it

### Requirement: Report items priced below cost [SWHJ9-R-3011]
ID: SWHJ9-R-3011
Recovered from: DBB-NBO-BR-0003
The system SHALL, in the catalog check, report each item detail whose list price is below its unit cost as a row starting with `C3` followed by the item id and the locale.

#### Scenario: List price below cost
ID: SWHJ9-R-3011.02
- **GIVEN** an item has a list price of 5 and a unit cost of 8 for a locale
- **WHEN** the catalog check runs
- **THEN** the output has a row starting with C3 with that item id and locale

#### Scenario: List price not below cost
ID: SWHJ9-R-3011.03
- **GIVEN** every item detail has a list price equal to or above its unit cost
- **WHEN** the catalog check runs
- **THEN** the output has no row starting with C3

### Requirement: Report items missing a description for a served locale [SWHJ9-R-0677]
ID: SWHJ9-R-0677
Recovered from: DBB-NBO-BR-0004
The system SHALL, in the catalog integrity check, report as a row starting with `C4` each pair of item and locale where the locale is one of the locales defined for the item's category and the item has no description for that locale. The locales come from the category definition and not from a fixed list.

#### Scenario: Description missing
ID: SWHJ9-R-0677.02
- **GIVEN** an item's category defines the locales en_US and ja_JP and the item has a description only for en_US
- **WHEN** the catalog integrity check runs
- **THEN** a row starting with `C4` reports the item and ja_JP

#### Scenario: All descriptions present
ID: SWHJ9-R-0677.03
- **GIVEN** every item has a description for each locale of its category
- **WHEN** the catalog integrity check runs
- **THEN** no row starting with `C4` is reported

#### Scenario: Locale not defined for category
ID: SWHJ9-R-0677.04
- **GIVEN** an item has no description for a locale its category does not define
- **WHEN** the catalog integrity check runs
- **THEN** that pair is not reported

### Requirement: C5 item without inventory
ID: SWHJ9-R-0678
Recovered from: DBB-NBO-BR-0005

The system SHALL, in the catalog check job, report each item that has no inventory row as a row starting with `C5`.

#### Scenario: C5 item without inventory
ID: SWHJ9-R-0678.01
- **GIVEN** an item with no inventory row
- **WHEN** the catalog check runs
- **THEN** a row starting with `C5` is reported for it

### Requirement: Catalog check exit code on findings
ID: SWHJ9-R-0679
Recovered from: DBB-NBO-BR-0006

The system SHALL fail the catalog check job with exit code `4` when any query row starts with `C1` to `C5`.

#### Scenario: Catalog check exit code on findings
ID: SWHJ9-R-0679.01
- **GIVEN** any query row starts with `C3`
- **WHEN** the job ends
- **THEN** the exit code is `4`

### Requirement: Log catalog totals [SWHJ9-R-0682]
ID: SWHJ9-R-0682
Recovered from: DBB-NBO-REQ-0007
The system SHALL, in the catalog integrity check, write to the check output the total number of categories labelled `categories` and the total number of items labelled `items`.

#### Scenario: Totals written
ID: SWHJ9-R-0682.02
- **GIVEN** the catalog holds 5 categories and 40 items
- **WHEN** the catalog integrity check runs
- **THEN** the output shows `categories` with 5 and `items` with 40

### Requirement: Catalog check failure mail
ID: SWHJ9-R-0673
Recovered from: CTM-BATCH-CAT-0002

WHEN `PS_CATALOG_CHECK` ends with `COMPSTAT=4`, the system SHALL send an urgent (`URGENCY="U"`) mail to `ps-catalog@example.invalid` with subject `Petstore catalog integrity check failed` and message `See /var/petstore/log/catalog_check.log`.

#### Scenario: Catalog check failure mail
ID: SWHJ9-R-0673.01
- **GIVEN** `PS_CATALOG_CHECK` ends with `COMPSTAT=4`
- **WHEN** the scheduler handles the end of the job
- **THEN** an urgent mail to `ps-catalog@example.invalid` is sent with subject `Petstore catalog integrity check failed` and message `See /var/petstore/log/catalog_check.log`

### Requirement: Run the catalog integrity check every morning [SWHJ9-R-0706]
ID: SWHJ9-R-0706
Recovered from: PSB-NBO-WF-0006
The system SHALL run the catalog integrity check every day at 06:00 as a critical job without waiting on any other job, performing a first load when the catalog is empty. WHEN the check ends with the warning result (exit code `4`), the system SHALL send an urgent mail to `ps-catalog@example.invalid` with subject `Petstore catalog integrity check failed` and message `See /var/petstore/log/catalog_check.log`.

#### Scenario: Runs at 06:00
ID: SWHJ9-R-0706.02
- **GIVEN** any state of other jobs
- **WHEN** it is 06:00
- **THEN** the catalog integrity check runs

#### Scenario: Empty catalog
ID: SWHJ9-R-0706.03
- **GIVEN** the catalog is empty
- **WHEN** the check runs
- **THEN** a first load is performed

#### Scenario: Integrity failure mailed
ID: SWHJ9-R-0706.04
- **GIVEN** the check ends with exit code 4
- **WHEN** the job ends
- **THEN** an urgent mail with subject `Petstore catalog integrity check failed` and message `See /var/petstore/log/catalog_check.log` is sent to `ps-catalog@example.invalid`

### Requirement: Web module health check
ID: SWHJ9-R-0667
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-WORKFLOW-0008

The system SHALL check every 10 minutes, all day, the entry pages of the storefront (`/main.screen`), the order processing module (`/EntityCatalog.jsp`), the supplier module (`/`) and the admin module (`/`), each with a `20` second time limit. WHEN a page does not answer HTTP `200` THEN it logs `DOWN url=<url> http=<code>` and counts it as failed; WHEN any failed THEN the job ends with code `8`, otherwise `0`.

#### Scenario: Web module health check
ID: SWHJ9-R-0667.01
- **GIVEN** the supplier module answers HTTP `503`
- **WHEN** the health check runs
- **THEN** `DOWN url=<url> http=503` is logged and, after all modules are checked, the exit code is `8`

### Requirement: Health check outcome
ID: SWHJ9-R-0660
Recovered from: BATCH-NBO-REQ-0013

GIVEN a module does not answer HTTP `200` WHEN `PS_HEALTH_CHECK` runs THEN the system SHALL log `DOWN url=<url> http=<code>` and, after checking all modules, exit with code `8`; otherwise it SHALL exit `0`.

#### Scenario: Health check outcome
ID: SWHJ9-R-0660.01
- **GIVEN** all modules answer HTTP `200`
- **WHEN** `PS_HEALTH_CHECK` runs
- **THEN** the exit code is `0`

### Requirement: Health check failure mail
ID: SWHJ9-R-0674
Recovered from: CTM-BATCH-HLT-0002

WHEN `PS_HEALTH_CHECK` ends NOTOK, the system SHALL send a mail (`URGENCY="R"`) to `ps-ops@example.invalid` with subject `Petstore web module down` and message `See /var/petstore/log/batch.log`.

#### Scenario: Health check failure mail
ID: SWHJ9-R-0674.01
- **GIVEN** `PS_HEALTH_CHECK` ends NOTOK
- **WHEN** the scheduler handles the end of the job
- **THEN** a mail with `URGENCY="R"` to `ps-ops@example.invalid` is sent with subject `Petstore web module down` and message `See /var/petstore/log/batch.log`

### Requirement: Check the web modules every ten minutes [SWHJ9-R-2127]
ID: SWHJ9-R-2127
Recovered from: PSB-NBO-WF-0007
The system SHALL check the storefront, order processing, supplier and admin web modules over HTTP every 10 minutes, all day, every day. WHEN a check fails, the system SHALL send a mail to `ps-ops@example.invalid` with subject `Petstore web module down` and message `See /var/petstore/log/batch.log`.

#### Scenario: Regular check
ID: SWHJ9-R-2127.02
- **GIVEN** any time of day
- **WHEN** 10 minutes have passed since the last check
- **THEN** all four web modules are checked

#### Scenario: Module down
ID: SWHJ9-R-2127.03
- **GIVEN** a module does not answer
- **WHEN** the check ends as failed
- **THEN** a mail with subject `Petstore web module down` and message `See /var/petstore/log/batch.log` is sent to `ps-ops@example.invalid`

#### Scenario: All modules up
ID: SWHJ9-R-2127.04
- **GIVEN** all modules answer
- **WHEN** the check ends
- **THEN** no mail is sent

### Requirement: Order retention days
ID: SWHJ9-R-2110
Recovered from: CONF-NIGHTLY-BATCH-REQ-0001

The system SHALL keep orders for `180` days (`PS_ORDER_RETENTION_DAYS=180`, `batch.order.retentionDays=180`) as the retention period used by the batch jobs.

#### Scenario: Order retention days
ID: SWHJ9-R-2110.01
- **GIVEN** no override is set
- **WHEN** the purge computes its cutoff
- **THEN** `180` days is used

### Requirement: Backup keep days
ID: SWHJ9-R-2111
Recovered from: CONF-NIGHTLY-BATCH-REQ-0002

The system SHALL keep backups for `7` days (`PS_BACKUP_KEEP_DAYS=7`, `batch.backup.keepDays=7`).

#### Scenario: Backup keep days
ID: SWHJ9-R-2111.01
- **GIVEN** no override is set
- **WHEN** the backup prunes old folders
- **THEN** `7` days is used

### Requirement: Stuck order hours
ID: SWHJ9-R-2112
Recovered from: CONF-NIGHTLY-BATCH-REQ-0003

The system SHALL treat an order as stuck after `24` hours (`PS_STUCK_ORDER_HOURS=24`, `batch.order.stuckHours=24`).

#### Scenario: Stuck order hours
ID: SWHJ9-R-2112.01
- **GIVEN** no override is set
- **WHEN** the aging report computes its cutoff
- **THEN** `24` hours is used

### Requirement: Treat stock below 500 as low [SWHJ9-R-2113]
ID: SWHJ9-R-2113
Recovered from: CONF-NIGHTLY-BATCH-REQ-0004
The system SHALL treat inventory as low when quantity is below the threshold `500` (`PS_LOW_STOCK_QTY=500`, `batch.inventory.lowStockQty=500`).

#### Scenario: Stock exactly at the threshold
ID: SWHJ9-R-2113.02
- **GIVEN** an item with stock quantity 500
- **WHEN** the inventory report runs
- **THEN** the item is not listed as low

#### Scenario: Stock just below the threshold
ID: SWHJ9-R-2113.03
- **GIVEN** an item with stock quantity 499
- **WHEN** the inventory report runs
- **THEN** the item is listed as low

### Requirement: Default locations for batch files [SWHJ9-R-0668]
ID: SWHJ9-R-0668
Recovered from: CONF-NIGHTLY-BATCH-REQ-0005
The system SHALL by default write batch logs to `/var/petstore/log`, backups to `/var/petstore/backup`, extracts to `/var/petstore/extract` and temporary files to `/var/petstore/tmp`. An operator SHALL be able to change each of these four directories by configuration.

#### Scenario: Default directories
ID: SWHJ9-R-0668.02
- **GIVEN** no directory is configured
- **WHEN** batch jobs write logs, backups, extracts and temporary files
- **THEN** they are written to `/var/petstore/log`, `/var/petstore/backup`, `/var/petstore/extract` and `/var/petstore/tmp` respectively

#### Scenario: Directory overridden
ID: SWHJ9-R-0668.03
- **GIVEN** the operator configures another log directory
- **WHEN** a batch job writes its log
- **THEN** the log is written to the configured directory and the other directories keep their defaults

### Requirement: Age cutoff at local midnight [SWHJ9-R-0671]
ID: SWHJ9-R-0671
Recovered from: CONF-NIGHTLY-BATCH-REQ-0008
WHEN a batch job selects records by age in days, the system SHALL use as cutoff the local midnight that lies the given number of days before today, expressed in epoch milliseconds.

#### Scenario: Cutoff three days back
ID: SWHJ9-R-0671.02
- **GIVEN** today is 2026-12-25 in local time
- **WHEN** a job needs the cutoff for 3 days ago
- **THEN** the cutoff is 2026-12-22 00:00:00 local time as epoch milliseconds

#### Scenario: Zero days
ID: SWHJ9-R-0671.03
- **GIVEN** today is 2026-12-25 in local time
- **WHEN** a job needs the cutoff for 0 days ago
- **THEN** the cutoff is 2026-12-25 00:00:00 local time as epoch milliseconds

### Requirement: Redirect from the populating page safely [SWHJ9-R-0693]
ID: SWHJ9-R-0693
Recovered from: LDG-L0-37-006
WHEN the populating page loads, the system SHALL immediately redirect to the populate action, passing the forcefully value given to the page. The value SHALL be encoded wherever it is placed in an address. WHEN the value is missing, the system SHALL use a safe default value and SHALL NOT use the text `null`. The redirect instruction SHALL be well-formed.

#### Scenario: Value passed encoded
ID: SWHJ9-R-0693.02
- **GIVEN** the page is loaded with a forcefully value containing characters that need encoding
- **WHEN** the page loads
- **THEN** the browser is redirected at once to the populate action with the value encoded

#### Scenario: Value missing
ID: SWHJ9-R-0693.03
- **GIVEN** the page is loaded without a forcefully value
- **WHEN** the page loads
- **THEN** the redirect uses the safe default and the text `null` appears nowhere in it

#### Scenario: Redirect well-formed
ID: SWHJ9-R-0693.04
- **GIVEN** the page is loaded
- **WHEN** a browser parses it
- **THEN** the redirect instruction is complete and takes effect

### Requirement: Show the populating page [SWHJ9-R-2121]
ID: SWHJ9-R-2121
Recovered from: LDG-L0-37-007
The system SHALL show the title and header `Java™ Pet Store Demo 1.3.2`. The system SHALL show a link labelled `Java BluePrints for the Enterprise` to `http://java.sun.com/j2ee/blueprints/`. The system SHALL show a red message `Please wait while the Java Pet Store Application is being populated...`

#### Scenario: Page content
ID: SWHJ9-R-2121.02
- **GIVEN** the populating page is requested
- **WHEN** it is shown
- **THEN** title and header read `Java™ Pet Store Demo 1.3.2`, the link `Java BluePrints for the Enterprise` points to `http://java.sun.com/j2ee/blueprints/` and the message `Please wait while the Java Pet Store Application is being populated...` is red
