## 1. Account and sign-on data model

- [ ] 1.5 Implement LDG-L0-66-023: WHEN a profile information object is constructed, the system SHALL store the preferred
- [ ] 1.12 Implement DDL-DM-ENT-0006: store an account keyed by account_id (max 40) with status (max 20), contact_id and
- [ ] 1.13 Implement DDL-DM-ENT-0007: store a customer keyed by user_id (max 50), requiring account_id and profile_id,
- [ ] 1.14 Implement DDL3-SIGNON-0001: store each sign-on user with a unique mandatory username of at most 50 characters and a
- [ ] 1.15 Implement DDL3-PROFILE-0001: store each user profile with a unique mandatory profile_id (at most 40 characters), a

## 2. Sign-on and sign-off behaviour

- [ ] 2.1 Implement LDG-L0-7-003: invalidate the session before rendering the logout page. It SHALL then show the content
- [ ] 2.2 Implement LDG-L0-18-005: forward to MAIN_SCREEN WHEN the original URL stored in the session equals
- [ ] 2.5 Implement LDG-L10-1-009: WHEN the action type is CREATE, create the customer with the facade's user id and then
- [ ] 2.6 Implement LDG-L13-1-002: on sign off, invalidate the current session, create a new session, store in it the locale
- [ ] 2.7 Implement LDG-L14-1-001: WHEN an event is handled for a user session, obtain the session's EJB controller from the
- [ ] 2.8 Implement LDG-L15-1-001: run sign-on processing WHEN a session attribute is added or replaced, its name is the
- [ ] 2.10 Implement LDG-L3-7-015: WHEN a POST creates a user successfully THEN the system SHALL set the signed-on session
- [ ] 2.11 Implement LDG-L3-8-005: handle a request whose path after the context root equals j_signon_check as a sign-on
- [ ] 2.12 Implement LDG-L3-8-007: WHEN authentication succeeds, store the user name in session key j_signon_username, set
- [ ] 2.13 Implement LDG-L5-2-002: WHEN action equals create, build a CREATE customer event from the contact info
- [ ] 2.15 Implement LDG-L7-5-009: after a customer is created, create an Account with Active status and a Profile with
- [ ] 2.16 Implement LDG-L9-3-001: on a sign-on event, store the event's user name as the user id in the session's shopping
- [ ] 2.17 Implement PS-CUSTOMER-WORK-0001: WHEN the request signoff.do is made THEN the system SHALL process a sign-off event and
- [ ] 2.18 Implement PS-CUSTOMER-WORK-0002: WHEN the request createuser.do is made THEN the system SHALL process a create-user
- [ ] 2.19 Implement PS-CUSTOMER-WORK-0003: WHEN the request createcustomer.do completes THEN the system SHALL use a flow handler
- [ ] 2.20 Implement PS-CUSTOMER-WORK-0004: WHEN the request customer.do is made THEN the system SHALL process a customer event and
- [ ] 2.21 Implement WAF-ACC-WF-0001: GIVEN a request at /validatenewaccount WHEN the account handler returns result 1 or
- [ ] 2.22 Implement WAF-ACC-WF-0002: GIVEN a request at /updateaccount WHEN it is processed THEN the system SHALL run the
- [ ] 2.23 Implement WAF-NAV-WF-0001: show the screen MAIN as the default screen, the screen SIGN_IN as the sign-in screen
- [ ] 2.24 Implement WAF-SGN-WF-0001: GIVEN a sign-out request at /signout WHEN it is processed THEN the system SHALL run a
- [ ] 2.25 Implement WAF-SGN-WF-0002: GIVEN a request at /verifysignin WHEN the sign-in handler returns result 1 THEN the

## 3. Account creation and update rules

- [ ] 3.1 Implement LDG-L0-13-011: give all seven message-driven beans, including the mailer bean, the same IOR security:
- [ ] 3.3 Implement LDG-L0-16-013: render a create-user event as text including the user name and the password in clear
- [ ] 3.11 Implement LDG-L0-16-022: return the password of a create-user event exactly as stored, unmodified, with no
- [ ] 3.12 Implement LDG-L0-26-005: HTML-escape customer values when prefilling the form. The page SHALL apply no client-side
- [ ] 3.13 Implement LDG-L0-36-005: GIVEN the cookie bp_signon is present and not equal to '' WHEN the sign-on page is
- [ ] 3.14 Implement LDG-L0-39-005: GIVEN the cookie bp_signon is present and not equal to an empty string WHEN the sign-on
- [ ] 3.15 Implement LDG-L0-53-008: time out supplier sessions after 54
- [ ] 3.16 Implement LDG-L0-53-010: allow GET and POST to /RcvrRequestProcessor only for users in role administrator,
- [ ] 3.17 Implement LDG-L0-66-021: represent the Active account status with the value
- [ ] 3.18 Implement LDG-L0-66-022: represent the Disabled account status with the value
- [ ] 3.20 Implement LDG-L0-67-001: use en_US as the default preferred language for a
- [ ] 3.21 Implement LDG-L0-67-002: use true as the default my-list preference for a
- [ ] 3.22 Implement LDG-L0-67-003: use true as the default banner preference for a
- [ ] 3.23 Implement LDG-L0-68-014: allow any caller to invoke all methods (*) of Profile, Address, ContactInfo and
- [ ] 3.25 Implement LDG-L0-80-022: limit a user id to a maximum length of
- [ ] 3.26 Implement LDG-L0-80-023: limit a password to a maximum length of
- [ ] 3.33 Implement LDG-L1-6-001: on a create-user request, read the request parameters j_username, j_password and
- [ ] 3.34 Implement LDG-L1-11-001: reject creation of a user whose user ID is longer than the maximum user ID length with a
- [ ] 3.35 Implement LDG-L1-11-002: match a supplied password against the stored password case-sensitively and return the
- [ ] 3.39 Implement LDG-L1-11-007: read signon-form-login-page and signon-form-error-page from the root, trimmed,
- [ ] 3.41 Implement LDG-L1-11-009: return the text of the child with the matching name when its first child has a non-null
- [ ] 3.42 Implement LDG-L1-11-010: search all elements of the given tag name for a child of the given sub-tag name whose
- [ ] 3.44 Implement LDG-L11-1-001: return the customer held by the shopping client facade of the session's shopping
- [ ] 3.46 Implement LDG-L13-1-004: when the session holds no EJB controller, create a new one through its local home and
- [ ] 3.47 Implement LDG-L14-1-002: WHEN the controller is destroyed for a session, get the session's EJB controller and
- [ ] 3.50 Implement LDG-L15-1-004: destroy the web controller for the session WHEN a session is destroyed and a web
- [ ] 3.54 Implement LDG-L15-1-008: take the screen name as the part of the request URI after the last /; GIVEN a URI
- [ ] 3.55 Implement LDG-L15-1-010: load and instantiate the web action class WHEN a URL mapping exists and is an action;
- [ ] 3.57 Implement LDG-L2-7-007: WHEN a sign-on instance is created, look up the User local home at
- [ ] 3.58 Implement LDG-L2-7-008: WHEN the user is found by user name, return the result of matching the supplied password
- [ ] 3.59 Implement LDG-L2-7-009: WHEN creating a user, create a User with the given user name and password. The system
- [ ] 3.62 Implement LDG-L3-7-016: look up the SignOn EJB at java:comp/env/ejb/SignOn and create an instance. WHEN a
- [ ] 3.64 Implement LDG-L5-2-003: GIVEN language or favorite_category is blank after trimming, add Language /
- [ ] 3.66 Implement LDG-L6-2-011: set the account status when an account is created with status, contact info and credit
- [ ] 3.67 Implement LDG-L6-2-012: on post-create with status only, set the status, create a contact info and a credit card
- [ ] 3.68 Implement LDG-L6-2-013: link the supplied contact info and credit card to the account on
- [ ] 3.71 Implement LDG-L6-2-017: accept any account status value, including null, without
- [ ] 3.72 Implement LDG-L8-1-007: GIVEN the user id is not set WHEN the customer is requested THEN the system SHALL fail
- [ ] 3.73 Implement LDG-L8-1-008: create a customer with the given user id and remember the user id only after successful
- [ ] 3.75 Implement LDG-L9-2-001: reject account creation with a duplicate-account error in these cases: GIVEN the sign-on
- [ ] 3.76 Implement LDG-L9-2-002: WHEN a user is created successfully, store the user name as the user id in the shopping
- [ ] 3.77 Implement LDG-L9-2-003: WHEN a customer is updated, copy family name, given name, telephone, email, address
- [ ] 3.78 Implement LDG-L9-3-002: GIVEN looking up the customer profile raises a not-found error WHEN sign-on is handled
- [ ] 3.79 Implement SETUP-CUSTOMER-ACCOUNT-SIGNON-BUSINESS-RULE-0001: The setup procedure SHALL create the realm group default and add two realm users to it:
- [ ] 3.80 Implement PS-CUSTOMER-BUSI-0001: GIVEN an account already exists for the sign-on WHEN the failure is raised THEN the
- [ ] 3.81 Implement PS-CUSTOMER-BUSI-0002: show the sign-on form signon to unauthenticated users and signon_error when sign-on
- [ ] 3.82 Implement PS-SIGNON-SEC-0002: WHEN sign-on is required the system SHALL show the sign-on form screen signon.screen,

## 4. Access and transaction rules

- [ ] 4.3 Implement LDG-L0-48-021: run retrieval of the user id on the facade within a
- [ ] 4.40 Implement LDG-L0-82-006: allow any caller, with no role check, to invoke the User methods matchPassword, remove,

## 5. Integration points

- [ ] 5.1 Implement LDG-L0-13-012: give each message-driven bean with a resource reference for jms/QueueConnectionFactory,

## 6. Other requirements

- [ ] 6.1 Implement LDG-L0-6-008: time out admin sessions after 54
- [ ] 6.2 Implement LDG-L0-6-009: require the role administrator for GET or POST to /AdminRequestProcessor, with
- [ ] 6.3 Implement LDG-L0-6-010: when authentication is required, use FORM login with /login.jsp, show failures at
- [ ] 6.4 Implement LDG-L0-6-011: declare the security role
- [ ] 6.5 Implement LDG-L0-7-002: post the submitted credentials to the container form-based login check using post.
- [ ] 6.6 Implement LDG-L0-7-008: map the role administrator to the principal jps_admin and the group
- [ ] 6.12 Implement LDG-L0-17-010: store the message given when a duplicate-account failure is created and return it from
- [ ] 6.13 Implement LDG-L0-17-012: WHEN the message of a duplicate-account failure is requested THEN the system SHALL return
- [ ] 6.17 Implement LDG-L0-22-011: apply the sign-on filter to every request matching /*, after the encoding filter. GIVEN
- [ ] 6.19 Implement LDG-L0-22-020: expire sessions after 15
- [ ] 6.24 Implement LDG-L0-49-013: publish the account bean under ejb/petstore/customer/Account with no IOR security
- [ ] 6.29 Implement LDG-L0-51-025: declare security role administrator in application
- [ ] 6.30 Implement LDG-L0-53-011: use form login with login page /login.jsp, error page /error.jsp and realm default.
- [ ] 6.31 Implement LDG-L0-53-012: declare security role
- [ ] 6.32 Implement LDG-L0-56-014: map the role administrator to principal supplier and group administrator_group for
- [ ] 6.33 Implement LDG-L0-64-015: allow the listed ContactInfo methods to be called without a role restriction. The
- [ ] 6.37 Implement LDG-L0-106-006: time out a session after 30
- [ ] 6.40 Implement LDG-L3-8-001: submit the sign-on form to the target
- [ ] 6.42 Implement LDG-L3-8-003: WHEN the configuration resource /WEB-INF/signon-config.xml is present at filter
- [ ] 6.44 Implement LDG-L3-8-006: read the user name from j_username and the password from the password parameter on
- [ ] 6.45 Implement LDG-L3-8-008: obtain the sign-on service by creating it from its lookup. GIVEN the service cannot be
- [ ] 6.48 Implement LDG-L7-5-016: do nothing extra when a Customer is removed, SHALL NOT reject removal, and SHALL NOT
- [ ] 6.53 Implement CONF-SIGNON-REQ-0001: end a customer session after 15 minutes (signon.session.timeoutMinutes=15) and SHALL
- [ ] 6.54 Implement WAF-ERR-REQ-0001: GIVEN a failed sign-in WHEN the sign-in exception is raised THEN the system SHALL show
- [ ] 6.55 Implement WAF-NAV-REQ-0003: show the screens CREATE_ACCOUNT, ACCOUNT_CREATED and ACCOUNT_UPDATED at
- [ ] 6.56 Implement WAF-NAV-REQ-0004: require sign-in at /signin and show the screen SIGN_IN_SUCCESS once signed

## 7. Screens

- [ ] 7.1 Implement LDG-L0-6-014: when login fails, show heading Login Error, message You could not be authenticated
- [ ] 7.2 Implement LDG-L0-7-001: show the admin login page titled Admin Login Page with the heading Please sign into
- [ ] 7.3 Implement LDG-L0-24-004: show a form titled Your Account Information that POSTs with hidden action create. It
- [ ] 7.4 Implement LDG-L0-24-005: offer a Country select with United States (value USA), Canada, Japan, China.
- [ ] 7.5 Implement LDG-L0-24-006: show Expiry Date with a month select 01 to 12 and a year select offering only
- [ ] 7.6 Implement LDG-L0-24-007: show Profile Information with I want MyPetStore to be in select: English (en_US,
- [ ] 7.7 Implement LDG-L0-25-001: show the account page titled Your Account Information with a read-only Contact
- [ ] 7.8 Implement LDG-L0-25-002: show under Profile Information a non-editable language selector I want MyPetStore to
- [ ] 7.9 Implement LDG-L0-25-003: WHEN the duplicate account page is displayed THEN the system SHALL show a red User
- [ ] 7.10 Implement LDG-L0-26-001: show a page titled Your Account Information with a form submitted by POST with hidden
- [ ] 7.11 Implement LDG-L0-26-002: offer a Country dropdown with USA (shown as United States), Canada, Japan,
- [ ] 7.12 Implement LDG-L0-26-003: show a Credit Card Information section with Card Number (size 30, max 30, validated,
- [ ] 7.13 Implement LDG-L0-26-004: show Profile Information with a language dropdown after I want MyPetStore to be in
- [ ] 7.14 Implement LDG-L0-30-001: show the Japanese customer-information page titled 顧客情報 with a contact section headed
- [ ] 7.15 Implement LDG-L0-30-003: show a profile section プロフィール情報 with a language select offering en_US 英語, ja_JP 日本語
- [ ] 7.16 Implement LDG-L0-31-001: display on the Japanese customer information screen the zip code (郵便番号) inside the same
- [ ] 7.17 Implement LDG-L0-31-002: show under the title プロフィール情報 the preferred language (わたしの PetStore は次の言語を希望します。) in
- [ ] 7.18 Implement LDG-L0-31-003: GIVEN the MyList preference is true, THEN the system SHALL show はい in green; otherwise
- [ ] 7.19 Implement LDG-L0-31-004: show on the Japanese duplicate-account error page the heading Error: in red, in
- [ ] 7.20 Implement LDG-L0-32-001: show the customer edit page with title 顧客情報 and section headings 連絡先, クレジットカード情報
- [ ] 7.21 Implement LDG-L0-32-002: offer a family name input and a given name input, each prefilled from the contact info,
- [ ] 7.22 Implement LDG-L0-32-003: offer a prefecture select (label 都道府県名) with 東京都, 大阪府, 長野県, preselecting the
- [ ] 7.23 Implement LDG-L0-32-004: offer a telephone input (label 電話番号) with size 12 and maxlength 70, validated. The
- [ ] 7.24 Implement LDG-L0-32-006: offer a language select with prompt わたしの PetStore は次の言語を希望します。 and choices 英語
- [ ] 7.25 Implement LDG-L0-32-007: offer a MyList checkbox with text MyList 機能を有効にすることを希望します。 and an explanation, checked
- [ ] 7.26 Implement LDG-L0-36-003: show on the Japanese sign-off page, in green, the message Java ペット屋さん デモ
- [ ] 7.27 Implement LDG-L0-36-004: show the Japanese sign-on page with the title ログイン and the prompt お店に入りますか ?. The
- [ ] 7.28 Implement LDG-L0-36-006: show a new-customer form with the text 新規にユーザ登録する場合はこちらに必要事項を入力してください。, labels ユーザ
- [ ] 7.29 Implement LDG-L0-36-007: GIVEN sign-on failed WHEN the failure page is shown THEN the system SHALL show the
- [ ] 7.30 Implement LDG-L0-39-003: display on the signed-out page You are signed out., Thank you for shopping. and You
- [ ] 7.31 Implement LDG-L0-39-004: show a sign-on page titled Sign In that asks Are you a returning customer? and offers
- [ ] 7.32 Implement LDG-L0-39-006: show a new-customer form posted to the account creation action with No. I would like to
- [ ] 7.33 Implement LDG-L0-39-007: GIVEN sign-in fails WHEN the error page is shown THEN the system SHALL show the title
- [ ] 7.34 Implement LDG-L0-41-004: show a form titled 顾客信息 that submits by POST to the create-customer action with hidden
- [ ] 7.35 Implement LDG-L0-41-005: show city (default 南京市), address line 1 (default 秦怀小区 1234) and address line 2
- [ ] 7.36 Implement LDG-L0-41-006: show a credit card section 信用卡信息 with a type select with options Java(TM) Card, Duke
- [ ] 7.37 Implement LDG-L0-41-007: show a summary section 概要信息 with a language select labelled 我喜欢的 PetStore 语言界面是 with
- [ ] 7.38 Implement LDG-L0-41-008: show a MyList checkbox, checked by default, with text 是的，我希望使用MyList功能。 and MyList将在你
- [ ] 7.39 Implement LDG-L0-42-001: show the customer info page titled 顾客信息 with a section 联系信息, showing labels 名 and
- [ ] 7.40 Implement LDG-L0-42-002: show a credit card section 信用卡信息 with labels 信用卡种类, 卡号 and 有效期限, the expiry shown
- [ ] 7.41 Implement LDG-L0-42-003: show a summary section 概要信息 with a read-only language selector labelled
- [ ] 7.42 Implement LDG-L0-42-004: GIVEN myListPreference is true, the system SHALL show green 是, otherwise red 不是,
- [ ] 7.43 Implement LDG-L0-42-005: GIVEN account creation is rejected as duplicate, the system SHALL show a red heading
- [ ] 7.44 Implement LDG-L0-43-001: display the Chinese customer edit page titled 顾客信息 with a section 联系地址, posting the
- [ ] 7.45 Implement LDG-L0-43-002: offer a city field labelled 所在县市 and a street field labelled 详细街道地址, each with a
- [ ] 7.46 Implement LDG-L0-43-003: show a credit card section 信用卡信息 with a card type select labelled 信用卡种类, preselected
- [ ] 7.47 Implement LDG-L0-43-004: show a summary section 概要信息 with the language select, labelled 我希望我的PetStore使用以下的语言：,
- [ ] 7.48 Implement LDG-L0-47-002: show on the Chinese sign-off page the texts 谢谢光临PetStore！ and
- [ ] 7.49 Implement LDG-L0-47-003: show on the Chinese sign-on page the title 登录进入 and the question 您曾经光临过本店吗？. The
- [ ] 7.50 Implement LDG-L0-47-004: show a new-customer form, posted to the create-user action, with heading 首次光临请从这里登录进入,
- [ ] 7.51 Implement LDG-L0-47-005: WHEN sign-on fails, show the heading 登录错误！, the texts 登录进入时发生错误！ and
- [ ] 7.52 Implement LDG-L0-54-001: WHEN supplier login fails authentication, show the heading Login Error with the
- [ ] 7.53 Implement LDG-L0-54-004: display a login form titled Please sign into Java Pet Store Supplier Module with labels
- [ ] 7.54 Implement LDG-L0-54-005: prefill the User ID field (size 15) with supplier and prefill the password field (size
- [ ] 7.55 Implement LDG-L0-54-006: display a logout page titled and headed Java Pet Store - Supplier Home Page, WHEN
- [ ] 7.56 Implement PS-CUSTOMER-SCRE-0001: provide a screen update_customer titled Update Account in en_US, 顧客情報を更新 in
- [ ] 7.57 Implement PS-CUSTOMER-SCRE-0002: provide a screen create_customer titled Create Customer in en_US, Create Customer
- [ ] 7.58 Implement PS-CUSTOMER-SCRE-0003: provide a screen customer titled Customer in en_US, 顧客情報 in ja_JP and 顾客信息 in
- [ ] 7.59 Implement PS-CUSTOMER-SCRE-0004: provide a screen signoff titled Sign Off in en_US, Sign Off in ja_JP and 登出
- [ ] 7.60 Implement PS-CUSTOMER-SCRE-0005: provide a screen signon_welcome titled Welcome in en_US, Welcome in ja_JP and
- [ ] 7.61 Implement PS-CUSTOMER-SCRE-0006: provide a screen signon titled Sign On in en_US, Sign On in ja_JP and 登入 in
- [ ] 7.62 Implement PS-CUSTOMER-SCRE-0007: provide a screen duplicate_account titled Duplicate Account in en_US, Duplicate
- [ ] 7.63 Implement PS-CUSTOMER-SCRE-0008: provide a screen signon_create titled Create Sign On in en_US, Create Sign On in
- [ ] 7.64 Implement PS-CUSTOMER-SCRE-0009: provide a screen signon_error titled Sign On Error in en_US, Sign On Error in
- [ ] 7.65 Implement WAF-SCR-SCREEN-0009: provide the screen ACCOUNT_CREATED with the page title Account Created, composed from
- [ ] 7.66 Implement WAF-SCR-SCREEN-0010: provide the screen ACCOUNT_UPDATED with the page title Account Updated, composed from
- [ ] 7.67 Implement WAF-SCR-SCREEN-0011: provide the screen CREATE_ACCOUNT with the page title Create New Account, composed
- [ ] 7.68 Implement WAF-SCR-SCREEN-0012: provide the screen EDIT_ACCOUNT with the page title Edit Account, composed from the
- [ ] 7.69 Implement WAF-SCR-SCREEN-0021: provide the screen DUPLICATE_ACCOUNT with the page title Duplicate Account Error,
- [ ] 7.70 Implement WAF-SCR-SCREEN-0022: provide the screen SIGN_IN with the page title Sign In, composed from the template
- [ ] 7.71 Implement WAF-SCR-SCREEN-0023: provide the screen SIGN_IN_SUCCESS with the page title Welcome, composed from the
- [ ] 7.72 Implement WAF-SCR-SCREEN-0024: provide the screen SIGN_IN_ERROR with the page title Sign In, composed from the
- [ ] 7.73 Implement WAF-SCR-SCREEN-0025: provide the screen SIGN_OUT with the page title Sign Off, composed from the template
