## ADDED Requirements

### Requirement: Integration publish the contact info component as ejb/opc/po/ContactInfo. [LDG-L0-14-012]
ID: SWHJ9-R-1325
Recovered from: LDG-L0-14-012
The system SHALL publish the contact info component as `ejb/opc/po/ContactInfo`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1325.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL publish the contact info component as `ejb/opc/po/ContactInfo`.

### Requirement: Integration map the contact info component's address reference [LDG-L0-14-013]
ID: SWHJ9-R-1326
Recovered from: LDG-L0-14-013
The system SHALL map the contact info component's address reference and the address component itself to `ejb/opc/po/Address`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1326.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL map the contact info component's address reference and the address component itself to `ejb/opc/po/Address`.

### Requirement: Rule The system SHALL, when storing contact info, [LDG-L0-14-014]
ID: SWHJ9-R-1327
Recovered from: LDG-L0-14-014
The system SHALL, when storing contact info, update the purchase-order reverse id, address key, email, family name, given name and telephone by primary key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1327.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, when storing contact info, update the purchase-order reverse id, address key, email, family name, given name and telephone by primary key.

### Requirement: Rule The system SHALL, when loading contact info, [LDG-L0-14-015]
ID: SWHJ9-R-1328
Recovered from: LDG-L0-14-015
The system SHALL, when loading contact info, select its columns by primary key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1328.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, when loading contact info, select its columns by primary key.

### Requirement: Rule The system SHALL, when removing contact info, [LDG-L0-14-016]
ID: SWHJ9-R-1329
Recovered from: LDG-L0-14-016
The system SHALL, when removing contact info, delete it by primary key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1329.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, when removing contact info, delete it by primary key.

### Requirement: Rule The system SHALL, when creating contact info, [LDG-L0-14-017]
ID: SWHJ9-R-1330
Recovered from: LDG-L0-14-017
The system SHALL, when creating contact info, insert 7 columns.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1330.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, when creating contact info, insert 7 columns.

### Requirement: Rule The system SHALL, on find by primary [LDG-L0-14-019]
ID: SWHJ9-R-1331
Recovered from: LDG-L0-14-019
The system SHALL, on find by primary key of contact info, select the key by key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1331.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, on find by primary key of contact info, select the key by key.

### Requirement: Rule The system SHALL, when storing an address, [LDG-L0-14-021]
ID: SWHJ9-R-1332
Recovered from: LDG-L0-14-021
The system SHALL, when storing an address, update reverse key, city, country, state, streetName1, streetName2 and zipCode by primary key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1332.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, when storing an address, update reverse key, city, country, state, streetName1, streetName2 and zipCode by primary key.

### Requirement: Rule The system SHALL, when loading an address, [LDG-L0-14-022]
ID: SWHJ9-R-1333
Recovered from: LDG-L0-14-022
The system SHALL, when loading an address, select the address columns by primary key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1333.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, when loading an address, select the address columns by primary key.

### Requirement: Rule The system SHALL, when removing an address, [LDG-L0-14-023]
ID: SWHJ9-R-1334
Recovered from: LDG-L0-14-023
The system SHALL, when removing an address, delete it by primary key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1334.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, when removing an address, delete it by primary key.

### Requirement: Rule The system SHALL, when creating an address, [LDG-L0-14-024]
ID: SWHJ9-R-1335
Recovered from: LDG-L0-14-024
The system SHALL, when creating an address, insert 8 columns.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1335.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, when creating an address, insert 8 columns.

### Requirement: Rule The system SHALL, on find by primary [LDG-L0-14-026]
ID: SWHJ9-R-1336
Recovered from: LDG-L0-14-026
The system SHALL, on find by primary key of an address, select the key by key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1336.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, on find by primary key of an address, select the key by key.

### Requirement: Requirement store the bill-to contact info, ship-to contact [LDG-L0-17-001]
ID: SWHJ9-R-0367
Recovered from: LDG-L0-17-001
The system SHALL store the bill-to contact info, ship-to contact info and credit card supplied when an order event is created. GIVEN any supplied values, including null, WHEN the order event is created THEN the system SHALL NOT validate the bill-to, ship-to or credit card.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0367.01
- **GIVEN** the situation the legacy record describes
- **WHEN** any supplied values
- **THEN** The system SHALL store the bill-to contact info, ship-to contact info and credit card supplied when an order event is created. GIVEN any supplied values, including null, WHEN the order event is created THEN the system SHALL NOT validate the bill-to, ship-to or credit card.

### Requirement: Requirement render the order event text form as [LDG-L0-17-002]
ID: SWHJ9-R-1337
Recovered from: LDG-L0-17-002
The system SHALL render the order event text form as `OrderEvent[ billTo=` + bill-to + `, shipTo=` + ship-to + `, creditCard=` + credit card + `]`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1337.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL render the order event text form as `OrderEvent[ billTo=` + bill-to + `, shipTo=` + ship-to + `, creditCard=` + credit card + `]`.

### Requirement: Requirement name the order event OrderEvent. [LDG-L0-17-003]
ID: SWHJ9-R-1338
Recovered from: LDG-L0-17-003
The system SHALL name the order event `OrderEvent`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1338.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL name the order event `OrderEvent`.

### Requirement: Requirement store the email and order id supplied [LDG-L0-17-004]
ID: SWHJ9-R-1339
Recovered from: LDG-L0-17-004
The system SHALL store the email and order id supplied when an order event response is created.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1339.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL store the email and order id supplied when an order event response is created.

### Requirement: Requirement render the order event response text form [LDG-L0-17-005]
ID: SWHJ9-R-1340
Recovered from: LDG-L0-17-005
The system SHALL render the order event response text form as `OrderEventResponse[ email=` + email + `, orderId=` + order id + `]`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1340.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL render the order event response text form as `OrderEventResponse[ email=` + email + `, orderId=` + order id + `]`.

### Requirement: Requirement name the order event response java:comp/env/param/event/OrderEvent. [LDG-L0-17-006]
ID: SWHJ9-R-1341
Recovered from: LDG-L0-17-006
The system SHALL name the order event response `java:comp/env/param/event/OrderEvent`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1341.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL name the order event response `java:comp/env/param/event/OrderEvent`.

### Requirement: Requirement the order event getters are called THEN [LDG-L0-17-014]
ID: SWHJ9-R-0368
Recovered from: LDG-L0-17-014
WHEN the order event getters are called THEN the system SHALL return the stored bill-to, ship-to and credit card.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0368.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the order event getters are called
- **THEN** the system SHALL return the stored bill-to, ship-to and credit card.

### Requirement: Requirement the order event response getters are called [LDG-L0-17-015]
ID: SWHJ9-R-0369
Recovered from: LDG-L0-17-015
WHEN the order event response getters are called THEN the system SHALL return the stored order id and email.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0369.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the order event response getters are called
- **THEN** the system SHALL return the stored order id and email.

### Requirement: Rule carry a message and the collection of [LDG-L0-18-004]
ID: SWHJ9-R-1342
Recovered from: LDG-L0-18-004
The system SHALL carry a message and the collection of missing form fields for an error page WHEN raised for missing form data.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1342.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL carry a message and the collection of missing form fields for an error page WHEN raised for missing form data.

### Requirement: Rule return the message given at construction WHEN [LDG-L0-18-013]
ID: SWHJ9-R-0370
Recovered from: LDG-L0-18-013
The system SHALL return the message given at construction WHEN the message is read, and SHALL return the collection of missing fields given at construction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0370.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the message is read
- **THEN** The system SHALL return the message given at construction WHEN the message is read, and SHALL return the collection of missing fields given at construction.

### Requirement: Requirement use orderresponse as the order response key. [LDG-L0-22-005]
ID: SWHJ9-R-1343
Recovered from: LDG-L0-22-005
The system SHALL use `orderresponse` as the order response key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1343.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL use `orderresponse` as the order response key.

### Requirement: Requirement use missing_form_data_exception as the missing form data [LDG-L0-22-006]
ID: SWHJ9-R-1344
Recovered from: LDG-L0-22-006
The system SHALL use `missing_form_data_exception` as the missing form data exception key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1344.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL use `missing_form_data_exception` as the missing form data exception key.

### Requirement: Data expose a local entity bean reference to [LDG-L0-22-034]
ID: SWHJ9-R-1345
Recovered from: LDG-L0-22-034
The system SHALL expose a local entity bean reference to the contact info entity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1345.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL expose a local entity bean reference to the contact info entity.

### Requirement: Data expose a local entity bean reference to [LDG-L0-22-035]
ID: SWHJ9-R-0029
Recovered from: LDG-L0-22-035
The system SHALL expose a local entity bean reference to the credit card entity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0029.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL expose a local entity bean reference to the credit card entity.

### Requirement: Data expose a local entity bean reference to [LDG-L0-22-036]
ID: SWHJ9-R-1346
Recovered from: LDG-L0-22-036
The system SHALL expose a local entity bean reference to the address entity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1346.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL expose a local entity bean reference to the address entity.

### Requirement: Screen The system SHALL, WHEN an order is [LDG-L0-23-006]
ID: SWHJ9-R-1347
Recovered from: LDG-L0-23-006
The system SHALL, WHEN an order is placed with an empty cart, show `Order Error`, `The Shopping Cart is Empty and the order could not be placed.` and `You may have arrived at this page as a result of re-submitting the same order. If this is the case your order has been placed and you should receive conformation of your order shortly.`

#### Scenario: Screen is used
ID: SWHJ9-R-1347.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an order is placed with an empty cart
- **THEN** The system SHALL, WHEN an order is placed with an empty cart, show `Order Error`, `The Shopping Cart is Empty and the order could not be placed.` and `You may have arrived at this page as a result of re-submitting the same order. If this is the case your order has been placed and you should receive conformation of your order shortly.`

### Requirement: Data declare the contact info DTD public identifier [LDG-L4-4-011]
ID: SWHJ9-R-0064
Recovered from: LDG-L4-4-011
The system SHALL declare the contact info DTD public identifier `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD ContactInfo 1.1//EN` and system identifier `/com/sun/j2ee/blueprints/contactinfo/rsrc/schemas/ContactInfo.dtd`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0064.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL declare the contact info DTD public identifier `-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD ContactInfo 1.1//EN` and system identifier `/com/sun/j2ee/blueprints/contactinfo/rsrc/schemas/ContactInfo.dtd`.

### Requirement: Data use the XML element names ContactInfo, FamilyName, [LDG-L4-4-012]
ID: SWHJ9-R-0065
Recovered from: LDG-L4-4-012
The system SHALL use the XML element names `ContactInfo`, `FamilyName`, `GivenName`, `Address`, `Email` and `Phone` for contact info.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0065.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL use the XML element names `ContactInfo`, `FamilyName`, `GivenName`, `Address`, `Email` and `Phone` for contact info.

### Requirement: Data store family name, given name, address, email [LDG-L4-4-013]
ID: SWHJ9-R-0066
Recovered from: LDG-L4-4-013
The system SHALL store family name, given name, address, email and phone WHEN a contact info is constructed with data. GIVEN the no-argument constructor is used THEN the system SHALL leave them unset.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0066.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a contact info is constructed with data. GIVEN the no-argument constructor is used
- **THEN** The system SHALL store family name, given name, address, email and phone WHEN a contact info is constructed with data. GIVEN the no-argument constructor is used THEN the system SHALL leave them unset.

### Requirement: Data store the given value in the field [LDG-L4-4-014]
ID: SWHJ9-R-0067
Recovered from: LDG-L4-4-014
The system SHALL store the given value in the field WHEN a contact info setter is called.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0067.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL store the given value in the field WHEN a contact info setter is called.

### Requirement: Rule serialize a contact info to a ContactInfo [LDG-L4-4-015]
ID: SWHJ9-R-2897
Recovered from: LDG-L4-4-015
The system SHALL serialize a contact info to a `ContactInfo` element appending `FamilyName`, `GivenName`, the address element, `Email` and `Phone` through the XML utility. GIVEN the address is null WHEN serializing THEN a null pointer error occurs at the address serialization.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2897.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the address is null WHEN serializing
- **THEN** The system SHALL serialize a contact info to a `ContactInfo` element appending `FamilyName`, `GivenName`, the address element, `Email` and `Phone` through the XML utility. GIVEN the address is null WHEN serializing THEN a null pointer error occurs at the address serialization.

### Requirement: Rule parse, WHEN the node is an element [LDG-L4-4-016]
ID: SWHJ9-R-2898
Recovered from: LDG-L4-4-016
The system SHALL parse, WHEN the node is an element named `ContactInfo`, its children in order, with the `Address` child parsed as an address and located as the next sibling after `GivenName`. The system SHALL pass `false` as the second argument for all children to the child lookups and for all content reads except `Email`, which passes `true`. GIVEN the node is not an element named `ContactInfo` WHEN parsing THEN the system SHALL throw an XML document exception with `ContactInfo element expected.`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2898.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the node is an element named `ContactInfo`
- **THEN** The system SHALL parse, WHEN the node is an element named `ContactInfo`, its children in order, with the `Address` child parsed as an address and located as the next sibling after `GivenName`. The system SHALL pass `false` as the second argument for all children to the child lookups and for all content reads except `Email`, which passes `true`. GIVEN the node is not an element named `ContactInfo` WHEN parsing THEN the system SHALL throw an XML document exception with `ContactInfo element expected.`.

### Requirement: Rule format the string form of a contact [LDG-L4-4-017]
ID: SWHJ9-R-1385
Recovered from: LDG-L4-4-017
The system SHALL format the string form of a contact info as `ContactInfo[familyName=..., givenName=..., address=..., email=..., phone=...]`. GIVEN the address is null WHEN formatting THEN the system SHALL throw an error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1385.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the address is null WHEN formatting
- **THEN** The system SHALL format the string form of a contact info as `ContactInfo[familyName=..., givenName=..., address=..., email=..., phone=...]`. GIVEN the address is null WHEN formatting THEN the system SHALL throw an error.

### Requirement: Rule The system SHALL, WHEN a credit card [LDG-L4-5-001]
ID: SWHJ9-R-0068
Recovered from: LDG-L4-5-001
The system SHALL, WHEN a credit card is created with a number, type and expiry date, store the card number, card type and expiry date as given, with no validation.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0068.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is created with a number
- **THEN** The system SHALL, WHEN a credit card is created with a number, type and expiry date, store the card number, card type and expiry date as given, with no validation.

### Requirement: Rule The system SHALL, WHEN a credit card [LDG-L4-5-002]
ID: SWHJ9-R-0069
Recovered from: LDG-L4-5-002
The system SHALL, WHEN a credit card is created from a credit card data object, copy the card number, type and expiry date from that object; nothing further happens after creation.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0069.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is created from a credit card data object
- **THEN** The system SHALL, WHEN a credit card is created from a credit card data object, copy the card number, type and expiry date from that object; nothing further happens after creation.

### Requirement: Rule The system SHALL, WHEN a credit card [LDG-L4-5-003]
ID: SWHJ9-R-1386
Recovered from: LDG-L4-5-003
The system SHALL, WHEN a credit card is created with no arguments, set no fields; nothing further happens after creation.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1386.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is created with no arguments
- **THEN** The system SHALL, WHEN a credit card is created with no arguments, set no fields; nothing further happens after creation.

### Requirement: Rule The system SHALL, GIVEN an expiry date [LDG-L4-5-004]
ID: SWHJ9-R-2884
Recovered from: LDG-L4-5-004
The system SHALL, GIVEN an expiry date that is non-null and contains `/`, return the text before the slash as the expiry month. GIVEN an expiry date that is null or has no slash, THEN the system SHALL return `01` as the expiry month. The system SHALL NOT validate the month or year format; the text is returned as is (empty if the slash is first).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2884.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an expiry date that is non-null and contains `/`
- **THEN** The system SHALL, GIVEN an expiry date that is non-null and contains `/`, return the text before the slash as the expiry month. GIVEN an expiry date that is null or has no slash, THEN the system SHALL return `01` as the expiry month. The system SHALL NOT validate the month or year format; the text is returned as is (empty if the slash is first).

### Requirement: Rule The system SHALL, GIVEN an expiry date [LDG-L4-5-005]
ID: SWHJ9-R-0070
Recovered from: LDG-L4-5-005
The system SHALL, GIVEN an expiry date that is non-null and contains `/`, return the text after the slash as the expiry year. GIVEN an expiry date that is null or has no slash, THEN the system SHALL return `2010` as the expiry year.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0070.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an expiry date that is non-null and contains `/`
- **THEN** The system SHALL, GIVEN an expiry date that is non-null and contains `/`, return the text after the slash as the expiry year. GIVEN an expiry date that is null or has no slash, THEN the system SHALL return `2010` as the expiry year.

### Requirement: Rule The system SHALL, WHEN credit card data [LDG-L4-5-006]
ID: SWHJ9-R-1387
Recovered from: LDG-L4-5-006
The system SHALL, WHEN credit card data is requested, return a credit card data object with the card number, type and expiry date.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1387.01
- **GIVEN** the situation the legacy record describes
- **WHEN** credit card data is requested
- **THEN** The system SHALL, WHEN credit card data is requested, return a credit card data object with the card number, type and expiry date.

### Requirement: Rule The system SHALL, WHEN the credit card [LDG-L5-2-004]
ID: SWHJ9-R-0071
Recovered from: LDG-L5-2-004
The system SHALL, WHEN the credit card number is blank, add `Credit Card`, `Credit Card Type`, `Credit Card Expiry Month` and `Credit Card Expiry Month` (again, for year) to a local list that is never used, raising no error; the type, month and year checks test the number rather than their own field. The system SHALL build the expiry date as `month/year` and build the credit card from number, type and expiry.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0071.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the credit card number is blank
- **THEN** The system SHALL, WHEN the credit card number is blank, add `Credit Card`, `Credit Card Type`, `Credit Card Expiry Month` and `Credit Card Expiry Month` (again, for year) to a local list that is never used, raising no error; the type, month and year checks test the number rather than their own field. The system SHALL build the expiry date as `month/year` and build the credit card from number, type and expiry.

### Requirement: Rule The system SHALL, WHEN family name, given [LDG-L5-2-005]
ID: SWHJ9-R-1388
Recovered from: LDG-L5-2-005
The system SHALL, WHEN family name, given name, street address, city, state/province, postal code or telephone is blank after trimming, add its label to the missing list: `Last Name`, `First Name`, `Street Address`, `City`, `State or Province` plus the suffix (e.g. `State or Province_a`), `Postal Code`, `Telephone Number`. The system SHALL set address line 2 to null WHEN it is blank, and treat country as optional and not validated. The system SHALL trim and use the email WHEN present, otherwise null; email is not required.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1388.01
- **GIVEN** the situation the legacy record describes
- **WHEN** family name
- **THEN** The system SHALL, WHEN family name, given name, street address, city, state/province, postal code or telephone is blank after trimming, add its label to the missing list: `Last Name`, `First Name`, `Street Address`, `City`, `State or Province` plus the suffix (e.g. `State or Province_a`), `Postal Code`, `Telephone Number`. The system SHALL set address line 2 to null WHEN it is blank, and treat country as optional and not validated. The system SHALL trim and use the email WHEN present, otherwise null; email is not required.

### Requirement: Rule The system SHALL, WHEN any required contact [LDG-L5-2-006]
ID: SWHJ9-R-0377
Recovered from: LDG-L5-2-006
The system SHALL, WHEN any required contact field is missing, store a missing-form-data exception with message `Missing Address Data` and the missing field list as a request attribute and return null contact info, with the event still constructed with null contact info; otherwise it SHALL build the contact info with its address. GIVEN form parameters (language, credit card, address fields) are absent, WHEN they are read and trimmed, the system SHALL fail with an unhandled NullPointerException.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0377.01
- **GIVEN** the situation the legacy record describes
- **WHEN** any required contact field is missing
- **THEN** The system SHALL, WHEN any required contact field is missing, store a missing-form-data exception with message `Missing Address Data` and the missing field list as a request attribute and return null contact info, with the event still constructed with null contact info; otherwise it SHALL build the contact info with its address. GIVEN form parameters (language, credit card, address fields) are absent, WHEN they are read and trimmed, the system SHALL fail with an unhandled NullPointerException.

### Requirement: Flow The system SHALL, on order form submission, [LDG-L5-3-001]
ID: SWHJ9-R-2899
Recovered from: LDG-L5-3-001
The system SHALL, on order form submission, read shipper contact info from form fields with suffix `_a` and receiver contact info from fields with suffix `_b`. The system SHALL always use a fixed credit card with number `1234-2334`, type `Duke Express` and expiry `10/2001`, and SHALL return an order event holding shipper, receiver and card. GIVEN a contact info extraction fails validation WHEN the order event is built THEN the system SHALL still return the order event with a null shipper or receiver, the failure being signalled only through a request attribute.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2899.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a contact info extraction fails validation WHEN the order event is built
- **THEN** The system SHALL, on order form submission, read shipper contact info from form fields with suffix `_a` and receiver contact info from fields with suffix `_b`. The system SHALL always use a fixed credit card with number `1234-2334`, type `Duke Express` and expiry `10/2001`, and SHALL return an order event holding shipper, receiver and card. GIVEN a contact info extraction fails validation WHEN the order event is built THEN the system SHALL still return the order event with a null shipper or receiver, the failure being signalled only through a request attribute.

### Requirement: Rule treat as required, after trimming, the fields [LDG-L5-3-002]
ID: SWHJ9-R-0378
Recovered from: LDG-L5-3-002
The system SHALL treat as required, after trimming, the fields family_name, given_name, address_1, city, postal_code and telephone_number, and SHALL add to the missing list respectively `Last Name`, `First Name`, `Street Address`, `City`, `Postal Code`, `Telephone Number` when empty. The system SHALL add `State or Province` followed by the suffix (e.g. `State or Province_a`, `State or Province_b`) to the missing list when state_or_province is empty after trimming. The system SHALL treat address_2 as optional and set it to null when empty after trimming. The system SHALL read country trimmed with no required check. The system SHALL trim email when present, otherwise null, and never require it.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0378.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL treat as required, after trimming, the fields family_name, given_name, address_1, city, postal_code and telephone_number, and SHALL add to the missing list respectively `Last Name`, `First Name`, `Street Address`, `City`, `Postal Code`, `Telephone Number` when empty. The system SHALL add `State or Province` followed by the suffix (e.g. `State or Province_a`, `State or Province_b`) to the missing list when state_or_province is empty after trimming. The system SHALL treat address_2 as optional and set it to null when empty after trimming. The system SHALL read country trimmed with no required check. The system SHALL trim email when present, otherwise null, and never require it.

### Requirement: Rule The system SHALL, WHEN any required field [LDG-L5-3-003]
ID: SWHJ9-R-0379
Recovered from: LDG-L5-3-003
The system SHALL, WHEN any required field is missing, set a request attribute holding a missing-data error with message `Missing Address Data` and the missing list, and return no contact info, without throwing; the order event is still built with the null contact info. WHEN all required fields are present the system SHALL build an address and return contact info with family name, given name, address, email and telephone. GIVEN a form parameter other than email is absent from the request WHEN it is trimmed THEN the system SHALL fail with an unchecked null pointer error and no missing-field handling. GIVEN both shipper (`_a`) and receiver (`_b`) fail validation THEN the request attribute SHALL hold only the receiver error, overwriting the shipper error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0379.01
- **GIVEN** the situation the legacy record describes
- **WHEN** any required field is missing
- **THEN** The system SHALL, WHEN any required field is missing, set a request attribute holding a missing-data error with message `Missing Address Data` and the missing list, and return no contact info, without throwing; the order event is still built with the null contact info. WHEN all required fields are present the system SHALL build an address and return contact info with family name, given name, address, email and telephone. GIVEN a form parameter other than email is absent from the request WHEN it is trimmed THEN the system SHALL fail with an unchecked null pointer error and no missing-field handling. GIVEN both shipper (`_a`) and receiver (`_b`) fail validation THEN the request attribute SHALL hold only the receiver error, overwriting the shipper error.

### Requirement: Flow The system SHALL, after the event is [LDG-L5-3-004]
ID: SWHJ9-R-1389
Recovered from: LDG-L5-3-004
The system SHALL, after the event is handled, place the event response in the request for the order page.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1389.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL, after the event is handled, place the event response in the request for the order page.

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

### Requirement: Requirement store credit card values given at construction [LDG-L3-5-006]
ID: SWHJ9-R-2895
Recovered from: LDG-L3-5-006
The system SHALL store credit card values given at construction (and via setters) as is, with no validation; WHEN created with no arguments THEN all fields SHALL be null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2895.01
- **GIVEN** the situation the legacy record describes
- **WHEN** created with no arguments
- **THEN** The system SHALL store credit card values given at construction (and via setters) as is, with no validation; WHEN created with no arguments THEN all fields SHALL be null.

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

### Requirement: Screen show the order error page with a [LDG-L0-40-006]
ID: SWHJ9-R-0374
Recovered from: LDG-L0-40-006
The system SHALL show the order error page with a red heading `订购错误！`, the text `您的货物筐是空的，无法完成订购。`, and an explanation beginning `产生这个错误的原因有可能是你重复发送了同一个订购信息，如果是这个原因你会很快收到` (the error may come from resubmitting the same order, in which case a confirmation arrives shortly). GIVEN the page is displayed, THEN the system SHALL show the heading and empty-cart message without testing for an empty cart or submitted order in the page; the trigger lives outside this page.

#### Scenario: Screen is used
ID: SWHJ9-R-0374.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the page is displayed
- **THEN** The system SHALL show the order error page with a red heading `订购错误！`, the text `您的货物筐是空的，无法完成订购。`, and an explanation beginning `产生这个错误的原因有可能是你重复发送了同一个订购信息，如果是这个原因你会很快收到` (the error may come from resubmitting the same order, in which case a confirmation arrives shortly). GIVEN the page is displayed, THEN the system SHALL show the heading and empty-cart message without testing for an empty cart or submitted order in the page; the trigger lives outside this page.

### Requirement: Screen display on the Chinese order information page [LDG-L0-44-001]
ID: SWHJ9-R-0375
Recovered from: LDG-L0-44-001
The system SHALL display on the Chinese order information page a billing section titled `账单发送信息` in a POST form with submit button `发送信息`. The system SHALL show billing telephone and email inputs with display width `12` accepting up to `70` characters. The system SHALL offer in the billing province/city dropdown the options `北京市`, `上海市`, `江苏省`, preselecting the customer's state. The system SHALL offer in the billing country dropdown the options `美国`, `加拿大`, `日本`, `中国`, preselecting the customer's country.

#### Scenario: Screen is used
ID: SWHJ9-R-0375.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL display on the Chinese order information page a billing section titled `账单发送信息` in a POST form with submit button `发送信息`. The system SHALL show billing telephone and email inputs with display width `12` accepting up to `70` characters. The system SHALL offer in the billing province/city dropdown the options `北京市`, `上海市`, `江苏省`, preselecting the customer's state. The system SHALL offer in the billing country dropdown the options `美国`, `加拿大`, `日本`, `中国`, preselecting the customer's country.

### Requirement: Screen display a shipping section titled 商品配送信息 with [LDG-L0-44-002]
ID: SWHJ9-R-2893
Recovered from: LDG-L0-44-002
The system SHALL display a shipping section titled `商品配送信息` with name and address labels mostly the same as billing, the city label being `所在城市`, and telephone and email inputs of display width `12`; all shipping fields except street 2 are validated. The system SHALL offer in the shipping province dropdown `北京市`, `上海市`, `江苏省` and in the country dropdown `美国`, `加拿大`, `日本`, `中国`, preselecting the customer's values. GIVEN the page is displayed, THEN the system SHALL prefill shipping fields with the same customer contact info as billing, with no option to copy or toggle. The country options `加拿大`, `日本`, `中国` are declared with no body text, while `美国` has body text, so their display text may be missing.

#### Scenario: Screen is used
ID: SWHJ9-R-2893.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the page is displayed
- **THEN** The system SHALL display a shipping section titled `商品配送信息` with name and address labels mostly the same as billing, the city label being `所在城市`, and telephone and email inputs of display width `12`; all shipping fields except street 2 are validated. The system SHALL offer in the shipping province dropdown `北京市`, `上海市`, `江苏省` and in the country dropdown `美国`, `加拿大`, `日本`, `中国`, preselecting the customer's values. GIVEN the page is displayed, THEN the system SHALL prefill shipping fields with the same customer contact info as billing, with no option to copy or toggle. The country options `加拿大`, `日本`, `中国` are declared with no body text, while `美国` has body text, so their display text may be missing.

### Requirement: Screen show on the Chinese order-completed page 订购完成！, [LDG-L0-45-005]
ID: SWHJ9-R-1352
Recovered from: LDG-L0-45-005
The system SHALL show on the Chinese order-completed page `订购完成！`, `您订购的ID是 ` followed by the order id, `您将很快收到确认E-Mail`, and `谢谢您光临 Java Pet Store Demo!`.

#### Scenario: Screen is used
ID: SWHJ9-R-1352.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL show on the Chinese order-completed page `订购完成！`, `您订购的ID是 ` followed by the order id, `您将很快收到确认E-Mail`, and `谢谢您光临 Java Pet Store Demo!`.

### Requirement: Screen show a page headed Billing Information with [LDG-L0-27-001]
ID: SWHJ9-R-1348
Recovered from: LDG-L0-27-001
The system SHALL show a page headed `Billing Information` with a form submitted by POST. The billing section SHALL offer First Name and Last Name text inputs (size `30`, maxlength `30`) and a validated Street Address line 1 (size `55`, maxlength `70`), plus an optional, unvalidated line 2, all prefilled from the customer's contact info. It SHALL offer a validated City text input (size `55`, maxlength `70`), a State/Province select preselecting the customer's state and offering `CA` (value `California`), `NY` (value `New York`) and `TX` (value `Texas`), and a validated Zip Code text input (size `12`, maxlength `12`).

#### Scenario: Screen is used
ID: SWHJ9-R-1348.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL show a page headed `Billing Information` with a form submitted by POST. The billing section SHALL offer First Name and Last Name text inputs (size `30`, maxlength `30`) and a validated Street Address line 1 (size `55`, maxlength `70`), plus an optional, unvalidated line 2, all prefilled from the customer's contact info. It SHALL offer a validated City text input (size `55`, maxlength `70`), a State/Province select preselecting the customer's state and offering `CA` (value `California`), `NY` (value `New York`) and `TX` (value `Texas`), and a validated Zip Code text input (size `12`, maxlength `12`).

### Requirement: Screen offer a billing Country select with United [LDG-L0-27-002]
ID: SWHJ9-R-2888
Recovered from: LDG-L0-27-002
The system SHALL offer a billing Country select with `United States`, `Canada`, `Japan` and `China`, preselecting the customer's country. GIVEN the options Canada, Japan and China have no explicit label, THEN the option value SHALL be shown as its text. The system SHALL show billing Telephone and E-Mail as validated text inputs, prefilled from the customer's contact info, displayed with size `12` and accepting up to `70` characters, so the visible box is narrower than the allowed length.

#### Scenario: Screen is used
ID: SWHJ9-R-2888.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the options Canada
- **THEN** The system SHALL offer a billing Country select with `United States`, `Canada`, `Japan` and `China`, preselecting the customer's country. GIVEN the options Canada, Japan and China have no explicit label, THEN the option value SHALL be shown as its text. The system SHALL show billing Telephone and E-Mail as validated text inputs, prefilled from the customer's contact info, displayed with size `12` and accepting up to `70` characters, so the visible box is narrower than the allowed length.

### Requirement: Screen show a section titled Shipping Information with [LDG-L0-27-003]
ID: SWHJ9-R-1349
Recovered from: LDG-L0-27-003
The system SHALL show a section titled `Shipping Information` with First Name and Last Name inputs (size/maxlength `30`), a validated Street Address line 1 and an optional line 2 (size `55`, maxlength `70`), a validated City (size `55`, maxlength `70`), a State/Province select offering `CA`, `NY` and `TX` (values `California`, `New York`, `Texas`), and a validated Zip Code (size `12`, maxlength `12`), all prefilled from the customer's contact info. The shipping Country select SHALL offer only `United States`, `Canada` and `Japan`, without China.

#### Scenario: Screen is used
ID: SWHJ9-R-1349.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL show a section titled `Shipping Information` with First Name and Last Name inputs (size/maxlength `30`), a validated Street Address line 1 and an optional line 2 (size `55`, maxlength `70`), a validated City (size `55`, maxlength `70`), a State/Province select offering `CA`, `NY` and `TX` (values `California`, `New York`, `Texas`), and a validated Zip Code (size `12`, maxlength `12`), all prefilled from the customer's contact info. The shipping Country select SHALL offer only `United States`, `Canada` and `Japan`, without China.

### Requirement: Screen show shipping Telephone and E-Mail as validated [LDG-L0-27-004]
ID: SWHJ9-R-2889
Recovered from: LDG-L0-27-004
The system SHALL show shipping Telephone and E-Mail as validated text inputs of size `12` and maxlength `70`, and a submit button labelled `Submit`. The system SHALL prefill the shipping fields with the same customer contact info as billing, so shipping defaults to the billing values. The system SHALL HTML-escape the preselected State/Province and Country values for billing and shipping.

#### Scenario: Screen is used
ID: SWHJ9-R-2889.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL show shipping Telephone and E-Mail as validated text inputs of size `12` and maxlength `70`, and a submit button labelled `Submit`. The system SHALL prefill the shipping fields with the same customer contact info as billing, so shipping defaults to the billing values. The system SHALL HTML-escape the preselected State/Province and Country values for billing and shipping.

### Requirement: Screen an order is placed with an empty [LDG-L0-29-004]
ID: SWHJ9-R-1350
Recovered from: LDG-L0-29-004
WHEN an order is placed with an empty cart THEN the system SHALL show the heading `発注エラー`, the message `ショッピングカートに何も入っていないため、発注できませんでした。`, and the note `同じ注文をすると、再度このページが表示されるかもしれません。 発注できた場合はすぐに注文内容の確認メールが届きます。`.

#### Scenario: Screen is used
ID: SWHJ9-R-1350.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an order is placed with an empty cart
- **THEN** the system SHALL show the heading `発注エラー`, the message `ショッピングカートに何も入っていないため、発注できませんでした。`, and the note `同じ注文をすると、再度このページが表示されるかもしれません。 発注できた場合はすぐに注文内容の確認メールが届きます。`.

### Requirement: Screen offer a country select 国名 with options [LDG-L0-30-002]
ID: SWHJ9-R-0371
Recovered from: LDG-L0-30-002
The system SHALL offer a country select `国名` with options `アメリカ`, `カナダ`, `日本`, `中国`. The system SHALL offer telephone `電話番号` (default `408-111-1111`) and `E-Mail アドレス` (default `someone@somecompany.com`) inputs of size 12 and maxlength 70. The system SHALL show a credit card section `クレジットカード情報` with a type select `クレジットカード種別` offering `Java(TM) Card`, `Duke Express` and a third option displayed as `Meow Card` that submits the value `Blue Jay Club`. The system SHALL offer a card number input `カード番号` of size 30, maxlength 30, default `0100-0001-0001`. The system SHALL offer expiry `有効期限` with a month select `01` to `12` and a year select `2001`, `2002`, `2003`, `2004`.

#### Scenario: Screen is used
ID: SWHJ9-R-0371.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL offer a country select `国名` with options `アメリカ`, `カナダ`, `日本`, `中国`. The system SHALL offer telephone `電話番号` (default `408-111-1111`) and `E-Mail アドレス` (default `someone@somecompany.com`) inputs of size 12 and maxlength 70. The system SHALL show a credit card section `クレジットカード情報` with a type select `クレジットカード種別` offering `Java(TM) Card`, `Duke Express` and a third option displayed as `Meow Card` that submits the value `Blue Jay Club`. The system SHALL offer a card number input `カード番号` of size 30, maxlength 30, default `0100-0001-0001`. The system SHALL offer expiry `有効期限` with a month select `01` to `12` and a year select `2001`, `2002`, `2003`, `2004`.

### Requirement: Screen offer a card type select (label クレジットカード種別) [LDG-L0-32-005]
ID: SWHJ9-R-2890
Recovered from: LDG-L0-32-005
The system SHALL offer a card type select (label `クレジットカード種別`) with `Java(TM) Card`, `Duke Express`, `Meow Card`. The system SHALL offer a card number input (label `カード番号`) with size `30` and maxlength `30`, validated, prefilled in plain text from the stored card number. The system SHALL offer an expiry (label `有効期限`) with a month select (label `月:`) of `01` to `12` and a year select (label `年:`) of `2002`, `2003`, `2004`, `2005`.

#### Scenario: Screen is used
ID: SWHJ9-R-2890.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL offer a card type select (label `クレジットカード種別`) with `Java(TM) Card`, `Duke Express`, `Meow Card`. The system SHALL offer a card number input (label `カード番号`) with size `30` and maxlength `30`, validated, prefilled in plain text from the stored card number. The system SHALL offer an expiry (label `有効期限`) with a month select (label `月:`) of `01` to `12` and a year select (label `年:`) of `2002`, `2003`, `2004`, `2005`.

### Requirement: Screen show the Japanese order information form with [LDG-L0-33-001]
ID: SWHJ9-R-0372
Recovered from: LDG-L0-33-001
The system SHALL show the Japanese order information form with a billing section titled `請求書送付先` and a shipping section titled `商品配送先`, posted to the order action, with a submit button labelled `送信`. The system SHALL accept family name and given name up to `30` characters and postal code up to `12` characters (labels `姓`, `名`, `郵便番号`), validate them, and prefill them from the customer's contact info. GIVEN the shipping section is rendered WHEN the page is shown THEN the system SHALL prefill the shipping fields (family name, given name, zip, state, city, streets, country, telephone, email) with the same customer contact info values as billing.

#### Scenario: Screen is used
ID: SWHJ9-R-0372.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the shipping section is rendered WHEN the page is shown
- **THEN** The system SHALL show the Japanese order information form with a billing section titled `請求書送付先` and a shipping section titled `商品配送先`, posted to the order action, with a submit button labelled `送信`. The system SHALL accept family name and given name up to `30` characters and postal code up to `12` characters (labels `姓`, `名`, `郵便番号`), validate them, and prefill them from the customer's contact info. GIVEN the shipping section is rendered WHEN the page is shown THEN the system SHALL prefill the shipping fields (family name, given name, zip, state, city, streets, country, telephone, email) with the same customer contact info values as billing.

### Requirement: Screen offer a prefecture selector (label 都道府県名) for [LDG-L0-33-002]
ID: SWHJ9-R-2891
Recovered from: LDG-L0-33-002
The system SHALL offer a prefecture selector (label `都道府県名`) for billing and shipping with only `東京都`, `大阪府`, `長野県`, preselecting the customer's state. The system SHALL offer a country selector (label `国名`) with `アメリカ`, `カナダ`, `日本`; billing also offers `中国`, shipping does not. GIVEN the page is rendered WHEN the selectors are shown THEN the country selector has no blank option, so a selection is always submitted.

#### Scenario: Screen is used
ID: SWHJ9-R-2891.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the page is rendered WHEN the selectors are shown
- **THEN** The system SHALL offer a prefecture selector (label `都道府県名`) for billing and shipping with only `東京都`, `大阪府`, `長野県`, preselecting the customer's state. The system SHALL offer a country selector (label `国名`) with `アメリカ`, `カナダ`, `日本`; billing also offers `中国`, shipping does not. GIVEN the page is rendered WHEN the selectors are shown THEN the country selector has no blank option, so a selection is always submitted.

### Requirement: Screen accept city (label 市町村名), street (町名番地) and [LDG-L0-33-003]
ID: SWHJ9-R-0373
Recovered from: LDG-L0-33-003
The system SHALL accept city (label `市町村名`), street (`町名番地`) and second address line up to `70` characters, with a visible size of `55` for city and street; city and street 1 are validated, street 2 is not validated. The system SHALL accept billing and shipping telephone and email with a maximum length of `70` and a visible size of `12`, validated, prefilled from the customer's telephone and email.

#### Scenario: Screen is used
ID: SWHJ9-R-0373.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL accept city (label `市町村名`), street (`町名番地`) and second address line up to `70` characters, with a visible size of `55` for city and street; city and street 1 are validated, street 2 is not validated. The system SHALL accept billing and shipping telephone and email with a maximum length of `70` and a visible size of `12`, validated, prefilled from the customer's telephone and email.

### Requirement: Screen show on the order-completed page the heading [LDG-L0-34-005]
ID: SWHJ9-R-2892
Recovered from: LDG-L0-34-005
The system SHALL show on the order-completed page the heading `注文が完了しました`, the order id between `あなたの注文 Id は` and `です。`, a statement that a confirmation email will arrive `すぐに` at the order's email address (`宛に確認メールが届きます`), and the thank-you `Java ペット屋さんデモをご利用いただきましてありがとうございました。`. The order id and email are read from the order response without a null check.

#### Scenario: Screen is used
ID: SWHJ9-R-2892.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL show on the order-completed page the heading `注文が完了しました`, the order id between `あなたの注文 Id は` and `です。`, a statement that a confirmation email will arrive `すぐに` at the order's email address (`宛に確認メールが届きます`), and the thank-you `Java ペット屋さんデモをご利用いただきましてありがとうございました。`. The order id and email are read from the order response without a null check.

### Requirement: Requirement publish the credit card bean under ejb/petstore/customer/CreditCard, [LDG-L0-49-003]
ID: SWHJ9-R-2894
Recovered from: LDG-L0-49-003
The system SHALL publish the credit card bean under `ejb/petstore/customer/CreditCard`, with IOR transport integrity, confidentiality, establish-trust-in-target and establish-trust-in-client all `supported`; as-context authentication method `username_password`, realm `default`, required `true`; and sas-context caller-propagation `supported`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2894.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL publish the credit card bean under `ejb/petstore/customer/CreditCard`, with IOR transport integrity, confidentiality, establish-trust-in-target and establish-trust-in-client all `supported`; as-context authentication method `username_password`, realm `default`, required `true`; and sas-context caller-propagation `supported`.

### Requirement: Requirement publish the address bean under ejb/petstore/customer/Address with [LDG-L0-49-006]
ID: SWHJ9-R-0030
Recovered from: LDG-L0-49-006
The system SHALL publish the address bean under `ejb/petstore/customer/Address` with the same security configuration as the credit card bean.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0030.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL publish the address bean under `ejb/petstore/customer/Address` with the same security configuration as the credit card bean.

### Requirement: Requirement publish the contact info bean under ejb/petstore/customer/ContactInfo [LDG-L0-49-009]
ID: SWHJ9-R-0031
Recovered from: LDG-L0-49-009
The system SHALL publish the contact info bean under `ejb/petstore/customer/ContactInfo` with the same security configuration as the credit card bean.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0031.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL publish the contact info bean under `ejb/petstore/customer/ContactInfo` with the same security configuration as the credit card bean.

### Requirement: Integration resolve the contact info bean's reference to [LDG-L0-49-010]
ID: SWHJ9-R-1353
Recovered from: LDG-L0-49-010
The system SHALL resolve the contact info bean's reference to the address bean to `ejb/petstore/customer/Address`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1353.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL resolve the contact info bean's reference to the address bean to `ejb/petstore/customer/Address`.

### Requirement: Requirement NOT allow the contact-info name constants holder [LDG-L0-63-014]
ID: SWHJ9-R-1354
Recovered from: LDG-L0-63-014
The system SHALL NOT allow the contact-info name constants holder to be instantiated.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1354.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL NOT allow the contact-info name constants holder to be instantiated.

### Requirement: Requirement look up the Address component under the [LDG-L0-63-015]
ID: SWHJ9-R-1355
Recovered from: LDG-L0-63-015
The system SHALL look up the Address component under the fixed name `java:comp/env/ejb/Address`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1355.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL look up the Address component under the fixed name `java:comp/env/ejb/Address`.

### Requirement: Data store credit cards as a container-managed persistent [LDG-L0-66-001]
ID: SWHJ9-R-2883
Recovered from: LDG-L0-66-001
The system SHALL store credit cards as a container-managed persistent entity with abstract schema `CreditCard`, non-reentrant, using the caller's identity, with primary key type `java.lang.Object`. GIVEN access is local only THEN the system SHALL expose credit cards only through local home and local interfaces, with no remote interface. WHEN card data is stored THEN the system SHALL persist cardNumber, cardType and expiryDate with no validation or encryption declared in the descriptor.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2883.01
- **GIVEN** the situation the legacy record describes
- **WHEN** access is local only
- **THEN** The system SHALL store credit cards as a container-managed persistent entity with abstract schema `CreditCard`, non-reentrant, using the caller's identity, with primary key type `java.lang.Object`. GIVEN access is local only THEN the system SHALL expose credit cards only through local home and local interfaces, with no remote interface. WHEN card data is stored THEN the system SHALL persist cardNumber, cardType and expiryDate with no validation or encryption declared in the descriptor.

### Requirement: Data persist the credit card field expiryDate. [LDG-L0-66-002]
ID: SWHJ9-R-0032
Recovered from: LDG-L0-66-002
The system SHALL persist the credit card field `expiryDate`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0032.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL persist the credit card field `expiryDate`.

### Requirement: Data persist the credit card field cardType. [LDG-L0-66-003]
ID: SWHJ9-R-0033
Recovered from: LDG-L0-66-003
The system SHALL persist the credit card field `cardType`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0033.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL persist the credit card field `cardType`.

### Requirement: Data persist the credit card field cardNumber. [LDG-L0-66-004]
ID: SWHJ9-R-0034
Recovered from: LDG-L0-66-004
The system SHALL persist the credit card field `cardNumber`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0034.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL persist the credit card field `cardNumber`.

### Requirement: Rule allow any caller to invoke all credit [LDG-L0-66-005]
ID: SWHJ9-R-0035
Recovered from: LDG-L0-66-005
The system SHALL allow any caller to invoke all credit card methods without requiring a role.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0035.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL allow any caller to invoke all credit card methods without requiring a role.

### Requirement: Rule a credit card is removed by primary [LDG-L0-66-006]
ID: SWHJ9-R-1356
Recovered from: LDG-L0-66-006
WHEN a credit card is removed by primary key through the home, the system SHALL run the operation in a transaction (all or nothing).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1356.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is removed by primary key through the home
- **THEN** WHEN a credit card is removed by primary key through the home, the system SHALL run the operation in a transaction (all or nothing).

### Requirement: Rule the expiry date is read, the system [LDG-L0-66-007]
ID: SWHJ9-R-1357
Recovered from: LDG-L0-66-007
WHEN the expiry date is read, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1357.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the expiry date is read
- **THEN** WHEN the expiry date is read, the system SHALL run the operation in a transaction.

### Requirement: Rule the expiry month is read, the system [LDG-L0-66-008]
ID: SWHJ9-R-1358
Recovered from: LDG-L0-66-008
WHEN the expiry month is read, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1358.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the expiry month is read
- **THEN** WHEN the expiry month is read, the system SHALL run the operation in a transaction.

### Requirement: Rule the expiry year is read, the system [LDG-L0-66-009]
ID: SWHJ9-R-1359
Recovered from: LDG-L0-66-009
WHEN the expiry year is read, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1359.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the expiry year is read
- **THEN** WHEN the expiry year is read, the system SHALL run the operation in a transaction.

### Requirement: Rule the expiry date is set, the system [LDG-L0-66-010]
ID: SWHJ9-R-1360
Recovered from: LDG-L0-66-010
WHEN the expiry date is set, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1360.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the expiry date is set
- **THEN** WHEN the expiry date is set, the system SHALL run the operation in a transaction.

### Requirement: Rule a credit card is found by primary [LDG-L0-66-011]
ID: SWHJ9-R-1361
Recovered from: LDG-L0-66-011
WHEN a credit card is found by primary key, the system SHALL run the lookup in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1361.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is found by primary key
- **THEN** WHEN a credit card is found by primary key, the system SHALL run the lookup in a transaction.

### Requirement: Rule a credit card is created from three [LDG-L0-66-012]
ID: SWHJ9-R-1362
Recovered from: LDG-L0-66-012
WHEN a credit card is created from three string values, the system SHALL run the creation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1362.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is created from three string values
- **THEN** WHEN a credit card is created from three string values, the system SHALL run the creation in a transaction.

### Requirement: Rule a credit card is created from another [LDG-L0-66-013]
ID: SWHJ9-R-1363
Recovered from: LDG-L0-66-013
WHEN a credit card is created from another CreditCard, the system SHALL run the creation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1363.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is created from another CreditCard
- **THEN** WHEN a credit card is created from another CreditCard, the system SHALL run the creation in a transaction.

### Requirement: Rule the card type is set, the system [LDG-L0-66-014]
ID: SWHJ9-R-1364
Recovered from: LDG-L0-66-014
WHEN the card type is set, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1364.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the card type is set
- **THEN** WHEN the card type is set, the system SHALL run the operation in a transaction.

### Requirement: Rule a credit card instance is removed, the [LDG-L0-66-015]
ID: SWHJ9-R-1365
Recovered from: LDG-L0-66-015
WHEN a credit card instance is removed, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1365.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card instance is removed
- **THEN** WHEN a credit card instance is removed, the system SHALL run the operation in a transaction.

### Requirement: Rule a credit card is created with no [LDG-L0-66-016]
ID: SWHJ9-R-0376
Recovered from: LDG-L0-66-016
WHEN a credit card is created with no arguments, the system SHALL run the creation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0376.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a credit card is created with no arguments
- **THEN** WHEN a credit card is created with no arguments, the system SHALL run the creation in a transaction.

### Requirement: Rule the card number is read, the system [LDG-L0-66-017]
ID: SWHJ9-R-1366
Recovered from: LDG-L0-66-017
WHEN the card number is read, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1366.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the card number is read
- **THEN** WHEN the card number is read, the system SHALL run the operation in a transaction.

### Requirement: Rule the card number is set, the system [LDG-L0-66-018]
ID: SWHJ9-R-1367
Recovered from: LDG-L0-66-018
WHEN the card number is set, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1367.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the card number is set
- **THEN** WHEN the card number is set, the system SHALL run the operation in a transaction.

### Requirement: Rule the card type is read, the system [LDG-L0-66-019]
ID: SWHJ9-R-1368
Recovered from: LDG-L0-66-019
WHEN the card type is read, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1368.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the card type is read
- **THEN** WHEN the card type is read, the system SHALL run the operation in a transaction.

### Requirement: Rule the card data is read, the system [LDG-L0-66-020]
ID: SWHJ9-R-1369
Recovered from: LDG-L0-66-020
WHEN the card data is read, the system SHALL run the operation in a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1369.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the card data is read
- **THEN** WHEN the card data is read, the system SHALL run the operation in a transaction.

### Requirement: Rule allow any caller to invoke every credit [LDG-L0-69-002]
ID: SWHJ9-R-0036
Recovered from: LDG-L0-69-002
The system SHALL allow any caller to invoke every credit card record method without any role check: remove, setExpiryDate, getExpiryDate, getEJBLocalHome, findByPrimaryKey, setCardType, getPrimaryKey, create(), setCardNumber, getCardType, getCardNumber, isIdentical.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0036.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL allow any caller to invoke every credit card record method without any role check: remove, setExpiryDate, getExpiryDate, getEJBLocalHome, findByPrimaryKey, setCardType, getPrimaryKey, create(), setCardNumber, getCardType, getCardNumber, isIdentical.

### Requirement: Rule run removal of a credit card by [LDG-L0-70-009]
ID: SWHJ9-R-0037
Recovered from: LDG-L0-70-009
The system SHALL run removal of a credit card by primary key inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0037.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run removal of a credit card by primary key inside a transaction (`Required`).

### Requirement: Rule apply the same Required transaction attribute to [LDG-L0-70-010]
ID: SWHJ9-R-0038
Recovered from: LDG-L0-70-010
The system SHALL apply the same `Required` transaction attribute to the credit card home remove(Object) operation, which is declared a second time.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0038.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL apply the same `Required` transaction attribute to the credit card home remove(Object) operation, which is declared a second time.

### Requirement: Rule run reading the credit card expiry date [LDG-L0-70-011]
ID: SWHJ9-R-0039
Recovered from: LDG-L0-70-011
The system SHALL run reading the credit card expiry date inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0039.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading the credit card expiry date inside a transaction (`Required`).

### Requirement: Rule run reading the credit card expiry month [LDG-L0-70-012]
ID: SWHJ9-R-0040
Recovered from: LDG-L0-70-012
The system SHALL run reading the credit card expiry month inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0040.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading the credit card expiry month inside a transaction (`Required`).

### Requirement: Rule run reading the credit card expiry year [LDG-L0-70-013]
ID: SWHJ9-R-0041
Recovered from: LDG-L0-70-013
The system SHALL run reading the credit card expiry year inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0041.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading the credit card expiry year inside a transaction (`Required`).

### Requirement: Rule run setting the credit card expiry date [LDG-L0-70-014]
ID: SWHJ9-R-0042
Recovered from: LDG-L0-70-014
The system SHALL run setting the credit card expiry date inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0042.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run setting the credit card expiry date inside a transaction (`Required`).

### Requirement: Rule run reading the credit card data inside [LDG-L0-70-015]
ID: SWHJ9-R-0043
Recovered from: LDG-L0-70-015
The system SHALL run reading the credit card data inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0043.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading the credit card data inside a transaction (`Required`).

### Requirement: Rule run finding a credit card by primary [LDG-L0-70-016]
ID: SWHJ9-R-0044
Recovered from: LDG-L0-70-016
The system SHALL run finding a credit card by primary key inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0044.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run finding a credit card by primary key inside a transaction (`Required`).

### Requirement: Rule run creation of a credit card with [LDG-L0-70-017]
ID: SWHJ9-R-0045
Recovered from: LDG-L0-70-017
The system SHALL run creation of a credit card with three String arguments inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0045.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run creation of a credit card with three String arguments inside a transaction (`Required`).

### Requirement: Rule run setting the credit card type inside [LDG-L0-70-018]
ID: SWHJ9-R-0046
Recovered from: LDG-L0-70-018
The system SHALL run setting the credit card type inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0046.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run setting the credit card type inside a transaction (`Required`).

### Requirement: Rule run removal of a credit card instance [LDG-L0-70-019]
ID: SWHJ9-R-0047
Recovered from: LDG-L0-70-019
The system SHALL run removal of a credit card instance inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0047.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run removal of a credit card instance inside a transaction (`Required`).

### Requirement: Rule run credit card home creation with no [LDG-L0-70-020]
ID: SWHJ9-R-0048
Recovered from: LDG-L0-70-020
The system SHALL run credit card home creation with no arguments inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0048.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run credit card home creation with no arguments inside a transaction (`Required`).

### Requirement: Rule run reading the credit card number inside [LDG-L0-70-021]
ID: SWHJ9-R-0049
Recovered from: LDG-L0-70-021
The system SHALL run reading the credit card number inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0049.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading the credit card number inside a transaction (`Required`).

### Requirement: Rule run setting the credit card number inside [LDG-L0-70-022]
ID: SWHJ9-R-0050
Recovered from: LDG-L0-70-022
The system SHALL run setting the credit card number inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0050.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run setting the credit card number inside a transaction (`Required`).

### Requirement: Rule run reading the credit card type inside [LDG-L0-70-023]
ID: SWHJ9-R-0051
Recovered from: LDG-L0-70-023
The system SHALL run reading the credit card type inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0051.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading the credit card type inside a transaction (`Required`).

### Requirement: Rule apply the same Required transaction attribute to [LDG-L0-70-024]
ID: SWHJ9-R-0052
Recovered from: LDG-L0-70-024
The system SHALL apply the same `Required` transaction attribute to credit card getData(), which is declared a second time.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0052.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL apply the same `Required` transaction attribute to credit card getData(), which is declared a second time.

### Requirement: Rule run removal of contact info by primary [LDG-L0-70-025]
ID: SWHJ9-R-1370
Recovered from: LDG-L0-70-025
The system SHALL run removal of contact info by primary key inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1370.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run removal of contact info by primary key inside a transaction (`Required`).

### Requirement: Rule run reading contact info telephone inside a [LDG-L0-70-026]
ID: SWHJ9-R-1371
Recovered from: LDG-L0-70-026
The system SHALL run reading contact info telephone inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1371.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading contact info telephone inside a transaction (`Required`).

### Requirement: Rule run setting contact info family name inside [LDG-L0-70-027]
ID: SWHJ9-R-1372
Recovered from: LDG-L0-70-027
The system SHALL run setting contact info family name inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1372.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run setting contact info family name inside a transaction (`Required`).

### Requirement: Rule run reading contact info family name inside [LDG-L0-70-028]
ID: SWHJ9-R-1373
Recovered from: LDG-L0-70-028
The system SHALL run reading contact info family name inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1373.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading contact info family name inside a transaction (`Required`).

### Requirement: Rule run setting contact info email inside a [LDG-L0-70-029]
ID: SWHJ9-R-1374
Recovered from: LDG-L0-70-029
The system SHALL run setting contact info email inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1374.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run setting contact info email inside a transaction (`Required`).

### Requirement: Rule run finding contact info by primary key [LDG-L0-70-030]
ID: SWHJ9-R-1375
Recovered from: LDG-L0-70-030
The system SHALL run finding contact info by primary key inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1375.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run finding contact info by primary key inside a transaction (`Required`).

### Requirement: Rule run setting contact info telephone inside a [LDG-L0-70-031]
ID: SWHJ9-R-1376
Recovered from: LDG-L0-70-031
The system SHALL run setting contact info telephone inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1376.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run setting contact info telephone inside a transaction (`Required`).

### Requirement: Rule run reading contact info given name inside [LDG-L0-70-032]
ID: SWHJ9-R-1377
Recovered from: LDG-L0-70-032
The system SHALL run reading contact info given name inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1377.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading contact info given name inside a transaction (`Required`).

### Requirement: Rule run reading contact info email inside a [LDG-L0-70-033]
ID: SWHJ9-R-1378
Recovered from: LDG-L0-70-033
The system SHALL run reading contact info email inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1378.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run reading contact info email inside a transaction (`Required`).

### Requirement: Rule fail the client-state button tag with an [LDG-L0-112-001]
ID: SWHJ9-R-0362
Recovered from: LDG-L0-112-001
The system SHALL fail the client-state button tag with an error `ClientStateTag error: either an imageURL or buttonText attribute must be specified.` GIVEN neither an image URL nor button text is set. WHEN validation passes THEN the system SHALL buffer the tag body.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0362.01
- **GIVEN** the situation the legacy record describes
- **WHEN** neither an image URL nor button text is set. WHEN validation passes
- **THEN** The system SHALL fail the client-state button tag with an error `ClientStateTag error: either an imageURL or buttonText attribute must be specified.` GIVEN neither an image URL nor button text is set. WHEN validation passes THEN the system SHALL buffer the tag body.

### Requirement: Flow emit output starting with a form <form [LDG-L0-112-002]
ID: SWHJ9-R-1320
Recovered from: LDG-L0-112-002
The system SHALL emit output starting with a form `<form method="POST" action="` followed by the target URL and `">`. WHEN parameters were added via sub tags THEN the system SHALL emit each as a hidden input (`<input type="hidden" name="`) with its key as name and its value. The system SHALL always emit a hidden `referring_URL` holding the last path segment of the request URI (the check is always true). The system SHALL emit a hidden `referring_screen` holding the session's previous screen attribute, or the text `null` if unset. The system SHALL emit a hidden `cacheId` holding the tag id.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1320.01
- **GIVEN** the situation the legacy record describes
- **WHEN** parameters were added via sub tags
- **THEN** The system SHALL emit output starting with a form `<form method="POST" action="` followed by the target URL and `">`. WHEN parameters were added via sub tags THEN the system SHALL emit each as a hidden input (`<input type="hidden" name="`) with its key as name and its value. The system SHALL always emit a hidden `referring_URL` holding the last path segment of the request URI (the check is always true). The system SHALL emit a hidden `referring_screen` holding the session's previous screen attribute, or the text `null` if unset. The system SHALL emit a hidden `cacheId` holding the tag id.

### Requirement: Rule The system SHALL, WHEN the request parameter [LDG-L0-112-003]
ID: SWHJ9-R-2885
Recovered from: LDG-L0-112-003
The system SHALL, WHEN the request parameter map is non-empty, emit each parameter whose name does not start with `cacheId` as a hidden input using its first value; the parameter-encoding flag cannot be turned off and is always true. WHEN attribute encoding is true THEN, for request attributes whose names do not start with `cacheId` or `javax.servlet`, the system SHALL Base64-encode (`ISO-8859-1`) serializable (`java.io.Serializable`) attributes into a hidden input named `cacheId_attribute_<key>` (`_attribute_`), and log non-serializable ones to stdout. GIVEN an IOException THEN the system SHALL log `ClientStateTag caught: ` to stderr and skip the attribute. GIVEN a ClassNotFoundException THEN the system SHALL log it to stderr. A null attribute value causes a NullPointerException.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2885.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the request parameter map is non-empty
- **THEN** The system SHALL, WHEN the request parameter map is non-empty, emit each parameter whose name does not start with `cacheId` as a hidden input using its first value; the parameter-encoding flag cannot be turned off and is always true. WHEN attribute encoding is true THEN, for request attributes whose names do not start with `cacheId` or `javax.servlet`, the system SHALL Base64-encode (`ISO-8859-1`) serializable (`java.io.Serializable`) attributes into a hidden input named `cacheId_attribute_<key>` (`_attribute_`), and log non-serializable ones to stdout. GIVEN an IOException THEN the system SHALL log `ClientStateTag caught: ` to stderr and skip the attribute. GIVEN a ClassNotFoundException THEN the system SHALL log it to stderr. A null attribute value causes a NullPointerException.

### Requirement: Screen an image URL is set THEN the [LDG-L0-112-004]
ID: SWHJ9-R-2887
Recovered from: LDG-L0-112-004
WHEN an image URL is set THEN the system SHALL emit an input `type="image"` with alt text and src. WHEN no image URL is set THEN the system SHALL emit an input `type="submit"` with alt text and the button text as value. The default alt text SHALL be an empty string and the alt text SHALL be emitted for both.

#### Scenario: Screen is used
ID: SWHJ9-R-2887.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an image URL is set
- **THEN** the system SHALL emit an input `type="image"` with alt text and src. WHEN no image URL is set THEN the system SHALL emit an input `type="submit"` with alt text and the button text as value. The default alt text SHALL be an empty string and the alt text SHALL be emitted for both.

### Requirement: Rule close the form with </form> and write [LDG-L0-112-005]
ID: SWHJ9-R-0363
Recovered from: LDG-L0-112-005
The system SHALL close the form with `</form>` and write the buffer to the page. GIVEN an IOException on write THEN the system SHALL swallow it and log `ClientStateTag: Problems with writing...` to stderr. At end of tag the system SHALL reset all fields to defaults (alt text empty, encode flags true) and continue page evaluation. The system SHALL write parameter keys and values, referring URL, screen, cacheId and button text without HTML escaping. GIVEN cacheId is not set THEN the cacheId is emitted as the text `null`, and WHEN the request parameter map is non-empty a NullPointerException occurs.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0363.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an IOException on write
- **THEN** The system SHALL close the form with `</form>` and write the buffer to the page. GIVEN an IOException on write THEN the system SHALL swallow it and log `ClientStateTag: Problems with writing...` to stderr. At end of tag the system SHALL reset all fields to defaults (alt text empty, encode flags true) and continue page evaluation. The system SHALL write parameter keys and values, referring URL, screen, cacheId and button text without HTML escaping. GIVEN cacheId is not set THEN the cacheId is emitted as the text `null`, and WHEN the request parameter map is non-empty a NullPointerException occurs.

### Requirement: Rule The system SHALL, WHEN the parameters map [LDG-L0-112-006]
ID: SWHJ9-R-1321
Recovered from: LDG-L0-112-006
The system SHALL, WHEN the parameters map is null and a parameter is added, create the map and then store the key and value.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1321.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the parameters map is null and a parameter is added
- **THEN** The system SHALL, WHEN the parameters map is null and a parameter is added, create the map and then store the key and value.

### Requirement: Rule The system SHALL, WHEN the encode-request-parameters setting [LDG-L0-112-007]
ID: SWHJ9-R-0364
Recovered from: LDG-L0-112-007
The system SHALL, WHEN the encode-request-parameters setting is called, set the attribute-encoding flag instead of the parameter-encoding flag; parameters are always encoded and the attribute flag is overwritten by the last setter.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0364.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the encode-request-parameters setting is called
- **THEN** The system SHALL, WHEN the encode-request-parameters setting is called, set the attribute-encoding flag instead of the parameter-encoding flag; parameters are always encoded and the attribute flag is overwritten by the last setter.

### Requirement: Rule The system SHALL, WHEN a validated field [LDG-L0-113-001]
ID: SWHJ9-R-1322
Recovered from: LDG-L0-113-001
The system SHALL, WHEN a validated field is registered on a form, store the field name and type in a name-sorted collection so that the validation script emits fields in alphabetical order of field name.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1322.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a validated field is registered on a form
- **THEN** The system SHALL, WHEN a validated field is registered on a form, store the field name and type in a name-sorted collection so that the validation script emits fields in alphabetical order of field name.

### Requirement: Rule The system SHALL, WHEN the form tag [LDG-L0-113-002]
ID: SWHJ9-R-1323
Recovered from: LDG-L0-113-002
The system SHALL, WHEN the form tag starts, evaluate the tag body and buffer it.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1323.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the form tag starts
- **THEN** The system SHALL, WHEN the form tag starts, evaluate the tag body and buffer it.

### Requirement: Rule The system SHALL, WHEN the form body [LDG-L0-113-003]
ID: SWHJ9-R-1324
Recovered from: LDG-L0-113-003
The system SHALL, WHEN the form body has been evaluated, capture the body text as the form HTML, clear the buffer and not repeat the body.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1324.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the form body has been evaluated
- **THEN** The system SHALL, WHEN the form body has been evaluated, capture the body text as the form HTML, clear the buffer and not repeat the body.

### Requirement: Rule The system SHALL, WHEN the form end [LDG-L0-113-004]
ID: SWHJ9-R-0365
Recovered from: LDG-L0-113-004
The system SHALL, WHEN the form end tag is reached, emit inside a script block `<script language="JavaScript">` a function `validate_<name>` that starts with ` var ret = true;` and ends with ` return ret;`. GIVEN each validated field, THEN the script SHALL test whether `window.document.<form>.<field>.value == ""` and, if so, show the alert `<fieldName> is empty.` and set `ret = false`, checking all fields without early exit. The form submit SHALL be blocked client-side only through onSubmit returning false. The validated field type SHALL be stored but never used; every field is checked only for an empty value.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0365.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the form end tag is reached
- **THEN** The system SHALL, WHEN the form end tag is reached, emit inside a script block `<script language="JavaScript">` a function `validate_<name>` that starts with ` var ret = true;` and ends with ` return ret;`. GIVEN each validated field, THEN the script SHALL test whether `window.document.<form>.<field>.value == ""` and, if so, show the alert `<fieldName> is empty.` and set `ret = false`, checking all fields without early exit. The form submit SHALL be blocked client-side only through onSubmit returning false. The validated field type SHALL be stored but never used; every field is checked only for an empty value.

### Requirement: Rule The system SHALL, WHEN the form end [LDG-L0-113-005]
ID: SWHJ9-R-0366
Recovered from: LDG-L0-113-005
The system SHALL, WHEN the form end tag is reached, print the script before the form, then emit a `<form ` element with name, action, method and `onSubmit="return validate_<name>` calling the validation function, containing the buffered body and closed by `</form>`, and return EVAL_PAGE. GIVEN an IOException when writing output, THEN the system SHALL throw a tag exception with message prefixed `FormTag: `. WHEN the end tag completes, the system SHALL always reset validated fields, name, action, method and form HTML. Field names, form name, action and method SHALL be inserted verbatim without escaping or null check; an unset name, action or method SHALL render as the text `null`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0366.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the form end tag is reached
- **THEN** The system SHALL, WHEN the form end tag is reached, print the script before the form, then emit a `<form ` element with name, action, method and `onSubmit="return validate_<name>` calling the validation function, containing the buffered body and closed by `</form>`, and return EVAL_PAGE. GIVEN an IOException when writing output, THEN the system SHALL throw a tag exception with message prefixed `FormTag: `. WHEN the end tag completes, the system SHALL always reset validated fields, name, action, method and form HTML. Field names, form name, action and method SHALL be inserted verbatim without escaping or null check; an unset name, action or method SHALL render as the text `null`.

### Requirement: Integration resolve the contact info component under the [LDG-L0-76-001]
ID: SWHJ9-R-1379
Recovered from: LDG-L0-76-001
The system SHALL resolve the contact info component under the name `java:comp/env/ejb/ContactInfo`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1379.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL resolve the contact info component under the name `java:comp/env/ejb/ContactInfo`.

### Requirement: Integration resolve the credit card component under the [LDG-L0-76-002]
ID: SWHJ9-R-1380
Recovered from: LDG-L0-76-002
The system SHALL resolve the credit card component under the name `java:comp/env/ejb/CreditCard`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1380.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL resolve the credit card component under the name `java:comp/env/ejb/CreditCard`.

### Requirement: Rule run each of these contact info operations [LDG-L0-78-005]
ID: SWHJ9-R-1381
Recovered from: LDG-L0-78-005
The system SHALL run each of these contact info operations inside a transaction (`Required`): remove (home and local), get and set telephone, get and set family name, get given name, get and set email, set address, find by primary key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1381.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run each of these contact info operations inside a transaction (`Required`): remove (home and local), get and set telephone, get and set family name, get given name, get and set email, set address, find by primary key.

### Requirement: Rule run credit card removal by key through [LDG-L0-79-023]
ID: SWHJ9-R-0053
Recovered from: LDG-L0-79-023
The system SHALL run credit card removal by key through the home inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0053.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run credit card removal by key through the home inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run the credit card expiry date read [LDG-L0-79-024]
ID: SWHJ9-R-0054
Recovered from: LDG-L0-79-024
The system SHALL run the credit card expiry date read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0054.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run the credit card expiry date read inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run the credit card expiry month read [LDG-L0-79-025]
ID: SWHJ9-R-0055
Recovered from: LDG-L0-79-025
The system SHALL run the credit card expiry month read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0055.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run the credit card expiry month read inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run the credit card expiry year read [LDG-L0-79-026]
ID: SWHJ9-R-0056
Recovered from: LDG-L0-79-026
The system SHALL run the credit card expiry year read inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0056.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run the credit card expiry year read inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run the credit card expiry date update [LDG-L0-79-027]
ID: SWHJ9-R-0057
Recovered from: LDG-L0-79-027
The system SHALL run the credit card expiry date update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0057.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run the credit card expiry date update inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run credit card data retrieval inside a [LDG-L0-79-028]
ID: SWHJ9-R-0058
Recovered from: LDG-L0-79-028
The system SHALL run credit card data retrieval inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0058.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run credit card data retrieval inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run the credit card lookup by primary [LDG-L0-79-029]
ID: SWHJ9-R-0059
Recovered from: LDG-L0-79-029
The system SHALL run the credit card lookup by primary key inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0059.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run the credit card lookup by primary key inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run credit card creation from three strings [LDG-L0-79-030]
ID: SWHJ9-R-0060
Recovered from: LDG-L0-79-030
The system SHALL run credit card creation from three strings inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0060.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run credit card creation from three strings inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run the credit card type update inside [LDG-L0-79-031]
ID: SWHJ9-R-0061
Recovered from: LDG-L0-79-031
The system SHALL run the credit card type update inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0061.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run the credit card type update inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run credit card removal inside a transaction, [LDG-L0-79-032]
ID: SWHJ9-R-0062
Recovered from: LDG-L0-79-032
The system SHALL run credit card removal inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0062.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run credit card removal inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule run no-argument credit card creation inside a [LDG-L0-79-033]
ID: SWHJ9-R-0063
Recovered from: LDG-L0-79-033
The system SHALL run no-argument credit card creation inside a transaction, joining the caller's transaction or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0063.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL run no-argument credit card creation inside a transaction, joining the caller's transaction or starting one.

### Requirement: Rule The system SHALL, WHEN placing an order, [LDG-L9-2-004]
ID: SWHJ9-R-2900
Recovered from: LDG-L9-2-004
The system SHALL, WHEN placing an order, obtain the order id from the unique id generator with `1001`; GIVEN the generator lookup or create failed, THEN the failure is only printed and a null-reference error occurs. The system SHALL reject an order whose cart has no items with `Shopping cart is empty`. The system SHALL, for each cart item, create a line item numbered from `0` as a string, with quantity and cost as float, and accumulate the total as cost times quantity in float.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2900.01
- **GIVEN** the situation the legacy record describes
- **WHEN** placing an order
- **THEN** The system SHALL, WHEN placing an order, obtain the order id from the unique id generator with `1001`; GIVEN the generator lookup or create failed, THEN the failure is only printed and a null-reference error occurs. The system SHALL reject an order whose cart has no items with `Shopping cart is empty`. The system SHALL, for each cart item, create a line item numbered from `0` as a string, with quantity and cost as float, and accumulate the total as cost times quantity in float.

### Requirement: Flow build the purchase order with user id [LDG-L9-2-005]
ID: SWHJ9-R-2901
Recovered from: LDG-L9-2-005
The system SHALL build the purchase order with user id from the shopping client facade, email from the bill-to email, the current date as order date, and shipping, billing, credit card and locale (session attribute) set on the order. The system SHALL, after building the order, send the order XML asynchronously, empty the cart, and return a response with the bill-to email and order id. GIVEN a service-locator or XML failure, THEN it is printed; GIVEN a create failure, THEN it is silently ignored; in all cases the cart is still emptied and the response is still returned.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2901.01
- **GIVEN** the situation the legacy record describes
- **WHEN** a service-locator or XML failure
- **THEN** The system SHALL build the purchase order with user id from the shopping client facade, email from the bill-to email, the current date as order date, and shipping, billing, credit card and locale (session attribute) set on the order. The system SHALL, after building the order, send the order XML asynchronously, empty the cart, and return a response with the bill-to email and order id. GIVEN a service-locator or XML failure, THEN it is printed; GIVEN a create failure, THEN it is silently ignored; in all cases the cart is still emptied and the response is still returned.

### Requirement: Data represent a credit card exchanged document as [CC-CHK-ENT-0001]
ID: SWHJ9-R-2886
Recovered from: CC-CHK-ENT-0001
The system SHALL represent a credit card exchanged document as a `CreditCard` element containing, in order, exactly one `CardNumber`, one `CardType` and one `ExpiryDate`, each holding text.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2886.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL represent a credit card exchanged document as a `CreditCard` element containing, in order, exactly one `CardNumber`, one `CardType` and one `ExpiryDate`, each holding text.

### Requirement: Data store an address keyed by address_id (max [DDL-DM-ENT-0003]
ID: SWHJ9-R-0002
Recovered from: DDL-DM-ENT-0003
The system SHALL store an address keyed by `address_id` (max 40) with `street_name1` (max 80), `city` (max 80), `state` (max 40), `zip_code` (max 20) and `country` (max 40) required, and `street_name2` (max 80) optional.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0002.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL store an address keyed by `address_id` (max 40) with `street_name1` (max 80), `city` (max 80), `state` (max 40), `zip_code` (max 20) and `country` (max 40) required, and `street_name2` (max 80) optional.

### Requirement: Data store contact information keyed by contact_id (max [DDL-DM-ENT-0004]
ID: SWHJ9-R-0003
Recovered from: DDL-DM-ENT-0004
The system SHALL store contact information keyed by `contact_id` (max 40) with `family_name` (max 80), `given_name` (max 80), `telephone` (max 40), `email` (max 120) and `address_id` all required, `address_id` referencing `address`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0003.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL store contact information keyed by `contact_id` (max 40) with `family_name` (max 80), `given_name` (max 80), `telephone` (max 40), `email` (max 120) and `address_id` all required, `address_id` referencing `address`.

### Requirement: Data store a credit card keyed by card_id [DDL-DM-ENT-0005]
ID: SWHJ9-R-0004
Recovered from: DDL-DM-ENT-0005
The system SHALL store a credit card keyed by `card_id` (max 40) with `card_number` (max 40), `card_type` (max 40) and `expiry_date` (max 10) all required, as free text with no format check.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0004.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL store a credit card keyed by `card_id` (max 40) with `card_number` (max 40), `card_type` (max 40) and `expiry_date` (max 10) all required, as free text with no format check.

### Requirement: Data store each purchase order with a unique [DDL3-PO-0001]
ID: SWHJ9-R-0005
Recovered from: DDL3-PO-0001
The system SHALL store each purchase order with a unique mandatory `po_id`, and mandatory `po_user_id`, `po_email_id`, `po_date`, `po_locale`, `po_value`, with `contact_id` referencing an existing contact (`contact_info.contact_id`) and `card_id` referencing an existing credit card (`credit_card.card_id`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0005.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL store each purchase order with a unique mandatory `po_id`, and mandatory `po_user_id`, `po_email_id`, `po_date`, `po_locale`, `po_value`, with `contact_id` referencing an existing contact (`contact_info.contact_id`) and `card_id` referencing an existing credit card (`credit_card.card_id`).

### Requirement: Flow the request order.do is made THEN the [PS-CHECKOUT-WORK-0001]
ID: SWHJ9-R-2902
Recovered from: PS-CHECKOUT-WORK-0001
WHEN the request `order.do` is made THEN the system SHALL process an order event and show the screen `order_complete`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2902.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the request `order.do` is made
- **THEN** the system SHALL process an order event and show the screen `order_complete`.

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

### Requirement: Rule an order is attempted with an empty [PS-CHECKOUT-BUSI-0001]
ID: SWHJ9-R-0380
Recovered from: PS-CHECKOUT-BUSI-0001
GIVEN an order is attempted with an empty cart WHEN the failure is raised THEN the system SHALL show the screen `cart_empty_order_error`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0380.01
- **GIVEN** the situation the legacy record describes
- **WHEN** an order is attempted with an empty cart WHEN the failure is raised
- **THEN** the system SHALL show the screen `cart_empty_order_error`.

### Requirement: Screen provide a screen order_complete titled Order Placed [PS-CHECKOUT-SCRE-0001]
ID: SWHJ9-R-0381
Recovered from: PS-CHECKOUT-SCRE-0001
The system SHALL provide a screen `order_complete` titled `Order Placed` in `en_US`, `Order Placed` in `ja_JP` and `订购完成` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: Screen is used
ID: SWHJ9-R-0381.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide a screen `order_complete` titled `Order Placed` in `en_US`, `Order Placed` in `ja_JP` and `订购完成` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen provide a screen enter_order_information titled Enter Order [PS-CHECKOUT-SCRE-0002]
ID: SWHJ9-R-0382
Recovered from: PS-CHECKOUT-SCRE-0002
The system SHALL provide a screen `enter_order_information` titled `Enter Order Information` in `en_US`, `Enter Order Information` in `ja_JP` and `输入订购信息` in `zh_CN`, composed of banner, sidebar, body and footer.

#### Scenario: Screen is used
ID: SWHJ9-R-0382.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide a screen `enter_order_information` titled `Enter Order Information` in `en_US`, `Enter Order Information` in `ja_JP` and `输入订购信息` in `zh_CN`, composed of banner, sidebar, body and footer.

### Requirement: Screen provide a screen cart_empty_order_error titled Cart Empty [PS-CHECKOUT-SCRE-0003]
ID: SWHJ9-R-0383
Recovered from: PS-CHECKOUT-SCRE-0003
The system SHALL provide a screen `cart_empty_order_error` titled `Cart Empty Error` in `en_US`, `Cart Empty Error` in `ja_JP` and `错误：购物筐为空` in `zh_CN`, composed of banner, sidebar, body and footer.

#### Scenario: Screen is used
ID: SWHJ9-R-0383.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide a screen `cart_empty_order_error` titled `Cart Empty Error` in `en_US`, `Cart Empty Error` in `ja_JP` and `错误：购物筐为空` in `zh_CN`, composed of banner, sidebar, body and footer.

### Requirement: Flow require sign-in at /validateshippinginformation, and WHEN the [WAF-CHK-WF-0001]
ID: SWHJ9-R-0384
Recovered from: WAF-CHK-WF-0001
The system SHALL require sign-in at `/validateshippinginformation`, and WHEN the shipping-information handler returns result `1` THEN it SHALL show `VALIDATE_BILLING_INFORMATION`, and WHEN it returns result `2` THEN it SHALL show `MISSING_FORM_DATA`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0384.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the shipping-information handler returns result `1`
- **THEN** The system SHALL require sign-in at `/validateshippinginformation`, and WHEN the shipping-information handler returns result `1` THEN it SHALL show `VALIDATE_BILLING_INFORMATION`, and WHEN it returns result `2` THEN it SHALL show `MISSING_FORM_DATA`.

### Requirement: Flow require sign-in at /validatebillinginformation, and the account [WAF-CHK-WF-0002]
ID: SWHJ9-R-0385
Recovered from: WAF-CHK-WF-0002
The system SHALL require sign-in at `/validatebillinginformation`, and the account flow result SHALL lead to `ENTER_SHIPPING_INFORMATION` for result `1`, `VALIDATE_BILLING_INFORMATION` for result `2` and `MISSING_FORM_DATA` for result `3`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0385.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL require sign-in at `/validatebillinginformation`, and the account flow result SHALL lead to `ENTER_SHIPPING_INFORMATION` for result `1`, `VALIDATE_BILLING_INFORMATION` for result `2` and `MISSING_FORM_DATA` for result `3`.

### Requirement: Flow require sign-in at /entershippingaddress, and the shipping [WAF-CHK-WF-0003]
ID: SWHJ9-R-0386
Recovered from: WAF-CHK-WF-0003
The system SHALL require sign-in at `/entershippingaddress`, and the shipping flow result SHALL lead to `ENTER_SHIPPING_INFORMATION` for result `1` and `MISSING_FORM_DATA` for result `2`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0386.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL require sign-in at `/entershippingaddress`, and the shipping flow result SHALL lead to `ENTER_SHIPPING_INFORMATION` for result `1` and `MISSING_FORM_DATA` for result `2`.

### Requirement: Flow require sign-in for /placeorder (screen PLACE_ORDER) and [WAF-CHK-WF-0004]
ID: SWHJ9-R-0387
Recovered from: WAF-CHK-WF-0004
The system SHALL require sign-in for `/placeorder` (screen `PLACE_ORDER`) and for `/commitorder` (screen `COMMIT_ORDER`, run through an order handler), and SHALL show `CHECK_OUT` at `/checkout` without sign-in.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0387.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL require sign-in for `/placeorder` (screen `PLACE_ORDER`) and for `/commitorder` (screen `COMMIT_ORDER`, run through an order handler), and SHALL show `CHECK_OUT` at `/checkout` without sign-in.

### Requirement: Screen provide the screen CHECK_OUT with the page [WAF-SCR-SCREEN-0014]
ID: SWHJ9-R-0388
Recovered from: WAF-SCR-SCREEN-0014
The system SHALL provide the screen `CHECK_OUT` with the page title `Check Out`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen is used
ID: SWHJ9-R-0388.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide the screen `CHECK_OUT` with the page title `Check Out`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen provide the screen PLACE_ORDER with the page [WAF-SCR-SCREEN-0015]
ID: SWHJ9-R-0389
Recovered from: WAF-SCR-SCREEN-0015
The system SHALL provide the screen `PLACE_ORDER` with the page title `Enter Your Information`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen is used
ID: SWHJ9-R-0389.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide the screen `PLACE_ORDER` with the page title `Enter Your Information`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen provide the screen ENTER_ACCOUNT_INFORMATION with the page [WAF-SCR-SCREEN-0016]
ID: SWHJ9-R-0390
Recovered from: WAF-SCR-SCREEN-0016
The system SHALL provide the screen `ENTER_ACCOUNT_INFORMATION` with the page title `Enter Account Information`, composed from the template parts banner, top index, body and a developer annotation panel. This screen carries no footer entry, and the request mappings of the same descriptor route to no URL to it.

#### Scenario: Screen is used
ID: SWHJ9-R-0390.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide the screen `ENTER_ACCOUNT_INFORMATION` with the page title `Enter Account Information`, composed from the template parts banner, top index, body and a developer annotation panel. This screen carries no footer entry, and the request mappings of the same descriptor route to no URL to it.

### Requirement: Screen provide the screen ENTER_SHIPPING_INFORMATION with the page [WAF-SCR-SCREEN-0017]
ID: SWHJ9-R-0391
Recovered from: WAF-SCR-SCREEN-0017
The system SHALL provide the screen `ENTER_SHIPPING_INFORMATION` with the page title `Enter Shipping Information`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen is used
ID: SWHJ9-R-0391.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide the screen `ENTER_SHIPPING_INFORMATION` with the page title `Enter Shipping Information`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen provide the screen VALIDATE_BILLING_INFORMATION with the page [WAF-SCR-SCREEN-0018]
ID: SWHJ9-R-0392
Recovered from: WAF-SCR-SCREEN-0018
The system SHALL provide the screen `VALIDATE_BILLING_INFORMATION` with the page title `Confirm Shipping Data`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen is used
ID: SWHJ9-R-0392.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide the screen `VALIDATE_BILLING_INFORMATION` with the page title `Confirm Shipping Data`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen provide the screen COMMIT_ORDER with the page [WAF-SCR-SCREEN-0019]
ID: SWHJ9-R-0393
Recovered from: WAF-SCR-SCREEN-0019
The system SHALL provide the screen `COMMIT_ORDER` with the page title `Order Shipped`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen is used
ID: SWHJ9-R-0393.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide the screen `COMMIT_ORDER` with the page title `Order Shipped`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen provide the screen MISSING_FORM_DATA with the page [WAF-SCR-SCREEN-0020]
ID: SWHJ9-R-0394
Recovered from: WAF-SCR-SCREEN-0020
The system SHALL provide the screen `MISSING_FORM_DATA` with the page title `Missing Form Data`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen is used
ID: SWHJ9-R-0394.01
- **GIVEN** the situation the legacy record describes
- **WHEN** the described behaviour is exercised
- **THEN** The system SHALL provide the screen `MISSING_FORM_DATA` with the page title `Missing Form Data`, composed from the template parts banner, top index, body, footer and a developer annotation panel.
