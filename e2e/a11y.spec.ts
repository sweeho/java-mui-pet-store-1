import { expect, test } from "@playwright/test";
import { expectNoSeriousA11yViolations } from "./a11y";

/**
 * ACCESSIBILITY E2E TEST
 *
 * Checks each page at a phone and a desktop width with the shared helper in
 * ./a11y.ts. Add a page here when you add one, and call the helper in a
 * feature's own spec for states a plain visit does not reach.
 */
for (const size of [
  { name: "phone", width: 375, height: 812 },
  { name: "desktop", width: 1280, height: 720 },
]) {
  for (const route of ["/", "/catalog"]) {
    test(`${route} has no serious accessibility violations (${size.name})`, async ({ page }) => {
      await page.setViewportSize({ width: size.width, height: size.height });
      await page.goto(route);
      await expect(page.getByRole("main")).toBeVisible();
      await expectNoSeriousA11yViolations(page);
    });
  }
}
