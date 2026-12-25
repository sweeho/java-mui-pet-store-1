## ADDED Requirements

### Requirement: Update stored contact info [LDG-L0-14-014]
ID: SWHJ9-R-1327
Recovered from: LDG-L0-14-014
The system SHALL, WHEN contact info is saved with changes, update the stored contact info identified by its id with the purchase order it belongs to, its address, email, family name, given name and telephone.

#### Scenario: Change is saved
ID: SWHJ9-R-1327.02
- **GIVEN** stored contact info with telephone 111
- **WHEN** the telephone is changed to 222 and saved
- **THEN** reading the contact info returns telephone 222 and its other values unchanged

### Requirement: Load stored contact info [LDG-L0-14-015]
ID: SWHJ9-R-1328
Recovered from: LDG-L0-14-015
The system SHALL, WHEN contact info is requested by its id, return the stored purchase order link, address, email, family name, given name and telephone of that contact info.

#### Scenario: Existing contact info
ID: SWHJ9-R-1328.02
- **GIVEN** stored contact info with a known id
- **WHEN** it is requested by that id
- **THEN** all its stored values are returned

### Requirement: Remove stored contact info [LDG-L0-14-016]
ID: SWHJ9-R-1329
Recovered from: LDG-L0-14-016
The system SHALL, WHEN contact info is removed by its id, delete that contact info so that it can no longer be found.

#### Scenario: Removal
ID: SWHJ9-R-1329.02
- **GIVEN** stored contact info with a known id
- **WHEN** it is removed by that id
- **THEN** requesting it by that id finds nothing

### Requirement: Create stored contact info [LDG-L0-14-017]
ID: SWHJ9-R-1330
Recovered from: LDG-L0-14-017
The system SHALL, WHEN contact info is created, store seven values: its id, the purchase order it belongs to, its address, email, family name, given name and telephone.

#### Scenario: Creation
ID: SWHJ9-R-1330.02
- **GIVEN** values for all seven items
- **WHEN** contact info is created
- **THEN** requesting it by its id returns all seven values

### Requirement: Update stored address [LDG-L0-14-021]
ID: SWHJ9-R-1332
Recovered from: LDG-L0-14-021
The system SHALL, WHEN an address is saved with changes, update the stored address identified by its id with its reverse key, city, country, state, street line 1, street line 2 and zip code.

#### Scenario: Change is saved
ID: SWHJ9-R-1332.02
- **GIVEN** a stored address with city Paris
- **WHEN** the city is changed to Lyon and saved
- **THEN** reading the address returns city Lyon and its other values unchanged

### Requirement: Load stored address [LDG-L0-14-022]
ID: SWHJ9-R-1333
Recovered from: LDG-L0-14-022
The system SHALL, WHEN an address is requested by its id, return its stored values: reverse key, city, country, state, street line 1, street line 2 and zip code.

#### Scenario: Existing address
ID: SWHJ9-R-1333.02
- **GIVEN** a stored address with a known id
- **WHEN** it is requested by that id
- **THEN** all its stored values are returned

### Requirement: Remove stored address [LDG-L0-14-023]
ID: SWHJ9-R-1334
Recovered from: LDG-L0-14-023
The system SHALL, WHEN an address is removed by its id, delete that address so that it can no longer be found.

#### Scenario: Removal
ID: SWHJ9-R-1334.02
- **GIVEN** a stored address with a known id
- **WHEN** it is removed by that id
- **THEN** requesting it by that id finds nothing

### Requirement: Create stored address [LDG-L0-14-024]
ID: SWHJ9-R-1335
Recovered from: LDG-L0-14-024
The system SHALL, WHEN an address is created, store eight values: its id, reverse key, city, country, state, street line 1, street line 2 and zip code.

#### Scenario: Creation
ID: SWHJ9-R-1335.02
- **GIVEN** values for all eight items
- **WHEN** an address is created
- **THEN** requesting it by its id returns all eight values

### Requirement: Require contact and card data to create an order [LDG-L0-17-001]
ID: SWHJ9-R-0367
Recovered from: LDG-L0-17-001
The system SHALL NOT create an order unless bill-to contact info, ship-to contact info and a credit card are all supplied, SHALL report each missing one to the customer, and SHALL store the supplied ones with the order event.

#### Scenario: All three supplied
ID: SWHJ9-R-0367.02
- **GIVEN** bill-to, ship-to and a credit card
- **WHEN** the order is created
- **THEN** the order is created holding all three

#### Scenario: Credit card missing
ID: SWHJ9-R-0367.03
- **GIVEN** bill-to and ship-to but no credit card
- **WHEN** the order is created
- **THEN** no order is created and the customer is told the credit card is missing

#### Scenario: Ship-to missing
ID: SWHJ9-R-0367.04
- **GIVEN** bill-to and a credit card but no ship-to
- **WHEN** the order is created
- **THEN** no order is created and the customer is told the ship-to contact info is missing

### Requirement: Keep email and order id of a placed order [LDG-L0-17-004]
ID: SWHJ9-R-1339
Recovered from: LDG-L0-17-004
WHEN the result of a placed order is created with an email address and an order id, the system SHALL keep both so that they can be shown to the customer afterwards.

#### Scenario: Keep values
ID: SWHJ9-R-1339.02
- **GIVEN** email a@b.com and order id 42
- **WHEN** the result of the order is created and later shown
- **THEN** it shows email a@b.com and order id 42

### Requirement: Requirement name the order event response java:comp/env/param/event/OrderEvent. [LDG-L0-17-006]
ID: SWHJ9-R-1341
Recovered from: LDG-L0-17-006
The system SHALL name the order event response `java:comp/env/param/event/OrderEvent`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1341.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL name the order event response `java:comp/env/param/event/OrderEvent`.

### Requirement: Report the order id and email of a placed order [LDG-L0-17-015]
ID: SWHJ9-R-0369
Recovered from: LDG-L0-17-015
WHEN an order has been placed, the system SHALL report the order id and the email address of that order, exactly as they were recorded for it.

#### Scenario: Report placed order
ID: SWHJ9-R-0369.02
- **GIVEN** an order placed with id 42 and email a@b.com
- **WHEN** the result of the order is read
- **THEN** id 42 and email a@b.com are returned

### Requirement: Carry the refusal message for missing form data [LDG-L0-18-004]
ID: SWHJ9-R-1342
Recovered from: LDG-L0-18-004
WHEN a form is refused because required data is missing, the system SHALL carry a message and the list of the missing form fields to the error page shown to the customer.

#### Scenario: Error page content
ID: SWHJ9-R-1342.02
- **GIVEN** a form with a missing city
- **WHEN** it is refused
- **THEN** the error page shows the message and lists the missing city field

### Requirement: Report the message and missing fields of a refused form [LDG-L0-18-013]
ID: SWHJ9-R-0370
Recovered from: LDG-L0-18-013
WHEN a form is refused because data is missing, the system SHALL report the message of the refusal and the list of the missing fields, as they were recorded for it.

#### Scenario: Report refusal
ID: SWHJ9-R-0370.02
- **GIVEN** a form refused with message `Missing Address Data` and missing fields City and Telephone Number
- **WHEN** the refusal is read
- **THEN** the message and the list City, Telephone Number are returned

### Requirement: Show the empty cart order error [LDG-L0-23-006]
ID: SWHJ9-R-1347
Recovered from: LDG-L0-23-006
The system SHALL, WHEN an order is placed with an empty cart, show the heading `Order Error`, the message `The Shopping Cart is Empty and the order could not be placed.` and the note `You may have arrived at this page as a result of re-submitting the same order. If this is the case your order has been placed and you should receive confirmation of your order shortly.`

#### Scenario: Empty cart
ID: SWHJ9-R-1347.02
- **GIVEN** a customer with an empty cart
- **WHEN** the customer places an order
- **THEN** the heading, message and note are shown, and the note spells the word `confirmation`

### Requirement: Write a contact record to XML [LDG-L4-4-015]
ID: SWHJ9-R-2897
Recovered from: LDG-L4-4-015
The system SHALL write a contact record as a `ContactInfo` element holding in order `FamilyName`, `GivenName`, the address, `Email` and `Phone`. WHEN the address or the email is missing, the system SHALL still write the record without error and leave the missing part out or empty.

#### Scenario: Complete record
ID: SWHJ9-R-2897.02
- **GIVEN** a contact record with all parts
- **WHEN** it is written to XML
- **THEN** a ContactInfo element with the five parts in that order is produced

#### Scenario: Missing address
ID: SWHJ9-R-2897.03
- **GIVEN** a contact record without address
- **WHEN** it is written to XML
- **THEN** the element is produced without error and the address is empty or left out

#### Scenario: Missing email
ID: SWHJ9-R-2897.04
- **GIVEN** a contact record without email
- **WHEN** it is written to XML
- **THEN** the element is produced without error and the email is empty or left out

### Requirement: Read a contact record from XML [LDG-L4-4-016]
ID: SWHJ9-R-2898
Recovered from: LDG-L4-4-016
WHEN a document node is an element named `ContactInfo`, the system SHALL read from it in order `FamilyName`, `GivenName`, `Address`, `Email` and `Phone`, reading the address as an address. WHEN the address or the email is missing, the system SHALL still read the record without error and leave the missing part empty. WHEN the node is not an element named `ContactInfo`, the system SHALL refuse it with the document error `ContactInfo element expected.`.

#### Scenario: Valid element
ID: SWHJ9-R-2898.02
- **GIVEN** a ContactInfo element with all parts
- **WHEN** it is read
- **THEN** a contact record with all parts is returned

#### Scenario: Missing email or address
ID: SWHJ9-R-2898.03
- **GIVEN** a ContactInfo element without Email or Address
- **WHEN** it is read
- **THEN** a contact record is returned without error and the missing part is empty

#### Scenario: Wrong element
ID: SWHJ9-R-2898.04
- **GIVEN** an element named Other
- **WHEN** it is read
- **THEN** the document error `ContactInfo element expected.` is raised

### Requirement: Show a contact record as text [LDG-L4-4-017]
ID: SWHJ9-R-1385
Recovered from: LDG-L4-4-017
The system SHALL present a contact record as the text `ContactInfo[familyName=..., givenName=..., address=..., email=..., phone=...]`, with each value in place of the dots. WHEN the address or the email of the contact record is missing, the system SHALL still produce the text without error and leave the missing part out or show it empty.

#### Scenario: Complete contact record
ID: SWHJ9-R-1385.02
- **GIVEN** a contact record with family name, given name, address, email and phone
- **WHEN** it is printed as text
- **THEN** the text has the form ContactInfo[familyName=..., givenName=..., address=..., email=..., phone=...] with the values filled in

#### Scenario: Contact record without address
ID: SWHJ9-R-1385.03
- **GIVEN** a contact record that has no address
- **WHEN** it is printed as text
- **THEN** the text is produced without error and the address part is empty or left out

#### Scenario: Contact record without email
ID: SWHJ9-R-1385.04
- **GIVEN** a contact record that has no email
- **WHEN** it is printed as text
- **THEN** the text is produced without error and the email part is empty or left out

### Requirement: Validate a credit card when it is created [LDG-L4-5-001]
ID: SWHJ9-R-0068
Recovered from: LDG-L4-5-001
WHEN a credit card is created with a number, type and expiry date, the system SHALL reject a card whose number is blank or malformed, whose type is not an offered card type, or whose expiry date is in the past or not in month/year form, and SHALL tell the customer which field is wrong; otherwise it SHALL store the number, type and expiry date as given.

#### Scenario: Create a valid card
ID: SWHJ9-R-0068.02
- **GIVEN** a well formed number, an offered card type and a future expiry date in month/year form
- **WHEN** the card is created
- **THEN** the card is stored with those values

#### Scenario: Blank number rejected
ID: SWHJ9-R-0068.03
- **GIVEN** a blank card number
- **WHEN** the card is created
- **THEN** no card is created and the customer is told the card number is wrong

#### Scenario: Unknown card type rejected
ID: SWHJ9-R-0068.04
- **GIVEN** a card type that is not offered
- **WHEN** the card is created
- **THEN** no card is created and the customer is told the card type is wrong

#### Scenario: Past expiry date rejected
ID: SWHJ9-R-0068.05
- **GIVEN** an expiry date in the past
- **WHEN** the card is created
- **THEN** no card is created and the customer is told the expiry date is wrong

#### Scenario: Expiry date not month/year rejected
ID: SWHJ9-R-0068.06
- **GIVEN** an expiry date that is not in month/year form
- **WHEN** the card is created
- **THEN** no card is created and the customer is told the expiry date is wrong

### Requirement: Create a credit card from card data [LDG-L4-5-002]
ID: SWHJ9-R-0069
Recovered from: LDG-L4-5-002
WHEN a credit card is created from existing credit card data, the system SHALL give the new card the same card number, card type and expiry date as that data and SHALL do nothing further after creation.

#### Scenario: New card copies the data
ID: SWHJ9-R-0069.02
- **GIVEN** credit card data with number, type and expiry date
- **WHEN** a credit card is created from it
- **THEN** the new card has the same number, type and expiry date

### Requirement: Return the expiry month of a card [LDG-L4-5-004]
ID: SWHJ9-R-2884
Recovered from: LDG-L4-5-004
GIVEN an expiry date that contains a slash, the system SHALL return the text before the slash as the expiry month, as it is, without validating its format. GIVEN an expiry date that is missing or has no month/year separator, the system SHALL report the expiry as missing or invalid and SHALL NOT substitute month `01` and year 2010.

#### Scenario: Expiry with slash
ID: SWHJ9-R-2884.02
- **GIVEN** an expiry date 10/2009
- **WHEN** the expiry month is read
- **THEN** 10 is returned

#### Scenario: Expiry without slash
ID: SWHJ9-R-2884.03
- **GIVEN** an expiry date with no slash
- **WHEN** the expiry month is read
- **THEN** the expiry is reported as invalid and no default month is used

#### Scenario: Expiry missing
ID: SWHJ9-R-2884.04
- **GIVEN** a card with no expiry date
- **WHEN** the expiry month is read
- **THEN** the expiry is reported as missing

### Requirement: Report the credit card expiry year [LDG-L4-5-005]
ID: SWHJ9-R-0070
Recovered from: LDG-L4-5-005
GIVEN an expiry date that contains a slash, the system SHALL return the text after the slash as the expiry year. GIVEN an expiry date that is missing or has no month/year separator, the system SHALL report the expiry as missing or invalid and SHALL NOT substitute month 01 and year 2010.

#### Scenario: Year after the slash
ID: SWHJ9-R-0070.02
- **GIVEN** an expiry date 07/2029
- **WHEN** the expiry year is read
- **THEN** the year is 2029

#### Scenario: Missing expiry date reported
ID: SWHJ9-R-0070.03
- **GIVEN** a card with no expiry date
- **WHEN** the expiry year is read
- **THEN** the expiry is reported as missing or invalid and no year 2010 is returned

#### Scenario: No separator reported
ID: SWHJ9-R-0070.04
- **GIVEN** an expiry date 072029
- **WHEN** the expiry year is read
- **THEN** the expiry is reported as invalid and no year 2010 is returned

### Requirement: Return credit card data on request [LDG-L4-5-006]
ID: SWHJ9-R-1387
Recovered from: LDG-L4-5-006
WHEN the data of a saved credit card is requested, the system SHALL return the card number, the card type and the expiry date of that card.

#### Scenario: Request saved card data
ID: SWHJ9-R-1387.02
- **GIVEN** a saved credit card with a number, a type and an expiry date
- **WHEN** its data is requested
- **THEN** the answer holds the card number, the card type and the expiry date

### Requirement: Check each submitted credit card field on its own [LDG-L5-2-004]
ID: SWHJ9-R-0071
Recovered from: LDG-L5-2-004
WHEN a customer submits a credit card, the system SHALL check the card number, card type, expiry month and expiry year each on its own value and SHALL report every blank one by its own label (Credit Card, Credit Card Type, Credit Card Expiry Month, Credit Card Expiry Year) before accepting the card. WHEN all are present the system SHALL build the expiry date as month/year and create the credit card from number, type and expiry date.

#### Scenario: All fields present
ID: SWHJ9-R-0071.02
- **GIVEN** number, type, month 07 and year 2029
- **WHEN** the card is submitted
- **THEN** the card is created with expiry date 07/2029

#### Scenario: Only the year is blank
ID: SWHJ9-R-0071.03
- **GIVEN** number, type and month filled and the year blank
- **WHEN** the card is submitted
- **THEN** only Credit Card Expiry Year is reported and the card is not accepted

#### Scenario: Only the type is blank
ID: SWHJ9-R-0071.04
- **GIVEN** number, month and year filled and the type blank
- **WHEN** the card is submitted
- **THEN** only Credit Card Type is reported and the card is not accepted

#### Scenario: Everything blank
ID: SWHJ9-R-0071.05
- **GIVEN** all four values blank
- **WHEN** the card is submitted
- **THEN** Credit Card, Credit Card Type, Credit Card Expiry Month and Credit Card Expiry Year are all reported

### Requirement: Check the contact fields of a form and list missing ones [LDG-L5-2-005]
ID: SWHJ9-R-1388
Recovered from: LDG-L5-2-005
WHEN family name, given name, street address, city, state or province, postal code or telephone is blank after trimming spaces, the system SHALL add its label to the list of missing fields: `Last Name`, `First Name`, `Street Address`, `City`, `State or Province`, `Postal Code`, `Telephone Number`. The label for the state or province SHALL read exactly `State or Province` with no suffix. The system SHALL store the second address line as empty WHEN it is blank. The system SHALL treat country as optional and SHALL NOT validate it. The system SHALL trim the email and use it WHEN present, otherwise store it as empty; the email is not required.

#### Scenario: Blank state or province
ID: SWHJ9-R-1388.02
- **GIVEN** a form where the state or province is blank
- **WHEN** the contact fields are checked
- **THEN** the list of missing fields contains exactly `State or Province`

#### Scenario: Blank required fields
ID: SWHJ9-R-1388.03
- **GIVEN** a form where family name, given name, street address, city, postal code and telephone are all blank
- **WHEN** the contact fields are checked
- **THEN** the list holds `Last Name`, `First Name`, `Street Address`, `City`, `Postal Code`, `Telephone Number`

#### Scenario: Optional fields
ID: SWHJ9-R-1388.04
- **GIVEN** a form with all required fields filled, a blank second address line, no country and an email with surrounding spaces
- **WHEN** the contact fields are checked
- **THEN** nothing is missing, the second line is stored empty, the country is not validated and the email is stored trimmed

#### Scenario: No email
ID: SWHJ9-R-1388.05
- **GIVEN** a form with all required fields filled and no email
- **WHEN** the contact fields are checked
- **THEN** nothing is missing and the email is stored as empty

### Requirement: Refuse incomplete contact data at sign-up [LDG-L5-2-006]
ID: SWHJ9-R-0377
Recovered from: LDG-L5-2-006
WHEN any required contact field is missing or absent, the system SHALL show the missing-fields message `Missing Address Data` with the list of missing fields, SHALL NOT create the customer account and SHALL NOT sign the user on; absent form values SHALL be treated as missing and SHALL NOT cause a crash. WHEN all required fields are present, the system SHALL build the contact info with its address.

#### Scenario: Missing field reported
ID: SWHJ9-R-0377.02
- **GIVEN** a sign-up with the last name empty
- **WHEN** it is submitted
- **THEN** the message Missing Address Data lists Last Name, no account is created and the user is not signed on

#### Scenario: Absent value treated as missing
ID: SWHJ9-R-0377.03
- **GIVEN** a sign-up submission without the credit card values at all
- **WHEN** it is submitted
- **THEN** the missing values are reported and no error page from a crash appears

#### Scenario: Complete data accepted
ID: SWHJ9-R-0377.04
- **GIVEN** all required fields present
- **WHEN** it is submitted
- **THEN** contact info with its address is built

### Requirement: Build an order from the order form [LDG-L5-3-001]
ID: SWHJ9-R-2899
Recovered from: LDG-L5-3-001
WHEN the order form is submitted, the system SHALL read the shipper contact info from the billing section fields and the receiver contact info from the shipping section fields. The system SHALL always use the credit card with number `1234-2334`, type `Duke Express` and expiry `10/2001`. WHEN all required contact fields are present, the system SHALL build an order holding shipper, receiver and card. WHEN the shipper or receiver contact info is incomplete, the system SHALL NOT place the order and SHALL report the missing fields of both the shipper and the receiver together. Absent form values SHALL be treated as missing.

#### Scenario: Complete form
ID: SWHJ9-R-2899.02
- **GIVEN** a form with complete billing and shipping fields
- **WHEN** it is submitted
- **THEN** an order is built with shipper, receiver and the card 1234-2334, Duke Express, 10/2001

#### Scenario: Both incomplete
ID: SWHJ9-R-2899.03
- **GIVEN** a form missing the city in billing and the telephone in shipping
- **WHEN** it is submitted
- **THEN** no order is placed and both missing fields are reported together

#### Scenario: Absent values
ID: SWHJ9-R-2899.04
- **GIVEN** a form with no shipping values at all
- **WHEN** it is submitted
- **THEN** no order is placed and the shipping fields are reported as missing without a crash

### Requirement: Required contact fields and their messages [LDG-L5-3-002]
ID: SWHJ9-R-0378
Recovered from: LDG-L5-3-002
The system SHALL treat family name, given name, street address 1, city, postal code, telephone and state or province as required after trimming spaces, and SHALL list when empty respectively `Last Name`, `First Name`, `Street Address`, `City`, `Postal Code`, `Telephone Number` and `State or Province`. The state or province message SHALL read `State or Province`, optionally saying in plain words whether it is for the shipper or the receiver, and SHALL NOT carry an internal suffix. The system SHALL treat street address 2 as optional and store it as empty when blank, SHALL NOT require country, and SHALL trim email when present, store it as empty otherwise, and never require it.

#### Scenario: Missing last name
ID: SWHJ9-R-0378.02
- **GIVEN** family name of only spaces
- **WHEN** submitted
- **THEN** Last Name is listed as missing

#### Scenario: State message without suffix
ID: SWHJ9-R-0378.03
- **GIVEN** an empty state for the shipping section
- **WHEN** submitted
- **THEN** the list holds State or Province, with no suffix such as _b

#### Scenario: Optional fields
ID: SWHJ9-R-0378.04
- **GIVEN** street address 2, country and email empty
- **WHEN** submitted
- **THEN** none of them is reported as missing

#### Scenario: Email trimmed
ID: SWHJ9-R-0378.05
- **GIVEN** an email with surrounding spaces
- **WHEN** submitted
- **THEN** the stored email has no surrounding spaces

### Requirement: Report missing shipper and receiver data together [LDG-L5-3-003]
ID: SWHJ9-R-0379
Recovered from: LDG-L5-3-003
WHEN the shipper or receiver contact info is incomplete, the system SHALL NOT place the order and SHALL report the missing fields for both the shipper and the receiver together under the message `Missing Address Data`; absent form values other than email SHALL be treated as missing and SHALL NOT cause a crash. WHEN all required fields are present, the system SHALL build an address and contact info with family name, given name, address, email and telephone.

#### Scenario: Both incomplete
ID: SWHJ9-R-0379.02
- **GIVEN** shipper city and receiver postal code missing
- **WHEN** the order is submitted
- **THEN** no order is placed and both missing fields are reported together

#### Scenario: Absent value
ID: SWHJ9-R-0379.03
- **GIVEN** a submission without the receiver telephone value at all
- **WHEN** it is submitted
- **THEN** the telephone is reported as missing and no crash occurs

#### Scenario: Complete data
ID: SWHJ9-R-0379.04
- **GIVEN** all required shipper and receiver fields present
- **WHEN** submitted
- **THEN** contact info is built with its address and the order proceeds

### Requirement: Show the order result on the order completion page [LDG-L5-3-004]
ID: SWHJ9-R-1389
Recovered from: LDG-L5-3-004
WHEN an order has been handled, the system SHALL make the result of that order, its order id and e-mail address, available to the page shown to the customer, so that the page can display them.

#### Scenario: Result shown after order
ID: SWHJ9-R-1389.02
- **GIVEN** an order that has been placed with an order id and an e-mail address
- **WHEN** the order completion page is shown
- **THEN** the page displays that order id and that e-mail address

### Requirement: Requirement use the DTD public id -//Sun Microsystems, [LDG-L3-5-003]
ID: SWHJ9-R-1382
Recovered from: LDG-L3-5-003
The system SHALL use the DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD CreditCard 1.1//EN` for credit card XML.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1382.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL use the DTD public id `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD CreditCard 1.1//EN` for credit card XML.

### Requirement: Requirement use the DTD system id /com/sun/j2ee/blueprints/creditcard/rsrc/schemas/CreditCard.dtd for [LDG-L3-5-004]
ID: SWHJ9-R-1383
Recovered from: LDG-L3-5-004
The system SHALL use the DTD system id `/com/sun/j2ee/blueprints/creditcard/rsrc/schemas/CreditCard.dtd` for credit card XML.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1383.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL use the DTD system id `/com/sun/j2ee/blueprints/creditcard/rsrc/schemas/CreditCard.dtd` for credit card XML.

### Requirement: Requirement use the XML element names CreditCard, CardNumber, [LDG-L3-5-005]
ID: SWHJ9-R-1384
Recovered from: LDG-L3-5-005
The system SHALL use the XML element names `CreditCard`, `CardNumber`, `ExpiryDate` and `CardType` for credit card XML.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1384.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL use the XML element names `CreditCard`, `CardNumber`, `ExpiryDate` and `CardType` for credit card XML.

### Requirement: Hold credit card values as given [LDG-L3-5-006]
ID: SWHJ9-R-2895
Recovered from: LDG-L3-5-006
The system SHALL hold the card number, card type and expiry date given when a credit card record is created, or set later, exactly as given. WHEN a credit card record is created without values, the system SHALL hold none of the three.

#### Scenario: Created with values
ID: SWHJ9-R-2895.02
- **GIVEN** a number, a type and an expiry date
- **WHEN** a credit card record is created
- **THEN** it holds exactly those three values

#### Scenario: Created empty
ID: SWHJ9-R-2895.03
- **GIVEN** no values
- **WHEN** a credit card record is created
- **THEN** number, type and expiry date are all unset

#### Scenario: Value changed later
ID: SWHJ9-R-2895.04
- **GIVEN** an existing record
- **WHEN** a new card type is set
- **THEN** the record holds the new type

### Requirement: Requirement The system SHALL, WHEN a credit card [LDG-L3-5-007]
ID: SWHJ9-R-2896
Recovered from: LDG-L3-5-007
The system SHALL, WHEN a credit card is converted to XML, create a `CreditCard` element with children `CardNumber`, `CardType`, `ExpiryDate`, in that order.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2896.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is converted to XML
- **THEN** The system SHALL, WHEN a credit card is converted to XML, create a `CreditCard` element with children `CardNumber`, `CardType`, `ExpiryDate`, in that order.

### Requirement: Requirement The system SHALL, GIVEN a node that [LDG-L3-5-008]
ID: SWHJ9-R-2882
Recovered from: LDG-L3-5-008
The system SHALL, GIVEN a node that is an element named `CreditCard`, read `CardNumber`, `CardType`, `ExpiryDate` in that order. GIVEN a node that is not an element or whose tag name is not `CreditCard`, the system SHALL fail with an XML document error `CreditCard element expected.`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2882.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a node that is an element named `CreditCard`
- **THEN** The system SHALL, GIVEN a node that is an element named `CreditCard`, read `CardNumber`, `CardType`, `ExpiryDate` in that order. GIVEN a node that is not an element or whose tag name is not `CreditCard`, the system SHALL fail with an XML document error `CreditCard element expected.`.

### Requirement: Screen show the order completion page with the [LDG-L0-37-005]
ID: SWHJ9-R-1351
Recovered from: LDG-L0-37-005
The system SHALL show the order completion page with the heading `Your Order is Complete`, the text `Your order Id is` followed by the order id, the text `You should receive a confirmation e-mail soon at` followed by the order e-mail address, and the message `Thank you for shopping with the Java Pet Store Demo.`

#### Scenario: Screen is used
ID: SWHJ9-R-1351.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL show the order completion page with the heading `Your Order is Complete`, the text `Your order Id is` followed by the order id, the text `You should receive a confirmation e-mail soon at` followed by the order e-mail address, and the message `Thank you for shopping with the Java Pet Store Demo.`

### Requirement: Show the Chinese order error page [LDG-L0-40-006]
ID: SWHJ9-R-0374
Recovered from: LDG-L0-40-006
The system SHALL show the Chinese order error page with a red heading `订购错误！`, the text `您的货物筐是空的，无法完成订购。`, and an explanation beginning `产生这个错误的原因有可能是你重复发送了同一个订购信息，如果是这个原因你会很快收到`, meaning that the error may come from resubmitting the same order, in which case a confirmation arrives shortly. The page SHALL always show the heading and the empty-cart message; the decision to show it is made outside the page.

#### Scenario: Page content
ID: SWHJ9-R-0374.02
- **GIVEN** the Chinese order error page is displayed
- **WHEN** it is read
- **THEN** it shows the red heading 订购错误！, the text 您的货物筐是空的，无法完成订购。 and the explanation

### Requirement: Show the Chinese billing section [LDG-L0-44-001]
ID: SWHJ9-R-0375
Recovered from: LDG-L0-44-001
The system SHALL show on the Chinese order information page a billing section titled `账单发送信息` in a form submitted by POST with a button `发送信息`. The billing telephone and email inputs SHALL accept up to 70 characters and be wide enough to show a typical entry. The billing province/city dropdown SHALL offer `北京市`, `上海市` and `江苏省` and preselect the customer's state. The billing country dropdown SHALL offer `美国`, `加拿大`, `日本` and `中国`, all shown with readable names, and preselect the customer's country. Billing and shipping SHALL use the same city label `所在城市`.

#### Scenario: State preselected
ID: SWHJ9-R-0375.02
- **GIVEN** a customer whose state is 上海市
- **WHEN** the page is shown
- **THEN** the province/city dropdown has 上海市 selected

#### Scenario: Country preselected
ID: SWHJ9-R-0375.03
- **GIVEN** a customer whose country is 日本
- **WHEN** the page is shown
- **THEN** the country dropdown has 日本 selected and offers 美国, 加拿大, 日本 and 中国

#### Scenario: Same city label
ID: SWHJ9-R-0375.04
- **GIVEN** the page is shown
- **WHEN** billing and shipping are compared
- **THEN** both use the city label 所在城市

#### Scenario: Long phone accepted
ID: SWHJ9-R-0375.05
- **GIVEN** a telephone of 70 characters
- **WHEN** it is typed
- **THEN** it is accepted and a typical value fits the visible input

### Requirement: Show the Chinese shipping section [LDG-L0-44-002]
ID: SWHJ9-R-2893
Recovered from: LDG-L0-44-002
The system SHALL display a shipping section titled `商品配送信息` with name and address labels the same as billing, the city label being `所在城市` in both billing and shipping, and telephone and email inputs wide enough to show a typical entry. All shipping fields except street 2 SHALL be validated. The shipping province dropdown SHALL offer `北京市`, `上海市`, `江苏省` and the country dropdown `美国`, `加拿大`, `日本`, `中国`, all with readable names, preselecting the customer's values. The system SHALL prefill shipping fields with the same customer contact info as billing, with no option to copy or toggle.

#### Scenario: Country names readable
ID: SWHJ9-R-2893.02
- **GIVEN** the shipping section is shown
- **WHEN** the country dropdown is opened
- **THEN** 美国, 加拿大, 日本 and 中国 are all shown as text

#### Scenario: City label
ID: SWHJ9-R-2893.03
- **GIVEN** billing and shipping sections are shown
- **WHEN** their city labels are read
- **THEN** both read 所在城市

#### Scenario: Prefill
ID: SWHJ9-R-2893.04
- **GIVEN** a customer with contact info
- **WHEN** the page is shown
- **THEN** shipping holds the same values as billing and validation applies to all but street 2

### Requirement: Screen show on the Chinese order-completed page 订购完成！, [LDG-L0-45-005]
ID: SWHJ9-R-1352
Recovered from: LDG-L0-45-005
The system SHALL show on the Chinese order-completed page `订购完成！`, `您订购的ID是 ` followed by the order id, `您将很快收到确认E-Mail`, and `谢谢您光临 Java Pet Store Demo!`.

#### Scenario: Screen is used
ID: SWHJ9-R-1352.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL show on the Chinese order-completed page `订购完成！`, `您订购的ID是 ` followed by the order id, `您将很快收到确认E-Mail`, and `谢谢您光临 Java Pet Store Demo!`.

### Requirement: Show the billing information form [LDG-L0-27-001]
ID: SWHJ9-R-1348
Recovered from: LDG-L0-27-001
The system SHALL show a page headed `Billing Information` with a form submitted by POST. The billing section SHALL offer First Name and Last Name text inputs (size `30`, maxlength `30`) and a validated Street Address line 1 text input (size `55`, maxlength `70`), plus an optional, unvalidated line 2, all prefilled from the customer's contact info. It SHALL offer a validated City text input (size `55`, maxlength `70`), a State/Province select preselecting the customer's state and offering `CA` (value `California`), `NY` (value `New York`) and `TX` (value `Texas`), and a validated Zip Code text input (size `12`, maxlength `12`).

#### Scenario: Prefilled fields
ID: SWHJ9-R-1348.02
- **GIVEN** a customer with contact info
- **WHEN** the page is shown
- **THEN** first name, last name, address lines, city and zip code are prefilled from the contact info

#### Scenario: State options
ID: SWHJ9-R-1348.03
- **GIVEN** the page is shown
- **WHEN** the State/Province select is opened
- **THEN** it offers CA with value California, NY with value New York and TX with value Texas, and the customer's state is preselected

#### Scenario: Empty required field
ID: SWHJ9-R-1348.04
- **GIVEN** street address line 1 is empty
- **WHEN** the form is submitted
- **THEN** validation reports the field and line 2 is not validated

### Requirement: Offer billing and shipping country and contact inputs [LDG-L0-27-002]
ID: SWHJ9-R-2888
Recovered from: LDG-L0-27-002
The system SHALL offer a billing Country select with `United States`, `Canada`, `Japan` and `China`, preselecting the customer's country, and SHALL show each option with a readable name. The system SHALL offer a shipping Country select with the same countries as billing: United States, Canada, Japan and China. The system SHALL show billing Telephone and E-Mail as validated text inputs, prefilled from the customer's contact info, with display size `12` and accepting up to `70` characters.

#### Scenario: Billing country
ID: SWHJ9-R-2888.02
- **GIVEN** a customer whose country is Canada
- **WHEN** the billing section is shown
- **THEN** the Country select offers United States, Canada, Japan and China with readable names and Canada is preselected

#### Scenario: Shipping country list
ID: SWHJ9-R-2888.03
- **GIVEN** the order form is shown
- **WHEN** the shipping Country select is opened
- **THEN** it offers United States, Canada, Japan and China

#### Scenario: Billing contact inputs
ID: SWHJ9-R-2888.04
- **GIVEN** a customer with a telephone and an email
- **WHEN** the billing section is shown
- **THEN** Telephone and E-Mail are prefilled, validated and accept up to 70 characters

### Requirement: Show the shipping information section [LDG-L0-27-003]
ID: SWHJ9-R-1349
Recovered from: LDG-L0-27-003
The system SHALL show a section titled `Shipping Information` with First Name and Last Name inputs (size and maxlength `30`), a validated Street Address line 1 and an optional line 2 (size `55`, maxlength `70`), a validated City (size `55`, maxlength `70`), a State/Province select offering `CA`, `NY` and `TX` (values `California`, `New York`, `Texas`), and a validated Zip Code (size `12`, maxlength `12`), all prefilled from the customer's contact info. The shipping Country select SHALL offer the same countries as billing: United States, Canada, Japan and China.

#### Scenario: Prefilled fields
ID: SWHJ9-R-1349.02
- **GIVEN** a customer with contact info
- **WHEN** the section is shown
- **THEN** names, address lines, city, state and zip code are prefilled from the contact info

#### Scenario: Country options
ID: SWHJ9-R-1349.03
- **GIVEN** the section is shown
- **WHEN** the Country select is opened
- **THEN** it offers United States, Canada, Japan and China

### Requirement: Offer shipping contact inputs and submit button [LDG-L0-27-004]
ID: SWHJ9-R-2889
Recovered from: LDG-L0-27-004
The system SHALL show shipping Telephone and E-Mail as validated text inputs that are wide enough to show a typical full value of 30 characters or more, and that accept up to `70` characters. The system SHALL show a submit button labelled `Submit`. The system SHALL prefill the shipping fields with the same customer contact info as billing, so shipping defaults to the billing values. The system SHALL escape the preselected State/Province and Country values of billing and shipping so that markup in them is shown as text.

#### Scenario: Wide inputs
ID: SWHJ9-R-2889.02
- **GIVEN** the order form is shown
- **WHEN** the shipping Telephone and E-Mail inputs are shown
- **THEN** a value of 30 characters is fully visible and up to 70 characters can be typed

#### Scenario: Shipping defaults to billing
ID: SWHJ9-R-2889.03
- **GIVEN** a customer with contact info
- **WHEN** the form is shown
- **THEN** shipping fields hold the same values as billing

#### Scenario: Markup in preselected value
ID: SWHJ9-R-2889.04
- **GIVEN** a customer state containing <b>x</b>
- **WHEN** the form is shown
- **THEN** the text is shown literally and no markup is applied

### Requirement: Screen an order is placed with an empty [LDG-L0-29-004]
ID: SWHJ9-R-1350
Recovered from: LDG-L0-29-004
WHEN an order is placed with an empty cart THEN the system SHALL show the heading `発注エラー`, the message `ショッピングカートに何も入っていないため、発注できませんでした。`, and the note `同じ注文をすると、再度このページが表示されるかもしれません。 発注できた場合はすぐに注文内容の確認メールが届きます。`.

#### Scenario: Screen is used
ID: SWHJ9-R-1350.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an order is placed with an empty cart
- **THEN** the system SHALL show the heading `発注エラー`, the message `ショッピングカートに何も入っていないため、発注できませんでした。`, and the note `同じ注文をすると、再度このページが表示されるかもしれません。 発注できた場合はすぐに注文内容の確認メールが届きます。`.

### Requirement: Show country and credit card inputs on the Japanese order form [LDG-L0-30-002]
ID: SWHJ9-R-0371
Recovered from: LDG-L0-30-002
The system SHALL offer on the Japanese order form a country select labelled `国名` with the options `アメリカ`, `カナダ`, `日本` and `中国`; a telephone input labelled `電話番号` with default `408-111-1111` and an email input labelled `E-Mail アドレス` with default `someone@somecompany.com`, both of visible width 12 and accepting up to 70 characters; and a credit card section titled `クレジットカード情報` with a card type select labelled `クレジットカード種別` offering `Java(TM) Card`, `Duke Express` and a third option displayed as `Meow Card` that submits the value `Meow Card`, a card number input labelled `カード番号` of visible width 30, accepting up to 30 characters, with default `0100-0001-0001`, and an expiry `有効期限` with a month select `01` to `12` and a year select `2001`, `2002`, `2003`, `2004`.

#### Scenario: Country options
ID: SWHJ9-R-0371.02
- **GIVEN** the Japanese order form is shown
- **WHEN** the country select is opened
- **THEN** it offers アメリカ, カナダ, 日本 and 中国

#### Scenario: Defaults of contact inputs
ID: SWHJ9-R-0371.03
- **GIVEN** the Japanese order form is shown
- **WHEN** it is displayed
- **THEN** the telephone input shows 408-111-1111 and the email input shows someone@somecompany.com

#### Scenario: Meow Card submits its own name
ID: SWHJ9-R-0371.04
- **GIVEN** the third card type is chosen
- **WHEN** the form is submitted
- **THEN** the submitted card type value is Meow Card

#### Scenario: Card number default
ID: SWHJ9-R-0371.05
- **GIVEN** the Japanese order form is shown
- **WHEN** it is displayed
- **THEN** the card number input shows 0100-0001-0001 and accepts at most 30 characters

#### Scenario: Expiry choices
ID: SWHJ9-R-0371.06
- **GIVEN** the Japanese order form is shown
- **WHEN** the expiry selects are opened
- **THEN** months 01 to 12 and years 2001 to 2004 are offered

### Requirement: Offer card type, number and expiry on the order form [LDG-L0-32-005]
ID: SWHJ9-R-2890
Recovered from: LDG-L0-32-005
The system SHALL offer a card type select (label `クレジットカード種別`) with `Java(TM) Card`, `Duke Express` and `Meow Card`. The system SHALL offer a validated card number input (label `カード番号`) of size `30` accepting up to `30` characters, prefilled from the stored card number. The system SHALL offer an expiry (label `有効期限`) with a month select (label `月:`) of `01` to `12` and a year select (label `年:`) whose choices start at the current year and cover the next ten years. The stored expiry year SHALL always be selectable.

#### Scenario: Year choices
ID: SWHJ9-R-2890.02
- **GIVEN** the current year is 2026
- **WHEN** the year select is opened
- **THEN** it starts at 2026 and covers the following ten years

#### Scenario: Stored year outside the range
ID: SWHJ9-R-2890.03
- **GIVEN** a stored card with an expiry year before the current year
- **WHEN** the form is shown
- **THEN** that year is selectable and preselected

#### Scenario: Card type and month choices
ID: SWHJ9-R-2890.04
- **GIVEN** the order form is shown
- **WHEN** the selects are opened
- **THEN** card types are Java(TM) Card, Duke Express, Meow Card and months are 01 to 12

### Requirement: Show the Japanese order information form [LDG-L0-33-001]
ID: SWHJ9-R-0372
Recovered from: LDG-L0-33-001
The system SHALL show the Japanese order information form with a billing section titled `請求書送付先` and a shipping section titled `商品配送先`, submitted by POST to the order action, with a submit button labelled `送信`. The system SHALL accept family name (label `姓`) and given name (label `名`) of up to 30 characters and postal code (label `郵便番号`) of up to 12 characters in each section, SHALL validate them, and SHALL prefill them from the customer's contact info. WHEN the page is shown, the system SHALL prefill the shipping fields (family name, given name, postal code, state, city, streets, country, telephone, email) with the same customer contact info values as billing.

#### Scenario: Sections and button
ID: SWHJ9-R-0372.02
- **GIVEN** a signed-in customer
- **WHEN** the Japanese order form is shown
- **THEN** it has the sections 請求書送付先 and 商品配送先 and a button 送信

#### Scenario: Billing prefilled
ID: SWHJ9-R-0372.03
- **GIVEN** a customer with contact info
- **WHEN** the form is shown
- **THEN** family name, given name and postal code of billing show the customer's values

#### Scenario: Shipping prefilled like billing
ID: SWHJ9-R-0372.04
- **GIVEN** a customer with contact info
- **WHEN** the form is shown
- **THEN** every shipping field shows the same value as the matching billing field

#### Scenario: Too long family name refused
ID: SWHJ9-R-0372.05
- **GIVEN** a family name of 31 characters
- **WHEN** the user types it
- **THEN** only 30 characters are accepted

### Requirement: Screen offer a prefecture selector (label 都道府県名) for [LDG-L0-33-002]
ID: SWHJ9-R-2891
Recovered from: LDG-L0-33-002
The system SHALL offer a prefecture selector (label `都道府県名`) for billing and shipping with only `東京都`, `大阪府`, `長野県`, preselecting the customer's state. The system SHALL offer a country selector (label `国名`) with `アメリカ`, `カナダ`, `日本`; billing also offers `中国`, shipping does not. GIVEN the page is rendered WHEN the selectors are shown THEN the country selector has no blank option, so a selection is always submitted.

#### Scenario: Screen is used
ID: SWHJ9-R-2891.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the page is rendered WHEN the selectors are shown
- **THEN** The system SHALL offer a prefecture selector (label `都道府県名`) for billing and shipping with only `東京都`, `大阪府`, `長野県`, preselecting the customer's state. The system SHALL offer a country selector (label `国名`) with `アメリカ`, `カナダ`, `日本`; billing also offers `中国`, shipping does not. GIVEN the page is rendered WHEN the selectors are shown THEN the country selector has no blank option, so a selection is always submitted.

### Requirement: Show address and contact inputs on the Japanese order form [LDG-L0-33-003]
ID: SWHJ9-R-0373
Recovered from: LDG-L0-33-003
The system SHALL accept city (label `市町村名`), street (label `町名番地`) and a second address line of up to 70 characters with a visible width of 55 for city and street; city and street 1 SHALL be validated and street 2 SHALL NOT be validated. The system SHALL accept billing and shipping telephone and email of up to 70 characters, validated and prefilled from the customer's telephone and email, with inputs wide enough to show a typical full value.

#### Scenario: Street 2 optional
ID: SWHJ9-R-0373.02
- **GIVEN** city and street 1 filled, street 2 empty
- **WHEN** the form is submitted
- **THEN** the form is accepted

#### Scenario: City required
ID: SWHJ9-R-0373.03
- **GIVEN** city empty
- **WHEN** the form is submitted
- **THEN** the missing city is reported and the form is not accepted

#### Scenario: Long email accepted
ID: SWHJ9-R-0373.04
- **GIVEN** an email of 70 characters
- **WHEN** it is typed in the email input
- **THEN** all 70 characters are accepted

#### Scenario: Email wide enough
ID: SWHJ9-R-0373.05
- **GIVEN** the form is shown with the customer's email
- **WHEN** it is displayed
- **THEN** a typical full email address is visible without scrolling in the input

### Requirement: Show the order-completed page in Japanese [LDG-L0-34-005]
ID: SWHJ9-R-2892
Recovered from: LDG-L0-34-005
The system SHALL show on the order-completed page the heading `注文が完了しました`, the text `あなたの注文 Id は` followed by the order id and `です。`, a statement that a confirmation email will arrive `すぐに` at the order's email address (`宛に確認メールが届きます`), and the thank-you `Java ペット屋さんデモをご利用いただきましてありがとうございました。`.

#### Scenario: Completed order
ID: SWHJ9-R-2892.02
- **GIVEN** an order with an order id and an email address
- **WHEN** the order-completed page is shown
- **THEN** it shows the heading, the order id between the two given texts, the email notice and the thank-you

### Requirement: Store credit cards protected and reachable only internally [LDG-L0-66-001]
ID: SWHJ9-R-2883
Recovered from: LDG-L0-66-001
The system SHALL store the card number, card type and expiry date of a credit card. The system SHALL store the card number encrypted and SHALL show it only masked. The system SHALL make credit card data reachable only by internal components of the system, and SHALL NOT make it reachable from outside the system. The system SHALL validate the expiry date and the card type before saving a credit card, and SHALL refuse to save a card that fails.

#### Scenario: Card number stored encrypted
ID: SWHJ9-R-2883.02
- **GIVEN** a credit card is saved
- **WHEN** the stored data is inspected
- **THEN** the card number is not held in readable form

#### Scenario: Card number shown masked
ID: SWHJ9-R-2883.03
- **GIVEN** a saved credit card
- **WHEN** the card number is displayed
- **THEN** only a masked form is shown

#### Scenario: Outside access refused
ID: SWHJ9-R-2883.04
- **GIVEN** a caller outside the system
- **WHEN** it asks for credit card data directly
- **THEN** the request is refused

#### Scenario: Invalid expiry date or type
ID: SWHJ9-R-2883.05
- **GIVEN** a credit card with an invalid expiry date or an unknown card type
- **WHEN** it is saved
- **THEN** it is refused and nothing is saved

### Requirement: Keep the credit card expiry date [LDG-L0-66-002]
ID: SWHJ9-R-0032
Recovered from: LDG-L0-66-002
The system SHALL keep the expiry date of a credit card with the card, so that reading the saved card returns the expiry date it was saved with.

#### Scenario: Expiry date survives saving
ID: SWHJ9-R-0032.02
- **GIVEN** a credit card saved with expiry date 12/2030
- **WHEN** the card is read again
- **THEN** its expiry date is 12/2030

### Requirement: Keep the credit card type [LDG-L0-66-003]
ID: SWHJ9-R-0033
Recovered from: LDG-L0-66-003
The system SHALL keep the card type of a credit card with the card, so that reading the saved card returns the card type it was saved with.

#### Scenario: Card type survives saving
ID: SWHJ9-R-0033.02
- **GIVEN** a credit card saved with card type Duke Express
- **WHEN** the card is read again
- **THEN** its card type is Duke Express

### Requirement: Keep the credit card number [LDG-L0-66-004]
ID: SWHJ9-R-0034
Recovered from: LDG-L0-66-004
The system SHALL keep the number of a credit card with the card, so that the saved card still represents the number it was saved with; the number is held protected and shown only by its last four digits.

#### Scenario: Card number survives saving
ID: SWHJ9-R-0034.02
- **GIVEN** a credit card saved with a valid number
- **WHEN** the card is read again
- **THEN** the card shows only the last four digits of that number and is still the same card

### Requirement: Restrict access to credit card data [LDG-L0-66-005]
ID: SWHJ9-R-0035
Recovered from: LDG-L0-66-005
The system SHALL allow only an authenticated user acting on their own card, and authorised staff roles, to read or change credit card data, and SHALL refuse every other caller.

#### Scenario: Owner reads own card
ID: SWHJ9-R-0035.02
- **GIVEN** a signed-in customer with a saved card
- **WHEN** the customer reads that card
- **THEN** the card data is returned

#### Scenario: Other customer refused
ID: SWHJ9-R-0035.03
- **GIVEN** a signed-in customer who does not own a card
- **WHEN** the customer reads or changes that card
- **THEN** the request is refused

#### Scenario: Anonymous caller refused
ID: SWHJ9-R-0035.04
- **GIVEN** a caller who is not signed in
- **WHEN** the caller reads or changes any card
- **THEN** the request is refused

#### Scenario: Authorised staff allowed
ID: SWHJ9-R-0035.05
- **GIVEN** a user with an authorised staff role
- **WHEN** the user reads a customer's card
- **THEN** the card data is returned

### Requirement: Run card and contact operations all or nothing [LDG-L0-66-016]
ID: SWHJ9-R-0376
Recovered from: LDG-L0-66-016
The system SHALL run every operation on credit card data and contact info, whether it creates, reads, changes or removes, as one all-or-nothing unit: when any step of the operation fails, nothing of that operation is saved or removed.

#### Scenario: Failed creation saves nothing
ID: SWHJ9-R-0376.02
- **GIVEN** a credit card is being created and a step of the creation fails
- **WHEN** the operation ends
- **THEN** no credit card exists for that attempt

#### Scenario: Failed change keeps old values
ID: SWHJ9-R-0376.03
- **GIVEN** a contact info with a stored telephone and a change of its telephone that fails part way
- **WHEN** the contact info is read afterwards
- **THEN** it still shows the old telephone

#### Scenario: Failed removal keeps the record
ID: SWHJ9-R-0376.04
- **GIVEN** a credit card whose removal fails part way
- **WHEN** the card is looked up afterwards
- **THEN** the card is found with all its original values

### Requirement: Limit card and account changes to owner or administrator [LDG-L0-69-002]
ID: SWHJ9-R-0036
Recovered from: LDG-L0-69-002
The system SHALL allow credit card and account operations, especially changing a card number, an expiry date or an account status, only to the owning customer or an authorised administrator, and SHALL refuse everyone else.

#### Scenario: Owner changes expiry date
ID: SWHJ9-R-0036.02
- **GIVEN** a signed-in customer who owns a card
- **WHEN** the customer changes the expiry date of that card
- **THEN** the change is saved

#### Scenario: Administrator changes account status
ID: SWHJ9-R-0036.03
- **GIVEN** an authorised administrator
- **WHEN** the administrator changes a customer's account status
- **THEN** the change is saved

#### Scenario: Stranger cannot change card number
ID: SWHJ9-R-0036.04
- **GIVEN** a signed-in customer who does not own the card
- **WHEN** the customer changes the card number
- **THEN** the request is refused and the card is unchanged

### Requirement: Produce a POST form with hidden context values [LDG-L0-112-002]
ID: SWHJ9-R-1320
Recovered from: LDG-L0-112-002
The system SHALL produce a form that is submitted by POST to a given target address. WHEN extra parameters were added to the form THEN the system SHALL include each as a hidden value carrying its key and its value. The system SHALL always include a hidden value holding the last path segment of the address of the current request, a hidden value holding the screen the user was on before, or the text `null` if there is none, and a hidden value holding the form's identifier.

#### Scenario: Parameters are carried
ID: SWHJ9-R-1320.02
- **GIVEN** a form with parameters key a=1 and b=2
- **WHEN** the form is produced
- **THEN** it is submitted by POST to the target address and carries hidden values a=1 and b=2

#### Scenario: Referring address
ID: SWHJ9-R-1320.03
- **GIVEN** the current request is for /shop/checkout
- **WHEN** the form is produced
- **THEN** a hidden value holds `checkout`

#### Scenario: No previous screen
ID: SWHJ9-R-1320.04
- **GIVEN** the user has no previous screen
- **WHEN** the form is produced
- **THEN** the hidden previous-screen value is the text `null`

#### Scenario: Identifier
ID: SWHJ9-R-1320.05
- **GIVEN** the form has identifier c1
- **WHEN** the form is produced
- **THEN** a hidden value holds `c1`

### Requirement: Carry request values in a form as hidden values [LDG-L0-112-003]
ID: SWHJ9-R-2885
Recovered from: LDG-L0-112-003
WHEN request parameters exist, the system SHALL, if carrying of parameters is on, include in the form each parameter whose name is not reserved for the system's own form state, as a hidden value holding the first value of that parameter. WHEN carrying of attributes is on, the system SHALL include each serializable request attribute that is not reserved, as a hidden value holding its Base64 text (ISO-8859-1). The system SHALL log non-serializable attributes and skip them, and SHALL log an encoding failure and skip that attribute. Turning carrying of parameters on or off SHALL change only whether parameters are carried, and SHALL NOT change whether attributes are carried.

#### Scenario: Parameters carried
ID: SWHJ9-R-2885.02
- **GIVEN** carrying of parameters is on and the request has parameter city with value Tokyo
- **WHEN** the form is produced
- **THEN** the form holds a hidden value for city with Tokyo

#### Scenario: Parameter carrying switched off
ID: SWHJ9-R-2885.03
- **GIVEN** carrying of parameters is turned off and carrying of attributes is on
- **WHEN** the form is produced
- **THEN** no parameters are carried and serializable attributes are still carried

#### Scenario: Non-serializable attribute
ID: SWHJ9-R-2885.04
- **GIVEN** carrying of attributes is on and an attribute cannot be serialized
- **WHEN** the form is produced
- **THEN** that attribute is skipped, the event is logged and the form is still produced

### Requirement: Screen an image URL is set THEN the [LDG-L0-112-004]
ID: SWHJ9-R-2887
Recovered from: LDG-L0-112-004
WHEN an image URL is set THEN the system SHALL emit an input `type="image"` with alt text and src. WHEN no image URL is set THEN the system SHALL emit an input `type="submit"` with alt text and the button text as value. The default alt text SHALL be an empty string and the alt text SHALL be emitted for both.

#### Scenario: Screen is used
ID: SWHJ9-R-2887.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an image URL is set
- **THEN** the system SHALL emit an input `type="image"` with alt text and src. WHEN no image URL is set THEN the system SHALL emit an input `type="submit"` with alt text and the button text as value. The default alt text SHALL be an empty string and the alt text SHALL be emitted for both.

### Requirement: Write the form to the page or report the failure [LDG-L0-112-005]
ID: SWHJ9-R-0363
Recovered from: LDG-L0-112-005
The system SHALL close the form with `</form>` and write the whole form to the page, including the parameter keys and values, referring URL, screen, cache id and button text. WHEN writing the form to the page fails, the system SHALL record the failure in the application error log and surface it as an error, and SHALL NOT silently produce an incomplete page.

#### Scenario: Form written completely
ID: SWHJ9-R-0363.02
- **GIVEN** a form with parameters and a button
- **WHEN** the page is produced
- **THEN** the page holds the whole form ending in </form>

#### Scenario: Write failure surfaced
ID: SWHJ9-R-0363.03
- **GIVEN** writing the form to the page fails
- **WHEN** the page is produced
- **THEN** the failure is recorded in the application error log and an error is shown instead of an incomplete page

### Requirement: Validate form fields on the page and escape output [LDG-L0-113-004]
ID: SWHJ9-R-0365
Recovered from: LDG-L0-113-004
WHEN a form is produced, the system SHALL include client-side validation that checks every validated field using its declared type, with an empty check as a minimum; for each empty field it SHALL show the alert `<fieldName> is empty.`, it SHALL check all fields without stopping at the first, and it SHALL block the submit when any field fails. The system SHALL escape field names, form names and option values or text for their output context (HTML or script) before writing them to the page.

#### Scenario: Empty field blocks submit
ID: SWHJ9-R-0365.02
- **GIVEN** a form with a validated field named Street
- **WHEN** the user submits with that field empty
- **THEN** the alert Street is empty. is shown and the form is not submitted

#### Scenario: All empty fields reported
ID: SWHJ9-R-0365.03
- **GIVEN** two validated fields both empty
- **WHEN** the user submits
- **THEN** both alerts are shown and the form is not submitted

#### Scenario: Filled form submits
ID: SWHJ9-R-0365.04
- **GIVEN** all validated fields filled
- **WHEN** the user submits
- **THEN** no alert is shown and the form is submitted

#### Scenario: Names are escaped
ID: SWHJ9-R-0365.05
- **GIVEN** a field name containing a quote or angle bracket
- **WHEN** the page is produced
- **THEN** the page shows the name escaped and no markup or script is injected

### Requirement: Create the order id and line items when placing an order [LDG-L9-2-004]
ID: SWHJ9-R-2900
Recovered from: LDG-L9-2-004
WHEN an order is placed, the system SHALL give it a unique order id. IF the unique order id service cannot be found or created, the system SHALL fail the placement with a clear error, SHALL log the failure and SHALL NOT process the order partially. The system SHALL reject an order whose cart has no items with `Shopping cart is empty`. For each cart item the system SHALL create a line item numbered from `0` as a string, with quantity and cost as floating-point numbers, and SHALL accumulate the total as cost times quantity in floating-point.

#### Scenario: Order with items
ID: SWHJ9-R-2900.02
- **GIVEN** a cart with two items
- **WHEN** the order is placed
- **THEN** line items are numbered 0 and 1, and the total is the sum of cost times quantity

#### Scenario: Empty cart
ID: SWHJ9-R-2900.03
- **GIVEN** a cart with no items
- **WHEN** the order is placed
- **THEN** the order is rejected with `Shopping cart is empty`

#### Scenario: Id service unavailable
ID: SWHJ9-R-2900.04
- **GIVEN** the unique order id service cannot be reached
- **WHEN** an order is placed
- **THEN** the customer gets a clear error, the failure is logged and nothing of the order is processed

### Requirement: Create and send the purchase order [LDG-L9-2-005]
ID: SWHJ9-R-2901
Recovered from: LDG-L9-2-005
WHEN an order is placed, the system SHALL build the purchase order with the user id of the customer, the bill-to email, the current date as order date, and the shipping info, billing info, credit card and the customer's locale. The system SHALL then send the order XML asynchronously. Only after the order has been accepted for sending, the system SHALL empty the cart and return a response holding the bill-to email and the order id. IF the order cannot be created or sent, the system SHALL tell the customer the order failed, SHALL keep the cart and SHALL log the failure.

#### Scenario: Order accepted
ID: SWHJ9-R-2901.02
- **GIVEN** a valid order and cart
- **WHEN** the order is placed
- **THEN** the order is sent, the cart is emptied and the response holds the bill-to email and order id

#### Scenario: Order cannot be created
ID: SWHJ9-R-2901.03
- **GIVEN** creation of the purchase order fails
- **WHEN** the order is placed
- **THEN** the customer is told the order failed, the cart is kept and the failure is logged

#### Scenario: Order cannot be sent
ID: SWHJ9-R-2901.04
- **GIVEN** sending the order XML fails
- **WHEN** the order is placed
- **THEN** the customer is told the order failed, the cart is kept and the failure is logged

### Requirement: Data represent a credit card exchanged document as [CC-CHK-ENT-0001]
ID: SWHJ9-R-2886
Recovered from: CC-CHK-ENT-0001
The system SHALL represent a credit card exchanged document as a `CreditCard` element containing, in order, exactly one `CardNumber`, one `CardType` and one `ExpiryDate`, each holding text.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2886.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL represent a credit card exchanged document as a `CreditCard` element containing, in order, exactly one `CardNumber`, one `CardType` and one `ExpiryDate`, each holding text.

### Requirement: Store an address [DDL-DM-ENT-0003]
ID: SWHJ9-R-0002
Recovered from: DDL-DM-ENT-0003
The system SHALL store an address identified by a unique address id of at most 40 characters, with street line 1 (at most 80 characters), city (at most 80), state (at most 40), postal code (at most 20) and country (at most 40) all required, and street line 2 (at most 80 characters) optional.

#### Scenario: Save a complete address
ID: SWHJ9-R-0002.02
- **GIVEN** an address with all required values within their limits
- **WHEN** it is saved
- **THEN** it is stored and can be read back with the same values

#### Scenario: Refuse an address without city
ID: SWHJ9-R-0002.03
- **GIVEN** an address with no city
- **WHEN** it is saved
- **THEN** it is refused and nothing is stored

#### Scenario: Save without street line 2
ID: SWHJ9-R-0002.04
- **GIVEN** an address with no street line 2
- **WHEN** it is saved
- **THEN** it is stored with street line 2 empty

#### Scenario: Refuse a too long value
ID: SWHJ9-R-0002.05
- **GIVEN** an address whose postal code has 21 characters
- **WHEN** it is saved
- **THEN** it is refused and nothing is stored

### Requirement: Store contact information [DDL-DM-ENT-0004]
ID: SWHJ9-R-0003
Recovered from: DDL-DM-ENT-0004
The system SHALL store contact information identified by a unique contact id of at most 40 characters, with family name (at most 80 characters), given name (at most 80), telephone (at most 40), email (at most 120) and an address all required, where the address MUST be an address that exists.

#### Scenario: Save complete contact information
ID: SWHJ9-R-0003.02
- **GIVEN** a contact with family name, given name, telephone, email and an existing address
- **WHEN** it is saved
- **THEN** it is stored and can be read back with the same values

#### Scenario: Refuse contact without email
ID: SWHJ9-R-0003.03
- **GIVEN** a contact with no email
- **WHEN** it is saved
- **THEN** it is refused and nothing is stored

#### Scenario: Refuse contact with unknown address
ID: SWHJ9-R-0003.04
- **GIVEN** a contact that points to an address that does not exist
- **WHEN** it is saved
- **THEN** it is refused and nothing is stored

### Requirement: Validate and protect stored credit cards [DDL-DM-ENT-0005]
ID: SWHJ9-R-0004
Recovered from: DDL-DM-ENT-0005
The system SHALL validate the card number format and the expiry date before accepting a credit card, SHALL require card number, card type and expiry date, and SHALL NOT store the full card number in readable form: only a protected token and the last four digits are kept.

#### Scenario: Accept a valid card
ID: SWHJ9-R-0004.02
- **GIVEN** a card with a well formed number, a card type and a valid expiry date
- **WHEN** the card is submitted
- **THEN** the card is accepted and only a protected token and the last four digits of the number are stored

#### Scenario: Refuse a malformed number
ID: SWHJ9-R-0004.03
- **GIVEN** a card whose number is not in a valid format
- **WHEN** the card is submitted
- **THEN** the card is refused and nothing is stored

#### Scenario: Refuse an invalid expiry date
ID: SWHJ9-R-0004.04
- **GIVEN** a card whose expiry date is not a valid month and year
- **WHEN** the card is submitted
- **THEN** the card is refused and nothing is stored

#### Scenario: No readable number in storage
ID: SWHJ9-R-0004.05
- **GIVEN** an accepted card
- **WHEN** the stored data of the card is inspected
- **THEN** the full number is not present in readable form

### Requirement: Data store each purchase order with a unique [DDL3-PO-0001]
ID: SWHJ9-R-0005
Recovered from: DDL3-PO-0001
The system SHALL store each purchase order with a unique mandatory `po_id`, and mandatory `po_user_id`, `po_email_id`, `po_date`, `po_locale`, `po_value`, with `contact_id` referencing an existing contact (`contact_info.contact_id`) and `card_id` referencing an existing credit card (`credit_card.card_id`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0005.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL store each purchase order with a unique mandatory `po_id`, and mandatory `po_user_id`, `po_email_id`, `po_date`, `po_locale`, `po_value`, with `contact_id` referencing an existing contact (`contact_info.contact_id`) and `card_id` referencing an existing credit card (`credit_card.card_id`).

### Requirement: Place an order and show the completion page [PS-CHECKOUT-WORK-0001]
ID: SWHJ9-R-2902
Recovered from: PS-CHECKOUT-WORK-0001
WHEN the customer submits the order, the system SHALL process the order and show the order completion page.

#### Scenario: Order submitted
ID: SWHJ9-R-2902.02
- **GIVEN** a valid order form and cart
- **WHEN** the order is submitted
- **THEN** the order is processed and the order completion page is shown

### Requirement: Data represent an address document with these elements [ADDR-CHK-ENT-0001]
ID: SWHJ9-R-0360
Recovered from: ADDR-CHK-ENT-0001
The system SHALL represent an address document with these elements in this order: `StreetName` (required), a second `StreetName` (optional), `City` (required), `State` (required), `ZipCode` (required) and `Country` (optional), each holding text.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0360.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL represent an address document with these elements in this order: `StreetName` (required), a second `StreetName` (optional), `City` (required), `State` (required), `ZipCode` (required) and `Country` (optional), each holding text.

### Requirement: Data represent a contact information document as a [CINFO-CHK-ENT-0001]
ID: SWHJ9-R-0361
Recovered from: CINFO-CHK-ENT-0001
The system SHALL represent a contact information document as a `ContactInfo` element holding, in this order, exactly one each of `FamilyName`, `GivenName`, `Address`, `Email` and `Phone`. `FamilyName`, `GivenName`, `Email` and `Phone` are text content, and `Address` is defined by the shared Address document definition (Address 1.1).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0361.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL represent a contact information document as a `ContactInfo` element holding, in this order, exactly one each of `FamilyName`, `GivenName`, `Address`, `Email` and `Phone`. `FamilyName`, `GivenName`, `Email` and `Phone` are text content, and `Address` is defined by the shared Address document definition (Address 1.1).

### Requirement: Show the empty cart error page [PS-CHECKOUT-BUSI-0001]
ID: SWHJ9-R-0380
Recovered from: PS-CHECKOUT-BUSI-0001
WHEN an order is attempted with an empty cart, the system SHALL show the page titled `Cart Empty Error` (in the customer's language) instead of placing the order.

#### Scenario: Empty cart order refused
ID: SWHJ9-R-0380.02
- **GIVEN** a signed-in customer with an empty cart
- **WHEN** the customer attempts to place an order
- **THEN** the empty cart error page is shown and no order is placed

### Requirement: Show the order placed page [PS-CHECKOUT-SCRE-0001]
ID: SWHJ9-R-0381
Recovered from: PS-CHECKOUT-SCRE-0001
The system SHALL provide the order complete page titled `Order Placed` in English, `Order Placed` in Japanese and `订购完成` in Chinese, made of banner, sidebar, body and footer, plus the customer's list.

#### Scenario: English title
ID: SWHJ9-R-0381.02
- **GIVEN** English language
- **WHEN** the order complete page is shown
- **THEN** its title is Order Placed

#### Scenario: Chinese title
ID: SWHJ9-R-0381.03
- **GIVEN** Chinese language
- **WHEN** the order complete page is shown
- **THEN** its title is 订购完成 and it shows banner, sidebar, body, footer and the customer's list

### Requirement: Show the order information page [PS-CHECKOUT-SCRE-0002]
ID: SWHJ9-R-0382
Recovered from: PS-CHECKOUT-SCRE-0002
The system SHALL provide the order information page titled `Enter Order Information` in English, `Enter Order Information` in Japanese and `输入订购信息` in Chinese, made of banner, sidebar, body and footer.

#### Scenario: English title
ID: SWHJ9-R-0382.02
- **GIVEN** English language
- **WHEN** the order information page is shown
- **THEN** its title is Enter Order Information

#### Scenario: Chinese title
ID: SWHJ9-R-0382.03
- **GIVEN** Chinese language
- **WHEN** the order information page is shown
- **THEN** its title is 输入订购信息 and it shows banner, sidebar, body and footer

### Requirement: Show the cart empty error page titles [PS-CHECKOUT-SCRE-0003]
ID: SWHJ9-R-0383
Recovered from: PS-CHECKOUT-SCRE-0003
The system SHALL provide the empty cart error page titled `Cart Empty Error` in English, `Cart Empty Error` in Japanese and `错误：购物筐为空` in Chinese, made of banner, sidebar, body and footer.

#### Scenario: English title
ID: SWHJ9-R-0383.02
- **GIVEN** English language
- **WHEN** the empty cart error page is shown
- **THEN** its title is Cart Empty Error

#### Scenario: Chinese title
ID: SWHJ9-R-0383.03
- **GIVEN** Chinese language
- **WHEN** the empty cart error page is shown
- **THEN** its title is 错误：购物筐为空

### Requirement: Validate shipping information after sign-in [WAF-CHK-WF-0001]
ID: SWHJ9-R-0384
Recovered from: WAF-CHK-WF-0001
The system SHALL require sign-in at `/validateshippinginformation`. WHEN the shipping information step ends in its first outcome, the system SHALL show the page titled `Confirm Shipping Data`; WHEN it ends in its second outcome, the system SHALL show the page titled `Missing Form Data`.

#### Scenario: Sign-in required
ID: SWHJ9-R-0384.02
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor opens /validateshippinginformation
- **THEN** the visitor is asked to sign in and the shipping information is not processed

#### Scenario: Incomplete shipping data
ID: SWHJ9-R-0384.03
- **GIVEN** a signed-in customer who submits shipping information with a required field empty
- **WHEN** it is processed
- **THEN** the page titled Missing Form Data is shown

### Requirement: Validate billing information after sign-in [WAF-CHK-WF-0002]
ID: SWHJ9-R-0385
Recovered from: WAF-CHK-WF-0002
The system SHALL require sign-in at `/validatebillinginformation`. WHEN the account step ends in its first outcome, the system SHALL show the page titled `Enter Shipping Information`; WHEN it ends in its second outcome, the page titled `Confirm Shipping Data`; WHEN it ends in its third outcome, the page titled `Missing Form Data`.

#### Scenario: Sign-in required
ID: SWHJ9-R-0385.02
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor opens /validatebillinginformation
- **THEN** the visitor is asked to sign in and the billing information is not processed

#### Scenario: Incomplete billing data
ID: SWHJ9-R-0385.03
- **GIVEN** a signed-in customer who submits billing information with a required field empty
- **WHEN** it is processed
- **THEN** the page titled Missing Form Data is shown

### Requirement: Enter shipping address after sign-in [WAF-CHK-WF-0003]
ID: SWHJ9-R-0386
Recovered from: WAF-CHK-WF-0003
The system SHALL require sign-in at `/entershippingaddress`. WHEN the shipping step ends in its first outcome, the system SHALL show the page titled `Enter Shipping Information`; WHEN it ends in its second outcome, the system SHALL show the page titled `Missing Form Data`.

#### Scenario: Sign-in required
ID: SWHJ9-R-0386.02
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor opens /entershippingaddress
- **THEN** the visitor is asked to sign in

#### Scenario: Incomplete data
ID: SWHJ9-R-0386.03
- **GIVEN** a signed-in customer who submits with a required field empty
- **WHEN** it is processed
- **THEN** the page titled Missing Form Data is shown

### Requirement: Sign-in rules of checkout steps [WAF-CHK-WF-0004]
ID: SWHJ9-R-0387
Recovered from: WAF-CHK-WF-0004
The system SHALL require sign-in for `/placeorder`, which shows the page titled `Enter Your Information`, and for `/commitorder`, which shows the page titled `Order Shipped`, and SHALL show the page titled `Check Out` at `/checkout` without sign-in.

#### Scenario: Checkout open
ID: SWHJ9-R-0387.02
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor opens /checkout
- **THEN** the Check Out page is shown

#### Scenario: Place order needs sign-in
ID: SWHJ9-R-0387.03
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor opens /placeorder
- **THEN** the visitor is asked to sign in

#### Scenario: Commit order needs sign-in
ID: SWHJ9-R-0387.04
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor opens /commitorder
- **THEN** the visitor is asked to sign in and no order is committed

#### Scenario: Place order when signed in
ID: SWHJ9-R-0387.05
- **GIVEN** a signed-in customer
- **WHEN** the customer opens /placeorder
- **THEN** the page titled Enter Your Information is shown

### Requirement: Show the Check Out page [WAF-SCR-SCREEN-0014]
ID: SWHJ9-R-0388
Recovered from: WAF-SCR-SCREEN-0014
The system SHALL provide the page titled `Check Out`, made of the banner, top index, body, footer and a developer annotation panel.

#### Scenario: Check Out page parts
ID: SWHJ9-R-0388.02
- **GIVEN** the Check Out page is requested
- **WHEN** it is shown
- **THEN** its title is Check Out and it holds banner, top index, body, footer and the developer annotation panel

### Requirement: Show the Enter Your Information page [WAF-SCR-SCREEN-0015]
ID: SWHJ9-R-0389
Recovered from: WAF-SCR-SCREEN-0015
The system SHALL provide the page titled `Enter Your Information`, made of the banner, top index, body, footer and a developer annotation panel.

#### Scenario: Page parts
ID: SWHJ9-R-0389.02
- **GIVEN** the page is requested by a signed-in customer
- **WHEN** it is shown
- **THEN** its title is Enter Your Information and it holds banner, top index, body, footer and the developer annotation panel

### Requirement: Show the Enter Account Information page [WAF-SCR-SCREEN-0016]
ID: SWHJ9-R-0390
Recovered from: WAF-SCR-SCREEN-0016
The system SHALL provide a page titled `Enter Account Information`, made of a banner, a top index, a body and a developer annotation panel. The page SHALL NOT have a footer. The page SHALL NOT be reachable by any address of its own.

#### Scenario: Page parts
ID: SWHJ9-R-0390.02
- **GIVEN** the page is displayed
- **WHEN** a user views it
- **THEN** the title is `Enter Account Information`, and a banner, top index, body and developer annotation panel are shown and no footer is shown

#### Scenario: No address of its own
ID: SWHJ9-R-0390.03
- **GIVEN** the application is running
- **WHEN** a user requests any address of the application that is meant to open this page directly
- **THEN** no address opens this page on its own

### Requirement: Show the Enter Shipping Information page [WAF-SCR-SCREEN-0017]
ID: SWHJ9-R-0391
Recovered from: WAF-SCR-SCREEN-0017
The system SHALL provide a page titled `Enter Shipping Information`, made of a banner, a top index, a body, a footer and a developer annotation panel.

#### Scenario: Page parts
ID: SWHJ9-R-0391.02
- **GIVEN** the page is displayed
- **WHEN** a user views it
- **THEN** the title is `Enter Shipping Information` and a banner, top index, body, footer and developer annotation panel are shown

### Requirement: Show the Confirm Shipping Data page [WAF-SCR-SCREEN-0018]
ID: SWHJ9-R-0392
Recovered from: WAF-SCR-SCREEN-0018
The system SHALL provide a page titled `Confirm Shipping Data`, made of a banner, a top index, a body, a footer and a developer annotation panel.

#### Scenario: Page parts
ID: SWHJ9-R-0392.02
- **GIVEN** the page is displayed
- **WHEN** a user views it
- **THEN** the title is `Confirm Shipping Data` and a banner, top index, body, footer and developer annotation panel are shown

### Requirement: Show the Order Shipped page [WAF-SCR-SCREEN-0019]
ID: SWHJ9-R-0393
Recovered from: WAF-SCR-SCREEN-0019
The system SHALL provide a page titled `Order Shipped`, made of a banner, a top index, a body, a footer and a developer annotation panel.

#### Scenario: Page parts
ID: SWHJ9-R-0393.02
- **GIVEN** the page is displayed
- **WHEN** a user views it
- **THEN** the title is `Order Shipped` and a banner, top index, body, footer and developer annotation panel are shown

### Requirement: Show the Missing Form Data page [WAF-SCR-SCREEN-0020]
ID: SWHJ9-R-0394
Recovered from: WAF-SCR-SCREEN-0020
The system SHALL provide a page titled `Missing Form Data`, made of a banner, a top index, a body, a footer and a developer annotation panel.

#### Scenario: Page parts
ID: SWHJ9-R-0394.02
- **GIVEN** the page is displayed
- **WHEN** a user views it
- **THEN** the title is `Missing Form Data` and a banner, top index, body, footer and developer annotation panel are shown
