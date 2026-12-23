## ADDED Requirements

### Requirement: 'GIVEN no cart exists WHEN the shopping cart
ID: SWHJ9-R-2589
Recovered from: LDG-L8-1-009
'GIVEN no cart exists WHEN the shopping cart is requested THEN the system SHALL create it once, cache it and return the same cart on later calls. GIVEN cart creation fails THEN the system SHALL fail with `ShoppingClientFacade: failed to create cart: caught ` plus the cause. GIVEN cart home lookup fails THEN the system SHALL fail with `ShoppingClientFacade: failed to look up name of cart: caught ` plus the cause.'

#### Scenario: LDG-L8-1-009 holds
ID: SWHJ9-R-2589.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L8-1-009 is exercised
- **THEN** the system satisfies: 'GIVEN no cart exists WHEN the shopping cart is requested THEN the system SHALL create it once, cache it and return the same cart on later calls. GIVEN cart creation fails THEN the system SHALL fail with `ShoppingClientFacade: failed to create cart: caught ` plus the cause. GIVEN cart home lookup fails THEN the system SHALL fail with `ShoppingClientFacade: failed to look up name of cart: caught ` plus the cause.'

### Requirement: Perform no action in the constructor, create, remove,
ID: SWHJ9-R-0921
Recovered from: LDG-L8-1-013
The system SHALL perform no action in the constructor, create, remove, activate and passivate callbacks of the shopping client facade, and SHALL store the session context when it is set.

#### Scenario: LDG-L8-1-013 holds
ID: SWHJ9-R-0921.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L8-1-013 is exercised
- **THEN** the system satisfies: The system SHALL perform no action in the constructor, create, remove, activate and passivate callbacks of the shopping client facade, and SHALL store the session context when it is set.

### Requirement: Include the EJB module cart-ejbjar
ID: SWHJ9-R-2532
Recovered from: LDG-L0-15-032
The system SHALL include the EJB module `cart-ejb.jar`.

#### Scenario: LDG-L0-15-032 holds
ID: SWHJ9-R-2532.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-15-032 is exercised
- **THEN** the system satisfies: The system SHALL include the EJB module `cart-ejb.jar`.

### Requirement: Identify the cart action type ADD_ITEM with the
ID: SWHJ9-R-2533
Recovered from: LDG-L0-16-001
The system SHALL identify the cart action type ADD_ITEM with the value `1`.

#### Scenario: LDG-L0-16-001 holds
ID: SWHJ9-R-2533.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-001 is exercised
- **THEN** the system satisfies: The system SHALL identify the cart action type ADD_ITEM with the value `1`.

### Requirement: Identify the cart action type DELETE_ITEM with the
ID: SWHJ9-R-2534
Recovered from: LDG-L0-16-002
The system SHALL identify the cart action type DELETE_ITEM with the value `2`.

#### Scenario: LDG-L0-16-002 holds
ID: SWHJ9-R-2534.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-002 is exercised
- **THEN** the system satisfies: The system SHALL identify the cart action type DELETE_ITEM with the value `2`.

### Requirement: Identify the cart action type UPDATE_ITEMS with the
ID: SWHJ9-R-2535
Recovered from: LDG-L0-16-003
The system SHALL identify the cart action type UPDATE_ITEMS with the value `3`.

#### Scenario: LDG-L0-16-003 holds
ID: SWHJ9-R-2535.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-003 is exercised
- **THEN** the system satisfies: The system SHALL identify the cart action type UPDATE_ITEMS with the value `3`.

### Requirement: Identify the cart action type EMPTY with the
ID: SWHJ9-R-2536
Recovered from: LDG-L0-16-004
The system SHALL identify the cart action type EMPTY with the value `4`.

#### Scenario: LDG-L0-16-004 holds
ID: SWHJ9-R-2536.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-004 is exercised
- **THEN** the system satisfies: The system SHALL identify the cart action type EMPTY with the value `4`.

### Requirement: SHALL, WHEN a cart event is created with
ID: SWHJ9-R-2537
Recovered from: LDG-L0-16-005
The system SHALL, WHEN a cart event is created with an action type only (used to empty the cart), record the action type, set the quantity to `1` and set no item id.

#### Scenario: LDG-L0-16-005 holds
ID: SWHJ9-R-2537.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-005 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN a cart event is created with an action type only (used to empty the cart), record the action type, set the quantity to `1` and set no item id.

### Requirement: SHALL, WHEN a cart event is created with (LDG-L0-16-006)
ID: SWHJ9-R-2538
Recovered from: LDG-L0-16-006
The system SHALL, WHEN a cart event is created with an action type and an item id (add/delete), record both and keep the quantity at the default `1`.

#### Scenario: LDG-L0-16-006 holds
ID: SWHJ9-R-2538.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-006 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN a cart event is created with an action type and an item id (add/delete), record both and keep the quantity at the default `1`.

### Requirement: SHALL, WHEN a cart event is created with (LDG-L0-16-007)
ID: SWHJ9-R-2539
Recovered from: LDG-L0-16-007
The system SHALL, WHEN a cart event is created with an action type, item id and quantity, record the action type, the item id and the given quantity.

#### Scenario: LDG-L0-16-007 holds
ID: SWHJ9-R-2539.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-007 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN a cart event is created with an action type, item id and quantity, record the action type, the item id and the given quantity.

### Requirement: SHALL, WHEN a cart event is created with (LDG-L0-16-008)
ID: SWHJ9-R-0899
Recovered from: LDG-L0-16-008
The system SHALL, WHEN a cart event is created with an action type and a map of item id to quantity, store the map as given without copying it, leave the item id null and the quantity at `1`, and not enforce removal of items with quantity 0 (only a comment states it).

#### Scenario: LDG-L0-16-008 holds
ID: SWHJ9-R-0899.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-008 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN a cart event is created with an action type and a map of item id to quantity, store the map as given without copying it, leave the item id null and the quantity at `1`, and not enforce removal of items with quantity 0 (only a comment states it).

### Requirement: SHALL, WHEN an update-items event is created, produce
ID: SWHJ9-R-2540
Recovered from: LDG-L0-16-009
The system SHALL, WHEN an update-items event is created, produce an UPDATE_ITEMS cart event holding a defensive copy of the supplied map.

#### Scenario: LDG-L0-16-009 holds
ID: SWHJ9-R-2540.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-009 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN an update-items event is created, produce an UPDATE_ITEMS cart event holding a defensive copy of the supplied map.

### Requirement: Render a cart event as text using the
ID: SWHJ9-R-2541
Recovered from: LDG-L0-16-010
The system SHALL render a cart event as text using the pieces `CartEvent[actionType=`, `, itemId=`, `, quantity=`, `, items=` and `]`.

#### Scenario: LDG-L0-16-010 holds
ID: SWHJ9-R-2541.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-010 is exercised
- **THEN** the system satisfies: The system SHALL render a cart event as text using the pieces `CartEvent[actionType=`, `, itemId=`, `, quantity=`, `, items=` and `]`.

### Requirement: Name the cart event CartEvent
ID: SWHJ9-R-2542
Recovered from: LDG-L0-16-011
The system SHALL name the cart event `CartEvent`.

#### Scenario: LDG-L0-16-011 holds
ID: SWHJ9-R-2542.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-011 is exercised
- **THEN** the system satisfies: The system SHALL name the cart event `CartEvent`.

### Requirement: Default a cart event's action type to -1
ID: SWHJ9-R-0900
Recovered from: LDG-L0-16-020
The system SHALL default a cart event's action type to `-1` and validate neither action type, item id nor quantity in any constructor (quantity may be zero or negative). GIVEN a cart event not built from a map, THEN its items are `null`.

#### Scenario: LDG-L0-16-020 holds
ID: SWHJ9-R-0900.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-16-020 is exercised
- **THEN** the system satisfies: The system SHALL default a cart event's action type to `-1` and validate neither action type, item id nor quantity in any constructor (quantity may be zero or negative). GIVEN a cart event not built from a map, THEN its items are `null`.

### Requirement: Store the message given when an empty-cart order
ID: SWHJ9-R-0901
Recovered from: LDG-L0-17-011
The system SHALL store the message given when an empty-cart order failure is created and return it from the message accessor. GIVEN the failure is created THEN the system SHALL NOT check the cart or fail anything itself.

#### Scenario: LDG-L0-17-011 holds
ID: SWHJ9-R-0901.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-17-011 is exercised
- **THEN** the system satisfies: The system SHALL store the message given when an empty-cart order failure is created and return it from the message accessor. GIVEN the failure is created THEN the system SHALL NOT check the cart or fail anything itself.

### Requirement: With no default text
ID: SWHJ9-R-0902
Recovered from: LDG-L0-17-013
WHEN the message of an empty-cart order failure is requested THEN the system SHALL return the stored message, with no default text.

#### Scenario: LDG-L0-17-013 holds
ID: SWHJ9-R-0902.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-17-013 is exercised
- **THEN** the system satisfies: WHEN the message of an empty-cart order failure is requested THEN the system SHALL return the stored message, with no default text.

### Requirement: Initialise nothing WHEN a shopping web controller is
ID: SWHJ9-R-0903
Recovered from: LDG-L0-18-009
The system SHALL initialise nothing WHEN a shopping web controller is constructed.

#### Scenario: LDG-L0-18-009 holds
ID: SWHJ9-R-0903.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-18-009 is exercised
- **THEN** the system satisfies: The system SHALL initialise nothing WHEN a shopping web controller is constructed.

### Requirement: Do nothing and ignore the session WHEN init
ID: SWHJ9-R-0904
Recovered from: LDG-L0-18-010
The system SHALL do nothing and ignore the session WHEN init is called with an HTTP session.

#### Scenario: LDG-L0-18-010 holds
ID: SWHJ9-R-0904.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-18-010 is exercised
- **THEN** the system satisfies: The system SHALL do nothing and ignore the session WHEN init is called with an HTTP session.

### Requirement: NOT allow the key constants class to be
ID: SWHJ9-R-2543
Recovered from: LDG-L0-22-001
The system SHALL NOT allow the key constants class to be instantiated from outside the class.

#### Scenario: LDG-L0-22-001 holds
ID: SWHJ9-R-2543.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-001 is exercised
- **THEN** the system satisfies: The system SHALL NOT allow the key constants class to be instantiated from outside the class.

### Requirement: Use the key name cart as the cart
ID: SWHJ9-R-0905
Recovered from: LDG-L0-22-002
The system SHALL use the key name `cart` as the cart scope key; it is a key name, not a storage action.

#### Scenario: LDG-L0-22-002 holds
ID: SWHJ9-R-0905.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-002 is exercised
- **THEN** the system satisfies: The system SHALL use the key name `cart` as the cart scope key; it is a key name, not a storage action.

### Requirement: Use carthelper as the cart helper key
ID: SWHJ9-R-2544
Recovered from: LDG-L0-22-003
The system SHALL use `carthelper` as the cart helper key.

#### Scenario: LDG-L0-22-003 holds
ID: SWHJ9-R-2544.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-003 is exercised
- **THEN** the system satisfies: The system SHALL use `carthelper` as the cart helper key.

### Requirement: Use shoppingClientFacade as the shopping client facade key
ID: SWHJ9-R-2545
Recovered from: LDG-L0-22-007
The system SHALL use `shoppingClientFacade` as the shopping client facade key.

#### Scenario: LDG-L0-22-007 holds
ID: SWHJ9-R-2545.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-007 is exercised
- **THEN** the system satisfies: The system SHALL use `shoppingClientFacade` as the shopping client facade key.

### Requirement: Register a component manager listener for the web
ID: SWHJ9-R-2546
Recovered from: LDG-L0-22-012
The system SHALL register a component manager listener for the web application.

#### Scenario: LDG-L0-22-012 holds
ID: SWHJ9-R-2546.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-012 is exercised
- **THEN** the system satisfies: The system SHALL register a component manager listener for the web application.

### Requirement: Define the component manager implementation class through the
ID: SWHJ9-R-0906
Recovered from: LDG-L0-22-025
The system SHALL define the component manager implementation class through the string env entry `param/ComponentManager`.

#### Scenario: LDG-L0-22-025 holds
ID: SWHJ9-R-0906.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-025 is exercised
- **THEN** the system satisfies: The system SHALL define the component manager implementation class through the string env entry `param/ComponentManager`.

### Requirement: Define the web client controller class through the
ID: SWHJ9-R-0907
Recovered from: LDG-L0-22-026
The system SHALL define the web client controller class through the string env entry `param/WebController`.

#### Scenario: LDG-L0-22-026 holds
ID: SWHJ9-R-0907.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-026 is exercised
- **THEN** the system satisfies: The system SHALL define the web client controller class through the string env entry `param/WebController`.

### Requirement: Expose a local session bean reference to the
ID: SWHJ9-R-2547
Recovered from: LDG-L0-22-027
The system SHALL expose a local session bean reference to the shopping controller component.

#### Scenario: LDG-L0-22-027 holds
ID: SWHJ9-R-2547.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-027 is exercised
- **THEN** the system satisfies: The system SHALL expose a local session bean reference to the shopping controller component.

### Requirement: Expose a local session bean reference to the (LDG-L0-22-028)
ID: SWHJ9-R-2548
Recovered from: LDG-L0-22-028
The system SHALL expose a local session bean reference to the shopping client facade component.

#### Scenario: LDG-L0-22-028 holds
ID: SWHJ9-R-2548.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-028 is exercised
- **THEN** the system satisfies: The system SHALL expose a local session bean reference to the shopping client facade component.

### Requirement: Expose a local session bean reference to the (LDG-L0-22-029)
ID: SWHJ9-R-2549
Recovered from: LDG-L0-22-029
The system SHALL expose a local session bean reference to the shopping cart component.

#### Scenario: LDG-L0-22-029 holds
ID: SWHJ9-R-2549.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-22-029 is exercised
- **THEN** the system satisfies: The system SHALL expose a local session bean reference to the shopping cart component.

### Requirement: Cart screen: English cart page empty and list states
ID: SWHJ9-R-3074
Recovered from: LDG-L0-23-004
The system SHALL show `Your Shopping Cart is Empty.` WHEN the cart count is 0; WHEN the cart is not empty, the system SHALL use the US locale `en_US`, show title `Shopping Cart`, list the items in a form posting to the cart with hidden action `update`, where the update button posts quantities with action `update` and the `Remove` link sends action `remove` with the itemId.

#### Scenario: LDG-L0-23-004 holds
ID: SWHJ9-R-3074.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: The system SHALL show `Your Shopping Cart is Empty.` WHEN the cart count is 0; WHEN the cart is not empty, the system SHALL use the US locale `en_US`, show title `Shopping Cart`, list the items in a form posting to the cart with hidden action `update`, where the update button posts quantities with action `update` and the `Remove` link sends action `remove` with the itemId.

### Requirement: Cart screen: English cart item rows and footer
ID: SWHJ9-R-2550
Recovered from: LDG-L0-23-005
The system SHALL show for each cart item a link to the item with attribute and name, a `Remove` link (action remove, itemId), a quantity input named `itemQuantity_<itemId>` with max length `10`, and the unit cost as currency prefixed with @; and SHALL show an `Update Cart` button, `Total:` with the subtotal formatted as currency, and a `Check Out` link to order information entry.

#### Scenario: LDG-L0-23-005 holds
ID: SWHJ9-R-2550.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: The system SHALL show for each cart item a link to the item with attribute and name, a `Remove` link (action remove, itemId), a quantity input named `itemQuantity_<itemId>` with max length `10`, and the unit cost as currency prefixed with @; and SHALL show an `Update Cart` button, `Total:` with the subtotal formatted as currency, and a `Check Out` link to order information entry.

### Requirement: SHALL, WHEN no shopping controller exists in the
ID: SWHJ9-R-0915
Recovered from: LDG-L10-1-010
The system SHALL, WHEN no shopping controller exists in the session, create one and store it in the session, otherwise return the existing one. The system SHALL, WHEN creation fails with a create or service locator error, throw a general failure error carrying the caught exception's message and not store the controller in the session.

#### Scenario: LDG-L10-1-010 holds
ID: SWHJ9-R-0915.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L10-1-010 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN no shopping controller exists in the session, create one and store it in the session, otherwise return the existing one. The system SHALL, WHEN creation fails with a create or service locator error, throw a general failure error carrying the caught exception's message and not store the controller in the session.

### Requirement: SHALL, when a web session is initialised, store
ID: SWHJ9-R-0917
Recovered from: LDG-L12-1-001
The system SHALL, when a web session is initialised, store the component manager in the session under the component manager key and store the shopping cart in the session under the cart key. GIVEN the cart lookup fails WHEN the session is initialised THEN the system SHALL propagate the exception to the caller. WHEN either session initialisation or session creation runs THEN the system SHALL store the result of a new cart lookup under the cart key, replacing any earlier cart attribute.

#### Scenario: LDG-L12-1-001 holds
ID: SWHJ9-R-0917.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L12-1-001 is exercised
- **THEN** the system satisfies: The system SHALL, when a web session is initialised, store the component manager in the session under the component manager key and store the shopping cart in the session under the cart key. GIVEN the cart lookup fails WHEN the session is initialised THEN the system SHALL propagate the exception to the caller. WHEN either session initialisation or session creation runs THEN the system SHALL store the result of a new cart lookup under the cart key, replacing any earlier cart attribute.

### Requirement: SHALL, when an HTTP session is created, invoke
ID: SWHJ9-R-0918
Recovered from: LDG-L12-1-002
The system SHALL, when an HTTP session is created, invoke the parent session-created behaviour (its effects are not shown in the evidence) and store the shopping cart in the new session under the cart key. GIVEN the cart lookup fails WHEN the session is created THEN the system SHALL propagate the exception.

#### Scenario: LDG-L12-1-002 holds
ID: SWHJ9-R-0918.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L12-1-002 is exercised
- **THEN** the system satisfies: The system SHALL, when an HTTP session is created, invoke the parent session-created behaviour (its effects are not shown in the evidence) and store the shopping cart in the new session under the cart key. GIVEN the cart lookup fails WHEN the session is created THEN the system SHALL propagate the exception.

### Requirement: Cart screen: Chinese cart page and item rows
ID: SWHJ9-R-0909
Recovered from: LDG-L0-40-004
GIVEN the cart count is 0, THEN the system SHALL show `购物筐是空的。`. GIVEN the cart is not empty, THEN the system SHALL show title `购物筐` and a form posting to the cart with hidden action `update`, formatting currency with locale zh_CN. The system SHALL show for each item a row with a link to the item screen with the item id whose text is the item attribute followed by the item name, a remove link `删除` with action `remove` and the item id, a quantity text input named itemQuantity_<itemId> (maxlength `10`, size 3), and `@` with the unit cost as currency.

#### Scenario: LDG-L0-40-004 holds
ID: SWHJ9-R-0909.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: GIVEN the cart count is 0, THEN the system SHALL show `购物筐是空的。`. GIVEN the cart is not empty, THEN the system SHALL show title `购物筐` and a form posting to the cart with hidden action `update`, formatting currency with locale zh_CN. The system SHALL show for each item a row with a link to the item screen with the item id whose text is the item attribute followed by the item name, a remove link `删除` with action `remove` and the item id, a quantity text input named itemQuantity_<itemId> (maxlength `10`, size 3), and `@` with the unit cost as currency.

### Requirement: Cart screen: Chinese cart footer
ID: SWHJ9-R-3072
Recovered from: LDG-L0-40-005
The system SHALL show a footer row with an update button `更新购物筐`, the label `总计：` and the subtotal formatted as currency, and a checkout link `付款` to the order information screen. WHEN the cart form is submitted, THEN the system SHALL apply no client-side validation to the quantity inputs; the only limit is maxlength `10`.

#### Scenario: LDG-L0-40-005 holds
ID: SWHJ9-R-3072.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: The system SHALL show a footer row with an update button `更新购物筐`, the label `总计：` and the subtotal formatted as currency, and a checkout link `付款` to the order information screen. WHEN the cart form is submitted, THEN the system SHALL apply no client-side validation to the quantity inputs; the only limit is maxlength `10`.

### Requirement: Keep per-user conversational state in the shopping controller
ID: SWHJ9-R-3073
Recovered from: LDG-L0-48-002
The system SHALL keep per-user conversational state in the shopping controller component, with all-or-nothing container-managed transactions and local access. The event class mappings configured for it cannot be stated because their values are redacted in the source.

#### Scenario: LDG-L0-48-002 holds
ID: SWHJ9-R-3073.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-002 is exercised
- **THEN** the system satisfies: The system SHALL keep per-user conversational state in the shopping controller component, with all-or-nothing container-managed transactions and local access. The event class mappings configured for it cannot be stated because their values are redacted in the source.

### Requirement: Configure a string setting for the cart event
ID: SWHJ9-R-3075
Recovered from: LDG-L0-48-007
The system SHALL configure a string setting for the cart event handler of the controller.

#### Scenario: LDG-L0-48-007 holds
ID: SWHJ9-R-3075.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-007 is exercised
- **THEN** the system satisfies: The system SHALL configure a string setting for the cart event handler of the controller.

### Requirement: Let the controller use the shopping cart component
ID: SWHJ9-R-2553
Recovered from: LDG-L0-48-010
The system SHALL let the controller use the shopping cart component through a local reference.

#### Scenario: LDG-L0-48-010 holds
ID: SWHJ9-R-2553.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-010 is exercised
- **THEN** the system satisfies: The system SHALL let the controller use the shopping cart component through a local reference.

### Requirement: Let the controller use the shopping client facade
ID: SWHJ9-R-2554
Recovered from: LDG-L0-48-011
The system SHALL let the controller use the shopping client facade through a local reference.

#### Scenario: LDG-L0-48-011 holds
ID: SWHJ9-R-2554.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-011 is exercised
- **THEN** the system satisfies: The system SHALL let the controller use the shopping client facade through a local reference.

### Requirement: Keep per-user state in the shopping client facade,
ID: SWHJ9-R-3076
Recovered from: LDG-L0-48-015
The system SHALL keep per-user state in the shopping client facade, with container-managed transactions, exposing local home and local interfaces and no configuration entries.

#### Scenario: LDG-L0-48-015 holds
ID: SWHJ9-R-3076.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-015 is exercised
- **THEN** the system satisfies: The system SHALL keep per-user state in the shopping client facade, with container-managed transactions, exposing local home and local interfaces and no configuration entries.

### Requirement: Let the facade use the shopping cart component
ID: SWHJ9-R-2555
Recovered from: LDG-L0-48-017
The system SHALL let the facade use the shopping cart component through a local reference.

#### Scenario: LDG-L0-48-017 holds
ID: SWHJ9-R-2555.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-017 is exercised
- **THEN** the system satisfies: The system SHALL let the facade use the shopping cart component through a local reference.

### Requirement: Run retrieval of the shopping cart on the
ID: SWHJ9-R-2556
Recovered from: LDG-L0-48-020
The system SHALL run retrieval of the shopping cart on the facade within a transaction, joining an existing one or starting one.

#### Scenario: LDG-L0-48-020 holds
ID: SWHJ9-R-2556.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-020 is exercised
- **THEN** the system satisfies: The system SHALL run retrieval of the shopping cart on the facade within a transaction, joining an existing one or starting one.

### Requirement: Process each event on the controller within a
ID: SWHJ9-R-2557
Recovered from: LDG-L0-48-025
The system SHALL process each event on the controller within a transaction so that its effects are all or nothing.

#### Scenario: LDG-L0-48-025 holds
ID: SWHJ9-R-2557.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-025 is exercised
- **THEN** the system satisfies: The system SHALL process each event on the controller within a transaction so that its effects are all or nothing.

### Requirement: Run retrieval of the shopping client facade on
ID: SWHJ9-R-2558
Recovered from: LDG-L0-48-026
The system SHALL run retrieval of the shopping client facade on the controller within a transaction.

#### Scenario: LDG-L0-48-026 holds
ID: SWHJ9-R-2558.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-48-026 is exercised
- **THEN** the system satisfies: The system SHALL run retrieval of the shopping client facade on the controller within a transaction.

### Requirement: Cart screen: Japanese cart page empty and title
ID: SWHJ9-R-2551
Recovered from: LDG-L0-29-001
The system SHALL, GIVEN the cart holds no items, show `ショッピングカートには何も入ってません。`. WHEN the cart is not empty THEN the system SHALL show the title `ショッピングカート`, set the page locale to `ja_JP`, and submit the cart form to the cart handler with the action `update`.

#### Scenario: LDG-L0-29-001 holds
ID: SWHJ9-R-2551.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: The system SHALL, GIVEN the cart holds no items, show `ショッピングカートには何も入ってません。`. WHEN the cart is not empty THEN the system SHALL show the title `ショッピングカート`, set the page locale to `ja_JP`, and submit the cart form to the cart handler with the action `update`.

### Requirement: Cart screen: Japanese cart item rows
ID: SWHJ9-R-0908
Recovered from: LDG-L0-29-002
The system SHALL, for each cart item, show a link to the item with its attribute and name, a remove link labelled `削除`, a quantity text input (maxlength `10`, size `3`) prefilled with the item's current quantity, then ` @` followed by the unit cost formatted as currency. The system SHALL NOT validate the quantity on the client.

#### Scenario: LDG-L0-29-002 holds
ID: SWHJ9-R-0908.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: The system SHALL, for each cart item, show a link to the item with its attribute and name, a remove link labelled `削除`, a quantity text input (maxlength `10`, size `3`) prefilled with the item's current quantity, then ` @` followed by the unit cost formatted as currency. The system SHALL NOT validate the quantity on the client.

### Requirement: Cart screen: Japanese cart footer
ID: SWHJ9-R-2552
Recovered from: LDG-L0-29-003
WHEN the cart is not empty THEN the system SHALL show an update button `カートを更新`, the label `総合計:` with the subtotal as currency, and a checkout link labelled `チェクアウトへ` leading to the order information screen.

#### Scenario: LDG-L0-29-003 holds
ID: SWHJ9-R-2552.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: WHEN the cart is not empty THEN the system SHALL show an update button `カートを更新`, the label `総合計:` with the subtotal as currency, and a checkout link labelled `チェクアウトへ` leading to the order information screen.

### Requirement: Bind the shopping controller bean at ejb/petstore/petstore/ShoppingController
ID: SWHJ9-R-0910
Recovered from: LDG-L0-50-037
The system SHALL bind the shopping controller bean at `ejb/petstore/petstore/ShoppingController`.

#### Scenario: LDG-L0-50-037 holds
ID: SWHJ9-R-0910.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-50-037 is exercised
- **THEN** the system satisfies: The system SHALL bind the shopping controller bean at `ejb/petstore/petstore/ShoppingController`.

### Requirement: Resolve reference ejb/ShoppingCart to ejb/petstore/petstore/ShoppingCart
ID: SWHJ9-R-2559
Recovered from: LDG-L0-51-002
The system SHALL resolve reference `ejb/ShoppingCart` to `ejb/petstore/petstore/ShoppingCart`.

#### Scenario: LDG-L0-51-002 holds
ID: SWHJ9-R-2559.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-51-002 is exercised
- **THEN** the system satisfies: The system SHALL resolve reference `ejb/ShoppingCart` to `ejb/petstore/petstore/ShoppingCart`.

### Requirement: Resolve reference ejb/ShoppingClientFacade to ejb/petstore/petstore/ShoppingClientFacade
ID: SWHJ9-R-2560
Recovered from: LDG-L0-51-003
The system SHALL resolve reference `ejb/ShoppingClientFacade` to `ejb/petstore/petstore/ShoppingClientFacade`.

#### Scenario: LDG-L0-51-003 holds
ID: SWHJ9-R-2560.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-51-003 is exercised
- **THEN** the system satisfies: The system SHALL resolve reference `ejb/ShoppingClientFacade` to `ejb/petstore/petstore/ShoppingClientFacade`.

### Requirement: Publish ShoppingClientFacadeEJB at ejb/petstore/petstore/ShoppingClientFacade
ID: SWHJ9-R-2561
Recovered from: LDG-L0-51-006
The system SHALL publish ShoppingClientFacadeEJB at `ejb/petstore/petstore/ShoppingClientFacade`.

#### Scenario: LDG-L0-51-006 holds
ID: SWHJ9-R-2561.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-51-006 is exercised
- **THEN** the system satisfies: The system SHALL publish ShoppingClientFacadeEJB at `ejb/petstore/petstore/ShoppingClientFacade`.

### Requirement: Resolve the ShoppingClientFacadeEJB reference ejb/ShoppingCart to ejb/petstore/petstore/ShoppingCart
ID: SWHJ9-R-2562
Recovered from: LDG-L0-51-008
The system SHALL resolve the ShoppingClientFacadeEJB reference `ejb/ShoppingCart` to `ejb/petstore/petstore/ShoppingCart`.

#### Scenario: LDG-L0-51-008 holds
ID: SWHJ9-R-2562.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-51-008 is exercised
- **THEN** the system satisfies: The system SHALL resolve the ShoppingClientFacadeEJB reference `ejb/ShoppingCart` to `ejb/petstore/petstore/ShoppingCart`.

### Requirement: Publish ShoppingCartEJB (module cart-ejbjar) at ejb/petstore/petstore/ShoppingCart
ID: SWHJ9-R-2563
Recovered from: LDG-L0-51-009
The system SHALL publish ShoppingCartEJB (module cart-ejb.jar) at `ejb/petstore/petstore/ShoppingCart`.

#### Scenario: LDG-L0-51-009 holds
ID: SWHJ9-R-2563.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-51-009 is exercised
- **THEN** the system satisfies: The system SHALL publish ShoppingCartEJB (module cart-ejb.jar) at `ejb/petstore/petstore/ShoppingCart`.

### Requirement: Resolve the ShoppingCartEJB reference ejb/Catalog to ejb/petstore/catalog/Catalog
ID: SWHJ9-R-2564
Recovered from: LDG-L0-51-010
The system SHALL resolve the ShoppingCartEJB reference `ejb/Catalog` to `ejb/petstore/catalog/Catalog`.

#### Scenario: LDG-L0-51-010 holds
ID: SWHJ9-R-2564.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-51-010 is exercised
- **THEN** the system satisfies: The system SHALL resolve the ShoppingCartEJB reference `ejb/Catalog` to `ejb/petstore/catalog/Catalog`.

### Requirement: Create a cart item holding category, item id,
ID: SWHJ9-R-0156
Recovered from: LDG-L0-59-008
The system SHALL create a cart item holding category, item id, product id, name, attribute, quantity and unit cost exactly as supplied, without validation.

#### Scenario: LDG-L0-59-008 holds
ID: SWHJ9-R-0156.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-59-008 is exercised
- **THEN** the system satisfies: The system SHALL create a cart item holding category, item id, product id, name, attribute, quantity and unit cost exactly as supplied, without validation.

### Requirement: Compute a cart item's total cost as quantity
ID: SWHJ9-R-0157
Recovered from: LDG-L0-59-009
The system SHALL compute a cart item's total cost as quantity multiplied by unit cost, with no rounding.

#### Scenario: LDG-L0-59-009 holds
ID: SWHJ9-R-0157.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-59-009 is exercised
- **THEN** the system satisfies: The system SHALL compute a cart item's total cost as quantity multiplied by unit cost, with no rounding.

### Requirement: Hold cart item quantity as an integer and
ID: SWHJ9-R-3077
Recovered from: LDG-L0-59-010
The system SHALL hold cart item quantity as an integer and unit cost as a decimal (double) number, expose category, item id, product id, name, attribute, quantity and unit cost for reading, and offer no way to change them after creation.

#### Scenario: LDG-L0-59-010 holds
ID: SWHJ9-R-3077.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-59-010 is exercised
- **THEN** the system satisfies: The system SHALL hold cart item quantity as an integer and unit cost as a decimal (double) number, expose category, item id, product id, name, attribute, quantity and unit cost for reading, and offer no way to change them after creation.

### Requirement: Keep the shopping cart as a stateful component
ID: SWHJ9-R-2565
Recovered from: LDG-L0-60-001
The system SHALL keep the shopping cart as a stateful component per customer, with all transactions managed by the container and the caller identity propagated to the components it calls.

#### Scenario: LDG-L0-60-001 holds
ID: SWHJ9-R-2565.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-001 is exercised
- **THEN** the system satisfies: The system SHALL keep the shopping cart as a stateful component per customer, with all transactions managed by the container and the caller identity propagated to the components it calls.

### Requirement: Let the shopping cart use the catalog component
ID: SWHJ9-R-2566
Recovered from: LDG-L0-60-002
The system SHALL let the shopping cart use the catalog component through a local reference.

#### Scenario: LDG-L0-60-002 holds
ID: SWHJ9-R-2566.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-002 is exercised
- **THEN** the system satisfies: The system SHALL let the shopping cart use the catalog component through a local reference.

### Requirement: Allow any caller to invoke all methods of
ID: SWHJ9-R-0158
Recovered from: LDG-L0-60-003
The system SHALL allow any caller to invoke all methods of the shopping cart without role restriction.

#### Scenario: LDG-L0-60-003 holds
ID: SWHJ9-R-0158.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-003 is exercised
- **THEN** the system satisfies: The system SHALL allow any caller to invoke all methods of the shopping cart without role restriction.

### Requirement: Run adding an item to the cart in
ID: SWHJ9-R-2567
Recovered from: LDG-L0-60-004
The system SHALL run adding an item to the cart in a transaction, all or nothing.

#### Scenario: LDG-L0-60-004 holds
ID: SWHJ9-R-2567.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-004 is exercised
- **THEN** the system satisfies: The system SHALL run adding an item to the cart in a transaction, all or nothing.

### Requirement: Run deleting a cart item in a transaction
ID: SWHJ9-R-2568
Recovered from: LDG-L0-60-005
The system SHALL run deleting a cart item in a transaction.

#### Scenario: LDG-L0-60-005 holds
ID: SWHJ9-R-2568.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-005 is exercised
- **THEN** the system satisfies: The system SHALL run deleting a cart item in a transaction.

### Requirement: Run updating an item quantity in a transaction
ID: SWHJ9-R-2569
Recovered from: LDG-L0-60-006
The system SHALL run updating an item quantity in a transaction.

#### Scenario: LDG-L0-60-006 holds
ID: SWHJ9-R-2569.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-006 is exercised
- **THEN** the system satisfies: The system SHALL run updating an item quantity in a transaction.

### Requirement: Run setting the cart locale in a transaction
ID: SWHJ9-R-2570
Recovered from: LDG-L0-60-007
The system SHALL run setting the cart locale in a transaction.

#### Scenario: LDG-L0-60-007 holds
ID: SWHJ9-R-2570.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-007 is exercised
- **THEN** the system satisfies: The system SHALL run setting the cart locale in a transaction.

### Requirement: Run retrieving the cart items in a transaction
ID: SWHJ9-R-2571
Recovered from: LDG-L0-60-008
The system SHALL run retrieving the cart items in a transaction.

#### Scenario: LDG-L0-60-008 holds
ID: SWHJ9-R-2571.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-008 is exercised
- **THEN** the system satisfies: The system SHALL run retrieving the cart items in a transaction.

### Requirement: Run retrieving the cart item count in a
ID: SWHJ9-R-2572
Recovered from: LDG-L0-60-009
The system SHALL run retrieving the cart item count in a transaction.

#### Scenario: LDG-L0-60-009 holds
ID: SWHJ9-R-2572.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-009 is exercised
- **THEN** the system satisfies: The system SHALL run retrieving the cart item count in a transaction.

### Requirement: Run retrieving the cart subtotal in a transaction
ID: SWHJ9-R-0159
Recovered from: LDG-L0-60-010
The system SHALL run retrieving the cart subtotal in a transaction.

#### Scenario: LDG-L0-60-010 holds
ID: SWHJ9-R-0159.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-010 is exercised
- **THEN** the system satisfies: The system SHALL run retrieving the cart subtotal in a transaction.

### Requirement: Run emptying the cart in a transaction
ID: SWHJ9-R-2573
Recovered from: LDG-L0-60-011
The system SHALL run emptying the cart in a transaction.

#### Scenario: LDG-L0-60-011 holds
ID: SWHJ9-R-2573.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-011 is exercised
- **THEN** the system satisfies: The system SHALL run emptying the cart in a transaction.

### Requirement: Package the cart component with the client jar
ID: SWHJ9-R-0911
Recovered from: LDG-L0-60-018
The system SHALL package the cart component with the client jar `cart-ejb-client.jar`.

#### Scenario: LDG-L0-60-018 holds
ID: SWHJ9-R-0911.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-60-018 is exercised
- **THEN** the system satisfies: The system SHALL package the cart component with the client jar `cart-ejb-client.jar`.

### Requirement: SHALL, for each event handled for a session,
ID: SWHJ9-R-0919
Recovered from: LDG-L13-1-001
The system SHALL, for each event handled for a session, serialize calls, obtain the component manager held in the session, obtain the shopping controller for that session and return the response from processing the event, propagating any event exception to the caller. GIVEN the session holds no component manager WHEN an event is handled THEN the system SHALL fail with a null-pointer error, because no check is made.

#### Scenario: LDG-L13-1-001 holds
ID: SWHJ9-R-0919.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L13-1-001 is exercised
- **THEN** the system satisfies: The system SHALL, for each event handled for a session, serialize calls, obtain the component manager held in the session, obtain the shopping controller for that session and return the response from processing the event, propagating any event exception to the caller. GIVEN the session holds no component manager WHEN an event is handled THEN the system SHALL fail with a null-pointer error, because no check is made.

### Requirement: SHALL, GIVEN request parameter action is absent or
ID: SWHJ9-R-0912
Recovered from: LDG-L1-5-012
The system SHALL, GIVEN request parameter `action` is absent or any value other than `purchase`, `remove` or `update`, return no event. GIVEN `action` is `purchase`, THEN the system SHALL create an add-item cart event for request parameter `itemId`. GIVEN `action` is `remove`, THEN it SHALL create a delete-item cart event for `itemId`. The system SHALL create an HTTP session if none exists for any request.

#### Scenario: LDG-L1-5-012 holds
ID: SWHJ9-R-0912.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-5-012 is exercised
- **THEN** the system satisfies: The system SHALL, GIVEN request parameter `action` is absent or any value other than `purchase`, `remove` or `update`, return no event. GIVEN `action` is `purchase`, THEN the system SHALL create an add-item cart event for request parameter `itemId`. GIVEN `action` is `remove`, THEN it SHALL create a delete-item cart event for `itemId`. The system SHALL create an HTTP session if none exists for any request.

### Requirement: SHALL, GIVEN action is purchase or remove with
ID: SWHJ9-R-0913
Recovered from: LDG-L1-5-013
The system SHALL, GIVEN `action` is `purchase` or `remove` with `itemId` absent, create the event with a null item id and no validation. GIVEN `action` is `update`, THEN for each request parameter whose name starts with `itemQuantity_`, the system SHALL use the remainder as the item id and the value as the quantity, and build an update-items event from the map. Only the first value of each such parameter SHALL be used, negative quantities are not validated, and a quantity that is empty or not a valid integer SHALL be treated as `0`.

#### Scenario: LDG-L1-5-013 holds
ID: SWHJ9-R-0913.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-5-013 is exercised
- **THEN** the system satisfies: The system SHALL, GIVEN `action` is `purchase` or `remove` with `itemId` absent, create the event with a null item id and no validation. GIVEN `action` is `update`, THEN for each request parameter whose name starts with `itemQuantity_`, the system SHALL use the remainder as the item id and the value as the quantity, and build an update-items event from the map. Only the first value of each such parameter SHALL be used, negative quantities are not validated, and a quantity that is empty or not a valid integer SHALL be treated as `0`.

### Requirement: Perform no action at the end of cart
ID: SWHJ9-R-2574
Recovered from: LDG-L1-5-014
The system SHALL perform no action at the end of cart request handling.

#### Scenario: LDG-L1-5-014 holds
ID: SWHJ9-R-2574.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-5-014 is exercised
- **THEN** the system satisfies: The system SHALL perform no action at the end of cart request handling.

### Requirement: Return the number of cart items WHEN items
ID: SWHJ9-R-2575
Recovered from: LDG-L1-7-004
The system SHALL return the number of cart items WHEN items is not null, and otherwise SHALL return `0`.

#### Scenario: LDG-L1-7-004 holds
ID: SWHJ9-R-2575.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-7-004 is exercised
- **THEN** the system satisfies: The system SHALL return the number of cart items WHEN items is not null, and otherwise SHALL return `0`.

### Requirement: Return an iterator over the cart items GIVEN
ID: SWHJ9-R-2576
Recovered from: LDG-L1-7-005
The system SHALL return an iterator over the cart items. GIVEN items is null THEN the call SHALL fail with a NullPointerException.

#### Scenario: LDG-L1-7-005 holds
ID: SWHJ9-R-2576.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-7-005 is exercised
- **THEN** the system satisfies: The system SHALL return an iterator over the cart items. GIVEN items is null THEN the call SHALL fail with a NullPointerException.

### Requirement: Compute the cart total cost as the sum
ID: SWHJ9-R-0160
Recovered from: LDG-L1-7-006
The system SHALL compute the cart total cost as the sum of each item's total cost, starting at `0`, with no rounding. GIVEN items is null THEN the call SHALL fail with a NullPointerException.

#### Scenario: LDG-L1-7-006 holds
ID: SWHJ9-R-0160.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-7-006 is exercised
- **THEN** the system satisfies: The system SHALL compute the cart total cost as the sum of each item's total cost, starting at `0`, with no rounding. GIVEN items is null THEN the call SHALL fail with a NullPointerException.

### Requirement: SHALL, WHEN a cart is copied, make a
ID: SWHJ9-R-2577
Recovered from: LDG-L1-7-007
The system SHALL, WHEN a cart is copied, make a shallow copy that shares the source's items collection.

#### Scenario: LDG-L1-7-007 holds
ID: SWHJ9-R-2577.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-7-007 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN a cart is copied, make a shallow copy that shares the source's items collection.

### Requirement: SHALL, WHEN the cart is requested, return the
ID: SWHJ9-R-0914
Recovered from: LDG-L1-7-008
The system SHALL, WHEN the cart is requested, return the underlying items collection itself, which may be null.

#### Scenario: LDG-L1-7-008 holds
ID: SWHJ9-R-0914.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-7-008 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN the cart is requested, return the underlying items collection itself, which may be null.

### Requirement: SHALL, GIVEN a cart is created from a
ID: SWHJ9-R-2578
Recovered from: LDG-L1-7-024
The system SHALL, GIVEN a cart is created from a supplied collection, WHEN construction completes THEN hold that collection as the items of the cart.

#### Scenario: LDG-L1-7-024 holds
ID: SWHJ9-R-2578.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-7-024 is exercised
- **THEN** the system satisfies: The system SHALL, GIVEN a cart is created from a supplied collection, WHEN construction completes THEN hold that collection as the items of the cart.

### Requirement: SHALL, GIVEN a cart is created without any
ID: SWHJ9-R-2579
Recovered from: LDG-L1-7-025
The system SHALL, GIVEN a cart is created without any arguments, WHEN construction completes THEN hold a cart whose items collection is null.

#### Scenario: LDG-L1-7-025 holds
ID: SWHJ9-R-2579.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L1-7-025 is exercised
- **THEN** the system satisfies: The system SHALL, GIVEN a cart is created without any arguments, WHEN construction completes THEN hold a cart whose items collection is null.

### Requirement: Return the shopping cart from the session's shopping
ID: SWHJ9-R-2580
Recovered from: LDG-L11-1-002
The system SHALL return the shopping cart from the session's shopping controller facade. GIVEN an exception occurs while getting the cart, WHEN the cart is requested, THEN the system SHALL propagate the exception to the caller without catching it.

#### Scenario: LDG-L11-1-002 holds
ID: SWHJ9-R-2580.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L11-1-002 is exercised
- **THEN** the system satisfies: The system SHALL return the shopping cart from the session's shopping controller facade. GIVEN an exception occurs while getting the cart, WHEN the cart is requested, THEN the system SHALL propagate the exception to the caller without catching it.

### Requirement: SHALL, WHEN the web controller is destroyed, obtain
ID: SWHJ9-R-0916
Recovered from: LDG-L11-1-003
The system SHALL, WHEN the web controller is destroyed, obtain the component manager from the session attribute, obtain the shopping controller from it, and remove the shopping controller. GIVEN the component manager is absent (null), WHEN destroy is called, THEN the system SHALL fail with a null-pointer error that is not handled. GIVEN removal raises a remove error, WHEN destroy runs, THEN the system SHALL ignore the error (debug print only) and complete normally. GIVEN any other exception, THEN the system SHALL propagate it.

#### Scenario: LDG-L11-1-003 holds
ID: SWHJ9-R-0916.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L11-1-003 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN the web controller is destroyed, obtain the component manager from the session attribute, obtain the shopping controller from it, and remove the shopping controller. GIVEN the component manager is absent (null), WHEN destroy is called, THEN the system SHALL fail with a null-pointer error that is not handled. GIVEN removal raises a remove error, WHEN destroy runs, THEN the system SHALL ignore the error (debug print only) and complete normally. GIVEN any other exception, THEN the system SHALL propagate it.

### Requirement: Return as the screen the value of request
ID: SWHJ9-R-0897
Recovered from: LDG-L0-103-003
The system SHALL return as the screen the value of request parameter `referring_screen`, which is null if absent. GIVEN a non-empty parameter map WHEN a parameter key starts with the cache identifier followed by `_attribute_` THEN the system SHALL Base64-decode the first value and deserialize it, and SHALL ignore other parameters. GIVEN the cache identifier parameter is absent WHEN processing THEN only keys with the prefix `null_attribute_` SHALL match. GIVEN an empty parameter map THEN the system SHALL skip the loop and return the screen. WHEN deserialization succeeds THEN the system SHALL set the object as a request attribute named by the parameter name with the `cacheId_attribute_` prefix removed.

#### Scenario: LDG-L0-103-003 holds
ID: SWHJ9-R-0897.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-103-003 is exercised
- **THEN** the system satisfies: The system SHALL return as the screen the value of request parameter `referring_screen`, which is null if absent. GIVEN a non-empty parameter map WHEN a parameter key starts with the cache identifier followed by `_attribute_` THEN the system SHALL Base64-decode the first value and deserialize it, and SHALL ignore other parameters. GIVEN the cache identifier parameter is absent WHEN processing THEN only keys with the prefix `null_attribute_` SHALL match. GIVEN an empty parameter map THEN the system SHALL skip the loop and return the screen. WHEN deserialization succeeds THEN the system SHALL set the object as a request attribute named by the parameter name with the `cacheId_attribute_` prefix removed.

### Requirement: 'The system SHALL, WHEN deserialization throws an optional-data,
ID: SWHJ9-R-0898
Recovered from: LDG-L0-103-004
'The system SHALL, WHEN deserialization throws an optional-data, class-not-found or I/O exception, print the message to the error stream with prefix `ClientCacheLinkFlowHandler caught: `, skip that attribute and continue the loop; other runtime exceptions such as class-cast SHALL NOT be caught. GIVEN the cache identifier parameter is absent while the parameter map is non-empty THEN the prefix SHALL be `null_attribute_` and no null-pointer error SHALL occur. WHEN a decoded stream deserializes successfully THEN the system SHALL deserialize any serializable object from client-supplied data without class filtering and set it as a request attribute, and a later parameter with the same attribute name SHALL overwrite an earlier one. WHEN processing ends THEN the system SHALL return the screen from `referring_screen`, even if some attributes failed.'

#### Scenario: LDG-L0-103-004 holds
ID: SWHJ9-R-0898.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-103-004 is exercised
- **THEN** the system satisfies: 'The system SHALL, WHEN deserialization throws an optional-data, class-not-found or I/O exception, print the message to the error stream with prefix `ClientCacheLinkFlowHandler caught: `, skip that attribute and continue the loop; other runtime exceptions such as class-cast SHALL NOT be caught. GIVEN the cache identifier parameter is absent while the parameter map is non-empty THEN the prefix SHALL be `null_attribute_` and no null-pointer error SHALL occur. WHEN a decoded stream deserializes successfully THEN the system SHALL deserialize any serializable object from client-supplied data without class filtering and set it as a request attribute, and a later parameter with the same attribute name SHALL overwrite an earlier one. WHEN processing ends THEN the system SHALL return the screen from `referring_screen`, even if some attributes failed.'

### Requirement: Perform no action in the start and end
ID: SWHJ9-R-2531
Recovered from: LDG-L0-103-005
The system SHALL perform no action in the start and end hooks of the client state flow handler.

#### Scenario: LDG-L0-103-005 holds
ID: SWHJ9-R-2531.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L0-103-005 is exercised
- **THEN** the system satisfies: The system SHALL perform no action in the start and end hooks of the client state flow handler.

### Requirement: SHALL, WHEN the shopping controller is created, create
ID: SWHJ9-R-2590
Recovered from: LDG-L9-1-006
The system SHALL, WHEN the shopping controller is created, create the state machine and store the shopping client facade as an attribute.

#### Scenario: LDG-L9-1-006 holds
ID: SWHJ9-R-2590.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L9-1-006 is exercised
- **THEN** the system satisfies: The system SHALL, WHEN the shopping controller is created, create the state machine and store the shopping client facade as an attribute.

### Requirement: 'The system SHALL, WHEN the shopping client facade
ID: SWHJ9-R-2591
Recovered from: LDG-L9-1-007
'The system SHALL, WHEN the shopping client facade is not yet created, look up the home and create the facade once, caching it. WHEN a create failure occurs, or a service lookup failure occurs, the system SHALL fail with a general failure carrying the message `ShoppingControllerEJB: Failed to Create ShoppingClientFacade: caught ` followed by the cause.'

#### Scenario: LDG-L9-1-007 holds
ID: SWHJ9-R-2591.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L9-1-007 is exercised
- **THEN** the system satisfies: 'The system SHALL, WHEN the shopping client facade is not yet created, look up the home and create the facade once, caching it. WHEN a create failure occurs, or a service lookup failure occurs, the system SHALL fail with a general failure carrying the message `ShoppingControllerEJB: Failed to Create ShoppingClientFacade: caught ` followed by the cause.'

### Requirement: SHALL, for a cart action of type add
ID: SWHJ9-R-0922
Recovered from: LDG-L9-1-008
The system SHALL, for a cart action of type add item, add the item to the cart; for delete item, delete the item from the cart; for update items, update the quantity for each item id WHEN the items map is non-null, and do nothing for a null map. The system SHALL always return a `null` response. GIVEN an action type other than add item, delete item or update items THEN nothing SHALL be done and `null` returned.

#### Scenario: LDG-L9-1-008 holds
ID: SWHJ9-R-0922.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L9-1-008 is exercised
- **THEN** the system satisfies: The system SHALL, for a cart action of type add item, add the item to the cart; for delete item, delete the item from the cart; for update items, update the quantity for each item id WHEN the items map is non-null, and do nothing for a null map. The system SHALL always return a `null` response. GIVEN an action type other than add item, delete item or update items THEN nothing SHALL be done and `null` returned.

### Requirement: Start every newly constructed or created shopping cart
ID: SWHJ9-R-2581
Recovered from: LDG-L6-2-001
The system SHALL start every newly constructed or created shopping cart with no items (an empty map of item id to quantity).

#### Scenario: LDG-L6-2-001 holds
ID: SWHJ9-R-2581.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-001 is exercised
- **THEN** the system satisfies: The system SHALL start every newly constructed or created shopping cart with no items (an empty map of item id to quantity).

### Requirement: Use the US English locale (LocaleUS) for a
ID: SWHJ9-R-2582
Recovered from: LDG-L6-2-002
The system SHALL use the US English locale (`Locale.US`) for a cart until a locale is set, and SHALL replace it with the locale set afterwards.

#### Scenario: LDG-L6-2-002 holds
ID: SWHJ9-R-2582.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-002 is exercised
- **THEN** the system satisfies: The system SHALL use the US English locale (`Locale.US`) for a cart until a locale is set, and SHALL replace it with the locale set afterwards.

### Requirement: 'The system SHALL, for each item id in
ID: SWHJ9-R-3078
Recovered from: LDG-L6-2-003
'The system SHALL, for each item id in the cart, look up the item in the catalog using the cart locale and build a cart item with item id, product id, category, product name, attribute, cart quantity and list cost, and return the list of cart items. GIVEN the catalog lookup fails for an item WHEN the cart items are listed THEN the system SHALL skip that item silently (a message `ShoppingCartEJB caught: ` is printed to stdout), and SHALL still return the remaining items. The system SHALL return items in unspecified order.'

#### Scenario: LDG-L6-2-003 holds
ID: SWHJ9-R-3078.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-003 is exercised
- **THEN** the system satisfies: 'The system SHALL, for each item id in the cart, look up the item in the catalog using the cart locale and build a cart item with item id, product id, category, product name, attribute, cart quantity and list cost, and return the list of cart items. GIVEN the catalog lookup fails for an item WHEN the cart items are listed THEN the system SHALL skip that item silently (a message `ShoppingCartEJB caught: ` is printed to stdout), and SHALL still return the remaining items. The system SHALL return items in unspecified order.'

### Requirement: Set the quantity of an item added without
ID: SWHJ9-R-2583
Recovered from: LDG-L6-2-004
The system SHALL set the quantity of an item added without a quantity to `1`, replacing any existing quantity.

#### Scenario: LDG-L6-2-004 holds
ID: SWHJ9-R-2583.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-004 is exercised
- **THEN** the system satisfies: The system SHALL set the quantity of an item added without a quantity to `1`, replacing any existing quantity.

### Requirement: Set the quantity of an item added with
ID: SWHJ9-R-2584
Recovered from: LDG-L6-2-005
The system SHALL set the quantity of an item added with a quantity to that quantity, replacing (not adding to) any existing quantity, with no validation.

#### Scenario: LDG-L6-2-005 holds
ID: SWHJ9-R-2584.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-005 is exercised
- **THEN** the system satisfies: The system SHALL set the quantity of an item added with a quantity to that quantity, replacing (not adding to) any existing quantity, with no validation.

### Requirement: Remove an item from the cart when it
ID: SWHJ9-R-2585
Recovered from: LDG-L6-2-006
The system SHALL remove an item from the cart when it is deleted.

#### Scenario: LDG-L6-2-006 holds
ID: SWHJ9-R-2585.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-006 is exercised
- **THEN** the system satisfies: The system SHALL remove an item from the cart when it is deleted.

### Requirement: Set the item quantity to the new quantity
ID: SWHJ9-R-2586
Recovered from: LDG-L6-2-007
The system SHALL set the item quantity to the new quantity when it is greater than `0`. GIVEN the new quantity is `0` or less WHEN the quantity is updated THEN the system SHALL remove the item from the cart.

#### Scenario: LDG-L6-2-007 holds
ID: SWHJ9-R-2586.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-007 is exercised
- **THEN** the system satisfies: The system SHALL set the item quantity to the new quantity when it is greater than `0`. GIVEN the new quantity is `0` or less WHEN the quantity is updated THEN the system SHALL remove the item from the cart.

### Requirement: Report the cart count as the number of
ID: SWHJ9-R-2587
Recovered from: LDG-L6-2-008
The system SHALL report the cart count as the number of distinct items in the cart, not the total quantity.

#### Scenario: LDG-L6-2-008 holds
ID: SWHJ9-R-2587.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-008 is exercised
- **THEN** the system satisfies: The system SHALL report the cart count as the number of distinct items in the cart, not the total quantity.

### Requirement: Compute the cart subtotal as the sum of
ID: SWHJ9-R-3079
Recovered from: LDG-L6-2-009
The system SHALL compute the cart subtotal as the sum of unit cost times quantity over the cart items, starting from `0.0`, with no rounding, returned as a Double. The subtotal SHALL exclude any item whose catalog lookup failed, so it understates the cart. The branch returning `null` when the item list is null is unreachable, because the item list is never null.

#### Scenario: LDG-L6-2-009 holds
ID: SWHJ9-R-3079.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-009 is exercised
- **THEN** the system satisfies: The system SHALL compute the cart subtotal as the sum of unit cost times quantity over the cart items, starting from `0.0`, with no rounding, returned as a Double. The subtotal SHALL exclude any item whose catalog lookup failed, so it understates the cart. The branch returning `null` when the item list is null is unreachable, because the item list is never null.

### Requirement: Remove all items from the cart when it
ID: SWHJ9-R-2588
Recovered from: LDG-L6-2-010
The system SHALL remove all items from the cart when it is emptied.

#### Scenario: LDG-L6-2-010 holds
ID: SWHJ9-R-2588.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-010 is exercised
- **THEN** the system satisfies: The system SHALL remove all items from the cart when it is emptied.

### Requirement: Perform no action when the container sets the
ID: SWHJ9-R-0920
Recovered from: LDG-L6-2-016
The system SHALL perform no action when the container sets the session context or removes, activates or passivates a cart; the cart is held as a plain in-memory field.

#### Scenario: LDG-L6-2-016 holds
ID: SWHJ9-R-0920.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-016 is exercised
- **THEN** the system satisfies: The system SHALL perform no action when the container sets the session context or removes, activates or passivates a cart; the cart is held as a plain in-memory field.

### Requirement: Cart screen: Cart page titles and regions per locale
ID: SWHJ9-R-0923
Recovered from: PS-SHOPPING-SCRE-0001
The system SHALL show the shopping cart page using the default template with title `Cart` and the regions `banner`, `sidebar`, `body`, `mylist`, `advicebanner`, `footer`; in locale ja_JP the title is `Cart` and in locale zh_CN it is `购物筐`, each locale using its own template and region pages.

#### Scenario: PS-SHOPPING-SCRE-0001 holds
ID: SWHJ9-R-0923.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: The system SHALL show the shopping cart page using the default template with title `Cart` and the regions `banner`, `sidebar`, `body`, `mylist`, `advicebanner`, `footer`; in locale ja_JP the title is `Cart` and in locale zh_CN it is `购物筐`, each locale using its own template and region pages.

### Requirement: WHEN a request for cartdo is made the
ID: SWHJ9-R-0924
Recovered from: PS-SHOPPING-WORK-0001
WHEN a request for `cart.do` is made the system SHALL process the cart action and then show the shopping cart page.

#### Scenario: PS-SHOPPING-WORK-0001 holds
ID: SWHJ9-R-0924.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by PS-SHOPPING-WORK-0001 is exercised
- **THEN** the system satisfies: WHEN a request for `cart.do` is made the system SHALL process the cart action and then show the shopping cart page.

### Requirement: Without requiring sign-in
ID: SWHJ9-R-0925
Recovered from: WAF-CRT-WF-0001
GIVEN a request at `/cart` WHEN it is processed THEN the system SHALL run a cart handler and show the screen `CART`, without requiring sign-in.

#### Scenario: WAF-CRT-WF-0001 holds
ID: SWHJ9-R-0925.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by WAF-CRT-WF-0001 is exercised
- **THEN** the system satisfies: GIVEN a request at `/cart` WHEN it is processed THEN the system SHALL run a cart handler and show the screen `CART`, without requiring sign-in.

### Requirement: Cart screen: CART screen composition
ID: SWHJ9-R-0926
Recovered from: WAF-SCR-SCREEN-0004
The system SHALL provide the screen `CART` with the page title `Cart`, composed from the template parts banner, top index, body, pet footer, footer and a developer annotation panel.

#### Scenario: WAF-SCR-SCREEN-0004 holds
ID: SWHJ9-R-0926.01
- **GIVEN** the shopping cart screen
- **WHEN** the screen is requested and displayed
- **THEN** the screen satisfies: The system SHALL provide the screen `CART` with the page title `Cart`, composed from the template parts banner, top index, body, pet footer, footer and a developer annotation panel.

### Requirement: Refuse any write that leaves inventoryquantity below 0
ID: SWHJ9-R-0020
Recovered from: DDL-DM-ENT-0010
The system SHALL refuse any write that leaves `inventory.quantity` below `0`.

#### Scenario: DDL-DM-ENT-0010 holds
ID: SWHJ9-R-0020.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by DDL-DM-ENT-0010 is exercised
- **THEN** the system satisfies: The system SHALL refuse any write that leaves `inventory.quantity` below `0`.
