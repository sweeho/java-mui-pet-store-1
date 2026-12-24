import { expect, test, type Page } from "@playwright/test";

// The primary areas named in the change's design.md. The pattern finds each one's link by name.
const AREAS: { key: string; name: RegExp }[] = [
  { key: "data-model", name: /data model|reference data/i },
  { key: "customer-account-signon", name: /account|sign[- ]?on/i },
  { key: "catalog-browsing", name: /catalog/i },
  { key: "shopping-cart", name: /cart/i },
  { key: "checkout-and-payment", name: /checkout|payment/i },
  { key: "notifications", name: /notification/i },
  { key: "supplier-fulfilment", name: /supplier|fulfil/i },
  { key: "order-administration", name: /order admin|administration/i },
  { key: "nightly-batch-operations", name: /nightly|batch/i },
];

// The shared frames are found by these test ids; the retry control by its accessible name.
const emptyFrame = (page: Page) => page.getByTestId("empty-frame");
const errorFrame = (page: Page) => page.getByTestId("error-frame");

async function areaHrefs(page: Page): Promise<string[]> {
  await page.goto("/");
  const main = page.getByRole("main");
  const hrefs: string[] = [];
  for (const area of AREAS) {
    const link = main.getByRole("link", { name: area.name }).first();
    await expect(link, `landing page links to ${area.key}`).toBeVisible();
    const href = await link.getAttribute("href");
    expect(href, `${area.key} link has a target`).toBeTruthy();
    hrefs.push(href as string);
  }
  return hrefs;
}

test.describe("site-shell", () => {
  // case: SWHJ9-C-2462@v1
  test("[SWHJ9-C-2462] root route shows landing page linking to every primary area", async ({
    page,
  }) => {
    const hrefs = await areaHrefs(page);
    await expect(page.getByRole("main").getByRole("heading").first()).toBeVisible();
    for (const [i, href] of hrefs.entries()) {
      await page.goto("/");
      await page
        .getByRole("main")
        .getByRole("link", { name: AREAS[i].name })
        .first()
        .click();
      await expect(page, `${AREAS[i].key} link works`).toHaveURL(
        new RegExp(`${href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
      );
      await expect(page.getByRole("main")).toBeVisible();
    }
  });

  // case: SWHJ9-C-2463@v1
  test("[SWHJ9-C-2463] global navigation is on every page with a link to the landing page", async ({
    page,
  }) => {
    const hrefs = await areaHrefs(page);
    for (const path of ["/", ...hrefs]) {
      await page.goto(path);
      const nav = page.getByRole("navigation").first();
      await expect(nav, `navigation on ${path}`).toBeVisible();
      await expect(nav.getByRole("link", { name: /home|landing/i }).first()).toBeVisible();
    }
    await page.goto(hrefs[0]);
    await page
      .getByRole("navigation")
      .first()
      .getByRole("link", { name: /home|landing/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("main").getByRole("heading").first()).toBeVisible();
  });

  // case: SWHJ9-C-2464@v1
  test("[SWHJ9-C-2464] page content renders inside the shared header, navigation and footer", async ({
    page,
  }) => {
    const hrefs = await areaHrefs(page);
    for (const path of ["/", ...hrefs]) {
      await page.goto(path);
      await expect(page.getByRole("banner"), `header on ${path}`).toBeVisible();
      await expect(page.getByRole("navigation").first()).toBeVisible();
      await expect(page.getByRole("contentinfo"), `footer on ${path}`).toBeVisible();
      await expect(page.getByRole("main")).toBeVisible();
      // The page content sits between header and footer in the document order.
      const order = await page.evaluate(() => {
        const q = (s: string) => document.querySelector(s);
        const header = q("header, [role=banner]");
        const main = q("main, [role=main]");
        const footer = q("footer, [role=contentinfo]");
        if (!header || !main || !footer) return false;
        const before = Node.DOCUMENT_POSITION_FOLLOWING;
        return (
          !!(header.compareDocumentPosition(main) & before) &&
          !!(main.compareDocumentPosition(footer) & before)
        );
      });
      expect(order, `main sits between header and footer on ${path}`).toBe(true);
    }
  });

  // case: SWHJ9-C-2465@v1
  test("[SWHJ9-C-2465] a page with no data renders the shared empty frame", async ({ page }) => {
    await page.goto("/");
    await page.route("**/api/**", (route) =>
      route.fulfill({ status: 200, contentType: "application/json", body: "[]" }),
    );
    await page.getByRole("link", { name: /catalog/i }).first().click();
    await expect(emptyFrame(page)).toBeVisible();
  });

  // case: SWHJ9-C-2466@v1
  test("[SWHJ9-C-2466] a page load failure renders the shared error frame with retry", async ({
    page,
  }) => {
    await page.goto("/");
    // The first /api request the page makes fails; every later request to that same URL succeeds
    // with one item, so a real refetch shows content rather than the empty frame.
    let failedUrl: string | null = null;
    let retried = 0;
    await page.route("**/api/**", (route) => {
      const url = route.request().url();
      if (failedUrl === null) {
        failedUrl = url;
        return route.fulfill({ status: 500, contentType: "application/json", body: "{}" });
      }
      if (url === failedUrl) retried += 1;
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([{ id: 1, name: "Acceptance item", title: "Acceptance item" }]),
      });
    });
    await page.getByRole("link", { name: /catalog/i }).first().click();
    await expect(errorFrame(page)).toBeVisible();
    const retry = errorFrame(page).getByRole("button", { name: /retry|try again/i });
    await expect(retry).toBeVisible();
    await retry.click();
    // Retry refetches the page's own data query, not just any request.
    await expect.poll(() => retried).toBeGreaterThan(0);
    // On success the content shows: neither shared frame remains.
    await expect(errorFrame(page)).toBeHidden();
    await expect(emptyFrame(page)).toBeHidden();
    await expect(page.getByRole("main")).toContainText(/Acceptance item/);
  });
});
