## Why

The shopping cart lets a customer collect catalog items, change their quantities and move to checkout. It is recovered from the legacy Pet Store so the rebuild keeps its behaviour: cart actions (add, delete, update, empty), quantity and subtotal arithmetic, the cart screen in three locales and the cart routes.

## What Changes

- Adds the `shopping-cart` capability as 105 recovered requirements, including 9 screen requirements (English, Japanese and Chinese cart pages, the CART screen composition and the per-locale titles).
- Covers the cart actions with action types ADD_ITEM `1`, DELETE_ITEM `2`, UPDATE_ITEMS `3` and EMPTY `4`, and the rule that an update to a quantity of `0` or less removes the item.
- Covers the inventory write rule that `inventory.quantity` never goes below `0`.

## Impact

- Touches catalog lookup (cart items are priced from the catalog in the cart locale) and hands off to order entry at checkout.
- Record `DDL-DM-ENT-0010` is approved (`SWHJ9-R-0020`); the other 104 are drafts awaiting SME review, with recommendations in `legacy-analysis/ir/_recommendations/shopping-cart.yaml`.
