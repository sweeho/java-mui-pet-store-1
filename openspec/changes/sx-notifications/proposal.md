## Why

Recover the legacy Java Pet Store notification behaviour: mail composition from XSL notices, queue-driven mail handlers (invoice, order approval, completed order), the async sender and the mailer bean that sends the mail.

## What Changes

- Specifies 126 recovered requirements for the notifications capability, including 6 notice screens (order approval, order completed, partial shipment, each in default and `ja_JP`/`zh_CN` variants).
- Settings `SendConfirmationMail`, `SendApprovalMail` and `SendCompletedOrderMail` default to false, so no mail is sent unless enabled.

## Impact

- Mail subjects: `Java Pet Store Order Status: `, `Java Pet Store Order Shipped: `, `Java Pet Store Order COMPLETED: ` plus the order id.
