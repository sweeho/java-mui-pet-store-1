## ADDED Requirements

### Requirement: Create the shopping cart once and reuse it [SWHJ9-R-2589]
ID: SWHJ9-R-2589
Recovered from: LDG-L8-1-009
GIVEN no shopping cart exists for the session WHEN the shopping cart is requested THEN the system SHALL create it once, keep it and return the same cart on later requests. GIVEN the creation of the cart fails THEN the system SHALL fail with the message `ShoppingClientFacade: failed to create cart: caught ` followed by the cause. GIVEN the cart service cannot be found THEN the system SHALL fail with the message `ShoppingClientFacade: failed to look up name of cart: caught ` followed by the cause.

#### Scenario: Cart created once
ID: SWHJ9-R-2589.02
- **GIVEN** a session without a cart
- **WHEN** the cart is requested twice
- **THEN** the same cart is returned both times and only one cart was created

#### Scenario: Creation fails
ID: SWHJ9-R-2589.03
- **GIVEN** a session where creating the cart fails
- **WHEN** the cart is requested
- **THEN** the request fails with `ShoppingClientFacade: failed to create cart: caught ` followed by the cause

#### Scenario: Service not found
ID: SWHJ9-R-2589.04
- **GIVEN** a session where the cart service cannot be found
- **WHEN** the cart is requested
- **THEN** the request fails with `ShoppingClientFacade: failed to look up name of cart: caught ` followed by the cause

### Requirement: Cart change to empty the cart [SWHJ9-R-2537]
ID: SWHJ9-R-2537
Recovered from: LDG-L0-16-005
The system SHALL, when a cart change is created with only a kind of change (used to empty the cart), record that kind, set the quantity to 1 and set no item id.

#### Scenario: Kind only
ID: SWHJ9-R-2537.02
- **GIVEN** a cart change created with only a kind
- **WHEN** it is read
- **THEN** it has that kind, quantity 1 and no item id

### Requirement: Cart change for one item [SWHJ9-R-2538]
ID: SWHJ9-R-2538
Recovered from: LDG-L0-16-006
The system SHALL, when a cart change is created with a kind of change and an item id, record both and keep the quantity at the default 1.

#### Scenario: Kind and item
ID: SWHJ9-R-2538.02
- **GIVEN** a cart change created with kind add and item I
- **WHEN** it is read
- **THEN** it has that kind, item I and quantity 1

### Requirement: Cart change with a quantity [SWHJ9-R-2539]
ID: SWHJ9-R-2539
Recovered from: LDG-L0-16-007
The system SHALL, when a cart change is created with a kind of change, an item id and a quantity, record all three.

#### Scenario: Kind, item and quantity
ID: SWHJ9-R-2539.02
- **GIVEN** a cart change created with kind add, item I and quantity 5
- **WHEN** it is read
- **THEN** it has that kind, item I and quantity 5

### Requirement: Create a cart change from a map of quantities [SWHJ9-R-0899]
ID: SWHJ9-R-0899
Recovered from: LDG-L0-16-008
The system SHALL, when a cart change is created with a kind of change and a map of item id to quantity, hold those quantities as given, set no single item id, and leave the single quantity at 1. The system SHALL NOT itself enforce removal of items whose quantity is 0.

#### Scenario: Map held
ID: SWHJ9-R-0899.02
- **GIVEN** a kind of change and a map {A:2, B:0}
- **WHEN** the cart change is created
- **THEN** it holds A:2 and B:0, has no item id and its quantity is 1

### Requirement: Update-items change copies the quantities [SWHJ9-R-2540]
ID: SWHJ9-R-2540
Recovered from: LDG-L0-16-009
The system SHALL, when an update-items cart change is created from a map of item id to quantity, hold its own copy of that map, so that later changes to the supplied map do not affect the cart change.

#### Scenario: Copy independent
ID: SWHJ9-R-2540.02
- **GIVEN** an update-items change created from map {A:2}
- **WHEN** the supplied map is later changed to {A:9}
- **THEN** the cart change still holds A:2

### Requirement: Cart change defaults and no validation [SWHJ9-R-0900]
ID: SWHJ9-R-0900
Recovered from: LDG-L0-16-020
The system SHALL give a cart change no kind of change until one is supplied, and SHALL NOT validate the kind, the item id or the quantity when creating it, so a quantity of zero or a negative number is accepted. A cart change not created from a map of quantities SHALL hold no map.

#### Scenario: Negative quantity accepted
ID: SWHJ9-R-0900.02
- **GIVEN** a cart change request with quantity -3
- **WHEN** the cart change is created
- **THEN** it holds -3 without refusal

#### Scenario: No map
ID: SWHJ9-R-0900.03
- **GIVEN** a cart change created for a single item
- **WHEN** its map of quantities is read
- **THEN** there is none

### Requirement: Empty-cart order failure carries its message [SWHJ9-R-0901]
ID: SWHJ9-R-0901
Recovered from: LDG-L0-17-011
The system SHALL, when an empty-cart order failure is created with a message, keep that message and return it when asked. Creating the failure SHALL NOT check the cart or cause any other failure.

#### Scenario: Message kept
ID: SWHJ9-R-0901.02
- **GIVEN** an empty-cart order failure created with the message 'cart empty'
- **WHEN** its message is requested
- **THEN** 'cart empty' is returned

### Requirement: Empty-cart order failure message has no default [SWHJ9-R-0902]
ID: SWHJ9-R-0902
Recovered from: LDG-L0-17-013
The system SHALL return exactly the message stored in an empty-cart order failure when it is requested, and no default text.

#### Scenario: No default text
ID: SWHJ9-R-0902.02
- **GIVEN** an empty-cart order failure created with a given message
- **WHEN** its message is requested
- **THEN** exactly that message is returned, with nothing added

### Requirement: Show the English cart page [SWHJ9-R-3074]
ID: SWHJ9-R-3074
Recovered from: LDG-L0-23-004
The system SHALL show `Your Shopping Cart is Empty.` WHEN the cart holds no items. WHEN the cart is not empty, the system SHALL format currency for the US locale en_US, show the title `Shopping Cart`, and list the items in a form. The update button of the form SHALL submit the quantities to update the cart, and the `Remove` link of an item SHALL remove that item from the cart.

#### Scenario: Empty cart
ID: SWHJ9-R-3074.02
- **GIVEN** a cart with no items
- **WHEN** the cart page is shown
- **THEN** the page shows `Your Shopping Cart is Empty.`

#### Scenario: Cart with items
ID: SWHJ9-R-3074.03
- **GIVEN** a cart with items
- **WHEN** the cart page is shown
- **THEN** the page has the title `Shopping Cart`, lists the items and shows currency in en_US format

#### Scenario: Update quantities
ID: SWHJ9-R-3074.04
- **GIVEN** the cart page with items
- **WHEN** the user changes a quantity and presses the update button
- **THEN** the cart holds the new quantity

#### Scenario: Remove an item
ID: SWHJ9-R-3074.05
- **GIVEN** the cart page with an item
- **WHEN** the user follows the `Remove` link of that item
- **THEN** the item is no longer in the cart

### Requirement: Show the cart in English [SWHJ9-R-2550]
ID: SWHJ9-R-2550
Recovered from: LDG-L0-23-005
The system SHALL show for each cart item a link to the item with its attribute and name, a `Remove` link that removes the item, a quantity input with maximum length 10 and the unit cost as currency prefixed with @. The system SHALL show an `Update Cart` button, `Total:` with the subtotal as currency, and a `Check Out` link to order information entry.

#### Scenario: Item row
ID: SWHJ9-R-2550.02
- **GIVEN** a cart with one item
- **WHEN** the page is shown
- **THEN** the item link, `Remove`, a quantity input limited to 10 characters and @ with the unit cost are shown

#### Scenario: Footer
ID: SWHJ9-R-2550.03
- **GIVEN** a non-empty cart
- **WHEN** the page is shown
- **THEN** `Update Cart`, `Total:` with the subtotal and `Check Out` are shown

#### Scenario: Check out
ID: SWHJ9-R-2550.04
- **GIVEN** the cart page
- **WHEN** the user follows `Check Out`
- **THEN** the order information entry is shown

### Requirement: Fail the request when shopping cannot be set up [SWHJ9-R-0915]
ID: SWHJ9-R-0915
Recovered from: LDG-L10-1-010
The system SHALL give each web session one shopping controller, created on first need and reused afterwards. When it cannot be created, the request SHALL fail with a general failure error carrying the message of the underlying cause, and no shopping controller SHALL be kept for the session.

#### Scenario: Reuse
ID: SWHJ9-R-0915.02
- **GIVEN** a session that already has a shopping controller
- **WHEN** shopping is requested again
- **THEN** the same controller is used

#### Scenario: Creation fails
ID: SWHJ9-R-0915.03
- **GIVEN** a session without a controller and a creation failure with message M
- **WHEN** shopping is requested
- **THEN** a general failure error with message M is raised and the session keeps no controller

### Requirement: Give every new session a cart [SWHJ9-R-0917]
ID: SWHJ9-R-0917
Recovered from: LDG-L12-1-001
The system SHALL, when a web session is initialised or created, store the component manager in it and store the shopping cart in it, replacing any earlier cart of that session. When the cart cannot be obtained, the failure SHALL be passed on to the caller.

#### Scenario: Cart provided
ID: SWHJ9-R-0917.02
- **GIVEN** a new session
- **WHEN** it is initialised
- **THEN** the session holds the component manager and a cart

#### Scenario: Cart replaced
ID: SWHJ9-R-0917.03
- **GIVEN** a session already holding a cart
- **WHEN** it is initialised again
- **THEN** the session holds the newly obtained cart

#### Scenario: Cart lookup fails
ID: SWHJ9-R-0917.04
- **GIVEN** the cart cannot be obtained
- **WHEN** the session is initialised
- **THEN** the failure reaches the caller

### Requirement: Show the cart in Chinese [SWHJ9-R-0909]
ID: SWHJ9-R-0909
Recovered from: LDG-L0-40-004
The system SHALL, when the cart holds no items, show `购物筐是空的。`. When the cart is not empty it SHALL show the title `购物筐` and a form that submits the quantities to update the cart, with currency formatted for zh_CN. For each item it SHALL show a row with a link to the item whose text is the item attribute followed by the item name, a remove link `删除` that removes that item, a quantity text input (maximum length 10, size 3), and `@` with the unit cost as currency.

#### Scenario: Empty cart
ID: SWHJ9-R-0909.02
- **GIVEN** a cart with no items in Chinese
- **WHEN** the page is shown
- **THEN** `购物筐是空的。` is shown

#### Scenario: Item row
ID: SWHJ9-R-0909.03
- **GIVEN** a cart with one item
- **WHEN** the page is shown
- **THEN** the title `购物筐` and a row with item link, `删除`, quantity input and `@` with zh_CN currency are shown

#### Scenario: Remove link
ID: SWHJ9-R-0909.04
- **GIVEN** a cart with one item
- **WHEN** the user follows `删除`
- **THEN** that item is removed from the cart

### Requirement: Cart footer with validated quantity entry [SWHJ9-R-3072]
ID: SWHJ9-R-3072
Recovered from: LDG-L0-40-005
The system SHALL show a footer row with an update button `更新购物筐`, the label `总计：` and the subtotal formatted as currency, and a checkout link `付款` to the order information screen. The quantity inputs SHALL accept at most 10 characters and only whole numbers of 0 or more, and the system SHALL show an immediate message for an invalid entry before the form is submitted.

#### Scenario: Footer content
ID: SWHJ9-R-3072.02
- **GIVEN** a cart with items
- **WHEN** the cart is shown
- **THEN** the footer shows the button `更新购物筐`, `总计：` with the subtotal as currency, and the link `付款` to the order information screen

#### Scenario: Invalid quantity
ID: SWHJ9-R-3072.03
- **GIVEN** the cart form is shown
- **WHEN** the user enters abc or -1 in a quantity input
- **THEN** a message is shown at once and the form is not submitted

#### Scenario: Valid quantity
ID: SWHJ9-R-3072.04
- **GIVEN** the cart form is shown
- **WHEN** the user enters 0 or 4 in a quantity input
- **THEN** no message is shown and the form can be submitted

### Requirement: Show the cart in Japanese with ja_JP locale [SWHJ9-R-2551]
ID: SWHJ9-R-2551
Recovered from: LDG-L0-29-001
The system SHALL, when the cart holds no items, show `ショッピングカートには何も入ってません。`. When it is not empty, the system SHALL show the title `ショッピングカート`, use the ja_JP locale for the page, and submit the cart form to update the cart quantities.

#### Scenario: Empty
ID: SWHJ9-R-2551.02
- **GIVEN** an empty cart
- **WHEN** the Japanese page is shown
- **THEN** `ショッピングカートには何も入ってません。` is shown

#### Scenario: Not empty
ID: SWHJ9-R-2551.03
- **GIVEN** a cart with items
- **WHEN** the page is shown
- **THEN** the title `ショッピングカート` is shown with ja_JP formatting

#### Scenario: Submit
ID: SWHJ9-R-2551.04
- **GIVEN** changed quantities
- **WHEN** the form is submitted
- **THEN** the cart quantities are updated

### Requirement: Show cart items in Japanese [SWHJ9-R-0908]
ID: SWHJ9-R-0908
Recovered from: LDG-L0-29-002
The system SHALL, for each cart item, show a link to the item with its attribute and name, a remove link labelled `削除`, a quantity text input (maximum length 10, size 3) prefilled with the item's current quantity, then ` @` followed by the unit cost formatted as Japanese (ja_JP) currency. The system SHALL NOT validate the quantity in the browser.

#### Scenario: Item row
ID: SWHJ9-R-0908.02
- **GIVEN** a Japanese cart page with an item of quantity 2
- **WHEN** the page is shown
- **THEN** the row has the item link, the link `削除`, a quantity input holding 2 and ` @` with the unit cost in ja_JP currency

#### Scenario: Input limits
ID: SWHJ9-R-0908.03
- **GIVEN** the quantity input
- **WHEN** a user types
- **THEN** at most 10 characters are accepted and no browser-side validation message appears

### Requirement: Japanese cart footer [SWHJ9-R-2552]
ID: SWHJ9-R-2552
Recovered from: LDG-L0-29-003
The system SHALL, when the cart is not empty, show an update button `カートを更新`, the label `総合計:` with the subtotal as currency, and a checkout link `チェクアウトへ` leading to the order information screen.

#### Scenario: Footer
ID: SWHJ9-R-2552.02
- **GIVEN** a non-empty cart
- **WHEN** the Japanese page is shown
- **THEN** `カートを更新`, `総合計:` with the subtotal and `チェクアウトへ` are shown

#### Scenario: Checkout
ID: SWHJ9-R-2552.03
- **GIVEN** the Japanese cart page
- **WHEN** the user follows `チェクアウトへ`
- **THEN** the order information screen is shown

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

### Requirement: Describe a cart item [SWHJ9-R-3077]
ID: SWHJ9-R-3077
Recovered from: LDG-L0-59-010
The system SHALL hold the quantity of a cart item as a whole number and its unit cost as a decimal number, SHALL make the category, item id, product id, name, attribute, quantity and unit cost readable, and SHALL offer no way to change any of them after the cart item is created.

#### Scenario: Read a cart item
ID: SWHJ9-R-3077.02
- **GIVEN** a cart item created with category, item id, product id, name, attribute, quantity 2 and unit cost 9.5
- **WHEN** its values are read
- **THEN** all seven values are returned as created

#### Scenario: No change
ID: SWHJ9-R-3077.03
- **GIVEN** a created cart item
- **WHEN** a change of its quantity or unit cost is attempted
- **THEN** the system offers no way to do it and the values stay as created

### Requirement: Keep a cart per customer [SWHJ9-R-2565]
ID: SWHJ9-R-2565
Recovered from: LDG-L0-60-001
The system SHALL keep a separate shopping cart for each customer across that customer's requests, and SHALL carry the caller's identity to the components it calls.

#### Scenario: Separate carts
ID: SWHJ9-R-2565.02
- **GIVEN** two customers each adding an item
- **WHEN** each views their cart
- **THEN** each sees only their own item

#### Scenario: Cart persists
ID: SWHJ9-R-2565.03
- **GIVEN** a customer who added an item
- **WHEN** the customer makes a later request
- **THEN** the item is still in the cart

### Requirement: Cart operations open to every caller [SWHJ9-R-0158]
ID: SWHJ9-R-0158
Recovered from: LDG-L0-60-003
The system SHALL allow any caller to use every shopping cart operation without a role restriction.

#### Scenario: Caller without a role
ID: SWHJ9-R-0158.02
- **GIVEN** a caller who holds no role
- **WHEN** the caller adds an item to the cart
- **THEN** the item is added and no authorization refusal occurs

#### Scenario: Caller with a role
ID: SWHJ9-R-0158.03
- **GIVEN** a caller who holds some role
- **WHEN** the caller reads the cart subtotal
- **THEN** the subtotal is returned

### Requirement: Run every cart operation in a transaction [SWHJ9-R-0159]
ID: SWHJ9-R-0159
Recovered from: LDG-L0-60-010
The system SHALL run every shopping cart operation, whether it changes the cart or only reads it, as one transaction, so that its effects are all or nothing.

#### Scenario: Failed change leaves the cart unchanged
ID: SWHJ9-R-0159.02
- **GIVEN** a cart holding items
- **WHEN** a cart change fails part-way
- **THEN** the cart is exactly as it was before the change

#### Scenario: Read sees a consistent cart
ID: SWHJ9-R-0159.03
- **GIVEN** a cart holding items
- **WHEN** the subtotal is requested
- **THEN** the result reflects only fully completed changes

### Requirement: Handle session events one at a time [SWHJ9-R-0919]
ID: SWHJ9-R-0919
Recovered from: LDG-L13-1-001
The system SHALL process the events of one session one at a time, using the session's component manager and shopping controller, and return the response of the event. A failure of the event SHALL be passed on to the caller. When the session holds no component manager, handling SHALL fail with a null-pointer error.

#### Scenario: Event handled
ID: SWHJ9-R-0919.02
- **GIVEN** a session with a component manager
- **WHEN** an event is handled
- **THEN** the response of the event is returned

#### Scenario: Event fails
ID: SWHJ9-R-0919.03
- **GIVEN** an event that fails
- **WHEN** it is handled
- **THEN** the failure reaches the caller

#### Scenario: No component manager
ID: SWHJ9-R-0919.04
- **GIVEN** a session without a component manager
- **WHEN** an event is handled
- **THEN** a null-pointer error occurs

#### Scenario: Concurrent events
ID: SWHJ9-R-0919.05
- **GIVEN** two events for the same session at once
- **WHEN** both are handled
- **THEN** one finishes before the other starts

### Requirement: Turn a cart request into a cart change [SWHJ9-R-0912]
ID: SWHJ9-R-0912
Recovered from: LDG-L1-5-012
The system SHALL, when a cart request asks to purchase an item, create an add-item change for the given item id, and when it asks to remove an item, create a delete-item change for the given item id. A request that asks for neither, or that asks for no action, SHALL create no change. The system SHALL create a web session for any such request if none exists.

#### Scenario: Purchase
ID: SWHJ9-R-0912.02
- **GIVEN** a request to purchase item I
- **WHEN** it is processed
- **THEN** an add-item change for I is created

#### Scenario: Remove
ID: SWHJ9-R-0912.03
- **GIVEN** a request to remove item I
- **WHEN** it is processed
- **THEN** a delete-item change for I is created

#### Scenario: Unknown or no action
ID: SWHJ9-R-0912.04
- **GIVEN** a request with an unknown action or none
- **WHEN** it is processed
- **THEN** no change is created

#### Scenario: Session created
ID: SWHJ9-R-0912.05
- **GIVEN** a request without a session
- **WHEN** it is processed
- **THEN** a session exists afterwards

### Requirement: Read quantity updates and reject bad quantities [SWHJ9-R-0913]
ID: SWHJ9-R-0913
Recovered from: LDG-L1-5-013
The system SHALL, when a purchase or remove request has no item id, create the change with no item id and no validation. When a request updates the cart, the system SHALL read each submitted item quantity (the first value for each item) and build an update-items change from them. A quantity that is empty, not a whole number or negative SHALL be rejected with a message, and the cart's existing quantity for that item SHALL be kept.

#### Scenario: Valid update
ID: SWHJ9-R-0913.02
- **GIVEN** a cart with item A at quantity 1
- **WHEN** the user submits quantity 4 for A
- **THEN** the update change holds A:4

#### Scenario: Non-numeric quantity
ID: SWHJ9-R-0913.03
- **GIVEN** a cart with item A at quantity 1
- **WHEN** the user submits `abc` for A
- **THEN** a message is shown and A keeps quantity 1

#### Scenario: Empty quantity
ID: SWHJ9-R-0913.04
- **GIVEN** a cart with item A at quantity 3
- **WHEN** the user submits an empty quantity for A
- **THEN** a message is shown and A keeps quantity 3

#### Scenario: Negative quantity
ID: SWHJ9-R-0913.05
- **GIVEN** a cart with item A at quantity 3
- **WHEN** the user submits -1 for A
- **THEN** a message is shown and A keeps quantity 3

#### Scenario: Purchase without item id
ID: SWHJ9-R-0913.06
- **GIVEN** a purchase request without an item id
- **WHEN** it is processed
- **THEN** a change with no item id is created

### Requirement: Report the number of items in the cart [SWHJ9-R-2575]
ID: SWHJ9-R-2575
Recovered from: LDG-L1-7-004
The system SHALL return the number of items in the cart, and SHALL return 0 when the cart holds no items.

#### Scenario: Cart with items
ID: SWHJ9-R-2575.02
- **GIVEN** a cart holding three different items
- **WHEN** the number of items is requested
- **THEN** the system returns 3

#### Scenario: Cart without items
ID: SWHJ9-R-2575.03
- **GIVEN** a cart holding no items
- **WHEN** the number of items is requested
- **THEN** the system returns 0

### Requirement: List the items of a cart, also when it is empty [SWHJ9-R-2576]
ID: SWHJ9-R-2576
Recovered from: LDG-L1-7-005
The system SHALL return the items of the cart as a list. A cart with no items SHALL return an empty item list and a total cost of 0, and SHALL NOT fail.

#### Scenario: List a cart with items
ID: SWHJ9-R-2576.02
- **GIVEN** a cart holding two items
- **WHEN** the items are requested
- **THEN** the system returns both items

#### Scenario: List an empty cart
ID: SWHJ9-R-2576.03
- **GIVEN** a cart that has no items
- **WHEN** the items and the total cost are requested
- **THEN** the system returns an empty list and a total cost of 0 without any failure

### Requirement: Compute the cart total cost [SWHJ9-R-0160]
ID: SWHJ9-R-0160
Recovered from: LDG-L1-7-006
The system SHALL compute the cart total cost as the sum of each item's total cost, starting at 0, with no rounding. A cart with no items SHALL return an empty item list and a total cost of 0 instead of failing.

#### Scenario: Total of several items
ID: SWHJ9-R-0160.02
- **GIVEN** a cart with two items whose total costs are 2.5 and 1.25
- **WHEN** the total cost is requested
- **THEN** the total is 3.75 with no rounding

#### Scenario: Empty cart total
ID: SWHJ9-R-0160.03
- **GIVEN** a cart with no items
- **WHEN** the total cost and the item list are requested
- **THEN** the total is 0, the item list is empty and no failure occurs

### Requirement: Copy a cart sharing its items [SWHJ9-R-2577]
ID: SWHJ9-R-2577
Recovered from: LDG-L1-7-007
The system SHALL, when a cart is copied, produce a cart that holds the same items as the source and shares them with it, so that a change to the items made through either cart is seen through the other.

#### Scenario: Copy holds the same items
ID: SWHJ9-R-2577.02
- **GIVEN** a cart holding two items
- **WHEN** the cart is copied
- **THEN** the copy lists the same two items

#### Scenario: Change is shared
ID: SWHJ9-R-2577.03
- **GIVEN** a cart and its copy
- **WHEN** an item is added through the copy
- **THEN** the source cart also lists that item

### Requirement: Create a cart from a given set of items [SWHJ9-R-2578]
ID: SWHJ9-R-2578
Recovered from: LDG-L1-7-024
The system SHALL, when a cart is created from a supplied collection of items, hold that collection as the items of the cart.

#### Scenario: Create from a collection
ID: SWHJ9-R-2578.02
- **GIVEN** a collection of three items
- **WHEN** a cart is created from it
- **THEN** the cart lists those three items

### Requirement: Start a new cart empty [SWHJ9-R-2579]
ID: SWHJ9-R-2579
Recovered from: LDG-L1-7-025
The system SHALL, when a cart is created without any items supplied, create an empty cart with zero items, an empty item list and a subtotal of 0, and SHALL NOT fail when any of these is requested.

#### Scenario: New cart is empty
ID: SWHJ9-R-2579.02
- **GIVEN** a cart created without any items
- **WHEN** the item count, the item list and the subtotal are requested
- **THEN** the count is 0, the list is empty and the subtotal is 0, with no failure

### Requirement: Return the shopping cart of the session and pass on failures [SWHJ9-R-2580]
ID: SWHJ9-R-2580
Recovered from: LDG-L11-1-002
The system SHALL return the shopping cart of the session when it is requested. WHEN obtaining the cart fails, the system SHALL fail the request with the same error and SHALL NOT hide it or replace it with another result.

#### Scenario: Cart is returned
ID: SWHJ9-R-2580.02
- **GIVEN** a session with a shopping cart
- **WHEN** the cart is requested
- **THEN** the system returns that cart

#### Scenario: Failure is passed on
ID: SWHJ9-R-2580.03
- **GIVEN** a session for which obtaining the cart fails
- **WHEN** the cart is requested
- **THEN** the request fails with the error of that failure

### Requirement: Release shopping resources when the session ends [SWHJ9-R-0916]
ID: SWHJ9-R-0916
Recovered from: LDG-L11-1-003
The system SHALL, when the web controller of a session is destroyed, release the session's shopping controller. A failure to release it SHALL be ignored, and the destruction SHALL complete normally. Any other failure SHALL be passed on to the caller. If the session has no component manager, the destruction SHALL fail with an unhandled null-pointer error.

#### Scenario: Normal release
ID: SWHJ9-R-0916.02
- **GIVEN** a session with a component manager and a shopping controller
- **WHEN** the web controller is destroyed
- **THEN** the shopping controller is released

#### Scenario: Release failure
ID: SWHJ9-R-0916.03
- **GIVEN** releasing the shopping controller fails with a removal error
- **WHEN** the web controller is destroyed
- **THEN** the error is ignored and destruction completes

#### Scenario: No component manager
ID: SWHJ9-R-0916.04
- **GIVEN** a session with no component manager
- **WHEN** the web controller is destroyed
- **THEN** an unhandled null-pointer error occurs

### Requirement: Accept only trusted client-supplied state [SWHJ9-R-0897]
ID: SWHJ9-R-0897
Recovered from: LDG-L0-103-003
The system SHALL return the referring screen supplied with the request, or no screen when none is supplied. The system SHALL accept an item of client-supplied state only if it is a known, allowed kind of data and, ideally, its integrity is protected so that it cannot be forged or altered; the system SHALL reject any other content. The system SHALL handle a request without a cache identifier safely and without an error. A request with no client-supplied state SHALL just return the referring screen.

#### Scenario: Allowed protected state accepted
ID: SWHJ9-R-0897.02
- **GIVEN** a request carrying a state item of an allowed kind with valid integrity protection
- **WHEN** the request is processed
- **THEN** the state item is made available to the request and the referring screen is returned

#### Scenario: Forged or unknown state rejected
ID: SWHJ9-R-0897.03
- **GIVEN** a request carrying a state item that is not an allowed kind or whose protection is invalid
- **WHEN** the request is processed
- **THEN** the item is not made available and the referring screen is still returned

#### Scenario: No cache identifier
ID: SWHJ9-R-0897.04
- **GIVEN** a request with other parameters but no cache identifier
- **WHEN** the request is processed
- **THEN** no error occurs and no state item is accepted

#### Scenario: No referring screen
ID: SWHJ9-R-0897.05
- **GIVEN** a request without a referring screen
- **WHEN** the request is processed
- **THEN** no screen is returned and no error occurs

### Requirement: Log rejected client state and carry on [SWHJ9-R-0898]
ID: SWHJ9-R-0898
Recovered from: LDG-L0-103-004
The system SHALL, when any client-supplied state item cannot be read or is rejected, record the failure in the application's normal security and error log, not accept that item, and still return the referring screen, without exposing technical details to the user. A later item with the same name SHALL replace an earlier accepted one.

#### Scenario: Unreadable item
ID: SWHJ9-R-0898.02
- **GIVEN** a request with one unreadable state item and one valid one
- **WHEN** the request is processed
- **THEN** the failure is logged, the valid item is accepted, the unreadable one is not, and the referring screen is returned

#### Scenario: No technical details shown
ID: SWHJ9-R-0898.03
- **GIVEN** a request with a rejected state item
- **WHEN** the response is shown
- **THEN** the user sees no technical error details

#### Scenario: Same name twice
ID: SWHJ9-R-0898.04
- **GIVEN** two valid items with the same name
- **WHEN** the request is processed
- **THEN** the later one is the one made available

### Requirement: Apply cart changes [SWHJ9-R-0922]
ID: SWHJ9-R-0922
Recovered from: LDG-L9-1-008
The system SHALL apply a cart change by its kind: add item adds the item to the cart; delete item removes the item; update items sets the quantity of each item id in the map, and does nothing when the map is absent. For any other kind the system SHALL do nothing. The system SHALL always return no response content.

#### Scenario: Add
ID: SWHJ9-R-0922.02
- **GIVEN** an add-item change for I
- **WHEN** applied
- **THEN** I is in the cart

#### Scenario: Delete
ID: SWHJ9-R-0922.03
- **GIVEN** a cart with I
- **WHEN** a delete-item change for I is applied
- **THEN** I is not in the cart

#### Scenario: Update
ID: SWHJ9-R-0922.04
- **GIVEN** a cart with A:1
- **WHEN** an update change {A:3} is applied
- **THEN** A has quantity 3

#### Scenario: Update with no map
ID: SWHJ9-R-0922.05
- **GIVEN** an update change with no map
- **WHEN** applied
- **THEN** the cart is unchanged

#### Scenario: Other kind
ID: SWHJ9-R-0922.06
- **GIVEN** a change of another kind such as emptying
- **WHEN** applied
- **THEN** the cart is unchanged and no response content is returned

### Requirement: Start every new cart with no items [SWHJ9-R-2581]
ID: SWHJ9-R-2581
Recovered from: LDG-L6-2-001
The system SHALL start every newly created shopping cart with no items.

#### Scenario: New cart has no items
ID: SWHJ9-R-2581.02
- **GIVEN** a shopping cart that has just been created
- **WHEN** its items are requested
- **THEN** the cart holds no items

### Requirement: Default and set the cart locale [SWHJ9-R-2582]
ID: SWHJ9-R-2582
Recovered from: LDG-L6-2-002
The system SHALL use the US English locale en_US for a cart until a locale is set, and SHALL replace it with the locale set afterwards.

#### Scenario: Default locale
ID: SWHJ9-R-2582.02
- **GIVEN** a cart for which no locale was set
- **WHEN** its locale is requested
- **THEN** the locale is en_US

#### Scenario: Locale replaced
ID: SWHJ9-R-2582.03
- **GIVEN** a cart for which the locale ja_JP is set
- **WHEN** its locale is requested
- **THEN** the locale is ja_JP

### Requirement: List the cart items from the catalog [SWHJ9-R-3078]
ID: SWHJ9-R-3078
Recovered from: LDG-L6-2-003
The system SHALL, for each item in the cart, look up the item in the catalog using the cart locale and return a cart item with its item id, product id, category, product name, attribute, cart quantity and list cost. The items SHALL be returned in no specified order. GIVEN the catalog lookup fails for an item WHEN the cart items are listed THEN the system SHALL NOT silently drop that item: the caller SHALL be told that the item could not be looked up.

#### Scenario: List items
ID: SWHJ9-R-3078.02
- **GIVEN** a cart with two items known to the catalog
- **WHEN** the cart items are listed
- **THEN** two cart items are returned, each with item id, product id, category, product name, attribute, cart quantity and list cost

#### Scenario: Lookup fails
ID: SWHJ9-R-3078.03
- **GIVEN** a cart with two items of which the catalog lookup of one fails
- **WHEN** the cart items are listed
- **THEN** the result tells the caller that the one item could not be looked up and does not omit it silently

### Requirement: Set the quantity of an item added without
ID: SWHJ9-R-2583
Recovered from: LDG-L6-2-004
The system SHALL set the quantity of an item added without a quantity to `1`, replacing any existing quantity.

#### Scenario: LDG-L6-2-004 holds
ID: SWHJ9-R-2583.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-004 is exercised
- **THEN** the system satisfies: The system SHALL set the quantity of an item added without a quantity to `1`, replacing any existing quantity.

### Requirement: Add an item with a quantity of at least 1 [SWHJ9-R-2584]
ID: SWHJ9-R-2584
Recovered from: LDG-L6-2-005
The system SHALL, when an item is added with a quantity, require the quantity to be at least 1 and set the quantity of the item to it, replacing and not adding to any existing quantity. A quantity of 0 or a negative quantity SHALL be rejected and the cart SHALL stay unchanged.

#### Scenario: Valid quantity replaces
ID: SWHJ9-R-2584.02
- **GIVEN** a cart holding item A with quantity 2
- **WHEN** item A is added with quantity 5
- **THEN** the cart holds item A with quantity 5

#### Scenario: Zero rejected
ID: SWHJ9-R-2584.03
- **GIVEN** a cart without item A
- **WHEN** item A is added with quantity 0
- **THEN** the request is rejected and the cart still holds no item A

#### Scenario: Negative rejected
ID: SWHJ9-R-2584.04
- **GIVEN** a cart without item A
- **WHEN** item A is added with quantity -3
- **THEN** the request is rejected and the cart still holds no item A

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

### Requirement: Compute the cart subtotal and show incomplete lookups [SWHJ9-R-3079]
ID: SWHJ9-R-3079
Recovered from: LDG-L6-2-009
The system SHALL compute the cart subtotal as the sum of unit cost times quantity over the cart items, with no rounding, and a subtotal of 0 for a cart with no items. GIVEN any cart item cannot be looked up in the catalog THEN the system SHALL show the problem and SHALL NOT present the subtotal as complete, and SHALL NOT silently exclude that item from the total.

#### Scenario: Sum of items
ID: SWHJ9-R-3079.02
- **GIVEN** a cart with an item at unit cost 2.5 quantity 2 and an item at unit cost 1.25 quantity 1
- **WHEN** the subtotal is requested
- **THEN** the subtotal is 6.25

#### Scenario: Empty cart
ID: SWHJ9-R-3079.03
- **GIVEN** a cart with no items
- **WHEN** the subtotal is requested
- **THEN** the subtotal is 0

#### Scenario: Item not found
ID: SWHJ9-R-3079.04
- **GIVEN** a cart where the lookup of one item fails
- **WHEN** the subtotal is shown
- **THEN** the problem is shown and the subtotal is not presented as complete

### Requirement: Remove all items from the cart when it
ID: SWHJ9-R-2588
Recovered from: LDG-L6-2-010
The system SHALL remove all items from the cart when it is emptied.

#### Scenario: LDG-L6-2-010 holds
ID: SWHJ9-R-2588.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by LDG-L6-2-010 is exercised
- **THEN** the system satisfies: The system SHALL remove all items from the cart when it is emptied.

### Requirement: Provide the cart screen with localized titles [SWHJ9-R-0923]
ID: SWHJ9-R-0923
Recovered from: PS-SHOPPING-SCRE-0001
The system SHALL provide a cart screen titled `Cart` for en_US, `Cart` for ja_JP and `购物筐` for zh_CN, made of banner, sidebar, body and footer plus a list of items (mylist) and an advice banner.

#### Scenario: English title
ID: SWHJ9-R-0923.02
- **GIVEN** a user with locale en_US
- **WHEN** the cart screen is shown
- **THEN** the title is `Cart`

#### Scenario: Japanese title
ID: SWHJ9-R-0923.03
- **GIVEN** locale ja_JP
- **WHEN** the cart screen is shown
- **THEN** the title is `Cart`

#### Scenario: Chinese title
ID: SWHJ9-R-0923.04
- **GIVEN** locale zh_CN
- **WHEN** the cart screen is shown
- **THEN** the title is `购物筐`

#### Scenario: Parts
ID: SWHJ9-R-0923.05
- **GIVEN** the cart screen
- **WHEN** shown
- **THEN** banner, sidebar, body, footer, mylist and advice banner appear

### Requirement: Process a cart request and show the cart [SWHJ9-R-0924]
ID: SWHJ9-R-0924
Recovered from: PS-SHOPPING-WORK-0001
The system SHALL, when the cart is requested, process the requested cart change and then show the cart screen.

#### Scenario: Cart request
ID: SWHJ9-R-0924.02
- **GIVEN** a request to purchase item I
- **WHEN** the cart is requested
- **THEN** I is added and the cart screen is shown

### Requirement: Show the cart without sign-in [SWHJ9-R-0925]
ID: SWHJ9-R-0925
Recovered from: WAF-CRT-WF-0001
The system SHALL, when the cart is requested, handle the cart request and show the cart screen, without requiring the user to sign in.

#### Scenario: Anonymous user
ID: SWHJ9-R-0925.02
- **GIVEN** a visitor who has not signed in
- **WHEN** the visitor requests the cart
- **THEN** the cart screen is shown with no sign-in prompt

### Requirement: Cart screen layout [SWHJ9-R-0926]
ID: SWHJ9-R-0926
Recovered from: WAF-SCR-SCREEN-0004
The system SHALL show the cart screen with the page title `Cart`, made of a banner, a top index, a body with the cart, a pet footer, a footer and a developer annotation panel.

#### Scenario: Layout
ID: SWHJ9-R-0926.02
- **GIVEN** the cart screen
- **WHEN** shown
- **THEN** the title is `Cart` and the banner, top index, body, pet footer, footer and annotation panel appear

### Requirement: Refuse any write that leaves inventoryquantity below 0
ID: SWHJ9-R-0020
Recovered from: DDL-DM-ENT-0010
The system SHALL refuse any write that leaves `inventory.quantity` below `0`.

#### Scenario: DDL-DM-ENT-0010 holds
ID: SWHJ9-R-0020.01
- **GIVEN** the shopping-cart capability is in operation
- **WHEN** the behaviour described by DDL-DM-ENT-0010 is exercised
- **THEN** the system satisfies: The system SHALL refuse any write that leaves `inventory.quantity` below `0`.
