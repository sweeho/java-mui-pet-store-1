## Legacy implementation notes

- Checkout is a chain of WAF screens (`CHECK_OUT`, `PLACE_ORDER`, `ENTER_ACCOUNT_INFORMATION`, `ENTER_SHIPPING_INFORMATION`, `VALIDATE_BILLING_INFORMATION`, `COMMIT_ORDER`, `MISSING_FORM_DATA`) wired by request mappings that require sign-in. The petstore application also has `order.do` showing `order_complete`, defined per locale (`en_US`, `ja_JP`, `zh_CN`) in screendefinitions files.
- Order placement obtains an order id from a unique id generator, builds a purchase order from the bill-to, ship-to and card carried by an order event, and returns an order event response.
- Credit card, contact info and address are EJB 2 container-managed entities; each business method carries the `Required` transaction attribute (many duplicate records exist because the descriptor lists each method, and some are declared twice).
- Contact and address forms post suffix-based fields (`_a` shipper, `_b` receiver) and server-side checks trim and require a fixed field set; missing fields lead to the `Missing Address Data` exception page.
- `ClientStateTag` carries request parameters and serializable attributes as hidden fields; its `setEncodeRequestParameters` sets the wrong flag (a legacy defect, recorded in LDG-L0-112-003 and LDG-L0-112-007).
- Japanese and Chinese order pages hold locale-specific labels and option sets (prefectures limited to three) that differ from the English page.
- The purchase order table has foreign keys to contact info and credit card; `po_value` is double in Cloudscape and number(12,2) in Oracle.

## Target design

### Components
- Checkout flow: billing, shipping and credit card steps, then order completion; requires sign-on.
- Validation: a missing required contact or address field leads to the missing-address-data page; an empty cart leads to the order error page.
- Order placement service: generates an order id and builds a purchase order from bill-to, ship-to and card, then hands it to `order-processing`.
- Locale variants: en_US, ja_JP and zh_CN labels and option sets.

### Data
- Reads the cart and the customer record; writes the purchase order, contact, address, card and line items from `data-model`.
- Real payment authorisation is out of scope. Open: card number protection (PRD).

### Interfaces
- Screens: billing information, shipping information, credit card information, missing address data, order error, order completed.
- Endpoint (proposed): `POST /api/orders` returning the order id; validation failures return an RFC 9457 problem response. Hands the order to `order-processing` through the interface that capability defines.

### Stack choices
- React Hook Form 7.93.0 with Zod 4.6.7 on the client and Jakarta Bean Validation on request records; MUI 9.6.0.
- Spring Security 7.2.1 for the sign-on requirement; Spring Data JPA 4.2.1 with a transaction around placement.
- Playwright 1.60.0 for the purchase journey.
