## Why

The order-processing capability of the legacy Pet Store order processing centre (OPC) has to be specified before it is rebuilt. It covers the purchase order, invoice and order approval message flows, the process manager that tracks each order's status, line items, the exchanged XML documents, and the messaging and deployment settings that wire them together.

## What Changes

- Records 239 recovered behaviours of `order-processing` as requirements, each tied to its extraction record.
- Two records are approved and carry requirement keys (`SWHJ9-R-0018`, `SWHJ9-R-0019`); the rest await SME review.
- No screen records were extracted for this capability.

## Impact

- Affected spec: `order-processing`.
- Source: `legacy-source/app/src/apps/opc`, `components/lineitem`, `components/xmldocuments`, `components/processmanager`, `components/purchaseorder` and the deployment descriptors.
