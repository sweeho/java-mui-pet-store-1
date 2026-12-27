# Pet Store Modernisation to Java MUI

_PRD v17 · approved 2026-12-27 · by sweeho@gmail.com. Published from the Design Workbench — edit it there, not here._

## Summary

Pet Store Modernisation to Java MUI replaces the Java Pet Store 1.3.2 demonstration application with a Java Spring Boot backend and a React and MUI frontend. The replacement keeps the behaviour recorded in the approved specification: a localised pet catalog (English, Japanese, Chinese), a shopping cart, account sign-on, checkout, order approval, supplier fulfilment, customer mail, order administration and nightly batch jobs. It starts from one shared site shell with a landing page and global navigation.

## Context

The legacy application is a reference e-commerce system made of a storefront, an order processing centre, a supplier application, an administration client and scheduled batch jobs. Its behaviour has been extracted, reviewed and approved as eleven capability specifications on this initiative. No documents were uploaded, so the approved specification is the only source of behaviour. Several specification records describe framework plumbing (tag libraries, loaders, Swing drawing code) rather than product behaviour; the manifest already marks vendored tag-library behaviour as out of scope for the data model and catalog capabilities.

## Goals

- Reproduce the storefront journey: browse categories, products and items, search by keyword, view pages in the shopper's locale, fill a cart and place an order.
- Reproduce account handling: create an account, sign on and off, update account and profile, with a 15 minute inactivity timeout for storefront sessions and an administrator role for the admin and supplier tools.
- Reproduce order handling: auto-approval by locale and total (below 500 for en_US, below 50000 for ja_JP), order status of PENDING, APPROVED, DENIED or COMPLETED, forwarding to the supplier, and completion on invoice.
- Reproduce supplier fulfilment: record received orders, ship against inventory, publish an invoice, and let an administrator update stock.
- Reproduce customer mail for confirmation, approval, partial shipment and completion, each switchable off.
- Reproduce order administration: list orders, approve or deny pending ones, show sales pie and bar charts.
- Reproduce the nightly batch jobs: backup, order extract, reports, purge (180 day retention), health and catalog checks.
- Store the schema constraints and seed data (categories, products, items, users, customers in three locales) from one definition.
- Give every capability one shared shell: landing page, global navigation, header, footer, and shared empty, error and loading frames.

## Non-goals

- Real payment authorisation, which the legacy application does not perform.
- Migrating production data from Cloudscape or Oracle.
- Vendored JSTL tag-library behaviour and the Web Application Framework demonstration pages.
- Cart persistence beyond the session.
- SMS or other notification channels.
- Replacing the batch scheduler product.

## Users

- Shopper: browses, searches, fills a cart, may be anonymous until checkout.
- Customer: a signed-in shopper with an account, profile, language and favourite category, who places orders and receives mail.
- Administrator: reviews, approves and denies orders, views sales charts, and holds the role needed for the admin and supplier tools.
- Supplier administrator: a user with the same administrator role, who views and updates inventory in the supplier application. The product has no other staff role.
- Operator: runs and monitors the nightly jobs, switches mail types on or off, loads seed data.
- Finance: receives the nightly order extract.

## User journeys

1. Shopper finds and buys a pet: Landing page, Category list, Product list, Item page, Cart, Sign-on, Billing and shipping information, Credit card information, Order completed.
2. Shopper searches: Landing page, Search results, Item page, Cart.
3. New customer creates an account: Landing page, Sign-on, Create account, Account information, with Duplicate account as the error path.
4. Customer changes preferences: Sign-on, Account information, Update account and profile.
5. Checkout with an empty cart or missing data: Cart, Order error, or Missing address data.
6. Administrator reviews orders: Admin entry, Orders view, Process pending orders, Sales charts.
7. Supplier administrator updates stock: Supplier entry, Supplier home, Inventory view, Inventory updated.
8. Operator loads seed data: Populating page, Landing page.

## Capability map

- site-shell: the landing page, global navigation, shared layout, and shared empty, error and loading frames.
- data-model: the relational schema, status value sets, constraints and seed data in three locales.
- customer-account-signon: sign-on, sign-off, account and profile creation and update, administrator role.
- catalog-browsing: category, product and item pages, paged lists, keyword search and locale switching.
- shopping-cart: add, update, remove and empty actions with totals in three locales.
- checkout-and-payment: billing, shipping and card entry, validation, order placement and confirmation.
- order-processing: purchase order intake, auto-approval, order status, supplier order creation and invoice handling.
- notifications: locale-specific order mail and the three on and off switches.
- supplier-fulfilment: supplier order receipt, shipping against inventory, invoice publication and inventory pages.
- order-administration: the admin entry, order list, approve and deny actions and sales charts.
- nightly-batch-operations: the seven scheduled jobs with chaining, exit codes, logs and failure mail.

## Screens

- Landing page
- Category, product and item pages, and search results
- Cart (empty and filled states, en_US, ja_JP, zh_CN)
- Sign-on and sign-on error
- Create account and update account and profile
- Duplicate account error
- Billing, shipping and credit card information (three locales)
- Missing address data, order error (empty cart) and order completed
- Admin entry, orders view, pending order approval, sales pie and bar charts
- Supplier entry, supplier home, inventory view and inventory updated
- Populating page
- Order notice mails: approval, completed, partial shipment (default, ja_JP, zh_CN)

## Constraints and assumptions

- Storefront sessions expire after 15 minutes without activity, and administrator and supplier sessions after 54 minutes.
- Storefront lists show 2 entries per page by default, with a zero-based start.
- Sidebar and category pages are cached for 300000 ms.
- Inventory quantity may not go below 0, and quantity shipped may not exceed quantity.
- Mail switches SendConfirmationMail, SendApprovalMail and SendCompletedOrderMail default to false.
- Backups are kept 7 days and completed or denied orders that have contact information are purged after 180 days.
- Supported locales are en_US, ja_JP and zh_CN.
- Customers and staff sign in with a local account by default. The store keeps only a salted one-way hash of the password. Microsoft Entra ID, through OpenID Connect, is an option a deployment turns on in its settings. Local sign-in stays available as the fallback.
- Card numbers are kept only as a protected token and the last four digits, and are shown only masked.

## Open questions

- The manifest lists ten capabilities. This PRD adds site-shell, which the manifest lacks, because the initiative's bootstrap change specifies it. Its manifest dependency order is otherwise kept as listed.
- The manifest names change directories `openspec/changes/sx-*`; they do not exist on this branch. The specifications used here are under `openspec/changes/swhj9-i-*`.
- The site-shell proposal lists navigation entries for nine areas and omits order-processing, which has no screens. Should it have an entry?
- Page size 2 is a repeated default in the catalog; whether it is intended is open. This PRD states it as current behaviour.
- Decided: there is no SHIPPED_PART status. A partly shipped order keeps its status, and its shipped lines are recorded.
- Decided: the administration client becomes web pages, as in the approved screens.
- The admin XML endpoint has no security constraint in the legacy application; the rebuild is assumed to restrict it to the administrator role.
- Decided: a reduction larger than the quantity on hand is refused and the stock stays unchanged.
- No documents were provided, so no divergence between documents and specification was found.

## Sources

Listed in `design/prd/sources.yaml`: the approved capability specifications under `openspec/changes/swhj9-i-*/specs/` and `build/manifest.yaml`.
