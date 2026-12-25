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

## Planning findings

Codebase read (Stage 0): the `customer` entities (`Customer`, `Account`, `Profile`, `ContactInfo`, `Address`, `CreditCard`, `SignOnUser`) and `db/schema.sql` exist from SWHJ9-S-0002; `MeController` (`GET /api/me`, `/api/me/admin` with `hasRole('Admin')`), `SecurityConfig` (resource server, roles claim to `ROLE_<role>`), `AuthConfigController`, and the frontend `auth/session.tsx`, `RequireSignIn`, `AccountPage` (shows name and roles) exist. No account endpoint, service, form or i18n exists. CI already runs on pushes and pull requests to `vortex/**` (`.github/workflows/ci.yml`), so no CI phase is planned.

Decisions: D1 one FEATURE owns all seven task groups, backend work first inside it (the stack's one-service-per-ticket guidance gives way to the dispatch's single-FEATURE rule; ownership covers `backend/` and `frontend/` and the agent builds the API before the screens). D2 credentials live at the identity provider, so the application stores no user name or password and the "Open: credentials" point above is settled by the brief; `signon_user` stays as the customer's key row. D3 the 15 minute timeout is the frontend idle timer plus token lifetime; one value for everyone.

Phases: (1) backend account service and API with security tests; (2) frontend sign-in, sign-out, idle timeout and session pages; (3) the account forms and read view in three languages; (4) test harness: JUnit, `@WebMvcTest` with `TestIssuer` tokens per role, Vitest, one Playwright journey; (5) CI: unchanged.

## Spec discrepancies

- D1 The delta spec holds 244 requirements; the platform and `tasks.md` carry 314. 70 task lines name ids not in `spec.md` (for example LDG-L0-22-031, LDG-L0-18-011). They are tagged with the platform requirement ids. The spec file was not edited.
- D2 Legacy records describe EJB 2 beans, JSP pages, deployment descriptors, IOR security and container form login (for example LDG-L0-49-013, LDG-L0-50-020, LDG-L0-6-010). The brief replaces them with the company sign-in page; implement the observable behaviour only, and record in a test comment which legacy records have no equivalent.
- D3 Legacy admin and supplier logins prefill `jps_admin`, `supplier` and a default password (LDG-L0-7-001, LDG-L0-54-005, LDG-L0-47-004); the brief removes them. Do not build them.
- D4 Session timeouts of 54 minutes (admin, supplier) and 30 minutes appear (LDG-L0-6-008, LDG-L0-53-008, LDG-L0-106-006); the brief and CONF-SIGNON-REQ-0001 say one 15 minute timeout for everyone.
- D5 Credit card expiry years are 2001 to 2005 in the legacy forms (LDG-L0-24-006, 41-006, 43-003); the brief starts at the current year. LDG-L0-26-003 says no year option matches.
- D6 The duplicate account page offers no link (LDG-L0-42-005, 31-004); the brief gives a link to the existing account. The legacy "Meow Card" value differs (`Meow Club`, `Blue Jay Club`) between forms; use one value.
- D7 The spec role is `administrator`; the repository's role is `Admin` (`MeController`). Use `Admin` and keep the sign-in record's name.
- D8 The spec pre-fills form defaults (Duke, BluesPrints, Sunville) and shows the card number unmasked in full (LDG-L0-25-001, 31-001). The update form is filled with saved values, and the new form has no personal defaults. Card number storage and display touches the project's security rules; an open question for a person (see the ticket comment), the implementer builds to the rules unless a locked test fixes the behaviour. `signon_user.password` is 100 characters in the entity against 50 in the spec; no password is stored (D2 above).
