## Context

Legacy implementation notes for `customer-account-signon`. The visible contract of every screen is in `spec.md`; this file records only how the legacy application implemented it.

## How the legacy application implements it

- **Sign-on filter**: a servlet filter on `/*` (after the encoding filter) handles `j_signon_check`, reads `j_username` / password, stores `j_signon_username` and `j_signon` in the session and redirects to the original URL. Its configuration is `/WEB-INF/signon-config.xml`. A cookie `bp_signon` remembers the user name; sessions expire after 15 minutes in the Pet Store web module (admin and supplier modules use 54, one descriptor 30).
- **Customer flow**: `customer.do`, `createuser.do`, `createcustomer.do` and `signoff.do` map to events handled by the shopping controller and a session-scoped shopping client facade; the facade keeps the user id and creates the customer, account and profile through EJB 2 local homes.
- **Persistence**: container-managed entity beans (User, Customer, Account, Profile, ContactInfo, CreditCard) with `Required` transactions on nearly every method and no method-level role restriction (unchecked permissions) on the customer, account and profile beans.
- **Admin and supplier login**: form login (`/login.jsp`, `/error.jsp`, realm `default`) with role `administrator` mapped to principals `jps_admin` / `supplier`; defaults prefilled in the login pages.
- **Screens**: Pet Store screens come from `screendefinitions_<locale>.xml` (en_US, ja_JP, zh_CN) composed of banner, sidebar, body, mylist and footer; the WAF screens (`SIGN_IN`, `CREATE_ACCOUNT`, ...) come from the WAF screen definitions. The localized JSPs (`ja/`, `zh/`) prefill defaults in markup and apply almost no client-side validation.
- **Known quirks recorded as legacy behaviour**: passwords are handled in clear text in the create-user event; user id and password lengths are limited to 25; an action holds the pending event type in an instance field shared across requests; no validation of user name or password at creation; removing a Customer does not remove its account and profile.

## Open points

- Several records are `medium` or `low` confidence; the recommendations file lists them for SME decision.

## Target design

### Components
- Sign-on and sign-off: browser sign-in through `react-oidc-context`, with the backend as an OAuth 2.0 resource server validating the token.
- Account service: creates and updates the customer, account, profile, contact, address and card records; rejects a duplicate user.
- Role check: an administrator role required for the admin and supplier tools.
- Frontend pages: sign-on, sign-on error, create account, update account and profile, duplicate account error; a `RequireSignIn` wrapper for protected routes.

### Data
- Reads and writes customer, account, profile (language, favourite category), contact, address and credit card rows from `data-model`.
- Session: storefront session expires after 15 minutes without activity (spec).
- Open: whether credentials are held by the application or by the identity provider. The manifest says the legacy application has no modern identity provider and stores passwords in clear; the stack records Microsoft Entra ID. Open: card number protection.
- Removing accounts and profiles is out of scope.

### Interfaces
- Screens: sign-on, sign-on error, create account, update account, duplicate account.
- Endpoints (proposed): `POST /api/accounts`, `GET` and `PUT /api/accounts/me`; each names its role with `@PreAuthorize`. Non-administrator requests to administrator-restricted resources are refused with 403.
- After sign-on the user returns to the originally requested protected resource.

### Stack choices
- Spring Security 7.2.1 resource server with JWT; oidc-client-ts 3.5.0 and react-oidc-context 3.3.1 in the browser; OpenID Connect provider, Microsoft Entra ID preset.
- React Hook Form 7.93.0 with Zod 4.6.7 for the account forms; MUI 9.6.0; Jakarta Bean Validation on request records.
- Spring Data JPA 4.2.1 on SQL Server 2022.
