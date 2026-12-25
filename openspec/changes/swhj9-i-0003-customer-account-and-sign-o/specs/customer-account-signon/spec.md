## ADDED Requirements

### Requirement: Admin session timeout [SWHJ9-R-1449]
ID: SWHJ9-R-1449
Recovered from: LDG-L0-6-008
The system SHALL end an administrator session after `54` minutes.

#### Scenario: Session ends after 54 minutes
ID: SWHJ9-R-1449.02
- **GIVEN** an administrator is signed in
- **WHEN** 54 minutes have passed
- **THEN** the administrator session has ended and further requests need a new sign-in

### Requirement: Administrator pages require encrypted requests [SWHJ9-R-2936]
ID: SWHJ9-R-2936
Recovered from: LDG-L0-6-009
The system SHALL accept requests to the administrator pages, including the login form and the administrator request processing page, only over an encrypted connection. A request made over a plain connection SHALL be redirected to the secure address or refused. A user MUST hold the role `administrator` to use the administrator request processing page.

#### Scenario: Plain request is redirected or refused
ID: SWHJ9-R-2936.02
- **GIVEN** a visitor using an unencrypted connection
- **WHEN** the visitor requests the administrator login form
- **THEN** the request is redirected to the secure address or refused

#### Scenario: Encrypted request by an administrator
ID: SWHJ9-R-2936.03
- **GIVEN** an administrator on an encrypted connection
- **WHEN** the administrator requests the administrator request processing page
- **THEN** the page is served

#### Scenario: Encrypted request by a non-administrator
ID: SWHJ9-R-2936.04
- **GIVEN** a signed-in user without the role administrator on an encrypted connection
- **WHEN** the user requests the administrator request processing page
- **THEN** the request is refused

### Requirement: Login form and failure page when authentication is required [SWHJ9-R-0082]
ID: SWHJ9-R-0082
Recovered from: LDG-L0-6-010
The system SHALL, when authentication is required, show the login page with a login form, and SHALL show the login-failure page when authentication fails.

#### Scenario: Login page shown
ID: SWHJ9-R-0082.02
- **GIVEN** a user who is not signed in
- **WHEN** the user requests a page that requires authentication
- **THEN** the login page with the login form is shown

#### Scenario: Failure page shown
ID: SWHJ9-R-0082.03
- **GIVEN** the login form is shown
- **WHEN** the user submits credentials that are not accepted
- **THEN** the login-failure page is shown

### Requirement: Administrator role [SWHJ9-R-0083]
ID: SWHJ9-R-0083
Recovered from: LDG-L0-6-011
The system SHALL recognise a role called `administrator` that can be given to users, and SHALL allow only users with that role to use the pages reserved for administrators.

#### Scenario: Administrator uses reserved page
ID: SWHJ9-R-0083.02
- **GIVEN** a signed-in user with the role `administrator`
- **WHEN** the user opens a page reserved for administrators
- **THEN** the page is shown

#### Scenario: Other user refused
ID: SWHJ9-R-0083.03
- **GIVEN** a signed-in user without the role `administrator`
- **WHEN** the user opens a page reserved for administrators
- **THEN** access is refused

### Requirement: Show the login error page [SWHJ9-R-0417]
ID: SWHJ9-R-0417
Recovered from: LDG-L0-6-014
The system SHALL, when login fails, show the heading `Login Error`, the message `You could not be authenticated with the information provided.`, the message `Please check your Username and Password.`, and a link `Return to Sign in Page` that leads back to the administrator sign-in entry page.

#### Scenario: Failure texts
ID: SWHJ9-R-0417.02
- **GIVEN** a user submits wrong credentials
- **WHEN** the login fails
- **THEN** the heading `Login Error` and both messages are shown

#### Scenario: Return link
ID: SWHJ9-R-0417.03
- **GIVEN** the login error page is shown
- **WHEN** the user follows `Return to Sign in Page`
- **THEN** the administrator sign-in entry page is requested

### Requirement: Show an empty admin login page [SWHJ9-R-0420]
ID: SWHJ9-R-0420
Recovered from: LDG-L0-7-001
The system SHALL show the admin login page titled `Admin Login Page` with the heading `Please sign into Java Pet Store Admin Module`. It SHALL offer a text field labelled `User ID:` of width 15 and a password field labelled `Password:` of width 15, both empty. It SHALL NOT pre-fill any user name or password. It SHALL offer an image submit button.

#### Scenario: Fields empty
ID: SWHJ9-R-0420.02
- **GIVEN** the admin login page is requested
- **WHEN** it is shown
- **THEN** the User ID field and the Password field are both empty

#### Scenario: Texts
ID: SWHJ9-R-0420.03
- **GIVEN** the admin login page is requested
- **WHEN** it is shown
- **THEN** the title `Admin Login Page`, the heading and both labels are shown

#### Scenario: Submit
ID: SWHJ9-R-0420.04
- **GIVEN** both fields are filled
- **WHEN** the user presses the image button
- **THEN** the credentials are submitted for sign-in

### Requirement: Post login credentials to the login check [SWHJ9-R-2908]
ID: SWHJ9-R-2908
Recovered from: LDG-L0-7-002
The login page SHALL submit the entered credentials with the POST method to the container's form-based login check. The login page SHALL be the form-based login form.

#### Scenario: Credentials posted
ID: SWHJ9-R-2908.02
- **GIVEN** the login page is shown
- **WHEN** the user submits credentials
- **THEN** they are sent with POST to the login check and not placed in the address

### Requirement: Logout page ends the session and shows the start page [SWHJ9-R-2939]
ID: SWHJ9-R-2939
Recovered from: LDG-L0-7-003
WHEN anyone requests the logout page, the system SHALL end the current session without a login check and without a redirect, and SHALL show the content of the application's start page.

#### Scenario: Signed-in user logs out
ID: SWHJ9-R-2939.02
- **GIVEN** a signed-in user
- **WHEN** the user requests the logout page
- **THEN** the session ends and the start page content is shown on the same response

#### Scenario: Visitor without session
ID: SWHJ9-R-2939.03
- **GIVEN** a requester with no signed-in session
- **WHEN** the requester requests the logout page
- **THEN** no login is asked and the start page content is shown

### Requirement: Admin module path, role and asynchronous sender security [SWHJ9-R-2940]
ID: SWHJ9-R-2940
Recovered from: LDG-L0-7-008
The system SHALL serve the administrator module under the path `admin` and SHALL give the user `jps_admin` the role `administrator`. The asynchronous sender SHALL accept only callers that authenticate with user name and password in the realm `default`. It SHALL support transport integrity, confidentiality, trust in the target and trust in the client, and SHALL support propagation of the caller identity.

#### Scenario: Admin module path
ID: SWHJ9-R-2940.02
- **GIVEN** the running system
- **WHEN** a visitor requests the path `admin`
- **THEN** the administrator module answers

#### Scenario: Admin user holds the role
ID: SWHJ9-R-2940.03
- **GIVEN** the user `jps_admin` has signed in
- **WHEN** the user opens a page reserved for the role administrator
- **THEN** the page is served

#### Scenario: Sender without credentials
ID: SWHJ9-R-2940.04
- **GIVEN** a caller without a user name and password
- **WHEN** the caller uses the asynchronous sender
- **THEN** the call is refused

#### Scenario: Sender with credentials
ID: SWHJ9-R-2940.05
- **GIVEN** a caller authenticated with user name and password in realm `default`
- **WHEN** the caller uses the asynchronous sender
- **THEN** the call is accepted and the caller identity is carried on

### Requirement: Secure all message-driven components alike [SWHJ9-R-2910]
ID: SWHJ9-R-2910
Recovered from: LDG-L0-13-011
All seven message-driven components, including the mailer component, SHALL require authentication with user name and password in the user realm `default`. They SHALL support transport integrity, confidentiality, trust in the target and trust in the client, and SHALL support propagation of the caller identity.

#### Scenario: Authentication required
ID: SWHJ9-R-2910.02
- **GIVEN** a caller without credentials
- **WHEN** it sends a message to any of the seven components
- **THEN** the message is refused

#### Scenario: Authenticated caller accepted
ID: SWHJ9-R-2910.03
- **GIVEN** a caller with valid credentials in realm `default`
- **WHEN** it sends a message
- **THEN** the message is accepted

#### Scenario: Same settings for the mailer component
ID: SWHJ9-R-2910.04
- **GIVEN** the mailer component
- **WHEN** its security settings are inspected
- **THEN** they equal those of the other six

### Requirement: Connect to the message queue as a default identity [SWHJ9-R-2911]
ID: SWHJ9-R-2911
Recovered from: LDG-L0-13-012
WHEN a message-driven component, including the completed-order mail component, connects to the message queue, it SHALL use the default identity `j2ee`.

#### Scenario: Default identity used
ID: SWHJ9-R-2911.02
- **GIVEN** a message-driven component needs the queue
- **WHEN** it connects
- **THEN** the connection is made as `j2ee`

### Requirement: Never show the password of a new user in text form [SWHJ9-R-0074]
ID: SWHJ9-R-0074
Recovered from: LDG-L0-16-013
Wherever the system writes out a create-user event as text (for example into a log), it SHALL show the user name and SHALL either leave the password out or show it masked. It SHALL NOT show the password in clear text.

#### Scenario: Password omitted or masked
ID: SWHJ9-R-0074.02
- **GIVEN** a create-user event for user name `alice` and password `s3cret`
- **WHEN** the event is written out as text
- **THEN** the text contains `alice` and does not contain `s3cret`

#### Scenario: User name still visible
ID: SWHJ9-R-0074.03
- **GIVEN** a create-user event for user name `bob`
- **WHEN** the event is written out as text
- **THEN** the text identifies the user as `bob`

### Requirement: Validate user name and password on account creation [SWHJ9-R-2903]
ID: SWHJ9-R-2903
Recovered from: LDG-L0-16-022
WHEN a user creates an account, the system SHALL reject an empty user name and a password that does not meet the agreed password rules. The system SHALL NEVER return or store the password in readable form.

#### Scenario: Empty user name
ID: SWHJ9-R-2903.02
- **GIVEN** the user name is empty
- **WHEN** an account is created
- **THEN** the request is rejected

#### Scenario: Weak password
ID: SWHJ9-R-2903.03
- **GIVEN** the password does not meet the agreed password rules
- **WHEN** an account is created
- **THEN** the request is rejected and nothing is saved

#### Scenario: Password never readable
ID: SWHJ9-R-2903.04
- **GIVEN** an account was created
- **WHEN** any data is read back
- **THEN** the password is not present in readable form

### Requirement: Duplicate-account error carries its message [SWHJ9-R-0396]
ID: SWHJ9-R-0396
Recovered from: LDG-L0-17-010
The system SHALL, when it reports a duplicate-account error, carry the message it was given with that error, so the caller can read it. Creating the error SHALL NOT by itself report anything to the user.

#### Scenario: Message carried
ID: SWHJ9-R-0396.02
- **GIVEN** a duplicate-account error with the message `User exists`
- **WHEN** the error is read
- **THEN** its message is `User exists`

#### Scenario: Nothing reported by creation alone
ID: SWHJ9-R-0396.03
- **GIVEN** a duplicate-account error is built
- **WHEN** it has not been raised for a request
- **THEN** nothing is shown to any user

### Requirement: Duplicate-account error shows only its own message [SWHJ9-R-0397]
ID: SWHJ9-R-0397
Recovered from: LDG-L0-17-012
WHEN the message of a duplicate-account error is requested THEN the system SHALL return exactly the message that was given with that error, and SHALL NOT add or substitute any default text.

#### Scenario: Given message returned
ID: SWHJ9-R-0397.02
- **GIVEN** a duplicate-account error with the message `Account exists for bob`
- **WHEN** its message is requested
- **THEN** the result is exactly `Account exists for bob`

#### Scenario: No default text
ID: SWHJ9-R-0397.03
- **GIVEN** a duplicate-account error with an empty message
- **WHEN** its message is requested
- **THEN** the result is empty and no default wording is added

### Requirement: Where to go after creating an account [SWHJ9-R-1401]
ID: SWHJ9-R-1401
Recovered from: LDG-L0-18-005
The system SHALL, after an account is created, go to the main screen WHEN the originally requested address is the customer page or WHEN no originally requested address is stored. WHEN another address is stored THEN the system SHALL go to that address.

#### Scenario: Customer page requested
ID: SWHJ9-R-1401.02
- **GIVEN** The stored original address is the customer page
- **WHEN** Account creation completes
- **THEN** The main screen is shown

#### Scenario: Other address stored
ID: SWHJ9-R-1401.03
- **GIVEN** Another original address is stored
- **WHEN** Account creation completes
- **THEN** The user goes to that address

#### Scenario: Nothing stored
ID: SWHJ9-R-1401.04
- **GIVEN** No original address is stored
- **WHEN** Account creation completes
- **THEN** The main screen is shown

### Requirement: Apply character encoding before the sign-on check [SWHJ9-R-0401]
ID: SWHJ9-R-0401
Recovered from: LDG-L0-22-011
The system SHALL apply the character encoding of the request to every request before it checks whether the user must sign in, so that text sent by the user (for example a user name with non-ASCII characters) is read correctly by the sign-on check.

#### Scenario: Non-ASCII user name
ID: SWHJ9-R-0401.02
- **GIVEN** a user whose user name has Japanese characters
- **WHEN** the user submits the sign-on form
- **THEN** the user name is read correctly and the sign-on check uses it as typed

#### Scenario: Check applies to every request
ID: SWHJ9-R-0401.03
- **GIVEN** a user who is not signed in
- **WHEN** the user requests any page that is protected
- **THEN** the sign-on check is applied to that request

### Requirement: Expire sessions after 15 minutes (LDG-L0-22-020)
ID: SWHJ9-R-0076
Recovered from: LDG-L0-22-020
The system SHALL expire sessions after `15` minutes.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0076.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-22-020 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL expire sessions after `15` minutes.

### Requirement: Show the account information form [SWHJ9-R-1410]
ID: SWHJ9-R-1410
Recovered from: LDG-L0-24-004
The system SHALL show a form titled `Your Account Information`, submitted by POST to create the customer information. The form SHALL show a section `Contact Information` with `First Name` (max 30, default `Duke`), `Last Name` (max 30, default `BluesPrints`), `Street Address` (max 70, default `1234 Moon Way`), a second address line (max 70, no default), `City` (max 70, default `Sunville`), a `State/Province` select offering `California`, `New York`, `Texas`, and `Postal Code` (max 12, default `10001`).

#### Scenario: Defaults are prefilled
ID: SWHJ9-R-1410.02
- **GIVEN** a visitor opens the account information form
- **WHEN** the form is shown
- **THEN** First Name shows Duke, Last Name shows BluesPrints, Street Address shows 1234 Moon Way, City shows Sunville, Postal Code shows 10001 and the second address line is empty

#### Scenario: State choices
ID: SWHJ9-R-1410.03
- **GIVEN** the form is shown
- **WHEN** the visitor opens the State/Province select
- **THEN** it offers exactly California, New York and Texas

#### Scenario: Length limits
ID: SWHJ9-R-1410.04
- **GIVEN** the form is shown
- **WHEN** the visitor types 31 characters into First Name
- **THEN** only 30 characters are accepted

### Requirement: Show country, contact and card fields with one card name [SWHJ9-R-1411]
ID: SWHJ9-R-1411
Recovered from: LDG-L0-24-005
The system SHALL offer a `Country` select with `United States` (stored as `USA`), `Canada`, `Japan`, `China`. It SHALL show `Telephone Number` (default `408-555-5555`) and `E-Mail` (default `aaa@bbb.ccc`), both max 70. Under `Credit Card Information` it SHALL show `Credit Card Number` (max 30, default `0100-001-0001`) and a `Card Type` select with `Java(TM) Card`, `Duke Express`, `Meow Card`. The card type option SHALL show and submit the same name, `Meow Card`.

#### Scenario: Country choices
ID: SWHJ9-R-1411.02
- **GIVEN** the form is shown
- **WHEN** the visitor opens the Country select
- **THEN** it offers United States, Canada, Japan and China

#### Scenario: Contact defaults
ID: SWHJ9-R-1411.03
- **GIVEN** the form is shown
- **WHEN** the visitor looks at the telephone and e-mail fields
- **THEN** they show 408-555-5555 and aaa@bbb.ccc

#### Scenario: Meow Card is submitted under its shown name
ID: SWHJ9-R-1411.04
- **GIVEN** the visitor selects Meow Card as card type
- **WHEN** the form is submitted
- **THEN** the stored card type is Meow Card

#### Scenario: Card defaults
ID: SWHJ9-R-1411.05
- **GIVEN** the form is shown
- **WHEN** the visitor looks at the card number
- **THEN** it shows 0100-001-0001

### Requirement: Show expiry date choices on the card form [SWHJ9-R-2904]
ID: SWHJ9-R-2904
Recovered from: LDG-L0-24-006
The system SHALL show `Expiry Date` with a month choice `01` to `12` and a year choice that starts at the current year and covers at least the next ten years. The form SHALL perform no client-side validation on submit and mark no fields required. The telephone and email inputs SHALL be 12 characters wide.

#### Scenario: Year list is current
ID: SWHJ9-R-2904.02
- **GIVEN** the current year is shown by the system clock
- **WHEN** the form is shown
- **THEN** the first year option is the current year and the list covers at least the next ten years

#### Scenario: Month list
ID: SWHJ9-R-2904.03
- **GIVEN** the form is shown
- **WHEN** the month choice is opened
- **THEN** it offers `01` to `12`

#### Scenario: No client-side checks
ID: SWHJ9-R-2904.04
- **GIVEN** fields are empty
- **WHEN** the form is submitted
- **THEN** the page does not block submission and marks no field required

### Requirement: Screen: Show Profile Information with I want MyPetStore to (LDG-L0-24-007)
ID: SWHJ9-R-1412
Recovered from: LDG-L0-24-007
The system SHALL show `Profile Information` with `I want MyPetStore to be in` select: `English` (`en_US`, default), `Japanese` (`ja_JP`), `Chinese` (`zh_CN`); `My favorite category is` select: `Birds` (default), `Cats`, `Dogs`, `Fish`, `Reptiles`; two unchecked checkboxes: `Yes, I want to enable the MyList feature.` with `MyList makes your favorite items and categories more prominent as you shop.`, and `Yes, I want to enable the pet tips banners.` with `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`; and a `Submit` button.

#### Scenario: Screen contract
ID: SWHJ9-R-1412.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-24-007 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show `Profile Information` with `I want MyPetStore to be in` select: `English` (`en_US`, default), `Japanese` (`ja_JP`), `Chinese` (`zh_CN`); `My favorite category is` select: `Birds` (default), `Cats`, `Dogs`, `Fish`, `Reptiles`; two unchecked checkboxes: `Yes, I want to enable the MyList feature.` with `MyList makes your favorite items and categories more prominent as you shop.`, and `Yes, I want to enable the pet tips banners.` with `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`; and a `Submit` button.

### Requirement: Show the account page with a masked card number [SWHJ9-R-2913]
ID: SWHJ9-R-2913
Recovered from: LDG-L0-25-001
The system SHALL show the page titled `Your Account Information` with a read-only `Contact Information` section holding `First Name`, `Last Name`, `Street Address` (two lines), `City`, `State/Province`, `Postal Code`, `Country`, `Telephone Number` and `E-Mail` from the customer's contact info. It SHALL show a `Credit Card Information` section with `Card Type`, `Card Number` and `Card Expiry Date` as month / year. The card number SHALL be shown masked with only the last four digits visible.

#### Scenario: Contact section
ID: SWHJ9-R-2913.02
- **GIVEN** a customer with contact info
- **WHEN** the account page is shown
- **THEN** each labelled value of the contact info is shown read-only

#### Scenario: Masked card number
ID: SWHJ9-R-2913.03
- **GIVEN** the stored card number is `1234567890123456`
- **WHEN** the account page is shown
- **THEN** only the last four digits `3456` are visible and the earlier digits are hidden

#### Scenario: Expiry shown
ID: SWHJ9-R-2913.04
- **GIVEN** expiry month 05 and year 2030
- **WHEN** the account page is shown
- **THEN** the expiry is shown as month / year

### Requirement: Show the read-only profile information [SWHJ9-R-1413]
ID: SWHJ9-R-1413
Recovered from: LDG-L0-25-002
The system SHALL show under `Profile Information` a non-editable language selector `I want MyPetStore to be in` with the preferred language selected and the options English (`en_US`), Japanese (`ja_JP`) and Chinese (`zh_CN`). It SHALL show a non-editable favorite category selector `My favorite category is` with the profile's category selected and the options BIRDS, CATS, DOGS, FISH and REPTILES. Beside `I want to enable the MyList feature.` with the explanation `MyList makes your favorite items and categories more prominent as you shop.` it SHALL show a green `Yes` when the profile's MyList preference is true, otherwise a red `No`. Beside `I want to enable the Pet Tips banners.` with the explanation `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.` it SHALL show a green `Yes` when the profile's banner preference is true, otherwise a red `No`. It SHALL offer the link `Edit Your Account Information` that leads to the page for editing the customer information.

#### Scenario: Preferences enabled
ID: SWHJ9-R-1413.02
- **GIVEN** a profile with MyList and banner preferences true
- **WHEN** the page is shown
- **THEN** a green Yes is shown beside both preference lines

#### Scenario: Preferences disabled
ID: SWHJ9-R-1413.03
- **GIVEN** a profile with both preferences false
- **WHEN** the page is shown
- **THEN** a red No is shown beside both preference lines

#### Scenario: Selectors cannot be edited
ID: SWHJ9-R-1413.04
- **GIVEN** the page is shown with language ja_JP
- **WHEN** the user tries to change the language selector
- **THEN** it cannot be changed and Japanese stays selected

#### Scenario: Edit link
ID: SWHJ9-R-1413.05
- **GIVEN** the page is shown
- **WHEN** the user follows Edit Your Account Information
- **THEN** the page for editing the customer information opens

### Requirement: Show the duplicate user name page [SWHJ9-R-0402]
ID: SWHJ9-R-0402
Recovered from: LDG-L0-25-003
WHEN the duplicate account page is displayed THEN the system SHALL show a red heading `User Creation Error!` followed by the message `The User name you have chosen is in use. Please choose another username.` The page SHALL show this content whenever it is displayed and SHALL NOT itself check whether the user name is in use.

#### Scenario: Heading and message
ID: SWHJ9-R-0402.02
- **GIVEN** the duplicate account page is requested
- **WHEN** it is displayed
- **THEN** a red heading `User Creation Error!` is shown, followed by `The User name you have chosen is in use. Please choose another username.`

#### Scenario: Shown without a check
ID: SWHJ9-R-0402.03
- **GIVEN** the duplicate account page is requested directly with a user name that is not in use
- **WHEN** it is displayed
- **THEN** the same heading and message are shown

### Requirement: Show the customer information edit form in English [SWHJ9-R-0403]
ID: SWHJ9-R-0403
Recovered from: LDG-L0-26-001
The system SHALL show a page titled `Your Account Information` with a form that is submitted by POST as an update of the customer information and has a submit button `Update`. The form SHALL prefill the contact fields: given name (visible width 30, at most 30 characters, validated), family name (width 30, at most 30, not validated), address 1 (width 55, at most 70, validated), address 2 (width 55, at most 70, not validated) and city (width 55, at most 70, validated). The form SHALL offer a State/Province dropdown with `California`, `New York`, `Texas` with the current state selected, and a Postal Code input (width 12, at most 12, validated).

#### Scenario: Form prefilled
ID: SWHJ9-R-0403.02
- **GIVEN** a customer with stored contact information
- **WHEN** the page is shown
- **THEN** the given name, family name, address lines and city are prefilled with the stored values and the current state is selected

#### Scenario: State choices
ID: SWHJ9-R-0403.03
- **GIVEN** the page is shown
- **WHEN** the State/Province dropdown is opened
- **THEN** it offers California, New York and Texas

#### Scenario: Validated fields
ID: SWHJ9-R-0403.04
- **GIVEN** the page is shown with the given name and the postal code empty
- **WHEN** the user submits
- **THEN** the submission is stopped for the given name and the postal code, while an empty family name or address 2 does not stop it

#### Scenario: Field limits
ID: SWHJ9-R-0403.05
- **GIVEN** the page is shown
- **WHEN** the user types 31 characters in the given name
- **THEN** only 30 are accepted

#### Scenario: Update submitted
ID: SWHJ9-R-0403.06
- **GIVEN** the page is shown with valid values
- **WHEN** the user presses `Update`
- **THEN** the values are sent by POST as an update of the customer information

### Requirement: Country, telephone and email inputs in the English customer form [SWHJ9-R-0404]
ID: SWHJ9-R-0404
Recovered from: LDG-L0-26-002
The system SHALL offer a Country dropdown with `USA` (shown as `United States`), `Canada`, `Japan` and `China` with the current country selected. The system SHALL show a telephone input and an email input, each with a visible width of 12 characters, accepting at most 70 characters, and validated on submission.

#### Scenario: Country choices
ID: SWHJ9-R-0404.02
- **GIVEN** a customer whose country is Canada
- **WHEN** the page is shown
- **THEN** the dropdown offers United States (value `USA`), Canada, Japan and China, with Canada selected

#### Scenario: Telephone and email limits
ID: SWHJ9-R-0404.03
- **GIVEN** the page is shown
- **WHEN** the user types 71 characters in the email input
- **THEN** only 70 are accepted, and the input is 12 characters wide

#### Scenario: Validation
ID: SWHJ9-R-0404.04
- **GIVEN** the telephone input is empty
- **WHEN** the user submits
- **THEN** the submission is stopped for the telephone input

### Requirement: Edit card details with current expiry years [SWHJ9-R-2914]
ID: SWHJ9-R-2914
Recovered from: LDG-L0-26-003
The system SHALL show a `Credit Card Information` section with `Card Number` (visible width 30, at most 30 characters, validated, prefilled with the existing number) and a `Card Type` dropdown offering `Java(TM) Card`, `Duke Express` and `Meow Card`. It SHALL show `Card Expiry Date` with months `01` to `12` and a year list that starts at the current year and covers the next several years (for example ten), with the current values preselected. A stored expiry year inside that range SHALL be preselected.

#### Scenario: Stored year preselected
ID: SWHJ9-R-2914.02
- **GIVEN** the stored expiry year is within the next ten years
- **WHEN** the page is shown
- **THEN** that year is preselected

#### Scenario: Year list starts now
ID: SWHJ9-R-2914.03
- **GIVEN** any date
- **WHEN** the page is shown
- **THEN** the first year option is the current year

#### Scenario: Card types
ID: SWHJ9-R-2914.04
- **GIVEN** the page is shown
- **WHEN** the card type dropdown is opened
- **THEN** it offers `Java(TM) Card`, `Duke Express` and `Meow Card`

### Requirement: Screen: Show Profile Information with a language dropdown after (LDG-L0-26-004)
ID: SWHJ9-R-1414
Recovered from: LDG-L0-26-004
The system SHALL show `Profile Information` with a language dropdown after `I want MyPetStore to be in` offering `en_US` English, `ja_JP` Japanese, `zh_CN` Chinese; a favorite category dropdown after `My favorite category is` offering BIRDS Birds, CATS Cats, DOGS Dogs, FISH Fish, REPTILES Reptiles; a MyList checkbox checked per profile preference with `Yes, I want to enable the MyList feature.` and `MyList makes your favorite items and categories more prominent as you shop.`; and a banner checkbox checked per profile preference with `Yes, I want to enable the pet tips banners.` and `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`

#### Scenario: Screen contract
ID: SWHJ9-R-1414.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-26-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show `Profile Information` with a language dropdown after `I want MyPetStore to be in` offering `en_US` English, `ja_JP` Japanese, `zh_CN` Chinese; a favorite category dropdown after `My favorite category is` offering BIRDS Birds, CATS Cats, DOGS Dogs, FISH Fish, REPTILES Reptiles; a MyList checkbox checked per profile preference with `Yes, I want to enable the MyList feature.` and `MyList makes your favorite items and categories more prominent as you shop.`; and a banner checkbox checked per profile preference with `Yes, I want to enable the pet tips banners.` and `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`

### Requirement: Escape customer values in the form [SWHJ9-R-2915]
ID: SWHJ9-R-2915
Recovered from: LDG-L0-26-005
The system SHALL escape customer values so that they are shown as text when it prefills a form. The page SHALL apply no client-side required or format rules beyond the validation of the fields and SHALL show no validation messages.

#### Scenario: Markup is shown as text
ID: SWHJ9-R-2915.02
- **GIVEN** a customer name contains `<b>x</b>`
- **WHEN** the form is prefilled
- **THEN** the characters are shown as text and are not interpreted as markup

#### Scenario: No messages
ID: SWHJ9-R-2915.03
- **GIVEN** the form is shown
- **WHEN** a field is left empty and the form is submitted
- **THEN** the page shows no validation message

### Requirement: Show the Japanese customer information form [SWHJ9-R-0405]
ID: SWHJ9-R-0405
Recovered from: LDG-L0-30-001
The system SHALL show the Japanese customer-information page titled `顧客情報` with a contact section headed `連絡先`, submitted by POST as a create request. It SHALL offer name inputs for family name (default `三舞`) and given name (default `九郎`), each with width 30 and at most 30 characters. It SHALL offer a postal code input `郵便番号` of width 12 and at most 12 characters, default `100-0101`, and a prefecture select `都道府県名` with options `東京都`, `大阪府`, `長野県`. It SHALL offer a city input `市町村名` (default `山村市`), an address 1 input `町名番地` (default `月町 1234`) and an address 2 input without label and without default, each with width 55 and at most 70 characters.

#### Scenario: Defaults shown
ID: SWHJ9-R-0405.02
- **GIVEN** the page is opened
- **WHEN** it is displayed
- **THEN** family name shows 三舞, given name 九郎, postal code 100-0101, city 山村市, address 1 月町 1234 and address 2 is empty

#### Scenario: Prefecture choices
ID: SWHJ9-R-0405.03
- **GIVEN** the page is opened
- **WHEN** the prefecture select is opened
- **THEN** it offers 東京都, 大阪府 and 長野県

#### Scenario: Field limits
ID: SWHJ9-R-0405.04
- **GIVEN** the page is opened
- **WHEN** the user types 13 characters in the postal code
- **THEN** only 12 are accepted

#### Scenario: Create submission
ID: SWHJ9-R-0405.05
- **GIVEN** the page is shown
- **WHEN** the form is submitted
- **THEN** the values are sent by POST as a create request

### Requirement: Show the Japanese profile section and submit button [SWHJ9-R-0406]
ID: SWHJ9-R-0406
Recovered from: LDG-L0-30-003
The system SHALL show a profile section `プロフィール情報` with a language select offering `en_US` 英語, `ja_JP` 日本語 (selected by default) and `zh_CN` 中国語. It SHALL offer a favorite category select with `BIRDS` (鳥, default), `CATS`, `DOGS`, `FISH` and `REPTILES` (爬虫類). It SHALL show a MyList checkbox, checked by default, with the text `MyList 機能を有効にすることを希望します。`, a banner checkbox, checked by default, with the text `ペットの情報バナー機能を有効にすることを希望します。`, and a submit button labelled `送信`. The page SHALL apply no client-side validation and no required fields, and SHALL submit any values as they are. The email input has a width of 12 characters and accepts at most 70.

#### Scenario: Defaults
ID: SWHJ9-R-0406.02
- **GIVEN** the page is opened
- **WHEN** it is displayed
- **THEN** the language is 日本語, the category is BIRDS, and both checkboxes are checked

#### Scenario: Submit without values
ID: SWHJ9-R-0406.03
- **GIVEN** the page is shown with the contact fields cleared
- **WHEN** the user presses `送信`
- **THEN** the form is submitted as it is and no validation message is shown

#### Scenario: Email input
ID: SWHJ9-R-0406.04
- **GIVEN** the page is shown
- **WHEN** the user types 71 characters in the email input
- **THEN** only 70 are accepted and the input is 12 characters wide

### Requirement: Show Japanese customer information with masked card [SWHJ9-R-2916]
ID: SWHJ9-R-2916
Recovered from: LDG-L0-31-001
The system SHALL show the Japanese customer information screen with the zip code (`郵便番号`) in the same cell as its label with no separate value cell, street 2 without a label, and the other values following their labels. It SHALL show the credit card section `クレジットカード情報` listing the card type (`クレジットカード種別`), the card number (`カード番号`) and the expiry (`有効期限`) as `月:` month and `年:` year. The card number SHALL show only its last four digits with all earlier digits hidden, and the full number SHALL never be displayed. The screen SHALL show a link `顧客情報を変更する` leading to the screen for updating the customer.

#### Scenario: Masked card number
ID: SWHJ9-R-2916.02
- **GIVEN** the stored card number is `1234567890123456`
- **WHEN** the screen is shown
- **THEN** only `3456` is visible and the earlier digits are hidden

#### Scenario: Zip code in label cell
ID: SWHJ9-R-2916.03
- **GIVEN** a customer with a zip code
- **WHEN** the screen is shown
- **THEN** the zip code appears in the same cell as `郵便番号`

#### Scenario: Update link
ID: SWHJ9-R-2916.04
- **GIVEN** the screen is shown
- **WHEN** the user selects `顧客情報を変更する`
- **THEN** the update-customer screen opens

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

### Requirement: Show the Japanese customer edit page [SWHJ9-R-1417]
ID: SWHJ9-R-1417
Recovered from: LDG-L0-32-001
The system SHALL show the customer edit page with title `顧客情報` and section headings `連絡先`, `クレジットカード情報` and `プロフィール情報`. The page SHALL have a submit button labelled `更新` that submits the entered values by POST as an update of the customer information.

#### Scenario: Headings are shown
ID: SWHJ9-R-1417.02
- **GIVEN** a Japanese-language customer opens the edit page
- **WHEN** the page is shown
- **THEN** the title 顧客情報 and the headings 連絡先, クレジットカード情報 and プロフィール情報 are visible

#### Scenario: Update submits
ID: SWHJ9-R-1417.03
- **GIVEN** the edit page is shown with changed values
- **WHEN** the user presses 更新
- **THEN** the values are sent by POST as an update of the customer information

### Requirement: Validate family name, given name and postal code in the Japanese edit form [SWHJ9-R-0407]
ID: SWHJ9-R-0407
Recovered from: LDG-L0-32-002
The system SHALL offer a family name input and a given name input, each prefilled from the contact information, each with width 30 and at most 30 characters. WHEN the customer submits, the system SHALL validate the given name and the family name in the same way. The system SHALL offer a postal code input (label `郵便番号`), prefilled from the stored postal code, with width 12 and at most 12 characters, and SHALL validate it.

#### Scenario: Family name validated
ID: SWHJ9-R-0407.02
- **GIVEN** the form is shown with the family name empty
- **WHEN** the customer submits
- **THEN** the submission is stopped for the family name

#### Scenario: Given name validated
ID: SWHJ9-R-0407.03
- **GIVEN** the form is shown with the given name empty
- **WHEN** the customer submits
- **THEN** the submission is stopped for the given name

#### Scenario: Postal code validated
ID: SWHJ9-R-0407.04
- **GIVEN** the form is shown with the postal code empty
- **WHEN** the customer submits
- **THEN** the submission is stopped for the postal code

#### Scenario: Prefilled
ID: SWHJ9-R-0407.05
- **GIVEN** a customer with stored contact information
- **WHEN** the form is shown
- **THEN** names and postal code carry the stored values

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

### Requirement: Japanese language and category selects with current values [SWHJ9-R-0408]
ID: SWHJ9-R-0408
Recovered from: LDG-L0-32-006
The system SHALL offer a language select with the prompt `わたしの PetStore は次の言語を希望します。` and choices `英語` (`en_US`), `日本語` (`ja_JP`) and `中国語` (`zh_CN`). It SHALL offer a favorite category select with the prompt `私の好きなカテゴリは、` and choices BIRDS `鳥`, CATS `猫`, DOGS `犬`, FISH `魚` and REPTILES `爬虫類`. WHEN the page is shown, the system SHALL preselect the customer's current state, country, card type, expiry month, expiry year, language and favorite category.

#### Scenario: Language and category choices
ID: SWHJ9-R-0408.02
- **GIVEN** the page is shown
- **WHEN** the selects are opened
- **THEN** the language offers 英語, 日本語 and 中国語 and the category offers 鳥, 猫, 犬, 魚 and 爬虫類

#### Scenario: Current values preselected
ID: SWHJ9-R-0408.03
- **GIVEN** a customer with language zh_CN, category FISH, a stored state, country, card type, expiry month and expiry year
- **WHEN** the page is shown
- **THEN** each select shows the stored value as selected

### Requirement: Japanese preference checkboxes with closed italics [SWHJ9-R-1419]
ID: SWHJ9-R-1419
Recovered from: LDG-L0-32-007
The system SHALL offer a MyList checkbox with text `MyList 機能を有効にすることを希望します。` and an explanation, checked according to the profile's MyList preference. The system SHALL offer a banner checkbox with text `ペットの情報バナー機能を有効にすることを希望します。` and an explanation, checked according to the profile's banner preference. Any italic formatting of the banner explanation SHALL end with that explanation, so that the content after it is not italic.

#### Scenario: Checkboxes follow the profile
ID: SWHJ9-R-1419.02
- **GIVEN** a profile with MyList true and banner false
- **WHEN** the edit page is shown
- **THEN** the MyList checkbox is checked and the banner checkbox is not

#### Scenario: Italics do not leak
ID: SWHJ9-R-1419.03
- **GIVEN** the edit page is shown
- **WHEN** the user reads the content after the banner explanation
- **THEN** that content is not italic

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

### Requirement: Prefill Japanese sign-on form from remembered user ID [SWHJ9-R-2919]
ID: SWHJ9-R-2919
Recovered from: LDG-L0-36-005
WHEN a remembered user ID exists and is not empty, the Japanese sign-on page SHALL prefill the user ID field (15 characters wide) with it, leave the password field (15 characters wide) empty and check the checkbox `ユーザ IDを保存する`. WHEN no remembered user ID exists or it is empty, the user ID and password fields SHALL be empty and the checkbox unchecked. The page SHALL always offer the checkbox `ユーザ IDを保存する`.

#### Scenario: Remembered ID
ID: SWHJ9-R-2919.02
- **GIVEN** the remembered user ID is `taro`
- **WHEN** the page is shown
- **THEN** the user ID field holds `taro`, the password field is empty and the checkbox is checked

#### Scenario: Nothing remembered
ID: SWHJ9-R-2919.03
- **GIVEN** no remembered user ID exists
- **WHEN** the page is shown
- **THEN** both fields are empty and the checkbox is unchecked

#### Scenario: Empty remembered ID
ID: SWHJ9-R-2919.04
- **GIVEN** the remembered value is empty
- **WHEN** the page is shown
- **THEN** both fields are empty and the checkbox is unchecked

### Requirement: Show Japanese new-customer form with password check [SWHJ9-R-2905]
ID: SWHJ9-R-2905
Recovered from: LDG-L0-36-006
The system SHALL show a new-customer form with the text `新規にユーザ登録する場合はこちらに必要事項を入力してください。`, labels `ユーザ ID:`, `パスワード:` and `パスワード (確認):`, fields 15 characters wide, and a submit button `新規ユーザ登録` that submits the entries as a create-user request. The form SHALL require user ID and password. WHEN the password and its confirmation differ, the form SHALL show a message and block submission.

#### Scenario: Form content
ID: SWHJ9-R-2905.02
- **GIVEN** the sign-on page is shown
- **WHEN** the new-customer form is displayed
- **THEN** it shows the text, the three labels and the button `新規ユーザ登録`

#### Scenario: Passwords differ
ID: SWHJ9-R-2905.03
- **GIVEN** the password and confirmation differ
- **WHEN** the user presses `新規ユーザ登録`
- **THEN** a message is shown and nothing is submitted

#### Scenario: Missing required entry
ID: SWHJ9-R-2905.04
- **GIVEN** user ID or password is empty
- **WHEN** the user presses `新規ユーザ登録`
- **THEN** a message is shown and nothing is submitted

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

### Requirement: Prefill English sign-in form without default password [SWHJ9-R-2920]
ID: SWHJ9-R-2920
Recovered from: LDG-L0-39-005
WHEN a remembered user name exists and is not empty, the sign-in page SHALL prefill the user name field (15 characters wide) with it and leave the password field (15 characters wide) empty. The sign-in form SHALL NEVER prefill a password. WHEN no remembered user name exists or it is empty, both fields SHALL start empty. Below the Sign In button the page SHALL show a checkbox `Remember My User Name`, checked exactly when a non-empty remembered user name exists.

#### Scenario: Remembered name
ID: SWHJ9-R-2920.02
- **GIVEN** the remembered user name is `duke`
- **WHEN** the page is shown
- **THEN** the user name field holds `duke`, the password field is empty and the checkbox is checked

#### Scenario: Nothing remembered
ID: SWHJ9-R-2920.03
- **GIVEN** no remembered user name exists
- **WHEN** the page is shown
- **THEN** both fields are empty and the checkbox is unchecked

#### Scenario: Empty remembered value
ID: SWHJ9-R-2920.04
- **GIVEN** the remembered user name is an empty string
- **WHEN** the page is shown
- **THEN** both fields are empty and the checkbox is unchecked

### Requirement: Show English new-account form with checks [SWHJ9-R-2906]
ID: SWHJ9-R-2906
Recovered from: LDG-L0-39-006
The system SHALL show a new-account form with the text `No. I would like to sign up for an account.`, fields `User Name:`, `Password:` and `Password (Repeat):` (each 15 characters wide) and a `Create New Account` submit button that sends the entries as an account-creation request. The form SHALL require user name and password. WHEN the repeated password differs from the password, the form SHALL show a message and block submission.

#### Scenario: Form content
ID: SWHJ9-R-2906.02
- **GIVEN** the sign-on page is shown
- **WHEN** the new-account form is displayed
- **THEN** it shows the text, the three fields and the button `Create New Account`

#### Scenario: Repeat differs
ID: SWHJ9-R-2906.03
- **GIVEN** the repeated password differs
- **WHEN** the user presses `Create New Account`
- **THEN** a message is shown and nothing is submitted

#### Scenario: Required entries missing
ID: SWHJ9-R-2906.04
- **GIVEN** user name or password is empty
- **WHEN** the user presses `Create New Account`
- **THEN** a message is shown and nothing is submitted

### Requirement: Screen: Show the title Sign-in Error and the message (LDG-L0-39-007)
ID: SWHJ9-R-1425
Recovered from: LDG-L0-39-007
GIVEN sign-in fails WHEN the error page is shown THEN the system SHALL show the title `Sign-in Error` and the message `There were errors signing you in. The user name and password you entered were not found in our records. Please try again.`

#### Scenario: Screen contract
ID: SWHJ9-R-1425.01
- **GIVEN** sign-in fails
- **WHEN** the error page is shown
- **THEN** the system SHALL show the title `Sign-in Error` and the message `There were errors signing you in. The user name and password you entered were not found in our records. Please try again.`

### Requirement: Show Chinese create-customer form [SWHJ9-R-2921]
ID: SWHJ9-R-2921
Recovered from: LDG-L0-41-004
The system SHALL show a form titled `顾客信息` that submits a create-customer request. It SHALL show a contact section `联系信息` with family name (at most 30 characters, default `万`) and given name (at most 30 characters, default `长城`). It SHALL show a province select `所在省份` with options including `北京市`, `上海市` and `江苏省`, default `江苏省`, and a postal code `邮政编码` (at most 12 characters, default `123456`). The form SHALL have no client-side validation and no required fields.

#### Scenario: Defaults shown
ID: SWHJ9-R-2921.02
- **GIVEN** the form is opened
- **WHEN** it is displayed
- **THEN** family name is `万`, given name is `长城`, province is `江苏省` and postal code is `123456`

#### Scenario: Submit creates customer
ID: SWHJ9-R-2921.03
- **GIVEN** the form is filled
- **WHEN** the user submits
- **THEN** a create-customer request with the entered values is sent

#### Scenario: No client-side blocking
ID: SWHJ9-R-2921.04
- **GIVEN** fields are empty
- **WHEN** the user submits
- **THEN** the page does not block submission

### Requirement: Chinese customer form: address, country and contact defaults [SWHJ9-R-0409]
ID: SWHJ9-R-0409
Recovered from: LDG-L0-41-005
The system SHALL show city (default `南京市`), address line 1 (default `秦怀小区 1234`) and address line 2 (empty, without label or default) as text inputs accepting at most 70 characters, city and address inputs with width 55. It SHALL show a country select `国家` with options `美国`, `加拿大`, `日本`, `中国`, default `中国`. It SHALL show phone (default `025－4316910` with a full-width dash) and email (default `someone@somecompany.com`) inputs accepting at most 70 characters, each with width 12.

#### Scenario: Defaults
ID: SWHJ9-R-0409.02
- **GIVEN** the page is opened
- **WHEN** it is displayed
- **THEN** city is 南京市, address 1 is 秦怀小区 1234, address 2 is empty, country is 中国, phone is 025－4316910 and email is someone@somecompany.com

#### Scenario: Country choices
ID: SWHJ9-R-0409.03
- **GIVEN** the page is opened
- **WHEN** the country select is opened
- **THEN** it offers 美国, 加拿大, 日本 and 中国

#### Scenario: Length limit
ID: SWHJ9-R-0409.04
- **GIVEN** the page is opened
- **WHEN** the user types 71 characters in the city
- **THEN** only 70 are accepted

### Requirement: Show the Chinese credit card section with one card name [SWHJ9-R-1426]
ID: SWHJ9-R-1426
Recovered from: LDG-L0-41-006
The system SHALL show a credit card section `信用卡信息` with a type select with options `Java(TM) Card`, `Duke Express` and `Meow Card`; the third option SHALL show and submit the same name, `Meow Card`. The system SHALL show card number `卡号` (max 30, default `0100-0001-0001`). The system SHALL show expiry `有效期限` with year options `2001`, `2002`, `2003`, `2004` and month options `01` to `12`.

#### Scenario: Third card type shows what it submits
ID: SWHJ9-R-1426.02
- **GIVEN** the Chinese form is shown
- **WHEN** the user selects the third card type and submits
- **THEN** the option was shown as Meow Card and the stored card type is Meow Card

#### Scenario: Card number default
ID: SWHJ9-R-1426.03
- **GIVEN** the form is shown
- **WHEN** the user looks at the card number
- **THEN** it shows 0100-0001-0001 and accepts at most 30 characters

#### Scenario: Expiry choices
ID: SWHJ9-R-1426.04
- **GIVEN** the form is shown
- **WHEN** the user opens the expiry selects
- **THEN** years 2001 to 2004 and months 01 to 12 are offered

### Requirement: Screen: Show a summary section 概要信息 with a language (LDG-L0-41-007)
ID: SWHJ9-R-1427
Recovered from: LDG-L0-41-007
The system SHALL show a summary section `概要信息` with a language select labelled `我喜欢的 PetStore 语言界面是` with values `en_US` (`英语`), `ja_JP` (`日文`), `zh_CN` (`中文`), default `zh_CN`. The system SHALL show a favorite category select labelled `我喜欢的宠物种类是` with `BIRDS` (default), `CATS`, `DOGS`, `FISH`, `REPTILES` (`爬虫类`).

#### Scenario: Screen contract
ID: SWHJ9-R-1427.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-41-007 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a summary section `概要信息` with a language select labelled `我喜欢的 PetStore 语言界面是` with values `en_US` (`英语`), `ja_JP` (`日文`), `zh_CN` (`中文`), default `zh_CN`. The system SHALL show a favorite category select labelled `我喜欢的宠物种类是` with `BIRDS` (default), `CATS`, `DOGS`, `FISH`, `REPTILES` (`爬虫类`).

### Requirement: Show Chinese preference checkboxes and submit button [SWHJ9-R-1428]
ID: SWHJ9-R-1428
Recovered from: LDG-L0-41-008
The system SHALL show a MyList checkbox, checked by default, with text `是的，我希望使用MyList功能。` and `MyList将在你 每次购物时更明显地提供给你喜欢的商品的信息`. The system SHALL show a banner checkbox, checked by default, with text `是的，我希望使用Pet Banner的提示功能。` and `它将在你每次购物时显示你喜欢的商品或种类 的提示信息`. The system SHALL show a submit button labelled `提交`.

#### Scenario: Checkboxes start checked
ID: SWHJ9-R-1428.02
- **GIVEN** a new Chinese-language visitor opens the form
- **WHEN** the form is shown
- **THEN** both the MyList and the banner checkbox are checked and carry their texts

#### Scenario: Submit button
ID: SWHJ9-R-1428.03
- **GIVEN** the form is shown
- **WHEN** the visitor looks at the button
- **THEN** it is labelled 提交

### Requirement: Show the Chinese customer information page [SWHJ9-R-0410]
ID: SWHJ9-R-0410
Recovered from: LDG-L0-42-001
The system SHALL show the customer information page titled `顾客信息` with a section `联系信息`, showing the labels `名` and `姓` (first and family name), `所在省份`, `邮政编码`, `所在城市`, `详细街道地址`, `国家`, `电话号码` and `E-Mail 地址`, each with the value from the customer's contact information. GIVEN a second street address line exists, THEN the system SHALL show it beneath the first street line without a label.

#### Scenario: Contact values shown
ID: SWHJ9-R-0410.02
- **GIVEN** a customer with stored contact information
- **WHEN** the page is shown
- **THEN** each label is shown with the stored value

#### Scenario: Second street line
ID: SWHJ9-R-0410.03
- **GIVEN** a customer with a second street line `Room 5`
- **WHEN** the page is shown
- **THEN** `Room 5` appears beneath the first street line with no label

#### Scenario: No second street line
ID: SWHJ9-R-0410.04
- **GIVEN** a customer without a second street line
- **WHEN** the page is shown
- **THEN** no extra line is shown

### Requirement: Show Chinese card section with masked number [SWHJ9-R-2922]
ID: SWHJ9-R-2922
Recovered from: LDG-L0-42-002
The system SHALL show a credit card section `信用卡信息` with labels `信用卡种类`, `卡号` and `有效期限`, the expiry shown as year `年` and month `月`. The card number SHALL be shown masked with only the last four digits visible.

#### Scenario: Masked card number
ID: SWHJ9-R-2922.02
- **GIVEN** the stored card number is `1234567890123456`
- **WHEN** the section is shown
- **THEN** only `3456` is visible and the earlier digits are hidden

#### Scenario: Labels and expiry
ID: SWHJ9-R-2922.03
- **GIVEN** a stored card with expiry year 2030 and month 05
- **WHEN** the section is shown
- **THEN** the three labels are shown and the expiry shows `年` 2030 and `月` 05

### Requirement: Show Chinese read-only language and category [SWHJ9-R-0411]
ID: SWHJ9-R-0411
Recovered from: LDG-L0-42-003
The system SHALL show a summary section `概要信息` with a read-only language selector labelled `我希望我的PetStore使用以下的语言：` preselected to the profile's preferred language, offering `英语` (`en_US`), `日文` (`ja_JP`) and `中文` (`zh_CN`). It SHALL show a read-only favorite category selector labelled `我喜欢的宠物种类是：` preselected to the profile's favorite category, offering `鸟` (BIRDS), `猫` (CATS), `狗` (DOGS), `鱼` (FISH) and `爬虫类` (REPTILES). The system SHALL NOT allow either selector to be changed.

#### Scenario: Preselected values
ID: SWHJ9-R-0411.02
- **GIVEN** a profile with language ja_JP and category CATS
- **WHEN** the page is shown
- **THEN** the language selector shows 日文 and the category selector shows 猫

#### Scenario: Read-only
ID: SWHJ9-R-0411.03
- **GIVEN** the page is shown
- **WHEN** the user tries to change either selector
- **THEN** the value does not change

#### Scenario: Options
ID: SWHJ9-R-0411.04
- **GIVEN** the page is shown
- **WHEN** the selectors are inspected
- **THEN** the language offers 英语, 日文, 中文 and the category offers 鸟, 猫, 狗, 鱼, 爬虫类

### Requirement: Show the Chinese read-only preferences [SWHJ9-R-1429]
ID: SWHJ9-R-1429
Recovered from: LDG-L0-42-004
The system SHALL show, beside the MyList text and its explanation, a green `是` when the profile's MyList preference is true, otherwise a red `不是`. The MyList text is `是的，我希望使用MyList功能。` and its explanation is `MyList将在你每次购物时更明显地提供给你喜欢的商品的信息`. It SHALL show, beside the banner text and its explanation, a green `是` when the profile's banner preference is true, otherwise a red `不是`. The banner text is `是的，我希望使用Pet Banner的提示功能。` and its explanation is `它将在你每次购物时显示你喜欢的商品或种类的提示信息`. It SHALL offer a link `更改顾客信息` that leads to the page for editing the customer information.

#### Scenario: Preference true
ID: SWHJ9-R-1429.02
- **GIVEN** a profile with MyList preference true
- **WHEN** the page is shown
- **THEN** a green 是 is shown beside the MyList text

#### Scenario: Preference false
ID: SWHJ9-R-1429.03
- **GIVEN** a profile with banner preference false
- **WHEN** the page is shown
- **THEN** a red 不是 is shown beside the banner text

#### Scenario: Edit link
ID: SWHJ9-R-1429.04
- **GIVEN** the page is shown
- **WHEN** the user follows 更改顾客信息
- **THEN** the page for editing the customer information opens

### Requirement: Duplicate user name handled in the sign-up page [SWHJ9-R-0412]
ID: SWHJ9-R-0412
Recovered from: LDG-L0-42-005
WHEN account creation is rejected because the user name is already taken, the system SHALL show a clear message in the sign-up page itself, SHALL keep the data the user entered, and SHALL let the user choose another user name and submit again without using the browser back button.

#### Scenario: Message in sign-up page
ID: SWHJ9-R-0412.02
- **GIVEN** a user name that is already taken
- **WHEN** a new user submits the sign-up form with that user name
- **THEN** the sign-up page is shown again with a clear message that the user name is taken

#### Scenario: Entered data kept
ID: SWHJ9-R-0412.03
- **GIVEN** a user name that is already taken
- **WHEN** a new user submits the sign-up form with that name and other data filled in
- **THEN** the other entered data is still in the form

#### Scenario: Choose another name
ID: SWHJ9-R-0412.04
- **GIVEN** the sign-up page shows the message
- **WHEN** the user enters a free user name and submits
- **THEN** the account is created without using the browser back button

### Requirement: Show the Chinese customer edit page [SWHJ9-R-1430]
ID: SWHJ9-R-1430
Recovered from: LDG-L0-43-001
The system SHALL display the Chinese customer edit page titled `顾客信息` with a section `联系地址`, with a submit button labelled `更新` that submits the form by POST as an update of the customer information. The system SHALL prefill the name fields from the customer's contact information, with family name and given name each limited to `30` characters, validating the given name and not validating the family name. The system SHALL offer a province select labelled `所在省份`, preselected from the stored state, with options `北京市`, `上海市`, `江苏省`, and a postal code field labelled `邮政编码` of size `12`, maximum `12` characters, with validation.

#### Scenario: Prefilled names
ID: SWHJ9-R-1430.02
- **GIVEN** a customer with stored names
- **WHEN** the page is shown
- **THEN** family name and given name show the stored values, each accepting at most 30 characters

#### Scenario: Province preselected
ID: SWHJ9-R-1430.03
- **GIVEN** a customer whose stored state is 江苏省
- **WHEN** the page is shown
- **THEN** 江苏省 is selected among 北京市, 上海市 and 江苏省

#### Scenario: Update submits
ID: SWHJ9-R-1430.04
- **GIVEN** the page is shown
- **WHEN** the user presses 更新
- **THEN** the values are sent by POST as an update

#### Scenario: Postal code limit
ID: SWHJ9-R-1430.05
- **GIVEN** the page is shown
- **WHEN** the user types 13 characters into 邮政编码
- **THEN** only 12 are accepted

### Requirement: Screen: Offer a city field labelled 所在县市 and a (LDG-L0-43-002)
ID: SWHJ9-R-1431
Recovered from: LDG-L0-43-002
The system SHALL offer a city field labelled `所在县市` and a street field labelled `详细街道地址`, each with a maximum of `70` characters and validation, and a second street line with a maximum of `70` characters and no validation. The system SHALL offer a country select labelled `国家`, preselected from the stored country, with options `美国`, `加拿大`, `日本`, `中国`. The system SHALL offer prefilled telephone (`电话号码`) and email (`E-Mail 地址`) inputs, each with a maximum of `70` characters and validation.

#### Scenario: Screen contract
ID: SWHJ9-R-1431.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-43-002 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL offer a city field labelled `所在县市` and a street field labelled `详细街道地址`, each with a maximum of `70` characters and validation, and a second street line with a maximum of `70` characters and no validation. The system SHALL offer a country select labelled `国家`, preselected from the stored country, with options `美国`, `加拿大`, `日本`, `中国`. The system SHALL offer prefilled telephone (`电话号码`) and email (`E-Mail 地址`) inputs, each with a maximum of `70` characters and validation.

### Requirement: Edit Chinese card details with masked number [SWHJ9-R-2923]
ID: SWHJ9-R-2923
Recovered from: LDG-L0-43-003
The system SHALL show a credit card section `信用卡信息` with a card type select labelled `信用卡种类`, preselected from the stored card type, with options `Java(TM) Card`, `Duke Express` and `Meow Card`. It SHALL show a card number input labelled `信用卡卡号`, at most 30 characters, validated, showing the stored number masked; the stored number SHALL be replaced only if the user enters a new one. It SHALL show expiry (`有效期限`) selects for year (label `年`) and month `01` to `12` (label `月`), preselected from the stored values. The year list SHALL cover the current year and the following years and SHALL include the stored year.

#### Scenario: Masked number kept
ID: SWHJ9-R-2923.02
- **GIVEN** a stored number and the user changes nothing in that field
- **WHEN** the form is submitted
- **THEN** the stored number is unchanged

#### Scenario: New number replaces
ID: SWHJ9-R-2923.03
- **GIVEN** the user enters a new card number
- **WHEN** the form is submitted
- **THEN** the new number is stored

#### Scenario: Stored year offered
ID: SWHJ9-R-2923.04
- **GIVEN** the stored expiry year is in the past
- **WHEN** the form is shown
- **THEN** the year list contains the stored year and the years from the current year on, and the stored year is preselected

### Requirement: Show Chinese profile summary with preferences [SWHJ9-R-0413]
ID: SWHJ9-R-0413
Recovered from: LDG-L0-43-004
The system SHALL show a summary section `概要信息` with a language select labelled `我希望我的PetStore使用以下的语言：`, preselected from the profile, with options `en_US` 英語, `ja_JP` 日文, `zh_CN` 中文. It SHALL show a favorite category select preselected from the stored favorite category, with options BIRDS 鸟, CATS 猫, DOGS 狗, FISH 鱼, REPTILES 爬虫类. It SHALL show checkboxes checked from the profile preferences: MyList `是的，我希望使用MyList功能。` (`MyList将在你每次购物时更明显地提供给你喜欢的商品的信息`) and Pet Banner `是的，我希望使用Pet Banner的提示功能。` (`它将在你每次购物时显示你喜欢的商品或种类的提示信息`). The styling of the Pet Banner label SHALL be fully closed so that it does not affect any text that follows.

#### Scenario: Preselected values
ID: SWHJ9-R-0413.02
- **GIVEN** a profile with language zh_CN, category BIRDS, MyList true and banner false
- **WHEN** the page is shown
- **THEN** the language and category are preselected from the profile, the MyList box is checked and the banner box is not

#### Scenario: Texts
ID: SWHJ9-R-0413.03
- **GIVEN** the page is shown
- **WHEN** the checkboxes are read
- **THEN** the labels and explanations read as given

#### Scenario: Styling does not leak
ID: SWHJ9-R-0413.04
- **GIVEN** the page is shown
- **WHEN** text that follows the Pet Banner label is displayed
- **THEN** it is shown in the normal style

### Requirement: Show the Chinese sign-off thanks [SWHJ9-R-1432]
ID: SWHJ9-R-1432
Recovered from: LDG-L0-47-002
The system SHALL show on the Chinese sign-off page the thanks `谢谢光临PetStore！` and the invitation to return `欢迎再次登录进入PetStore!`.

#### Scenario: Sign-off page texts
ID: SWHJ9-R-1432.02
- **GIVEN** a Chinese-language customer signs off
- **WHEN** the sign-off page is shown
- **THEN** it shows 谢谢光临PetStore！ and 欢迎再次登录进入PetStore!

### Requirement: Show Chinese sign-on page without default password [SWHJ9-R-2924]
ID: SWHJ9-R-2924
Recovered from: LDG-L0-47-003
The system SHALL show on the Chinese sign-on page the title `登录进入` and the question `您曾经光临过本店吗？`. It SHALL show an existing-customer form, submitted to the sign-on check, with heading `再次光临请从这里登录`, labels `用户 ID ：` and `密码：` and submit button `登录进入`. WHEN a remembered user name exists and is not empty, the user name field (15 characters wide) SHALL be prefilled with it and the password field (15 characters wide) SHALL be empty. Otherwise both fields SHALL be empty. The page SHALL never prefill a default password. The page SHALL always show the checkbox labelled `保存我的用户名`, checked exactly when a non-empty remembered user name exists.

#### Scenario: Remembered name
ID: SWHJ9-R-2924.02
- **GIVEN** the remembered user name is `lao`
- **WHEN** the page is shown
- **THEN** the user name field holds `lao`, the password field is empty and the checkbox is checked

#### Scenario: Nothing remembered
ID: SWHJ9-R-2924.03
- **GIVEN** no remembered user name exists
- **WHEN** the page is shown
- **THEN** both fields are empty and the checkbox is unchecked

#### Scenario: Empty remembered value
ID: SWHJ9-R-2924.04
- **GIVEN** the remembered value is an empty string
- **WHEN** the page is shown
- **THEN** both fields are empty and the checkbox is unchecked

### Requirement: Show Chinese new-customer form without default credentials [SWHJ9-R-2907]
ID: SWHJ9-R-2907
Recovered from: LDG-L0-47-004
The system SHALL show a new-customer form with heading `首次光临请从这里登录进入`, fields `用户 ID：`, `密码：` and `密码：（确认〔` (each 15 characters wide) and a submit button `新用户登录` that submits a create-user request. The system SHALL NOT check on the page that the password equals the confirmation. The sign-on page SHALL NOT offer any default user name or password: the fields SHALL be blank unless a remembered user name exists.

#### Scenario: Form content
ID: SWHJ9-R-2907.02
- **GIVEN** the Chinese sign-on page is shown
- **WHEN** the new-customer form is displayed
- **THEN** it shows the heading, the three labelled fields and the button `新用户登录`

#### Scenario: No defaults without cookie
ID: SWHJ9-R-2907.03
- **GIVEN** no remembered user name exists
- **WHEN** the sign-on page is shown
- **THEN** the user name and password fields are empty

#### Scenario: Remembered name prefilled
ID: SWHJ9-R-2907.04
- **GIVEN** a remembered user name exists
- **WHEN** the sign-on page is shown
- **THEN** the user name field holds it and the password field is empty

### Requirement: Screen: Show the heading 登录错误！, the texts 登录进入时发生错误！ and (LDG-L0-47-005)
ID: SWHJ9-R-1433
Recovered from: LDG-L0-47-005
The system SHALL, WHEN sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen.

#### Scenario: Screen contract
ID: SWHJ9-R-1433.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-47-005 applies
- **WHEN** sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen
- **THEN** The system SHALL, WHEN sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen.

### Requirement: Customer data operations are all or nothing [SWHJ9-R-1436]
ID: SWHJ9-R-1436
Recovered from: LDG-L0-48-021
Every operation of the system that reads, creates, changes or removes customer, account, profile or sign-on user data SHALL complete as a whole or have no effect: when any part of it fails, nothing of it is saved, and a read never shows data that is half-changed by another operation in progress.

#### Scenario: Failed creation saves nothing
ID: SWHJ9-R-1436.02
- **GIVEN** a customer is being created together with its account and profile
- **WHEN** saving the profile fails
- **THEN** no customer, account or profile of this creation is stored

#### Scenario: Failed removal leaves data unchanged
ID: SWHJ9-R-1436.03
- **GIVEN** an existing customer that is being removed
- **WHEN** the removal fails part way
- **THEN** the customer data is exactly as it was before the removal

#### Scenario: Read shows a consistent state
ID: SWHJ9-R-1436.04
- **GIVEN** a customer whose contact information is being changed
- **WHEN** another user reads the customer at the same time
- **THEN** the reader sees either all the old values or all the new values, never a mix

### Requirement: Protect the account service like the other services [SWHJ9-R-2928]
ID: SWHJ9-R-2928
Recovered from: LDG-L0-49-013
The system SHALL protect access to the account service with the same access-security settings as the customer service, the catalog service and the ID generation service.

#### Scenario: Account service refuses what the customer service refuses
ID: SWHJ9-R-2928.02
- **GIVEN** a caller that does not meet the access-security settings the customer service requires
- **WHEN** the caller uses the account service
- **THEN** the request is refused in the same way the customer service refuses it

#### Scenario: Account service accepts what the customer service accepts
ID: SWHJ9-R-2928.03
- **GIVEN** a caller that meets the access-security settings the customer service requires
- **WHEN** the caller uses the account service
- **THEN** the request is accepted

### Requirement: Administrator role [SWHJ9-R-0079]
ID: SWHJ9-R-0079
Recovered from: LDG-L0-51-025
The system SHALL recognise a role called `administrator` that can be given to users of the supplier and administrator pages, and SHALL allow only users with that role to use the pages reserved for it.

#### Scenario: User with the role
ID: SWHJ9-R-0079.02
- **GIVEN** a user who has the role `administrator`
- **WHEN** the user opens a page reserved for administrators
- **THEN** the page is shown

#### Scenario: User without the role
ID: SWHJ9-R-0079.03
- **GIVEN** a signed-in user who does not have the role `administrator`
- **WHEN** the user opens a page reserved for administrators
- **THEN** access is refused

### Requirement: Supplier session timeout [SWHJ9-R-1447]
ID: SWHJ9-R-1447
Recovered from: LDG-L0-53-008
The system SHALL end a supplier session after `54` minutes.

#### Scenario: Session ends after 54 minutes
ID: SWHJ9-R-1447.02
- **GIVEN** a supplier is signed in
- **WHEN** 54 minutes have passed
- **THEN** the supplier session has ended and further requests need a new sign-in

### Requirement: Administrator pages need an administrator login over an encrypted connection [SWHJ9-R-2932]
ID: SWHJ9-R-2932
Recovered from: LDG-L0-53-010
The system SHALL serve every administrator page, including the data population page and the administrator request processing page, only to users who have signed in with the role `administrator`, and only over an encrypted connection. A request without an administrator login SHALL be refused or sent to the login form.

#### Scenario: Data population page without login
ID: SWHJ9-R-2932.02
- **GIVEN** a visitor who has not signed in
- **WHEN** the visitor requests the data population page
- **THEN** the page is not served and the visitor is asked to sign in

#### Scenario: Administrator page by a non-administrator
ID: SWHJ9-R-2932.03
- **GIVEN** a signed-in user without the role administrator
- **WHEN** the user requests an administrator page
- **THEN** the request is refused

#### Scenario: Administrator page by an administrator over encryption
ID: SWHJ9-R-2932.04
- **GIVEN** a user signed in with the role administrator on an encrypted connection
- **WHEN** the user requests an administrator page
- **THEN** the page is served

#### Scenario: Administrator page over a plain connection
ID: SWHJ9-R-2932.05
- **GIVEN** an administrator
- **WHEN** the administrator requests an administrator page over an unencrypted connection
- **THEN** the page is not served over that connection

### Requirement: Sign-in form and failure page over an encrypted connection [SWHJ9-R-0080]
ID: SWHJ9-R-0080
Recovered from: LDG-L0-53-011
The system SHALL ask users who must sign in to enter their credentials in a login form on the login page, and SHALL show the login-failure page when sign-in fails. The login page and the credentials submitted through it SHALL only be sent over an encrypted connection.

#### Scenario: Sign-in required
ID: SWHJ9-R-0080.02
- **GIVEN** a user who is not signed in
- **WHEN** the user requests a protected page
- **THEN** the login page with the login form is shown

#### Scenario: Failed sign-in
ID: SWHJ9-R-0080.03
- **GIVEN** the login form is shown
- **WHEN** the user submits wrong credentials
- **THEN** the login-failure page is shown

#### Scenario: Credentials only over encryption
ID: SWHJ9-R-0080.04
- **GIVEN** the login page is served
- **WHEN** a request for the login page or the credentials submission is made over an unencrypted connection
- **THEN** it is redirected to the encrypted address or refused, and no credentials are accepted unencrypted

### Requirement: Administrator role for web pages [SWHJ9-R-0081]
ID: SWHJ9-R-0081
Recovered from: LDG-L0-53-012
The system SHALL recognise a role called `administrator` that can be given to users, and SHALL allow only users with that role to use the web pages reserved for administrators.

#### Scenario: Administrator uses reserved page
ID: SWHJ9-R-0081.02
- **GIVEN** a signed-in user with the role `administrator`
- **WHEN** the user opens a page reserved for administrators
- **THEN** the page is shown

#### Scenario: Other user refused
ID: SWHJ9-R-0081.03
- **GIVEN** a signed-in user without the role `administrator`
- **WHEN** the user opens a page reserved for administrators
- **THEN** access is refused

### Requirement: Screen: Show the heading Login Error with the messages (LDG-L0-54-001)
ID: SWHJ9-R-1448
Recovered from: LDG-L0-54-001
The system SHALL, WHEN supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point.

#### Scenario: Screen contract
ID: SWHJ9-R-1448.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-54-001 applies
- **WHEN** supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point
- **THEN** The system SHALL, WHEN supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point.

### Requirement: Show the supplier login form [SWHJ9-R-2933]
ID: SWHJ9-R-2933
Recovered from: LDG-L0-54-004
The system SHALL display a login form titled `Please sign into Java Pet Store Supplier Module` with the labels `User ID:` and `Password:` and an image submit button. Submitting the form SHALL send the entered user name and password to be checked for sign-in.

#### Scenario: Supplier login form content
ID: SWHJ9-R-2933.02
- **GIVEN** a visitor who must sign in to the supplier module
- **WHEN** the login form is shown
- **THEN** it shows the title `Please sign into Java Pet Store Supplier Module`, the labels `User ID:` and `Password:` and an image submit button

#### Scenario: Submitting the supplier login form
ID: SWHJ9-R-2933.03
- **GIVEN** the supplier login form with a user ID and a password entered
- **WHEN** the visitor presses the image submit button
- **THEN** the entered user ID and password are checked and the visitor is signed in or shown the login failure page

### Requirement: Supplier login form starts empty [SWHJ9-R-2934]
ID: SWHJ9-R-2934
Recovered from: LDG-L0-54-005
The system SHALL show the supplier login form with the User ID field and the password field empty, each 15 characters wide. The user MUST type both a user ID and a password before signing in.

#### Scenario: Empty fields on display
ID: SWHJ9-R-2934.02
- **GIVEN** a visitor who opens the supplier login form
- **WHEN** the form is shown
- **THEN** the User ID field and the password field are both empty

#### Scenario: Sign-in without typing
ID: SWHJ9-R-2934.03
- **GIVEN** the supplier login form with both fields empty
- **WHEN** the visitor submits it
- **THEN** the visitor is not signed in

### Requirement: Supplier logout page [SWHJ9-R-0416]
ID: SWHJ9-R-0416
Recovered from: LDG-L0-54-006
The system SHALL display a logout page titled and headed `Java Pet Store - Supplier Home Page`. WHEN the page is loaded, the system SHALL end the user's session. The page SHALL show a link `Click here to enter Supplier` that leads to the supplier start page.

#### Scenario: Page content
ID: SWHJ9-R-0416.02
- **GIVEN** a signed-in supplier user
- **WHEN** the logout page is loaded
- **THEN** the title and heading `Java Pet Store - Supplier Home Page` and the link `Click here to enter Supplier` are shown

#### Scenario: Session ended
ID: SWHJ9-R-0416.03
- **GIVEN** a signed-in supplier user
- **WHEN** the logout page is loaded
- **THEN** the session is ended and the next request needs a new sign-in

#### Scenario: Link
ID: SWHJ9-R-0416.04
- **GIVEN** the logout page is shown
- **WHEN** the user follows `Click here to enter Supplier`
- **THEN** the supplier start page is requested

### Requirement: Supplier module path and supplier user role [SWHJ9-R-2935]
ID: SWHJ9-R-2935
Recovered from: LDG-L0-56-014
The system SHALL serve the supplier module under the path `supplier`, and SHALL give the user `supplier` the role `administrator`.

#### Scenario: Supplier module path
ID: SWHJ9-R-2935.02
- **GIVEN** the running system
- **WHEN** a visitor requests the path `supplier`
- **THEN** the supplier module answers

#### Scenario: Supplier user has the administrator role
ID: SWHJ9-R-2935.03
- **GIVEN** the user `supplier` has signed in
- **WHEN** the user opens a page reserved for the role administrator
- **THEN** the page is served

### Requirement: Restrict contact information and addresses [SWHJ9-R-2937]
ID: SWHJ9-R-2937
Recovered from: LDG-L0-64-015
The system SHALL let only authenticated users with the proper role view or change contact information and addresses. Every create, change or remove operation on them SHALL complete fully or not at all.

#### Scenario: Anonymous read refused
ID: SWHJ9-R-2937.02
- **GIVEN** a caller who is not signed in
- **WHEN** the caller asks for a customer's contact information
- **THEN** the request is refused and no data is shown

#### Scenario: Authorised change
ID: SWHJ9-R-2937.03
- **GIVEN** a signed-in user with the proper role
- **WHEN** the user changes an address
- **THEN** the change is saved

#### Scenario: Failed change saves nothing
ID: SWHJ9-R-2937.04
- **GIVEN** a signed-in user with the proper role changing contact information and an address together
- **WHEN** part of the change fails
- **THEN** neither part is saved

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

### Requirement: Keep the profile preferences as given [SWHJ9-R-1452]
ID: SWHJ9-R-1452
Recovered from: LDG-L0-66-023
WHEN a profile is created, the system SHALL store the preferred language, favorite category, my-list preference and banner preference exactly as given.

#### Scenario: Profile keeps given values
ID: SWHJ9-R-1452.02
- **GIVEN** a profile is created with language ja_JP, category CATS, my-list false and banner true
- **WHEN** the profile is read back
- **THEN** it shows ja_JP, CATS, my-list false and banner true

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

### Requirement: Explicit access rules for customer and account data [SWHJ9-R-2938]
ID: SWHJ9-R-2938
Recovered from: LDG-L0-68-014
The system SHALL define explicitly who may read or change customer, account, profile, address, contact info and credit card data. A caller who is not authorised SHALL NOT be able to read or change that data.

#### Scenario: Unauthorised read
ID: SWHJ9-R-2938.02
- **GIVEN** a caller without authorisation for a customer's data
- **WHEN** the caller asks for the customer's profile or credit card
- **THEN** the request is refused and no data is shown

#### Scenario: Unauthorised change
ID: SWHJ9-R-2938.03
- **GIVEN** a caller without authorisation for an account
- **WHEN** the caller tries to change the account
- **THEN** the request is refused and nothing is changed

#### Scenario: Authorised access
ID: SWHJ9-R-2938.04
- **GIVEN** the signed-in owner of the customer data
- **WHEN** the owner views the data
- **THEN** the data is shown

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

### Requirement: Protect user credentials [SWHJ9-R-2941]
ID: SWHJ9-R-2941
Recovered from: LDG-L0-82-006
The system SHALL let only the sign-on service itself read, set, check or create user credentials, and only the sign-on service and administrators remove them. Passwords SHALL be stored only in a protected, non-reversible form and SHALL never be returned to any caller.

#### Scenario: Other caller reads a password
ID: SWHJ9-R-2941.02
- **GIVEN** a caller that is neither the sign-on service nor an administrator
- **WHEN** the caller asks for a user's password
- **THEN** the request is refused and no password is returned

#### Scenario: Password is never returned
ID: SWHJ9-R-2941.03
- **GIVEN** the sign-on service or an administrator
- **WHEN** user data is read
- **THEN** no password or readable form of it is returned

#### Scenario: Removal by an administrator
ID: SWHJ9-R-2941.04
- **GIVEN** an administrator
- **WHEN** the administrator removes a user
- **THEN** the user is removed

#### Scenario: Removal by anyone else
ID: SWHJ9-R-2941.05
- **GIVEN** a caller who is not an administrator or the sign-on service
- **WHEN** the caller removes a user
- **THEN** the request is refused

### Requirement: Time out a session after 30 minutes (LDG-L0-106-006)
ID: SWHJ9-R-1390
Recovered from: LDG-L0-106-006
The system SHALL time out a session after `30` minutes.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-1390.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-106-006 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL time out a session after `30` minutes.

### Requirement: Account creation requires matching passwords [SWHJ9-R-2946]
ID: SWHJ9-R-2946
Recovered from: LDG-L1-6-001
The system SHALL create an account only when the user name and the password are both supplied and the password is identical to its confirmation. WHEN the password and the confirmation differ, the system SHALL create no account and SHALL tell the user that the passwords do not match.

#### Scenario: Matching passwords
ID: SWHJ9-R-2946.02
- **GIVEN** a user name, a password and an identical confirmation
- **WHEN** the user submits account creation
- **THEN** the account creation proceeds

#### Scenario: Different confirmation
ID: SWHJ9-R-2946.03
- **GIVEN** a password and a different confirmation
- **WHEN** the user submits account creation
- **THEN** no account is created and the user is told the passwords do not match

#### Scenario: Missing user name or password
ID: SWHJ9-R-2946.04
- **GIVEN** a request without a user name or without a password
- **WHEN** the user submits account creation
- **THEN** no account is created

### Requirement: Validate user creation [SWHJ9-R-2943]
ID: SWHJ9-R-2943
Recovered from: LDG-L1-11-001
The system SHALL reject creation of a user with a clear message when the user ID or the password is missing or empty, when the user ID is longer than 25 characters, when the password is longer than 25 characters, or when the user ID contains `%` or `*`. The message for a too long user ID SHALL be `User ID cant be more than 25 chars long`, for a too long password `Password cant be more than 25 chars long`, and for `%` or `*` `User Id cannot have '%' or '*' characters`. WHEN all checks pass, the system SHALL store the user name and the password.

#### Scenario: User ID too long
ID: SWHJ9-R-2943.02
- **GIVEN** a user ID of 26 characters
- **WHEN** a user is created
- **THEN** creation is rejected with `User ID cant be more than 25 chars long`

#### Scenario: Password too long
ID: SWHJ9-R-2943.03
- **GIVEN** a password of 26 characters
- **WHEN** a user is created
- **THEN** creation is rejected with `Password cant be more than 25 chars long`

#### Scenario: Forbidden character
ID: SWHJ9-R-2943.04
- **GIVEN** a user ID containing `*`
- **WHEN** a user is created
- **THEN** creation is rejected with `User Id cannot have '%' or '*' characters`

#### Scenario: Missing or empty values
ID: SWHJ9-R-2943.05
- **GIVEN** an empty user ID, or a missing password
- **WHEN** a user is created
- **THEN** creation is rejected with a message saying the value is required

#### Scenario: Valid user
ID: SWHJ9-R-2943.06
- **GIVEN** a unique user ID of 25 characters and a password of 25 characters without forbidden characters
- **WHEN** a user is created
- **THEN** the user is stored

### Requirement: Match a supplied password case-sensitively [SWHJ9-R-2944]
ID: SWHJ9-R-2944
Recovered from: LDG-L1-11-002
The system SHALL report that a supplied password matches only when it equals the user's password exactly, respecting upper and lower case. WHEN no password is supplied, the system SHALL refuse the check with an error.

#### Scenario: Exact match
ID: SWHJ9-R-2944.02
- **GIVEN** a user with password `Secret1`
- **WHEN** `Secret1` is checked
- **THEN** the result is a match

#### Scenario: Different case
ID: SWHJ9-R-2944.03
- **GIVEN** a user with password `Secret1`
- **WHEN** `secret1` is checked
- **THEN** the result is no match

#### Scenario: No password supplied
ID: SWHJ9-R-2944.04
- **GIVEN** a user
- **WHEN** a check is made without a password
- **THEN** the check is refused with an error

### Requirement: Read the sign-on configuration [SWHJ9-R-2945]
ID: SWHJ9-R-2945
Recovered from: LDG-L1-11-007
The system SHALL read from the sign-on configuration the sign-on form page and the sign-on error page, each without surrounding spaces, and SHALL treat a page that is missing or empty as an empty value. For each protected resource in the configuration it SHALL record the resource name, its address pattern and its role names, ignoring empty role names. All roles named in a constraint SHALL apply to every resource of that constraint, and a constraint without roles gives an empty role list. WHEN the same resource name is defined more than once, the system SHALL keep the first and write the message `*** Non Fatal errror: Protected Resource <name> defined more than once in screen definitions file` to the error output.

#### Scenario: Trimmed page names
ID: SWHJ9-R-2945.02
- **GIVEN** a configuration whose sign-on form page is written with spaces around it
- **WHEN** the configuration is read
- **THEN** the sign-on form page is read without the spaces

#### Scenario: Missing page
ID: SWHJ9-R-2945.03
- **GIVEN** a configuration without a sign-on error page
- **WHEN** the configuration is read
- **THEN** the sign-on error page is an empty value

#### Scenario: Roles shared in a constraint
ID: SWHJ9-R-2945.04
- **GIVEN** a constraint with roles A and B and two resources
- **WHEN** the configuration is read
- **THEN** both resources have roles A and B

#### Scenario: No roles
ID: SWHJ9-R-2945.05
- **GIVEN** a constraint without roles
- **WHEN** the configuration is read
- **THEN** its resources have an empty role list

#### Scenario: Duplicate resource name
ID: SWHJ9-R-2945.06
- **GIVEN** two resources with the name `x`
- **WHEN** the configuration is read
- **THEN** the first is kept and the message `*** Non Fatal errror: Protected Resource x defined more than once in screen definitions file` is written to the error output

### Requirement: Empty child element reads as empty text [SWHJ9-R-1506]
ID: SWHJ9-R-1506
Recovered from: LDG-L1-11-009
WHEN the system reads the text of a named child element of the sign-on configuration and the element exists but has no text, it SHALL treat the value as empty text and SHALL NOT fail. WHEN the element has text, the system SHALL return that text; when the element is absent it SHALL return empty text.

#### Scenario: Child with text
ID: SWHJ9-R-1506.02
- **GIVEN** a child element with the text `error`
- **WHEN** its text is read
- **THEN** the text `error` is returned

#### Scenario: Empty child
ID: SWHJ9-R-1506.03
- **GIVEN** a child element that is present but empty
- **WHEN** its text is read
- **THEN** empty text is returned and reading does not fail

#### Scenario: Absent child
ID: SWHJ9-R-1506.04
- **GIVEN** no child element of that name
- **WHEN** its text is read
- **THEN** empty text is returned

### Requirement: Empty configuration element reads as empty text [SWHJ9-R-0426]
ID: SWHJ9-R-0426
Recovered from: LDG-L1-11-010
WHEN the system reads a value from the sign-on configuration and the matching element exists but has no text, it SHALL treat the value as empty text and SHALL NOT fail. WHEN an element with a text is found, the system SHALL use the first such text; when none is found it SHALL use empty text.

#### Scenario: Element with text
ID: SWHJ9-R-0426.02
- **GIVEN** a sign-on configuration whose sign-on page element has the text `signon`
- **WHEN** the configuration is read
- **THEN** the sign-on page is `signon`

#### Scenario: Empty element
ID: SWHJ9-R-0426.03
- **GIVEN** a sign-on configuration whose sign-on page element is present but empty
- **WHEN** the configuration is read
- **THEN** the sign-on page is empty text and reading does not fail

#### Scenario: Element absent
ID: SWHJ9-R-0426.04
- **GIVEN** a sign-on configuration without that element
- **WHEN** the configuration is read
- **THEN** the value is empty text

### Requirement: Create or update a customer from a customer request [SWHJ9-R-2947]
ID: SWHJ9-R-2947
Recovered from: LDG-L10-1-009
WHEN a customer request asks to create, the system SHALL create the customer with the user id of the current user and then apply the submitted data to the customer. WHEN it asks to update, the system SHALL only apply the submitted data to the customer. For any other request the system SHALL do nothing.

#### Scenario: Create request
ID: SWHJ9-R-2947.02
- **GIVEN** a signed-in new user submitting customer data with the action create
- **WHEN** the request is processed
- **THEN** a customer exists for the user id with the submitted data

#### Scenario: Update request
ID: SWHJ9-R-2947.03
- **GIVEN** an existing customer
- **WHEN** customer data is submitted with the action update
- **THEN** the customer data is changed and no new customer is created

#### Scenario: Other request
ID: SWHJ9-R-2947.04
- **GIVEN** a customer request with neither action
- **WHEN** the request is processed
- **THEN** nothing is created or changed

### Requirement: Report customer lookup errors [SWHJ9-R-2948]
ID: SWHJ9-R-2948
Recovered from: LDG-L11-1-001
The system SHALL return the customer of the current session when the lookup succeeds. WHEN the lookup fails because of an error, the system SHALL report an error to the caller. The system SHALL return an empty result only when the customer does not exist.

#### Scenario: Customer found
ID: SWHJ9-R-2948.02
- **GIVEN** a session of a signed-in customer
- **WHEN** the customer is looked up
- **THEN** the customer is returned

#### Scenario: Customer does not exist
ID: SWHJ9-R-2948.03
- **GIVEN** a session whose user has no customer
- **WHEN** the customer is looked up
- **THEN** an empty result is returned and no error is reported

#### Scenario: Lookup fails
ID: SWHJ9-R-2948.04
- **GIVEN** a lookup that fails because of an error
- **WHEN** the customer is looked up
- **THEN** an error is reported to the caller

### Requirement: Sign off keeps the language of the customer [SWHJ9-R-0427]
ID: SWHJ9-R-0427
Recovered from: LDG-L13-1-002
The system SHALL, on sign off, end the current session and start a new one that keeps the language (locale) the customer had in the old session, start the new session with a fresh working state, and show the sign-off result in that language. GIVEN the old session has no language WHEN signing off THEN the new session SHALL have no language either, and the sign-off SHALL still succeed without any check of that value.

#### Scenario: Language kept
ID: SWHJ9-R-0427.02
- **GIVEN** a signed-in customer whose session language is ja_JP
- **WHEN** the customer signs off
- **THEN** the old session no longer works and the new session has language ja_JP

#### Scenario: Fresh state
ID: SWHJ9-R-0427.03
- **GIVEN** a signed-in customer with items in the cart
- **WHEN** the customer signs off
- **THEN** the new session starts without the earlier state

#### Scenario: No language
ID: SWHJ9-R-0427.04
- **GIVEN** a signed-in customer whose session has no language
- **WHEN** the customer signs off
- **THEN** sign-off succeeds and the new session has no language

### Requirement: Keep one request-processing context per session [SWHJ9-R-0429]
ID: SWHJ9-R-0429
Recovered from: LDG-L13-1-004
The system SHALL give each user session its own request-processing context. WHEN the session has none, the system SHALL create one, store it in the session and use it; later requests in the same session SHALL reuse the stored one. GIVEN the context cannot be created or its service cannot be found, THEN the request SHALL fail with a general failure error carrying the message of the cause.

#### Scenario: Created on first use
ID: SWHJ9-R-0429.02
- **GIVEN** a new session
- **WHEN** the first request is processed
- **THEN** a context is created and kept in the session

#### Scenario: Reused
ID: SWHJ9-R-0429.03
- **GIVEN** a session that already has a context
- **WHEN** another request is processed
- **THEN** the same context is used and no new one is created

#### Scenario: Creation fails
ID: SWHJ9-R-0429.04
- **GIVEN** the context cannot be created
- **WHEN** a request is processed
- **THEN** the request fails with a general failure error that carries the message of the cause

#### Scenario: Service not found
ID: SWHJ9-R-0429.05
- **GIVEN** the service needed to create the context cannot be found
- **WHEN** a request is processed
- **THEN** the request fails with a general failure error that carries the message of the cause

### Requirement: Process one event at a time per session [SWHJ9-R-1511]
ID: SWHJ9-R-1511
Recovered from: LDG-L14-1-001
WHEN an event is handled for a user session, the system SHALL process it in the context that belongs to that session and return the resulting response to the caller. The system SHALL handle events of one session one at a time. IF processing the event fails with an event error, the system SHALL pass that same error to the caller.

#### Scenario: Event returns a response
ID: SWHJ9-R-1511.02
- **GIVEN** a user session exists
- **WHEN** an event is handled for that session
- **THEN** the response produced by processing the event is returned to the caller

#### Scenario: Event error reaches the caller
ID: SWHJ9-R-1511.03
- **GIVEN** processing of an event fails with an event error
- **WHEN** the event is handled for the session
- **THEN** the caller receives that same event error and no response

#### Scenario: Concurrent events are serialised
ID: SWHJ9-R-1511.04
- **GIVEN** two events are submitted for the same session at the same moment
- **WHEN** both are handled
- **THEN** one is processed completely before the other starts

### Requirement: Release the session context when the session ends [SWHJ9-R-0430]
ID: SWHJ9-R-0430
Recovered from: LDG-L14-1-002
The system SHALL, WHEN a user session is destroyed, release the request-processing context of that session. GIVEN the release fails, THEN the system SHALL ignore the failure for the user and only write it to the debug output. GIVEN the session has no component holder, THEN the system SHALL NOT check for this and the resulting error SHALL be passed to the caller, not hidden.

#### Scenario: Context released
ID: SWHJ9-R-0430.02
- **GIVEN** a session with a request-processing context
- **WHEN** the session is destroyed
- **THEN** the context is released

#### Scenario: Release fails
ID: SWHJ9-R-0430.03
- **GIVEN** releasing the context fails
- **WHEN** the session is destroyed
- **THEN** the user sees no error and the failure is written to the debug output

#### Scenario: No holder in session
ID: SWHJ9-R-0430.04
- **GIVEN** a session without a component holder
- **WHEN** the session is destroyed or an event is handled
- **THEN** an error reaches the caller

### Requirement: Process sign-on and log failures [SWHJ9-R-1512]
ID: SWHJ9-R-1512
Recovered from: LDG-L15-1-001
WHEN a user session becomes signed on (the signed-on marker of the session is set or replaced with the value true), the system SHALL process a sign-on event for the user name held in the session. Setting the marker to any other value, or to false, SHALL do nothing, and removing the marker SHALL do nothing. WHEN, after the event, the session holds no customer, the system SHALL store in the session the customer of the signed-on user. IF handling the sign-on event fails, the system SHALL record the failure in the application log with the user name and the cause, and sign-on SHALL still complete for the customer.

#### Scenario: Sign-on processes the event
ID: SWHJ9-R-1512.02
- **GIVEN** a session whose user name is set
- **WHEN** the session is marked as signed on with the value true
- **THEN** a sign-on event for that user name is processed and the session holds the customer afterwards

#### Scenario: Other values are ignored
ID: SWHJ9-R-1512.03
- **GIVEN** a session
- **WHEN** the signed-on marker is set to false, or another marker is set, or the signed-on marker is removed
- **THEN** no sign-on event is processed

#### Scenario: Failure is logged and sign-on completes
ID: SWHJ9-R-1512.04
- **GIVEN** handling the sign-on event fails
- **WHEN** the user signs on
- **THEN** the application log holds an entry with the user name and the cause, and the customer is signed on

### Requirement: Release session resources when a session ends [SWHJ9-R-1514]
ID: SWHJ9-R-1514
Recovered from: LDG-L15-1-004
WHEN a user session ends, the system SHALL release whatever it holds for that session, if anything is held. IF the release fails, the failure SHALL NOT be shown to the user and SHALL NOT stop the session from ending.

#### Scenario: Resources released
ID: SWHJ9-R-1514.02
- **GIVEN** a session holds resources
- **WHEN** the session ends
- **THEN** those resources are released

#### Scenario: Nothing held
ID: SWHJ9-R-1514.03
- **GIVEN** a session holds nothing
- **WHEN** the session ends
- **THEN** the session ends without error

#### Scenario: Release failure hidden
ID: SWHJ9-R-1514.04
- **GIVEN** releasing the resources fails
- **WHEN** the session ends
- **THEN** the user sees no error and the session is ended

### Requirement: Choose the screen from the last part of the address [SWHJ9-R-0432]
ID: SWHJ9-R-0432
Recovered from: LDG-L15-1-008
The system SHALL take the screen name as the part of the request address after the last `/`. GIVEN an address without `/`, THEN the whole address SHALL be the screen name. WHEN no mapping is found for the screen name, or the mapping is not for an action, THEN the system SHALL ignore the request silently: no action runs, no event is raised and no error is reported.

#### Scenario: Last part used
ID: SWHJ9-R-0432.02
- **GIVEN** a screen name that is mapped to an action and an address with several parts ending in that name
- **WHEN** a request for that address is made
- **THEN** the action mapped to that screen name runs

#### Scenario: Address without slash
ID: SWHJ9-R-0432.03
- **GIVEN** a screen name that is mapped to an action
- **WHEN** a request is made whose whole address is that name
- **THEN** the action mapped to that screen name runs

#### Scenario: No mapping
ID: SWHJ9-R-0432.04
- **GIVEN** a screen name with no mapping
- **WHEN** a request for it is made
- **THEN** no action runs, no event is raised and no error is reported

#### Scenario: Mapping is not an action
ID: SWHJ9-R-0432.05
- **GIVEN** a screen name whose mapping is not for an action
- **WHEN** a request for it is made
- **THEN** no action runs, no event is raised and no error is reported

### Requirement: Report a web action that cannot be loaded [SWHJ9-R-0434]
ID: SWHJ9-R-0434
Recovered from: LDG-L15-1-010
The system SHALL load and create the web action for a request WHEN a mapping exists and is for an action; otherwise it SHALL do nothing for that request. WHEN a web action cannot be loaded or created, the system SHALL record the failure in the application log and SHALL return an error response to the customer instead of silently ignoring the request.

#### Scenario: Action runs
ID: SWHJ9-R-0434.02
- **GIVEN** a mapping to a working action
- **WHEN** the request is made
- **THEN** the action is created and runs

#### Scenario: Action cannot be created
ID: SWHJ9-R-0434.03
- **GIVEN** a mapping to an action that cannot be loaded or created
- **WHEN** the request is made
- **THEN** the failure is recorded in the application log and the customer receives an error response

#### Scenario: No action mapping
ID: SWHJ9-R-0434.04
- **GIVEN** no mapping for the requested screen
- **WHEN** the request is made
- **THEN** no action runs

### Requirement: Fail when user data cannot be reached [SWHJ9-R-1519]
ID: SWHJ9-R-1519
Recovered from: LDG-L2-7-007
WHEN the sign-on service is set up for use, it SHALL obtain access to the stored user data. IF that access cannot be obtained, the system SHALL fail with an error whose message is `SignOnEJB Got naming exception! ` followed by the message of the underlying cause.

#### Scenario: User data reachable
ID: SWHJ9-R-1519.02
- **GIVEN** the stored user data is available
- **WHEN** the sign-on service is set up
- **THEN** it is ready for use and no error is raised

#### Scenario: User data unreachable
ID: SWHJ9-R-1519.03
- **GIVEN** the stored user data cannot be reached and the cause has the message `no such name`
- **WHEN** the sign-on service is set up
- **THEN** the system fails with an error whose message is `SignOnEJB Got naming exception! no such name`

### Requirement: Return the result of matching the supplied password (LDG-L2-7-008)
ID: SWHJ9-R-0092
Recovered from: LDG-L2-7-008
The system SHALL, WHEN the user is found by user name, return the result of matching the supplied password against the user's password. GIVEN the user is not found THEN the system SHALL return `false`, not an error.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0092.01
- **GIVEN** the user is not found
- **WHEN** the user is found by user name, return the result of matching the supplied password against the user's password
- **THEN** the system SHALL return `false`, not an error

### Requirement: Store passwords hashed and reject invalid users [SWHJ9-R-2949]
ID: SWHJ9-R-2949
Recovered from: LDG-L2-7-009
WHEN a user is created, the system SHALL store the password only as a salted one-way hash. The system SHALL reject creation with a clear error when the user name already exists or the input is invalid, and SHALL save nothing in that case.

#### Scenario: Password stored hashed
ID: SWHJ9-R-2949.02
- **GIVEN** a valid new user name and password
- **WHEN** the user is created
- **THEN** only a salted one-way hash of the password is stored

#### Scenario: Duplicate user name
ID: SWHJ9-R-2949.03
- **GIVEN** an existing user name
- **WHEN** a user with the same name is created
- **THEN** creation is rejected with a clear error and nothing is saved

#### Scenario: Invalid input
ID: SWHJ9-R-2949.04
- **GIVEN** an empty user name
- **WHEN** a user is created
- **THEN** creation is rejected with a clear error

### Requirement: Redirect after user creation [SWHJ9-R-2950]
ID: SWHJ9-R-2950
Recovered from: LDG-L3-7-015
WHEN a user is created successfully, the system SHALL mark the session as signed on and redirect to the originally requested address, or to the application home page when none is stored. WHEN user creation fails, the system SHALL redirect to the user creation error page. The system SHALL NOT write the user name together with the password, or the password, in readable form to any log. WHEN the sign-on service cannot be reached, the request SHALL fail with an error.

#### Scenario: Success with stored address
ID: SWHJ9-R-2950.02
- **GIVEN** a stored original address
- **WHEN** user creation succeeds
- **THEN** the user is signed on and redirected to that address

#### Scenario: Success without stored address
ID: SWHJ9-R-2950.03
- **GIVEN** no stored address
- **WHEN** user creation succeeds
- **THEN** the user is signed on and redirected to the home page

#### Scenario: Creation fails
ID: SWHJ9-R-2950.04
- **GIVEN** a user name already in use
- **WHEN** user creation is submitted
- **THEN** the user is redirected to the user creation error page

#### Scenario: No readable password in logs
ID: SWHJ9-R-2950.05
- **GIVEN** any user creation request
- **WHEN** the request is processed
- **THEN** no log shows the password in readable form

#### Scenario: Sign-on service unreachable
ID: SWHJ9-R-2950.06
- **GIVEN** the sign-on service cannot be reached
- **WHEN** user creation is submitted
- **THEN** the request fails with an error

### Requirement: Fail when sign-on service is unavailable in customer creation [SWHJ9-R-1521]
ID: SWHJ9-R-1521
Recovered from: LDG-L3-7-016
WHEN the user-creation page needs the sign-on service, the system SHALL obtain a ready instance of it. IF the service cannot be found or an instance cannot be created, the request SHALL fail with an error whose message is `Failed to Create SignOn EJB: caught ` followed by the cause.

#### Scenario: Service available
ID: SWHJ9-R-1521.02
- **GIVEN** the sign-on service is available
- **WHEN** a user is created through the page
- **THEN** the request continues with the service

#### Scenario: Service not found
ID: SWHJ9-R-1521.03
- **GIVEN** the sign-on service cannot be found
- **WHEN** a user is created through the page
- **THEN** the request fails with the message `Failed to Create SignOn EJB: caught ` followed by the cause

#### Scenario: Instance not created
ID: SWHJ9-R-1521.04
- **GIVEN** an instance of the sign-on service cannot be created
- **WHEN** a user is created through the page
- **THEN** the request fails with the message `Failed to Create SignOn EJB: caught ` followed by the cause

### Requirement: Submit sign-on form to the sign-on check [SWHJ9-R-1522]
ID: SWHJ9-R-1522
Recovered from: LDG-L3-8-001
The sign-on form SHALL send the entered credentials to the sign-on check, which validates them.

#### Scenario: Form submission reaches the check
ID: SWHJ9-R-1522.02
- **GIVEN** the sign-on form is shown
- **WHEN** the user submits the form
- **THEN** the credentials are sent to the sign-on check and validated

### Requirement: Fail startup when sign-on configuration is unusable [SWHJ9-R-0437]
ID: SWHJ9-R-0437
Recovered from: LDG-L3-8-003
The system SHALL, at start-up, load the sign-on page, the sign-on error page and the list of protected resources from its sign-on configuration. IF the sign-on configuration is missing or invalid THEN start-up SHALL fail with a logged error that names the configuration and the reason, and the system SHALL NOT run without a sign-on page or protected resources.

#### Scenario: Valid configuration
ID: SWHJ9-R-0437.02
- **GIVEN** The sign-on configuration lists a sign-on page, an error page and protected resources
- **WHEN** The system starts
- **THEN** The sign-on page, the error page and the protected resources are in effect

#### Scenario: Missing configuration
ID: SWHJ9-R-0437.03
- **GIVEN** The sign-on configuration is absent
- **WHEN** The system starts
- **THEN** Start-up fails and a logged error names the configuration and says it is missing

#### Scenario: Invalid configuration
ID: SWHJ9-R-0437.04
- **GIVEN** The sign-on configuration contains an invalid address or cannot be parsed
- **WHEN** The system starts
- **THEN** Start-up fails and a logged error names the configuration and the reason

### Requirement: Protect resources behind sign-on [SWHJ9-R-0438]
ID: SWHJ9-R-0438
Recovered from: LDG-L3-8-005
The system SHALL treat a request to the sign-on check address as a sign-on validation and SHALL NOT process it as an ordinary page request. For any other request, WHEN the user is signed on THEN the system SHALL let the request proceed. WHEN the user is not signed on and the requested address matches a protected resource THEN the system SHALL remember the requested address and show the sign-on page. WHEN the user is not signed on and the address matches no protected resource THEN the system SHALL let the request proceed. A request address with no path segment after its first one SHALL be neither a sign-on check nor a protected resource and SHALL proceed.

#### Scenario: Protected page when signed off
ID: SWHJ9-R-0438.02
- **GIVEN** The user is not signed on and the address matches a protected resource
- **WHEN** The user requests it
- **THEN** The sign-on page is shown and the requested address is remembered

#### Scenario: Protected page when signed on
ID: SWHJ9-R-0438.03
- **GIVEN** The user is signed on
- **WHEN** The user requests a protected resource
- **THEN** The resource is shown

#### Scenario: Unprotected page
ID: SWHJ9-R-0438.04
- **GIVEN** The user is not signed on
- **WHEN** The user requests an address that matches no protected resource
- **THEN** The page is shown

#### Scenario: Address without second segment
ID: SWHJ9-R-0438.05
- **GIVEN** The user is not signed on
- **WHEN** The request address has no slash after its first character
- **THEN** The request proceeds and is not treated as a sign-on check or a protected resource

### Requirement: Remember the user name only after a successful sign-on [SWHJ9-R-0439]
ID: SWHJ9-R-0439
Recovered from: LDG-L3-8-006
The system SHALL, WHEN the sign-on form is submitted, read the user name and the password from it and authenticate them. WHEN authentication succeeds and the remember-user-name option is present THEN the system SHALL set a cookie `bp_signon` holding the user name that lasts 2678400 seconds. WHEN authentication succeeds, the option is absent and the request has a `bp_signon` cookie THEN the system SHALL expire that cookie. WHEN authentication fails THEN the system SHALL leave the user's cookies unchanged.

#### Scenario: Remember on success
ID: SWHJ9-R-0439.02
- **GIVEN** Valid credentials and the remember option present
- **WHEN** The form is submitted
- **THEN** A `bp_signon` cookie with the user name and a lifetime of 2678400 seconds is set

#### Scenario: Forget on success
ID: SWHJ9-R-0439.03
- **GIVEN** Valid credentials, no remember option and an existing `bp_signon` cookie
- **WHEN** The form is submitted
- **THEN** The `bp_signon` cookie is expired

#### Scenario: Failure leaves cookies
ID: SWHJ9-R-0439.04
- **GIVEN** Wrong credentials, with or without the remember option
- **WHEN** The form is submitted
- **THEN** No cookie is set, changed or expired

### Requirement: Redirect after sign-on [SWHJ9-R-0440]
ID: SWHJ9-R-0440
Recovered from: LDG-L3-8-007
The system SHALL, WHEN authentication succeeds, record the user name and mark the user as signed on, then redirect to the address the user originally requested, or to the home page when none was stored. WHEN authentication fails THEN the system SHALL redirect to the sign-on error page.

#### Scenario: Return to requested page
ID: SWHJ9-R-0440.02
- **GIVEN** The user was sent to sign-on from a protected page
- **WHEN** Sign-on succeeds
- **THEN** The user is redirected to that page

#### Scenario: Home page fallback
ID: SWHJ9-R-0440.03
- **GIVEN** The user opened the sign-on page directly
- **WHEN** Sign-on succeeds
- **THEN** The user is redirected to the home page

#### Scenario: Failed sign-on
ID: SWHJ9-R-0440.04
- **GIVEN** Wrong credentials
- **WHEN** The form is submitted
- **THEN** The user is redirected to the sign-on error page

### Requirement: Fail when sign-on service is unavailable at sign-on [SWHJ9-R-1525]
ID: SWHJ9-R-1525
Recovered from: LDG-L3-8-008
WHEN the sign-on check needs the sign-on service, the system SHALL obtain a ready instance of it. IF the service cannot be found or an instance cannot be created, the request SHALL fail with an error whose message is `Failed to Create SignOn EJB: caught ` followed by the cause.

#### Scenario: Service obtained
ID: SWHJ9-R-1525.02
- **GIVEN** the sign-on service is available
- **WHEN** a user submits credentials
- **THEN** the credentials are checked with the service

#### Scenario: Service unavailable
ID: SWHJ9-R-1525.03
- **GIVEN** the sign-on service cannot be found or created
- **WHEN** a user submits credentials
- **THEN** the request fails with the message `Failed to Create SignOn EJB: caught ` followed by the cause

### Requirement: Create or update a customer from the submitted form [SWHJ9-R-1526]
ID: SWHJ9-R-1526
Recovered from: LDG-L5-2-002
WHEN the customer form is submitted with the requested action create, the system SHALL build a create-customer request from the submitted contact information, credit card and profile information. WHEN it is submitted with the requested action update, the system SHALL build an update-customer request from the same information. The system SHALL decide from the current request alone whether the user is signed on, and SHALL keep no state shared between customers. A newly created customer SHALL be signed on. An update SHALL leave the session unchanged.

#### Scenario: Create signs the customer on
ID: SWHJ9-R-1526.02
- **GIVEN** the customer form is submitted with the requested action create
- **WHEN** the customer is created
- **THEN** the new customer is signed on

#### Scenario: Update leaves the session unchanged
ID: SWHJ9-R-1526.03
- **GIVEN** the customer form is submitted with the requested action update
- **WHEN** the customer is updated
- **THEN** the session is not changed and the sign-on state stays as it was

#### Scenario: Simultaneous requests do not interfere
ID: SWHJ9-R-1526.04
- **GIVEN** one customer is creating an account while another is updating
- **WHEN** both requests run at the same time
- **THEN** only the creating customer is signed on

### Requirement: Require language and favorite category [SWHJ9-R-1527]
ID: SWHJ9-R-1527
Recovered from: LDG-L5-2-003
WHEN the customer form is submitted with a language or a favorite category that is blank after trimming, the system SHALL tell the customer which of these fields is missing (`Language`, `Favorite Category`) and SHALL NOT create or update the profile until they are supplied. The my-list preference SHALL be true when the my-list option is chosen and false when it is not. The banner preference SHALL be true when the banner option is chosen and false when it is not.

#### Scenario: Language missing
ID: SWHJ9-R-1527.02
- **GIVEN** the language is blank
- **WHEN** the form is submitted
- **THEN** the customer is told `Language` is missing and no profile is created or updated

#### Scenario: Both missing
ID: SWHJ9-R-1527.03
- **GIVEN** language and favorite category are both blank
- **WHEN** the form is submitted
- **THEN** the customer is told `Language` and `Favorite Category` are missing and nothing is saved

#### Scenario: Preferences from options
ID: SWHJ9-R-1527.04
- **GIVEN** language and favorite category are given, my-list is chosen and banners are not
- **WHEN** the form is submitted
- **THEN** the profile holds my-list true and banner false

### Requirement: Create an account with status, contact info and credit card [SWHJ9-R-2952]
ID: SWHJ9-R-2952
Recovered from: LDG-L6-2-011
WHEN an account is created with a status, contact info and a credit card, the system SHALL store the status and SHALL link the contact info and the credit card to the account.

#### Scenario: Account with details
ID: SWHJ9-R-2952.02
- **GIVEN** a status, a contact info and a credit card
- **WHEN** an account is created
- **THEN** the account holds the status and is linked to that contact info and credit card

### Requirement: Create contact info and credit card for a new account [SWHJ9-R-0443]
ID: SWHJ9-R-0443
Recovered from: LDG-L6-2-012
The system SHALL, after an account is created with a status only, set the status, create a contact info and a credit card and link them to the account. IF the contact info or the credit card cannot be created THEN the system SHALL fail the account creation with the error `ContactInfoEJB error: naming exception looking up contact info or credit card`.

#### Scenario: Account completed
ID: SWHJ9-R-0443.02
- **GIVEN** An account is created with a status
- **WHEN** Creation completes
- **THEN** The account has the status, a contact info and a credit card

#### Scenario: Contact info or card unavailable
ID: SWHJ9-R-0443.03
- **GIVEN** The contact info or the credit card cannot be created
- **WHEN** The account is created
- **THEN** Creation fails with the error `ContactInfoEJB error: naming exception looking up contact info or credit card`

### Requirement: Attach contact info and credit card to a new account [SWHJ9-R-1528]
ID: SWHJ9-R-1528
Recovered from: LDG-L6-2-013
WHEN an account is created with contact info and a credit card, the system SHALL attach that contact info and that credit card to the account.

#### Scenario: Account holds supplied data
ID: SWHJ9-R-1528.02
- **GIVEN** contact info and a credit card are supplied
- **WHEN** the account is created
- **THEN** the account shows exactly that contact info and that credit card

### Requirement: Store the account status as given [SWHJ9-R-2953]
ID: SWHJ9-R-2953
Recovered from: LDG-L6-2-017
The system SHALL store the status of an account as it is given, including no value, without checking its content.

#### Scenario: Any status stored
ID: SWHJ9-R-2953.02
- **GIVEN** an account created with the status `X`
- **WHEN** the account is read
- **THEN** its status is `X`

#### Scenario: No status given
ID: SWHJ9-R-2953.03
- **GIVEN** an account created with no status
- **WHEN** the account is read
- **THEN** it has no status

### Requirement: Create account and profile for a new customer [SWHJ9-R-0094]
ID: SWHJ9-R-0094
Recovered from: LDG-L7-5-009
The system SHALL, after a customer is created, create an account with the status Active and a profile with the default preferred language, the default favorite category, and the default my-list preference and banner preference, and SHALL link both to that customer. GIVEN the account or the profile cannot be created or reached WHEN the customer is created THEN the system SHALL fail the creation with an error whose message is `could not lookup ejb. Exception is ` followed by the cause.

#### Scenario: Account and profile created
ID: SWHJ9-R-0094.02
- **GIVEN** a new customer is created
- **WHEN** creation completes
- **THEN** the customer has an account with status Active and a profile with the default preferences, both linked to the customer

#### Scenario: Creation fails when account or profile cannot be reached
ID: SWHJ9-R-0094.03
- **GIVEN** the account or profile cannot be created or reached
- **WHEN** a customer is created
- **THEN** creation fails with an error whose message starts with `could not lookup ejb. Exception is ` followed by the cause

### Requirement: Removing a customer leaves account and profile [SWHJ9-R-0095]
ID: SWHJ9-R-0095
Recovered from: LDG-L7-5-016
The system SHALL allow a customer to be removed at any time, SHALL do nothing besides removing the customer, and SHALL NOT remove the account and the profile linked to that customer.

#### Scenario: Customer removed
ID: SWHJ9-R-0095.02
- **GIVEN** a customer with an account and a profile
- **WHEN** the customer is removed
- **THEN** the removal is accepted and the customer no longer exists

#### Scenario: Account and profile remain
ID: SWHJ9-R-0095.03
- **GIVEN** a customer with an account and a profile
- **WHEN** the customer is removed
- **THEN** the account and the profile still exist

### Requirement: Return the current customer [SWHJ9-R-0444]
ID: SWHJ9-R-0444
Recovered from: LDG-L8-1-007
The system SHALL return the customer of the current user, found by user id and remembered for later requests. IF the user id is not set THEN it SHALL fail with `ShoppingClientFacade: failed to look up name of customer: userId is not set`. IF a required service cannot be reached THEN it SHALL fail with `ShoppingClientFacade: failed to look up name of customer: caught ` followed by the cause. IF the customer search fails THEN that failure SHALL be passed on unchanged.

#### Scenario: Customer found
ID: SWHJ9-R-0444.02
- **GIVEN** A user id is set and the customer exists
- **WHEN** The customer is requested
- **THEN** The customer is returned

#### Scenario: No user id
ID: SWHJ9-R-0444.03
- **GIVEN** No user id is set
- **WHEN** The customer is requested
- **THEN** It fails with `ShoppingClientFacade: failed to look up name of customer: userId is not set`

#### Scenario: Service unreachable
ID: SWHJ9-R-0444.04
- **GIVEN** A required service cannot be reached
- **WHEN** The customer is requested
- **THEN** It fails with the message prefix `ShoppingClientFacade: failed to look up name of customer: caught ` plus the cause

#### Scenario: Search failure
ID: SWHJ9-R-0444.05
- **GIVEN** The customer search fails
- **WHEN** The customer is requested
- **THEN** The same failure is returned to the caller

### Requirement: Create a customer for a user id [SWHJ9-R-0445]
ID: SWHJ9-R-0445
Recovered from: LDG-L8-1-008
The system SHALL create a customer with the given user id and remember that user id only after the creation succeeded. IF creation fails THEN it SHALL fail with `ShoppingClientFacade: failed to create customer: caught ` followed by the cause. IF a required service cannot be reached THEN it SHALL fail with `ShoppingClientFacade: failed to look up name of customer: caught ` followed by the cause.

#### Scenario: Customer created
ID: SWHJ9-R-0445.02
- **GIVEN** A user id
- **WHEN** A customer is created
- **THEN** The customer exists and the user id is remembered

#### Scenario: Creation fails
ID: SWHJ9-R-0445.03
- **GIVEN** Creation of the customer fails
- **WHEN** A customer is created
- **THEN** It fails with `ShoppingClientFacade: failed to create customer: caught ` plus the cause and the user id is not remembered

#### Scenario: Service unreachable
ID: SWHJ9-R-0445.04
- **GIVEN** A required service cannot be reached
- **WHEN** A customer is created
- **THEN** It fails with `ShoppingClientFacade: failed to look up name of customer: caught ` plus the cause

### Requirement: Report account creation failures distinctly [SWHJ9-R-1536]
ID: SWHJ9-R-1536
Recovered from: LDG-L9-2-001
The system SHALL report a duplicate-account error only when the account already exists. IF the sign-on service cannot be found or cannot be set up, or the user cannot be created, the system SHALL report a distinct service-failure error that carries the underlying cause. For a lookup failure or a creation failure of the sign-on service, the cause text SHALL begin `Failed to Create SignOn EJB: caught `.

#### Scenario: Account exists
ID: SWHJ9-R-1536.02
- **GIVEN** an account already exists for the user name
- **WHEN** account creation is requested
- **THEN** a duplicate-account error is reported

#### Scenario: Sign-on service not reachable
ID: SWHJ9-R-1536.03
- **GIVEN** the sign-on service cannot be found
- **WHEN** account creation is requested
- **THEN** a service-failure error is reported carrying the cause, beginning `Failed to Create SignOn EJB: caught `, and it is not a duplicate-account error

#### Scenario: User not created
ID: SWHJ9-R-1536.04
- **GIVEN** the user cannot be created for a reason other than a duplicate
- **WHEN** account creation is requested
- **THEN** a service-failure error with the underlying cause is reported and it is not a duplicate-account error

### Requirement: Identify the shopper by the new user name [SWHJ9-R-2955]
ID: SWHJ9-R-2955
Recovered from: LDG-L9-2-002
WHEN a user is created successfully, the system SHALL use the user name as the user id of the shopper in the current session, and SHALL return no response. The system SHALL NOT validate the user name or password in this step.

#### Scenario: User id after creation
ID: SWHJ9-R-2955.02
- **GIVEN** a user was created with the name `anna`
- **WHEN** the session continues
- **THEN** the shopper of the session is identified by the user id `anna`

### Requirement: Update a customer's details [SWHJ9-R-0446]
ID: SWHJ9-R-0446
Recovered from: LDG-L9-2-003
The system SHALL, WHEN a customer is updated, copy the family name, given name, telephone, email, address fields, credit card number, type and expiry, and the profile preferences onto the customer, and set the session language from the preferred language. The system SHALL NOT validate the supplied contact, credit card or profile data. IF the customer to update cannot be found THEN the system SHALL stop, return a clear 'customer not found' error and change nothing.

#### Scenario: Update stored
ID: SWHJ9-R-0446.02
- **GIVEN** An existing customer
- **WHEN** An update with new contact, card and profile data is made
- **THEN** All those values are stored and the session language is the preferred language

#### Scenario: Customer not found
ID: SWHJ9-R-0446.03
- **GIVEN** The customer does not exist
- **WHEN** An update is made
- **THEN** A 'customer not found' error is returned and nothing is changed

#### Scenario: No validation
ID: SWHJ9-R-0446.04
- **GIVEN** An existing customer
- **WHEN** An update with unusual values is made
- **THEN** The values are stored as given

### Requirement: Remember the user and set locale at sign-on [SWHJ9-R-1537]
ID: SWHJ9-R-1537
Recovered from: LDG-L9-3-001
WHEN a user signs on, the system SHALL remember the user name as the identity of the user for the rest of the session. IF a customer profile is found for the user, the system SHALL set the session language and the shopping cart language to the preferred language of that profile.

#### Scenario: Locale from profile
ID: SWHJ9-R-1537.02
- **GIVEN** the profile of the user has preferred language `ja_JP`
- **WHEN** the user signs on
- **THEN** the session and the shopping cart use `ja_JP`

#### Scenario: User remembered
ID: SWHJ9-R-1537.03
- **GIVEN** a user signs on
- **WHEN** the customer is looked up later in the session
- **THEN** the lookup uses the user name given at sign-on

### Requirement: Sign-on without a customer profile [SWHJ9-R-2956]
ID: SWHJ9-R-2956
Recovered from: LDG-L9-3-002
WHEN a user signs on and the customer profile cannot be found, the system SHALL record the failure in the log and SHALL use the store's default locale for the session and the cart. Sign-on SHALL NOT fail because of it. The sign-on step SHALL NOT check the user name or password. WHEN the session has no shopper state, sign-on SHALL fail with an error.

#### Scenario: Profile missing
ID: SWHJ9-R-2956.02
- **GIVEN** a user whose profile cannot be found
- **WHEN** the user signs on
- **THEN** the failure is logged, the session and cart use the default locale and sign-on completes

#### Scenario: Profile found
ID: SWHJ9-R-2956.03
- **GIVEN** a user with a profile
- **WHEN** the user signs on
- **THEN** the session and cart use the preferred language of the profile

#### Scenario: No shopper state
ID: SWHJ9-R-2956.04
- **GIVEN** a session without shopper state
- **WHEN** sign-on is handled
- **THEN** it fails with an error

### Requirement: Create admin and supplier users with unique passwords [SWHJ9-R-2909]
ID: SWHJ9-R-2909
Recovered from: SETUP-CUSTOMER-ACCOUNT-SIGNON-BUSINESS-RULE-0001
The setup procedure SHALL create the user group `default` and add two users to it: `jps_admin` and `supplier`. It SHALL NOT use fixed credentials: each installation SHALL receive a generated or operator-supplied password for each of them, and each user SHALL have to change the password at first sign-in.

#### Scenario: Users and group created
ID: SWHJ9-R-2909.02
- **GIVEN** a fresh installation
- **WHEN** the setup procedure runs
- **THEN** group `default` exists and holds `jps_admin` and `supplier`

#### Scenario: Per-installation passwords
ID: SWHJ9-R-2909.03
- **GIVEN** two installations are set up
- **WHEN** the passwords are compared
- **THEN** they are not the same fixed value

#### Scenario: Change at first sign-in
ID: SWHJ9-R-2909.04
- **GIVEN** a user was created by setup
- **WHEN** the user signs in for the first time
- **THEN** the user must change the password before continuing

### Requirement: Show the duplicate account screen [SWHJ9-R-0447]
ID: SWHJ9-R-0447
Recovered from: PS-CUSTOMER-BUSI-0001
The system SHALL show the Duplicate Account screen WHEN account creation is rejected because an account already exists for the sign-on.

#### Scenario: Account already exists
ID: SWHJ9-R-0447.02
- **GIVEN** An account exists for the sign-on
- **WHEN** Another account is created for it
- **THEN** The Duplicate Account screen is shown

### Requirement: Which pages require sign-on [SWHJ9-R-2957]
ID: SWHJ9-R-2957
Recovered from: PS-CUSTOMER-BUSI-0002
The system SHALL show the sign-on form to users who are not signed on and the sign-on error page when sign-on fails. The system SHALL require sign-on, with no particular role, for the customer information screen, the customer action, the order information entry screen and the sign-on welcome screen.

#### Scenario: Protected page without sign-on
ID: SWHJ9-R-2957.02
- **GIVEN** a user not signed on
- **WHEN** the user requests the order information entry screen
- **THEN** the sign-on form is shown

#### Scenario: Any signed-on user
ID: SWHJ9-R-2957.03
- **GIVEN** a signed-on user without any special role
- **WHEN** the user requests the customer information screen
- **THEN** the screen is shown

#### Scenario: Failed sign-on
ID: SWHJ9-R-2957.04
- **GIVEN** wrong credentials
- **WHEN** the user signs on
- **THEN** the sign-on error page is shown

### Requirement: Show the sign-on form and the sign-on error screen [SWHJ9-R-2958]
ID: SWHJ9-R-2958
Recovered from: PS-SIGNON-SEC-0002
WHEN sign-on is required the system SHALL show the sign-on form screen, and WHEN sign-on fails it SHALL show the sign-on error screen titled `Sign On Error` in en_US.

#### Scenario: Sign-on required
ID: SWHJ9-R-2958.02
- **GIVEN** a user not signed on requesting a protected page
- **WHEN** the page is requested
- **THEN** the sign-on form screen is shown

#### Scenario: Sign-on fails
ID: SWHJ9-R-2958.03
- **GIVEN** wrong credentials with the language en_US
- **WHEN** the user signs on
- **THEN** the screen titled `Sign On Error` is shown

### Requirement: End a customer session after 15 minutes (signon.session.timeoutMinutes=15) (CONF-SIGNON-REQ-0001)
ID: SWHJ9-R-0395
Recovered from: CONF-SIGNON-REQ-0001
The system SHALL end a customer session after `15` minutes (`signon.session.timeoutMinutes=15`) and SHALL remember the username in a cookie named `bp_signon`.

#### Scenario: Behaviour as recorded
ID: SWHJ9-R-0395.01
- **GIVEN** the legacy behaviour recorded as CONF-SIGNON-REQ-0001 applies
- **WHEN** the described situation occurs
- **THEN** the system SHALL end a customer session after `15` minutes (`signon.session.timeoutMinutes=15`) and SHALL remember the username in a cookie named `bp_signon`.

### Requirement: Show the update customer screen [SWHJ9-R-0448]
ID: SWHJ9-R-0448
Recovered from: PS-CUSTOMER-SCRE-0001
The system SHALL provide the screen for updating customer information, composed of banner, sidebar, body, footer and my list, with the title `Update Account` in en_US, `顧客情報を更新` in ja_JP and `更新顾客信息` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0448.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Update Account`

#### Scenario: Japanese title
ID: SWHJ9-R-0448.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `顧客情報を更新`

#### Scenario: Chinese title
ID: SWHJ9-R-0448.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `更新顾客信息`

### Requirement: Show the create customer screen [SWHJ9-R-0449]
ID: SWHJ9-R-0449
Recovered from: PS-CUSTOMER-SCRE-0002
The system SHALL provide the screen for creating a customer, composed of banner, sidebar, body, footer and my list, with the title `Create Customer` in en_US, `Create Customer` in ja_JP and `创建用户` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0449.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Create Customer`

#### Scenario: Japanese title
ID: SWHJ9-R-0449.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `Create Customer`

#### Scenario: Chinese title
ID: SWHJ9-R-0449.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `创建用户`

### Requirement: Show the customer screen [SWHJ9-R-0450]
ID: SWHJ9-R-0450
Recovered from: PS-CUSTOMER-SCRE-0003
The system SHALL provide the customer information screen, composed of banner, sidebar, body, footer and my list, with the title `Customer` in en_US, `顧客情報` in ja_JP and `顾客信息` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0450.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Customer`

#### Scenario: Japanese title
ID: SWHJ9-R-0450.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `顧客情報`

#### Scenario: Chinese title
ID: SWHJ9-R-0450.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `顾客信息`

### Requirement: Show the sign off screen [SWHJ9-R-0451]
ID: SWHJ9-R-0451
Recovered from: PS-CUSTOMER-SCRE-0004
The system SHALL provide the sign-off screen, composed of banner, sidebar, body and footer, with the title `Sign Off` in en_US, `Sign Off` in ja_JP and `登出` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0451.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Sign Off`

#### Scenario: Japanese title
ID: SWHJ9-R-0451.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `Sign Off`

#### Scenario: Chinese title
ID: SWHJ9-R-0451.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `登出`

### Requirement: Show the welcome screen [SWHJ9-R-0452]
ID: SWHJ9-R-0452
Recovered from: PS-CUSTOMER-SCRE-0005
The system SHALL provide the welcome screen shown after sign-on, composed of banner, sidebar, body, footer and my list, with the title `Welcome` in en_US, `Welcome` in ja_JP and `欢迎` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0452.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Welcome`

#### Scenario: Japanese title
ID: SWHJ9-R-0452.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `Welcome`

#### Scenario: Chinese title
ID: SWHJ9-R-0452.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `欢迎`

### Requirement: Show the sign on screen [SWHJ9-R-0453]
ID: SWHJ9-R-0453
Recovered from: PS-CUSTOMER-SCRE-0006
The system SHALL provide the sign-on screen, composed of banner, sidebar, body and footer, with the title `Sign On` in en_US, `Sign On` in ja_JP and `登入` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0453.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Sign On`

#### Scenario: Japanese title
ID: SWHJ9-R-0453.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `Sign On`

#### Scenario: Chinese title
ID: SWHJ9-R-0453.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `登入`

### Requirement: Show the duplicate account screen title [SWHJ9-R-0454]
ID: SWHJ9-R-0454
Recovered from: PS-CUSTOMER-SCRE-0007
The system SHALL provide the duplicate-account screen, composed of banner, sidebar, body and footer, with the title `Duplicate Account` in en_US, `Duplicate Account` in ja_JP and `重复帐户` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0454.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Duplicate Account`

#### Scenario: Japanese title
ID: SWHJ9-R-0454.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `Duplicate Account`

#### Scenario: Chinese title
ID: SWHJ9-R-0454.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `重复帐户`

### Requirement: Show the create sign on screen [SWHJ9-R-0455]
ID: SWHJ9-R-0455
Recovered from: PS-CUSTOMER-SCRE-0008
The system SHALL provide the screen for creating a sign-on, composed of banner, sidebar, body and footer, with the title `Create Sign On` in en_US, `Create Sign On` in ja_JP and `登入：创建帐户` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0455.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Create Sign On`

#### Scenario: Japanese title
ID: SWHJ9-R-0455.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `Create Sign On`

#### Scenario: Chinese title
ID: SWHJ9-R-0455.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `登入：创建帐户`

### Requirement: Show the sign on error screen [SWHJ9-R-0456]
ID: SWHJ9-R-0456
Recovered from: PS-CUSTOMER-SCRE-0009
The system SHALL provide the sign-on error screen, composed of banner, sidebar, body and footer, with the title `Sign On Error` in en_US, `Sign On Error` in ja_JP and `登入错误` in zh_CN.

#### Scenario: English title
ID: SWHJ9-R-0456.02
- **GIVEN** The language is en_US
- **WHEN** The screen is shown
- **THEN** Its title is `Sign On Error`

#### Scenario: Japanese title
ID: SWHJ9-R-0456.03
- **GIVEN** The language is ja_JP
- **WHEN** The screen is shown
- **THEN** Its title is `Sign On Error`

#### Scenario: Chinese title
ID: SWHJ9-R-0456.04
- **GIVEN** The language is zh_CN
- **WHEN** The screen is shown
- **THEN** Its title is `登入错误`

### Requirement: Sign off and show the sign off screen [SWHJ9-R-0457]
ID: SWHJ9-R-0457
Recovered from: PS-CUSTOMER-WORK-0001
WHEN the user asks to sign off THEN the system SHALL process the sign-off and show the sign-off screen.

#### Scenario: Sign off
ID: SWHJ9-R-0457.02
- **GIVEN** A signed-on user
- **WHEN** The user asks to sign off
- **THEN** The user is signed off and the sign-off screen is shown

### Requirement: Start creating a user [SWHJ9-R-0458]
ID: SWHJ9-R-0458
Recovered from: PS-CUSTOMER-WORK-0002
WHEN the user asks to create a user THEN the system SHALL process the create-user event and show the create customer screen.

#### Scenario: Create user
ID: SWHJ9-R-0458.02
- **GIVEN** A visitor
- **WHEN** The visitor asks to create a user
- **THEN** The create customer screen is shown

### Requirement: Show the main screen after creating a customer [SWHJ9-R-0459]
ID: SWHJ9-R-0459
Recovered from: PS-CUSTOMER-WORK-0003
WHEN a customer-creation request completes with the outcome that the user goes to the main screen THEN the system SHALL show the main screen.

#### Scenario: Main screen
ID: SWHJ9-R-0459.02
- **GIVEN** A customer-creation request that completes with the main-screen outcome
- **WHEN** The request completes
- **THEN** The main screen is shown

### Requirement: Show the customer screen on request [SWHJ9-R-0460]
ID: SWHJ9-R-0460
Recovered from: PS-CUSTOMER-WORK-0004
WHEN the user asks for customer information THEN the system SHALL process the customer event and show the customer screen.

#### Scenario: Customer information
ID: SWHJ9-R-0460.02
- **GIVEN** A user
- **WHEN** The user asks for customer information
- **THEN** The customer screen is shown

### Requirement: Show the result of account validation [SWHJ9-R-2959]
ID: SWHJ9-R-2959
Recovered from: WAF-ACC-WF-0001
WHEN a new account request is validated and the account is created, the system SHALL show the account-created screen. WHEN form data is missing, the system SHALL show the missing-form-data screen.

#### Scenario: Account created
ID: SWHJ9-R-2959.02
- **GIVEN** complete valid form data
- **WHEN** the account request is validated at `/validatenewaccount`
- **THEN** the account-created screen is shown

#### Scenario: Missing form data
ID: SWHJ9-R-2959.03
- **GIVEN** incomplete form data
- **WHEN** the account request is validated at `/validatenewaccount`
- **THEN** the missing-form-data screen is shown

### Requirement: Show the account updated screen [SWHJ9-R-0461]
ID: SWHJ9-R-0461
Recovered from: WAF-ACC-WF-0002
WHEN the user submits an account update THEN the system SHALL process the account data and show the `Account Updated` screen. WHEN form data is missing THEN the system SHALL show the missing-form-data screen.

#### Scenario: Account update
ID: SWHJ9-R-0461.02
- **GIVEN** An account update with form data
- **WHEN** It is submitted
- **THEN** The `Account Updated` screen is shown

#### Scenario: Missing form data
ID: SWHJ9-R-0461.03
- **GIVEN** A submission with missing form data
- **WHEN** It is submitted
- **THEN** The missing-form-data screen is shown

### Requirement: Show the right screen for each failure [SWHJ9-R-0462]
ID: SWHJ9-R-0462
Recovered from: WAF-ERR-REQ-0001
WHEN sign-in fails THEN the system SHALL show the sign-in error screen. WHEN an account already exists THEN the system SHALL show the duplicate account screen. WHEN any other general failure occurs THEN the system SHALL show the error screen.

#### Scenario: Failed sign-in
ID: SWHJ9-R-0462.02
- **GIVEN** Wrong credentials
- **WHEN** The user signs in
- **THEN** The sign-in error screen is shown

#### Scenario: Duplicate account
ID: SWHJ9-R-0462.03
- **GIVEN** An account already exists
- **WHEN** It is created again
- **THEN** The duplicate account screen is shown

#### Scenario: General failure
ID: SWHJ9-R-0462.04
- **GIVEN** A general failure
- **WHEN** It occurs during a request
- **THEN** The error screen is shown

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

### Requirement: Default, sign-in and sign-in error screens [SWHJ9-R-0465]
ID: SWHJ9-R-0465
Recovered from: WAF-NAV-WF-0001
The system SHALL show the main screen by default, the sign-in screen when sign-in is required, and the sign-in error screen when sign-in fails.

#### Scenario: Default
ID: SWHJ9-R-0465.02
- **GIVEN** No specific screen is requested
- **WHEN** The user opens the store
- **THEN** The main screen is shown

#### Scenario: Sign-in required
ID: SWHJ9-R-0465.03
- **GIVEN** Sign-in is required
- **WHEN** The user asks for it
- **THEN** The sign-in screen is shown

#### Scenario: Sign-in failed
ID: SWHJ9-R-0465.04
- **GIVEN** Wrong credentials
- **WHEN** The user signs in
- **THEN** The sign-in error screen is shown

### Requirement: Show the account created screen [SWHJ9-R-0466]
ID: SWHJ9-R-0466
Recovered from: WAF-SCR-SCREEN-0009
The system SHALL provide the account-created screen with the page title `Account Created`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0466.02
- **GIVEN** An account was created
- **WHEN** The screen is shown
- **THEN** Its page title is `Account Created`

### Requirement: Show the account updated screen with its title [SWHJ9-R-0467]
ID: SWHJ9-R-0467
Recovered from: WAF-SCR-SCREEN-0010
The system SHALL provide the account-updated screen with the page title `Account Updated`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0467.02
- **GIVEN** An account was updated
- **WHEN** The screen is shown
- **THEN** Its page title is `Account Updated`

### Requirement: Show the create new account screen [SWHJ9-R-0468]
ID: SWHJ9-R-0468
Recovered from: WAF-SCR-SCREEN-0011
The system SHALL provide the create-account screen with the page title `Create New Account`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0468.02
- **GIVEN** A visitor asks to create an account
- **WHEN** The screen is shown
- **THEN** Its page title is `Create New Account`

### Requirement: Show the edit account screen [SWHJ9-R-0469]
ID: SWHJ9-R-0469
Recovered from: WAF-SCR-SCREEN-0012
The system SHALL provide the edit-account screen with the page title `Edit Account`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0469.02
- **GIVEN** A signed-on user asks to edit the account
- **WHEN** The screen is shown
- **THEN** Its page title is `Edit Account`

### Requirement: Show the duplicate account error screen [SWHJ9-R-0470]
ID: SWHJ9-R-0470
Recovered from: WAF-SCR-SCREEN-0021
The system SHALL provide the duplicate-account screen with the page title `Duplicate Account Error`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0470.02
- **GIVEN** Account creation was rejected as a duplicate
- **WHEN** The screen is shown
- **THEN** Its page title is `Duplicate Account Error`

### Requirement: Show the sign in screen [SWHJ9-R-0471]
ID: SWHJ9-R-0471
Recovered from: WAF-SCR-SCREEN-0022
The system SHALL provide the sign-in screen with the page title `Sign In`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0471.02
- **GIVEN** Sign-in is required
- **WHEN** The screen is shown
- **THEN** Its page title is `Sign In`

### Requirement: Show the sign in success screen [SWHJ9-R-0472]
ID: SWHJ9-R-0472
Recovered from: WAF-SCR-SCREEN-0023
The system SHALL provide the sign-in-success screen with the page title `Welcome`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0472.02
- **GIVEN** A user signed in
- **WHEN** The screen is shown
- **THEN** Its page title is `Welcome`

### Requirement: Show the sign in error screen [SWHJ9-R-0473]
ID: SWHJ9-R-0473
Recovered from: WAF-SCR-SCREEN-0024
The system SHALL provide the sign-in-error screen with the page title `Sign In`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0473.02
- **GIVEN** Sign-in failed
- **WHEN** The screen is shown
- **THEN** Its page title is `Sign In`

### Requirement: Show the sign out screen [SWHJ9-R-0474]
ID: SWHJ9-R-0474
Recovered from: WAF-SCR-SCREEN-0025
The system SHALL provide the sign-out screen with the page title `Sign Off`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0474.02
- **GIVEN** A user signed out
- **WHEN** The screen is shown
- **THEN** Its page title is `Sign Off`

### Requirement: Sign out and show the sign out screen [SWHJ9-R-0475]
ID: SWHJ9-R-0475
Recovered from: WAF-SGN-WF-0001
WHEN the user asks to sign out THEN the system SHALL process the sign-out and show the sign-out screen.

#### Scenario: Sign out
ID: SWHJ9-R-0475.02
- **GIVEN** A signed-in user
- **WHEN** The user asks to sign out
- **THEN** The user is signed out and the sign-out screen is shown

### Requirement: Show the screen for the sign in result [SWHJ9-R-0476]
ID: SWHJ9-R-0476
Recovered from: WAF-SGN-WF-0002
WHEN a user submits sign-in credentials THEN the system SHALL show the sign-in-success screen if sign-in succeeds and the sign-in-error screen if it fails.

#### Scenario: Sign-in succeeds
ID: SWHJ9-R-0476.02
- **GIVEN** Valid credentials
- **WHEN** They are submitted
- **THEN** The sign-in-success screen is shown

#### Scenario: Sign-in fails
ID: SWHJ9-R-0476.03
- **GIVEN** Wrong credentials
- **WHEN** They are submitted
- **THEN** The sign-in-error screen is shown

### Requirement: Store accounts with status, contact and card [SWHJ9-R-0006]
ID: SWHJ9-R-0006
Recovered from: DDL-DM-ENT-0006
The system SHALL store each account under a unique account id of at most 40 characters, with a status of at most 20 characters, a contact record and a credit card record. All of these are required. The system SHALL accept an account only when the contact record and the credit card record it points to exist.

#### Scenario: Store a complete account
ID: SWHJ9-R-0006.02
- **GIVEN** a stored contact record and a stored credit card record
- **WHEN** an account is saved with an account id, a status, and those two records
- **THEN** the account is stored and can be read back with the same values

#### Scenario: Reject missing status
ID: SWHJ9-R-0006.03
- **GIVEN** a stored contact record and a stored credit card record
- **WHEN** an account is saved without a status
- **THEN** the save is refused and nothing is stored

#### Scenario: Reject unknown credit card
ID: SWHJ9-R-0006.04
- **GIVEN** a stored contact record and no credit card record with the given identity
- **WHEN** an account is saved pointing to that credit card
- **THEN** the save is refused and nothing is stored

#### Scenario: Reject too long account id
ID: SWHJ9-R-0006.05
- **GIVEN** a complete account
- **WHEN** the account id is 41 characters long
- **THEN** the save is refused

### Requirement: Store customers linked to sign-on user, account and profile [SWHJ9-R-0007]
ID: SWHJ9-R-0007
Recovered from: DDL-DM-ENT-0007
The system SHALL store each customer under a unique user id of at most 50 characters, together with the account and the profile of that customer. Account and profile are required. The system SHALL accept a customer only when its user id belongs to an existing sign-on user and the account and the profile it points to exist.

#### Scenario: Store a complete customer
ID: SWHJ9-R-0007.02
- **GIVEN** an existing sign-on user, an existing account and an existing profile
- **WHEN** a customer is saved with the user name of that sign-on user and those two records
- **THEN** the customer is stored and can be read back

#### Scenario: Reject unknown sign-on user
ID: SWHJ9-R-0007.03
- **GIVEN** no sign-on user with the given user name
- **WHEN** a customer is saved with that user id
- **THEN** the save is refused and nothing is stored

#### Scenario: Reject missing profile
ID: SWHJ9-R-0007.04
- **GIVEN** an existing sign-on user and an existing account
- **WHEN** a customer is saved without a profile
- **THEN** the save is refused and nothing is stored

#### Scenario: Reject too long user id
ID: SWHJ9-R-0007.05
- **GIVEN** a complete customer
- **WHEN** the user id is 51 characters long
- **THEN** the save is refused

### Requirement: Store sign-on users without readable passwords [SWHJ9-R-0072]
ID: SWHJ9-R-0072
Recovered from: DDL3-SIGNON-0001
The system SHALL store each sign-on user under a unique user name of at most 50 characters, and a password. The system SHALL NEVER store a password in readable form: it SHALL store only a salted one-way hash of it and, at sign-on, SHALL compare the hash of the supplied password with the stored hash.

#### Scenario: Password is not readable in storage
ID: SWHJ9-R-0072.02
- **GIVEN** a new sign-on user is saved with password `secret1`
- **WHEN** the stored data of that user is inspected
- **THEN** the text `secret1` appears nowhere in it and only a salted hash is held

#### Scenario: Sign on with the right password
ID: SWHJ9-R-0072.03
- **GIVEN** a stored sign-on user
- **WHEN** the user signs on with the original password
- **THEN** the hashes match and sign-on succeeds

#### Scenario: Sign on with a wrong password
ID: SWHJ9-R-0072.04
- **GIVEN** a stored sign-on user
- **WHEN** the user signs on with another password
- **THEN** sign-on is refused

#### Scenario: Same password gives different hashes
ID: SWHJ9-R-0072.05
- **GIVEN** two sign-on users saved with the same password
- **WHEN** their stored hashes are compared
- **THEN** the hashes differ

#### Scenario: Duplicate user name refused
ID: SWHJ9-R-0072.06
- **GIVEN** a stored sign-on user named U1
- **WHEN** another user named U1 is saved
- **THEN** the save is refused

### Requirement: Store user profiles [SWHJ9-R-0013]
ID: SWHJ9-R-0013
Recovered from: DDL3-PROFILE-0001
The system SHALL store each user profile under a unique identifier of at most 40 characters, with a preferred language of at most 10 characters, an optional favorite category of at most 10 characters, and a my-list preference and a banner preference, each a numeric flag. Identifier, preferred language and both preferences are required. The favorite category SHALL NOT have to match any other stored value.

#### Scenario: Store a profile without favorite category
ID: SWHJ9-R-0013.02
- **GIVEN** no profile with identifier P1
- **WHEN** a profile P1 is saved with language en_US and both preferences set and no favorite category
- **THEN** the profile is stored

#### Scenario: Reject duplicate identifier
ID: SWHJ9-R-0013.03
- **GIVEN** a stored profile P1
- **WHEN** another profile P1 is saved
- **THEN** the save is refused

#### Scenario: Reject missing preferred language
ID: SWHJ9-R-0013.04
- **GIVEN** a profile without a preferred language
- **WHEN** it is saved
- **THEN** the save is refused

#### Scenario: Reject missing preference flag
ID: SWHJ9-R-0013.05
- **GIVEN** a profile without a banner preference
- **WHEN** it is saved
- **THEN** the save is refused
