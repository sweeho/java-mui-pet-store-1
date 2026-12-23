# Discovery report SX-0001

Legacy tree: Java Pet Store 1.3.2 (J2EE: EJB, JSP, WAF framework, JMS), 572 files under `legacy-source/` (283 java, 98 jsp, 76 xml, 31 dtd, 15 sh, 13 xsl, 8 sql).

## Layout
- `app/src/apps/{petstore,opc,supplier,admin}`: four web/EJB applications (storefront, Order Processing Center, supplier, admin).
- `app/src/components/*`: 19 shared components (catalog, cart, customer, signon, purchaseorder, supplierpo, etc.).
- `app/src/waf`: in-house web application framework (screen definitions, request processing).
- `batch/`, `db/batch/`, `scheduler/control-m/`, `conf/`: nightly shell/SQL batch jobs, Control-M schedule, settings (auto-approve limits en_US 500 / ja_JP 50000, stuck 24h, retention 180 days, low stock 500).
- `db/schema`: Cloudscape and Oracle DDL.

## Risk ranking
Highest: petstore (largest, 67 JSPs), opc (approval limits, workflow), purchaseorder, supplierpo, signon, db/schema, batch/db-batch (purge and retention rules). See `risk-scores.csv`. Locale variants (en_US, ja_JP, zh_CN) occur throughout.

## Dependency graph
`dependency-graph.json`, derived from `com.sun.j2ee.blueprints.*` imports. Apps depend on components; servicelocator and xmldocuments are the most shared leaves; admin also uses opc classes.

## Exclusions
- `app/src/lib/jstl` (vendored JSTL), `app/src/lib/base64` (vendored, with LICENSE): third-party, not scored.
- Build glue: `build.xml`, `build.sh`, `build.bat`, `*.mf` manifests.
- `conf/petstore.properties` holds a redacted database password; no credential is recorded.
- Not read in depth at discovery: per-file reachability (dead code) is left to extraction.
