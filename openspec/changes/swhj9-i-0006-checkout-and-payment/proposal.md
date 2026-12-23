## Why

The legacy Pet Store takes an order through billing, shipping and credit card entry, validates the contact data, places the purchase order and shows a completion or error page in three locales. This change records that behaviour from 173 extraction records so the rebuild can match it.

## What Changes

- Captures the checkout screens (28), the order workflow and its sign-in rules, the contact, address and credit card documents and entities, and the purchase order table as requirements.
- Captures the transaction rule of each credit card and contact info operation as a requirement of its own.
- No target design is proposed here.

## Impact

- Capability: checkout-and-payment.
- Source: components creditcard, contactinfo, address; the WAF; the petstore application; the DDL.
