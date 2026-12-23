## Legacy implementation notes

- Jobs are shell scripts under `legacy-source/batch/` (`ps_db_backup.sh`, `ps_order_extract.sh` and siblings) sourcing `conf/env.sh`; SQL lives in `db/batch` scripts run through a `ps_ij` wrapper against Derby (network mode, `localhost:1527`).
- Scheduling is by Control-M definitions (`scheduler/control-m`): conditions `PS_DB_BACKUP-OK` and `PS_ORDER_EXTRACT-OK` chain the jobs; `COMPSTAT=4` triggers the warning mails.
- The 7-day backup retention is stated in a script header comment; the real value comes from `env.sh`.
- Purge: deletes are keyed on ids of selected orders, so shared contact, address or card rows are deleted too. Orders without a `contact_info` row are never selected (inner join effect). Commit happens once at the end, auto-commit off.
- Populating page: a JSP in the supplier application writes a meta refresh to `Populate`; its meta tag is malformed (not closed) and a missing parameter renders as `null`.
- URL-mapping XML loader and HTML action classes (LDG records) are WAF framework code. Notable quirks: `isAction` and `requiresSignin` attributes are read or declared but unused; a null root causes NullPointerException; duplicate keys are logged as `Non Fatal errror` (sic) and the first wins. Their link to this capability is by extraction assignment, and reachability from the batch jobs was not established.
- Error handling in mapping lookup: a matching empty child causes a null pointer error.

## Target design

### Components
- Seven scheduled jobs covering backup, order extract, reports, purge and health and catalog checks; the exact list of seven comes from the spec.
- Chaining: the order extract runs only after the backup succeeds.
- Failure handling: exit codes, log messages and warning or failure mails.
- Retention rules: purge orders older than 180 days; keep backups 7 days; list orders pending more than 24 hours.

### Data
- Reads and deletes orders and their contact, address and card rows; writes extract files and backups. The purge must not delete shared rows still in use, which the legacy purge does (manifest risk).
- Open: the full schedule of each job; the PRD fixes only the retention values.

### Interfaces
- Jobs, not endpoints. Out: order extract for Finance, backups, mail on failure. Metrics at `/actuator/prometheus`; job health in readiness.
- Open: whether jobs run inside the backend or as separate processes; replacing the scheduler product is out of scope.

### Stack choices
- Spring Framework 7.1.1 scheduling; Spring Data JPA 4.2.1; Spring Boot Actuator 4.2.1 and Micrometer 1.18.1; Logback 1.6.8 JSON logs.
- Database backup mechanism: open (SQL Server 2022 tooling).
