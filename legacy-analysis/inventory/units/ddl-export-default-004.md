# Unit ddl-export-default-004

Read through the DDL export adapter (ddl-export@1.1.0). 2 item(s). Cite each requirement with the trace kind, path and anchor given for its item.

## view v_order_status

- trace kind: `db_object`
- path: `db/schema/petstore_cloudscape.sql`
- anchor: `v_order_status`
- lines: 226-228
- touches: reads purchase_order, reads order_manager

```sql
CREATE VIEW v_order_status AS
  SELECT p.po_id, p.po_user_id, p.po_date, p.po_value, m.status
  FROM purchase_order p JOIN order_manager m ON m.order_id = p.po_id;
```

## view v_order_status

- trace kind: `db_object`
- path: `db/schema/petstore_oracle.sql`
- anchor: `v_order_status`
- lines: 226-228
- touches: reads purchase_order, reads order_manager

```sql
CREATE VIEW v_order_status AS
  SELECT p.po_id, p.po_user_id, p.po_date, p.po_value, m.status
  FROM purchase_order p JOIN order_manager m ON m.order_id = p.po_id;
```
