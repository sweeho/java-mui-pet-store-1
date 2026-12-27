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

### Requirement: Accept administrator page requests only over encryption [SWHJ9-R-2936]
ID: SWHJ9-R-2936
Recovered from: LDG-L0-6-009
The system SHALL accept requests to the administrator pages, including the login form and the administrator request processing page, only over an encrypted connection, except the logout page, which any caller may request over any connection. A request to any other administrator page made over a plain connection SHALL be redirected to the secure address or refused. A user MUST hold the role `administrator` to use the administrator request processing page.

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

#### Scenario: Logout page over a plain connection
ID: SWHJ9-R-2936.05
- **GIVEN** a caller who is not signed in uses a plain connection
- **WHEN** the caller requests the administrator logout page
- **THEN** the system ends the session and shows the start page without redirecting or refusing the request

#### Scenario: Other administrator page over a plain connection
ID: SWHJ9-R-2936.06
- **GIVEN** a plain connection
- **WHEN** the caller requests the administrator request processing page
- **THEN** the request is redirected to the secure address or refused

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

### Requirement: Expire storefront sessions after 15 minutes [SWHJ9-R-0076]
ID: SWHJ9-R-0076
Recovered from: LDG-L0-22-020
The system SHALL expire storefront sessions after `15` minutes.

#### Scenario: Idle supplier session
ID: SWHJ9-R-0076.02
- **GIVEN** a supplier session idle for 20 minutes
- **WHEN** the next request arrives
- **THEN** the 15 minute storefront limit does not apply to it

#### Scenario: Storefront session past the limit
ID: SWHJ9-R-0076.03
- **GIVEN** a storefront session with no request for 16 minutes
- **WHEN** the next request arrives
- **THEN** the session has expired

#### Scenario: Storefront session within the limit
ID: SWHJ9-R-0076.04
- **GIVEN** a storefront session with no request for 14 minutes
- **WHEN** the next request arrives
- **THEN** the session is still valid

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

### Requirement: Show the credit card section on the customer edit page [SWHJ9-R-2914]
ID: SWHJ9-R-2914
Recovered from: LDG-L0-26-003
The system SHALL show a `Credit Card Information` section with `Card Number` (visible width 30, at most 30 characters, validated, showing the stored card number masked with only the last four digits visible; the stored number SHALL be replaced only if the user enters a new one) and a `Card Type` dropdown offering `Java(TM) Card`, `Duke Express` and `Meow Card`. It SHALL show `Card Expiry Date` with months `01` to `12` and a year list that starts at the current year and covers the next several years (for example ten), with the current values preselected. A stored expiry year inside that range SHALL be preselected.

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

#### Scenario: Month choices
ID: SWHJ9-R-2914.06
- **GIVEN** the page is shown
- **WHEN** the expiry month select is opened
- **THEN** months 01 to 12 are offered and the stored month is preselected

#### Scenario: Card types
ID: SWHJ9-R-2914.04
- **GIVEN** the page is shown
- **WHEN** the card type dropdown is opened
- **THEN** it offers Java(TM) Card, Duke Express and Meow Card

#### Scenario: Card number is masked on edit
ID: SWHJ9-R-2914.05
- **GIVEN** a customer with a stored card number
- **WHEN** the edit page is shown
- **THEN** the card number input shows only the last four digits, and the stored number is kept unless a new number is entered

#### Scenario: New card number replaces the stored one
ID: SWHJ9-R-2914.07
- **GIVEN** a customer with a stored card number
- **WHEN** the customer enters a new card number and submits
- **THEN** the new number is stored

### Requirement: Screen: Show Profile Information with a language dropdown after (LDG-L0-26-004)
ID: SWHJ9-R-1414
Recovered from: LDG-L0-26-004
The system SHALL show `Profile Information` with a language dropdown after `I want MyPetStore to be in` offering `en_US` English, `ja_JP` Japanese, `zh_CN` Chinese; a favorite category dropdown after `My favorite category is` offering BIRDS Birds, CATS Cats, DOGS Dogs, FISH Fish, REPTILES Reptiles; a MyList checkbox checked per profile preference with `Yes, I want to enable the MyList feature.` and `MyList makes your favorite items and categories more prominent as you shop.`; and a banner checkbox checked per profile preference with `Yes, I want to enable the pet tips banners.` and `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`

#### Scenario: Screen contract
ID: SWHJ9-R-1414.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-26-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show `Profile Information` with a language dropdown after `I want MyPetStore to be in` offering `en_US` English, `ja_JP` Japanese, `zh_CN` Chinese; a favorite category dropdown after `My favorite category is` offering BIRDS Birds, CATS Cats, DOGS Dogs, FISH Fish, REPTILES Reptiles; a MyList checkbox checked per profile preference with `Yes, I want to enable the MyList feature.` and `MyList makes your favorite items and categories more prominent as you shop.`; and a banner checkbox checked per profile preference with `Yes, I want to enable the pet tips banners.` and `Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.`

### Requirement: Show customer values as text and alert on empty fields [SWHJ9-R-2915]
ID: SWHJ9-R-2915
Recovered from: LDG-L0-26-005
The system SHALL escape customer values so that they are shown as text when it prefills a form. The page SHALL apply no client-side required or format rules beyond the validation of the fields, and WHEN a validated field is empty on submit SHALL show the alert `<fieldName> is empty.`

#### Scenario: Markup is shown as text
ID: SWHJ9-R-2915.02
- **GIVEN** a customer name contains `<b>x</b>`
- **WHEN** the form is prefilled
- **THEN** the characters are shown as text and are not interpreted as markup

#### Scenario: Empty validated field on submit
ID: SWHJ9-R-2915.05
- **GIVEN** the customer edit form with an empty validated field
- **WHEN** the form is submitted
- **THEN** the alert naming that field followed by `is empty.` is shown and the submit is blocked

#### Scenario: Empty field that is not validated
ID: SWHJ9-R-2915.06
- **GIVEN** the customer edit form with an empty field that is not validated
- **WHEN** the form is submitted
- **THEN** no alert is shown and the form is submitted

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

### Requirement: Screen: Display on the signed-out page You are signed (LDG-L0-39-003)
ID: SWHJ9-R-1423
Recovered from: LDG-L0-39-003
The system SHALL display on the signed-out page `You are signed out.`, `Thank you for shopping.` and `You may sign in again.`, where `sign in` is a link to the sign-on welcome screen.

#### Scenario: Screen contract
ID: SWHJ9-R-1423.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-39-003 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL display on the signed-out page `You are signed out.`, `Thank you for shopping.` and `You may sign in again.`, where `sign in` is a link to the sign-on welcome screen.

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

### Requirement: Show the Chinese credit card section [SWHJ9-R-1426]
ID: SWHJ9-R-1426
Recovered from: LDG-L0-41-006
The system SHALL show a credit card section `信用卡信息` with a type select with options `Java(TM) Card`, `Duke Express` and `Meow Card`; the third option SHALL show and submit the same name, `Meow Card`. The system SHALL show card number `卡号` (max 30, default `0100-0001-0001`). The system SHALL show expiry `有效期限` with year options starting at the current year and covering the next ten years, and month options `01` to `12`.

#### Scenario: Third card type shows what it submits
ID: SWHJ9-R-1426.02
- **GIVEN** the Chinese form is shown
- **WHEN** the user selects the third card type and submits
- **THEN** the option was shown as Meow Card and the stored card type is Meow Card

#### Scenario: Card type options
ID: SWHJ9-R-1426.06
- **GIVEN** the Chinese form is shown
- **WHEN** the user opens the card type select
- **THEN** it offers Java(TM) Card, Duke Express and Meow Card

#### Scenario: Card number default
ID: SWHJ9-R-1426.03
- **GIVEN** the form is shown
- **WHEN** the user looks at the card number
- **THEN** it shows 0100-0001-0001 and accepts at most 30 characters

#### Scenario: Month choices
ID: SWHJ9-R-1426.07
- **GIVEN** the form is shown
- **WHEN** the user opens the expiry month select
- **THEN** months 01 to 12 are offered

#### Scenario: Year list on the Chinese account form
ID: SWHJ9-R-1426.05
- **GIVEN** the Chinese account form is shown in 2026
- **WHEN** the expiry year select is opened
- **THEN** it offers 2026 to 2036 and no past year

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

### Requirement: Restrict administrator pages to administrators over encryption [SWHJ9-R-2932]
ID: SWHJ9-R-2932
Recovered from: LDG-L0-53-010
The system SHALL serve every administrator page, including the data population page and the administrator request processing page, only to users who have signed in with the role `administrator`, and only over an encrypted connection. The login form, its error page and the logout page are the exceptions: any caller may request them, the login form and its error page only over an encrypted connection. A request to any other administrator page without an administrator login SHALL be refused or sent to the login form.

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

#### Scenario: Login form over a plain connection
ID: SWHJ9-R-2932.07
- **GIVEN** a caller on an unencrypted connection
- **WHEN** the caller requests the administrator login form
- **THEN** the form is not served

#### Scenario: Login form over an encrypted connection
ID: SWHJ9-R-2932.08
- **GIVEN** a caller who is not signed in on an encrypted connection
- **WHEN** the caller requests the administrator login form
- **THEN** the form is served

#### Scenario: Logout without login
ID: SWHJ9-R-2932.06
- **GIVEN** a caller who is not signed in
- **WHEN** the caller requests the logout page
- **THEN** the page is served and no login is demanded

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

### Requirement: Restrict contact information and address access [SWHJ9-R-2937]
ID: SWHJ9-R-2937
Recovered from: LDG-L0-64-015
The system SHALL allow only signed-in users to view or change existing contact information and addresses: a customer SHALL be able to view and change their own, with no particular role needed, and a user with the role administrator SHALL be able to view and change those of any customer. The system SHALL refuse every other request to view or change them. The system SHALL allow a visitor who is not signed in to register a new account together with its contact information. Every operation that creates, changes or removes contact information or an address SHALL complete fully or have no effect at all.

#### Scenario: Customer views own contact information
ID: SWHJ9-R-2937.06
- **GIVEN** a signed-in customer without any particular role
- **WHEN** the customer views their own contact information and address
- **THEN** the system shows them

#### Scenario: Customer changes own address
ID: SWHJ9-R-2937.07
- **GIVEN** a signed-in customer without any particular role
- **WHEN** the customer changes their own address
- **THEN** the system stores the new address

#### Scenario: Customer refused for another customer
ID: SWHJ9-R-2937.08
- **GIVEN** a signed-in customer who is not an administrator
- **WHEN** the customer tries to view or change the contact information of another customer
- **THEN** the system refuses the request and nothing is shown or changed

#### Scenario: Administrator accesses any customer
ID: SWHJ9-R-2937.09
- **GIVEN** a user signed in with the role administrator
- **WHEN** the user views or changes the contact information and address of any customer
- **THEN** the system shows or stores them

#### Scenario: Visitor refused for existing data
ID: SWHJ9-R-2937.10
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor tries to view or change existing contact information or an address
- **THEN** the system refuses the request

#### Scenario: Visitor registers a new account
ID: SWHJ9-R-2937.11
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor registers a new account with contact information
- **THEN** the system accepts the registration and stores the contact information

#### Scenario: Failed change leaves nothing behind
ID: SWHJ9-R-2937.12
- **GIVEN** a signed-in customer changing their contact information and address together
- **WHEN** part of the change fails
- **THEN** nothing of the change is saved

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

### Requirement: Restrict customer data to its owner and administrators [SWHJ9-R-2938]
ID: SWHJ9-R-2938
Recovered from: LDG-L0-68-014
The system SHALL allow existing customer, account, profile, address, contact information and credit card data to be read or changed only by the customer it belongs to or by a user with the role administrator. The system SHALL refuse every other caller, who can neither read nor change that data. The system SHALL allow a visitor who is not signed in to register a new account.

#### Scenario: Owner reads own data
ID: SWHJ9-R-2938.05
- **GIVEN** a signed-in customer
- **WHEN** the customer reads their own account, profile, address, contact information or credit card data
- **THEN** the system shows the data

#### Scenario: Owner changes own data
ID: SWHJ9-R-2938.06
- **GIVEN** a signed-in customer
- **WHEN** the customer changes their own profile or credit card data
- **THEN** the system stores the change

#### Scenario: Administrator reads and changes any data
ID: SWHJ9-R-2938.07
- **GIVEN** a user signed in with the role administrator
- **WHEN** the user reads or changes the data of any customer
- **THEN** the system shows or stores it

#### Scenario: Other customer refused
ID: SWHJ9-R-2938.08
- **GIVEN** a signed-in customer who is not an administrator
- **WHEN** the customer tries to read or change the data of another customer
- **THEN** the system refuses the request and nothing is shown or changed

#### Scenario: Visitor refused
ID: SWHJ9-R-2938.09
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor tries to read or change existing customer, account, profile, address, contact information or credit card data
- **THEN** the system refuses the request

#### Scenario: Visitor registers a new account
ID: SWHJ9-R-2938.10
- **GIVEN** a visitor who is not signed in
- **WHEN** the visitor registers a new account
- **THEN** the system accepts the registration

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

### Requirement: Start a fresh session on sign off keeping the language [SWHJ9-R-0427]
ID: SWHJ9-R-0427
Recovered from: LDG-L13-1-002
The system SHALL, on sign off, end the current session and start a new one that keeps the language (locale) the customer had in the old session, start the new session with a fresh working state, and show the sign-off result in that language. GIVEN the old session has no language WHEN signing off THEN the new session SHALL use the default language, and the sign-off SHALL still succeed without any check of that value.

#### Scenario: Language kept
ID: SWHJ9-R-0427.02
- **GIVEN** a signed-in customer whose session language is ja_JP
- **WHEN** the customer signs off
- **THEN** the old session no longer works, the new session has language ja_JP and the sign-off result is shown in ja_JP

#### Scenario: Fresh state
ID: SWHJ9-R-0427.03
- **GIVEN** a signed-in customer with items in the cart
- **WHEN** the customer signs off
- **THEN** the new session starts without the earlier state

#### Scenario: No language uses the default
ID: SWHJ9-R-0427.06
- **GIVEN** a session that has no language
- **WHEN** the user signs off
- **THEN** the sign-off succeeds and the new session has the default language

### Requirement: Sign on and redirect after user creation [SWHJ9-R-2950]
ID: SWHJ9-R-2950
Recovered from: LDG-L3-7-015
WHEN a user is created successfully, the system SHALL mark the session as signed on and redirect to the originally requested address, or to the application home page when none is stored or when the stored address is the customer page. WHEN user creation fails, the system SHALL redirect to the user creation error page. The system SHALL NOT write the user name together with the password, or the password, in readable form to any log. WHEN the sign-on service cannot be reached, the request SHALL fail with an error.

#### Scenario: Success with stored address
ID: SWHJ9-R-2950.02
- **GIVEN** a stored original address that is not the customer page
- **WHEN** user creation succeeds
- **THEN** the user is signed on and redirected to that address

#### Scenario: Success without stored address
ID: SWHJ9-R-2950.03
- **GIVEN** no stored address
- **WHEN** user creation succeeds
- **THEN** the user is signed on and redirected to the home page

#### Scenario: Customer page was requested
ID: SWHJ9-R-2950.07
- **GIVEN** the stored original address is the customer page
- **WHEN** a user is created successfully
- **THEN** the user is signed on and goes to the home page

#### Scenario: Creation fails
ID: SWHJ9-R-2950.04
- **GIVEN** a user name already in use
- **WHEN** user creation is submitted
- **THEN** the user is redirected to the user creation error page

#### Scenario: No readable password in logs
ID: SWHJ9-R-2950.05
- **GIVEN** any user creation request
- **WHEN** the request is processed
- **THEN** no log shows the password, or the user name together with the password, in readable form

#### Scenario: Sign-on service unreachable
ID: SWHJ9-R-2950.06
- **GIVEN** the sign-on service cannot be reached
- **WHEN** user creation is submitted
- **THEN** the request fails with an error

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

### Requirement: Create or update a customer from the customer form [SWHJ9-R-1526]
ID: SWHJ9-R-1526
Recovered from: LDG-L5-2-002
WHEN the customer form is submitted with the requested action create, the system SHALL build a create-customer request from the submitted contact information, credit card and profile information. WHEN it is submitted with the requested action update, the system SHALL build an update-customer request from the same information. The system SHALL decide from the current request alone whether the user is signed on, and SHALL keep no state shared between customers. A newly created customer SHALL be signed on. An update SHALL leave the signed-on state of the session unchanged, while the session language is set from the preferred language.

#### Scenario: Create builds a create request
ID: SWHJ9-R-1526.06
- **GIVEN** the customer form is submitted with the requested action create and contact, credit card and profile information
- **WHEN** the form is processed
- **THEN** a customer is created from that information

#### Scenario: Update builds an update request
ID: SWHJ9-R-1526.07
- **GIVEN** an existing customer and the customer form submitted with the requested action update
- **WHEN** the form is processed
- **THEN** the customer is updated from that information

#### Scenario: Create signs the customer on
ID: SWHJ9-R-1526.02
- **GIVEN** the customer form is submitted with the requested action create
- **WHEN** the customer is created
- **THEN** the new customer is signed on

#### Scenario: Update leaves the signed-on state unchanged
ID: SWHJ9-R-1526.08
- **GIVEN** the customer form is submitted with the requested action update
- **WHEN** the customer is updated
- **THEN** the sign-on state of the session stays as it was

#### Scenario: Simultaneous requests do not interfere
ID: SWHJ9-R-1526.04
- **GIVEN** one customer is creating an account while another is updating
- **WHEN** both requests run at the same time
- **THEN** only the creating customer is signed on

#### Scenario: Update changes language
ID: SWHJ9-R-1526.05
- **GIVEN** a signed-on customer
- **WHEN** the customer is updated with another preferred language
- **THEN** the user stays signed on and the session language is the new preferred language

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

### Requirement: Create contact info and credit card with a new account [SWHJ9-R-0443]
ID: SWHJ9-R-0443
Recovered from: LDG-L6-2-012
After an account is created with a status only, the system SHALL set the status, create a contact info and a credit card, and link them to the account. IF the contact info or the credit card cannot be created, THEN the system SHALL NOT create the account, SHALL save nothing, and SHALL show an error that says that the account could not be created, except when the account is created as part of creating a customer, in which case the error SHALL say that the customer could not be created. The cause SHALL be written to the application log.

#### Scenario: Contact info and credit card created
ID: SWHJ9-R-0443.04
- **GIVEN** an account is being created with a status only
- **WHEN** the creation succeeds
- **THEN** the account has the given status and a linked contact info and a linked credit card

#### Scenario: Contact info creation fails
ID: SWHJ9-R-0443.05
- **GIVEN** an account is being created with a status only and the contact info cannot be created
- **WHEN** the creation is attempted
- **THEN** no account, contact info or credit card is saved, the error says that the account could not be created, and the cause is in the application log

#### Scenario: Credit card creation fails
ID: SWHJ9-R-0443.06
- **GIVEN** an account is being created with a status only and the credit card cannot be created
- **WHEN** the creation is attempted
- **THEN** no account, contact info or credit card is saved, the error says that the account could not be created, and the cause is in the application log

#### Scenario: Contact info cannot be created while a customer is being created
ID: SWHJ9-R-0443.07
- **GIVEN** a customer is being created and its account is created with a status only
- **WHEN** the contact info of the account cannot be created
- **THEN** no account and no customer are created, nothing is saved, the error says that the customer could not be created, and the cause is written to the application log

### Requirement: Attach contact info and credit card to a new account [SWHJ9-R-1528]
ID: SWHJ9-R-1528
Recovered from: LDG-L6-2-013
WHEN an account is created with contact info and a credit card, the system SHALL attach that contact info and that credit card to the account.

#### Scenario: Account holds supplied data
ID: SWHJ9-R-1528.02
- **GIVEN** contact info and a credit card are supplied
- **WHEN** the account is created
- **THEN** the account shows exactly that contact info and that credit card

### Requirement: Create account and profile with a new customer [SWHJ9-R-0094]
ID: SWHJ9-R-0094
Recovered from: LDG-L7-5-009
After a customer is created, the system SHALL create an account with the status Active and a profile with the default preferred language, the default favorite category, the default my-list preference and the default banner preference, and SHALL link both to that customer. IF the account or the profile cannot be created, THEN the system SHALL NOT create the customer, SHALL save nothing, and SHALL show an error that says that the customer could not be created. The cause SHALL be written to the application log.

#### Scenario: Account and profile created with the customer
ID: SWHJ9-R-0094.04
- **GIVEN** a new customer is being created
- **WHEN** the customer is created successfully
- **THEN** the customer has a linked account with the status Active and a linked profile with the default preferred language, favorite category, my-list preference and banner preference

#### Scenario: Profile creation fails
ID: SWHJ9-R-0094.05
- **GIVEN** a new customer is being created and the profile cannot be created
- **WHEN** the customer creation is attempted
- **THEN** no customer, account or profile is saved, the error says that the customer could not be created, and the cause is in the application log

#### Scenario: Account creation fails
ID: SWHJ9-R-0094.06
- **GIVEN** a new customer is being created and the account cannot be created
- **WHEN** the customer creation is attempted
- **THEN** no customer, account or profile is saved, the error says that the customer could not be created, and the cause is in the application log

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

### Requirement: Return the customer of the current user [SWHJ9-R-0444]
ID: SWHJ9-R-0444
Recovered from: LDG-L8-1-007
The system SHALL return the customer of the current user, found by user id and remembered for later requests. IF no user id is set, THEN the system SHALL refuse the request with an error that says that nobody is signed in. IF the customer cannot be looked up because of a failure, THEN the system SHALL fail the request with an error that says that the customer could not be read, and the cause SHALL be written to the application log.

#### Scenario: Customer found for the signed-in user
ID: SWHJ9-R-0444.06
- **GIVEN** a user id is set and a customer exists for it
- **WHEN** the customer is requested
- **THEN** the customer is returned and is remembered for later requests

#### Scenario: Nobody signed in
ID: SWHJ9-R-0444.07
- **GIVEN** no user id is set
- **WHEN** the customer is requested
- **THEN** the request is refused with an error that says that nobody is signed in

#### Scenario: Lookup fails
ID: SWHJ9-R-0444.08
- **GIVEN** a user id is set and the lookup fails because of a failure
- **WHEN** the customer is requested
- **THEN** the request fails with an error that says that the customer could not be read, and the cause is in the application log

### Requirement: Create a customer and remember the user id [SWHJ9-R-0445]
ID: SWHJ9-R-0445
Recovered from: LDG-L8-1-008
The system SHALL create a customer with the given user id and SHALL remember that user id only after the creation succeeded. IF the creation fails for any reason, THEN the system SHALL save no customer, SHALL NOT remember the user id, and SHALL show an error that says that the customer could not be created. The cause SHALL be written to the application log.

#### Scenario: Customer created
ID: SWHJ9-R-0445.02
- **GIVEN** a user id is given
- **WHEN** the customer is created successfully
- **THEN** the customer is saved with that user id and the user id is remembered

#### Scenario: Creation fails
ID: SWHJ9-R-0445.03
- **GIVEN** a user id is given and the creation fails for any reason
- **WHEN** the customer creation is attempted
- **THEN** no customer is saved, the user id is not remembered, the error says that the customer could not be created, and the cause is in the application log

### Requirement: Report duplicate account only when it exists [SWHJ9-R-1536]
ID: SWHJ9-R-1536
Recovered from: LDG-L9-2-001
The system SHALL report a duplicate-account error on account creation only when the account already exists. IF the account cannot be created for any other reason, THEN the system SHALL report a distinct error that says that the account could not be created and that is not a duplicate-account error, SHALL save nothing, and SHALL write the cause to the application log, except when the account is created as part of creating a customer, in which case the error SHALL say that the customer could not be created.

#### Scenario: Account already exists
ID: SWHJ9-R-1536.05
- **GIVEN** an account already exists for the sign-on
- **WHEN** account creation is requested again
- **THEN** the system reports a duplicate-account error and saves nothing

#### Scenario: Creation fails for another reason
ID: SWHJ9-R-1536.06
- **GIVEN** no account exists and the account cannot be created for a reason other than an existing account
- **WHEN** account creation is requested
- **THEN** the system reports an error that says that the account could not be created, it is not a duplicate-account error, nothing is saved, and the cause is in the application log

#### Scenario: Account of a new customer cannot be created
ID: SWHJ9-R-1536.07
- **GIVEN** a customer is being created and the account of that customer cannot be created for a reason other than an existing account
- **WHEN** the account creation fails
- **THEN** nothing is saved, the error says that the customer could not be created and is not a duplicate-account error, and the cause is written to the application log

### Requirement: Identify the shopper by the new user name [SWHJ9-R-2955]
ID: SWHJ9-R-2955
Recovered from: LDG-L9-2-002
WHEN a user is created successfully, the system SHALL use the user name as the user id of the shopper in the current session, and SHALL return no response. The system SHALL NOT validate the user name or password in this step.

#### Scenario: User id after creation
ID: SWHJ9-R-2955.02
- **GIVEN** a user was created with the name `anna`
- **WHEN** the session continues
- **THEN** the shopper of the session is identified by the user id `anna`

### Requirement: Update a customer with validated data [SWHJ9-R-0446]
ID: SWHJ9-R-0446
Recovered from: LDG-L9-2-003
WHEN a customer is updated, the system SHALL check the supplied contact, credit card and profile data by the same rules as when they are first entered, except that a credit card number left unchanged (not newly entered) SHALL be kept as stored and SHALL NOT be checked or replaced. IF any required field is blank or any value is not valid THEN the system SHALL change nothing and SHALL tell the customer which fields are wrong. Otherwise the system SHALL store the family name, given name, telephone, email, address, credit card number (only when a new number was entered), type and expiry, and profile preferences on the customer, and SHALL set the session language from the preferred language. IF the customer to update cannot be found THEN the system SHALL change nothing and SHALL return a clear customer not found error.

#### Scenario: Valid update is stored
ID: SWHJ9-R-0446.06
- **GIVEN** an existing customer and supplied contact, credit card and profile data that are all valid, with a new card number
- **WHEN** the customer is updated
- **THEN** the family name, given name, telephone, email, address, card number, card type, expiry and profile preferences are stored on the customer and the session language is the preferred language of the update

#### Scenario: Invalid value is rejected
ID: SWHJ9-R-0446.07
- **GIVEN** an existing customer and an update whose email or credit card value is not valid
- **WHEN** the customer is updated
- **THEN** nothing is changed on the customer and the customer is told which fields are wrong

#### Scenario: Blank required field is rejected
ID: SWHJ9-R-0446.08
- **GIVEN** an existing customer and an update in which a required field such as the family name is blank
- **WHEN** the customer is updated
- **THEN** nothing is changed on the customer and the customer is told that the family name is wrong

#### Scenario: Unknown customer
ID: SWHJ9-R-0446.09
- **GIVEN** no customer exists for the customer to update
- **WHEN** the update is submitted
- **THEN** nothing is changed and a customer not found error is returned

#### Scenario: Card number left unchanged
ID: SWHJ9-R-0446.05
- **GIVEN** a customer whose stored card number is shown masked on the edit form
- **WHEN** the customer changes only the address and submits without entering a new card number
- **THEN** the update succeeds, the card number is not checked and the stored card number stays as it was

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

### Requirement: Provide the duplicate-account screen [SWHJ9-R-0470]
ID: SWHJ9-R-0470
Recovered from: WAF-SCR-SCREEN-0021
The system SHALL provide the duplicate-account screen with the page title `Duplicate Account`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Duplicate account screen title
ID: SWHJ9-R-0470.04
- **GIVEN** an account already exists for the sign-on
- **WHEN** the duplicate-account screen is shown
- **THEN** its page title is `Duplicate Account`

#### Scenario: Duplicate account screen parts
ID: SWHJ9-R-0470.05
- **GIVEN** the duplicate-account screen is shown
- **WHEN** the user looks at it
- **THEN** it shows a banner, a top index, a body, a footer and a developer annotation panel

### Requirement: Show the sign in success screen [SWHJ9-R-0472]
ID: SWHJ9-R-0472
Recovered from: WAF-SCR-SCREEN-0023
The system SHALL provide the sign-in-success screen with the page title `Welcome`, composed of banner, top index, body, footer and a developer annotation panel.

#### Scenario: Title
ID: SWHJ9-R-0472.02
- **GIVEN** A user signed in
- **WHEN** The screen is shown
- **THEN** Its page title is `Welcome`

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

### Requirement: Store user profiles [SWHJ9-R-0013]
ID: SWHJ9-R-0013
Recovered from: DDL3-PROFILE-0001
The system SHALL store each user profile under a unique identifier of at most 40 characters, with a preferred language of at most 10 characters, a favorite category of at most 10 characters, and a my-list preference and a banner preference, each a numeric flag. Identifier, preferred language, favorite category and both preferences are required. The favorite category SHALL NOT have to match any other stored value.

#### Scenario: Store a complete profile
ID: SWHJ9-R-0013.07
- **GIVEN** no profile with identifier P1 exists
- **WHEN** a profile P1 is saved with preferred language en_US, favorite category BIRDS, my-list preference 1 and banner preference 1
- **THEN** the profile is stored

#### Scenario: Favorite category matches nothing else
ID: SWHJ9-R-0013.08
- **GIVEN** no stored value equals the text ZZZ-NEW
- **WHEN** a profile is saved with favorite category ZZZ-NEW and all other required values
- **THEN** the profile is stored

#### Scenario: Reject duplicate identifier
ID: SWHJ9-R-0013.03
- **GIVEN** a stored profile P1
- **WHEN** another profile P1 is saved
- **THEN** the save is refused

#### Scenario: Reject identifier over 40 characters
ID: SWHJ9-R-0013.09
- **GIVEN** a profile whose identifier has 41 characters
- **WHEN** it is saved
- **THEN** the save is refused

#### Scenario: Reject missing preferred language
ID: SWHJ9-R-0013.04
- **GIVEN** a profile without a preferred language
- **WHEN** it is saved
- **THEN** the save is refused

#### Scenario: Reject preferred language over 10 characters
ID: SWHJ9-R-0013.10
- **GIVEN** a profile whose preferred language has 11 characters
- **WHEN** it is saved
- **THEN** the save is refused

#### Scenario: Reject missing preference flag
ID: SWHJ9-R-0013.05
- **GIVEN** a profile without a banner preference
- **WHEN** it is saved
- **THEN** the save is refused

#### Scenario: Reject missing favorite category
ID: SWHJ9-R-0013.11
- **GIVEN** a profile is to be stored
- **WHEN** the favorite category is missing
- **THEN** the profile is not stored

#### Scenario: Reject favorite category over 10 characters
ID: SWHJ9-R-0013.12
- **GIVEN** a profile whose favorite category has 11 characters
- **WHEN** it is saved
- **THEN** the save is refused

### Requirement: Screen: Show the heading ログインエラー, the message 入力された情報で認証できませんでした。 and (LDG-L0-36-007)
ID: SWHJ9-R-1422
Recovered from: LDG-L0-36-007
GIVEN sign-on failed WHEN the failure page is shown THEN the system SHALL show the heading `ログインエラー`, the message `入力された情報で認証できませんでした。` and `ユーザ名とパスワードのご確認をお願いします。`, and a link `ログインページに戻る` to the sign-on page.

#### Scenario: Screen contract
ID: SWHJ9-R-1422.01
- **GIVEN** sign-on failed
- **WHEN** the failure page is shown
- **THEN** the system SHALL show the heading `ログインエラー`, the message `入力された情報で認証できませんでした。` and `ユーザ名とパスワードのご確認をお願いします。`, and a link `ログインページに戻る` to the sign-on page

### Requirement: Screen: Show a sign-on page titled Sign In that (LDG-L0-39-004)
ID: SWHJ9-R-1424
Recovered from: LDG-L0-39-004
The system SHALL show a sign-on page titled `Sign In` that asks `Are you a returning customer?` and offers an existing-customer form, sent by POST, with `Yes.`, `User Name:`, `Password:` and a `Sign In` submit button.

#### Scenario: Screen contract
ID: SWHJ9-R-1424.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-39-004 applies
- **WHEN** the screen is displayed
- **THEN** the system SHALL show a sign-on page titled `Sign In` that asks `Are you a returning customer?` and offers an existing-customer form, sent by POST, with `Yes.`, `User Name:`, `Password:` and a `Sign In` submit button.

### Requirement: Screen: Show the title Sign-in Error and the message (LDG-L0-39-007)
ID: SWHJ9-R-1425
Recovered from: LDG-L0-39-007
GIVEN sign-in fails WHEN the error page is shown THEN the system SHALL show the title `Sign-in Error` and the message `There were errors signing you in. The user name and password you entered were not found in our records. Please try again.`

#### Scenario: Screen contract
ID: SWHJ9-R-1425.01
- **GIVEN** sign-in fails
- **WHEN** the error page is shown
- **THEN** the system SHALL show the title `Sign-in Error` and the message `There were errors signing you in. The user name and password you entered were not found in our records. Please try again.`

### Requirement: Screen: Show the heading 登录错误！, the texts 登录进入时发生错误！ and (LDG-L0-47-005)
ID: SWHJ9-R-1433
Recovered from: LDG-L0-47-005
The system SHALL, WHEN sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen.

#### Scenario: Screen contract
ID: SWHJ9-R-1433.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-47-005 applies
- **WHEN** sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen
- **THEN** The system SHALL, WHEN sign-on fails, show the heading `登录错误！`, the texts `登录进入时发生错误！` and `您输入的用户名和密码不正确！请再次输入！`, and a link `返回登录页` to the sign-on screen.

### Requirement: Screen: Show the heading Login Error with the messages (LDG-L0-54-001)
ID: SWHJ9-R-1448
Recovered from: LDG-L0-54-001
The system SHALL, WHEN supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point.

#### Scenario: Screen contract
ID: SWHJ9-R-1448.01
- **GIVEN** the legacy behaviour recorded as LDG-L0-54-001 applies
- **WHEN** supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point
- **THEN** The system SHALL, WHEN supplier login fails authentication, show the heading `Login Error` with the messages `You could not be authenticated with the information provided.` and `Please check your Username and Password.`, and SHALL offer a link `Return to Sign in Page` that returns the user to the supplier sign-in entry point.

### Requirement: Show the Japanese sign-on page [SWHJ9-R-1421]
ID: SWHJ9-R-1421
Recovered from: LDG-L0-36-004
The system SHALL show the Japanese sign-on page with the title `ログイン` and the prompt `お店に入りますか ?`. The page SHALL show an existing-customer form with the text `お店に入る場合はこちらからログインしてください。`, the labels `ユーザ ID:` and `パスワード:`, and a submit button `ログイン`. WHEN the user submits the form, the system SHALL send the entered user id and password by POST to be checked for sign-on.

#### Scenario: Japanese sign-on page content
ID: SWHJ9-R-1421.02
- **GIVEN** The user's language is Japanese and sign-on is required
- **WHEN** The sign-on page is shown
- **THEN** The title `ログイン`, the prompt `お店に入りますか ?`, the text `お店に入る場合はこちらからログインしてください。`, the labels `ユーザ ID:` and `パスワード:` and the button `ログイン` are visible

#### Scenario: Submit Japanese sign-on form
ID: SWHJ9-R-1421.03
- **GIVEN** The Japanese sign-on page is shown
- **WHEN** The user enters a user id and password and presses `ログイン`
- **THEN** The entered values are sent by POST and checked for sign-on

### Requirement: Keep customer create and update requests independent [SWHJ9-R-2951]
ID: SWHJ9-R-2951
Recovered from: LDG-L5-2-008
The system SHALL handle each customer create request and each customer update request using only the data of that request, so that requests made at the same time by different users never affect each other's outcome. A request SHALL NOT see, change or inherit any pending data of another user's request.

#### Scenario: Two simultaneous creates
ID: SWHJ9-R-2951.02
- **GIVEN** two different users submit the customer form with the requested action create at the same moment, each with different contact, credit card and profile data
- **WHEN** both requests are processed
- **THEN** each user gets a customer created with exactly the data that user submitted and nothing from the other user's submission

#### Scenario: Simultaneous create and update
ID: SWHJ9-R-2951.03
- **GIVEN** one user submits a customer create while another user submits a customer update at the same moment
- **WHEN** both requests are processed
- **THEN** the create produces only a new customer for its own user and the update changes only the customer of the user who submitted it

#### Scenario: Two simultaneous updates
ID: SWHJ9-R-2951.04
- **GIVEN** two signed-on users submit updates of their own customer information at the same moment with different values
- **WHEN** both requests are processed
- **THEN** each customer stores the values its own user submitted and neither customer receives values from the other request
