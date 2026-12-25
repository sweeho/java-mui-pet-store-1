# SWHJ9-T-0011 PLAN
## Objective
Spotbugs reports no findings on the backend. Root cause and decisions: `design.md` D1, D2 of the change.
## Steps
1. PurchaseOrder, SupplierOrder: copy list in constructor, unmodifiable getter (design D1).
2. EntityPersistenceTest.purchaseOrder: persist the order with an empty list, then `em.persist` the PoLineItem (it holds the order reference) instead of calling `getLineItems().add`; reload and keep the existing assertions.
3. spotbugs-exclude.xml: four exclusions (design D2).
4. Run the spotbugs check, the backend tests; no schema change.
## File ownership
backend/src/main/java/com/example/app/order/PurchaseOrder.java; supplier/SupplierOrder.java; backend/spotbugs-exclude.xml; backend/src/test/java/com/example/app/datamodel/EntityPersistenceTest.java
## Definition of Done
AC-1..AC-3 met; no exclusion is wildcard or class-wide.
