# SWHJ9-T-0011 PLAN
## Objective
Spotbugs reports no findings on the backend. Root cause and decisions: `design.md` D1, D2 of the change.
## Steps
1. PurchaseOrder, SupplierOrder: copy list in constructor, unmodifiable getter (design D1).
2. EntityPersistenceTest.purchaseOrder: build the line items before the order and pass them in the list (the line needs the order reference, so create the list empty, add the line to the list you keep, then construct... if cyclic, add to the same list instance before persist is NOT possible after copy; use a package-visible approach: construct the order with a pre-built line list whose items reference the order via a two-step: create order with empty list, then reflect-free alternative is to add a line-adding method only if needed). Prefer: persist order, then persist PoLineItem via em and reload.
3. spotbugs-exclude.xml: four exclusions (design D2).
4. Run the spotbugs check, the backend tests; no schema change.
## File ownership
backend/src/main/java/com/example/app/order/PurchaseOrder.java; supplier/SupplierOrder.java; backend/spotbugs-exclude.xml; backend/src/test/java/com/example/app/datamodel/EntityPersistenceTest.java
## Definition of Done
AC-1..AC-3 met; no exclusion is wildcard or class-wide.
