import { expect, test, type Page } from "@playwright/test";

const asRole = (page: Page, role: string) => page.request.post("/api/supplier/session", { data: { role } });
const asAdmin = (page: Page) => asRole(page, "administrator");
const post = (page: Page, form: Record<string, string>) => page.request.post("/api/supplier/request-processor", { form });
const INSTRUCTION =
  'The existing inventory of all items is displayed below. Please enter the new quantity, check the adjacent box and, when all updates are done, click "submit" button';
const seed = (page: Page, itemId: string, quantity: number) => page.request.post("/api/supplier/ops/inventory/create", { data: { itemId, quantity } });
const reset = (page: Page) => page.request.post("/api/supplier/ops/reset", { data: {} });

test.describe("supplier-fulfilment: inventory and supplier pages", () => {
  // case: SWHJ9-C-4490@v1
  test("[SWHJ9-C-4490] an administrator sees title, heading, instruction text and the update form", async ({ page }) => {
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    await expect(page).toHaveTitle("Update Inventory");
    await expect(page.getByRole("heading", { name: "Inventory Update Page" })).toBeVisible();
    await expect(page.getByText(INSTRUCTION)).toBeVisible();
    await expect(page.locator("form")).toHaveCount(1);
  });

  // case: SWHJ9-C-4491@v1
  test("[SWHJ9-C-4491] a non-administrator is told they are not authorised to update inventory, not about orders", async ({ page }) => {
    await asRole(page, "customer");
    await page.goto("/supplier/inventory");
    const body = page.locator("body");
    await expect(body).toContainText(/not authori[sz]ed to update the inventory/i);
    await expect(body).not.toContainText(/order/i);
  });

  // case: SWHJ9-C-4492@v1
  test("[SWHJ9-C-4492] the table shows headers and a row per item with an empty new-quantity input and a checkbox", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-1", 10000);
    await seed(page, "EST-2", 5);
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    for (const h of ["Item Id", "Existing Quantity", "New Quantity", "Update"]) await expect(page.getByRole("columnheader", { name: h })).toBeVisible();
    for (const [id, q] of [["EST-1", "10000"], ["EST-2", "5"]]) {
      const row = page.getByRole("row").filter({ hasText: id });
      await expect(row).toContainText(q);
      await expect(row.getByRole("textbox")).toHaveValue("");
      await expect(row.getByRole("checkbox")).toBeVisible();
    }
  });

  // case: SWHJ9-C-4493@v1
  test("[SWHJ9-C-4493] a ticked box submits the item as selected", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-1", 10000);
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    const row = page.getByRole("row").filter({ hasText: "EST-1" });
    await row.getByRole("textbox").fill("77");
    await row.getByRole("checkbox").check();
    await page.locator("form").evaluate((f) => (f as HTMLFormElement).requestSubmit());
    const stock = await page.request.get("/api/supplier/db/rows/inventory", { params: { itemId: "EST-1" } });
    expect((await stock.json())[0].quantity).toBe(77);
  });

  // case: SWHJ9-C-4494@v1
  test("[SWHJ9-C-4494] an unticked box is not submitted as selected", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-2", 5);
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    const row = page.getByRole("row").filter({ hasText: "EST-2" });
    await row.getByRole("textbox").fill("99");
    await expect(row.getByRole("checkbox")).not.toBeChecked();
    await page.locator("form").evaluate((f) => (f as HTMLFormElement).requestSubmit());
    const stock = await page.request.get("/api/supplier/db/rows/inventory", { params: { itemId: "EST-2" } });
    expect((await stock.json())[0].quantity).toBe(5);
  });

  // case: SWHJ9-C-4495@v1
  test("[SWHJ9-C-4495] with no inventory the page says there are no items", async ({ page }) => {
    await reset(page);
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    await expect(page.getByText("There are no items in inventory at all !!!!!!")).toBeVisible();
  });

  // case: SWHJ9-C-4538@v1
  test("[SWHJ9-C-4538] a non-numeric quantity leaves no change and shows an error page", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-1", 10);
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    const row = page.getByRole("row").filter({ hasText: "EST-1" });
    await row.getByRole("textbox").fill("abc");
    await row.getByRole("checkbox").check();
    await page.locator("form").evaluate((f) => (f as HTMLFormElement).requestSubmit());
    await expect(page.locator("body")).toContainText(/error/i);
    const stock = await page.request.get("/api/supplier/db/rows/inventory", { params: { itemId: "EST-1" } });
    expect((await stock.json())[0].quantity).toBe(10);
  });

  // case: SWHJ9-C-4541@v1
  test("[SWHJ9-C-4541] the entry page has its title and the enter link", async ({ page }) => {
    await page.goto("/supplier");
    await expect(page).toHaveTitle("Java Pet Store - Supplier application");
    await expect(page.getByRole("link", { name: "Click here to enter Supplier" })).toBeVisible();
  });

  // case: SWHJ9-C-4542@v1
  test("[SWHJ9-C-4542] following the enter link reaches the supplier application's first screen", async ({ page }) => {
    await asAdmin(page);
    await page.goto("/supplier");
    await page.getByRole("link", { name: "Click here to enter Supplier" }).click();
    await expect(page).not.toHaveURL(/\/supplier\/?$/);
    await expect(page.locator("body")).toContainText(/Supplier/);
  });

  // case: SWHJ9-C-4547@v1
  test("[SWHJ9-C-4547] after an update the page has its title, heading and success message", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-1", 10);
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    const row = page.getByRole("row").filter({ hasText: "EST-1" });
    await row.getByRole("textbox").fill("12");
    await row.getByRole("checkbox").check();
    await page.locator("form").evaluate((f) => (f as HTMLFormElement).requestSubmit());
    await expect(page).toHaveTitle("Java Pet Store - Supplier Home Page");
    await expect(page.getByRole("heading", { name: "Java Pet Store - Supplier Home Page" })).toBeVisible();
    await expect(page.getByText("Inventory was updated successfully !!!!!")).toBeVisible();
  });

  // case: SWHJ9-C-4548@v1
  test("[SWHJ9-C-4548] Display Inventory on the result page shows the current inventory", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-1", 10);
    await asAdmin(page);
    await page.goto("/supplier/home");
    await expect(page.getByText("To view current inventory, click here :")).toBeVisible();
    await page.getByRole("button", { name: "Display Inventory" }).click();
    await expect(page.locator("body")).toContainText("EST-1");
  });

  // case: SWHJ9-C-4549@v1
  test("[SWHJ9-C-4549] Logout on the result page logs the user out", async ({ page }) => {
    await asAdmin(page);
    await page.goto("/supplier/home");
    await expect(page.getByText("To logout of Pet Store Supplier, click here :")).toBeVisible();
    await page.getByRole("button", { name: "Logout" }).click();
    await expect(page.getByRole("button", { name: "Logout" })).toHaveCount(0);
  });

  // case: SWHJ9-C-4550@v1
  test("[SWHJ9-C-4550] the home page Display Inventory button shows the current inventory", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-7", 3);
    await asAdmin(page);
    await page.goto("/supplier/home");
    await page.getByRole("button", { name: "Display Inventory" }).click();
    await expect(page.locator("body")).toContainText("EST-7");
  });

  // case: SWHJ9-C-4551@v1
  test("[SWHJ9-C-4551] the home page Logout button logs the user out", async ({ page }) => {
    await asAdmin(page);
    await page.goto("/supplier/home");
    await page.getByRole("button", { name: "Logout" }).click();
    await expect(page.getByRole("button", { name: "Logout" })).toHaveCount(0);
  });

  // case: SWHJ9-C-4631@v1
  test("[SWHJ9-C-4631] a GET shows the entry page", async ({ page }) => {
    const r = await page.request.get("/api/supplier/request-processor");
    expect((await r.json()).forwardedTo).toBe("/index.jsp");
  });

  // case: SWHJ9-C-4634@v1
  test("[SWHJ9-C-4634] a GET is answered with the entry page", async ({ page }) => {
    const r = await page.request.get("/api/supplier/request-processor");
    expect((await r.json()).forwardedTo).toBe("/index.jsp");
  });

  // case: SWHJ9-C-4635@v1
  test("[SWHJ9-C-4635] a POST naming ' logout ' with spaces shows the logout page", async ({ page }) => {
    const r = await post(page, { currentScreen: " logout " });
    expect((await r.json()).forwardedTo).toMatch(/logout/i);
  });

  // case: SWHJ9-C-4636@v1
  test("[SWHJ9-C-4636] a POST naming the display inventory screen shows the inventory display page", async ({ page }) => {
    const r = await post(page, { currentScreen: "displayinventory" });
    expect((await r.json()).forwardedTo).toMatch(/inventory/i);
  });

  // case: SWHJ9-C-4637@v1
  test("[SWHJ9-C-4637] a POST with no screen name gives a clear error or the default page, not a crash or empty response", async ({ page }) => {
    const r = await post(page, {});
    expect(r.status()).toBeLessThan(500);
    expect((await r.text()).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4638@v1
  test("[SWHJ9-C-4638] a POST with an unrecognised screen name gives a clear error or the default page, not an empty response", async ({ page }) => {
    const r = await post(page, { currentScreen: "no-such-screen" });
    expect(r.status()).toBeLessThan(500);
    expect((await r.text()).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4670@v1
  test("[SWHJ9-C-4670] a valid update changes the inventory, processes pending orders and shows the inventory-updated page", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-1", 0);
    const po = `PO-4670-${Date.now().toString(36)}`;
    await page.request.post("/api/supplier/ops/supplier-order/create-from-data", { data: { poId: po, poDate: 1773537000000, shippingDate: 1773537000000, lines: [{ itemId: "EST-1", quantity: 2 }] } });
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    const row = page.getByRole("row").filter({ hasText: "EST-1" });
    await row.getByRole("textbox").fill("33");
    await row.getByRole("checkbox").check();
    await page.locator("form").evaluate((f) => (f as HTMLFormElement).requestSubmit());
    await expect(page.getByText("Inventory was updated successfully !!!!!")).toBeVisible();
    const stock = await page.request.get("/api/supplier/db/rows/inventory", { params: { itemId: "EST-1" } });
    expect((await stock.json())[0].quantity).toBe(31);
    const order = await page.request.get("/api/supplier/db/rows/supplier_order", { params: { poId: po } });
    expect((await order.json())[0].po_status).toBe("COMPLETED");
    // invoices are sent in the same all-or-nothing update: the update operation reports them
    await seed(page, "EST-2", 0);
    const upd = await page.request.post("/api/supplier/ops/inventory/update", { data: { updates: [{ itemId: "EST-2", marked: true, newQuantity: "9" }], pendingOrder: { itemId: "EST-2", quantity: 2 } } });
    const body = await upd.json();
    expect(body.error).toBeFalsy();
    expect(body.invoicesSent).toBe(1);
  });

  // case: SWHJ9-C-4671@v1
  test("[SWHJ9-C-4671] a new quantity of abc changes nothing and shows an error page", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-1", 10);
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    const row = page.getByRole("row").filter({ hasText: "EST-1" });
    await row.getByRole("textbox").fill("abc");
    await row.getByRole("checkbox").check();
    await page.locator("form").evaluate((f) => (f as HTMLFormElement).requestSubmit());
    await expect(page.locator("body")).toContainText(/error/i);
    const stock = await page.request.get("/api/supplier/db/rows/inventory", { params: { itemId: "EST-1" } });
    expect((await stock.json())[0].quantity).toBe(10);
  });

  // case: SWHJ9-C-4672@v1
  test("[SWHJ9-C-4672] an update whose invoice cannot be sent rolls back and shows an error page", async ({ page }) => {
    await reset(page);
    await seed(page, "EST-1", 0);
    await page.request.post("/api/supplier/ops/fault", { data: { fault: "invoice-send", pendingOrder: { itemId: "EST-1", quantity: 2 } } });
    await asAdmin(page);
    await page.goto("/supplier/inventory");
    const row = page.getByRole("row").filter({ hasText: "EST-1" });
    await row.getByRole("textbox").fill("9");
    await row.getByRole("checkbox").check();
    await page.locator("form").evaluate((f) => (f as HTMLFormElement).requestSubmit());
    await expect(page.locator("body")).toContainText(/error/i);
    const stock = await page.request.get("/api/supplier/db/rows/inventory", { params: { itemId: "EST-1" } });
    expect((await stock.json())[0].quantity).toBe(0);
  });

  // case: SWHJ9-C-4673@v1
  test("[SWHJ9-C-4673] a request naming an unknown screen gives a clear error or the default page, not an empty response", async ({ page }) => {
    const r = await post(page, { currentScreen: "unknown-screen" });
    expect(r.status()).toBeLessThan(500);
    expect((await r.text()).length).toBeGreaterThan(0);
  });
});
