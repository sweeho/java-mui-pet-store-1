import { expect, test, type Page } from "@playwright/test";

// Written from the approved cases of data-model. The screens are assumed at:
//   /data-model/populating[?forcefully=...]   the populating page
//   /data-model/layouts/1 and /data-model/layouts/2   the two page layout templates
// A layout page marks its parts with test ids: layout-banner, layout-footer, layout-table,
// layout-sidebar, layout-body.

const TITLE = "Java[tm] Pet Store Demo 1.3.2";

async function refreshOf(page: Page) {
  const content = await page.locator('meta[http-equiv="refresh" i]').getAttribute("content");
  expect(content, "the page carries a refresh").toBeTruthy();
  const m = /^\s*(\d+)\s*;\s*url=(.*)$/i.exec(content as string);
  expect(m, "refresh has a delay and a URL").toBeTruthy();
  return { seconds: Number((m as RegExpExecArray)[1]), url: (m as RegExpExecArray)[2].trim() };
}

async function widths(page: Page) {
  const side = await page.getByTestId("layout-sidebar").boundingBox();
  const body = await page.getByTestId("layout-body").boundingBox();
  const table = await page.getByTestId("layout-table").boundingBox();
  expect(side && body && table).toBeTruthy();
  return { side: (side!.width / table!.width) * 100, body: (body!.width / table!.width) * 100 };
}

test.describe("data-model: screens", () => {
  // case: SWHJ9-C-1785@v1
  test("[SWHJ9-C-1785] Populating page title and refresh", async ({ page }) => {
    await page.goto("/data-model/populating?forcefully=true");
    await expect(page).toHaveTitle(TITLE);
    const r = await refreshOf(page);
    expect(r.seconds).toBe(0);
    expect(r.url).toContain("Populate?success_page=//petstore/main.screen&forcefully=true");
  });

  // case: SWHJ9-C-1786@v1
  test("[SWHJ9-C-1786] Populating refresh URL carries literal null for forcefully", async ({ page }) => {
    await page.goto("/data-model/populating");
    const r = await refreshOf(page);
    expect(r.url).toContain("forcefully=null");
  });

  // case: SWHJ9-C-1787@v1
  test("[SWHJ9-C-1787] Populating page banner and link", async ({ page }) => {
    await page.goto("/data-model/populating");
    await expect(page.getByText("Java™ Pet Store Demo 1.3.2")).toBeVisible();
    const link = page.getByRole("link", { name: "Java BluePrints for the Enterprise" });
    await expect(link).toHaveAttribute("href", "http://java.sun.com/j2ee/blueprints/");
    const msg = page.getByText("Please wait while the Java Pet Store Supplier Application is being populated...");
    await expect(msg).toBeVisible();
    const color = await msg.evaluate((e) => getComputedStyle(e).color);
    expect(color).toBe("rgb(255, 0, 0)");
  });

  // case: SWHJ9-C-1762@v1
  test("[SWHJ9-C-1762] Second page layout has 25%/75% columns", async ({ page }) => {
    await page.goto("/data-model/layouts/2");
    const w = await widths(page);
    expect(Math.round(w.side)).toBe(25);
    expect(Math.round(w.body)).toBe(75);
    const bg = await page.getByTestId("layout-sidebar").evaluate((e) => getComputedStyle(e).backgroundColor);
    expect(["rgba(0, 0, 0, 0)", "transparent", "rgb(255, 255, 255)"]).toContain(bg);
  });

  // case: SWHJ9-C-2435@v1
  test("[SWHJ9-C-2435] Page layout template structure", async ({ page, request }) => {
    const r = await request.get("/data-model/layouts/1");
    expect(r.headers()["content-type"]).toMatch(/text\/html;\s*charset=UTF-8/i);
    await page.goto("/data-model/layouts/1");
    const table = await page.getByTestId("layout-table").boundingBox();
    const banner = await page.getByTestId("layout-banner").boundingBox();
    const footer = await page.getByTestId("layout-footer").boundingBox();
    const vp = page.viewportSize()!;
    expect(banner!.y + banner!.height).toBeLessThanOrEqual(table!.y + 1);
    expect(footer!.y).toBeGreaterThanOrEqual(table!.y + table!.height - 1);
    for (const [n, b] of [["banner", banner!], ["footer", footer!]] as const) {
      expect(Math.abs(b.x + b.width / 2 - (table!.x + table!.width / 2)), `${n} is centered`).toBeLessThanOrEqual(2);
    }
    expect(Math.round(table!.width)).toBe(vp.width);
    expect(table!.height).toBeGreaterThanOrEqual(vp.height - banner!.height - footer!.height - 2);
    expect(await page.getByTestId("layout-table").evaluate((e) => getComputedStyle(e).borderTopWidth)).toBe("0px");
    const w = await widths(page);
    expect(Math.round(w.side)).toBe(25);
    expect(Math.round(w.body)).toBe(75);
    const bg = await page.getByTestId("layout-sidebar").evaluate((e) => getComputedStyle(e).backgroundColor);
    expect(bg).not.toMatch(/rgb\((128|192|211|220)/);
    expect(await page.locator("body").evaluate((e) => getComputedStyle(e).backgroundColor)).toBe("rgb(255, 255, 255)");
  });
});
