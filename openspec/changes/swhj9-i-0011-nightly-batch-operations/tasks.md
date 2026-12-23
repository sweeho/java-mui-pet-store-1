## 1. Job scripts and shared configuration

- [ ] 1.1 Implement configuration values and defaults (retention 180, keep days 7, stuck hours 24, low stock 500, directories, module URLs)
- [ ] 1.2 Implement batch log line format and batch.log appending
- [ ] 1.3 Implement SQL error detection, day cutoff and placeholder substitution

## 2. Backup and extract

- [ ] 2.1 Implement daily 01:00 online backup with dated folder, replacement and pruning
- [ ] 2.2 Implement backup exit codes and failure mail
- [ ] 2.3 Implement daily 01:30 order extract with yesterday window, CSV format and trailer line
- [ ] 2.4 Implement extract exit codes and failure mail

## 3. Reports

- [ ] 3.1 Implement order aging report (STUCK rows, MISMATCH rows, status counts, exit 4 and 8)
- [ ] 3.2 Implement aging report warning mail
- [ ] 3.3 Implement inventory report (low-stock rows, totals, exit 8)

## 4. Purge

- [ ] 4.1 Implement weekly Sunday 02:00 purge selection of COMPLETED and DENIED orders older than retention
- [ ] 4.2 Implement ordered deletes in one all-or-nothing transaction
- [ ] 4.3 Implement purge log appending and exit codes

## 5. Catalog check and health check

- [ ] 5.1 Implement catalog checks C1 to C5 and counts
- [ ] 5.2 Implement first-load request when catalog tables are missing
- [ ] 5.3 Implement catalog check exit codes and urgent mail
- [ ] 5.4 Implement 10-minute web module health check with 20 second limit
- [ ] 5.5 Implement health check failure mail

## 6. Scheduling

- [ ] 6.1 Define job schedules and rerun limits
- [ ] 6.2 Define job-chaining conditions between backup, extract, reports and purge

## 7. Populating page and mapping loader

- [ ] 7.1 Build the populating page and its refresh to Populate
- [ ] 7.2 Implement the mapping file loader, its error messages and duplicate handling
- [ ] 7.3 Implement URL mapping, result lookup and text form
