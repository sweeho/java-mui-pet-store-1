---
ticket: SWHJ9-T-0002
mockups: [SWHJ9-MCK-9, SWHJ9-MCK-10, SWHJ9-MCK-11, SWHJ9-MCK-12, SWHJ9-MCK-13, SWHJ9-MCK-14, SWHJ9-MCK-15, SWHJ9-MCK-16, SWHJ9-MCK-17, SWHJ9-MCK-18]
---
# Design check

Tokens changed to match the mockups (design/tokens.mui.json): h1 1.5rem/1.25, h2 1.125rem, body1 0.875rem/1.45, buttons 0.875rem with no upper-casing. theme.ts adds a 36px (44px large) button height. The font is the mockups' system-ui stack; nothing to load. Colours and radius already matched.

Measured with design-measure.mjs against the Vite dev server on a stub API (an empty list, a 500, a 401, or a request that never answers) so each state is on screen.

## SWHJ9-MCK-9 · Landing page (/, 1440)
![mockup](design-check/SWHJ9-MCK-9-mockup.png) ![built](design-check/SWHJ9-MCK-9-built.png)
![diff](design-check/SWHJ9-MCK-9-diff.png)
Measured: 4.8% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- "Orders — approve, deny and sales charts" vs built "Orders — order administration": the locked acceptance test finds the Orders card by /order admin|administration/ (AC: landing links to every primary area), which the mockup's title does not contain.

## SWHJ9-MCK-10 · Site shell (/catalog, loading state, 1440)
![mockup](design-check/SWHJ9-MCK-10-mockup.png) ![built](design-check/SWHJ9-MCK-10-built.png)
![diff](design-check/SWHJ9-MCK-10-diff.png)
Measured: 7.0% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- "Home / Catalog" is one string in the mockup and separate Breadcrumbs items in the built page (separator "/").

## SWHJ9-MCK-11 · Empty state (/cart, API answers [], 1440)
![mockup](design-check/SWHJ9-MCK-11-mockup.png) ![built](design-check/SWHJ9-MCK-11-built.png)
![diff](design-check/SWHJ9-MCK-11-diff.png)
Measured: 2.2% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- "Home / Cart" breadcrumb: same as MCK-10.

## SWHJ9-MCK-12 · Error state (/orders, API answers 500, 1440)
![mockup](design-check/SWHJ9-MCK-12-mockup.png) ![built](design-check/SWHJ9-MCK-12-built.png)
![diff](design-check/SWHJ9-MCK-12-diff.png)
Measured: 2.9% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- The "Request ID 7f3c…" line and the sentence about quoting it are not built: the backend sends no request identifier yet and this ticket changes no backend (AC-5 asks for the frame with a retry).

## SWHJ9-MCK-13 · Access denied (/orders, API answers 401, 1440)
![mockup](design-check/SWHJ9-MCK-13-mockup.png) ![built](design-check/SWHJ9-MCK-13-built.png)
![diff](design-check/SWHJ9-MCK-13-diff.png)
Measured: 2.7% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- "Sign in as administrator" is built (AccessDeniedFrame) but shown only when a sign-in provider is configured; the throwaway backend has none.

## SWHJ9-MCK-14 · Landing page mobile (/, 390)
![mockup](design-check/SWHJ9-MCK-14-mockup.png) ![built](design-check/SWHJ9-MCK-14-built.png)
![diff](design-check/SWHJ9-MCK-14-diff.png)
Measured: 16.1% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- Page height 1429px vs 844px: the mockup is a fixed 844px frame with inner scrolling; the built page scrolls.
- Card text wraps about 10px differently in total: MUI line heights differ by a pixel per line.

## SWHJ9-MCK-15 · Site shell mobile (/catalog, loading, 390)
![mockup](design-check/SWHJ9-MCK-15-mockup.png) ![built](design-check/SWHJ9-MCK-15-built.png)
![diff](design-check/SWHJ9-MCK-15-diff.png)
Measured: 63.8% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- The mockup draws the navigation drawer open; the measure script loads a URL only, so that state is not measured (most of the diff is the open drawer and scrim). The drawer is built (menu button, language choice moved into it, rail, close button) and tested in AppShell.test.tsx.
- Page height 1530px vs 844px: fixed frame in the mockup, scrolling page in the built one.

## SWHJ9-MCK-16 · Empty state mobile (/cart, 390)
![mockup](design-check/SWHJ9-MCK-16-mockup.png) ![built](design-check/SWHJ9-MCK-16-built.png)
![diff](design-check/SWHJ9-MCK-16-diff.png)
Measured: 10.2% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- "Cart, 0 items" header label is sample data.

## SWHJ9-MCK-17 · Error state mobile (/orders, 390)
![mockup](design-check/SWHJ9-MCK-17-mockup.png) ![built](design-check/SWHJ9-MCK-17-built.png)
![diff](design-check/SWHJ9-MCK-17-diff.png)
Measured: 11.2% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- Request ID line: see SWHJ9-MCK-12.

## SWHJ9-MCK-18 · Access denied mobile (/orders, 390)
![mockup](design-check/SWHJ9-MCK-18-mockup.png) ![built](design-check/SWHJ9-MCK-18-built.png)
![diff](design-check/SWHJ9-MCK-18-diff.png)
Measured: 10.4% of pixels differ.
Differences left:
- Header cart count ("Cart (2)", badge "2") and the signed-in user ("Maya Tanaka", avatar, Sign out): sample data. The cart capability does not exist yet (useCartCount returns undefined), and the throwaway backend has no sign-in provider, so the account control and the rail's sign-in footer are not shown.
- "Sign in as administrator": see SWHJ9-MCK-13.
