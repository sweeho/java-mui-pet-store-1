# SWHJ9-T-0016 PLAN — Customer account and sign-on

## Objective
Deliver the whole change `swhj9-i-0003-customer-account-and-sign-o` (stories S1 to S3): sign-in and sign-out through the company sign-in page, a 15 minute inactivity timeout, account create, read and update with profile preferences, duplicate-account and sign-in-error screens, three languages, and the Admin role check. Read the change's `design.md` first (Target design, Planning findings, Spec discrepancies), then the delta spec, then `test-cases.md`.

System design components: React (web app) and Spring Boot (API), with Entra ID for sign-in. Stack: Spring Security 7.2.1 resource server, Spring Data JPA 4.2.1, Jakarta Bean Validation, react-oidc-context 3.3.1, oidc-client-ts 3.5.0, MUI 9.6.0, React Hook Form 7.93.0, Zod 4.6.7, TanStack Query 5.108.7.

## Steps
Work the `tasks.md` groups in order; every line is tagged with this ticket. Where a requirement records legacy EJB, JSP or descriptor mechanics, build the observable behaviour it describes in the new stack (see `design.md` Spec discrepancies D1 to D8) and write one test per requirement's scenario.
1. Backend first (groups 1, 3, 4): service layer over the existing `customer` entities (`Customer`, `Account`, `Profile`, `ContactInfo`, `Address`, `CreditCard`, `SignOnUser`); `AccountController` with `POST /api/accounts` (creates, 409 problem document `duplicate-account` when the sign-in subject already has one), `GET /api/accounts/me`, `PUT /api/accounts/me` (404 when none); request and response records with Jakarta Bean Validation; `@PreAuthorize("hasRole('Admin')")` on the administrator-only endpoints with 403 for every other role; one `<Role>SignInTest` per role (`AdminSignInTest`, `CustomerSignInTest`). The API keys the customer by the token subject; no password is stored by the application (D2). If an entity changes, run `regenerate-schema` and commit `db/schema.sql`.
2. Sign-on and session (group 2, 5): `GET /api/auth-config` and `MeController` stay; the frontend returns the user to the page they started on after sign-in; sign-out shows "You are signed out. Thank you for shopping. You may sign in again."; 15 minute inactivity sign-out (D3); sign-in failure page with Try again.
3. Rules and configuration (groups 3, 4, 6): preference defaults (en_US, MyList and banner true on first form, favourite category Birds), account status values `active` and `disabled`, id length limits.
4. Screens (group 7), from the approved mockups: sign-in, create account, account read view, update form, duplicate account, sign-in error and access refused, signed out. Strings for en, ja and zh in `frontend/src/i18n`; the Japanese form puts the family name first and lists prefectures, the Chinese form lists provinces; the preferred language becomes the site default after sign-in.
5. Tests: JUnit for services and controllers, Vitest and Testing Library per page, one Playwright journey `e2e/account.spec.ts` (sign in, create, view, edit, duplicate, sign out). Do not edit the locked acceptance tests under `tests/acceptance/`.

## Interface contracts (fixed)
- `POST /api/accounts` body `AccountRequest{contact{givenName,familyName,address1,address2,city,state,postalCode,country,phone,email}, card{number,type,expiryMonth,expiryYear}, profile{language(en_US|ja_JP|zh_CN),favoriteCategory(BIRDS|CATS|DOGS|FISH|REPTILES),myList,banners}}` answers 201 `AccountView` or 409 problem document.
- `GET` and `PUT /api/accounts/me` answer and accept the same shapes; 404 when no account.
- Roles come from the sign-in record; the administrator role is `Admin`.

## Design reference
Exported to `artifacts/SWHJ9-S-0004/design/` (see MANIFEST.md); render the route beside the mockup.
| Mockup | File | Route and state | Viewport |
| --- | --- | --- | --- |
| SWHJ9-MCK-21 Sign in | design/mockup-sign-in.html | `/` header Sign in button and `/account` signed out | 1440 |
| SWHJ9-MCK-22 Sign in mobile | design/mockup-sign-in-mobile.html | same, mobile | 390 |
| SWHJ9-MCK-23 Create account | design/mockup-create-account-your-account-information.html | `/account/new`, first sign-in | 1440 |
| SWHJ9-MCK-24 Create account mobile | design/mockup-create-account-your-account-information-.html | same | 390 |
| SWHJ9-MCK-25 Account read view | design/mockup-account-information-read-view.html | `/account`, signed in with an account | 1440 |
| SWHJ9-MCK-26 Account read view mobile | design/mockup-account-information-read-view-mobile.html | same | 390 |
Update, duplicate, sign-in error, access refused and signed-out screens have wireframes only: build them from the DESIGN.md patterns and the mockups' form and alert styling.

## File ownership
backend: `account/**`, `customer/**` (services, repositories, DTOs), `config/SecurityConfig.java`, matching `src/test/java` and `db/schema.sql` if an entity changes. frontend: `auth/**`, `pages/Account*`, `SignIn*`, `SignedOut*`, `i18n/**`, `routes.ts`, `App.tsx`, `lib/api.ts`, `components/AppShell.tsx` and tests beside them. `e2e/account.spec.ts`. No other ticket runs in parallel in this sprint.

## Definition of Done
AC-1 to AC-314 (the ticket's criteria, one per requirement scenario) met; the app builds, unit and e2e suites are green; the unlocked tests added name each requirement.
