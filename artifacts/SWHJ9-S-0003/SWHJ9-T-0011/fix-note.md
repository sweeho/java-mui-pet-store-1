# Fix note SWHJ9-T-0011

## Root cause
PurchaseOrder and SupplierOrder stored the caller's line list and returned their own mutable list (SpotBugs EI_EXPOSE_REP and EI_EXPOSE_REP2, 4 findings). The populate classes were flagged for Spring injection and trusted-name SQL (4 reviewed-safe findings).

## Fix
- Constructors copy the list (`new ArrayList<>(lineItems)`); getters return `Collections.unmodifiableList(...)`.
- `spotbugs-exclude.xml`: one Match per class and pattern (PopulateController EI_EXPOSE_REP2; PopulateService EI_EXPOSE_REP2 and SQL_INJECTION_SPRING_JDBC), each with a reason.
- `EntityPersistenceTest.purchaseOrder` persists the PoLineItem directly instead of `getLineItems().add`; two regression tests added.

## Files
backend/src/main/java/com/example/app/order/PurchaseOrder.java, supplier/SupplierOrder.java, backend/spotbugs-exclude.xml, backend/src/test/java/com/example/app/datamodel/EntityPersistenceTest.java

CODE-REVIEW: self-review — small diff, no sub-agent run; checked no main code mutates through the getter and no exclusion is wildcard or class-wide.
