## Legacy implementation notes

- Checkout is a chain of WAF screens (`CHECK_OUT`, `PLACE_ORDER`, `ENTER_ACCOUNT_INFORMATION`, `ENTER_SHIPPING_INFORMATION`, `VALIDATE_BILLING_INFORMATION`, `COMMIT_ORDER`, `MISSING_FORM_DATA`) wired by request mappings that require sign-in. The petstore application also has `order.do` showing `order_complete`, defined per locale (`en_US`, `ja_JP`, `zh_CN`) in screendefinitions files.
- Order placement obtains an order id from a unique id generator, builds a purchase order from the bill-to, ship-to and card carried by an order event, and returns an order event response.
- Credit card, contact info and address are EJB 2 container-managed entities; each business method carries the `Required` transaction attribute (many duplicate records exist because the descriptor lists each method, and some are declared twice).
- Contact and address forms post suffix-based fields (`_a` shipper, `_b` receiver) and server-side checks trim and require a fixed field set; missing fields lead to the `Missing Address Data` exception page.
- `ClientStateTag` carries request parameters and serializable attributes as hidden fields; its `setEncodeRequestParameters` sets the wrong flag (a legacy defect, recorded in LDG-L0-112-003 and LDG-L0-112-007).
- Japanese and Chinese order pages hold locale-specific labels and option sets (prefectures limited to three) that differ from the English page.
- The purchase order table has foreign keys to contact info and credit card; `po_value` is double in Cloudscape and number(12,2) in Oracle.
