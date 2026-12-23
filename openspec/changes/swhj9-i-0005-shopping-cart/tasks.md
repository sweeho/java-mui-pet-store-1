## 1. Cart model

- [ ] 1.1 Define the cart as a map of item id to quantity, empty on creation, with locale defaulting to US English
- [ ] 1.2 Implement add item (default quantity 1, explicit quantity replaces), delete item, update quantity (0 or less removes) and empty
- [ ] 1.3 Implement distinct-item count, cart item total cost (quantity times unit cost) and subtotal without rounding
- [ ] 1.4 Build cart items from catalog lookups in the cart locale

## 2. Cart events and request handling

- [ ] 2.1 Define cart actions ADD_ITEM 1, DELETE_ITEM 2, UPDATE_ITEMS 3, EMPTY 4 and the event text form
- [ ] 2.2 Map request action values purchase, remove and update to cart events and ignore any other value
- [ ] 2.3 Expose the `cart.do` and `/cart` routes without requiring sign-in

## 3. Cart screens

- [ ] 3.1 Build the cart page for en_US with empty state, item rows and footer
- [ ] 3.2 Build the cart page for ja_JP with its titles and labels
- [ ] 3.3 Build the cart page for zh_CN with its titles and labels
- [ ] 3.4 Show per-locale cart screen titles and page regions
- [ ] 3.5 Keep quantity inputs limited to 10 characters with no client-side validation

## 4. Inventory rule

- [ ] 4.1 Enforce that inventory.quantity is never below 0

## 5. Verification

- [ ] 5.1 Write acceptance tests for each cart action and the subtotal arithmetic
- [ ] 5.2 Write screen tests for the empty and populated cart in each locale
