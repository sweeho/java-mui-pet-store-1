## Legacy implementation notes

These notes describe how the LEGACY Pet Store implemented the cart. They are not a target design.

- **Cart state**: a stateful session bean (`ShoppingCartEJB`, module `cart-ejb.jar`) held a map of item id to quantity and a locale, defaulting to `Locale.US`. A second stateful bean, the shopping client facade, wrapped it and cached the cart once created. Both used container-managed transactions.
- **Web tier**: a per-session shopping web controller, created on first use and stored in the HTTP session, processed cart events. Request parameter `action` (`purchase`, `remove`, `update`) with `itemId` and `itemQuantity_<itemId>` was translated to a `CartEvent` with the action type values `1` to `4`. Any other `action` produced no event.
- **Routing**: `cart.do` mapped to `cart.screen` in the flow definitions; the WAF screen definitions declared `CART` (template `/template.jsp`, parts banner, top index, `/cart.jsp`, pet footer, footer, annotation panel). The `/cart` request needed no sign-in.
- **Pages**: `cart.jsp` per locale folder (default, `ja`, `zh`); the Japanese page forces locale `ja_JP`, the Chinese page formats currency with `zh_CN`. Quantity inputs had only a `maxlength` of `10` in markup; no client-side validation existed.
- **Wiring noise**: JNDI names under `ejb/petstore/petstore/` (ShoppingController, ShoppingCart, ShoppingClientFacade), local EJB references, a component manager listener and string env entries `param/ComponentManager` and `param/WebController`. These are recorded as requirements in the IR but are container plumbing; the recommendations file proposes rejecting them.
- **Inventory**: the DDL constraint on `inventory.quantity` (never below `0`) is the only database-level rule of this capability. The cart itself persisted nothing.
- **Gotchas**: cart count is the number of distinct items, not the sum of quantities. Adding with an explicit quantity replaces, not adds to, an existing quantity. A cart built from a null collection throws NullPointerException on iteration but returns count `0`.

## Target design

### Components
- Cart state: add, update quantity, remove and empty actions; adding without a quantity sets 1, an explicit quantity replaces an existing one, an update to 0 or less removes the item; the count is the number of distinct items.
- Pricing: line total is quantity times unit cost and the subtotal is not rounded, in the cart locale.
- Cart page: empty and filled states in en_US, ja_JP and zh_CN, with update and checkout actions.

### Data
- The cart lives for the session only; persistence beyond the session is out of scope. It reads item price and name from `data-model` through `catalog-browsing`. Open: whether the cart is held in the browser or in a server-side session store; server processes may not keep it in local memory if they run as several instances.

### Interfaces
- Screens: cart (empty and filled).
- Cart actions need no sign-in (spec). Endpoints (proposed) if server-held: `GET /api/cart`, `PUT /api/cart/items/{itemId}`, `DELETE /api/cart/items/{itemId}`, `DELETE /api/cart`.

### Stack choices
- React 19.3.1 with TanStack Query 5.108.7 for server state, or component state if browser-held; MUI 9.6.0; Zod 4.6.7 for responses.
- Spring MVC and Spring Data JPA 4.2.1 only if held on the server.
- Vitest and Testing Library for the quantity and subtotal rules.
