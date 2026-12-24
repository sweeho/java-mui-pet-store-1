import { expect, test } from "@playwright/test";

// The populating page is reached at /populating (the rebuilt frontend's route for the legacy
// supplier application's populating.jsp).
test.describe("nightly-batch-operations: populating page", () => {
  // case: SWHJ9-C-0585@v1
  test("[SWHJ9-C-0585] populating page refreshes after 0 seconds to Populate, with null when forcefully is missing", async ({
    page,
  }) => {
    await page.goto("/populating?forcefully=false");
    const refresh = page.locator('meta[http-equiv="refresh" i]');
    const content = (await refresh.getAttribute("content")) ?? "";
    expect(content).toMatch(/^\s*0\s*;/);
    expect(content).toContain("Populate");
    expect(content).toContain("forcefully=false");
    expect(content).toMatch(/success_page=\S*forcefully%3dfalse/);

    await page.goto("/populating");
    const missing = (await page.locator('meta[http-equiv="refresh" i]').getAttribute("content")) ?? "";
    expect(missing).toContain("forcefully=null");
    expect(missing).toMatch(/forcefully%3dnull/);
  });

  // case: SWHJ9-C-0607@v1
  test("[SWHJ9-C-0607] populating page shows the title, header, blueprints link and red wait message", async ({
    page,
  }) => {
    await page.goto("/populating?forcefully=false");
    await expect(page).toHaveTitle("Java™ Pet Store Demo 1.3.2");
    await expect(page.getByRole("heading", { name: "Java™ Pet Store Demo 1.3.2" })).toBeVisible();
    const link = page.getByRole("link", { name: "Java BluePrints for the Enterprise" });
    await expect(link).toHaveAttribute("href", "http://java.sun.com/j2ee/blueprints/");
    const msg = page.getByText("Please wait while the Java Pet Store Application is being populated...");
    await expect(msg).toBeVisible();
    const color = await msg.evaluate((el) => getComputedStyle(el).color);
    const [r, g, b] = color.match(/\d+/g)!.map(Number);
    expect(r).toBeGreaterThan(150);
    expect(g).toBeLessThan(80);
    expect(b).toBeLessThan(80);
  });
});
