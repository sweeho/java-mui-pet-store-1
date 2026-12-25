import { expect, test } from "@playwright/test";

// The populating page of the supplier application: /supplier/populating.jsp?forcefully=<value>.
// It redirects at once to the populate action (Populate), passing the forcefully value.
const PAGE = "/supplier/populating.jsp";

const captureRedirect = async (page: import("@playwright/test").Page, query: string) => {
  const seen: string[] = [];
  await page.route(/\/Populate/, async (route) => {
    seen.push(route.request().url());
    await route.fulfill({ status: 200, contentType: "text/html", body: "<html><body>populated</body></html>" });
  });
  await page.goto(`${PAGE}${query}`);
  await expect.poll(() => seen.length).toBeGreaterThan(0);
  return seen[0];
};

test.describe("nightly-batch-operations: populating page", () => {
  // case: SWHJ9-C-4051@v1
  test("[SWHJ9-C-4051] a forcefully value needing encoding is passed encoded to the populate action", async ({
    page,
  }) => {
    const url = await captureRedirect(page, `?forcefully=${encodeURIComponent("a b&c=d")}`);
    const u = new URL(url);
    expect(u.searchParams.get("forcefully")).toBe("a b&c=d");
    expect(url).not.toContain(" ");
    expect(url).not.toContain("a b&c=d");
  });

  // case: SWHJ9-C-4052@v1
  test("[SWHJ9-C-4052] without a forcefully value the redirect uses a safe default and never the text null", async ({
    page,
  }) => {
    const url = await captureRedirect(page, "");
    expect(url).toMatch(/Populate/);
    expect(url).not.toContain("null");
  });

  // case: SWHJ9-C-4053@v1
  test("[SWHJ9-C-4053] the redirect instruction is complete and takes effect in a browser", async ({ page }) => {
    const url = await captureRedirect(page, "?forcefully=false");
    expect(url).toMatch(/Populate/);
    const res = await page.request.get(`${PAGE}?forcefully=false`);
    const html = await res.text();
    const meta = html.match(/<meta[^>]*http-equiv=["']?refresh["']?[^>]*>/i)?.[0] ?? "";
    expect(meta).toMatch(/\/?>$/);
    expect(meta).toMatch(/content=["'][^"']*Populate/i);
  });

  // case: SWHJ9-C-4084@v1
  test("[SWHJ9-C-4084] the populating page shows its title, header, link and red message", async ({ page }) => {
    await page.route(/\/Populate/, (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "<html><body></body></html>" }),
    );
    await page.route(/populating\.jsp/, async (route) => {
      const res = await route.fetch();
      const body = (await res.text()).replace(/<meta[^>]*refresh[^>]*>/gi, "");
      await route.fulfill({ response: res, body });
    });
    await page.goto(`${PAGE}?forcefully=false`);
    await expect(page).toHaveTitle("Java™ Pet Store Demo 1.3.2");
    await expect(page.getByText("Java™ Pet Store Demo 1.3.2").first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Java BluePrints for the Enterprise" })).toHaveAttribute(
      "href",
      "http://java.sun.com/j2ee/blueprints/",
    );
    const msg = page.getByText("Please wait while the Java Pet Store Application is being populated...");
    await expect(msg).toBeVisible();
    const color = await msg.evaluate((el) => getComputedStyle(el).color);
    const [r, g, b] = (color.match(/\d+/g) ?? []).map(Number);
    expect(r).toBeGreaterThan(150);
    expect(g).toBeLessThan(80);
    expect(b).toBeLessThan(80);
  });
});
