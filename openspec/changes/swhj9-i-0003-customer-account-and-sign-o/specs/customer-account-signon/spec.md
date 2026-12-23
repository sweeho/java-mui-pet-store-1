## ADDED Requirements

### Requirement: Time out admin sessions after 54 minutes (LDG-L0-6-008)
ID: SWHJ9-R-1449
Recovered from: LDG-L0-6-008
The system SHALL time out admin sessions after `54` minutes.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1449.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-6-008 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL time out admin sessions after `54` minutes.

### Requirement: Require the role administrator for GET or POST (LDG-L0-6-009)
ID: SWHJ9-R-2936
Recovered from: LDG-L0-6-009
The system SHALL require the role `administrator` for GET or POST to `/AdminRequestProcessor`, with transport guarantee `NONE` (no SSL required). GIVEN a request to `/ApplRequestProcessor` WHEN received THEN no security constraint SHALL apply; only `/AdminRequestProcessor` is protected.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2936.01
- **GIVEN** a request to `/ApplRequestProcessor`
- **WHEN** received
- **THEN** no security constraint SHALL apply; only `/AdminRequestProcessor` is protected

### Requirement: When authentication is required, use FORM login with (LDG-L0-6-010)
ID: SWHJ9-R-0082
Recovered from: LDG-L0-6-010
The system SHALL, when authentication is required, use FORM login with `/login.jsp`, show failures at `/error.jsp`, and use realm `default`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0082.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-6-010 applies
- **WHEN** the described situation occurs
- **THEN** The system SHALL, when authentication is required, use FORM login with `/login.jsp`, show failures at `/error.jsp`, and use realm `default`.

### Requirement: Declare the security role administrator (LDG-L0-6-011)
ID: SWHJ9-R-0083
Recovered from: LDG-L0-6-011
The system SHALL declare the security role `administrator`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0083.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-6-011 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL declare the security role `administrator`.

### Requirement: Screen: When login fails, show heading Login Error, message (LDG-L0-6-014)
ID: SWHJ9-R-0417
Recovered from: LDG-L0-6-014
The system SHALL, when login fails, show heading `Login Error`, message `You could not be authenticated with the information provided.`, `Please check your Username and Password.`, and a link `Return to Sign in Page` that goes to `/admin/AdminRequestProcessor`.

#### Scenario: Screen contract
ID: SWHJ9-R-0417.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-6-014 applies
- **WHEN** the screen is displayed
- **THEN** The system SHALL, when login fails, show heading `Login Error`, message `You could not be authenticated with the information provided.`, `Please check your Username and Password.`, and a link `Return to Sign in Page` that goes to `/admin/AdminRequestProcessor`.

### Requirement: Screen: Show the admin login page titled Admin Login (LDG-L0-7-001)
ID: SWHJ9-R-0420
Recovered from: LDG-L0-7-001
The system SHALL show the admin login page titled `Admin Login Page` with the heading `Please sign into Java Pet Store Admin Module`. It SHALL offer a text field labelled `User ID:` of size `15`, prefilled with `jps_admin`. It SHALL offer a password field labelled `Password:` of size `15`, prefilled with a non-empty default value. It SHALL offer an image submit button using the `images/button_submit.gif` image.

#### Scenario: Screen contract
ID: SWHJ9-R-0420.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-7-001 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show the admin login page titled `Admin Login Page` with the heading `Please sign into Java Pet Store Admin Module`. It SHALL offer a text field labelled `User ID:` of size `15`, prefilled with `jps_admin`. It SHALL offer a password field labelled `Password:` of size `15`, prefilled with a non-empty default value. It SHALL offer an image submit button using the `images/button_submit.gif` image.

### Requirement: Post the submitted credentials to the container form-based (LDG-L0-7-002)
ID: SWHJ9-R-2908
Recovered from: LDG-L0-7-002
The system SHALL post the submitted credentials to the container form-based login check using `post`. GIVEN the login page is rendered THEN the system SHALL NOT use the templating mechanism, and the login form SHALL be the form-based login form.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2908.01
- **GIVEN** the login page is rendered
- **WHEN** the described situation occurs
- **THEN** the system SHALL NOT use the templating mechanism, and the login form SHALL be the form-based login form

### Requirement: Invalidate the session before rendering the logout page (LDG-L0-7-003)
ID: SWHJ9-R-2939
Recovered from: LDG-L0-7-003
The system SHALL invalidate the session before rendering the logout page. It SHALL then show the content of `index.html`. GIVEN any requester WHEN the logout page is requested THEN the system SHALL invalidate the session without a redirect and without a login check, and SHALL include `index.html`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2939.01
- **GIVEN** any requester
- **WHEN** the logout page is requested
- **THEN** the system SHALL invalidate the session without a redirect and without a login check, and SHALL include `index.html`

### Requirement: Map the role administrator to the principal jps_admin (LDG-L0-7-008)
ID: SWHJ9-R-2940
Recovered from: LDG-L0-7-008
The system SHALL map the role `administrator` to the principal `jps_admin` and the group `administrator_group`. The admin web module `petstoreadmin.war` SHALL have the context root `admin`. The AsyncSender component SHALL require `username_password` authentication in realm `default`, with required `true`. Transport integrity, confidentiality, trust-in-target and trust-in-client SHALL all be `supported`. Caller propagation SHALL be `supported` in the secure association context.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2940.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-7-008 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL map the role `administrator` to the principal `jps_admin` and the group `administrator_group`. The admin web module `petstoreadmin.war` SHALL have the context root `admin`. The AsyncSender component SHALL require `username_password` authentication in realm `default`, with required `true`. Transport integrity, confidentiality, trust-in-target and trust-in-client SHALL all be `supported`. Caller propagation SHALL be `supported` in the secure association context.

### Requirement: Give all seven message-driven beans, including the mailer (LDG-L0-13-011)
ID: SWHJ9-R-2910
Recovered from: LDG-L0-13-011
The system SHALL give all seven message-driven beans, including the mailer bean, the same IOR security: transport integrity, confidentiality, trust-in-target and trust-in-client `supported`; as-context auth method `username_password`, realm `default`, required `true`; and caller-propagation `supported`. GIVEN an MDB as-context WHEN authentication is evaluated THEN the system SHALL require authentication (`required` is `true`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2910.01
- **GIVEN** an MDB as-context
- **WHEN** authentication is evaluated
- **THEN** the system SHALL require authentication (`required` is `true`)

### Requirement: Give each message-driven bean with a resource reference (LDG-L0-13-012)
ID: SWHJ9-R-2911
Recovered from: LDG-L0-13-012
The system SHALL give each message-driven bean with a resource reference for `jms/QueueConnectionFactory`, including the completed order mail bean, a default resource principal named `j2ee`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2911.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-13-012 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL give each message-driven bean with a resource reference for `jms/QueueConnectionFactory`, including the completed order mail bean, a default resource principal named `j2ee`.

### Requirement: Include the EJB module customer-ejb.jar (LDG-L0-15-030)
ID: SWHJ9-R-1391
Recovered from: LDG-L0-15-030
The system SHALL include the EJB module `customer-ejb.jar`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1391.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-15-030 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL include the EJB module `customer-ejb.jar`.

### Requirement: Include the EJB module signon-ejb.jar (LDG-L0-15-033)
ID: SWHJ9-R-1392
Recovered from: LDG-L0-15-033
The system SHALL include the EJB module `signon-ejb.jar`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1392.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-15-033 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL include the EJB module `signon-ejb.jar`.

### Requirement: Store the user name and password in a (LDG-L0-16-012)
ID: SWHJ9-R-0073
Recovered from: LDG-L0-16-012
The system SHALL store the user name and password in a create-user event when it is created.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0073.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-012 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL store the user name and password in a create-user event when it is created.

### Requirement: Render a create-user event as text including the (LDG-L0-16-013)
ID: SWHJ9-R-0074
Recovered from: LDG-L0-16-013
The system SHALL render a create-user event as text including the user name and the password in clear text, using the pieces `CreateUserEvent[ userName=`, `, password=` and `]`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0074.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-013 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL render a create-user event as text including the user name and the password in clear text, using the pieces `CreateUserEvent[ userName=`, `, password=` and `]`.

### Requirement: Name the create-user event CreateUserEvent (LDG-L0-16-014)
ID: SWHJ9-R-1393
Recovered from: LDG-L0-16-014
The system SHALL name the create-user event `CreateUserEvent`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1393.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-014 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL name the create-user event `CreateUserEvent`.

### Requirement: Identify the customer action UPDATE with the value (LDG-L0-16-015)
ID: SWHJ9-R-1394
Recovered from: LDG-L0-16-015
The system SHALL identify the customer action UPDATE with the value `1`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1394.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-015 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL identify the customer action UPDATE with the value `1`.

### Requirement: Identify the customer action CREATE with the value (LDG-L0-16-016)
ID: SWHJ9-R-1395
Recovered from: LDG-L0-16-016
The system SHALL identify the customer action CREATE with the value `2`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1395.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-016 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL identify the customer action CREATE with the value `2`.

### Requirement: Store the contact info, profile info, credit card (LDG-L0-16-017)
ID: SWHJ9-R-0075
Recovered from: LDG-L0-16-017
The system SHALL store the contact info, profile info, credit card and action type in a customer event when it is created.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0075.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-017 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL store the contact info, profile info, credit card and action type in a customer event when it is created.

### Requirement: Render a customer event as text using the (LDG-L0-16-018)
ID: SWHJ9-R-1396
Recovered from: LDG-L0-16-018
The system SHALL render a customer event as text using the pieces `CustomerEvent[ info=`, `, actionType=` and `]`, omitting the profile and the credit card.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1396.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-018 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL render a customer event as text using the pieces `CustomerEvent[ info=`, `, actionType=` and `]`, omitting the profile and the credit card.

### Requirement: Name the customer event CustomerEvent (LDG-L0-16-019)
ID: SWHJ9-R-1397
Recovered from: LDG-L0-16-019
The system SHALL name the customer event `CustomerEvent`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1397.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-019 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL name the customer event `CustomerEvent`.

### Requirement: Default a customer event's action type to -1 (LDG-L0-16-021)
ID: SWHJ9-R-2912
Recovered from: LDG-L0-16-021
The system SHALL default a customer event's action type to `-1` and not validate it against UPDATE or CREATE in the constructor.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2912.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-021 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL default a customer event's action type to `-1` and not validate it against UPDATE or CREATE in the constructor.

### Requirement: Return the password of a create-user event exactly (LDG-L0-16-022)
ID: SWHJ9-R-2903
Recovered from: LDG-L0-16-022
The system SHALL return the password of a create-user event exactly as stored, unmodified, with no validation of user name or password.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2903.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-16-022 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL return the password of a create-user event exactly as stored, unmodified, with no validation of user name or password.

### Requirement: Store the user name supplied when a sign-on (LDG-L0-17-007)
ID: SWHJ9-R-1398
Recovered from: LDG-L0-17-007
The system SHALL store the user name supplied when a sign-on event is created.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1398.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-17-007 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL store the user name supplied when a sign-on event is created.

### Requirement: Render the sign-on event text form as SignOnEvent[ (LDG-L0-17-008)
ID: SWHJ9-R-1399
Recovered from: LDG-L0-17-008
The system SHALL render the sign-on event text form as `SignOnEvent[ userName=` + user name + `]`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1399.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-17-008 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL render the sign-on event text form as `SignOnEvent[ userName=` + user name + `]`.

### Requirement: Name the sign-on event SignOnEvent (LDG-L0-17-009)
ID: SWHJ9-R-1400
Recovered from: LDG-L0-17-009
The system SHALL name the sign-on event `SignOnEvent`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1400.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-17-009 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL name the sign-on event `SignOnEvent`.

### Requirement: Store the message given when a duplicate-account failure (LDG-L0-17-010)
ID: SWHJ9-R-0396
Recovered from: LDG-L0-17-010
The system SHALL store the message given when a duplicate-account failure is created and return it from the message accessor. GIVEN the failure is created THEN the system SHALL NOT signal anything itself; the failure is raised elsewhere.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0396.01
- **GIVEN** the failure is created
- **WHEN** the described situation occurs
- **THEN** the system SHALL NOT signal anything itself; the failure is raised elsewhere

### Requirement: Return the stored message, with no default text (LDG-L0-17-012)
ID: SWHJ9-R-0397
Recovered from: LDG-L0-17-012
WHEN the message of a duplicate-account failure is requested THEN the system SHALL return the stored message, with no default text.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0397.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-17-012 applies
- **WHEN** the message of a duplicate-account failure is requested
- **THEN** the system SHALL return the stored message, with no default text

### Requirement: Return the stored user name (LDG-L0-17-016)
ID: SWHJ9-R-0398
Recovered from: LDG-L0-17-016
WHEN the user name of a sign-on event is requested THEN the system SHALL return the stored user name.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0398.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-17-016 applies
- **WHEN** the user name of a sign-on event is requested
- **THEN** the system SHALL return the stored user name

### Requirement: Forward to MAIN_SCREEN WHEN the original URL stored (LDG-L0-18-005)
ID: SWHJ9-R-1401
Recovered from: LDG-L0-18-005
The system SHALL forward to `MAIN_SCREEN` WHEN the original URL stored in the session equals `customer.do`. WHEN the original URL is anything else THEN the system SHALL forward to the original URL stored in the session. GIVEN no original URL attribute is set WHEN forwarding THEN a NullPointerException occurs.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1401.01
- **GIVEN** no original URL attribute is set
- **WHEN** the original URL stored in the session equals `customer.do`
- **THEN** the system SHALL forward to the original URL stored in the session

### Requirement: Do nothing WHEN the create-user flow starts (LDG-L0-18-011)
ID: SWHJ9-R-0399
Recovered from: LDG-L0-18-011
The system SHALL do nothing WHEN the create-user flow starts.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0399.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-18-011 applies
- **WHEN** the create-user flow starts
- **THEN** the system SHALL do nothing WHEN the create-user flow starts.

### Requirement: Do nothing WHEN the create-user flow ends (LDG-L0-18-012)
ID: SWHJ9-R-0400
Recovered from: LDG-L0-18-012
The system SHALL do nothing WHEN the create-user flow ends.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0400.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-18-012 applies
- **WHEN** the create-user flow ends
- **THEN** the system SHALL do nothing WHEN the create-user flow ends.

### Requirement: Use customer as the customer key (LDG-L0-22-004)
ID: SWHJ9-R-1402
Recovered from: LDG-L0-22-004
The system SHALL use `customer` as the customer key.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1402.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-004 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL use `customer` as the customer key.

### Requirement: Declare a sign-on filter (LDG-L0-22-009)
ID: SWHJ9-R-1403
Recovered from: LDG-L0-22-009
The system SHALL declare a sign-on filter.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1403.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-009 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL declare a sign-on filter.

### Requirement: Apply the sign-on filter to every request matching (LDG-L0-22-011)
ID: SWHJ9-R-0401
Recovered from: LDG-L0-22-011
The system SHALL apply the sign-on filter to every request matching `/*`, after the encoding filter. GIVEN the filter order WHEN requests are processed THEN the encoding filter runs first because its mapping is declared before the sign-on filter mapping.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0401.01
- **GIVEN** the filter order
- **WHEN** requests are processed
- **THEN** the encoding filter runs first because its mapping is declared before the sign-on filter mapping

### Requirement: Register a sign-on attribute listener (LDG-L0-22-013)
ID: SWHJ9-R-1404
Recovered from: LDG-L0-22-013
The system SHALL register a sign-on attribute listener.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1404.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-013 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL register a sign-on attribute listener.

### Requirement: Expire sessions after 15 minutes (LDG-L0-22-020)
ID: SWHJ9-R-0076
Recovered from: LDG-L0-22-020
The system SHALL expire sessions after `15` minutes.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0076.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-020 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL expire sessions after `15` minutes.

### Requirement: Expose a local session bean reference to the (LDG-L0-22-030)
ID: SWHJ9-R-1405
Recovered from: LDG-L0-22-030
The system SHALL expose a local session bean reference to the sign-on component.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1405.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-030 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL expose a local session bean reference to the sign-on component.

### Requirement: Expose a local entity bean reference to the (LDG-L0-22-031)
ID: SWHJ9-R-1406
Recovered from: LDG-L0-22-031
The system SHALL expose a local entity bean reference to the customer entity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1406.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-031 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL expose a local entity bean reference to the customer entity.

### Requirement: Expose a local entity bean reference to the (LDG-L0-22-032)
ID: SWHJ9-R-1407
Recovered from: LDG-L0-22-032
The system SHALL expose a local entity bean reference to the account entity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1407.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-032 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL expose a local entity bean reference to the account entity.

### Requirement: Expose a local entity bean reference to the (LDG-L0-22-033)
ID: SWHJ9-R-1408
Recovered from: LDG-L0-22-033
The system SHALL expose a local entity bean reference to the profile entity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1408.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-033 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL expose a local entity bean reference to the profile entity.

### Requirement: Expose a local entity bean reference to the (LDG-L0-22-037)
ID: SWHJ9-R-1409
Recovered from: LDG-L0-22-037
The system SHALL expose a local entity bean reference to the user entity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1409.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-037 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL expose a local entity bean reference to the user entity.

### Requirement: Screen: Show a form titled Your Account Information that (LDG-L0-24-004)
ID: SWHJ9-R-1410
Recovered from: LDG-L0-24-004
The system SHALL show a form titled `Your Account Information` that POSTs with hidden action `create`. It SHALL show `Contact Information` with `First Name` (max 30, default `Duke`), `Last Name` (max 30, default `BluesPrints`), `Street Address` (max 70, default `1234 Moon Way`), a second address line (max 70, no default), `City` (max 70, default `Sunville`), a `State/Province` select offering `California`, `New York`, `Texas`, and `Postal Code` (max 12, default `10001`).

#### Scenario: Screen contract
ID: SWHJ9-R-1410.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-24-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a form titled `Your Account Information` that POSTs with hidden action `create`. It SHALL show `Contact Information` with `First Name` (max 30, default `Duke`), `Last Name` (max 30, default `BluesPrints`), `Street Address` (max 70, default `1234 Moon Way`), a second address line (max 70, no default), `City` (max 70, default `Sunville`), a `State/Province` select offering `California`, `New York`, `Texas`, and `Postal Code` (max 12, default `10001`).

### Requirement: Screen: Offer a Country select with United States (value (LDG-L0-24-005)
ID: SWHJ9-R-1411
Recovered from: LDG-L0-24-005
The system SHALL offer a `Country` select with `United States` (value `USA`), `Canada`, `Japan`, `China`. It SHALL show `Telephone Number` (default `408-555-5555`) and `E-Mail` (default `aaa@bbb.ccc`), both max 70. Under `Credit Card Information` it SHALL show `Credit Card Number` (max 30, default `0100-001-0001`) and a `Card Type` select with `Java(TM) Card`, `Duke Express`, `Meow Card` (submitted value `Meow Club`).

#### Scenario: Screen contract
ID: SWHJ9-R-1411.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-24-005 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL offer a `Country` select with `United States` (value `USA`), `Canada`, `Japan`, `China`. It SHALL show `Telephone Number` (default `408-555-5555`) and `E-Mail` (default `aaa@bbb.ccc`), both max 70. Under `Credit Card Information` it SHALL show `Credit Card Number` (max 30, default `0100-001-0001`) and a `Card Type` select with `Java(TM) Card`, `Duke Express`, `Meow Card` (submitted value `Meow Club`).

### Requirement: Screen: Show Expiry Date with a month select 01 (LDG-L0-24-006)
ID: SWHJ9-R-2904
Recovered from: LDG-L0-24-006
The system SHALL show `Expiry Date` with a month select `01` to `12` and a year select offering only `2001`, `2002`, `2003`, `2004`, all in the past. The system SHALL perform no client-side validation on submit, mark no fields required, and give telephone and email inputs size `12`.

#### Scenario: Screen contract
ID: SWHJ9-R-2904.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-24-006 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show `Expiry Date` with a month select `01` to `12` and a year select offering only `2001`, `2002`, `2003`, `2004`, all in the past. The system SHALL perform no client-side validation on submit, mark no fields required, and give telephone and email inputs size `12`.

### Requirement: Screen: Show Profile Information with I want MyPetStore to (LDG-L0-24-007)
ID: SWHJ9-R-1412
Recovered from: LDG-L0-24-007
The system SHALL show `Profile Information` with `I want MyPetStore to be in` select: `English` (`en_US`, default), `Japanese` (`ja_JP`), `Chinese` (`zh_CN`); `My favorite category is` select: `Birds` (default), `Cats`, `Dogs`, `Fish`, `Reptiles`; two unchecked checkboxes: `Yes, I want to enable the MyList feature.` with `MyList makes your favorite items and categories more prominent as you shop.`, and `Yes, I want to enable the pet tips banners.` with `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`; and a `Submit` button.

#### Scenario: Screen contract
ID: SWHJ9-R-1412.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-24-007 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show `Profile Information` with `I want MyPetStore to be in` select: `English` (`en_US`, default), `Japanese` (`ja_JP`), `Chinese` (`zh_CN`); `My favorite category is` select: `Birds` (default), `Cats`, `Dogs`, `Fish`, `Reptiles`; two unchecked checkboxes: `Yes, I want to enable the MyList feature.` with `MyList makes your favorite items and categories more prominent as you shop.`, and `Yes, I want to enable the pet tips banners.` with `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`; and a `Submit` button.

### Requirement: Screen: Show the account page titled Your Account Information (LDG-L0-25-001)
ID: SWHJ9-R-2913
Recovered from: LDG-L0-25-001
The system SHALL show the account page titled `Your Account Information` with a read-only `Contact Information` section holding `First Name`, `Last Name`, `Street Address` (two lines), `City`, `State/Province`, `Postal Code`, `Country`, `Telephone Number` and `E-Mail` from the customer's account contact info. The system SHALL show a `Credit Card Information` section with `Card Type`, `Card Number` and `Card Expiry Date` as month / year. GIVEN the account page is displayed WHEN the credit card number is shown THEN the system SHALL show it in full, unmasked, as stored.

#### Scenario: Screen contract
ID: SWHJ9-R-2913.01
- **GIVEN** the account page is displayed
- **WHEN** the credit card number is shown
- **THEN** the system SHALL show it in full, unmasked, as stored

### Requirement: Screen: Show under Profile Information a non-editable language selector (LDG-L0-25-002)
ID: SWHJ9-R-1413
Recovered from: LDG-L0-25-002
The system SHALL show under `Profile Information` a non-editable language selector `I want MyPetStore to be in` with the preferred language selected and the options English (`en_US`), Japanese (`ja_JP`) and Chinese (`zh_CN`). The system SHALL show a non-editable favorite category selector `My favorite category is` with the profile's category selected and the options BIRDS, CATS, DOGS, FISH and REPTILES. GIVEN the MyList preference is true WHEN the page is shown THEN the system SHALL show a green `Yes`, otherwise a red `No`, beside `I want to enable the MyList feature.` with the explanation `MyList makes your favorite items and categories more prominent as you shop.` GIVEN the banner preference is true WHEN the page is shown THEN the system SHALL show a green `Yes`, otherwise a red `No`, beside `I want to enable the Pet Tips banners.` with the explanation `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.` The system SHALL offer the link `Edit Your Account Information` to the update customer screen.

#### Scenario: Screen contract
ID: SWHJ9-R-1413.01
- **GIVEN** the MyList preference is true
- **WHEN** the page is shown
- **THEN** the system SHALL show a green `Yes`, otherwise a red `No`, beside `I want to enable the MyList feature.` with the explanation `MyList makes your favorite items and categories more prominent as you shop.`

### Requirement: Screen: Show a red User Creation Error! heading followed (LDG-L0-25-003)
ID: SWHJ9-R-0402
Recovered from: LDG-L0-25-003
WHEN the duplicate account page is displayed THEN the system SHALL show a red `User Creation Error!` heading followed by the message `The User name you have chosen is in use. Please choose another username.` The page itself SHALL NOT check whether the username is in use.

#### Scenario: Screen contract
ID: SWHJ9-R-0402.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-25-003 applies
- **WHEN** the duplicate account page is displayed
- **THEN** the system SHALL show a red `User Creation Error!` heading followed by the message `The User name you have chosen is in use. Please choose another username.` The page itself SHALL NOT check whether the username is in use

### Requirement: Screen: Show a page titled Your Account Information with (LDG-L0-26-001)
ID: SWHJ9-R-0403
Recovered from: LDG-L0-26-001
The system SHALL show a page titled `Your Account Information` with a form submitted by POST with hidden action `update` and a submit button `Update`. The form SHALL prefill the contact fields: given name (size 30, max 30, validated), family name (size 30, max 30, not validated), address 1 (size 55, max 70, validated), address 2 (size 55, max 70, not validated), city (size 55, max 70, validated). The form SHALL offer a State/Province dropdown with `California`, `New York`, `Texas` with the current state selected, and a Postal Code input (size 12, max 12, validated).

#### Scenario: Screen contract
ID: SWHJ9-R-0403.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-26-001 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a page titled `Your Account Information` with a form submitted by POST with hidden action `update` and a submit button `Update`. The form SHALL prefill the contact fields: given name (size 30, max 30, validated), family name (size 30, max 30, not validated), address 1 (size 55, max 70, validated), address 2 (size 55, max 70, not validated), city (size 55, max 70, validated). The form SHALL offer a State/Province dropdown with `California`, `New York`, `Texas` with the current state selected, and a Postal Code input (size 12, max 12, validated).

### Requirement: Screen: Offer a Country dropdown with USA (shown as (LDG-L0-26-002)
ID: SWHJ9-R-0404
Recovered from: LDG-L0-26-002
The system SHALL offer a Country dropdown with `USA` (shown as `United States`), `Canada`, `Japan`, `China` with the current country selected. The system SHALL show telephone and email inputs, each size 12, max 70 and validated.

#### Scenario: Screen contract
ID: SWHJ9-R-0404.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-26-002 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL offer a Country dropdown with `USA` (shown as `United States`), `Canada`, `Japan`, `China` with the current country selected. The system SHALL show telephone and email inputs, each size 12, max 70 and validated.

### Requirement: Screen: Show a Credit Card Information section with Card (LDG-L0-26-003)
ID: SWHJ9-R-2914
Recovered from: LDG-L0-26-003
The system SHALL show a `Credit Card Information` section with `Card Number` (size 30, max 30, validated, existing number prefilled in a plain text input) and `Card Type` dropdown offering `Java(TM) Card`, `Duke Express`, `Meow Card`. The system SHALL show `Card Expiry Date` with months `01` to `12` and years `2002`, `2003`, `2004`, `2005`, with current values preselected. GIVEN a stored expiry year outside `2002` to `2005` WHEN the page renders THEN no year option matches.

#### Scenario: Screen contract
ID: SWHJ9-R-2914.01
- **GIVEN** a stored expiry year outside `2002` to `2005`
- **WHEN** the page renders
- **THEN** no year option matches

### Requirement: Screen: Show Profile Information with a language dropdown after (LDG-L0-26-004)
ID: SWHJ9-R-1414
Recovered from: LDG-L0-26-004
The system SHALL show `Profile Information` with a language dropdown after `I want MyPetStore to be in` offering `en_US` English, `ja_JP` Japanese, `zh_CN` Chinese; a favorite category dropdown after `My favorite category is` offering BIRDS Birds, CATS Cats, DOGS Dogs, FISH Fish, REPTILES Reptiles; a MyList checkbox checked per profile preference with `Yes, I want to enable the MyList feature.` and `MyList makes your favorite items and categories more prominent as you shop.`; and a banner checkbox checked per profile preference with `Yes, I want to enable the pet tips banners.` and `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`

#### Scenario: Screen contract
ID: SWHJ9-R-1414.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-26-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show `Profile Information` with a language dropdown after `I want MyPetStore to be in` offering `en_US` English, `ja_JP` Japanese, `zh_CN` Chinese; a favorite category dropdown after `My favorite category is` offering BIRDS Birds, CATS Cats, DOGS Dogs, FISH Fish, REPTILES Reptiles; a MyList checkbox checked per profile preference with `Yes, I want to enable the MyList feature.` and `MyList makes your favorite items and categories more prominent as you shop.`; and a banner checkbox checked per profile preference with `Yes, I want to enable the pet tips banners.` and `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`

### Requirement: HTML-escape customer values when prefilling the form. The (LDG-L0-26-005)
ID: SWHJ9-R-2915
Recovered from: LDG-L0-26-005
The system SHALL HTML-escape customer values when prefilling the form. The page SHALL apply no client-side required or format rules beyond the validation attribute and SHALL show no validation messages.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2915.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-26-005 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL HTML-escape customer values when prefilling the form. The page SHALL apply no client-side required or format rules beyond the validation attribute and SHALL show no validation messages.

### Requirement: Screen: Show the Japanese customer-information page titled 顧客情報 with (LDG-L0-30-001)
ID: SWHJ9-R-0405
Recovered from: LDG-L0-30-001
The system SHALL show the Japanese customer-information page titled `顧客情報` with a contact section headed `連絡先`, submitting the form by POST with the action `create`. The system SHALL offer name inputs for family name (default `三舞`) and given name (default `九郎`), each size 30 and maxlength 30. The system SHALL offer a postal code input `郵便番号` of size 12, maxlength 12, default `100-0101`. The system SHALL offer a prefecture select `都道府県名` with options `東京都`, `大阪府`, `長野県`. The system SHALL offer a city input `市町村名` (default `山村市`), an address 1 input `町名番地` (default `月町 1234`) and an unlabelled address 2 input with no default, each size 55 and maxlength 70.

#### Scenario: Screen contract
ID: SWHJ9-R-0405.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-30-001 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show the Japanese customer-information page titled `顧客情報` with a contact section headed `連絡先`, submitting the form by POST with the action `create`. The system SHALL offer name inputs for family name (default `三舞`) and given name (default `九郎`), each size 30 and maxlength 30. The system SHALL offer a postal code input `郵便番号` of size 12, maxlength 12, default `100-0101`. The system SHALL offer a prefecture select `都道府県名` with options `東京都`, `大阪府`, `長野県`. The system SHALL offer a city input `市町村名` (default `山村市`), an address 1 input `町名番地` (default `月町 1234`) and an unlabelled address 2 input with no default, each size 55 and maxlength 70.

### Requirement: Screen: Show a profile section プロフィール情報 with a language (LDG-L0-30-003)
ID: SWHJ9-R-0406
Recovered from: LDG-L0-30-003
The system SHALL show a profile section `プロフィール情報` with a language select offering `en_US` 英語, `ja_JP` 日本語 (selected by default) and `zh_CN` 中国語. The system SHALL offer a favorite category select with `BIRDS` (鳥, default), `CATS`, `DOGS`, `FISH`, `REPTILES` (爬虫類). The system SHALL show a checked-by-default MyList checkbox with the text `MyList 機能を有効にすることを希望します。`. The system SHALL show a checked-by-default banner checkbox with the text `ペットの情報バナー機能を有効にすることを希望します。` and a submit button labelled `送信`. GIVEN the page is rendered, THEN the system SHALL apply no client-side validation or required fields and SHALL submit any values as-is, the email input having size `12` though maxlength `70`.

#### Scenario: Screen contract
ID: SWHJ9-R-0406.01
- **GIVEN** the page is rendered
- **WHEN** the screen is displayed
- **THEN** the system SHALL apply no client-side validation or required fields and SHALL submit any values as-is, the email input having size `12` though maxlength `70`

### Requirement: Screen: Display on the Japanese customer information screen the (LDG-L0-31-001)
ID: SWHJ9-R-2916
Recovered from: LDG-L0-31-001
The system SHALL display on the Japanese customer information screen the zip code (`郵便番号`) inside the same cell as its label with no separate value cell, with street 2 having no label and the other values following their labels. The system SHALL show the credit card section titled `クレジットカード情報` listing the card type (`クレジットカード種別`), the card number (`カード番号`) displayed unmasked in full, and the expiry (`有効期限`) as `月:` month and `年:` year. The system SHALL show a link `顧客情報を変更する` leading to the update-customer screen.

#### Scenario: Screen contract
ID: SWHJ9-R-2916.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-31-001 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL display on the Japanese customer information screen the zip code (`郵便番号`) inside the same cell as its label with no separate value cell, with street 2 having no label and the other values following their labels. The system SHALL show the credit card section titled `クレジットカード情報` listing the card type (`クレジットカード種別`), the card number (`カード番号`) displayed unmasked in full, and the expiry (`有効期限`) as `月:` month and `年:` year. The system SHALL show a link `顧客情報を変更する` leading to the update-customer screen.

### Requirement: Screen: Show under the title プロフィール情報 the preferred language (LDG-L0-31-002)
ID: SWHJ9-R-1415
Recovered from: LDG-L0-31-002
The system SHALL show under the title `プロフィール情報` the preferred language (`わたしの PetStore は次の言語を希望します。`) in a non-editable select with the current profile value selected and options `en_US` shown as `英語`, `ja_JP` shown as `日本語` and `zh_CN` shown as `中国語`. The system SHALL show the favorite category (`私の好きなカテゴリは、`) in a non-editable select with the current profile value selected and options `BIRDS` shown as `鳥`, `CATS` shown as `猫`, `DOGS` shown as `犬`, `FISH` shown as `魚` and `REPTILES` shown as `爬虫類`.

#### Scenario: Screen contract
ID: SWHJ9-R-1415.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-31-002 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show under the title `プロフィール情報` the preferred language (`わたしの PetStore は次の言語を希望します。`) in a non-editable select with the current profile value selected and options `en_US` shown as `英語`, `ja_JP` shown as `日本語` and `zh_CN` shown as `中国語`. The system SHALL show the favorite category (`私の好きなカテゴリは、`) in a non-editable select with the current profile value selected and options `BIRDS` shown as `鳥`, `CATS` shown as `猫`, `DOGS` shown as `犬`, `FISH` shown as `魚` and `REPTILES` shown as `爬虫類`.

### Requirement: Screen: Show はい in green; otherwise it SHALL show (LDG-L0-31-003)
ID: SWHJ9-R-1416
Recovered from: LDG-L0-31-003
GIVEN the MyList preference is true, THEN the system SHALL show `はい` in green; otherwise it SHALL show `いいえ` in red, followed by `MyList 機能を有効にすることを希望します。` and the explanation `MyList は、お買い物の時に 目に付くように、お気に入りの商品やカテゴリを表示します。`. GIVEN the banner preference is true, THEN the system SHALL show `はい` in green; otherwise it SHALL show `いいえ` in red, followed by `ペットの情報バナー機能を有効にすることを希望します。` and the explanation `Java ペット屋さんは、あなたのお気に入りの商品やカテゴリをもとに、お買い物の時に、ペットの情報を表示します。`.

#### Scenario: Screen contract
ID: SWHJ9-R-1416.01
- **GIVEN** the MyList preference is true
- **WHEN** the screen is displayed
- **THEN** the system SHALL show `はい` in green; otherwise it SHALL show `いいえ` in red, followed by `MyList 機能を有効にすることを希望します。` and the explanation `MyList は、お買い物の時に 目に付くように、お気に入りの商品やカテゴリを表示します。`

### Requirement: Screen: Show on the Japanese duplicate-account error page the (LDG-L0-31-004)
ID: SWHJ9-R-2917
Recovered from: LDG-L0-31-004
The system SHALL show on the Japanese duplicate-account error page the heading `Error:` in red, in English, followed by a horizontal rule. The system SHALL tell the user `選択されたユーザ ID は、すでに使われております。ブラウザ上で 'Back' ボタンを 使用して、前の画面に戻って異なるユーザ ID を選択して下さい。`, meaning the chosen user ID is already in use and the user should go back with the browser's Back button and choose a different user ID.

#### Scenario: Screen contract
ID: SWHJ9-R-2917.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-31-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show on the Japanese duplicate-account error page the heading `Error:` in red, in English, followed by a horizontal rule. The system SHALL tell the user `選択されたユーザ ID は、すでに使われております。ブラウザ上で 'Back' ボタンを 使用して、前の画面に戻って異なるユーザ ID を選択して下さい。`, meaning the chosen user ID is already in use and the user should go back with the browser's Back button and choose a different user ID.

### Requirement: Screen: Show the customer edit page with title 顧客情報 (LDG-L0-32-001)
ID: SWHJ9-R-1417
Recovered from: LDG-L0-32-001
The system SHALL show the customer edit page with title `顧客情報` and section headings `連絡先`, `クレジットカード情報` and `プロフィール情報`. The system SHALL submit the form by POST with action `update` and a submit button labelled `更新`.

#### Scenario: Screen contract
ID: SWHJ9-R-1417.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-32-001 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show the customer edit page with title `顧客情報` and section headings `連絡先`, `クレジットカード情報` and `プロフィール情報`. The system SHALL submit the form by POST with action `update` and a submit button labelled `更新`.

### Requirement: Screen: Offer a family name input and a given (LDG-L0-32-002)
ID: SWHJ9-R-0407
Recovered from: LDG-L0-32-002
The system SHALL offer a family name input and a given name input, each prefilled from the contact info, each with size `30` and maxlength `30`. GIVEN the page is shown, WHEN the customer submits, THEN the given name SHALL be validated and the family name SHALL NOT be validated. The system SHALL offer a postal code input (label `郵便番号`) in the same cell as its label, prefilled from the address zip code, with size `12` and maxlength `12`, and SHALL validate it.

#### Scenario: Screen contract
ID: SWHJ9-R-0407.01
- **GIVEN** the page is shown
- **WHEN** the customer submits
- **THEN** the given name SHALL be validated and the family name SHALL NOT be validated. The system SHALL offer a postal code input (label `郵便番号`) in the same cell as its label, prefilled from the address zip code, with size `12` and maxlength `12`, and SHALL validate it

### Requirement: Screen: Offer a prefecture select (label 都道府県名) with 東京都 (LDG-L0-32-003)
ID: SWHJ9-R-1418
Recovered from: LDG-L0-32-003
The system SHALL offer a prefecture select (label `都道府県名`) with `東京都`, `大阪府`, `長野県`, preselecting the current state. The system SHALL offer a city input (label `市町村名`) with size `55` and maxlength `70`, validated. The system SHALL offer a street input (label `町名番地`) with size `55` and maxlength `70`, validated. The system SHALL offer a second street line with size `55` and maxlength `70`, not validated. The system SHALL offer a country select (label `国名`) with `アメリカ`, `カナダ`, `日本`, `中国`.

#### Scenario: Screen contract
ID: SWHJ9-R-1418.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-32-003 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL offer a prefecture select (label `都道府県名`) with `東京都`, `大阪府`, `長野県`, preselecting the current state. The system SHALL offer a city input (label `市町村名`) with size `55` and maxlength `70`, validated. The system SHALL offer a street input (label `町名番地`) with size `55` and maxlength `70`, validated. The system SHALL offer a second street line with size `55` and maxlength `70`, not validated. The system SHALL offer a country select (label `国名`) with `アメリカ`, `カナダ`, `日本`, `中国`.

### Requirement: Screen: Offer a telephone input (label 電話番号) with size (LDG-L0-32-004)
ID: SWHJ9-R-2918
Recovered from: LDG-L0-32-004
The system SHALL offer a telephone input (label `電話番号`) with size `12` and maxlength `70`, validated. The system SHALL offer an email input (label `E-Mail アドレス`) with size `12` and maxlength `70`, validated. GIVEN either input is shown, THEN its visible width SHALL be `12` characters while it accepts up to `70`.

#### Scenario: Screen contract
ID: SWHJ9-R-2918.01
- **GIVEN** either input is shown
- **WHEN** the screen is displayed
- **THEN** its visible width SHALL be `12` characters while it accepts up to `70`

### Requirement: Screen: Offer a language select with prompt わたしの PetStore (LDG-L0-32-006)
ID: SWHJ9-R-0408
Recovered from: LDG-L0-32-006
The system SHALL offer a language select with prompt `わたしの PetStore は次の言語を希望します。` and choices `英語` (`en_US`), `日本語` (`ja_JP`), `中国語` (`zh_CN`). The system SHALL offer a favorite category select with prompt `私の好きなカテゴリは、` and choices BIRDS `鳥`, CATS `猫`, DOGS `犬`, FISH `魚`, REPTILES `爬虫類`. WHEN the page is shown, THEN the system SHALL preselect the customer's current state, country, card type, expiry month, expiry year, language and favorite category.

#### Scenario: Screen contract
ID: SWHJ9-R-0408.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-32-006 applies
- **WHEN** the page is shown
- **THEN** the system SHALL preselect the customer's current state, country, card type, expiry month, expiry year, language and favorite category

### Requirement: Screen: Offer a MyList checkbox with text MyList 機能を有効にすることを希望します。 (LDG-L0-32-007)
ID: SWHJ9-R-1419
Recovered from: LDG-L0-32-007
The system SHALL offer a MyList checkbox with text `MyList 機能を有効にすることを希望します。` and an explanation, checked per the profile's MyList preference. The system SHALL offer a banner checkbox with text `ペットの情報バナー機能を有効にすることを希望します。` and an explanation, checked per the profile's banner preference.

#### Scenario: Screen contract
ID: SWHJ9-R-1419.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-32-007 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL offer a MyList checkbox with text `MyList 機能を有効にすることを希望します。` and an explanation, checked per the profile's MyList preference. The system SHALL offer a banner checkbox with text `ペットの情報バナー機能を有効にすることを希望します。` and an explanation, checked per the profile's banner preference.

### Requirement: Screen: Show on the Japanese sign-off page, in green (LDG-L0-36-003)
ID: SWHJ9-R-1420
Recovered from: LDG-L0-36-003
The system SHALL show on the Japanese sign-off page, in green, the message `Java ペット屋さん デモ でのお買い物ありがとうございました。` and the farewell text `またのお越しをお待ちしております。`.

#### Scenario: Screen contract
ID: SWHJ9-R-1420.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-36-003 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show on the Japanese sign-off page, in green, the message `Java ペット屋さん デモ でのお買い物ありがとうございました。` and the farewell text `またのお越しをお待ちしております。`.

### Requirement: Screen: Show the Japanese sign-on page with the title (LDG-L0-36-004)
ID: SWHJ9-R-1421
Recovered from: LDG-L0-36-004
The system SHALL show the Japanese sign-on page with the title `ログイン` and the prompt `お店に入りますか ?`. The system SHALL show an existing-customer form with the text `お店に入る場合はこちらからログインしてください。`, labels `ユーザ ID:` and `パスワード:`, and a submit button `ログイン`, submitted by POST to the sign-on check.

#### Scenario: Screen contract
ID: SWHJ9-R-1421.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-36-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show the Japanese sign-on page with the title `ログイン` and the prompt `お店に入りますか ?`. The system SHALL show an existing-customer form with the text `お店に入る場合はこちらからログインしてください。`, labels `ユーザ ID:` and `パスワード:`, and a submit button `ログイン`, submitted by POST to the sign-on check.

### Requirement: Prefill the user ID field (size 15) with (LDG-L0-36-005)
ID: SWHJ9-R-2919
Recovered from: LDG-L0-36-005
GIVEN the cookie `bp_signon` is present and not equal to '' WHEN the sign-on page is shown THEN the system SHALL prefill the user ID field (size `15`) with the cookie's value, leave the password field (size `15`) empty, and check the checkbox `ユーザ IDを保存する`. GIVEN the cookie is absent or equal to '' THEN the system SHALL default the user ID to `j2ee-ja`, prefill the password field (size `15`) with a non-empty default value, and leave the checkbox unchecked. The system SHALL offer the checkbox `ユーザ IDを保存する`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2919.01
- **GIVEN** the cookie `bp_signon` is present and not equal to ''
- **WHEN** the sign-on page is shown
- **THEN** the system SHALL prefill the user ID field (size `15`) with the cookie's value, leave the password field (size `15`) empty, and check the checkbox `ユーザ IDを保存する`

### Requirement: Screen: Show a new-customer form with the text 新規にユーザ登録する場合はこちらに必要事項を入力してください。 (LDG-L0-36-006)
ID: SWHJ9-R-2905
Recovered from: LDG-L0-36-006
The system SHALL show a new-customer form with the text `新規にユーザ登録する場合はこちらに必要事項を入力してください。`, labels `ユーザ ID:`, `パスワード:` and `パスワード (確認):`, fields of size `15`, and a submit button `新規ユーザ登録`, submitted by POST to the user-creation action. The system SHALL NOT check on the page that the two new-customer passwords match. Both forms use a validation setting named `validation`.

#### Scenario: Screen contract
ID: SWHJ9-R-2905.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-36-006 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a new-customer form with the text `新規にユーザ登録する場合はこちらに必要事項を入力してください。`, labels `ユーザ ID:`, `パスワード:` and `パスワード (確認):`, fields of size `15`, and a submit button `新規ユーザ登録`, submitted by POST to the user-creation action. The system SHALL NOT check on the page that the two new-customer passwords match. Both forms use a validation setting named `validation`.

### Requirement: Screen: Show the heading ログインエラー, the message 入力された情報で認証できませんでした。 and (LDG-L0-36-007)
ID: SWHJ9-R-1422
Recovered from: LDG-L0-36-007
GIVEN sign-on failed WHEN the failure page is shown THEN the system SHALL show the heading `ログインエラー`, the message `入力された情報で認証できませんでした。` and `ユーザ名とパスワードのご確認をお願いします。`, and a link `ログインページに戻る` to the sign-on page.

#### Scenario: Screen contract
ID: SWHJ9-R-1422.01
- **GIVEN** sign-on failed
- **WHEN** the failure page is shown
- **THEN** the system SHALL show the heading `ログインエラー`, the message `入力された情報で認証できませんでした。` and `ユーザ名とパスワードのご確認をお願いします。`, and a link `ログインページに戻る` to the sign-on page

### Requirement: Screen: Display on the signed-out page You are signed (LDG-L0-39-003)
ID: SWHJ9-R-1423
Recovered from: LDG-L0-39-003
The system SHALL display on the signed-out page `You are signed out.`, `Thank you for shopping.` and `You may sign in again.`, where `sign in` is a link to the sign-on welcome screen.

#### Scenario: Screen contract
ID: SWHJ9-R-1423.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-39-003 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL display on the signed-out page `You are signed out.`, `Thank you for shopping.` and `You may sign in again.`, where `sign in` is a link to the sign-on welcome screen.

### Requirement: Screen: Show a sign-on page titled Sign In that (LDG-L0-39-004)
ID: SWHJ9-R-1424
Recovered from: LDG-L0-39-004
The system SHALL show a sign-on page titled `Sign In` that asks `Are you a returning customer?` and offers an existing-customer form, sent by POST, with `Yes.`, `User Name:`, `Password:` and a `Sign In` submit button.

#### Scenario: Screen contract
ID: SWHJ9-R-1424.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-39-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a sign-on page titled `Sign In` that asks `Are you a returning customer?` and offers an existing-customer form, sent by POST, with `Yes.`, `User Name:`, `Password:` and a `Sign In` submit button.

### Requirement: Prefill the user name field (size 15) with (LDG-L0-39-005)
ID: SWHJ9-R-2920
Recovered from: LDG-L0-39-005
GIVEN the cookie `bp_signon` is present and not equal to an empty string WHEN the sign-on page is shown THEN the system SHALL prefill the user name field (size `15`) with the cookie value and leave the password field (size `15`) empty. GIVEN no such cookie WHEN the page is shown THEN the system SHALL prefill the user name with `j2ee` and the password field (size `15`) with a default value. The system SHALL show below the Sign In button a checkbox `Remember My User Name`, checked when the cookie is present and not equal to an empty string. The test compares the cookie object, not its value, to an empty string, so a present cookie with an empty value is still treated as set.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2920.01
- **GIVEN** the cookie `bp_signon` is present and not equal to an empty string
- **WHEN** the sign-on page is shown
- **THEN** the system SHALL prefill the user name field (size `15`) with the cookie value and leave the password field (size `15`) empty

### Requirement: Screen: Show a new-customer form posted to the account (LDG-L0-39-006)
ID: SWHJ9-R-2906
Recovered from: LDG-L0-39-006
The system SHALL show a new-customer form posted to the account creation action with `No. I would like to sign up for an account.`, fields `User Name:`, `Password:` and `Password (Repeat):` (size `15`) and a `Create New Account` submit button. WHEN the form is submitted THEN the page SHALL perform no required-field or password-match check and SHALL send the form to the server.

#### Scenario: Screen contract
ID: SWHJ9-R-2906.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-39-006 applies
- **WHEN** the form is submitted
- **THEN** the page SHALL perform no required-field or password-match check and SHALL send the form to the server

### Requirement: Screen: Show the title Sign-in Error and the message (LDG-L0-39-007)
ID: SWHJ9-R-1425
Recovered from: LDG-L0-39-007
GIVEN sign-in fails WHEN the error page is shown THEN the system SHALL show the title `Sign-in Error` and the message `There were errors signing you in. The user name and password you entered were not found in our records. Please try again.`

#### Scenario: Screen contract
ID: SWHJ9-R-1425.01
- **GIVEN** sign-in fails
- **WHEN** the error page is shown
- **THEN** the system SHALL show the title `Sign-in Error` and the message `There were errors signing you in. The user name and password you entered were not found in our records. Please try again.`

### Requirement: Screen: Show a form titled 顾客信息 that submits by (LDG-L0-41-004)
ID: SWHJ9-R-2921
Recovered from: LDG-L0-41-004
The system SHALL show a form titled `顾客信息` that submits by POST to the create-customer action with hidden action `create`. The system SHALL show a contact section `联系信息` with family name (max 30, default `万`) and given name (max 30, default `长城`). The system SHALL show a province select `所在省份` with options including `北京市`, `上海市` and `江苏省`, default `江苏省`. The system SHALL show postal code `邮政编码` (max 12, default `123456`). The form SHALL have no client-side validation and no required fields.

#### Scenario: Screen contract
ID: SWHJ9-R-2921.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-41-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a form titled `顾客信息` that submits by POST to the create-customer action with hidden action `create`. The system SHALL show a contact section `联系信息` with family name (max 30, default `万`) and given name (max 30, default `长城`). The system SHALL show a province select `所在省份` with options including `北京市`, `上海市` and `江苏省`, default `江苏省`. The system SHALL show postal code `邮政编码` (max 12, default `123456`). The form SHALL have no client-side validation and no required fields.

### Requirement: Screen: Show city (default 南京市), address line 1 (default (LDG-L0-41-005)
ID: SWHJ9-R-0409
Recovered from: LDG-L0-41-005
The system SHALL show city (default `南京市`), address line 1 (default `秦怀小区 1234`) and address line 2 (empty, no label or default) as text inputs with maxlength `70`; city and address inputs are size `55`. The system SHALL show a country select `国家` with options `美国`, `加拿大`, `日本`, `中国`, default `中国`. The system SHALL show phone (default `025－4316910` with full-width dash) and email (default `someone@somecompany.com`) inputs with maxlength `70` and size `12`.

#### Scenario: Screen contract
ID: SWHJ9-R-0409.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-41-005 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show city (default `南京市`), address line 1 (default `秦怀小区 1234`) and address line 2 (empty, no label or default) as text inputs with maxlength `70`; city and address inputs are size `55`. The system SHALL show a country select `国家` with options `美国`, `加拿大`, `日本`, `中国`, default `中国`. The system SHALL show phone (default `025－4316910` with full-width dash) and email (default `someone@somecompany.com`) inputs with maxlength `70` and size `12`.

### Requirement: Screen: Show a credit card section 信用卡信息 with a (LDG-L0-41-006)
ID: SWHJ9-R-1426
Recovered from: LDG-L0-41-006
The system SHALL show a credit card section `信用卡信息` with a type select with options `Java(TM) Card`, `Duke Express` and a third option whose value is `Blue Jay Club` but shows `Meow Card`. The system SHALL show card number `卡号` (max 30, default `0100-0001-0001`). The system SHALL show expiry `有效期限` with year options `2001`, `2002`, `2003`, `2004` and month options `01` to `12`.

#### Scenario: Screen contract
ID: SWHJ9-R-1426.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-41-006 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a credit card section `信用卡信息` with a type select with options `Java(TM) Card`, `Duke Express` and a third option whose value is `Blue Jay Club` but shows `Meow Card`. The system SHALL show card number `卡号` (max 30, default `0100-0001-0001`). The system SHALL show expiry `有效期限` with year options `2001`, `2002`, `2003`, `2004` and month options `01` to `12`.

### Requirement: Screen: Show a summary section 概要信息 with a language (LDG-L0-41-007)
ID: SWHJ9-R-1427
Recovered from: LDG-L0-41-007
The system SHALL show a summary section `概要信息` with a language select labelled `我喜欢的 PetStore 语言界面是` with values `en_US` (`英语`), `ja_JP` (`日文`), `zh_CN` (`中文`), default `zh_CN`. The system SHALL show a favorite category select labelled `我喜欢的宠物种类是` with `BIRDS` (default), `CATS`, `DOGS`, `FISH`, `REPTILES` (`爬虫类`).

#### Scenario: Screen contract
ID: SWHJ9-R-1427.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-41-007 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a summary section `概要信息` with a language select labelled `我喜欢的 PetStore 语言界面是` with values `en_US` (`英语`), `ja_JP` (`日文`), `zh_CN` (`中文`), default `zh_CN`. The system SHALL show a favorite category select labelled `我喜欢的宠物种类是` with `BIRDS` (default), `CATS`, `DOGS`, `FISH`, `REPTILES` (`爬虫类`).

### Requirement: Screen: Show a MyList checkbox, checked by default, with (LDG-L0-41-008)
ID: SWHJ9-R-1428
Recovered from: LDG-L0-41-008
The system SHALL show a MyList checkbox, checked by default, with text `是的，我希望使用MyList功能。` and `MyList将在你 每次购物时更明显地提供给你喜欢的商品的信息`. The system SHALL show a banner checkbox, checked by default, with text `是的，我希望使用Pet Banner的提示功能。` and `它将在你每次购物时显示你喜欢的商品或种类 的提示信息`. The system SHALL show a submit button labelled `提交`.

#### Scenario: Screen contract
ID: SWHJ9-R-1428.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-41-008 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a MyList checkbox, checked by default, with text `是的，我希望使用MyList功能。` and `MyList将在你 每次购物时更明显地提供给你喜欢的商品的信息`. The system SHALL show a banner checkbox, checked by default, with text `是的，我希望使用Pet Banner的提示功能。` and `它将在你每次购物时显示你喜欢的商品或种类 的提示信息`. The system SHALL show a submit button labelled `提交`.

### Requirement: Screen: Show the customer info page titled 顾客信息 with (LDG-L0-42-001)
ID: SWHJ9-R-0410
Recovered from: LDG-L0-42-001
The system SHALL show the customer info page titled `顾客信息` with a section `联系信息`, showing labels `名` and `姓` (first and family name) and labels `所在省份`, `邮政编码`, `所在城市`, `详细街道地址`, `国家`, `电话号码`, `E-Mail 地址`, each with the value from the customer's contact info. GIVEN a second street address line exists, THEN the system SHALL show it beneath the first street line with no label.

#### Scenario: Screen contract
ID: SWHJ9-R-0410.01
- **GIVEN** a second street address line exists
- **WHEN** the screen is displayed
- **THEN** the system SHALL show it beneath the first street line with no label

### Requirement: Screen: Show a credit card section 信用卡信息 with labels (LDG-L0-42-002)
ID: SWHJ9-R-2922
Recovered from: LDG-L0-42-002
The system SHALL show a credit card section `信用卡信息` with labels `信用卡种类`, `卡号` and `有效期限`, the expiry shown as year `年` and month `月`. The system SHALL display the credit card number in full, unmasked.

#### Scenario: Screen contract
ID: SWHJ9-R-2922.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-42-002 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a credit card section `信用卡信息` with labels `信用卡种类`, `卡号` and `有效期限`, the expiry shown as year `年` and month `月`. The system SHALL display the credit card number in full, unmasked.

### Requirement: Screen: Show a summary section 概要信息 with a read-only (LDG-L0-42-003)
ID: SWHJ9-R-0411
Recovered from: LDG-L0-42-003
The system SHALL show a summary section `概要信息` with a read-only language selector labelled `我希望我的PetStore使用以下的语言：` preselected to the profile's preferred language, offering `英语` (`en_US`), `日文` (`ja_JP`) and `中文` (`zh_CN`). The system SHALL show a read-only favorite category selector labelled `我喜欢的宠物种类是：` preselected to the profile's favorite category, offering `鸟` (BIRDS), `猫` (CATS), `狗` (DOGS), `鱼` (FISH) and `爬虫类` (REPTILES). The system SHALL NOT allow editing either selector.

#### Scenario: Screen contract
ID: SWHJ9-R-0411.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-42-003 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a summary section `概要信息` with a read-only language selector labelled `我希望我的PetStore使用以下的语言：` preselected to the profile's preferred language, offering `英语` (`en_US`), `日文` (`ja_JP`) and `中文` (`zh_CN`). The system SHALL show a read-only favorite category selector labelled `我喜欢的宠物种类是：` preselected to the profile's favorite category, offering `鸟` (BIRDS), `猫` (CATS), `狗` (DOGS), `鱼` (FISH) and `爬虫类` (REPTILES). The system SHALL NOT allow editing either selector.

### Requirement: Screen: GIVEN myListPreference is true, the system SHALL show (LDG-L0-42-004)
ID: SWHJ9-R-1429
Recovered from: LDG-L0-42-004
GIVEN myListPreference is true, the system SHALL show green `是`, otherwise red `不是`, beside `是的，我希望使用MyList功能。` and `MyList将在你每次购物时更明显地提供给你喜欢的商品的信息`. GIVEN bannerPreference is true, the system SHALL show green `是`, otherwise red `不是`, beside `是的，我希望使用Pet Banner的提示功能。` and `它将在你每次购物时显示你喜欢的商品或种类的提示信息`. The system SHALL offer a link `更改顾客信息` to the update customer screen.

#### Scenario: Screen contract
ID: SWHJ9-R-1429.01
- **GIVEN** myListPreference is true, the system SHALL show green `是`, otherwise red `不是`, beside `是的，我希望使用MyList功能。` and `MyList将在你每次购物时更明显地提供给你喜欢的商品的信息`
- **WHEN** the screen is displayed
- **THEN** GIVEN myListPreference is true, the system SHALL show green `是`, otherwise red `不是`, beside `是的，我希望使用MyList功能。` and `MyList将在你每次购物时更明显地提供给你喜欢的商品的信息`. GIVEN bannerPreference is true, the system SHALL show green `是`, otherwise red `不是`, beside `是的，我希望使用Pet Banner的提示功能。` and `它将在你每次购物时显示你喜欢的商品或种类的提示信息`. The system SHALL offer a link `更改顾客信息` to the update customer screen.

### Requirement: Screen: GIVEN account creation is rejected as duplicate, the (LDG-L0-42-005)
ID: SWHJ9-R-0412
Recovered from: LDG-L0-42-005
GIVEN account creation is rejected as duplicate, the system SHALL show a red heading `创建用户出错！` followed by the message `你选用的用户帐户已经被使用，请按浏览器上的后退按钮回到前一个画面， 重新输入另一个用户名。`. The system SHALL NOT offer a link or redirect; the user must use the browser back button.

#### Scenario: Screen contract
ID: SWHJ9-R-0412.01
- **GIVEN** account creation is rejected as duplicate, the system SHALL show a red heading `创建用户出错！` followed by the message `你选用的用户帐户已经被使用，请按浏览器上的后退按钮回到前一个画面， 重新输入另一个用户名。`. The system SHALL NOT offer a link or redirect; the user must use the browser back button
- **WHEN** the screen is displayed
- **THEN** GIVEN account creation is rejected as duplicate, the system SHALL show a red heading `创建用户出错！` followed by the message `你选用的用户帐户已经被使用，请按浏览器上的后退按钮回到前一个画面， 重新输入另一个用户名。`. The system SHALL NOT offer a link or redirect; the user must use the browser back button.

### Requirement: Screen: Display the Chinese customer edit page titled 顾客信息 (LDG-L0-43-001)
ID: SWHJ9-R-1430
Recovered from: LDG-L0-43-001
The system SHALL display the Chinese customer edit page titled `顾客信息` with a section `联系地址`, posting the form with the action `update` and a submit button labelled `更新`. The system SHALL prefill the name fields from the customer contact info, with family name and given name each limited to `30` characters, validating the given name and not validating the family name. The system SHALL offer a province select labelled `所在省份`, preselected from the stored state, with options `北京市`, `上海市`, `江苏省`, and a postal code field labelled `邮政编码` of size `12`, maximum `12` characters, with validation.

#### Scenario: Screen contract
ID: SWHJ9-R-1430.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-43-001 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL display the Chinese customer edit page titled `顾客信息` with a section `联系地址`, posting the form with the action `update` and a submit button labelled `更新`. The system SHALL prefill the name fields from the customer contact info, with family name and given name each limited to `30` characters, validating the given name and not validating the family name. The system SHALL offer a province select labelled `所在省份`, preselected from the stored state, with options `北京市`, `上海市`, `江苏省`, and a postal code field labelled `邮政编码` of size `12`, maximum `12` characters, with validation.

### Requirement: Screen: Offer a city field labelled 所在县市 and a (LDG-L0-43-002)
ID: SWHJ9-R-1431
Recovered from: LDG-L0-43-002
The system SHALL offer a city field labelled `所在县市` and a street field labelled `详细街道地址`, each with a maximum of `70` characters and validation, and a second street line with a maximum of `70` characters and no validation. The system SHALL offer a country select labelled `国家`, preselected from the stored country, with options `美国`, `加拿大`, `日本`, `中国`. The system SHALL offer prefilled telephone (`电话号码`) and email (`E-Mail 地址`) inputs, each with a maximum of `70` characters and validation.

#### Scenario: Screen contract
ID: SWHJ9-R-1431.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-43-002 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL offer a city field labelled `所在县市` and a street field labelled `详细街道地址`, each with a maximum of `70` characters and validation, and a second street line with a maximum of `70` characters and no validation. The system SHALL offer a country select labelled `国家`, preselected from the stored country, with options `美国`, `加拿大`, `日本`, `中国`. The system SHALL offer prefilled telephone (`电话号码`) and email (`E-Mail 地址`) inputs, each with a maximum of `70` characters and validation.

### Requirement: Screen: Show a credit card section 信用卡信息 with a (LDG-L0-43-003)
ID: SWHJ9-R-2923
Recovered from: LDG-L0-43-003
The system SHALL show a credit card section `信用卡信息` with a card type select labelled `信用卡种类`, preselected from the stored card type, with options `Java(TM) Card`, `Duke Express`, `Meow Card`. The system SHALL show a card number input labelled `信用卡卡号`, maximum `30` characters, with validation, prefilled with the stored card number in plain text. The system SHALL show expiry (`有效期限`) selects for year with options `2002` to `2005` (label `年`) and month `01` to `12` (label `月`), preselected from the stored values.

#### Scenario: Screen contract
ID: SWHJ9-R-2923.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-43-003 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a credit card section `信用卡信息` with a card type select labelled `信用卡种类`, preselected from the stored card type, with options `Java(TM) Card`, `Duke Express`, `Meow Card`. The system SHALL show a card number input labelled `信用卡卡号`, maximum `30` characters, with validation, prefilled with the stored card number in plain text. The system SHALL show expiry (`有效期限`) selects for year with options `2002` to `2005` (label `年`) and month `01` to `12` (label `月`), preselected from the stored values.

### Requirement: Screen: Show a summary section 概要信息 with the language (LDG-L0-43-004)
ID: SWHJ9-R-0413
Recovered from: LDG-L0-43-004
The system SHALL show a summary section `概要信息` with the language select, labelled `我希望我的PetStore使用以下的语言：`, preselected from the profile, with options `en_US` 英語, `ja_JP` 日文, `zh_CN` 中文. The system SHALL show a favorite category select preselected from the stored favorite category, with options BIRDS 鸟, CATS 猫, DOGS 狗, FISH 鱼, REPTILES 爬虫类. The system SHALL show checkboxes checked from the profile preferences: MyList `是的，我希望使用MyList功能。` (`MyList将在你每次购物时更明显地提供给你喜欢的商品的信息`) and Pet Banner `是的，我希望使用Pet Banner的提示功能。` (`它将在你每次购物时显示你喜欢的商品或种类的提示信息`).

#### Scenario: Screen contract
ID: SWHJ9-R-0413.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-43-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a summary section `概要信息` with the language select, labelled `我希望我的PetStore使用以下的语言：`, preselected from the profile, with options `en_US` 英語, `ja_JP` 日文, `zh_CN` 中文. The system SHALL show a favorite category select preselected from the stored favorite category, with options BIRDS 鸟, CATS 猫, DOGS 狗, FISH 鱼, REPTILES 爬虫类. The system SHALL show checkboxes checked from the profile preferences: MyList `是的，我希望使用MyList功能。` (`MyList将在你每次购物时更明显地提供给你喜欢的商品的信息`) and Pet Banner `是的，我希望使用Pet Banner的提示功能。` (`它将在你每次购物时显示你喜欢的商品或种类的提示信息`).

### Requirement: Screen: Show on the Chinese sign-off page the texts (LDG-L0-47-002)
ID: SWHJ9-R-1432
Recovered from: LDG-L0-47-002
The system SHALL show on the Chinese sign-off page the texts `谢谢光临PetStore！` and `欢迎再次登录进入PetStore!`.

#### Scenario: Screen contract
ID: SWHJ9-R-1432.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-47-002 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show on the Chinese sign-off page the texts `谢谢光临PetStore！` and `欢迎再次登录进入PetStore!`.

### Requirement: Screen: Show on the Chinese sign-on page the title (LDG-L0-47-003)
ID: SWHJ9-R-2924
Recovered from: LDG-L0-47-003
The system SHALL show on the Chinese sign-on page the title `登录进入` and the question `您曾经光临过本店吗？`. The system SHALL show an existing-customer form, posted to the sign-on check, with heading `再次光临请从这里登录`, labels `用户 ID ：` and `密码：`, and submit button `登录进入`. GIVEN the `bp_signon` cookie is not null and not equal to empty string WHEN the form is shown THEN the system SHALL prefill the username field (size `15`) with the cookie value and leave the password field (size `15`) empty. The cookie test compares the cookie object, not its value, so the non-empty check has no effect. GIVEN the `bp_signon` cookie is absent WHEN the form is shown THEN the system SHALL prefill the username with `j2ee-zh` and the password with a non-empty default value, both size `15`, with label `密码：`. The system SHALL always show the checkbox `j_remember_username` labelled `保存我的用户名`, checked when the cookie expression is true. That check compares the cookie object with '' rather than its value.

#### Scenario: Screen contract
ID: SWHJ9-R-2924.01
- **GIVEN** the `bp_signon` cookie is not null and not equal to empty string
- **WHEN** the form is shown
- **THEN** the system SHALL prefill the username field (size `15`) with the cookie value and leave the password field (size `15`) empty. The cookie test compares the cookie object, not its value, so the non-empty check has no effect

### Requirement: Screen: Show a new-customer form, posted to the create-user (LDG-L0-47-004)
ID: SWHJ9-R-2907
Recovered from: LDG-L0-47-004
The system SHALL show a new-customer form, posted to the create-user action, with heading `首次光临请从这里登录进入`, fields `用户 ID：`, `密码：` and `密码：（确认〕` (each size `15`), and submit button `新用户登录`. The system SHALL NOT check on the page that the password equals the confirmation password. GIVEN no `bp_signon` cookie WHEN the sign-on form is shown THEN the system SHALL prefill a default username and a default password, so default credentials are offered on the page.

#### Scenario: Screen contract
ID: SWHJ9-R-2907.01
- **GIVEN** no `bp_signon` cookie
- **WHEN** the sign-on form is shown
- **THEN** the system SHALL prefill a default username and a default password, so default credentials are offered on the page

### Requirement: Screen: Show the heading 登录错误！, the texts 登录进入时发生错误！ and (LDG-L0-47-005)
ID: SWHJ9-R-1433
Recovered from: LDG-L0-47-005
The system SHALL, WHEN sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen.

#### Scenario: Screen contract
ID: SWHJ9-R-1433.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-47-005 applies
- **WHEN** sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen
- **THEN** The system SHALL, WHEN sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen.

### Requirement: Configure a string setting for the sign-on event (LDG-L0-48-004)
ID: SWHJ9-R-2925
Recovered from: LDG-L0-48-004
The system SHALL configure a string setting for the sign-on event handler of the controller.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2925.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-004 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL configure a string setting for the sign-on event handler of the controller.

### Requirement: Configure a string setting for the customer event (LDG-L0-48-005)
ID: SWHJ9-R-2926
Recovered from: LDG-L0-48-005
The system SHALL configure a string setting for the customer event handler of the controller.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2926.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-005 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL configure a string setting for the customer event handler of the controller.

### Requirement: Configure a string setting for the create-user event (LDG-L0-48-008)
ID: SWHJ9-R-2927
Recovered from: LDG-L0-48-008
The system SHALL configure a string setting for the create-user event handler of the controller.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2927.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-008 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL configure a string setting for the create-user event handler of the controller.

### Requirement: Let the controller use the sign-on component through (LDG-L0-48-014)
ID: SWHJ9-R-1434
Recovered from: LDG-L0-48-014
The system SHALL let the controller use the sign-on component through a local reference.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1434.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-014 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL let the controller use the sign-on component through a local reference.

### Requirement: Let the facade use the customer entity through (LDG-L0-48-016)
ID: SWHJ9-R-1435
Recovered from: LDG-L0-48-016
The system SHALL let the facade use the customer entity through a local reference.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1435.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-016 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL let the facade use the customer entity through a local reference.

### Requirement: Allow every method of the shopping controller to (LDG-L0-48-018)
ID: SWHJ9-R-0077
Recovered from: LDG-L0-48-018
The system SHALL allow every method of the shopping controller to be called without any role check.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0077.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-018 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL allow every method of the shopping controller to be called without any role check.

### Requirement: Allow every method of the shopping client facade (LDG-L0-48-019)
ID: SWHJ9-R-0078
Recovered from: LDG-L0-48-019
The system SHALL allow every method of the shopping client facade to be called without any role check.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0078.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-019 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL allow every method of the shopping client facade to be called without any role check.

### Requirement: Run retrieval of the user id on the (LDG-L0-48-021)
ID: SWHJ9-R-1436
Recovered from: LDG-L0-48-021
The system SHALL run retrieval of the user id on the facade within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1436.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-021 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run retrieval of the user id on the facade within a transaction.

### Requirement: Run customer creation from a string on the (LDG-L0-48-022)
ID: SWHJ9-R-1437
Recovered from: LDG-L0-48-022
The system SHALL run customer creation from a string on the facade within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1437.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-022 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run customer creation from a string on the facade within a transaction.

### Requirement: Run setting the user id on the facade (LDG-L0-48-023)
ID: SWHJ9-R-1438
Recovered from: LDG-L0-48-023
The system SHALL run setting the user id on the facade within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1438.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-023 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run setting the user id on the facade within a transaction.

### Requirement: Run retrieval of the customer on the facade (LDG-L0-48-024)
ID: SWHJ9-R-1439
Recovered from: LDG-L0-48-024
The system SHALL run retrieval of the customer on the facade within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1439.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-48-024 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run retrieval of the customer on the facade within a transaction.

### Requirement: Publish the account bean under ejb/petstore/customer/Account with no (LDG-L0-49-013)
ID: SWHJ9-R-2928
Recovered from: LDG-L0-49-013
The system SHALL publish the account bean under `ejb/petstore/customer/Account` with no IOR security configuration, unlike the other three beans.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2928.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-49-013 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL publish the account bean under `ejb/petstore/customer/Account` with no IOR security configuration, unlike the other three beans.

### Requirement: Resolve the account bean's reference to the credit (LDG-L0-49-014)
ID: SWHJ9-R-1440
Recovered from: LDG-L0-49-014
The system SHALL resolve the account bean's reference to the credit card bean to `ejb/petstore/customer/CreditCard`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1440.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-49-014 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL resolve the account bean's reference to the credit card bean to `ejb/petstore/customer/CreditCard`.

### Requirement: Resolve the account bean's reference to the contact (LDG-L0-49-015)
ID: SWHJ9-R-1441
Recovered from: LDG-L0-49-015
The system SHALL resolve the account bean's reference to the contact info bean to `ejb/petstore/customer/ContactInfo`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1441.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-49-015 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL resolve the account bean's reference to the contact info bean to `ejb/petstore/customer/ContactInfo`.

### Requirement: Deploy the web module petstore.war with context root (LDG-L0-49-017)
ID: SWHJ9-R-0414
Recovered from: LDG-L0-49-017
The system SHALL deploy the web module `petstore.war` with context root `petstore` and the EJB module `customer-ejb.jar` with unique-id `0`; the contact info and address beans SHALL use the same IOR security as the credit card bean: `username_password`, realm `default`, required `true`, all transport options supported.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0414.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-49-017 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL deploy the web module `petstore.war` with context root `petstore` and the EJB module `customer-ejb.jar` with unique-id `0`; the contact info and address beans SHALL use the same IOR security as the credit card bean: `username_password`, realm `default`, required `true`, all transport options supported.

### Requirement: Bind the customer bean at ejb/petstore/customer/Customer (LDG-L0-50-002)
ID: SWHJ9-R-1442
Recovered from: LDG-L0-50-002
The system SHALL bind the customer bean at `ejb/petstore/customer/Customer`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1442.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-50-002 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL bind the customer bean at `ejb/petstore/customer/Customer`.

### Requirement: Resolve the customer bean reference ejb/Account to ejb/petstore/customer/Account (LDG-L0-50-003)
ID: SWHJ9-R-1443
Recovered from: LDG-L0-50-003
The system SHALL resolve the customer bean reference `ejb/Account` to `ejb/petstore/customer/Account`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1443.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-50-003 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL resolve the customer bean reference `ejb/Account` to `ejb/petstore/customer/Account`.

### Requirement: Bind the profile bean at ejb/petstore/customer/Profile (LDG-L0-50-012)
ID: SWHJ9-R-1444
Recovered from: LDG-L0-50-012
The system SHALL bind the profile bean at `ejb/petstore/customer/Profile`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1444.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-50-012 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL bind the profile bean at `ejb/petstore/customer/Profile`.

### Requirement: Bind the user bean at ejb/petstore/signon/User with as-context (LDG-L0-50-020)
ID: SWHJ9-R-2929
Recovered from: LDG-L0-50-020
The system SHALL bind the user bean at `ejb/petstore/signon/User` with as-context authentication method `username_password`, realm `default`, required `true`; transport integrity, confidentiality, establish-trust-in-target and establish-trust-in-client all `supported`; and sas-context caller-propagation `supported`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2929.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-50-020 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL bind the user bean at `ejb/petstore/signon/User` with as-context authentication method `username_password`, realm `default`, required `true`; transport integrity, confidentiality, establish-trust-in-target and establish-trust-in-client all `supported`; and sas-context caller-propagation `supported`.

### Requirement: Bind the sign-on bean at ejb/petstore/signon/SignOn and require (LDG-L0-50-029)
ID: SWHJ9-R-2930
Recovered from: LDG-L0-50-029
The system SHALL bind the sign-on bean at `ejb/petstore/signon/SignOn` and require `username_password` authentication in realm `default`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2930.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-50-029 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL bind the sign-on bean at `ejb/petstore/signon/SignOn` and require `username_password` authentication in realm `default`.

### Requirement: Resolve the sign-on bean reference ejb/User to ejb/petstore/signon/User (LDG-L0-50-030)
ID: SWHJ9-R-0415
Recovered from: LDG-L0-50-030
The system SHALL resolve the sign-on bean reference `ejb/User` to `ejb/petstore/signon/User`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0415.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-50-030 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL resolve the sign-on bean reference `ejb/User` to `ejb/petstore/signon/User`.

### Requirement: Set for the async sender bean transport integrity (LDG-L0-50-039)
ID: SWHJ9-R-2931
Recovered from: LDG-L0-50-039
The system SHALL set for the async sender bean transport integrity, confidentiality, trust in target and trust in client to `supported`, with as-context realm `default` and required `false`. The system SHALL set for the sign-on bean as-context required `true` and transport features and caller-propagation `supported`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2931.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-50-039 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL set for the async sender bean transport integrity, confidentiality, trust in target and trust in client to `supported`, with as-context realm `default` and required `false`. The system SHALL set for the sign-on bean as-context required `true` and transport features and caller-propagation `supported`.

### Requirement: Resolve reference ejb/SignOn to ejb/petstore/signon/SignOn (LDG-L0-51-004)
ID: SWHJ9-R-1445
Recovered from: LDG-L0-51-004
The system SHALL resolve reference `ejb/SignOn` to `ejb/petstore/signon/SignOn`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1445.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-51-004 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL resolve reference `ejb/SignOn` to `ejb/petstore/signon/SignOn`.

### Requirement: Resolve the ShoppingClientFacadeEJB reference ejb/Customer to ejb/petstore/customer/Customer (LDG-L0-51-007)
ID: SWHJ9-R-1446
Recovered from: LDG-L0-51-007
The system SHALL resolve the ShoppingClientFacadeEJB reference `ejb/Customer` to `ejb/petstore/customer/Customer`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1446.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-51-007 applies
- **WHEN** the integration point is exercised
- **THEN** the system SHALL resolve the ShoppingClientFacadeEJB reference `ejb/Customer` to `ejb/petstore/customer/Customer`.

### Requirement: Declare security role administrator in application SupplierEAR (LDG-L0-51-025)
ID: SWHJ9-R-0079
Recovered from: LDG-L0-51-025
The system SHALL declare security role `administrator` in application SupplierEAR.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0079.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-51-025 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL declare security role `administrator` in application SupplierEAR.

### Requirement: Time out supplier sessions after 54 minutes (LDG-L0-53-008)
ID: SWHJ9-R-1447
Recovered from: LDG-L0-53-008
The system SHALL time out supplier sessions after `54` minutes.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1447.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-53-008 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL time out supplier sessions after `54` minutes.

### Requirement: Allow GET and POST to /RcvrRequestProcessor only for (LDG-L0-53-010)
ID: SWHJ9-R-2932
Recovered from: LDG-L0-53-010
The system SHALL allow GET and POST to `/RcvrRequestProcessor` only for users in role `administrator`, with transport confidentiality `NONE`. GIVEN only GET and POST are listed in the constraint and `/Populate` has no constraint, WHEN `/Populate` is requested, THEN the system SHALL serve it without authentication.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2932.01
- **GIVEN** only GET and POST are listed in the constraint and `/Populate` has no constraint
- **WHEN** `/Populate` is requested
- **THEN** the system SHALL serve it without authentication

### Requirement: Use form login with login page /login.jsp, error (LDG-L0-53-011)
ID: SWHJ9-R-0080
Recovered from: LDG-L0-53-011
The system SHALL use form login with login page `/login.jsp`, error page `/error.jsp` and realm `default`. GIVEN a login failure, THEN the system SHALL show `/error.jsp`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0080.01
- **GIVEN** a login failure
- **WHEN** the described situation occurs
- **THEN** the system SHALL show `/error.jsp`

### Requirement: Declare security role administrator (LDG-L0-53-012)
ID: SWHJ9-R-0081
Recovered from: LDG-L0-53-012
The system SHALL declare security role `administrator`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0081.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-53-012 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL declare security role `administrator`.

### Requirement: Screen: Show the heading Login Error with the messages (LDG-L0-54-001)
ID: SWHJ9-R-1448
Recovered from: LDG-L0-54-001
The system SHALL, WHEN supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point.

#### Scenario: Screen contract
ID: SWHJ9-R-1448.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-54-001 applies
- **WHEN** supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point
- **THEN** The system SHALL, WHEN supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point.

### Requirement: Screen: Display a login form titled Please sign into (LDG-L0-54-004)
ID: SWHJ9-R-2933
Recovered from: LDG-L0-54-004
The system SHALL display a login form titled `Please sign into Java Pet Store Supplier Module` with labels `User ID:` and `Password:`, submitted by post to the container security check with fields for user name and password, using an image submit button.

#### Scenario: Screen contract
ID: SWHJ9-R-2933.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-54-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL display a login form titled `Please sign into Java Pet Store Supplier Module` with labels `User ID:` and `Password:`, submitted by post to the container security check with fields for user name and password, using an image submit button.

### Requirement: Screen: Prefill the User ID field (size 15) with (LDG-L0-54-005)
ID: SWHJ9-R-2934
Recovered from: LDG-L0-54-005
The system SHALL prefill the User ID field (size 15) with `supplier` and prefill the password field (size 15) with a default value, so that the form can be submitted without typing a password.

#### Scenario: Screen contract
ID: SWHJ9-R-2934.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-54-005 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL prefill the User ID field (size 15) with `supplier` and prefill the password field (size 15) with a default value, so that the form can be submitted without typing a password.

### Requirement: Screen: Display a logout page titled and headed Java (LDG-L0-54-006)
ID: SWHJ9-R-0416
Recovered from: LDG-L0-54-006
The system SHALL display a logout page titled and headed `Java Pet Store - Supplier Home Page`, WHEN loaded invalidate the user's session, and show a link `Click here to enter Supplier` leading to the supplier request processor.

#### Scenario: Screen contract
ID: SWHJ9-R-0416.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-54-006 applies
- **WHEN** loaded invalidate the user's session, and show a link `Click here to enter Supplier` leading to the supplier request processor
- **THEN** the system SHALL display a logout page titled and headed `Java Pet Store - Supplier Home Page`, WHEN loaded invalidate the user's session, and show a link `Click here to enter Supplier` leading to the supplier request processor.

### Requirement: Map the role administrator to principal supplier and (LDG-L0-56-014)
ID: SWHJ9-R-2935
Recovered from: LDG-L0-56-014
The system SHALL map the role `administrator` to principal `supplier` and group `administrator_group` for the web module. The system SHALL deploy the web module supplier.war with context root `supplier`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2935.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-56-014 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL map the role `administrator` to principal `supplier` and group `administrator_group` for the web module. The system SHALL deploy the web module supplier.war with context root `supplier`.

### Requirement: Allow the listed ContactInfo methods to be called (LDG-L0-64-015)
ID: SWHJ9-R-2937
Recovered from: LDG-L0-64-015
The system SHALL allow the listed ContactInfo methods to be called without a role restriction. The descriptor declares no security roles and no permission for Address.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2937.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-64-015 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL allow the listed ContactInfo methods to be called without a role restriction. The descriptor declares no security roles and no permission for Address.

### Requirement: Represent the Active account status with the value (LDG-L0-66-021)
ID: SWHJ9-R-1450
Recovered from: LDG-L0-66-021
The system SHALL represent the Active account status with the value `active`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1450.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-66-021 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL represent the Active account status with the value `active`.

### Requirement: Represent the Disabled account status with the value (LDG-L0-66-022)
ID: SWHJ9-R-1451
Recovered from: LDG-L0-66-022
The system SHALL represent the Disabled account status with the value `disabled`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1451.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-66-022 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL represent the Disabled account status with the value `disabled`.

### Requirement: WHEN a profile information object is constructed, the (LDG-L0-66-023)
ID: SWHJ9-R-1452
Recovered from: LDG-L0-66-023
WHEN a profile information object is constructed, the system SHALL store the preferred language, favorite category, my-list preference and banner preference as given.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1452.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-66-023 applies
- **WHEN** a profile information object is constructed, the system SHALL store the preferred language, favorite category, my-list preference and banner preference as given
- **THEN** WHEN a profile information object is constructed, the system SHALL store the preferred language, favorite category, my-list preference and banner preference as given.

### Requirement: Render profile information as text in the form (LDG-L0-66-024)
ID: SWHJ9-R-1453
Recovered from: LDG-L0-66-024
The system SHALL render profile information as text in the form `ProfileInfo[defaultPreferredLanguage=..., defaultFavoriteCategory=..., defaultMyListPreference=..., defaultBannerPreference=...]`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1453.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-66-024 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL render profile information as text in the form `ProfileInfo[defaultPreferredLanguage=..., defaultFavoriteCategory=..., defaultMyListPreference=..., defaultBannerPreference=...]`.

### Requirement: Default preferred language and default favorite category SHALL (LDG-L0-66-025)
ID: SWHJ9-R-0418
Recovered from: LDG-L0-66-025
GIVEN a profile information object before construction THEN default preferred language and default favorite category SHALL be `null`, and my-list and banner preferences SHALL be `false`. The system SHALL perform no validation in the constructor.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0418.01
- **GIVEN** a profile information object before construction
- **WHEN** a record of this entity is stored
- **THEN** default preferred language and default favorite category SHALL be `null`, and my-list and banner preferences SHALL be `false`. The system SHALL perform no validation in the constructor

### Requirement: Use en_US as the default preferred language for (LDG-L0-67-001)
ID: SWHJ9-R-1454
Recovered from: LDG-L0-67-001
The system SHALL use `en_US` as the default preferred language for a profile.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1454.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-67-001 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL use `en_US` as the default preferred language for a profile.

### Requirement: Use true as the default my-list preference for (LDG-L0-67-002)
ID: SWHJ9-R-1455
Recovered from: LDG-L0-67-002
The system SHALL use `true` as the default my-list preference for a profile.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1455.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-67-002 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL use `true` as the default my-list preference for a profile.

### Requirement: Use true as the default banner preference for (LDG-L0-67-003)
ID: SWHJ9-R-1456
Recovered from: LDG-L0-67-003
The system SHALL use `true` as the default banner preference for a profile.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1456.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-67-003 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL use `true` as the default banner preference for a profile.

### Requirement: Declare the default favorite category as null, without (LDG-L0-67-004)
ID: SWHJ9-R-0419
Recovered from: LDG-L0-67-004
The system SHALL declare the default favorite category as `null`, without this file applying it. The system SHALL create a profile from a preferred language, favorite category, my-list preference and banner preference, GIVEN creation fails THEN it signals a create failure. The defaults are only declared as constants and are not applied by this file. The system SHALL find a profile by primary key, GIVEN the lookup fails THEN it signals a finder failure.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0419.01
- **GIVEN** creation fails
- **WHEN** the described situation occurs
- **THEN** it signals a create failure. The defaults are only declared as constants and are not applied by this file. The system SHALL find a profile by primary key

### Requirement: Allow any caller to invoke all methods () (LDG-L0-68-014)
ID: SWHJ9-R-2938
Recovered from: LDG-L0-68-014
The system SHALL allow any caller to invoke all methods (`*`) of Profile, Address, ContactInfo and CreditCard (unchecked). No permission entry is visible for Customer or Account in the lines examined.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2938.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-68-014 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL allow any caller to invoke all methods (`*`) of Profile, Address, ContactInfo and CreditCard (unchecked). No permission entry is visible for Customer or Account in the lines examined.

### Requirement: Allow any caller to invoke every customer-record method (LDG-L0-69-001)
ID: SWHJ9-R-0084
Recovered from: LDG-L0-69-001
The system SHALL allow any caller to invoke every customer-record method without any role check: home remove(Object), findByPrimaryKey(String), findAllCustomers(), create(String); local getEJBLocalHome, getUserId, getProfile, getAccount, getPrimaryKey, remove(), isIdentical.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0084.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-001 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL allow any caller to invoke every customer-record method without any role check: home remove(Object), findByPrimaryKey(String), findAllCustomers(), create(String); local getEJBLocalHome, getUserId, getProfile, getAccount, getPrimaryKey, remove(), isIdentical.

### Requirement: Allow any caller to invoke every account record (LDG-L0-69-003)
ID: SWHJ9-R-0085
Recovered from: LDG-L0-69-003
The system SHALL allow any caller to invoke every account record method without any role check: remove, getContactInfo, getStatus, findByPrimaryKey, both create overloads, setCreditCard, getCreditCard, setContactInfo, setStatus, getPrimaryKey, isIdentical, getEJBLocalHome.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0085.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-003 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL allow any caller to invoke every account record method without any role check: remove, getContactInfo, getStatus, findByPrimaryKey, both create overloads, setCreditCard, getCreditCard, setContactInfo, setStatus, getPrimaryKey, isIdentical, getEJBLocalHome.

### Requirement: Run retrieval of a customer's account within a (LDG-L0-69-004)
ID: SWHJ9-R-1457
Recovered from: LDG-L0-69-004
The system SHALL run retrieval of a customer's account within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1457.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-004 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run retrieval of a customer's account within a transaction.

### Requirement: Run retrieval of a customer's profile within a (LDG-L0-69-005)
ID: SWHJ9-R-1458
Recovered from: LDG-L0-69-005
The system SHALL run retrieval of a customer's profile within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1458.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-005 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run retrieval of a customer's profile within a transaction.

### Requirement: Run removal of a customer through the home (LDG-L0-69-006)
ID: SWHJ9-R-1459
Recovered from: LDG-L0-69-006
The system SHALL run removal of a customer through the home interface within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1459.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-006 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run removal of a customer through the home interface within a transaction.

### Requirement: Run removal of a customer through the local (LDG-L0-69-007)
ID: SWHJ9-R-1460
Recovered from: LDG-L0-69-007
The system SHALL run removal of a customer through the local interface within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1460.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-007 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run removal of a customer through the local interface within a transaction.

### Requirement: Run customer creation within a transaction (LDG-L0-69-008)
ID: SWHJ9-R-1461
Recovered from: LDG-L0-69-008
The system SHALL run customer creation within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1461.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-008 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run customer creation within a transaction.

### Requirement: Run customer lookup by primary key within a (LDG-L0-69-009)
ID: SWHJ9-R-1462
Recovered from: LDG-L0-69-009
The system SHALL run customer lookup by primary key within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1462.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-009 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run customer lookup by primary key within a transaction.

### Requirement: Run retrieval of all customers within a transaction (LDG-L0-69-010)
ID: SWHJ9-R-1463
Recovered from: LDG-L0-69-010
The system SHALL run retrieval of all customers within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1463.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-010 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run retrieval of all customers within a transaction.

### Requirement: Run retrieval of a customer's user id within (LDG-L0-69-011)
ID: SWHJ9-R-1464
Recovered from: LDG-L0-69-011
The system SHALL run retrieval of a customer's user id within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1464.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-011 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run retrieval of a customer's user id within a transaction.

### Requirement: Run removal of a profile through the home (LDG-L0-69-012)
ID: SWHJ9-R-1465
Recovered from: LDG-L0-69-012
The system SHALL run removal of a profile through the home interface within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1465.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-012 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run removal of a profile through the home interface within a transaction.

### Requirement: Run changes to a profile's preferred language within (LDG-L0-69-013)
ID: SWHJ9-R-1466
Recovered from: LDG-L0-69-013
The system SHALL run changes to a profile's preferred language within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1466.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-013 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run changes to a profile's preferred language within a transaction.

### Requirement: Run retrieval of a profile's my-list preference within (LDG-L0-69-014)
ID: SWHJ9-R-1467
Recovered from: LDG-L0-69-014
The system SHALL run retrieval of a profile's my-list preference within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1467.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-014 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run retrieval of a profile's my-list preference within a transaction.

### Requirement: Run profile lookup by primary key within a (LDG-L0-69-015)
ID: SWHJ9-R-1468
Recovered from: LDG-L0-69-015
The system SHALL run profile lookup by primary key within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1468.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-69-015 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run profile lookup by primary key within a transaction.

### Requirement: Run setting the customer profile's list preference inside (LDG-L0-70-001)
ID: SWHJ9-R-1469
Recovered from: LDG-L0-70-001
The system SHALL run setting the customer profile's list preference inside a transaction, joining the caller's transaction or starting one (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1469.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-70-001 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run setting the customer profile's list preference inside a transaction, joining the caller's transaction or starting one (`Required`).

### Requirement: Run reading the customer profile's preferred language inside (LDG-L0-70-002)
ID: SWHJ9-R-1470
Recovered from: LDG-L0-70-002
The system SHALL run reading the customer profile's preferred language inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1470.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-70-002 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run reading the customer profile's preferred language inside a transaction (`Required`).

### Requirement: Run creation of a customer profile with the (LDG-L0-70-003)
ID: SWHJ9-R-1471
Recovered from: LDG-L0-70-003
The system SHALL run creation of a customer profile with the four arguments (String, String, boolean, boolean) inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1471.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-70-003 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run creation of a customer profile with the four arguments (String, String, boolean, boolean) inside a transaction (`Required`).

### Requirement: Run removal of a customer profile inside a (LDG-L0-70-004)
ID: SWHJ9-R-1472
Recovered from: LDG-L0-70-004
The system SHALL run removal of a customer profile inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1472.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-70-004 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run removal of a customer profile inside a transaction (`Required`).

### Requirement: Run reading the banner preference of a customer (LDG-L0-70-005)
ID: SWHJ9-R-1473
Recovered from: LDG-L0-70-005
The system SHALL run reading the banner preference of a customer profile inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1473.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-70-005 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run reading the banner preference of a customer profile inside a transaction (`Required`).

### Requirement: Run setting the banner preference of a customer (LDG-L0-70-006)
ID: SWHJ9-R-1474
Recovered from: LDG-L0-70-006
The system SHALL run setting the banner preference of a customer profile inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1474.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-70-006 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run setting the banner preference of a customer profile inside a transaction (`Required`).

### Requirement: Run reading the favorite category of a customer (LDG-L0-70-007)
ID: SWHJ9-R-1475
Recovered from: LDG-L0-70-007
The system SHALL run reading the favorite category of a customer profile inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1475.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-70-007 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run reading the favorite category of a customer profile inside a transaction (`Required`).

### Requirement: Run setting the favorite category of a customer (LDG-L0-70-008)
ID: SWHJ9-R-1476
Recovered from: LDG-L0-70-008
The system SHALL run setting the favorite category of a customer profile inside a transaction (`Required`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1476.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-70-008 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run setting the favorite category of a customer profile inside a transaction (`Required`).

### Requirement: Run removal of an account by key through (LDG-L0-71-025)
ID: SWHJ9-R-1477
Recovered from: LDG-L0-71-025
The system SHALL run removal of an account by key through the home interface within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1477.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-025 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run removal of an account by key through the home interface within a transaction.

### Requirement: Run reading an account's contact info within a (LDG-L0-71-026)
ID: SWHJ9-R-1478
Recovered from: LDG-L0-71-026
The system SHALL run reading an account's contact info within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1478.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-026 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run reading an account's contact info within a transaction.

### Requirement: Run finding an account by primary key within (LDG-L0-71-027)
ID: SWHJ9-R-1479
Recovered from: LDG-L0-71-027
The system SHALL run finding an account by primary key within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1479.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-027 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run finding an account by primary key within a transaction.

### Requirement: Run reading an account status within a transaction (LDG-L0-71-028)
ID: SWHJ9-R-1480
Recovered from: LDG-L0-71-028
The system SHALL run reading an account status within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1480.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-028 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run reading an account status within a transaction.

### Requirement: Run creation of an account from a string (LDG-L0-71-029)
ID: SWHJ9-R-1481
Recovered from: LDG-L0-71-029
The system SHALL run creation of an account from a string, contact info and credit card within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1481.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-029 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run creation of an account from a string, contact info and credit card within a transaction.

### Requirement: Run setting an account credit card within a (LDG-L0-71-030)
ID: SWHJ9-R-1482
Recovered from: LDG-L0-71-030
The system SHALL run setting an account credit card within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1482.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-030 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run setting an account credit card within a transaction.

### Requirement: Run creation of an account from a string (LDG-L0-71-031)
ID: SWHJ9-R-1483
Recovered from: LDG-L0-71-031
The system SHALL run creation of an account from a string within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1483.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-031 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run creation of an account from a string within a transaction.

### Requirement: Run reading an account credit card within a (LDG-L0-71-032)
ID: SWHJ9-R-1484
Recovered from: LDG-L0-71-032
The system SHALL run reading an account credit card within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1484.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-032 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run reading an account credit card within a transaction.

### Requirement: Run removal of an account within a transaction (LDG-L0-71-033)
ID: SWHJ9-R-1485
Recovered from: LDG-L0-71-033
The system SHALL run removal of an account within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1485.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-71-033 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run removal of an account within a transaction.

### Requirement: Run the customer account contact-information update inside a (LDG-L0-72-001)
ID: SWHJ9-R-1486
Recovered from: LDG-L0-72-001
The system SHALL run the customer account contact-information update inside a transaction, joining an existing one or starting one, so that it is all or nothing.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1486.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-72-001 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run the customer account contact-information update inside a transaction, joining an existing one or starting one, so that it is all or nothing.

### Requirement: Run the customer account status update (String) inside (LDG-L0-72-002)
ID: SWHJ9-R-1487
Recovered from: LDG-L0-72-002
The system SHALL run the customer account status update (String) inside a transaction, joining an existing one or starting one.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1487.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-72-002 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL run the customer account status update (String) inside a transaction, joining an existing one or starting one.

### Requirement: Let any caller, without any role, call every (LDG-L0-78-002)
ID: SWHJ9-R-0086
Recovered from: LDG-L0-78-002
The system SHALL let any caller, without any role, call every method on the purchase order, contact info, address, credit card and line item components (`unchecked`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0086.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-78-002 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL let any caller, without any role, call every method on the purchase order, contact info, address, credit card and line item components (`unchecked`).

### Requirement: Limit a user id to a maximum length (LDG-L0-80-022)
ID: SWHJ9-R-1488
Recovered from: LDG-L0-80-022
The system SHALL limit a user id to a maximum length of `25`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1488.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-80-022 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL limit a user id to a maximum length of `25`.

### Requirement: Limit a password to a maximum length of (LDG-L0-80-023)
ID: SWHJ9-R-1489
Recovered from: LDG-L0-80-023
The system SHALL limit a password to a maximum length of `25`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1489.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-80-023 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL limit a password to a maximum length of `25`.

### Requirement: A URL pattern and a roles list, store (LDG-L0-81-001)
ID: SWHJ9-R-1490
Recovered from: LDG-L0-81-001
The system SHALL, WHEN a protected resource is created from a name, a URL pattern and a roles list, store those three values as given, without validation and without copying the roles list.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1490.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-81-001 applies
- **WHEN** a protected resource is created from a name, a URL pattern and a roles list, store those three values as given, without validation and without copying the roles list
- **THEN** The system SHALL, WHEN a protected resource is created from a name, a URL pattern and a roles list, store those three values as given, without validation and without copying the roles list.

### Requirement: Return text in the form ProtectedResource [ name= (LDG-L0-81-002)
ID: SWHJ9-R-1491
Recovered from: LDG-L0-81-002
The system SHALL, WHEN a protected resource is converted to text, return text in the form `ProtectedResource [ name=` followed by the name, `, urlPattern=` followed by the URL pattern, `, roles=` followed by the roles, and ending with `]`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1491.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-81-002 applies
- **WHEN** a protected resource is converted to text, return text in the form `ProtectedResource [ name=` followed by the name, `, urlPattern=` followed by the URL pattern, `, roles=` followed by the roles, and ending with `]`
- **THEN** The system SHALL, WHEN a protected resource is converted to text, return text in the form `ProtectedResource [ name=` followed by the name, `, urlPattern=` followed by the URL pattern, `, roles=` followed by the roles, and ending with `]`.

### Requirement: Return the stored name unchanged. GIVEN the resource (LDG-L0-81-003)
ID: SWHJ9-R-0421
Recovered from: LDG-L0-81-003
The system SHALL, WHEN the name of a protected resource is requested, return the stored name unchanged. GIVEN the resource was created with a null name WHEN the name is requested THEN the system SHALL return null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0421.01
- **GIVEN** the resource was created with a null name
- **WHEN** the name of a protected resource is requested, return the stored name unchanged
- **THEN** the system SHALL return null

### Requirement: Return the stored URL pattern unchanged (LDG-L0-81-004)
ID: SWHJ9-R-0422
Recovered from: LDG-L0-81-004
The system SHALL, WHEN the URL pattern of a protected resource is requested, return the stored URL pattern unchanged.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0422.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-81-004 applies
- **WHEN** the URL pattern of a protected resource is requested, return the stored URL pattern unchanged
- **THEN** The system SHALL, WHEN the URL pattern of a protected resource is requested, return the stored URL pattern unchanged.

### Requirement: Return the same stored roles list instance and (LDG-L0-81-005)
ID: SWHJ9-R-0423
Recovered from: LDG-L0-81-005
The system SHALL, WHEN the roles of a protected resource are requested, return the same stored roles list instance and not a copy, so that callers can modify it.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0423.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-81-005 applies
- **WHEN** the roles of a protected resource are requested, return the same stored roles list instance and not a copy, so that callers can modify it
- **THEN** The system SHALL, WHEN the roles of a protected resource are requested, return the same stored roles list instance and not a copy, so that callers can modify it.

### Requirement: Persist user accounts as a container-managed persistent entity (LDG-L0-82-001)
ID: SWHJ9-R-0087
Recovered from: LDG-L0-82-001
The system SHALL persist user accounts as a container-managed persistent entity with abstract schema `User`, primary key type `java.lang.String`, non-reentrant, whose primary key is the persistent field `userName`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0087.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-001 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL persist user accounts as a container-managed persistent entity with abstract schema `User`, primary key type `java.lang.String`, non-reentrant, whose primary key is the persistent field `userName`.

### Requirement: Store a persistent field password on each User (LDG-L0-82-002)
ID: SWHJ9-R-0088
Recovered from: LDG-L0-82-002
The system SHALL store a persistent field `password` on each User.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0088.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-002 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL store a persistent field `password` on each User.

### Requirement: Return all User entities using the query Select (LDG-L0-82-003)
ID: SWHJ9-R-0089
Recovered from: LDG-L0-82-003
GIVEN a request for all users WHEN the all-users finder is called THEN the system SHALL return all User entities using the query `Select OBJECT(a) From User a`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0089.01
- **GIVEN** a request for all users
- **WHEN** the all-users finder is called
- **THEN** the system SHALL return all User entities using the query `Select OBJECT(a) From User a`

### Requirement: Provide the sign-on service as a stateless session (LDG-L0-82-004)
ID: SWHJ9-R-1492
Recovered from: LDG-L0-82-004
The system SHALL provide the sign-on service as a stateless session component with container-managed transactions that uses the caller identity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1492.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-004 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL provide the sign-on service as a stateless session component with container-managed transactions that uses the caller identity.

### Requirement: Let the sign-on service reference the User entity (LDG-L0-82-005)
ID: SWHJ9-R-0090
Recovered from: LDG-L0-82-005
The system SHALL let the sign-on service reference the User entity through a local reference named `ejb/User`, linked to the User entity.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0090.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-005 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL let the sign-on service reference the User entity through a local reference named `ejb/User`, linked to the User entity.

### Requirement: Allow any caller, with no role check, to (LDG-L0-82-006)
ID: SWHJ9-R-2941
Recovered from: LDG-L0-82-006
The system SHALL allow any caller, with no role check, to invoke the User methods matchPassword, remove, getEJBLocalHome, setPassword, findByPrimaryKey, findAllUsers, getUserName, getPassword, getPrimaryKey, create and isIdentical. GIVEN any caller WHEN reading or changing a User password through getPassword, setPassword, matchPassword, create or remove THEN no role SHALL be required, so any user's password can be read or set.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2941.01
- **GIVEN** any caller
- **WHEN** reading or changing a User password through getPassword, setPassword, matchPassword, create or remove
- **THEN** no role SHALL be required, so any user's password can be read or set

### Requirement: Allow any caller, with no role check, to (LDG-L0-82-007)
ID: SWHJ9-R-0091
Recovered from: LDG-L0-82-007
The system SHALL allow any caller, with no role check, to invoke the sign-on methods createUser, getPrimaryKey, getEJBLocalHome, remove, isIdentical, authenticate and create.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0091.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-007 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL allow any caller, with no role check, to invoke the sign-on methods createUser, getPrimaryKey, getEJBLocalHome, remove, isIdentical, authenticate and create.

### Requirement: Run it within a transaction. GIVEN calls to (LDG-L0-82-008)
ID: SWHJ9-R-2942
Recovered from: LDG-L0-82-008
WHEN User create(String,String) is called THEN the system SHALL run it within a transaction. GIVEN calls to User getEJBLocalHome, getPrimaryKey or isIdentical THEN no transaction attribute SHALL be declared; only the listed methods are transactional.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2942.01
- **GIVEN** calls to User getEJBLocalHome, getPrimaryKey or isIdentical
- **WHEN** User create(String,String) is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction (LDG-L0-82-009)
ID: SWHJ9-R-1493
Recovered from: LDG-L0-82-009
WHEN User getPassword is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1493.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-009 applies
- **WHEN** User getPassword is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction (LDG-L0-82-010)
ID: SWHJ9-R-1494
Recovered from: LDG-L0-82-010
WHEN User home remove(Object) is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1494.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-010 applies
- **WHEN** User home remove(Object) is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction (LDG-L0-82-011)
ID: SWHJ9-R-1495
Recovered from: LDG-L0-82-011
WHEN User remove() is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1495.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-011 applies
- **WHEN** User remove() is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction (LDG-L0-82-012)
ID: SWHJ9-R-1496
Recovered from: LDG-L0-82-012
WHEN User matchPassword is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1496.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-012 applies
- **WHEN** User matchPassword is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction (LDG-L0-82-013)
ID: SWHJ9-R-1497
Recovered from: LDG-L0-82-013
WHEN User findByPrimaryKey is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1497.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-013 applies
- **WHEN** User findByPrimaryKey is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction (LDG-L0-82-014)
ID: SWHJ9-R-1498
Recovered from: LDG-L0-82-014
WHEN User findAllUsers is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1498.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-014 applies
- **WHEN** User findAllUsers is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction (LDG-L0-82-015)
ID: SWHJ9-R-1499
Recovered from: LDG-L0-82-015
WHEN User setPassword is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1499.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-015 applies
- **WHEN** User setPassword is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction (LDG-L0-82-016)
ID: SWHJ9-R-1500
Recovered from: LDG-L0-82-016
WHEN User getUserName is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1500.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-016 applies
- **WHEN** User getUserName is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Run it within a transaction, all or nothing (LDG-L0-82-017)
ID: SWHJ9-R-1501
Recovered from: LDG-L0-82-017
WHEN sign-on createUser is called THEN the system SHALL run it within a transaction, all or nothing.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1501.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-017 applies
- **WHEN** sign-on createUser is called
- **THEN** the system SHALL run it within a transaction, all or nothing

### Requirement: Run it within a transaction (LDG-L0-82-018)
ID: SWHJ9-R-1502
Recovered from: LDG-L0-82-018
WHEN sign-on authenticate is called THEN the system SHALL run it within a transaction.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1502.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-82-018 applies
- **WHEN** sign-on authenticate is called
- **THEN** the system SHALL run it within a transaction

### Requirement: Time out a session after 30 minutes (LDG-L0-106-006)
ID: SWHJ9-R-1390
Recovered from: LDG-L0-106-006
The system SHALL time out a session after `30` minutes.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1390.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-106-006 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL time out a session after `30` minutes.

### Requirement: On a create-user request, read the request parameters (LDG-L1-6-001)
ID: SWHJ9-R-2946
Recovered from: LDG-L1-6-001
The system SHALL, on a create-user request, read the request parameters `j_username`, `j_password` and `j_password_2` and store the user name in the session under the sign-on user-name key before any null check. GIVEN user name and password are both non-null WHEN the request is processed THEN the system SHALL return a create-user event carrying the user name and password. GIVEN user name or password is missing WHEN the request is processed THEN the system SHALL return no event (`null`), while the user name remains stored in the session unvalidated (no emptiness check). The system SHALL read `j_password_2` but never compare it with the password; no confirmation check is made.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2946.01
- **GIVEN** user name and password are both non-null
- **WHEN** the request is processed
- **THEN** the system SHALL return a create-user event carrying the user name and password

### Requirement: Set the preferred language, favorite category, my list (LDG-L1-7-021)
ID: SWHJ9-R-1508
Recovered from: LDG-L1-7-021
The system SHALL, WHEN a profile is created, set the preferred language, favorite category, my list preference and banner preference, and return null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1508.01
- **GIVEN** the legacy behaviour recorded as LDG-L1-7-021 applies
- **WHEN** a profile is created, set the preferred language, favorite category, my list preference and banner preference, and return null
- **THEN** The system SHALL, WHEN a profile is created, set the preferred language, favorite category, my list preference and banner preference, and return null.

### Requirement: Perform no action on the profile post-create, remove (LDG-L1-7-022)
ID: SWHJ9-R-1509
Recovered from: LDG-L1-7-022
The system SHALL perform no action on the profile post-create, remove, activate, passivate, store and load callbacks.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1509.01
- **GIVEN** the legacy behaviour recorded as LDG-L1-7-022 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL perform no action on the profile post-create, remove, activate, passivate, store and load callbacks.

### Requirement: Clear the entity context WHEN the entity context (LDG-L1-7-023)
ID: SWHJ9-R-1510
Recovered from: LDG-L1-7-023
The system SHALL clear the entity context WHEN the entity context is unset.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1510.01
- **GIVEN** the legacy behaviour recorded as LDG-L1-7-023 applies
- **WHEN** the entity context is unset
- **THEN** the system SHALL clear the entity context WHEN the entity context is unset.

### Requirement: Reject creation of a user whose user ID (LDG-L1-11-001)
ID: SWHJ9-R-2943
Recovered from: LDG-L1-11-001
The system SHALL reject creation of a user whose user ID is longer than the maximum user ID length with a creation error carrying `User ID cant be more than <MAX_USERID_LENGTH> chars long`. The system SHALL reject creation of a user whose password is longer than the maximum password length with a creation error carrying `Password cant be more than <MAX_PASSWD_LENGTH> chars long`. The system SHALL reject creation of a user whose user name contains `%` or `*` with a creation error carrying `User Id cannot have '%' or '*' characters`. The system SHALL, when all checks pass, store the user name and password and return a null key. GIVEN a null user name or null password WHEN a user is created THEN the system SHALL fail with a null-pointer error rather than a creation error; the system SHALL apply no null check or minimum-length check and SHALL accept empty values.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2943.01
- **GIVEN** a null user name or null password
- **WHEN** a user is created
- **THEN** the system SHALL fail with a null-pointer error rather than a creation error; the system SHALL apply no null check or minimum-length check and SHALL accept empty values

### Requirement: Match a supplied password against the stored password (LDG-L1-11-002)
ID: SWHJ9-R-2944
Recovered from: LDG-L1-11-002
The system SHALL match a supplied password against the stored password case-sensitively and return the result. GIVEN a null password argument WHEN matching THEN the system SHALL fail with a null-pointer error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2944.01
- **GIVEN** a null password argument
- **WHEN** matching
- **THEN** the system SHALL fail with a null-pointer error

### Requirement: Perform no action in the user entity's post-create (LDG-L1-11-003)
ID: SWHJ9-R-0424
Recovered from: LDG-L1-11-003
The system SHALL perform no action in the user entity's post-create, unset-context, remove, activate, passivate, store and load lifecycle callbacks.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0424.01
- **GIVEN** the legacy behaviour recorded as LDG-L1-11-003 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL perform no action in the user entity's post-create, unset-context, remove, activate, passivate, store and load lifecycle callbacks.

### Requirement: Read from the web configuration the tags signon-form-login-page (LDG-L1-11-004)
ID: SWHJ9-R-1503
Recovered from: LDG-L1-11-004
The system SHALL read from the web configuration the tags `signon-form-login-page`, `signon-form-error-page`, `security-constraint`, `web-resource-collection`, `web-resource-name`, `url-pattern`, `auth-constraint` and `role-name`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1503.01
- **GIVEN** the legacy behaviour recorded as LDG-L1-11-004 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL read from the web configuration the tags `signon-form-login-page`, `signon-form-error-page`, `security-constraint`, `web-resource-collection`, `web-resource-name`, `url-pattern`, `auth-constraint` and `role-name`.

### Requirement: When constructed with a configuration URL, load the (LDG-L1-11-005)
ID: SWHJ9-R-1504
Recovered from: LDG-L1-11-005
The system SHALL, when constructed with a configuration URL, load the document and build the protected resources map. GIVEN the load fails WHEN protected resources are requested THEN the system SHALL fail with a null-pointer error because the root is null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1504.01
- **GIVEN** the load fails
- **WHEN** protected resources are requested
- **THEN** the system SHALL fail with a null-pointer error because the root is null

### Requirement: Return the normalized root element when parsing succeeds (LDG-L1-11-006)
ID: SWHJ9-R-0425
Recovered from: LDG-L1-11-006
The system SHALL return the normalized root element when parsing succeeds. GIVEN any exception during load WHEN loading THEN the system SHALL write a message to standard error and return null. GIVEN a parse exception THEN the system SHALL print `SignOnDAO ** Parsing error`, `, line <n>`, `, uri <id>` followed by `SignOnDAO error: <message>`. GIVEN any other exception THEN the system SHALL print `SignOnDAO error: <exception>`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0425.01
- **GIVEN** any exception during load
- **WHEN** loading
- **THEN** the system SHALL write a message to standard error and return null

### Requirement: Read signon-form-login-page and signon-form-error-page from the root, trimmed (LDG-L1-11-007)
ID: SWHJ9-R-2945
Recovered from: LDG-L1-11-007
The system SHALL read `signon-form-login-page` and `signon-form-error-page` from the root, trimmed, yielding an empty string when the tag is missing, has no text, or trims to empty. The system SHALL, for each security constraint, add each non-null, non-empty auth-constraint role name to that constraint's role list. The system SHALL, for each web resource collection whose name is not already in the map, store a protected resource with name, pattern and roles keyed by name. GIVEN a duplicate resource name THEN the system SHALL keep the first and write to standard error `*** Non Fatal errror: Protected Resource <name> defined more than once in screen definitions file`. The system SHALL share all roles of a constraint's auth-constraints with every resource in that constraint; roles are empty if there are none.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2945.01
- **GIVEN** a duplicate resource name
- **WHEN** the described situation occurs
- **THEN** the system SHALL keep the first and write to standard error `*** Non Fatal errror: Protected Resource <name> defined more than once in screen definitions file`. The system SHALL share all roles of a constraint's auth-constraints with every resource in that constraint; roles are empty if there are none

### Requirement: Return the attribute value of the matching child (LDG-L1-11-008)
ID: SWHJ9-R-1505
Recovered from: LDG-L1-11-008
The system SHALL return the attribute value of the matching child element when found, and an empty string otherwise.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1505.01
- **GIVEN** the legacy behaviour recorded as LDG-L1-11-008 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL return the attribute value of the matching child element when found, and an empty string otherwise.

### Requirement: Return the text of the child with the (LDG-L1-11-009)
ID: SWHJ9-R-1506
Recovered from: LDG-L1-11-009
The system SHALL return the text of the child with the matching name when its first child has a non-null value, and an empty string otherwise. GIVEN an empty matching element with no first child WHEN reading THEN the system SHALL fail with a null-pointer error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1506.01
- **GIVEN** an empty matching element with no first child
- **WHEN** reading
- **THEN** the system SHALL fail with a null-pointer error

### Requirement: Search all elements of the given tag name (LDG-L1-11-010)
ID: SWHJ9-R-0426
Recovered from: LDG-L1-11-010
The system SHALL search all elements of the given tag name for a child of the given sub-tag name whose first child has a non-null value, and return the first such value, or an empty string otherwise. GIVEN a matching child with no first child THEN the system SHALL fail with a null-pointer error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0426.01
- **GIVEN** a matching child with no first child
- **WHEN** the described situation occurs
- **THEN** the system SHALL fail with a null-pointer error

### Requirement: Return the first non-null value of the tag's (LDG-L1-11-011)
ID: SWHJ9-R-1507
Recovered from: LDG-L1-11-011
The system SHALL return the first non-null value of the tag's first child when present, and an empty string otherwise.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1507.01
- **GIVEN** the legacy behaviour recorded as LDG-L1-11-011 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL return the first non-null value of the tag's first child when present, and an empty string otherwise.

### Requirement: Create the customer with the facade's user id (LDG-L10-1-009)
ID: SWHJ9-R-2947
Recovered from: LDG-L10-1-009
The system SHALL, WHEN the action type is CREATE, create the customer with the facade's user id and then update the customer. The system SHALL, WHEN the action type is UPDATE, only update the customer and return null. The system SHALL, WHEN the action type is neither, do nothing and return null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2947.01
- **GIVEN** the legacy behaviour recorded as LDG-L10-1-009 applies
- **WHEN** the action type is CREATE, create the customer with the facade's user id and then update the customer. The system SHALL
- **THEN** The system SHALL, WHEN the action type is CREATE, create the customer with the facade's user id and then update the customer. The system SHALL, WHEN the action type is UPDATE, only update the customer and return null. The system SHALL, WHEN the action type is neither, do nothing and return null.

### Requirement: Return the customer held by the shopping client (LDG-L11-1-001)
ID: SWHJ9-R-2948
Recovered from: LDG-L11-1-001
The system SHALL return the customer held by the shopping client facade of the session's shopping controller when customer lookup succeeds. GIVEN a finder error or any other exception occurs while getting the customer, WHEN the lookup runs, THEN the system SHALL write the error to standard error with the prefix `PetstoreComponentManager finder error: ` (finder error) or `PetstoreComponentManager error: ` (other error) and SHALL return `null` to the caller. The system SHALL NOT set the user id on the facade during customer lookup.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2948.01
- **GIVEN** a finder error or any other exception occurs while getting the customer
- **WHEN** the lookup runs
- **THEN** the system SHALL write the error to standard error with the prefix `PetstoreComponentManager finder error: ` (finder error) or `PetstoreComponentManager error: ` (other error) and SHALL return `null` to the caller. The system SHALL NOT set the user id on the facade during customer lookup

### Requirement: On sign off, invalidate the current session, create (LDG-L13-1-002)
ID: SWHJ9-R-0427
Recovered from: LDG-L13-1-002
The system SHALL, on sign off, invalidate the current session, create a new session, store in it the locale saved from the old session, create and initialise a new component manager with the new session, and return a locale-change event carrying the preserved locale. GIVEN the old session has no locale WHEN signing off THEN the system SHALL store a null locale in the new session and return a locale-change event with a null locale, without validation.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0427.01
- **GIVEN** the old session has no locale
- **WHEN** signing off
- **THEN** the system SHALL store a null locale in the new session and return a locale-change event with a null locale, without validation

### Requirement: When the session holds no web controller, create (LDG-L13-1-003)
ID: SWHJ9-R-0428
Recovered from: LDG-L13-1-003
The system SHALL, when the session holds no web controller, create one from the configured class name, initialise it and store it in the session; otherwise it SHALL return the existing one. GIVEN a service locator failure while reading the class name or creating the web controller WHEN creating THEN the system SHALL fail with a runtime error with message `Cannot create bean of class WebController: ` followed by the exception text and SHALL NOT store the controller in the session. GIVEN any other exception during instantiation or initialisation of the web controller WHEN creating THEN the system SHALL fail with a runtime error with message `Cannot create bean of class WebController: ` followed by the exception text and SHALL NOT store the controller in the session.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0428.01
- **GIVEN** a service locator failure while reading the class name or creating the web controller
- **WHEN** creating
- **THEN** the system SHALL fail with a runtime error with message `Cannot create bean of class WebController: ` followed by the exception text and SHALL NOT store the controller in the session

### Requirement: When the session holds no EJB controller, create (LDG-L13-1-004)
ID: SWHJ9-R-0429
Recovered from: LDG-L13-1-004
The system SHALL, when the session holds no EJB controller, create a new one through its local home and return it without storing it in the session. GIVEN an EJB controller already exists in the session WHEN requested THEN the system SHALL return the existing one. GIVEN creation fails WHEN creating THEN the system SHALL fail with a general failure error carrying the exception message. GIVEN the service locator fails WHEN creating THEN the system SHALL fail with a general failure error carrying the exception message.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0429.01
- **GIVEN** an EJB controller already exists in the session
- **WHEN** requested
- **THEN** the system SHALL return the existing one

### Requirement: Obtain the session's EJB controller from the session's (LDG-L14-1-001)
ID: SWHJ9-R-1511
Recovered from: LDG-L14-1-001
The system SHALL, WHEN an event is handled for a user session, obtain the session's EJB controller from the session's component manager, process the event through it and return the resulting response, handling one event at a time. GIVEN processing raises an event exception, THEN the system SHALL pass that exception to the caller.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1511.01
- **GIVEN** processing raises an event exception
- **WHEN** an event is handled for a user session, obtain the session's EJB controller from the session's component manager, process the event through it and return the resulting response, handling one event at a time
- **THEN** the system SHALL pass that exception to the caller

### Requirement: Get the session's EJB controller and remove it (LDG-L14-1-002)
ID: SWHJ9-R-0430
Recovered from: LDG-L14-1-002
The system SHALL, WHEN the controller is destroyed for a session, get the session's EJB controller and remove it. GIVEN removal raises a remove exception, THEN the system SHALL ignore it and only write it to debug output. GIVEN the session has no component manager attribute, WHEN destroy is called (or an event is handled), THEN the system SHALL NOT check for the missing value, and a null pointer error SHALL propagate uncaught to the caller.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0430.01
- **GIVEN** removal raises a remove exception
- **WHEN** the controller is destroyed for a session, get the session's EJB controller and remove it
- **THEN** the system SHALL ignore it and only write it to debug output

### Requirement: Run sign-on processing WHEN a session attribute is (LDG-L15-1-001)
ID: SWHJ9-R-1512
Recovered from: LDG-L15-1-001
The system SHALL run sign-on processing WHEN a session attribute is added or replaced, its name is the signed-on-user attribute and its Boolean value is true; attributes with other names or a false value SHALL be ignored and removal SHALL do nothing. On sign-on the system SHALL build a sign-on event carrying the user name from the session, set the EJB action class name from the event mapping when a mapping exists for the event class, and have the session's web controller handle the event. GIVEN an EventException occurs while handling the event, THEN the system SHALL only print `SignOnNotifier Error handling event ` to stderr and continue processing. WHEN the customer attribute in the session is null after the event, THEN the system SHALL store the customer from the component manager in the session.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1512.01
- **GIVEN** an EventException occurs while handling the event
- **WHEN** a session attribute is added or replaced, its name is the signed-on-user attribute and its Boolean value is true; attributes with other names or a false value SHALL be ignored and removal SHALL do nothing. On sign-on the system SHALL build a sign-on event carrying the user name from the session, set the EJB action class name from the event mapping when a mapping exists for the event class, and have the session's web controller handle the event
- **THEN** the system SHALL only print `SignOnNotifier Error handling event ` to stderr and continue processing

### Requirement: Set the session locale from the preferred language (LDG-L15-1-002)
ID: SWHJ9-R-0431
Recovered from: LDG-L15-1-002
The system SHALL set the session locale from the preferred language of the customer profile on sign-on. GIVEN the customer or profile is null, THEN a NullPointerException SHALL propagate. GIVEN the signed-on attribute value is not a Boolean, or the component manager is absent from the session, THEN a ClassCastException or NullPointerException SHALL propagate with no check.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0431.01
- **GIVEN** the customer or profile is null
- **WHEN** the described situation occurs
- **THEN** a NullPointerException SHALL propagate

### Requirement: Return the event mapping WHEN event mappings exist (LDG-L15-1-003)
ID: SWHJ9-R-1513
Recovered from: LDG-L15-1-003
The system SHALL return the event mapping WHEN event mappings exist in the servlet context and contain the event class's fully qualified name; otherwise it SHALL return null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1513.01
- **GIVEN** the legacy behaviour recorded as LDG-L15-1-003 applies
- **WHEN** event mappings exist in the servlet context and contain the event class's fully qualified name; otherwise it SHALL return null
- **THEN** the system SHALL return the event mapping WHEN event mappings exist in the servlet context and contain the event class's fully qualified name; otherwise it SHALL return null.

### Requirement: Destroy the web controller for the session WHEN (LDG-L15-1-004)
ID: SWHJ9-R-1514
Recovered from: LDG-L15-1-004
The system SHALL destroy the web controller for the session WHEN a session is destroyed and a web controller exists; any exception SHALL be swallowed silently.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1514.01
- **GIVEN** the legacy behaviour recorded as LDG-L15-1-004 applies
- **WHEN** a session is destroyed and a web controller exists; any exception SHALL be swallowed silently
- **THEN** the system SHALL destroy the web controller for the session WHEN a session is destroyed and a web controller exists; any exception SHALL be swallowed silently.

### Requirement: Load URL mappings and event mappings from servlet (LDG-L15-1-005)
ID: SWHJ9-R-1515
Recovered from: LDG-L15-1-005
The system SHALL load URL mappings and event mappings from servlet context attributes on initialisation.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1515.01
- **GIVEN** the legacy behaviour recorded as LDG-L15-1-005 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL load URL mappings and event mappings from servlet context attributes on initialisation.

### Requirement: Return the URL mapping WHEN the loaded URL (LDG-L15-1-006)
ID: SWHJ9-R-1516
Recovered from: LDG-L15-1-006
The system SHALL return the URL mapping WHEN the loaded URL mappings contain the key; otherwise it SHALL return null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1516.01
- **GIVEN** the legacy behaviour recorded as LDG-L15-1-006 applies
- **WHEN** the loaded URL mappings contain the key; otherwise it SHALL return null
- **THEN** the system SHALL return the URL mapping WHEN the loaded URL mappings contain the key; otherwise it SHALL return null.

### Requirement: Return the event mapping WHEN the loaded event (LDG-L15-1-007)
ID: SWHJ9-R-1517
Recovered from: LDG-L15-1-007
The system SHALL return the event mapping WHEN the loaded event mappings contain the event class name; otherwise it SHALL return null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1517.01
- **GIVEN** the legacy behaviour recorded as LDG-L15-1-007 applies
- **WHEN** the loaded event mappings contain the event class name; otherwise it SHALL return null
- **THEN** the system SHALL return the event mapping WHEN the loaded event mappings contain the event class name; otherwise it SHALL return null.

### Requirement: Take the screen name as the part of (LDG-L15-1-008)
ID: SWHJ9-R-0432
Recovered from: LDG-L15-1-008
The system SHALL take the screen name as the part of the request URI after the last `/`; GIVEN a URI without `/`, THEN the whole URI SHALL be the screen name. WHEN no URL mapping is found for the screen name, or the mapping is not an action, THEN the system SHALL silently ignore the request: no action runs, no event is raised and no error is reported.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0432.01
- **GIVEN** a URI without `/`
- **WHEN** no URL mapping is found for the screen name, or the mapping is not an action
- **THEN** the whole URI SHALL be the screen name

### Requirement: The event SHALL NOT be handled and doEnd (LDG-L15-1-009)
ID: SWHJ9-R-0433
Recovered from: LDG-L15-1-009
WHEN an action exists for the URL, the system SHALL give the action the servlet context, call doStart, call perform, have the web controller handle the resulting event, and call doEnd with the response. HTMLActionException, EventException and ServletException from the action or controller SHALL propagate to the caller; a missing component manager SHALL cause a NullPointerException. GIVEN the action returns no event, THEN the event SHALL NOT be handled and doEnd SHALL be called with a null response.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0433.01
- **GIVEN** the action returns no event
- **WHEN** an action exists for the URL, the system SHALL give the action the servlet context, call doStart, call perform, have the web controller handle the resulting event, and call doEnd with the response. HTMLActionException, EventException and ServletException from the action or controller SHALL propagate to the caller; a missing component manager SHALL cause a NullPointerException
- **THEN** the event SHALL NOT be handled and doEnd SHALL be called with a null response

### Requirement: Load and instantiate the web action class WHEN (LDG-L15-1-010)
ID: SWHJ9-R-0434
Recovered from: LDG-L15-1-010
The system SHALL load and instantiate the web action class WHEN a URL mapping exists and is an action; otherwise it SHALL return null. GIVEN any exception (including a failed cast), THEN the system SHALL print `RequestProcessor caught loading action: ` followed by the exception text to stderr and return null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0434.01
- **GIVEN** any exception (including a failed cast)
- **WHEN** a URL mapping exists and is an action; otherwise it SHALL return null
- **THEN** the system SHALL print `RequestProcessor caught loading action: ` followed by the exception text to stderr and return null

### Requirement: Do nothing WHEN any attribute is removed from (LDG-L15-1-011)
ID: SWHJ9-R-1518
Recovered from: LDG-L15-1-011
The system SHALL do nothing WHEN any attribute is removed from a session; removal of the signed-on attribute SHALL trigger no sign-on processing.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1518.01
- **GIVEN** the legacy behaviour recorded as LDG-L15-1-011 applies
- **WHEN** any attribute is removed from a session; removal of the signed-on attribute SHALL trigger no sign-on processing
- **THEN** the system SHALL do nothing WHEN any attribute is removed from a session; removal of the signed-on attribute SHALL trigger no sign-on processing.

### Requirement: Look up the User local home at java:comp/env/ejb/User (LDG-L2-7-007)
ID: SWHJ9-R-1519
Recovered from: LDG-L2-7-007
The system SHALL, WHEN a sign-on instance is created, look up the User local home at `java:comp/env/ejb/User`. GIVEN the lookup fails THEN the system SHALL fail with an EJBException whose message is `SignOnEJB Got naming exception! ` followed by the naming exception message.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1519.01
- **GIVEN** the lookup fails
- **WHEN** a sign-on instance is created, look up the User local home at `java:comp/env/ejb/User`
- **THEN** the system SHALL fail with an EJBException whose message is `SignOnEJB Got naming exception! ` followed by the naming exception message

### Requirement: Return the result of matching the supplied password (LDG-L2-7-008)
ID: SWHJ9-R-0092
Recovered from: LDG-L2-7-008
The system SHALL, WHEN the user is found by user name, return the result of matching the supplied password against the user's password. GIVEN the user is not found THEN the system SHALL return `false`, not an error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0092.01
- **GIVEN** the user is not found
- **WHEN** the user is found by user name, return the result of matching the supplied password against the user's password
- **THEN** the system SHALL return `false`, not an error

### Requirement: Create a User with the given user name (LDG-L2-7-009)
ID: SWHJ9-R-2949
Recovered from: LDG-L2-7-009
The system SHALL, WHEN creating a user, create a User with the given user name and password. The system SHALL NOT validate user name or password, SHALL pass the password as-is without hashing, and SHALL leave duplicate or invalid input to the entity creation; GIVEN creation fails THEN the creation error propagates.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2949.01
- **GIVEN** creation fails
- **WHEN** creating a user, create a User with the given user name and password. The system SHALL NOT validate user name or password, SHALL pass the password as-is without hashing, and SHALL leave duplicate or invalid input to the entity creation;
- **THEN** the creation error propagates

### Requirement: Perform no action when the container sets the (LDG-L2-7-014)
ID: SWHJ9-R-1520
Recovered from: LDG-L2-7-014
The system SHALL perform no action when the container sets the session context, removes, activates or passivates the sign-on session bean.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1520.01
- **GIVEN** the legacy behaviour recorded as LDG-L2-7-014 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL perform no action when the container sets the session context, removes, activates or passivates the sign-on session bean.

### Requirement: Obtain the shared service locator when the component (LDG-L2-8-033)
ID: SWHJ9-R-0435
Recovered from: LDG-L2-8-033
The system SHALL obtain the shared service locator when the component manager is constructed, and SHALL hold null if its initialization failed.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0435.01
- **GIVEN** the legacy behaviour recorded as LDG-L2-8-033 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL obtain the shared service locator when the component manager is constructed, and SHALL hold null if its initialization failed.

### Requirement: Refresh the service locator and store the component (LDG-L2-8-034)
ID: SWHJ9-R-0436
Recovered from: LDG-L2-8-034
WHEN an HTTP session is created THEN the system SHALL refresh the service locator and store the component manager in the session.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0436.01
- **GIVEN** the legacy behaviour recorded as LDG-L2-8-034 applies
- **WHEN** an HTTP session is created
- **THEN** the system SHALL refresh the service locator and store the component manager in the session

### Requirement: Set the signed-on session attribute to true after (LDG-L3-7-015)
ID: SWHJ9-R-2950
Recovered from: LDG-L3-7-015
WHEN a POST creates a user successfully THEN the system SHALL set the signed-on session attribute to true after reading the original URL and redirect to that URL, without handling a null URL. WHEN user creation fails THEN it SHALL redirect to `user_creation_error.jsp`. The system SHALL log user name and password in clear text to stdout. The system SHALL read user name and password from request parameters without validating null or empty values. WHEN the sign-on EJB lookup fails THEN a ServletException SHALL propagate, as the lookup is outside the try block.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2950.01
- **GIVEN** the legacy behaviour recorded as LDG-L3-7-015 applies
- **WHEN** a POST creates a user successfully
- **THEN** the system SHALL set the signed-on session attribute to true after reading the original URL and redirect to that URL, without handling a null URL

### Requirement: Look up the SignOn EJB at java:comp/env/ejb/SignOn and (LDG-L3-7-016)
ID: SWHJ9-R-1521
Recovered from: LDG-L3-7-016
The system SHALL look up the SignOn EJB at `java:comp/env/ejb/SignOn` and create an instance. WHEN a CreateException or NamingException occurs THEN it SHALL throw a ServletException `Failed to Create SignOn EJB: caught ` plus the cause.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1521.01
- **GIVEN** the legacy behaviour recorded as LDG-L3-7-016 applies
- **WHEN** a CreateException or NamingException occurs
- **THEN** it SHALL throw a ServletException `Failed to Create SignOn EJB: caught ` plus the cause

### Requirement: Submit the sign-on form to the target j_signon_check (LDG-L3-8-001)
ID: SWHJ9-R-1522
Recovered from: LDG-L3-8-001
The system SHALL submit the sign-on form to the target `j_signon_check`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1522.01
- **GIVEN** the legacy behaviour recorded as LDG-L3-8-001 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL submit the sign-on form to the target `j_signon_check`.

### Requirement: Use request parameter j_username for the user name (LDG-L3-8-002)
ID: SWHJ9-R-1523
Recovered from: LDG-L3-8-002
The system SHALL use request parameter `j_username` for the user name, `j_remember_username` for remember-username, session keys `j_signon_username`, `j_signon`, `j_signon_original_url`, create-user constant `j_create_user`, and cookie name `bp_signon`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1523.01
- **GIVEN** the legacy behaviour recorded as LDG-L3-8-002 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL use request parameter `j_username` for the user name, `j_remember_username` for remember-username, session keys `j_signon_username`, `j_signon`, `j_signon_original_url`, create-user constant `j_create_user`, and cookie name `bp_signon`.

### Requirement: Load the error page, the sign-on page and (LDG-L3-8-003)
ID: SWHJ9-R-0437
Recovered from: LDG-L3-8-003
The system SHALL, WHEN the configuration resource `/WEB-INF/signon-config.xml` is present at filter initialisation, load the error page, the sign-on page and the protected resources from it. GIVEN the resource is absent THEN all three SHALL remain unset. GIVEN a malformed URL THEN the system SHALL log `SignonFilter: malformed URL exception: ` to standard error and continue initialisation; other exceptions SHALL NOT be caught.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0437.01
- **GIVEN** the resource is absent
- **WHEN** the configuration resource `/WEB-INF/signon-config.xml` is present at filter initialisation, load the error page, the sign-on page and the protected resources from it
- **THEN** all three SHALL remain unset

### Requirement: Release the filter configuration WHEN the filter is (LDG-L3-8-004)
ID: SWHJ9-R-1524
Recovered from: LDG-L3-8-004
The system SHALL release the filter configuration WHEN the filter is destroyed.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1524.01
- **GIVEN** the legacy behaviour recorded as LDG-L3-8-004 applies
- **WHEN** the filter is destroyed
- **THEN** the system SHALL release the filter configuration WHEN the filter is destroyed.

### Requirement: Handle a request whose path after the context (LDG-L3-8-005)
ID: SWHJ9-R-0438
Recovered from: LDG-L3-8-005
The system SHALL handle a request whose path after the context root equals `j_signon_check` as a sign-on validation and not pass it down the chain. The system SHALL read session attribute `j_signon` (false if absent) and, WHEN true, pass the request down the chain, otherwise continue to the protection check. GIVEN the user is not signed on WHEN the target URL matches a protected URL pattern THEN the system SHALL store the target URL in session attribute `j_signon_original_url` and forward to `/` plus the sign-on page; otherwise pass down the chain. GIVEN the request URI has no slash after the first character THEN the target SHALL be null, SHALL NOT be treated as a sign-on check or protected resource, and SHALL pass down the chain.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0438.01
- **GIVEN** the user is not signed on
- **WHEN** true, pass the request down the chain, otherwise continue to the protection check
- **THEN** the system SHALL store the target URL in session attribute `j_signon_original_url` and forward to `/` plus the sign-on page; otherwise pass down the chain

### Requirement: Read the user name from j_username and the (LDG-L3-8-006)
ID: SWHJ9-R-0439
Recovered from: LDG-L3-8-006
The system SHALL read the user name from `j_username` and the password from the password parameter on sign-on form submission. WHEN `j_remember_username` is present THEN the system SHALL add cookie `bp_signon` holding the user name lasting `2678400` seconds, before authentication, regardless of the authentication result and without checking its value. WHEN it is absent and the request has a `bp_signon` cookie THEN the system SHALL expire the cookie with max age `0`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0439.01
- **GIVEN** the legacy behaviour recorded as LDG-L3-8-006 applies
- **WHEN** `j_remember_username` is present
- **THEN** the system SHALL add cookie `bp_signon` holding the user name lasting `2678400` seconds, before authentication, regardless of the authentication result and without checking its value

### Requirement: Store the user name in session key j_signon_username (LDG-L3-8-007)
ID: SWHJ9-R-0440
Recovered from: LDG-L3-8-007
The system SHALL, WHEN authentication succeeds, store the user name in session key `j_signon_username`, set `j_signon` to true and redirect to the original URL stored in `j_signon_original_url` without a null check (null if none stored). GIVEN authentication returns false THEN the system SHALL redirect to the sign-on error page (possibly null if config is absent), with cookie changes already applied.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0440.01
- **GIVEN** authentication returns false
- **WHEN** authentication succeeds, store the user name in session key `j_signon_username`, set `j_signon` to true and redirect to the original URL stored in `j_signon_original_url` without a null check (null if none stored)
- **THEN** the system SHALL redirect to the sign-on error page (possibly null if config is absent), with cookie changes already applied

### Requirement: Obtain the sign-on service by creating it from (LDG-L3-8-008)
ID: SWHJ9-R-1525
Recovered from: LDG-L3-8-008
The system SHALL obtain the sign-on service by creating it from its lookup. GIVEN the service cannot be created or looked up THEN the system SHALL fail with a servlet exception with message `Failed to Create SignOn EJB: caught ` followed by the cause.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1525.01
- **GIVEN** the service cannot be created or looked up
- **WHEN** the described situation occurs
- **THEN** the system SHALL fail with a servlet exception with message `Failed to Create SignOn EJB: caught ` followed by the cause

### Requirement: Produce no customer event and return nothing GIVEN (LDG-L5-2-001)
ID: SWHJ9-R-0441
Recovered from: LDG-L5-2-001
The system SHALL produce no customer event and return nothing GIVEN the `action` request parameter is absent, WHEN the `action` value is neither `create` nor `update`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0441.01
- **GIVEN** the `action` request parameter is absent
- **WHEN** the `action` value is neither `create` nor `update`
- **THEN** the system SHALL produce no customer event and return nothing GIVEN the `action` request parameter is absent, WHEN the `action` value is neither `create` nor `update`.

### Requirement: Build a CREATE customer event from the contact (LDG-L5-2-002)
ID: SWHJ9-R-1526
Recovered from: LDG-L5-2-002
The system SHALL, WHEN `action` equals `create`, build a CREATE customer event from the contact info (fields suffixed `_a`), credit card and profile info and record the pending event type as create. The system SHALL, WHEN `action` equals `update`, build an UPDATE customer event from the contact info (suffix `_a`), credit card and profile info without recording the event type.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1526.01
- **GIVEN** the legacy behaviour recorded as LDG-L5-2-002 applies
- **WHEN** `action` equals `create`, build a CREATE customer event from the contact info (fields suffixed `_a`), credit card and profile info and record the pending event type as create. The system SHALL
- **THEN** The system SHALL, WHEN `action` equals `create`, build a CREATE customer event from the contact info (fields suffixed `_a`), credit card and profile info and record the pending event type as create. The system SHALL, WHEN `action` equals `update`, build an UPDATE customer event from the contact info (suffix `_a`), credit card and profile info without recording the event type.

### Requirement: GIVEN language or favorite_category is blank after trimming (LDG-L5-2-003)
ID: SWHJ9-R-1527
Recovered from: LDG-L5-2-003
The system SHALL, GIVEN `language` or `favorite_category` is blank after trimming, add `Language` / `Favorite Category` to a missing list that is never used or reported, and still build the profile without raising an error. The system SHALL set the my-list preference true when `mylist_on` is present and false when absent, and the banner preference true when `banners_on` is present and false when absent.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1527.01
- **GIVEN** `language` or `favorite_category` is blank after trimming, add `Language` / `Favorite Category` to a missing list that is never used or reported, and still build the profile without raising an error. The system SHALL set the my-list preference true when `mylist_on` is present and false when absent, and the banner preference true when `banners_on` is present and false when absent
- **WHEN** the described situation occurs
- **THEN** The system SHALL, GIVEN `language` or `favorite_category` is blank after trimming, add `Language` / `Favorite Category` to a missing list that is never used or reported, and still build the profile without raising an error. The system SHALL set the my-list preference true when `mylist_on` is present and false when absent, and the banner preference true when `banners_on` is present and false when absent.

### Requirement: Remove any existing signed-on marker from the session (LDG-L5-2-007)
ID: SWHJ9-R-0442
Recovered from: LDG-L5-2-007
The system SHALL, WHEN the pending event type is create, remove any existing signed-on marker from the session, set it to Boolean `true` (user signed on) and reset the event type to `-1`. The system SHALL, WHEN the event type is not create, leave the session untouched and still reset the event type to `-1`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0442.01
- **GIVEN** the legacy behaviour recorded as LDG-L5-2-007 applies
- **WHEN** the pending event type is create, remove any existing signed-on marker from the session, set it to Boolean `true` (user signed on) and reset the event type to `-1`. The system SHALL
- **THEN** The system SHALL, WHEN the pending event type is create, remove any existing signed-on marker from the session, set it to Boolean `true` (user signed on) and reset the event type to `-1`. The system SHALL, WHEN the event type is not create, leave the session untouched and still reset the event type to `-1`.

### Requirement: Hold the pending event type in an instance (LDG-L5-2-008)
ID: SWHJ9-R-2951
Recovered from: LDG-L5-2-008
The system SHALL, WHEN action is create, hold the pending event type in an instance field of the action, shared across requests.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2951.01
- **GIVEN** the legacy behaviour recorded as LDG-L5-2-008 applies
- **WHEN** action is create, hold the pending event type in an instance field of the action, shared across requests
- **THEN** The system SHALL, WHEN action is create, hold the pending event type in an instance field of the action, shared across requests.

### Requirement: Set the account status when an account is (LDG-L6-2-011)
ID: SWHJ9-R-2952
Recovered from: LDG-L6-2-011
The system SHALL set the account status when an account is created with status, contact info and credit card, and return null. The supplied contact info and credit card SHALL be linked only in the post-create step, not in the create step.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2952.01
- **GIVEN** the legacy behaviour recorded as LDG-L6-2-011 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL set the account status when an account is created with status, contact info and credit card, and return null. The supplied contact info and credit card SHALL be linked only in the post-create step, not in the create step.

### Requirement: On post-create with status only, set the status (LDG-L6-2-012)
ID: SWHJ9-R-0443
Recovered from: LDG-L6-2-012
The system SHALL, on post-create with status only, set the status, create a contact info and a credit card and link them to the account. GIVEN the lookup of the contact info or credit card fails (naming exception) WHEN the account is created THEN the system SHALL fail the creation with a create error (`ContactInfoEJB error: naming exception looking up contact info or credit card`).

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0443.01
- **GIVEN** the lookup of the contact info or credit card fails (naming exception)
- **WHEN** the account is created
- **THEN** the system SHALL fail the creation with a create error (`ContactInfoEJB error: naming exception looking up contact info or credit card`)

### Requirement: Link the supplied contact info and credit card (LDG-L6-2-013)
ID: SWHJ9-R-1528
Recovered from: LDG-L6-2-013
The system SHALL link the supplied contact info and credit card to the account on post-create.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1528.01
- **GIVEN** the legacy behaviour recorded as LDG-L6-2-013 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL link the supplied contact info and credit card to the account on post-create.

### Requirement: Clear the stored entity context (set to null) (LDG-L6-2-014)
ID: SWHJ9-R-1529
Recovered from: LDG-L6-2-014
The system SHALL clear the stored entity context (set to `null`) when the container removes it from the Account bean.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1529.01
- **GIVEN** the legacy behaviour recorded as LDG-L6-2-014 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL clear the stored entity context (set to `null`) when the container removes it from the Account bean.

### Requirement: Perform no extra action when the container removes (LDG-L6-2-015)
ID: SWHJ9-R-1530
Recovered from: LDG-L6-2-015
The system SHALL perform no extra action when the container removes, activates, passivates, stores or loads an Account bean, and removal SHALL never raise a remove error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1530.01
- **GIVEN** the legacy behaviour recorded as LDG-L6-2-015 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL perform no extra action when the container removes, activates, passivates, stores or loads an Account bean, and removal SHALL never raise a remove error.

### Requirement: Accept any account status value, including null, without (LDG-L6-2-017)
ID: SWHJ9-R-2953
Recovered from: LDG-L6-2-017
The system SHALL accept any account status value, including `null`, without validation.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2953.01
- **GIVEN** the legacy behaviour recorded as LDG-L6-2-017 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL accept any account status value, including `null`, without validation.

### Requirement: Set the user id and return null (LDG-L7-5-008)
ID: SWHJ9-R-0093
Recovered from: LDG-L7-5-008
The system SHALL, WHEN a customer is created, set the user id and return null.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0093.01
- **GIVEN** the legacy behaviour recorded as LDG-L7-5-008 applies
- **WHEN** a customer is created, set the user id and return null
- **THEN** The system SHALL, WHEN a customer is created, set the user id and return null.

### Requirement: After a customer is created, create an Account (LDG-L7-5-009)
ID: SWHJ9-R-0094
Recovered from: LDG-L7-5-009
The system SHALL, after a customer is created, create an Account with Active status and a Profile with default language, category, my-list and banner preferences, and link both to the customer. GIVEN a naming lookup fails, THEN the system SHALL fail creation with a create error with message `could not lookup ejb. Exception is ` followed by the exception.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0094.01
- **GIVEN** a naming lookup fails
- **WHEN** the flow is requested
- **THEN** the system SHALL fail creation with a create error with message `could not lookup ejb. Exception is ` followed by the exception

### Requirement: Do nothing when the customer entity context is (LDG-L7-5-015)
ID: SWHJ9-R-1531
Recovered from: LDG-L7-5-015
The system SHALL do nothing when the customer entity context is unset; the stored context reference is not cleared.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1531.01
- **GIVEN** the legacy behaviour recorded as LDG-L7-5-015 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL do nothing when the customer entity context is unset; the stored context reference is not cleared.

### Requirement: Do nothing extra when a Customer is removed (LDG-L7-5-016)
ID: SWHJ9-R-0095
Recovered from: LDG-L7-5-016
The system SHALL do nothing extra when a Customer is removed, SHALL NOT reject removal, and SHALL NOT remove the linked account and profile.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0095.01
- **GIVEN** the legacy behaviour recorded as LDG-L7-5-016 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL do nothing extra when a Customer is removed, SHALL NOT reject removal, and SHALL NOT remove the linked account and profile.

### Requirement: Do nothing when a Customer is activated (LDG-L7-5-017)
ID: SWHJ9-R-1532
Recovered from: LDG-L7-5-017
The system SHALL do nothing when a Customer is activated.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1532.01
- **GIVEN** the legacy behaviour recorded as LDG-L7-5-017 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL do nothing when a Customer is activated.

### Requirement: Do nothing when a Customer is passivated (LDG-L7-5-018)
ID: SWHJ9-R-1533
Recovered from: LDG-L7-5-018
The system SHALL do nothing when a Customer is passivated.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1533.01
- **GIVEN** the legacy behaviour recorded as LDG-L7-5-018 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL do nothing when a Customer is passivated.

### Requirement: Do nothing extra when a Customer is stored (LDG-L7-5-019)
ID: SWHJ9-R-1534
Recovered from: LDG-L7-5-019
The system SHALL do nothing extra when a Customer is stored; the container handles persistence.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1534.01
- **GIVEN** the legacy behaviour recorded as LDG-L7-5-019 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL do nothing extra when a Customer is stored; the container handles persistence.

### Requirement: Do nothing extra when a Customer is loaded (LDG-L7-5-020)
ID: SWHJ9-R-1535
Recovered from: LDG-L7-5-020
The system SHALL do nothing extra when a Customer is loaded; the container handles persistence.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1535.01
- **GIVEN** the legacy behaviour recorded as LDG-L7-5-020 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL do nothing extra when a Customer is loaded; the container handles persistence.

### Requirement: Fail with ShoppingClientFacade: failed to look up name (LDG-L8-1-007)
ID: SWHJ9-R-0444
Recovered from: LDG-L8-1-007
GIVEN the user id is not set WHEN the customer is requested THEN the system SHALL fail with `ShoppingClientFacade: failed to look up name of customer: userId is not set`. GIVEN a service locator failure during home lookup THEN the system SHALL fail with a message prefixed `ShoppingClientFacade: failed to look up name of customer: caught ` plus the cause. GIVEN a finder failure THEN the system SHALL propagate it unchanged. Otherwise the system SHALL find the customer by user id, cache it and return it.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0444.01
- **GIVEN** the user id is not set
- **WHEN** the customer is requested
- **THEN** the system SHALL fail with `ShoppingClientFacade: failed to look up name of customer: userId is not set`

### Requirement: Create a customer with the given user id (LDG-L8-1-008)
ID: SWHJ9-R-0445
Recovered from: LDG-L8-1-008
The system SHALL create a customer with the given user id and remember the user id only after successful creation. GIVEN creation fails THEN the system SHALL fail with `ShoppingClientFacade: failed to create customer: caught ` plus the cause. GIVEN lookup fails THEN the system SHALL fail with `ShoppingClientFacade: failed to look up name of customer: caught ` plus the cause.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0445.01
- **GIVEN** creation fails
- **WHEN** the described situation occurs
- **THEN** the system SHALL fail with `ShoppingClientFacade: failed to create customer: caught ` plus the cause

### Requirement: Read and write the facade user id directly (LDG-L8-1-014)
ID: SWHJ9-R-2954
Recovered from: LDG-L8-1-014
The system SHALL read and write the facade user id directly, with no validation.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2954.01
- **GIVEN** the legacy behaviour recorded as LDG-L8-1-014 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL read and write the facade user id directly, with no validation.

### Requirement: Reject account creation with a duplicate-account error in (LDG-L9-2-001)
ID: SWHJ9-R-1536
Recovered from: LDG-L9-2-001
The system SHALL reject account creation with a duplicate-account error in these cases: GIVEN the sign-on service lookup fails, THEN the error carries the lookup failure with the text `Failed to Create SignOn EJB: caught `; GIVEN creating the sign-on instance fails, THEN the error carries the create failure with the text `Failed to Create SignOn EJB: caught `; GIVEN creating the user fails, THEN the error message is `Bad UserName or password`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1536.01
- **GIVEN** the sign-on service lookup fails
- **WHEN** the described situation occurs
- **THEN** the error carries the lookup failure with the text `Failed to Create SignOn EJB: caught `;

### Requirement: Store the user name as the user id (LDG-L9-2-002)
ID: SWHJ9-R-2955
Recovered from: LDG-L9-2-002
The system SHALL, WHEN a user is created successfully, store the user name as the user id in the shopping client facade and return no response. The system SHALL NOT validate the user name or password in this step.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2955.01
- **GIVEN** the legacy behaviour recorded as LDG-L9-2-002 applies
- **WHEN** a user is created successfully, store the user name as the user id in the shopping client facade and return no response. The system SHALL NOT validate the user name or password in this step
- **THEN** The system SHALL, WHEN a user is created successfully, store the user name as the user id in the shopping client facade and return no response. The system SHALL NOT validate the user name or password in this step.

### Requirement: Copy family name, given name, telephone, email, address (LDG-L9-2-003)
ID: SWHJ9-R-0446
Recovered from: LDG-L9-2-003
The system SHALL, WHEN a customer is updated, copy family name, given name, telephone, email, address fields, credit card number, type and expiry, and profile preferences onto the customer, and set the session attribute `locale` from the preferred language. GIVEN the customer is not found, THEN the lookup failure is ignored and the update fails with a null-reference error. The system SHALL NOT validate the supplied contact, credit card or profile data.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0446.01
- **GIVEN** the customer is not found
- **WHEN** a customer is updated, copy family name, given name, telephone, email, address fields, credit card number, type and expiry, and profile preferences onto the customer, and set the session attribute `locale` from the preferred language
- **THEN** the lookup failure is ignored and the update fails with a null-reference error. The system SHALL NOT validate the supplied contact, credit card or profile data

### Requirement: On a sign-on event, store the event's user (LDG-L9-3-001)
ID: SWHJ9-R-1537
Recovered from: LDG-L9-3-001
The system SHALL, on a sign-on event, store the event's user name as the user id in the session's shopping client facade for later retrieval. GIVEN a customer profile is found for the user WHEN sign-on is handled THEN the system SHALL set the session locale from the profile's preferred language AND set the same locale on the shopping cart.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1537.01
- **GIVEN** a customer profile is found for the user
- **WHEN** sign-on is handled
- **THEN** the system SHALL set the session locale from the profile's preferred language AND set the same locale on the shopping cart

### Requirement: Ignore the error without logging or rethrowing, leave (LDG-L9-3-002)
ID: SWHJ9-R-2956
Recovered from: LDG-L9-3-002
GIVEN looking up the customer profile raises a not-found error WHEN sign-on is handled THEN the system SHALL ignore the error without logging or rethrowing, leave the session locale and cart locale unchanged, and return a null response. WHEN a sign-on event is handled THEN the system SHALL NOT check the user name or password, SHALL only record the user id and set the locale, and SHALL return a null response in every case including success. GIVEN the session has no shopping client facade WHEN sign-on is handled THEN the system SHALL fail with an unhandled null-pointer error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2956.01
- **GIVEN** looking up the customer profile raises a not-found error
- **WHEN** sign-on is handled
- **THEN** the system SHALL ignore the error without logging or rethrowing, leave the session locale and cart locale unchanged, and return a null response

### Requirement: The setup procedure SHALL create the realm group (SETUP-CUSTOMER-ACCOUNT-SIGNON-BUSINESS-RULE-0001)
ID: SWHJ9-R-2909
Recovered from: SETUP-CUSTOMER-ACCOUNT-SIGNON-BUSINESS-RULE-0001
The setup procedure SHALL create the realm group `default` and add two realm users to it: `jps_admin` and `supplier`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2909.01
- **GIVEN** the legacy behaviour recorded as SETUP-CUSTOMER-ACCOUNT-SIGNON-BUSINESS-RULE-0001 applies
- **WHEN** the described situation occurs
- **THEN** The setup procedure SHALL create the realm group `default` and add two realm users to it: `jps_admin` and `supplier`.

### Requirement: Show the screen duplicate_account (PS-CUSTOMER-BUSI-0001)
ID: SWHJ9-R-0447
Recovered from: PS-CUSTOMER-BUSI-0001
GIVEN an account already exists for the sign-on WHEN the failure is raised THEN the system SHALL show the screen `duplicate_account`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0447.01
- **GIVEN** an account already exists for the sign-on
- **WHEN** the failure is raised
- **THEN** the system SHALL show the screen `duplicate_account`

### Requirement: Show the sign-on form signon to unauthenticated users (PS-CUSTOMER-BUSI-0002)
ID: SWHJ9-R-2957
Recovered from: PS-CUSTOMER-BUSI-0002
The system SHALL show the sign-on form `signon` to unauthenticated users and `signon_error` when sign-on fails, and SHALL require sign-on for the resources `customer.screen`, `customer.do`, `enter_order_information.screen` and `signon_welcome.screen`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2957.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-BUSI-0002 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL show the sign-on form `signon` to unauthenticated users and `signon_error` when sign-on fails, and SHALL require sign-on for the resources `customer.screen`, `customer.do`, `enter_order_information.screen` and `signon_welcome.screen`.

### Requirement: WHEN sign-on is required the system SHALL show (PS-SIGNON-SEC-0002)
ID: SWHJ9-R-2958
Recovered from: PS-SIGNON-SEC-0002
WHEN sign-on is required the system SHALL show the sign-on form screen `signon.screen`, and WHEN sign-on fails it SHALL show `signon_error.screen`, titled `Sign On Error` in en_US.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2958.01
- **GIVEN** the legacy behaviour recorded as PS-SIGNON-SEC-0002 applies
- **WHEN** sign-on is required the system SHALL show the sign-on form screen `signon.screen`, and
- **THEN** WHEN sign-on is required the system SHALL show the sign-on form screen `signon.screen`, and WHEN sign-on fails it SHALL show `signon_error.screen`, titled `Sign On Error` in en_US.

### Requirement: End a customer session after 15 minutes (signon.session.timeoutMinutes=15) (CONF-SIGNON-REQ-0001)
ID: SWHJ9-R-0395
Recovered from: CONF-SIGNON-REQ-0001
The system SHALL end a customer session after `15` minutes (`signon.session.timeoutMinutes=15`) and SHALL remember the username in a cookie named `bp_signon`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0395.01
- **GIVEN** the legacy behaviour recorded as CONF-SIGNON-REQ-0001 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL end a customer session after `15` minutes (`signon.session.timeoutMinutes=15`) and SHALL remember the username in a cookie named `bp_signon`.

### Requirement: Screen: Provide a screen update_customer titled Update Account in (PS-CUSTOMER-SCRE-0001)
ID: SWHJ9-R-0448
Recovered from: PS-CUSTOMER-SCRE-0001
The system SHALL provide a screen `update_customer` titled `Update Account` in `en_US`, `顧客情報を更新` in `ja_JP` and `更新顾客信息` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: Screen contract
ID: SWHJ9-R-0448.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0001 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `update_customer` titled `Update Account` in `en_US`, `顧客情報を更新` in `ja_JP` and `更新顾客信息` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen: Provide a screen create_customer titled Create Customer in (PS-CUSTOMER-SCRE-0002)
ID: SWHJ9-R-0449
Recovered from: PS-CUSTOMER-SCRE-0002
The system SHALL provide a screen `create_customer` titled `Create Customer` in `en_US`, `Create Customer` in `ja_JP` and `创建用户` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: Screen contract
ID: SWHJ9-R-0449.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0002 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `create_customer` titled `Create Customer` in `en_US`, `Create Customer` in `ja_JP` and `创建用户` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen: Provide a screen customer titled Customer in en_US (PS-CUSTOMER-SCRE-0003)
ID: SWHJ9-R-0450
Recovered from: PS-CUSTOMER-SCRE-0003
The system SHALL provide a screen `customer` titled `Customer` in `en_US`, `顧客情報` in `ja_JP` and `顾客信息` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: Screen contract
ID: SWHJ9-R-0450.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0003 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `customer` titled `Customer` in `en_US`, `顧客情報` in `ja_JP` and `顾客信息` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen: Provide a screen signoff titled Sign Off in (PS-CUSTOMER-SCRE-0004)
ID: SWHJ9-R-0451
Recovered from: PS-CUSTOMER-SCRE-0004
The system SHALL provide a screen `signoff` titled `Sign Off` in `en_US`, `Sign Off` in `ja_JP` and `登出` in `zh_CN`, composed of banner, sidebar, body and footer.

#### Scenario: Screen contract
ID: SWHJ9-R-0451.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `signoff` titled `Sign Off` in `en_US`, `Sign Off` in `ja_JP` and `登出` in `zh_CN`, composed of banner, sidebar, body and footer.

### Requirement: Screen: Provide a screen signon_welcome titled Welcome in en_US (PS-CUSTOMER-SCRE-0005)
ID: SWHJ9-R-0452
Recovered from: PS-CUSTOMER-SCRE-0005
The system SHALL provide a screen `signon_welcome` titled `Welcome` in `en_US`, `Welcome` in `ja_JP` and `欢迎` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

#### Scenario: Screen contract
ID: SWHJ9-R-0452.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0005 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `signon_welcome` titled `Welcome` in `en_US`, `Welcome` in `ja_JP` and `欢迎` in `zh_CN`, composed of banner, sidebar, body and footer plus mylist.

### Requirement: Screen: Provide a screen signon titled Sign On in (PS-CUSTOMER-SCRE-0006)
ID: SWHJ9-R-0453
Recovered from: PS-CUSTOMER-SCRE-0006
The system SHALL provide a screen `signon` titled `Sign On` in `en_US`, `Sign On` in `ja_JP` and `登入` in `zh_CN`, composed of banner, sidebar, body and footer.

#### Scenario: Screen contract
ID: SWHJ9-R-0453.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0006 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `signon` titled `Sign On` in `en_US`, `Sign On` in `ja_JP` and `登入` in `zh_CN`, composed of banner, sidebar, body and footer.

### Requirement: Screen: Provide a screen duplicate_account titled Duplicate Account in (PS-CUSTOMER-SCRE-0007)
ID: SWHJ9-R-0454
Recovered from: PS-CUSTOMER-SCRE-0007
The system SHALL provide a screen `duplicate_account` titled `Duplicate Account` in `en_US`, `Duplicate Account` in `ja_JP` and `重复帐户` in `zh_CN`, composed of banner, sidebar, body and footer.

#### Scenario: Screen contract
ID: SWHJ9-R-0454.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0007 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `duplicate_account` titled `Duplicate Account` in `en_US`, `Duplicate Account` in `ja_JP` and `重复帐户` in `zh_CN`, composed of banner, sidebar, body and footer.

### Requirement: Screen: Provide a screen signon_create titled Create Sign On (PS-CUSTOMER-SCRE-0008)
ID: SWHJ9-R-0455
Recovered from: PS-CUSTOMER-SCRE-0008
The system SHALL provide a screen `signon_create` titled `Create Sign On` in `en_US`, `Create Sign On` in `ja_JP` and `登入：创建帐户` in `zh_CN`, composed of banner, sidebar, body and footer.

#### Scenario: Screen contract
ID: SWHJ9-R-0455.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0008 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `signon_create` titled `Create Sign On` in `en_US`, `Create Sign On` in `ja_JP` and `登入：创建帐户` in `zh_CN`, composed of banner, sidebar, body and footer.

### Requirement: Screen: Provide a screen signon_error titled Sign On Error (PS-CUSTOMER-SCRE-0009)
ID: SWHJ9-R-0456
Recovered from: PS-CUSTOMER-SCRE-0009
The system SHALL provide a screen `signon_error` titled `Sign On Error` in `en_US`, `Sign On Error` in `ja_JP` and `登入错误` in `zh_CN`, composed of banner, sidebar, body and footer.

#### Scenario: Screen contract
ID: SWHJ9-R-0456.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-SCRE-0009 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide a screen `signon_error` titled `Sign On Error` in `en_US`, `Sign On Error` in `ja_JP` and `登入错误` in `zh_CN`, composed of banner, sidebar, body and footer.

### Requirement: Process a sign-off event and show the screen (PS-CUSTOMER-WORK-0001)
ID: SWHJ9-R-0457
Recovered from: PS-CUSTOMER-WORK-0001
WHEN the request `signoff.do` is made THEN the system SHALL process a sign-off event and show the screen `signoff`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0457.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-WORK-0001 applies
- **WHEN** the request `signoff.do` is made
- **THEN** the system SHALL process a sign-off event and show the screen `signoff`

### Requirement: Process a create-user event and show the screen (PS-CUSTOMER-WORK-0002)
ID: SWHJ9-R-0458
Recovered from: PS-CUSTOMER-WORK-0002
WHEN the request `createuser.do` is made THEN the system SHALL process a create-user event and show the screen `create_customer`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0458.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-WORK-0002 applies
- **WHEN** the request `createuser.do` is made
- **THEN** the system SHALL process a create-user event and show the screen `create_customer`

### Requirement: Use a flow handler and, for the result (PS-CUSTOMER-WORK-0003)
ID: SWHJ9-R-0459
Recovered from: PS-CUSTOMER-WORK-0003
WHEN the request `createcustomer.do` completes THEN the system SHALL use a flow handler and, for the result `MAIN_SCREEN`, show the screen `main`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0459.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-WORK-0003 applies
- **WHEN** the request `createcustomer.do` completes
- **THEN** the system SHALL use a flow handler and, for the result `MAIN_SCREEN`, show the screen `main`

### Requirement: Process a customer event and show the screen (PS-CUSTOMER-WORK-0004)
ID: SWHJ9-R-0460
Recovered from: PS-CUSTOMER-WORK-0004
WHEN the request `customer.do` is made THEN the system SHALL process a customer event and show the screen `customer`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0460.01
- **GIVEN** the legacy behaviour recorded as PS-CUSTOMER-WORK-0004 applies
- **WHEN** the request `customer.do` is made
- **THEN** the system SHALL process a customer event and show the screen `customer`

### Requirement: Show ACCOUNT_CREATED, and WHEN it returns result 3 (WAF-ACC-WF-0001)
ID: SWHJ9-R-2959
Recovered from: WAF-ACC-WF-0001
GIVEN a request at `/validatenewaccount` WHEN the account handler returns result `1` or `2` THEN the system SHALL show `ACCOUNT_CREATED`, and WHEN it returns result `3` THEN it SHALL show `MISSING_FORM_DATA`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-2959.01
- **GIVEN** a request at `/validatenewaccount`
- **WHEN** the account handler returns result `1` or `2`
- **THEN** the system SHALL show `ACCOUNT_CREATED`, and

### Requirement: Run the account handler and show ACCOUNT_UPDATED, and (WAF-ACC-WF-0002)
ID: SWHJ9-R-0461
Recovered from: WAF-ACC-WF-0002
GIVEN a request at `/updateaccount` WHEN it is processed THEN the system SHALL run the account handler and show `ACCOUNT_UPDATED`, and SHALL show `MISSING_FORM_DATA` at `/missingformdata`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0461.01
- **GIVEN** a request at `/updateaccount`
- **WHEN** it is processed
- **THEN** the system SHALL run the account handler and show `ACCOUNT_UPDATED`, and SHALL show `MISSING_FORM_DATA` at `/missingformdata`

### Requirement: Show SIGN_IN_ERROR; GIVEN a duplicate account WHEN the (WAF-ERR-REQ-0001)
ID: SWHJ9-R-0462
Recovered from: WAF-ERR-REQ-0001
GIVEN a failed sign-in WHEN the sign-in exception is raised THEN the system SHALL show `SIGN_IN_ERROR`; GIVEN a duplicate account WHEN the duplicate-account exception is raised THEN it SHALL show `DUPLICATE_ACCOUNT`; GIVEN any general failure THEN it SHALL show `ERROR`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0462.01
- **GIVEN** a failed sign-in
- **WHEN** the sign-in exception is raised
- **THEN** the system SHALL show `SIGN_IN_ERROR`;

### Requirement: Show the screens CREATE_ACCOUNT, ACCOUNT_CREATED and ACCOUNT_UPDATED at (WAF-NAV-REQ-0003)
ID: SWHJ9-R-0463
Recovered from: WAF-NAV-REQ-0003
The system SHALL show the screens `CREATE_ACCOUNT`, `ACCOUNT_CREATED` and `ACCOUNT_UPDATED` at `/createnewaccount`, `/accountcreated` and `/accountedited` without requiring sign-in, and SHALL require sign-in for `EDIT_ACCOUNT` at `/editaccount`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0463.01
- **GIVEN** the legacy behaviour recorded as WAF-NAV-REQ-0003 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL show the screens `CREATE_ACCOUNT`, `ACCOUNT_CREATED` and `ACCOUNT_UPDATED` at `/createnewaccount`, `/accountcreated` and `/accountedited` without requiring sign-in, and SHALL require sign-in for `EDIT_ACCOUNT` at `/editaccount`.

### Requirement: Require sign-in at /signin and show the screen (WAF-NAV-REQ-0004)
ID: SWHJ9-R-0464
Recovered from: WAF-NAV-REQ-0004
The system SHALL require sign-in at `/signin` and show the screen `SIGN_IN_SUCCESS` once signed in.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0464.01
- **GIVEN** the legacy behaviour recorded as WAF-NAV-REQ-0004 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL require sign-in at `/signin` and show the screen `SIGN_IN_SUCCESS` once signed in.

### Requirement: Show the screen MAIN as the default screen (WAF-NAV-WF-0001)
ID: SWHJ9-R-0465
Recovered from: WAF-NAV-WF-0001
The system SHALL show the screen `MAIN` as the default screen, the screen `SIGN_IN` as the sign-in screen and the screen `SIGN_IN_ERROR` as the sign-in error screen.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0465.01
- **GIVEN** the legacy behaviour recorded as WAF-NAV-WF-0001 applies
- **WHEN** the flow is requested
- **THEN** the system SHALL show the screen `MAIN` as the default screen, the screen `SIGN_IN` as the sign-in screen and the screen `SIGN_IN_ERROR` as the sign-in error screen.

### Requirement: Screen: Provide the screen ACCOUNT_CREATED with the page title (WAF-SCR-SCREEN-0009)
ID: SWHJ9-R-0466
Recovered from: WAF-SCR-SCREEN-0009
The system SHALL provide the screen `ACCOUNT_CREATED` with the page title `Account Created`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0466.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0009 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `ACCOUNT_CREATED` with the page title `Account Created`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen: Provide the screen ACCOUNT_UPDATED with the page title (WAF-SCR-SCREEN-0010)
ID: SWHJ9-R-0467
Recovered from: WAF-SCR-SCREEN-0010
The system SHALL provide the screen `ACCOUNT_UPDATED` with the page title `Account Updated`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0467.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0010 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `ACCOUNT_UPDATED` with the page title `Account Updated`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen: Provide the screen CREATE_ACCOUNT with the page title (WAF-SCR-SCREEN-0011)
ID: SWHJ9-R-0468
Recovered from: WAF-SCR-SCREEN-0011
The system SHALL provide the screen `CREATE_ACCOUNT` with the page title `Create New Account`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0468.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0011 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `CREATE_ACCOUNT` with the page title `Create New Account`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen: Provide the screen EDIT_ACCOUNT with the page title (WAF-SCR-SCREEN-0012)
ID: SWHJ9-R-0469
Recovered from: WAF-SCR-SCREEN-0012
The system SHALL provide the screen `EDIT_ACCOUNT` with the page title `Edit Account`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0469.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0012 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `EDIT_ACCOUNT` with the page title `Edit Account`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen: Provide the screen DUPLICATE_ACCOUNT with the page title (WAF-SCR-SCREEN-0021)
ID: SWHJ9-R-0470
Recovered from: WAF-SCR-SCREEN-0021
The system SHALL provide the screen `DUPLICATE_ACCOUNT` with the page title `Duplicate Account Error`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0470.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0021 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `DUPLICATE_ACCOUNT` with the page title `Duplicate Account Error`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen: Provide the screen SIGN_IN with the page title (WAF-SCR-SCREEN-0022)
ID: SWHJ9-R-0471
Recovered from: WAF-SCR-SCREEN-0022
The system SHALL provide the screen `SIGN_IN` with the page title `Sign In`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0471.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0022 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `SIGN_IN` with the page title `Sign In`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen: Provide the screen SIGN_IN_SUCCESS with the page title (WAF-SCR-SCREEN-0023)
ID: SWHJ9-R-0472
Recovered from: WAF-SCR-SCREEN-0023
The system SHALL provide the screen `SIGN_IN_SUCCESS` with the page title `Welcome`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0472.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0023 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `SIGN_IN_SUCCESS` with the page title `Welcome`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen: Provide the screen SIGN_IN_ERROR with the page title (WAF-SCR-SCREEN-0024)
ID: SWHJ9-R-0473
Recovered from: WAF-SCR-SCREEN-0024
The system SHALL provide the screen `SIGN_IN_ERROR` with the page title `Sign In`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0473.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0024 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `SIGN_IN_ERROR` with the page title `Sign In`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Screen: Provide the screen SIGN_OUT with the page title (WAF-SCR-SCREEN-0025)
ID: SWHJ9-R-0474
Recovered from: WAF-SCR-SCREEN-0025
The system SHALL provide the screen `SIGN_OUT` with the page title `Sign Off`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

#### Scenario: Screen contract
ID: SWHJ9-R-0474.01
- **GIVEN** the legacy behaviour recorded as WAF-SCR-SCREEN-0025 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL provide the screen `SIGN_OUT` with the page title `Sign Off`, composed from the template parts banner, top index, body, footer and a developer annotation panel.

### Requirement: Run a sign-out handler and show the screen (WAF-SGN-WF-0001)
ID: SWHJ9-R-0475
Recovered from: WAF-SGN-WF-0001
GIVEN a sign-out request at `/signout` WHEN it is processed THEN the system SHALL run a sign-out handler and show the screen `SIGN_OUT`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0475.01
- **GIVEN** a sign-out request at `/signout`
- **WHEN** it is processed
- **THEN** the system SHALL run a sign-out handler and show the screen `SIGN_OUT`

### Requirement: Show SIGN_IN_SUCCESS, and WHEN it returns result 2 (WAF-SGN-WF-0002)
ID: SWHJ9-R-0476
Recovered from: WAF-SGN-WF-0002
GIVEN a request at `/verifysignin` WHEN the sign-in handler returns result `1` THEN the system SHALL show `SIGN_IN_SUCCESS`, and WHEN it returns result `2` THEN it SHALL show `SIGN_IN_ERROR`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0476.01
- **GIVEN** a request at `/verifysignin`
- **WHEN** the sign-in handler returns result `1`
- **THEN** the system SHALL show `SIGN_IN_SUCCESS`, and

### Requirement: Store an account keyed by account_id (max 40) (DDL-DM-ENT-0006)
ID: SWHJ9-R-0006
Recovered from: DDL-DM-ENT-0006
The system SHALL store an account keyed by `account_id` (max 40) with `status` (max 20), `contact_id` and `card_id` all required, referencing `contact_info` and `credit_card` respectively.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0006.01
- **GIVEN** the legacy behaviour recorded as DDL-DM-ENT-0006 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL store an account keyed by `account_id` (max 40) with `status` (max 20), `contact_id` and `card_id` all required, referencing `contact_info` and `credit_card` respectively.

### Requirement: Store a customer keyed by user_id (max 50) (DDL-DM-ENT-0007)
ID: SWHJ9-R-0007
Recovered from: DDL-DM-ENT-0007
The system SHALL store a customer keyed by `user_id` (max 50), requiring `account_id` and `profile_id`, with `user_id` referencing `signon_user` (`username`), `account_id` referencing `account` and `profile_id` referencing `profile`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0007.01
- **GIVEN** the legacy behaviour recorded as DDL-DM-ENT-0007 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL store a customer keyed by `user_id` (max 50), requiring `account_id` and `profile_id`, with `user_id` referencing `signon_user` (`username`), `account_id` referencing `account` and `profile_id` referencing `profile`.

### Requirement: Store each sign-on user with a unique mandatory (DDL3-SIGNON-0001)
ID: SWHJ9-R-0072
Recovered from: DDL3-SIGNON-0001
The system SHALL store each sign-on user with a unique mandatory `username` of at most 50 characters and a mandatory `password` of at most 50 characters.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0072.01
- **GIVEN** the legacy behaviour recorded as DDL3-SIGNON-0001 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL store each sign-on user with a unique mandatory `username` of at most 50 characters and a mandatory `password` of at most 50 characters.

### Requirement: Store each user profile with a unique mandatory (DDL3-PROFILE-0001)
ID: SWHJ9-R-0013
Recovered from: DDL3-PROFILE-0001
The system SHALL store each user profile with a unique mandatory `profile_id` (at most 40 characters), a mandatory `preferred_language` (at most 10 characters), an optional `favorite_category` (at most 10 characters), and mandatory numeric `my_list_preference` and `banner_preference` flags.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0013.01
- **GIVEN** the legacy behaviour recorded as DDL3-PROFILE-0001 applies
- **WHEN** a record of this entity is stored
- **THEN** the system SHALL store each user profile with a unique mandatory `profile_id` (at most 40 characters), a mandatory `preferred_language` (at most 10 characters), an optional `favorite_category` (at most 10 characters), and mandatory numeric `my_list_preference` and `banner_preference` flags.

