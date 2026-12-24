# Design

The frontend uses MUI for every component. Its look comes from one file, `design/tokens.mui.json`:
the palette, type and shape that `frontend/src/theme.ts` turns into the MUI theme. A design system
changes the look by replacing that file, not the components.

- Never write a colour, a font size or a radius in a component: use the theme (`color="primary"`,
  `variant="h2"`, `sx={{ borderRadius: 1 }}`).
- Lists of records use MUI X Data Grid; charts use MUI X Charts.
- Forms use React Hook Form with a Zod schema.

## Shell and page states

The design guide (`design/DESIGN-GUIDE.md`) wins over any earlier layout.

- Every page renders inside one shell: a header, a 240px left navigation rail grouped by job
  (Store, Operations) with the current item filled, and a footer. Below the `md` breakpoint the rail
  becomes a drawer opened from a menu button, and the language choice moves into it.
- The header, right to left of the name, holds the language menu, the cart button and the account
  control, in that order. Icon-only buttons carry an accessible name ("Cart, 2 items").
- Four shared frames serve every page: Empty (says what to do next, offers a way forward), Error
  (says what failed, offers Try again), Loading, and Access denied (lock, a way to sign in as an
  administrator and back to home, never Try again).
- Every rail link, card and footer link is reachable by keyboard; WCAG 2.2 AA is checked at 375 and
  1280 px widths (A11Y-001).
