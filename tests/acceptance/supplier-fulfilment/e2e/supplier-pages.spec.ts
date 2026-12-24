import { expect, test, type Page } from "@playwright/test";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

const asAdmin = (page: Page) => page.request.post("/api/supplier/session", { data: { role: "administrator" } });
const id = (p: string) => `${p}${Date.now().toString(36)}`.slice(0, 10);

test.describe("supplier-fulfilment: supplier pages", () => {
  // case: SWHJ9-C-0811@v1
  test("[SWHJ9-C-0811] the inventory update page is titled Update Inventory with its heading, text and form", async ({ page, request }) => {
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    await expect(page).toHaveTitle("Update Inventory");
    await expect(page.getByRole("heading", { name: "Inventory Update Page" })).toBeVisible();
    await expect(page.getByText('The existing inventory of all items is displayed below. Please enter the new quantity, check the adjacent box and, when all updates are done, click "submit" button')).toBeVisible();
    await expect(page.locator('input[type="hidden"][name="currentScreen"]')).toHaveValue("updateinventory");
    await expect(page.locator('input[type="hidden"][name="action"]')).toHaveValue("updateinventory");
  });

  // case: SWHJ9-C-0812@v1
  test("[SWHJ9-C-0812] each inventory item has a row with a qty_ field and an item_ checkbox", async ({ page, request }) => {
    const a = id("RA"), b = id("RB");
    await request.post("/api/supplier/ops/inventory/create", { data: { itemId: a, quantity: 11 } });
    await request.post("/api/supplier/ops/inventory/create", { data: { itemId: b, quantity: 22 } });
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    for (const h of ["Item Id", "Existing Quantity", "New Quantity", "Update"]) await expect(page.getByRole("columnheader", { name: h })).toBeVisible();
    const row = page.getByRole("row").filter({ hasText: a });
    await expect(row).toContainText("11");
    await expect(row.locator(`input[name="qty_${a}"]`)).toHaveAttribute("size", "6");
    await expect(row.locator(`input[name="qty_${a}"]`)).toHaveValue("");
    await expect(row.locator(`input[type="checkbox"][name="item_${a}"]`)).toHaveAttribute("value", "false");
    await expect(page.locator('input[type="image"][src$="images/button_submit.gif"]')).toBeVisible();
  });

  // case: SWHJ9-C-0842@v1
  test("[SWHJ9-C-0842] the supplier entry page has its title and the link to enter the supplier", async ({ page, request }) => {
    await page.goto("/supplier");
    await expect(page).toHaveTitle(/^Java Pet Store - Supplier application/);
    await expect(page.getByRole("link", { name: "Click here to enter Supplier" })).toHaveAttribute("href", /request-?processor/i);
  });

  // case: SWHJ9-C-0848@v1
  test("[SWHJ9-C-0848] the supplier page is titled Java Pet Store - Supplier", async ({ page, request }) => {
    await asAdmin(page);
    await page.goto("/supplier/home");
    await expect(page).toHaveTitle(/Java Pet Store - Supplier/);
  });

  // case: SWHJ9-C-0849@v1
  test("[SWHJ9-C-0849] the supplier home page has its title and heading", async ({ page, request }) => {
    await asAdmin(page);
    await page.goto("/supplier/home");
    await expect(page).toHaveTitle(/Java Pet Store - Supplier Home Page/);
    await expect(page.getByRole("heading", { name: "Java Pet Store - Supplier Home Page" })).toBeVisible();
    await expect(page.getByText(/Back Ordered/)).toBeVisible();
  });

  // case: SWHJ9-C-0850@v1
  test("[SWHJ9-C-0850] the home page offers Display Inventory and Logout with their prompts", async ({ page, request }) => {
    await asAdmin(page);
    await page.goto("/supplier/home");
    await expect(page.getByText("To view current inventory, click here :")).toBeVisible();
    await expect(page.getByText("To logout of Pet Store Supplier, click here :")).toBeVisible();
    const post = page.waitForRequest((r) => r.method() === "POST" && /request-?processor/i.test(r.url()));
    await page.getByRole("button", { name: "Display Inventory" }).click();
    expect((await post).postData()).toContain("currentScreen=displayinventory");
    await expect(page.getByRole("button", { name: "Logout" })).toBeVisible();
  });

  // case: SWHJ9-C-1041@v1
  test("[SWHJ9-C-1041] a GET to the request processor forwards to /index.jsp", async ({ page, request }) => {
    const r = await request.get("/api/supplier/request-processor");
    expect(r.status()).toBe(200);
    expect((await r.json()).forwardedTo).toBe("/index.jsp");
  });

});
