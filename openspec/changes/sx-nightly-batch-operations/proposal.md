## Why

The legacy Pet Store runs a set of unattended nightly and periodic batch jobs (backup, Finance order extract, order aging report, inventory report, weekly purge, catalog integrity check, web health check). This change records their behaviour so the rebuild reproduces it.

## What Changes

- Specifies the seven jobs, their schedules, job-chaining conditions, exit codes, log messages and failure mails.
- Specifies the batch configuration values and defaults.
- Specifies the populating page and the mapping-file loader behaviour that were extracted under this capability.

## Impact

- Affected capability: `nightly-batch-operations` (83 requirements, 1 of them a screen).
