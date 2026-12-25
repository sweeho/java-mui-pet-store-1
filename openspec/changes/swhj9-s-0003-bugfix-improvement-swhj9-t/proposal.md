## Why
The CI spotbugs job is red on dev (51b162a) with 8 findings from SWHJ9-S-0002. Four are real: `PurchaseOrder` and `SupplierOrder` store the caller's list and return their own mutable list, so an order's lines can be changed from outside the order. Three are Spring constructor injection of shared beans, and one is string-built SQL on configuration and literal names.

## What Changes
- `PurchaseOrder` and `SupplierOrder` copy the list in the constructor and return an unmodifiable view.
- The one test that adds lines through the getter passes them through the constructor instead.
- `backend/spotbugs-exclude.xml` gets four per-class, per-pattern entries with reasons (PopulateController, PopulateService x2 patterns).
- No behaviour changes, so no spec delta (`skip_specs: true`).

## Impact
- Code: `backend/src/main/java/com/example/app/order/PurchaseOrder.java`, `supplier/SupplierOrder.java`, `backend/spotbugs-exclude.xml`, `EntityPersistenceTest`.
- Capabilities: none changed (data-model behaviour is unchanged).
