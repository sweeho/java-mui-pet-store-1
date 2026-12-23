## Why

The legacy Java Pet Store customer, account and sign-on behaviour must be recovered as a verifiable specification so the rebuild can match it. This change records 314 extracted records of the capability `customer-account-signon`, including 73 user-facing screens.

## What Changes

- Adds one requirement per extracted record in `specs/customer-account-signon/spec.md`, each with a GIVEN/WHEN/THEN scenario.
- Covers: sign-on and sign-off, sign-on session handling, customer and account creation and update, profile preferences, the customer, account, profile and sign-on data model, role and transaction rules of the account beans, and the Pet Store, Japanese and Chinese customer screens plus the WAF screen set.
- Three records (account and customer entities, user profile) carry approved requirement keys.

## Impact

- New capability `customer-account-signon`; no existing spec is modified.
- Source: `legacy-source/` customer, signon and web-application-framework modules, deployment descriptors, screen definitions and the DDL.
