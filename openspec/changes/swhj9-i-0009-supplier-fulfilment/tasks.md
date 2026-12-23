## 1. Data model and persistence

- [ ] 1.1 SupplierOrder, LineItem, ContactInfo, Address and Inventory entities with their relationships and cascade rules
- [ ] 1.2 Supplier order, line item and inventory tables with the status and shipped-quantity checks
- [ ] 1.3 Seed inventory rows EST-1 to EST-29 with quantity 10000
- [ ] 1.4 Finder queries by status, by order and all inventory items

## 2. Purchase order intake

- [ ] 2.1 Queue consumer for supplier purchase orders with all-or-nothing processing
- [ ] 2.2 Parse and validate the supplier order XML with the configured flags
- [ ] 2.3 Persist the supplier order, its contact info and line items

## 3. Order fulfilment

- [ ] 3.1 Process pending purchase orders against inventory
- [ ] 3.2 Skip fully shipped lines and add shipped quantities
- [ ] 3.3 Detect order completion and update status
- [ ] 3.4 Produce the invoice XML when at least one item shipped
- [ ] 3.5 Publish the invoice to the invoice topic

## 4. XML documents and transforms

- [ ] 4.1 Supplier order document read, write, validation and catalog lookup
- [ ] 4.2 Invoice document build and serialisation
- [ ] 4.3 TPA supplier order stylesheet mapping
- [ ] 4.4 Supplier order and purchase order document definitions

## 5. Supplier web screens

- [ ] 5.1 Supplier entry page and home page
- [ ] 5.2 Inventory display and update page
- [ ] 5.3 Inventory request servlet screens and transaction handling

## 6. Configuration and naming

- [ ] 6.1 Environment entries, JNDI names and bindings
- [ ] 6.2 Module packaging of the supplier application
- [ ] 6.3 Validation flags and schema settings

## 7. Verification

- [ ] 7.1 Acceptance scenarios for every requirement in the spec
- [ ] 7.2 Check that each approved requirement key appears once

