## Legacy implementation notes

- Jobs are shell scripts under `legacy-source/batch/` (`ps_db_backup.sh`, `ps_order_extract.sh` and siblings) sourcing `conf/env.sh`; SQL lives in `db/batch` scripts run through a `ps_ij` wrapper against Derby (network mode, `localhost:1527`).
- Scheduling is by Control-M definitions (`scheduler/control-m`): conditions `PS_DB_BACKUP-OK` and `PS_ORDER_EXTRACT-OK` chain the jobs; `COMPSTAT=4` triggers the warning mails.
- The 7-day backup retention is stated in a script header comment; the real value comes from `env.sh`.
- Purge: deletes are keyed on ids of selected orders, so shared contact, address or card rows are deleted too. Orders without a `contact_info` row are never selected (inner join effect). Commit happens once at the end, auto-commit off.
- Populating page: a JSP in the supplier application writes a meta refresh to `Populate`; its meta tag is malformed (not closed) and a missing parameter renders as `null`.
- URL-mapping XML loader and HTML action classes (LDG records) are WAF framework code. Notable quirks: `isAction` and `requiresSignin` attributes are read or declared but unused; a null root causes NullPointerException; duplicate keys are logged as `Non Fatal errror` (sic) and the first wins. Their link to this capability is by extraction assignment, and reachability from the batch jobs was not established.
- Error handling in mapping lookup: a matching empty child causes a null pointer error.
