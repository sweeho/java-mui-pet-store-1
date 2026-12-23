## ADDED Requirements

### Requirement: Daily database backup
ID: SWHJ9-R-0663
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-WORKFLOW-0001

The system SHALL run an online backup of the pet store database daily at 01:00 into a folder named `PetStoreDB_YYYYMMDD` (run date) under the backup directory, replacing any same-day folder, and SHALL delete backup folders `PetStoreDB_*` older than the configured keep-days. WHEN the backup fails THEN the job logs `FAILED: backup` and ends with code `8`; on success it logs `end OK backup=<folder>` and ends with code `0`.

#### Scenario: Daily database backup
ID: SWHJ9-R-0663.01
- **GIVEN** a same-day backup folder already exists
- **WHEN** the 01:00 backup runs successfully
- **THEN** the folder is replaced, older `PetStoreDB_*` folders beyond keep-days are removed, `end OK backup=<folder>` is logged and the exit code is `0`

### Requirement: Backup job outcome
ID: SWHJ9-R-0655
Recovered from: BATCH-NBO-REQ-0002

GIVEN the backup step fails WHEN `PS_DB_BACKUP` runs THEN the system SHALL log `FAILED: backup` and end with exit code `8`; on success it SHALL log `end OK backup=<dir>` and exit `0`.

#### Scenario: Backup job outcome
ID: SWHJ9-R-0655.01
- **GIVEN** the backup step fails
- **WHEN** `PS_DB_BACKUP` runs
- **THEN** `FAILED: backup` is logged and the exit code is `8`

### Requirement: Online database backup call
ID: SWHJ9-R-0683
Recovered from: DBB-NBO-REQ-0008

The system SHALL back up the PetStoreDB database online by calling `SYSCS_UTIL.SYSCS_BACKUP_DATABASE` into `/var/petstore/backup`, producing `/var/petstore/backup/PetStoreDB`, which the script then moves to a dated folder.

#### Scenario: Online database backup call
ID: SWHJ9-R-0683.01
- **GIVEN** the default backup directory `/var/petstore/backup`
- **WHEN** the backup SQL runs
- **THEN** `/var/petstore/backup/PetStoreDB` is produced and then moved to the dated folder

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

### Requirement: Daily order extract for Finance
ID: SWHJ9-R-3009
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-INTEGRATION-0002

The system SHALL export yesterday's purchase orders daily at 01:30, after the backup, to `orders_YYYYMMDD.csv` (YYYYMMDD is yesterday's date) in the extract directory for Finance, with no header line, covering the window from yesterday's midnight to today's midnight. The last line SHALL be `TRAILER,YYYYMMDD,<row count>` where the row count is the number of lines in the file before the trailer was added. WHEN the export fails THEN the job logs `FAILED: export` and ends with code `8`; otherwise it ends with code `0`.

#### Scenario: Daily order extract for Finance
ID: SWHJ9-R-3009.01
- **GIVEN** yesterday's purchase orders exist
- **WHEN** the 01:30 extract runs successfully
- **THEN** `orders_YYYYMMDD.csv` is written without a header, ends with `TRAILER,YYYYMMDD,<row count>`, and the exit code is `0`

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

### Requirement: Orders per status count
ID: SWHJ9-R-0686
Recovered from: DBB-NBO-REQ-0012

The system SHALL, in the order aging report, output the number of orders for each `order_manager` status, ordered by status.

#### Scenario: Orders per status count
ID: SWHJ9-R-0686.01
- **GIVEN** orders in several statuses
- **WHEN** the report runs
- **THEN** one count per status is output, ordered by status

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

### Requirement: Aging report schedule
ID: SWHJ9-R-0703
Recovered from: PSB-NBO-WF-0003

The system SHALL run the order aging report at `0145` every day after condition `PS_ORDER_EXTRACT-OK`, listing orders stuck `PENDING` or `APPROVED` for more than `24 hours`; GIVEN the job ends with `COMPSTAT=4` THEN it SHALL mail `ps-ops@example.invalid` with subject `Petstore stuck orders found` and message `See /var/petstore/extract/order_aging_YYYYMMDD.txt`.

#### Scenario: Aging report schedule
ID: SWHJ9-R-0703.01
- **GIVEN** `PS_ORDER_EXTRACT-OK` exists at 0145
- **WHEN** the scheduler considers the report
- **THEN** the report runs; on `COMPSTAT=4` the mail to `ps-ops@example.invalid` is sent

### Requirement: Daily inventory report
ID: SWHJ9-R-0665
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-WORKFLOW-0004

The system SHALL run an inventory report daily at 01:50, after the order extract, that lists supplier items with stock below the configured low-stock quantity to `inventory_YYYYMMDD.txt` in the extract directory. WHEN the report cannot be produced THEN it logs `FAILED` and ends with code `8`; otherwise it logs `end OK file=<file>` and ends with code `0`.

#### Scenario: Daily inventory report
ID: SWHJ9-R-0665.01
- **GIVEN** the order extract has finished
- **WHEN** the 01:50 report runs
- **THEN** `inventory_YYYYMMDD.txt` is written in the extract directory, `end OK file=<file>` is logged and the exit code is `0`

### Requirement: Inventory report outcome
ID: SWHJ9-R-0658
Recovered from: BATCH-NBO-REQ-0009

GIVEN the inventory report query fails WHEN `PS_INVENTORY_REPORT` runs THEN the system SHALL log `FAILED` and exit with code `8`; otherwise it SHALL log `end OK file=<file>` and exit `0`.

#### Scenario: Inventory report outcome
ID: SWHJ9-R-0658.01
- **GIVEN** the inventory report query fails
- **WHEN** `PS_INVENTORY_REPORT` runs
- **THEN** `FAILED` is logged and the exit code is `8`

### Requirement: Low-stock item rows
ID: SWHJ9-R-0684
Recovered from: DBB-NBO-REQ-0009

The system SHALL, in the inventory report job, list supplier items whose `quantity` is below `:LOW_QTY` (the value of `PS_LOW_STOCK_QTY` from `conf/env.sh`) with item id, product id, the `en_US` description and quantity, ordered by quantity then item id, lowest first.

#### Scenario: Low-stock item rows
ID: SWHJ9-R-0684.01
- **GIVEN** `PS_LOW_STOCK_QTY` is `500` and items have quantities 100, 499 and 500
- **WHEN** the report runs
- **THEN** items with 100 and 499 are listed, lowest first, each with item id, product id, `en_US` description and quantity; the item with 500 is not listed

### Requirement: Inventory totals
ID: SWHJ9-R-0685
Recovered from: DBB-NBO-REQ-0010

The system SHALL, in the inventory report job, also output `items_tracked` (count of inventory rows) and `units_in_stock` (sum of `quantity`).

#### Scenario: Inventory totals
ID: SWHJ9-R-0685.01
- **GIVEN** inventory rows exist
- **WHEN** the report runs
- **THEN** `items_tracked` and `units_in_stock` are output

### Requirement: Inventory report schedule
ID: SWHJ9-R-0704
Recovered from: PSB-NBO-WF-0004

The system SHALL run the inventory report at `0150` every day after condition `PS_ORDER_EXTRACT-OK`, listing supplier items with stock below `500` units.

#### Scenario: Inventory report schedule
ID: SWHJ9-R-0704.01
- **GIVEN** `PS_ORDER_EXTRACT-OK` exists at 0150
- **WHEN** the scheduler considers the report
- **THEN** the report runs, listing items with stock below `500` units

### Requirement: Weekly order purge
ID: SWHJ9-R-3005
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-BUSINESS-RULE-0005

The system SHALL purge weekly on Sunday at 02:00, after the order extract, COMPLETED and DENIED orders older than `180` days (the configured retention days, cutoff at midnight that many days ago) together with their lines, supplier orders, contact information, addresses and payment cards, appending output to the order purge log. WHEN the purge fails THEN it logs `FAILED` and ends with code `8`; otherwise it logs `end OK` and ends with code `0`.

#### Scenario: Weekly order purge
ID: SWHJ9-R-3005.01
- **GIVEN** a `COMPLETED` order older than `180` days
- **WHEN** the Sunday 02:00 purge runs
- **THEN** the order and its dependent rows are deleted, output is appended to the purge log, `end OK` is logged and the exit code is `0`

### Requirement: Purge job outcome
ID: SWHJ9-R-0659
Recovered from: BATCH-NBO-REQ-0011

GIVEN the purge fails WHEN `PS_ORDER_PURGE` runs THEN the system SHALL log `FAILED` and exit with code `8`; otherwise it SHALL log `end OK` and exit `0`; the output SHALL be appended to `order_purge.log`.

#### Scenario: Purge job outcome
ID: SWHJ9-R-0659.01
- **GIVEN** the purge fails
- **WHEN** `PS_ORDER_PURGE` runs
- **THEN** `FAILED` is logged, the exit code is `8`, and output is appended to `order_purge.log`

### Requirement: Purge selection
ID: SWHJ9-R-3012
Recovered from: DBB-NBO-BR-0016

The system SHALL delete orders whose status is `COMPLETED` or `DENIED` and whose `po_date` is before `:CUTOFF_MS` (retention limit, 180 days per the comment), and SHALL run this only after the order extract.

#### Scenario: Purge selection
ID: SWHJ9-R-3012.01
- **GIVEN** orders: `COMPLETED` 200 days old, `DENIED` 200 days old, `PENDING` 200 days old, `COMPLETED` 10 days old
- **WHEN** the purge runs
- **THEN** only the two old `COMPLETED` and `DENIED` orders are deleted

### Requirement: Orders without contact info not purged
ID: SWHJ9-R-3013
Recovered from: DBB-NBO-BR-0017

GIVEN an order has no matching `contact_info` row, WHEN the purge selects orders, THEN that order SHALL NOT be selected for deletion.

#### Scenario: Orders without contact info not purged
ID: SWHJ9-R-3013.01
- **GIVEN** an old `COMPLETED` order with no matching `contact_info` row
- **WHEN** the purge selects orders
- **THEN** that order is not selected and is not deleted

### Requirement: Purge deletion order and atomicity
ID: SWHJ9-R-3014
Recovered from: DBB-NBO-BR-0018

The system SHALL, for each selected order, delete in this order its supplier line items, supplier order, order line items, order manager row, purchase order, contact info, address and credit card, and SHALL commit once at the end with auto-commit off so the purge is all or nothing.

#### Scenario: Purge deletion order and atomicity
ID: SWHJ9-R-3014.01
- **GIVEN** several orders are selected and a delete fails midway
- **WHEN** the purge runs
- **THEN** no deletion is committed, because commit happens once at the end

### Requirement: Shared contact rows still purged
ID: SWHJ9-R-3006
Recovered from: DBB-PRG-REQ-0003

WHEN a selected order's contact, address or credit card row is shared with another order, the purge SHALL still delete it, since the deletes are keyed only on ids of the selected orders.

#### Scenario: Shared contact rows still purged
ID: SWHJ9-R-3006.01
- **GIVEN** a selected order shares its address row with a retained order
- **WHEN** the purge runs
- **THEN** the shared address row is deleted along with the selected order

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

### Requirement: First load when catalog tables are missing
ID: SWHJ9-R-0662
Recovered from: BATCH-NIGHTLY-BATCH-OPERATIONS-BUSINESS-RULE-0007

GIVEN the catalog check output contains `does not exist`, WHEN the daily catalog check runs THEN the system SHALL log `catalog tables missing, requesting first load`, request the store's `Populate?forcefully=false` URL (a first load, not a forced reload), and re-run the integrity check; WHEN that request fails THEN it logs `FAILED: populate` and ends with code `8`.

#### Scenario: First load when catalog tables are missing
ID: SWHJ9-R-0662.01
- **GIVEN** the check output contains `does not exist`
- **WHEN** the daily catalog check runs
- **THEN** `catalog tables missing, requesting first load` is logged, `Populate?forcefully=false` is requested and the check re-runs; if the request fails, `FAILED: populate` is logged and the exit code is `8`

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

### Requirement: C3 list price below unit cost
ID: SWHJ9-R-3011
Recovered from: DBB-NBO-BR-0003

The system SHALL, in the catalog check job, report each item detail row whose `listprice` is below its `unitcost` as a row starting with `C3` with the item id and locale.

#### Scenario: C3 list price below unit cost
ID: SWHJ9-R-3011.01
- **GIVEN** an item detail row with `listprice` 5 and `unitcost` 8
- **WHEN** the catalog check runs
- **THEN** a `C3` row with the item id and locale is reported

### Requirement: C4 missing locale detail
ID: SWHJ9-R-0677
Recovered from: DBB-NBO-BR-0004

The system SHALL, in the catalog check job, report as `C4` each item and locale pair where the locale is one of its category's `category_details` locales and the item has no `item_details` row for that locale.

#### Scenario: C4 missing locale detail
ID: SWHJ9-R-0677.01
- **GIVEN** a category with locales `en_US` and `ja_JP` and an item with an `en_US` detail only
- **WHEN** the catalog check runs
- **THEN** a `C4` row for the item and `ja_JP` is reported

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

### Requirement: Catalog counts for log
ID: SWHJ9-R-0682
Recovered from: DBB-NBO-REQ-0007

The system SHALL, in the catalog check job, write for the log the total count of categories (`categories`) and of items (`items`).

#### Scenario: Catalog counts for log
ID: SWHJ9-R-0682.01
- **GIVEN** a catalog with categories and items
- **WHEN** the catalog check runs
- **THEN** the counts `categories` and `items` are written for the log

### Requirement: Catalog check failure mail
ID: SWHJ9-R-0673
Recovered from: CTM-BATCH-CAT-0002

WHEN `PS_CATALOG_CHECK` ends with `COMPSTAT=4`, the system SHALL send an urgent (`URGENCY="U"`) mail to `ps-catalog@example.invalid` with subject `Petstore catalog integrity check failed` and message `See /var/petstore/log/catalog_check.log`.

#### Scenario: Catalog check failure mail
ID: SWHJ9-R-0673.01
- **GIVEN** `PS_CATALOG_CHECK` ends with `COMPSTAT=4`
- **WHEN** the scheduler handles the end of the job
- **THEN** an urgent mail to `ps-catalog@example.invalid` is sent with subject `Petstore catalog integrity check failed` and message `See /var/petstore/log/catalog_check.log`

### Requirement: Catalog check schedule
ID: SWHJ9-R-0706
Recovered from: PSB-NBO-WF-0006

The system SHALL run the catalog integrity check at `0600` every day as a critical job, performing a first load when the catalog is empty; GIVEN the job ends with `COMPSTAT=4` THEN it SHALL mail `ps-catalog@example.invalid` urgently with subject `Petstore catalog integrity check failed` and message `See /var/petstore/log/catalog_check.log`.

#### Scenario: Catalog check schedule
ID: SWHJ9-R-0706.01
- **GIVEN** it is 0600
- **WHEN** the scheduler starts the check
- **THEN** it runs as a critical job; on `COMPSTAT=4` the urgent mail is sent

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

### Requirement: Health check schedule
ID: SWHJ9-R-2127
Recovered from: PSB-NBO-WF-0007

The system SHALL run the web module health check every `10` minutes (`INTERVAL=00010M`) from `0000` to `2359` every day, checking the storefront, OPC, supplier and admin web modules over HTTP; on failure (`NOTOK`) it SHALL mail `ps-ops@example.invalid` with subject `Petstore web module down` and message `See /var/petstore/log/batch.log`.

#### Scenario: Health check schedule
ID: SWHJ9-R-2127.01
- **GIVEN** any time between `0000` and `2359`
- **WHEN** 10 minutes pass since the last run
- **THEN** the health check runs again

### Requirement: Job chaining conditions
ID: SWHJ9-R-2128
Recovered from: PSB-NBO-WF-0008

The system SHALL chain the nightly jobs through conditions so that the order extract waits for `PS_DB_BACKUP-OK`, and the aging report, inventory report and purge each wait for `PS_ORDER_EXTRACT-OK`.

#### Scenario: Job chaining conditions
ID: SWHJ9-R-2128.01
- **GIVEN** the backup failed and `PS_DB_BACKUP-OK` is absent
- **WHEN** the order extract time arrives
- **THEN** the extract, and therefore the dependent reports and purge, do not start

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

### Requirement: Low stock threshold
ID: SWHJ9-R-2113
Recovered from: CONF-NIGHTLY-BATCH-REQ-0004

The system SHALL treat inventory as low when quantity reaches the threshold `500` (`PS_LOW_STOCK_QTY=500`, `batch.inventory.lowStockQty=500`).

#### Scenario: Low stock threshold
ID: SWHJ9-R-2113.01
- **GIVEN** no override is set
- **WHEN** the inventory report runs
- **THEN** `500` is the threshold used

### Requirement: Batch directories
ID: SWHJ9-R-0668
Recovered from: CONF-NIGHTLY-BATCH-REQ-0005

The system SHALL by default write batch logs to `/var/petstore/log`, backups to `/var/petstore/backup`, extracts to `/var/petstore/extract` and temporary files to `/var/petstore/tmp`, each overridable through `PS_LOG_DIR`, `PS_BACKUP_DIR`, `PS_EXTRACT_DIR` and `PS_TMP_DIR`.

#### Scenario: Batch directories
ID: SWHJ9-R-0668.01
- **GIVEN** `PS_EXTRACT_DIR` is set to another path
- **WHEN** an extract is written
- **THEN** it is written to that path; with no override it goes to `/var/petstore/extract`

### Requirement: Batch log line format
ID: SWHJ9-R-0669
Recovered from: CONF-NIGHTLY-BATCH-REQ-0006

The system SHALL log each batch job message as one line of the form `<yyyy-MM-dd HH:mm:ss> [<job>] <message>`, written to standard output and appended to `batch.log` in the log directory.

#### Scenario: Batch log line format
ID: SWHJ9-R-0669.01
- **GIVEN** a job logs a message
- **WHEN** the line is written
- **THEN** it has the form `<yyyy-MM-dd HH:mm:ss> [<job>] <message>`, on standard output and appended to `batch.log`

### Requirement: SQL script error detection
ID: SWHJ9-R-0670
Recovered from: CONF-NIGHTLY-BATCH-REQ-0007

GIVEN a SQL script run against the store database WHEN the database tool prints a line beginning `ERROR` THEN the system SHALL echo the output and report failure; otherwise it SHALL report success.

#### Scenario: SQL script error detection
ID: SWHJ9-R-0670.01
- **GIVEN** the database tool prints a line beginning `ERROR`
- **WHEN** a SQL script runs
- **THEN** the output is echoed and failure is reported

### Requirement: Day cutoff and placeholder substitution
ID: SWHJ9-R-0671
Recovered from: CONF-NIGHTLY-BATCH-REQ-0008

The system SHALL compute a day cutoff as epoch milliseconds of local midnight N days ago, and SHALL substitute `:NAME` placeholders in a SQL file with supplied `NAME=value` pairs before running it.

#### Scenario: Day cutoff and placeholder substitution
ID: SWHJ9-R-0671.01
- **GIVEN** a SQL file with `:LOW_QTY` and the pair `LOW_QTY=500`
- **WHEN** the file is prepared
- **THEN** `:LOW_QTY` is replaced by `500`; a cutoff of N days is the epoch milliseconds of local midnight N days ago

### Requirement: Module and database addresses
ID: SWHJ9-R-3007
Recovered from: CONF-NIGHTLY-BATCH-REQ-0009

The system SHALL let batch scripts reach the storefront, order processing, supplier and admin applications by default at `http://psl-app01:8000/petstore`, `http://psl-app01:8000/opc`, `http://psl-app01:8000/supplier` and `http://psl-app01:8000/admin`, overridable through `PS_STORE_URL`, `PS_OPC_URL`, `PS_SUPPLIER_URL` and `PS_ADMIN_URL`, and the database at `localhost:1527` (network mode).

#### Scenario: Module and database addresses
ID: SWHJ9-R-3007.01
- **GIVEN** no override is set
- **WHEN** a batch script contacts the storefront
- **THEN** it uses `http://psl-app01:8000/petstore`

### Requirement: Populate page redirect
ID: SWHJ9-R-0693
Recovered from: LDG-L0-37-006

The system SHALL, WHEN the populating page loads, refresh after `0` seconds to `Populate` with success_page `//supplier/populating.jsp%3fforcefully%3d` followed by the forcefully parameter, and forcefully set to the forcefully parameter. GIVEN the parameter is missing, the system SHALL render it as the text `null`.

#### Scenario: Populate page redirect
ID: SWHJ9-R-0693.01
- **GIVEN** the populating page is loaded with `forcefully=false`
- **WHEN** the page loads
- **THEN** it refreshes after `0` seconds to `Populate` with the forcefully parameter set and success_page ending `forcefully%3d` followed by `false`; with the parameter missing the text `null` is used

### Requirement: Mapping file element names
ID: SWHJ9-R-2122
Recovered from: LDG-L1-15-001

The system SHALL recognise these XML element and attribute names in mapping files: `url-mapping`, `event-mapping`, `exception-mapping`, `url`, `language`, `template`, `result`, `screen`, `isAction`, `requiresSignin`, `useFlowHandler`, `class`, `web-action-class`, `ejb-action-class`, `event-class`, `handler-result`, `flow-handler`, `exception-class`, `default-screen`.

#### Scenario: Mapping file element names
ID: SWHJ9-R-2122.01
- **GIVEN** a mapping file using these names
- **WHEN** it is loaded
- **THEN** each name is recognised

### Requirement: Mapping file additional names
ID: SWHJ9-R-2123
Recovered from: LDG-L1-15-002

The system SHALL additionally recognise these names: `key`, `value`, `direct`, `screen`, `screen-name`, `parameter`.

#### Scenario: Mapping file additional names
ID: SWHJ9-R-2123.01
- **GIVEN** a mapping file using these names
- **WHEN** it is loaded
- **THEN** each name is recognised

### Requirement: Mapping document loading
ID: SWHJ9-R-0694
Recovered from: LDG-L1-15-003

The system SHALL, GIVEN a location that is a valid URL with parsable XML, open the URL, parse the XML, normalise the root element and return it. WHEN any exception occurs during load, THEN the system SHALL write to standard error, for a parse error `URLMappingsXmlDAO ** Parsing error, line N, uri X` followed by `URLMappingsXmlDAO error: <message`, and for other exceptions `URLMappingsXmlDAO error: ` plus the exception, and SHALL return null.

#### Scenario: Mapping document loading
ID: SWHJ9-R-0694.01
- **GIVEN** a location with unparsable XML
- **WHEN** the document is loaded
- **THEN** the parsing error lines are written to standard error and null is returned

### Requirement: Screen flow data
ID: SWHJ9-R-0695
Recovered from: LDG-L1-15-004

The system SHALL build screen flow data from the exception mappings and the `default-screen` tag value. GIVEN a null root, THEN a NullPointerException SHALL occur when reading exception mappings.

#### Scenario: Screen flow data
ID: SWHJ9-R-0695.01
- **GIVEN** a mapping file with exception mappings and a `default-screen`
- **WHEN** screen flow data is built
- **THEN** it contains the exception mappings and the default screen; with a null root a NullPointerException occurs

### Requirement: Request mappings loading
ID: SWHJ9-R-0696
Recovered from: LDG-L1-15-005

The system SHALL load the document at the location and return its request mappings. GIVEN no loadable document (null root), WHEN request, event or exception mappings are read, THEN the system SHALL throw a NullPointerException because the null result is not checked.

#### Scenario: Request mappings loading
ID: SWHJ9-R-0696.01
- **GIVEN** no loadable document
- **WHEN** request mappings are read
- **THEN** a NullPointerException is thrown

### Requirement: Exception mappings loading
ID: SWHJ9-R-2124
Recovered from: LDG-L1-15-006

The system SHALL load the document at the location and return its exception mappings.

#### Scenario: Exception mappings loading
ID: SWHJ9-R-2124.01
- **GIVEN** a loadable mapping document
- **WHEN** exception mappings are read
- **THEN** they are returned

### Requirement: Event mappings loading
ID: SWHJ9-R-2125
Recovered from: LDG-L1-15-007

The system SHALL load the document at the location and return its event mappings.

#### Scenario: Event mappings loading
ID: SWHJ9-R-2125.01
- **GIVEN** a loadable mapping document
- **WHEN** event mappings are read
- **THEN** they are returned

### Requirement: Sub-tag attribute lookup
ID: SWHJ9-R-0697
Recovered from: LDG-L1-15-008

The system SHALL, WHEN the first tagName element has a direct child element named subTagName, return the given attribute of that child, or an empty string if the attribute is absent; otherwise it SHALL return an empty string.

#### Scenario: Sub-tag attribute lookup
ID: SWHJ9-R-0697.01
- **GIVEN** the first tagName element has no child named subTagName
- **WHEN** the attribute is looked up
- **THEN** an empty string is returned

### Requirement: Exception mapping reading
ID: SWHJ9-R-2126
Recovered from: LDG-L1-15-009

The system SHALL, for each `exception-mapping` element, map the `exception-class` attribute to the `screen` attribute; a later duplicate SHALL overwrite an earlier one.

#### Scenario: Exception mapping reading
ID: SWHJ9-R-2126.01
- **GIVEN** two `exception-mapping` elements with the same `exception-class`
- **WHEN** they are read
- **THEN** the later screen replaces the earlier one

### Requirement: Event mapping reading
ID: SWHJ9-R-0698
Recovered from: LDG-L1-15-010

The system SHALL, WHEN the `event-class` sub-tag value is non-null and non-empty, add an event mapping keyed by event class holding the `ejb-action-class`; otherwise it SHALL skip the entry. GIVEN duplicate `event-class` entries, THEN the later entry SHALL silently overwrite the earlier.

#### Scenario: Event mapping reading
ID: SWHJ9-R-0698.01
- **GIVEN** an entry with an empty `event-class`
- **WHEN** event mappings are read
- **THEN** the entry is skipped

### Requirement: URL mapping reading
ID: SWHJ9-R-0699
Recovered from: LDG-L1-15-011

The system SHALL, WHEN the `web-action-class` sub-tag value is non-null, set isAction to true; the `isAction` attribute is read but never used; `url` and `screen` are read from attributes (empty string if absent). WHEN the `useFlowHandler` attribute equals `true`, the system SHALL enable the flow handler and read the flow-handler details; otherwise it SHALL disable it. GIVEN flow-handler children, THEN the first one's `class` attribute SHALL be the flow handler; WHEN more than one exists, the system SHALL write `Non fatal error: There can be only one <flow-handler definition in a <url-mapping>` to stderr and continue processing.

#### Scenario: URL mapping reading
ID: SWHJ9-R-0699.01
- **GIVEN** a url-mapping with two flow-handler children and `useFlowHandler` `true`
- **WHEN** it is read
- **THEN** the first one's `class` is the flow handler and the non-fatal error message is written to stderr

### Requirement: Duplicate definitions in mapping file
ID: SWHJ9-R-0700
Recovered from: LDG-L1-15-012

GIVEN a duplicate result key, THEN the system SHALL log `*** Non Fatal errror: Screen <url <flow-handler> key "<key>" defined more than one time`, keep the first and ignore the duplicate; the result map SHALL be created only when results exist, otherwise resultMappings stays null. WHEN a url is already in the map, the system SHALL log `*** Non Fatal errror: Screen <url> defined more than once in screen definitions file` and keep the first. The `requiresSignin` attribute is declared but never read, so mappings SHALL NOT get a sign-in requirement from this loader.

#### Scenario: Duplicate definitions in mapping file
ID: SWHJ9-R-0700.01
- **GIVEN** a url defined twice
- **WHEN** the file is read
- **THEN** the message `*** Non Fatal errror: Screen <url> defined more than once in screen definitions file` is logged and the first is kept

### Requirement: URL mapping from URL and screen
ID: SWHJ9-R-2115
Recovered from: LDG-L0-102-001

The system SHALL, WHEN a URL mapping is created from a URL and a screen only, store the URL and the screen, and treat the mapping as not an action, as not using a flow handler, and as having no result mappings.

#### Scenario: URL mapping from URL and screen
ID: SWHJ9-R-2115.01
- **GIVEN** a URL and a screen
- **WHEN** a mapping is created
- **THEN** isAction and useFlowHandler are false and there are no result mappings

### Requirement: Full URL mapping
ID: SWHJ9-R-0687
Recovered from: LDG-L0-102-002

The system SHALL, WHEN a URL mapping is created in full, store the url, screen, isAction, useFlowHandler, webActionClass, flowHandler and resultMappings, and leave ejbActionClass not set, remaining `null`.

#### Scenario: Full URL mapping
ID: SWHJ9-R-0687.01
- **GIVEN** all seven values
- **WHEN** a mapping is created in full
- **THEN** all are stored and ejbActionClass is `null`

### Requirement: Result mapping lookup
ID: SWHJ9-R-0688
Recovered from: LDG-L0-102-003

The system SHALL return the screen mapped to a key when result mappings are present. GIVEN result mappings are `null` THEN the system SHALL return `null`. GIVEN the key is not in the result mappings THEN the system SHALL return `null`.

#### Scenario: Result mapping lookup
ID: SWHJ9-R-0688.01
- **GIVEN** result mappings are `null`
- **WHEN** a screen is requested for a key
- **THEN** `null` is returned

### Requirement: URL mapping text form
ID: SWHJ9-R-2116
Recovered from: LDG-L0-102-004

The system SHALL render a URL mapping as text beginning `[URLMapping: url=`, followed by `, isAction=`, `, useFlowHandler=`, `, webActionClass=`, `, ejbActionClass=`, `, flowHandler=`, `, resultMappings=`, and ending with `]`.

#### Scenario: URL mapping text form
ID: SWHJ9-R-2116.01
- **GIVEN** a URL mapping
- **WHEN** it is rendered as text
- **THEN** the text begins `[URLMapping: url=`, lists the fields in that order and ends with `]`

### Requirement: Sub-tag value from a node
ID: SWHJ9-R-2117
Recovered from: LDG-L0-102-005

The system SHALL, GIVEN a non-null node, scan its children for the first one named with the sub-tag name whose first child has a non-null value, and return that value; otherwise the system SHALL return the empty string ``. GIVEN the node is null THEN the system SHALL return the empty string ``. GIVEN a matching child has no first child THEN the lookup SHALL fail with a null pointer error.

#### Scenario: Sub-tag value from a node
ID: SWHJ9-R-2117.01
- **GIVEN** the node is null
- **WHEN** the value is looked up
- **THEN** the empty string is returned

### Requirement: Sub-tag value by tag name
ID: SWHJ9-R-2118
Recovered from: LDG-L0-102-006

The system SHALL, for each element named with the tag name, scan its children named with the sub-tag name and return the first non-null value of the sub-tag's first child; otherwise the system SHALL return the empty string ``. GIVEN a matching child is empty THEN the lookup SHALL fail with a null pointer error.

#### Scenario: Sub-tag value by tag name
ID: SWHJ9-R-2118.01
- **GIVEN** no matching child has a value
- **WHEN** the value is looked up
- **THEN** the empty string is returned

### Requirement: First element value
ID: SWHJ9-R-2119
Recovered from: LDG-L0-102-007

The system SHALL, for each element named with the tag name whose first child exists with a non-null value, return the first such value; otherwise the system SHALL return the empty string ``.

#### Scenario: First element value
ID: SWHJ9-R-2119.01
- **GIVEN** no element has a first child value
- **WHEN** the value is looked up
- **THEN** the empty string is returned

### Requirement: Action exception
ID: SWHJ9-R-0689
Recovered from: LDG-L0-102-008

The system SHALL provide a checked action exception with a no-argument form and a message form, whose documentation describes flow handler errors (copied comment) rather than action processing.

#### Scenario: Action exception
ID: SWHJ9-R-0689.01
- **GIVEN** an action fails
- **WHEN** the exception is raised
- **THEN** it may carry no message or a message

### Requirement: HTML action default processing
ID: SWHJ9-R-2120
Recovered from: LDG-L0-102-009

The system SHALL do nothing in the default start and end processing of an HTML action.

#### Scenario: HTML action default processing
ID: SWHJ9-R-2120.01
- **GIVEN** an HTML action with no override
- **WHEN** start and end processing run
- **THEN** nothing happens

### Requirement: Flow handler exception
ID: SWHJ9-R-0690
Recovered from: LDG-L0-102-010

The system SHALL signal errors in flow handler processing with a checked exception that carries an optional message.

#### Scenario: Flow handler exception
ID: SWHJ9-R-0690.01
- **GIVEN** flow handler processing fails
- **WHEN** the error is signalled
- **THEN** a checked exception with an optional message is raised

### Requirement: HTML action servlet context
ID: SWHJ9-R-0691
Recovered from: LDG-L0-102-011

The system SHALL, WHEN the servlet context is set on an HTML action, store it for use by subclasses.

#### Scenario: HTML action servlet context
ID: SWHJ9-R-0691.01
- **GIVEN** an HTML action
- **WHEN** the servlet context is set
- **THEN** it is stored for subclasses

### Requirement: Two-argument URL mapping
ID: SWHJ9-R-0692
Recovered from: LDG-L0-102-012

The system SHALL, WHEN a mapping is created by the two-argument constructor, set isAction and useFlowHandler to `false`, and flowHandler, webActionClass, ejbActionClass and resultMappings to `null`.

#### Scenario: Two-argument URL mapping
ID: SWHJ9-R-0692.01
- **GIVEN** the two-argument constructor
- **WHEN** a mapping is created
- **THEN** isAction and useFlowHandler are `false` and the other four are `null`

### Requirement: Populating page display
ID: SWHJ9-R-2121
Recovered from: LDG-L0-37-007

The populating page SHALL show the title and header `Java™ Pet Store Demo 1.3.2`, a link labelled `Java BluePrints for the Enterprise` to `http://java.sun.com/j2ee/blueprints/`, and a red message `Please wait while the Java Pet Store Application is being populated...`.

#### Scenario: Populating page display
ID: SWHJ9-R-2121.01
- **GIVEN** the catalog is being populated
- **WHEN** the populating page is displayed
- **THEN** the title and header read `Java™ Pet Store Demo 1.3.2`, the link `Java BluePrints for the Enterprise` points to `http://java.sun.com/j2ee/blueprints/`, and the red message `Please wait while the Java Pet Store Application is being populated...` is shown
