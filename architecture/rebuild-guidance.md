# Rebuild guidance: Java Pet Store 1.3.2

Read this with the capability delta specs in `openspec/changes/sx-*/specs/`. Where `api/openapi.yaml`, `architecture/erd.mermaid` or `architecture/schema.sql` disagree with a delta spec, the delta spec wins: those three describe the legacy system and are not a design.

## Build order
Follow `build/manifest.yaml`: data-model, customer-account-signon, catalog-browsing, shopping-cart, checkout-and-payment, order-processing, then notifications, supplier-fulfilment and order-administration, and nightly-batch-operations last.

## What the legacy system is
Four J2EE web and EJB applications (storefront, order processing centre, supplier, admin) over shared components, an in-house web framework (WAF) and shell batch jobs. Locales en_US, ja_JP and zh_CN run through screens, messages and mail notices. Order flow between applications is JMS messaging with XML documents, not HTTP.

## Decisions the rebuild must make, not copy
- Framework internals (WAF tags, JNDI names, EJB transaction attributes, descriptor wiring) are recorded as requirements for review; most are not business rules. Drop them unless a reviewer keeps them.
- Vendored JSTL tag-library records should be rejected.
- Passwords and card numbers are plain text in the legacy schema. Do not reproduce that.
- The admin XML endpoint `ApplRequestProcessor` has no access constraint; decide the intended rule.

## Rules worth keeping exactly
Auto-approval limits (en_US 500, ja_JP 50000), cart quantity rules (0 or less removes), page size default 2, inventory never below 0, the order status set, mail subjects and the three mail switches defaulting to false, batch retention (180 days purge, 7 days backup, 24 hours stuck order).

## Known legacy defects to decide on
Status `SHIPPED_PART` is named in code but rejected by the table check; the locale parser fails on two or more underscores; the purge deletes shared contact rows; inventory reductions are not checked against stock; the supplier servlet shares a request flag across threads.

## Gaps
Batch scripts under `legacy-source/batch` and Control-M definitions were read for the nightly capability; Quartz and Spring Batch files do not exist in this tree. The order-processing capability has no screens, so its user interface is unspecified.
