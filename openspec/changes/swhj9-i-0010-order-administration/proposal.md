## Why

The legacy Java Pet Store admin application lets an administrator review orders, approve or deny pending orders and view sales charts. This change records its behaviour (293 extracted records) so it can be rebuilt and verified.

## What Changes

- Documents the admin web entry (landing page, request processor, JNLP launch), the order-processing admin facade and its XML request/response protocol.
- Documents the Swing admin client: orders view, approval panel (Approve, Deny, Commit), sales pie and bar charts, refresh, about dialog, localisation.
- Includes 37 screen requirements and the supporting client, protocol and deployment behaviour.

## Impact

- New capability `order-administration`; no existing spec is modified.
