import { expect, test, type Page } from "@playwright/test";
import { o, op, seed } from "../api/harness";

// Browser cases of the admin capability. The pages and test ids are those described at the top of
// admin-client.spec.ts, plus: toolbar buttons testid toolbar-orders, toolbar-sales, toolbar-about
// (aria-pressed for the two toggles), charts testid pie-chart and bar-chart, the About dialog
// testid about-dialog with about-name and about-message, the window testid client-window.
type Req = Parameters<typeof op>[0];

const openClient = async (page: Page) => {
  await page.goto("/admin/client");
  await expect(page.getByRole("tab", { name: "View Non-Pending Orders" })).toBeVisible();
};
const enterAdmin = async (page: Page) => {
  await page.goto("/admin");
  await page.getByRole("link", { name: "Click here to enter Admin" }).click();
};
const menu = async (page: Page, name: string, item: string) => {
  await page.getByRole("button", { name }).click();
  await page.getByRole("menuitem", { name: item }).click();
};
const status = (page: Page) => page.getByTestId("status-bar");
const dialog = (page: Page) => page.getByRole("dialog");
const openSales = (page: Page) => menu(page, "View", "Show Sales Information");
const openOrders = (page: Page) => menu(page, "View", "Show Orders Information");
const pie = async (page: Page) => {
  await openSales(page);
  await page.getByRole("tab", { name: "Pie Chart" }).click();
};
const bar = async (page: Page) => {
  await openSales(page);
  await page.getByRole("tab", { name: "Bar Chart" }).click();
};
const north = (page: Page) => page.locator('[data-testid="chart-north-panel"]:visible');
const getData = (page: Page) => north(page).getByRole("button", { name: "Get Data" });
const refresh = (page: Page) => page.getByRole("button", { name: "Refresh Data" });
const approveTab = (page: Page) => page.getByRole("tab", { name: "Process Pending Orders" }).click();
const viewTab = (page: Page) => page.getByRole("tab", { name: "View Non-Pending Orders" }).click();
const btn = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const row = (page: Page, id: number, table = "approve-table") =>
  page
    .getByTestId(table)
    .getByRole("row")
    .filter({ has: page.getByRole("cell", { name: String(id), exact: true }) });
const dataRows = (page: Page, table: string) =>
  page.getByTestId(table).getByRole("row").filter({ has: page.getByRole("cell") });
const setup = async (request: Req, extra: ReturnType<typeof o>[] = []) => {
  await op(request, "reset");
  await seed(request, [o(1, "PENDING"), o(2, "PENDING"), o(3, "APPROVED"), o(4, "DENIED"), ...extra]);
};
const seedSales = (request: Req, category = "FISH", item = "Goldfish") =>
  op(request, "seed-sales", { lines: [{ category, item, quantity: 4, unitPrice: 7 }] });
/** Holds every call to the admin API until the returned function is called. */
const hold = async (page: Page) => {
  let release!: () => void;
  const gate = new Promise<void>((r) => (release = r));
  await page.route("**/api/admin/**", async (route) => {
    await gate;
    await route.continue();
  });
  return release;
};
const box = async (loc: ReturnType<Page["locator"]>) => {
  const b = await loc.boundingBox();
  if (!b) throw new Error("element has no box");
  return b;
};
const style = (loc: ReturnType<Page["locator"]>, prop: string) =>
  loc.evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop);
const adminCall = (page: Page, text: string) =>
  page.waitForRequest((r) => r.url().includes("/api/admin") && (r.postData() ?? "").includes(text));
const fillDates = async (page: Page, start: string, end: string) => {
  await north(page).getByLabel("Start Date").fill(start);
  await north(page).getByLabel("End Date").fill(end);
};

test.describe("order-administration: admin landing and admin pages", () => {
  test.beforeEach(async ({ request }) => setup(request));

  // case: SWHJ9-C-4106@v1
  test("[SWHJ9-C-4106] the landing page has the title, the heading and the enter link", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveTitle("Java Pet Store Admin Page");
    await expect(page.getByRole("heading", { name: "Java Pet Store Admin Page" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Click here to enter Admin" })).toBeVisible();
  });

  // case: SWHJ9-C-4107@v1
  test("[SWHJ9-C-4107] following the enter link reaches the admin request entry point", async ({ page }) => {
    await page.goto("/admin");
    const reached = page.waitForRequest((r) => r.url().includes("request-processor"));
    await page.getByRole("link", { name: "Click here to enter Admin" }).click();
    expect((await reached).url()).toContain("request-processor");
  });

  // case: SWHJ9-C-4133@v1
  test("[SWHJ9-C-4133] the admin page has its title, heading and the sales, revenue, orders and approval text", async ({ page }) => {
    await enterAdmin(page);
    await expect(page).toHaveTitle("Java[tm] Pet Store Admin Page");
    await expect(page.getByRole("heading", { name: "Java Pet Store Admin Page" })).toBeVisible();
    await expect(page.locator("body")).toContainText(/sales/i);
    await expect(page.locator("body")).toContainText(/revenue/i);
    await expect(page.locator("body")).toContainText(/orders by state/i);
    await expect(page.locator("body")).toContainText(/approve or deny pending orders/i);
  });

  // case: SWHJ9-C-4134@v1
  test("[SWHJ9-C-4134] the Java WebStart link leads to java.sun.com's webstart page", async ({ page }) => {
    const target = "http://java.sun.com/products/javawebstart/";
    await page.route(target, (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<html></html>" }));
    await enterAdmin(page);
    await page.locator(`a[href="${target}"]`).click();
    await expect(page).toHaveURL(target);
  });

  // case: SWHJ9-C-4135@v1
  test("[SWHJ9-C-4135] the root of the admin site shows the landing page, not a not-found error", async ({ page }) => {
    const res = await page.goto("/admin/");
    expect(res?.status()).toBeLessThan(400);
    await expect(page.getByRole("heading", { name: "Java Pet Store Admin Page" })).toBeVisible();
  });

  // case: SWHJ9-C-4270@v1
  test("[SWHJ9-C-4270] submitting Launch Rich Client sends the order management request", async ({ page }) => {
    await enterAdmin(page);
    await expect(page.getByText("To launch the JAVA Web Start based Rich Client click here :")).toBeVisible();
    const sent = adminCall(page, "manageorders");
    await page.getByRole("button", { name: "Launch Rich Client" }).click();
    expect((await sent).method()).toBe("POST");
  });

  // case: SWHJ9-C-4271@v1
  test("[SWHJ9-C-4271] submitting logout sends the log out request", async ({ page }) => {
    await enterAdmin(page);
    await expect(page.getByText("To logout of Pet Store Admin click here :")).toBeVisible();
    const sent = adminCall(page, "logout");
    await page.getByRole("button", { name: "logout" }).click();
    expect((await sent).method()).toBe("POST");
  });
});

test.describe("order-administration: orders tables", () => {
  test.beforeEach(async ({ request }) => {
    await op(request, "reset");
    await seed(request, [
      o(3, "APPROVED", { amount: 5 }),
      o(4, "DENIED", { amount: 50 }),
      o(5, "COMPLETED", { amount: 20 }),
      o(1, "PENDING", { amount: 30 }),
      o(2, "PENDING", { amount: 10 }),
    ]);
  });
  const amounts = (page: Page, table: string) =>
    dataRows(page, table).evaluateAll((rows) =>
      rows.map((r) => Number((r.querySelectorAll("td,[role=cell]")[3]?.textContent ?? "").replace(/[^\d.]/g, ""))),
    );
  const headers = (page: Page, table: string) => page.getByTestId(table).getByRole("columnheader").allTextContents();

  // case: SWHJ9-C-4182@v1
  test("[SWHJ9-C-4182] clicking a column header sorts the rows by that column", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("orders-view-table").getByRole("columnheader", { name: "Amount" }).click();
    const sorted = await amounts(page, "orders-view-table");
    const asc = [...sorted].sort((a, b) => a - b);
    expect([asc, [...asc].reverse()]).toContainEqual(sorted);
  });

  // case: SWHJ9-C-4183@v1
  test("[SWHJ9-C-4183] dragging a column header does not change the column order", async ({ page }) => {
    await openClient(page);
    const before = await headers(page, "orders-view-table");
    await page.getByTestId("orders-view-table").getByRole("columnheader", { name: "ID" })
      .dragTo(page.getByTestId("orders-view-table").getByRole("columnheader", { name: "Status" }));
    expect(await headers(page, "orders-view-table")).toEqual(before);
  });

  // case: SWHJ9-C-4184@v1
  test("[SWHJ9-C-4184] clicking a row selects it", async ({ page }) => {
    await openClient(page);
    const r = row(page, 3, "orders-view-table");
    await r.click();
    await expect(r).toHaveAttribute("aria-selected", "true");
  });

  // case: SWHJ9-C-4244@v1
  test("[SWHJ9-C-4244] the orders table shows one row per order held", async ({ page }) => {
    await openClient(page);
    await expect(dataRows(page, "orders-view-table")).toHaveCount(3);
  });

  // case: SWHJ9-C-4245@v1
  test("[SWHJ9-C-4245] the orders table shows no rows when there is no order data", async ({ page, request }) => {
    await op(request, "reset");
    await openClient(page);
    await expect(dataRows(page, "orders-view-table")).toHaveCount(0);
  });

  // case: SWHJ9-C-4333@v1
  test("[SWHJ9-C-4333] the orders table fills the centre of the panel inside a lowered soft bevel border", async ({ page }) => {
    await openClient(page);
    const panel = page.getByTestId("orders-view-panel");
    expect(await style(panel, "border-top-style")).toBe("inset");
    const p = await box(panel);
    const t = await box(page.getByTestId("orders-view-table"));
    expect(t.x + t.width / 2).toBeCloseTo(p.x + p.width / 2, -1);
    expect(t.y + t.height / 2).toBeCloseTo(p.y + p.height / 2, -2);
  });

  // case: SWHJ9-C-4398@v1
  test("[SWHJ9-C-4398] clicking a header of the approval table sorts its rows", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await page.getByTestId("approve-table").getByRole("columnheader", { name: "Amount" }).click();
    const sorted = await amounts(page, "approve-table");
    const asc = [...sorted].sort((a, b) => a - b);
    expect([asc, [...asc].reverse()]).toContainEqual(sorted);
  });

  // case: SWHJ9-C-4399@v1
  test("[SWHJ9-C-4399] dragging a header of the approval table does not move the columns", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    const before = await headers(page, "approve-table");
    await page.getByTestId("approve-table").getByRole("columnheader", { name: "ID" })
      .dragTo(page.getByTestId("approve-table").getByRole("columnheader", { name: "Status" }));
    expect(await headers(page, "approve-table")).toEqual(before);
  });

  // case: SWHJ9-C-4400@v1
  test("[SWHJ9-C-4400] a status other than the three known is drawn with default rendering", async ({ page }) => {
    await openClient(page);
    const cells = row(page, 5, "orders-view-table").getByRole("cell");
    const colour = await style(cells.filter({ hasText: "COMPLETED" }), "background-color");
    expect(colour).toBe(await style(cells.filter({ hasText: "u5" }), "background-color"));
  });

  // case: SWHJ9-C-4401@v1
  test("[SWHJ9-C-4401] cells of columns other than status get no status colouring", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await btn(page, "Approve").click();
    const r = row(page, 1);
    const idColour = await style(r.getByRole("cell", { name: "1", exact: true }), "background-color");
    const userColour = await style(r.getByRole("cell", { name: "u1" }), "background-color");
    const statusColour = await style(r.getByTestId("status-cell"), "background-color");
    expect(idColour).toBe(userColour);
    expect(statusColour).not.toBe(idColour);
  });

  // case: SWHJ9-C-4354@v1
  test("[SWHJ9-C-4354] the status choices of a row are PENDING, APPROVED, DENIED in that order", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).getByTestId("status-cell").getByRole("combobox").click();
    expect(await page.getByRole("option").allTextContents()).toEqual(["PENDING", "APPROVED", "DENIED"]);
  });

  // case: SWHJ9-C-4355@v1
  test("[SWHJ9-C-4355] the approval table fills the main area and the buttons are below it", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    const t = await box(page.getByTestId("approve-table"));
    const b = await box(btn(page, "Approve"));
    expect(b.y).toBeGreaterThanOrEqual(t.y + t.height - 1);
    expect(t.width).toBeGreaterThan(b.width * 3);
  });

  // case: SWHJ9-C-4330@v1
  test("[SWHJ9-C-4330] the approval table shows new data and its status column keeps editor and colours", async ({ page, request }) => {
    await openClient(page);
    await approveTab(page);
    await seed(request, [o(9, "PENDING"), o(1, "PENDING")]);
    await refresh(page).click();
    await expect(row(page, 9)).toBeVisible();
    await expect(row(page, 9).getByTestId("status-cell").getByRole("combobox")).toBeVisible();
    expect(await style(row(page, 9).getByTestId("status-cell"), "background-color")).not.toMatch(/^rgba\(0, 0, 0, 0\)$/);
  });

  // case: SWHJ9-C-4208@v1
  test("[SWHJ9-C-4208] changed order data shows in both the orders view and the approval panel", async ({ page, request }) => {
    await openClient(page);
    await seed(request, [o(1, "PENDING"), o(10, "APPROVED"), o(11, "PENDING")]);
    await refresh(page).click();
    await expect(row(page, 10, "orders-view-table")).toBeVisible();
    await approveTab(page);
    await expect(row(page, 11)).toBeVisible();
  });

  // case: SWHJ9-C-4366@v1
  test("[SWHJ9-C-4366] in German the order statuses read Angenommen, Abgelehnt, Offen and Erledigt", async ({ browser }) => {
    const ctx = await browser.newContext({ locale: "de-DE" });
    const page = await ctx.newPage();
    await openClient(page);
    const view = page.getByTestId("orders-view-table");
    for (const s of ["Angenommen", "Abgelehnt", "Erledigt"]) await expect(view).toContainText(s);
    await approveTab(page);
    await expect(page.getByTestId("approve-table")).toContainText("Offen");
    await ctx.close();
  });
});

test.describe("order-administration: approving, denying and committing", () => {
  test.beforeEach(async ({ request }) => setup(request));

  // case: SWHJ9-C-4200@v1
  test("[SWHJ9-C-4200] the buttons Approve, Deny and Commit are in a row in that order", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    const [a, d, c] = [await box(btn(page, "Approve")), await box(btn(page, "Deny")), await box(btn(page, "Commit"))];
    expect(a.x).toBeLessThan(d.x);
    expect(d.x).toBeLessThan(c.x);
    expect(Math.abs(a.y - d.y)).toBeLessThan(2);
    expect(Math.abs(d.y - c.y)).toBeLessThan(2);
  });

  // case: SWHJ9-C-4201@v1
  test("[SWHJ9-C-4201] a button's mnemonic activates it", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    const key = async (name: string) => {
      const k = (await btn(page, name).getAttribute("aria-keyshortcuts")) ?? "";
      expect(k).not.toBe("");
      return k;
    };
    await row(page, 1).click();
    await page.keyboard.press(await key("Approve"));
    await expect(row(page, 1).getByTestId("status-cell")).toHaveText("APPROVED");
    await row(page, 2).click();
    await page.keyboard.press(await key("Deny"));
    await expect(row(page, 2).getByTestId("status-cell")).toHaveText("DENIED");
    await page.keyboard.press(await key("Commit"));
    await expect(row(page, 1)).toHaveCount(0);
    await expect(row(page, 2)).toHaveCount(0);
    await viewTab(page);
    await expect(row(page, 1, "orders-view-table")).toContainText("APPROVED");
    await expect(row(page, 2, "orders-view-table")).toContainText("DENIED");
  });

  // case: SWHJ9-C-4202@v1
  test("[SWHJ9-C-4202] Approve sets both selected rows to APPROVED", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await row(page, 2).click({ modifiers: ["Control"] });
    await btn(page, "Approve").click();
    await expect(row(page, 1).getByTestId("status-cell")).toHaveText("APPROVED");
    await expect(row(page, 2).getByTestId("status-cell")).toHaveText("APPROVED");
  });

  // case: SWHJ9-C-4203@v1
  test("[SWHJ9-C-4203] Approve with no row selected changes nothing", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await btn(page, "Approve").click();
    await expect(row(page, 1).getByTestId("status-cell")).toHaveText("PENDING");
    await expect(row(page, 2).getByTestId("status-cell")).toHaveText("PENDING");
  });

  // case: SWHJ9-C-4204@v1
  test("[SWHJ9-C-4204] Deny sets both selected rows to DENIED", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await row(page, 2).click({ modifiers: ["Control"] });
    await btn(page, "Deny").click();
    await expect(row(page, 1).getByTestId("status-cell")).toHaveText("DENIED");
    await expect(row(page, 2).getByTestId("status-cell")).toHaveText("DENIED");
  });

  // case: SWHJ9-C-4205@v1
  test("[SWHJ9-C-4205] Deny with no row selected changes nothing", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await btn(page, "Deny").click();
    await expect(row(page, 1).getByTestId("status-cell")).toHaveText("PENDING");
    await expect(row(page, 2).getByTestId("status-cell")).toHaveText("PENDING");
  });

  // case: SWHJ9-C-4319@v1
  test("[SWHJ9-C-4319] an approval the server does not confirm shows a failure and leaves the order status unchanged", async ({ page }) => {
    await page.route("**/api/admin/appl-request", async (route) => {
      if ((route.request().postData() ?? "").includes("UPDATESTATUS"))
        await route.fulfill({
          status: 200,
          contentType: "text/xml",
          body: "<Response><Type>UPDATEORDERS</Type><Status>FAILURE</Status></Response>",
        });
      else await route.continue();
    });
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await btn(page, "Approve").click();
    await btn(page, "Commit").click();
    await expect(dialog(page)).toBeVisible();
    await dialog(page).getByRole("button").first().click();
    await viewTab(page);
    await expect(row(page, 1, "orders-view-table")).toHaveCount(0);
  });

  // case: SWHJ9-C-4320@v1
  test("[SWHJ9-C-4320] a confirmed change shows the order with its new status", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await btn(page, "Approve").click();
    await btn(page, "Commit").click();
    await viewTab(page);
    await expect(row(page, 1, "orders-view-table")).toContainText("APPROVED");
  });

  // case: SWHJ9-C-4343@v1
  test("[SWHJ9-C-4343] performing an update disables actions, shows the updating message and does not block the window", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await btn(page, "Approve").click();
    const release = await hold(page);
    await btn(page, "Commit").click();
    await expect(status(page)).toHaveText("Updating data on the server...");
    await expect(refresh(page)).toBeDisabled();
    await page.getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("menuitem", { name: "Show Sales Information" })).toBeVisible();
    release();
  });

  // case: SWHJ9-C-4344@v1
  test("[SWHJ9-C-4344] the update answer replaces the orders, clears the status message and enables the actions", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await btn(page, "Approve").click();
    await btn(page, "Commit").click();
    await expect(status(page)).toHaveText(/^\s*$/);
    await expect(refresh(page)).toBeEnabled();
    await expect(row(page, 1)).toHaveCount(0);
    await viewTab(page);
    await expect(row(page, 1, "orders-view-table")).toContainText("APPROVED");
  });

  // case: SWHJ9-C-4261@v1
  test("[SWHJ9-C-4261] a status bar message that is set is shown", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 2).click();
    await btn(page, "Deny").click();
    const release = await hold(page);
    await btn(page, "Commit").click();
    await expect(status(page)).toHaveText("Updating data on the server...");
    release();
  });

  // case: SWHJ9-C-4262@v1
  test("[SWHJ9-C-4262] a null status bar message shows a single space", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 2).click();
    await btn(page, "Deny").click();
    await btn(page, "Commit").click();
    await expect.poll(() => status(page).textContent()).toBe(" ");
  });

  // case: SWHJ9-C-4321@v1
  test("[SWHJ9-C-4321] refreshing with an uncommitted APPROVED row and pressing OK starts the refresh", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await btn(page, "Approve").click();
    await refresh(page).click();
    const release = await hold(page);
    const sent = adminCall(page, "");
    await dialog(page).getByRole("button", { name: "OK" }).click();
    await expect(status(page)).toHaveText("Retrieving data from the server...");
    await expect(refresh(page)).toBeDisabled();
    await sent;
    release();
  });

  // case: SWHJ9-C-4322@v1
  test("[SWHJ9-C-4322] refreshing with an uncommitted DENIED row and pressing Cancel does nothing", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 2).click();
    await btn(page, "Deny").click();
    let calls = 0;
    page.on("request", (r) => r.url().includes("/api/admin") && calls++);
    await refresh(page).click();
    await dialog(page).getByRole("button", { name: "Cancel" }).click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(status(page)).toHaveText(/^\s*$/);
    await expect(refresh(page)).toBeEnabled();
    expect(calls).toBe(0);
  });

  // case: SWHJ9-C-4323@v1
  test("[SWHJ9-C-4323] refreshing with all rows PENDING shows no warning and requests the refresh", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    const sent = adminCall(page, "");
    await refresh(page).click();
    await sent;
    await expect(dialog(page)).toHaveCount(0);
  });

  // case: SWHJ9-C-4325@v1
  test("[SWHJ9-C-4325] refreshing a chart with uncommitted decisions shows no warning and starts the retrieval", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    await row(page, 1).click();
    await btn(page, "Approve").click();
    await pie(page);
    const release = await hold(page);
    await getData(page).click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(status(page)).toHaveText("Retrieving data from the server...");
    await expect(refresh(page)).toBeDisabled();
    release();
  });

  // case: SWHJ9-C-4331@v1
  test("[SWHJ9-C-4331] Approve, Deny and Commit are disabled while actions are disabled", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    const release = await hold(page);
    await refresh(page).click();
    for (const b of ["Approve", "Deny", "Commit"]) await expect(btn(page, b)).toBeDisabled();
    release();
  });

  // case: SWHJ9-C-4332@v1
  test("[SWHJ9-C-4332] Approve, Deny and Commit are enabled again when actions are enabled", async ({ page }) => {
    await openClient(page);
    await approveTab(page);
    const release = await hold(page);
    await refresh(page).click();
    await expect(btn(page, "Approve")).toBeDisabled();
    release();
    for (const b of ["Approve", "Deny", "Commit"]) await expect(btn(page, b)).toBeEnabled();
  });
});

test.describe("order-administration: charts", () => {
  test.beforeEach(async ({ request }) => setup(request));
  const chartHtml = (page: Page, id: string) => page.getByTestId(id).innerHTML();

  // case: SWHJ9-C-4143@v1
  test("[SWHJ9-C-4143] a refreshed pie chart shows the new data, clears the status message and enables the actions", async ({ page, request }) => {
    await openClient(page);
    await pie(page);
    const before = await chartHtml(page, "pie-chart");
    await seedSales(request, "BIRDS", "Parrot");
    const release = await hold(page);
    await getData(page).click();
    await expect(status(page)).toHaveText("Retrieving data from the server...");
    release();
    await expect(status(page)).toHaveText(/^\s*$/);
    await expect(refresh(page)).toBeEnabled();
    await expect.poll(() => chartHtml(page, "pie-chart")).not.toBe(before);
  });

  // case: SWHJ9-C-4144@v1
  test("[SWHJ9-C-4144] a refreshed bar chart shows the new data, clears the status message and enables the actions", async ({ page, request }) => {
    await openClient(page);
    await bar(page);
    const before = await chartHtml(page, "bar-chart");
    await seedSales(request, "BIRDS", "Parrot");
    const release = await hold(page);
    await getData(page).click();
    await expect(status(page)).toHaveText("Retrieving data from the server...");
    release();
    await expect(status(page)).toHaveText(/^\s*$/);
    await expect(refresh(page)).toBeEnabled();
    await expect.poll(() => chartHtml(page, "bar-chart")).not.toBe(before);
  });

  // case: SWHJ9-C-4206@v1
  test("[SWHJ9-C-4206] the bar chart panel's top area has the description, two date fields and the submit button", async ({ page }) => {
    await openClient(page);
    await bar(page);
    await expect(north(page)).toContainText("Showing total # of sales per category");
    await expect(north(page).getByLabel("Start Date")).toHaveValue("01/01/2001");
    await expect(north(page).getByLabel("End Date")).toHaveValue("12/31/2002");
    await expect(getData(page)).toBeVisible();
  });

  // case: SWHJ9-C-4207@v1
  test("[SWHJ9-C-4207] the bar chart fills the centre below the top area", async ({ page }) => {
    await openClient(page);
    await bar(page);
    const n = await box(north(page));
    const c = await box(page.getByTestId("bar-chart"));
    expect(c.y).toBeGreaterThanOrEqual(n.y + n.height - 1);
    expect(c.width).toBeGreaterThan(n.width / 2);
  });

  // case: SWHJ9-C-4209@v1
  test("[SWHJ9-C-4209] disabling actions disables the controls of the client and of all four panels", async ({ page }) => {
    await openClient(page);
    await openSales(page);
    const release = await hold(page);
    await refresh(page).click();
    await expect(refresh(page)).toBeDisabled();
    await openOrders(page);
    await approveTab(page);
    for (const b of ["Approve", "Deny", "Commit"]) await expect(btn(page, b)).toBeDisabled();
    await openSales(page);
    await page.getByRole("tab", { name: "Pie Chart" }).click();
    await expect(getData(page)).toBeDisabled();
    await page.getByRole("tab", { name: "Bar Chart" }).click();
    await expect(getData(page)).toBeDisabled();
    release();
    await expect(getData(page)).toBeEnabled();
  });

  // case: SWHJ9-C-4210@v1
  test("[SWHJ9-C-4210] at start the orders tabs are visible and the sales tabs are not", async ({ page }) => {
    await openClient(page);
    await expect(page.getByRole("tab", { name: "View Non-Pending Orders" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Process Pending Orders" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Pie Chart" })).toHaveCount(0);
    await expect(page.getByRole("tab", { name: "Bar Chart" })).toHaveCount(0);
  });

  // case: SWHJ9-C-4235@v1
  test("[SWHJ9-C-4235] the bar chart start date 1 January 2001 is shown as 01/01/2001", async ({ page }) => {
    await openClient(page);
    await bar(page);
    await expect(north(page).getByLabel("Start Date")).toHaveValue("01/01/2001");
  });

  // case: SWHJ9-C-4236@v1
  test("[SWHJ9-C-4236] disabling actions disables the bar chart submit button", async ({ page }) => {
    await openClient(page);
    await bar(page);
    await expect(getData(page)).toBeEnabled();
    const release = await hold(page);
    await refresh(page).click();
    await expect(getData(page)).toBeDisabled();
    release();
  });

  // case: SWHJ9-C-4237@v1
  test("[SWHJ9-C-4237] enabling actions enables the bar chart submit button", async ({ page }) => {
    await openClient(page);
    await bar(page);
    const release = await hold(page);
    await refresh(page).click();
    await expect(getData(page)).toBeDisabled();
    release();
    await expect(getData(page)).toBeEnabled();
  });

  // case: SWHJ9-C-4238@v1
  test("[SWHJ9-C-4238] new bar chart data redraws the bar chart", async ({ page, request }) => {
    await openClient(page);
    await bar(page);
    const before = await chartHtml(page, "bar-chart");
    await seedSales(request, "BIRDS", "Parrot");
    await refresh(page).click();
    await expect.poll(() => chartHtml(page, "bar-chart")).not.toBe(before);
  });

  // case: SWHJ9-C-4240@v1
  test("[SWHJ9-C-4240] the pie chart background is RGB (196,194,195)", async ({ page }) => {
    await openClient(page);
    await pie(page);
    expect(await style(page.getByTestId("pie-chart"), "background-color")).toBe("rgb(196, 194, 195)");
  });

  // case: SWHJ9-C-4241@v1
  test("[SWHJ9-C-4241] the bar chart background is RGB (196,194,195)", async ({ page }) => {
    await openClient(page);
    await bar(page);
    expect(await style(page.getByTestId("bar-chart"), "background-color")).toBe("rgb(196, 194, 195)");
  });

  // case: SWHJ9-C-4247@v1
  test("[SWHJ9-C-4247] new pie chart data redraws the pie chart with matching category labels", async ({ page, request }) => {
    await openClient(page);
    await pie(page);
    const before = await chartHtml(page, "pie-chart");
    await seedSales(request, "BIRDS", "Parrot");
    await refresh(page).click();
    await expect.poll(() => chartHtml(page, "pie-chart")).not.toBe(before);
    await expect(page.getByTestId("pie-chart")).toContainText(/birds/i);
  });

  // case: SWHJ9-C-4248@v1
  test("[SWHJ9-C-4248] new bar chart data redraws the bar chart with matching category labels", async ({ page, request }) => {
    await openClient(page);
    await bar(page);
    const before = await chartHtml(page, "bar-chart");
    await seedSales(request, "BIRDS", "Parrot");
    await refresh(page).click();
    await expect.poll(() => chartHtml(page, "bar-chart")).not.toBe(before);
    await expect(page.getByTestId("bar-chart")).toContainText(/birds/i);
  });

  // case: SWHJ9-C-4345@v1
  test("[SWHJ9-C-4345] setting new chart dates keeps them and requests the chart data for them", async ({ page }) => {
    await openClient(page);
    await pie(page);
    await fillDates(page, "03/04/2001", "05/06/2002");
    const sent = adminCall(page, "03/04/2001");
    await getData(page).click();
    expect((await sent).postData()).toContain("05/06/2002");
    await expect(north(page).getByLabel("Start Date")).toHaveValue("03/04/2001");
  });

  // case: SWHJ9-C-4346@v1
  test("[SWHJ9-C-4346] an unreadable bar chart start date shows an Error dialog naming the start date", async ({ page }) => {
    await openClient(page);
    await bar(page);
    await expectDateError(page, "abc", "12/31/2002", /start date/i);
  });

  // case: SWHJ9-C-4347@v1
  test("[SWHJ9-C-4347] an unreadable bar chart end date shows an Error dialog naming the end date", async ({ page }) => {
    await openClient(page);
    await bar(page);
    await expectDateError(page, "01/01/2001", "abc", /end date/i);
  });

  // case: SWHJ9-C-4348@v1
  test("[SWHJ9-C-4348] two valid bar chart dates are set and the data is retrieved", async ({ page }) => {
    await openClient(page);
    await bar(page);
    await fillDates(page, "03/04/2001", "05/06/2002");
    const sent = adminCall(page, "03/04/2001");
    await getData(page).click();
    expect((await sent).postData()).toContain("05/06/2002");
  });

  // case: SWHJ9-C-4350@v1
  test("[SWHJ9-C-4350] an unreadable pie chart start date shows an Error dialog naming the start date", async ({ page }) => {
    await openClient(page);
    await pie(page);
    await expectDateError(page, "abc", "12/31/2002", /start date/i);
  });

  // case: SWHJ9-C-4351@v1
  test("[SWHJ9-C-4351] an unreadable pie chart end date shows an Error dialog naming the end date", async ({ page }) => {
    await openClient(page);
    await pie(page);
    await expectDateError(page, "01/01/2001", "abc", /end date/i);
  });

  // case: SWHJ9-C-4352@v1
  test("[SWHJ9-C-4352] two valid pie chart dates are set and the data is retrieved", async ({ page }) => {
    await openClient(page);
    await pie(page);
    await fillDates(page, "03/04/2001", "05/06/2002");
    const sent = adminCall(page, "03/04/2001");
    await getData(page).click();
    expect((await sent).postData()).toContain("05/06/2002");
  });

  // case: SWHJ9-C-4353@v1
  test("[SWHJ9-C-4353] the bar chart uses the dates typed into its fields", async ({ page }) => {
    await openClient(page);
    await bar(page);
    await fillDates(page, "01/01/2001", "12/31/2001");
    const sent = adminCall(page, "12/31/2001");
    await getData(page).click();
    expect((await sent).postData()).toContain("01/01/2001");
  });

  // case: SWHJ9-C-4358@v1
  test("[SWHJ9-C-4358] the pie chart uses the dates typed into its fields", async ({ page }) => {
    await openClient(page);
    await pie(page);
    await fillDates(page, "01/01/2001", "12/31/2001");
    const sent = adminCall(page, "12/31/2001");
    await getData(page).click();
    expect((await sent).postData()).toContain("01/01/2001");
  });

  // case: SWHJ9-C-4356@v1
  test("[SWHJ9-C-4356] the pie chart panel's top area shows the label, the two dates, 'to' and Get Data", async ({ page }) => {
    await openClient(page);
    await pie(page);
    await expect(north(page)).toContainText("Showing total % of sales per category from");
    await expect(north(page)).toContainText("to");
    await expect(north(page).getByLabel("Start Date")).toHaveValue("01/01/2001");
    await expect(north(page).getByLabel("End Date")).toHaveValue("12/31/2002");
    await expect(getData(page)).toBeVisible();
  });

  // case: SWHJ9-C-4357@v1
  test("[SWHJ9-C-4357] the pie chart fills the centre below the top area", async ({ page }) => {
    await openClient(page);
    await pie(page);
    const n = await box(north(page));
    const c = await box(page.getByTestId("pie-chart"));
    expect(c.y).toBeGreaterThanOrEqual(n.y + n.height - 1);
    expect(c.width).toBeGreaterThan(n.width / 2);
  });

  // case: SWHJ9-C-4367@v1
  test("[SWHJ9-C-4367] in German the categories read Katzen, Vögel, Reptilien, Fische and Hunde", async ({ browser, request }) => {
    await op(request, "seed-sales", {
      lines: ["Cats", "Birds", "Reptiles", "Fish", "Dogs"].map((c) => ({ category: c, item: `${c}-1`, quantity: 1, unitPrice: 1 })),
    });
    const ctx = await browser.newContext({ locale: "de-DE" });
    const page = await ctx.newPage();
    await openClient(page);
    await pie(page);
    for (const c of ["Katzen", "Vögel", "Reptilien", "Fische", "Hunde"])
      await expect(page.getByTestId("pie-chart")).toContainText(c);
    await ctx.close();
  });

  // case: SWHJ9-C-4368@v1
  test("[SWHJ9-C-4368] in English statuses and categories read Approved, Denied, Pending, Completed, Cats, Birds, Reptiles, Fish, Dogs", async ({ browser, request }) => {
    await op(request, "seed-sales", {
      lines: ["Cats", "Birds", "Reptiles", "Fish", "Dogs"].map((c) => ({ category: c, item: `${c}-1`, quantity: 1, unitPrice: 1 })),
    });
    await seed(request, [o(1, "PENDING"), o(3, "APPROVED"), o(4, "DENIED"), o(5, "COMPLETED")]);
    const ctx = await browser.newContext({ locale: "en-US" });
    const page = await ctx.newPage();
    await openClient(page);
    const view = page.getByTestId("orders-view-table");
    for (const s of ["Approved", "Denied", "Completed"]) await expect(view).toContainText(s);
    await approveTab(page);
    await expect(page.getByTestId("approve-table")).toContainText("Pending");
    await pie(page);
    for (const c of ["Cats", "Birds", "Reptiles", "Fish", "Dogs"])
      await expect(page.getByTestId("pie-chart")).toContainText(c);
    await ctx.close();
  });

  // case: SWHJ9-C-4681@v1
  test("[SWHJ9-C-4681] the bar chart shows its axis labels and tallest bar fully, inside the margins", async ({ page, request }) => {
    await op(request, "seed-sales", {
      lines: [
        { category: "FISH", item: "Goldfish", quantity: 9, unitPrice: 7 },
        { category: "BIRDS", item: "Parrot", quantity: 3, unitPrice: 7 },
        { category: "CATS", item: "Tabby", quantity: 1, unitPrice: 7 },
      ],
    });
    await openClient(page);
    await bar(page);
    const chart = await box(page.getByTestId("bar-chart"));
    const labels = page.getByTestId("bar-chart").locator("text, [data-testid='axis-label']");
    await expect(labels.first()).toBeVisible();
    for (const l of await labels.all()) {
      const b = await box(l);
      expect(b.x).toBeGreaterThan(chart.x);
      expect(b.y).toBeGreaterThan(chart.y);
      expect(b.x + b.width).toBeLessThanOrEqual(chart.x + chart.width + 0.5);
      expect(b.y + b.height).toBeLessThanOrEqual(chart.y + chart.height + 0.5);
    }
    const bars = page.getByTestId("bar-chart").locator("rect, [data-testid='bar']");
    await expect(bars.first()).toBeVisible();
    const boxes = [];
    for (const r of await bars.all()) boxes.push(await box(r));
    // drop a full-size background rectangle; the rest are bars
    const drawn = boxes.filter((b) => b.width < chart.width * 0.9 && b.height > 0);
    expect(drawn.length).toBeGreaterThan(0);
    const tallest = drawn.reduce((m, b) => (b.height > m.height ? b : m));
    expect(tallest.y).toBeGreaterThan(chart.y);
    expect(tallest.x).toBeGreaterThan(chart.x);
    expect(tallest.x + tallest.width).toBeLessThanOrEqual(chart.x + chart.width + 0.5);
    expect(tallest.y + tallest.height).toBeLessThanOrEqual(chart.y + chart.height + 0.5);
    // the left margin leaves space for the axis labels: no label overlaps a bar horizontally
    const leftmostBar = Math.min(...drawn.map((b) => b.x));
    for (const l of await labels.all()) {
      const b = await box(l);
      if (b.x + b.width / 2 < leftmostBar) expect(b.x + b.width).toBeLessThanOrEqual(leftmostBar + 0.5);
    }
  });
});

const expectDateError = async (page: Page, start: string, end: string, field: RegExp) => {
  const before = await page.getByTestId("status-bar").textContent();
  let calls = 0;
  page.on("request", (r) => (r.postData() ?? "").includes("<Start>") && calls++);
  await fillDates(page, start, end);
  await getData(page).click();
  await expect(dialog(page)).toContainText("Error");
  await expect(dialog(page)).toContainText("Dates must be in the format of MM/dd/yyyy");
  await expect(dialog(page)).toContainText(field);
  expect(calls).toBe(0);
  expect(await page.getByTestId("status-bar").textContent()).toBe(before);
};

test.describe("order-administration: menus, toolbar and About", () => {
  test.beforeEach(async ({ request }) => setup(request));
  const tab = (page: Page, name: string) => page.getByRole("tab", { name });
  const orders = (page: Page) => page.getByTestId("toolbar-orders");
  const sales = (page: Page) => page.getByTestId("toolbar-sales");

  // case: SWHJ9-C-4185@v1
  test("[SWHJ9-C-4185] choosing About shows a modal dialog centred on the window", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    await expect(dialog(page)).toBeVisible();
    await expect(dialog(page)).toHaveAttribute("aria-modal", "true");
    await expect(dialog(page).getByRole("heading").first()).not.toHaveText(/^\s*$/);
    await expect(page.getByTestId("about-message")).not.toHaveText(/^\s*$/);
    const d = await box(dialog(page));
    const w = page.viewportSize()!;
    expect(d.x + d.width / 2).toBeCloseTo(w.width / 2, -1);
    expect(d.y + d.height / 2).toBeCloseTo(w.height / 2, -1);
  });

  // case: SWHJ9-C-4186@v1
  test("[SWHJ9-C-4186] choosing About a second time shows the dialog again, centred", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    await page.keyboard.press("Escape");
    await expect(dialog(page)).toHaveCount(0);
    await page.getByTestId("toolbar-about").click();
    await expect(dialog(page)).toBeVisible();
    const d = await box(dialog(page));
    const w = page.viewportSize()!;
    expect(d.x + d.width / 2).toBeCloseTo(w.width / 2, -1);
    expect(d.y + d.height / 2).toBeCloseTo(w.height / 2, -1);
  });

  // case: SWHJ9-C-4193@v1
  test("[SWHJ9-C-4193] the File menu contains Exit with its mnemonic", async ({ page }) => {
    await openClient(page);
    await page.getByRole("button", { name: "File" }).click();
    const exit = page.getByRole("menuitem", { name: "Exit Pet Store Admin" });
    await expect(exit).toBeVisible();
    expect((await exit.getAttribute("aria-keyshortcuts")) ?? "").not.toBe("");
  });

  // case: SWHJ9-C-4194@v1
  test("[SWHJ9-C-4194] resting on the Orders menu item shows a tooltip", async ({ page }) => {
    await openClient(page);
    await page.getByRole("button", { name: "View" }).click();
    await page.getByRole("menuitem", { name: "Show Orders Information" }).hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await expect(page.getByRole("tooltip")).not.toHaveText("");
  });

  // case: SWHJ9-C-4195@v1
  test("[SWHJ9-C-4195] resting on the Sales menu item shows no tooltip", async ({ page }) => {
    await openClient(page);
    await page.getByRole("button", { name: "View" }).click();
    await page.getByRole("menuitem", { name: "Show Orders Information" }).hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await page.getByRole("menuitem", { name: "Show Sales Information" }).hover();
    await expect(page.getByRole("tooltip")).toHaveCount(0);
  });

  // case: SWHJ9-C-4226@v1
  test("[SWHJ9-C-4226] the About dialog is 320 wide and 150 high", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    const d = await box(page.getByTestId("about-dialog"));
    expect(Math.round(d.width)).toBe(320);
    expect(Math.round(d.height)).toBe(150);
  });

  // case: SWHJ9-C-4227@v1
  test("[SWHJ9-C-4227] dragging the border of the About dialog does not change its size", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    const before = await box(page.getByTestId("about-dialog"));
    await page.mouse.move(before.x + before.width - 1, before.y + before.height - 1);
    await page.mouse.down();
    await page.mouse.move(before.x + before.width + 80, before.y + before.height + 80);
    await page.mouse.up();
    const after = await box(page.getByTestId("about-dialog"));
    expect([after.width, after.height]).toEqual([before.width, before.height]);
  });

  // case: SWHJ9-C-4228@v1
  test("[SWHJ9-C-4228] showing the About dialog runs its animation", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    await expect(page.getByTestId("about-dialog")).toHaveAttribute("data-animating", "true");
  });

  // case: SWHJ9-C-4229@v1
  test("[SWHJ9-C-4229] hiding the About dialog stops its animation", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    await expect(page.getByTestId("about-dialog")).toHaveAttribute("data-animating", "true");
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("about-dialog")).not.toHaveAttribute("data-animating", "true");
  });

  // case: SWHJ9-C-4230@v1
  test("[SWHJ9-C-4230] the About background blends from white to RGB (120,120,255)", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    const bg = await style(page.getByTestId("about-dialog"), "background-image");
    expect(bg).toContain("linear-gradient");
    expect(bg).toContain("rgb(255, 255, 255)");
    expect(bg).toContain("rgb(120, 120, 255)");
  });

  // case: SWHJ9-C-4231@v1
  test("[SWHJ9-C-4231] names in the About dialog are bold Dialog font at size 25", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    const name = page.getByTestId("about-name").first();
    expect(Number(await style(name, "font-weight"))).toBeGreaterThanOrEqual(700);
    expect(await style(name, "font-size")).toBe("25px");
    expect(await style(name, "font-family")).toContain("Dialog");
  });

  // case: SWHJ9-C-4233@v1
  test("[SWHJ9-C-4233] the About message label has a 60% white background and antialiased text", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    const label = page.getByTestId("about-message");
    expect(await style(label, "background-color")).toBe("rgba(255, 255, 255, 0.6)");
    expect(await style(label, "-webkit-font-smoothing")).toBe("antialiased");
  });

  // case: SWHJ9-C-4234@v1
  test("[SWHJ9-C-4234] the About message is centred, black and in the Dialog font", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").click();
    const label = page.getByTestId("about-message");
    expect(await style(label, "text-align")).toBe("center");
    expect(await style(label, "color")).toBe("rgb(0, 0, 0)");
    expect(await style(label, "font-family")).toContain("Dialog");
  });

  // case: SWHJ9-C-4249@v1
  test("[SWHJ9-C-4249] choosing Exit Pet Store Admin ends the application with exit code 0", async ({ page, request }) => {
    await openClient(page);
    await menu(page, "File", "Exit Pet Store Admin");
    await expect.poll(async () => (await op(request, "last-exit-code")).result).toBe(0);
  });

  // case: SWHJ9-C-4250@v1
  test("[SWHJ9-C-4250] choosing Orders from the sales view removes the sales tabs and shows the orders tabs", async ({ page }) => {
    await openClient(page);
    await openSales(page);
    await expect(tab(page, "Pie Chart")).toBeVisible();
    await openOrders(page);
    await expect(tab(page, "Pie Chart")).toHaveCount(0);
    await expect(tab(page, "View Non-Pending Orders")).toBeVisible();
    await expect(tab(page, "Process Pending Orders")).toBeVisible();
  });

  // case: SWHJ9-C-4251@v1
  test("[SWHJ9-C-4251] choosing Orders while the orders tabs are shown keeps them shown once", async ({ page }) => {
    await openClient(page);
    await openOrders(page);
    await expect(tab(page, "View Non-Pending Orders")).toHaveCount(1);
    await expect(tab(page, "Process Pending Orders")).toHaveCount(1);
  });

  // case: SWHJ9-C-4252@v1
  test("[SWHJ9-C-4252] choosing Sales from the orders view removes the orders tabs and shows the sales tabs", async ({ page }) => {
    await openClient(page);
    await openSales(page);
    await expect(tab(page, "View Non-Pending Orders")).toHaveCount(0);
    await expect(tab(page, "Pie Chart")).toBeVisible();
    await expect(tab(page, "Bar Chart")).toBeVisible();
  });

  // case: SWHJ9-C-4253@v1
  test("[SWHJ9-C-4253] choosing Sales while the sales tabs are shown keeps them shown once", async ({ page }) => {
    await openClient(page);
    await openSales(page);
    await openSales(page);
    await expect(tab(page, "Pie Chart")).toHaveCount(1);
    await expect(tab(page, "Bar Chart")).toHaveCount(1);
  });

  // case: SWHJ9-C-4260@v1
  test("[SWHJ9-C-4260] the status bar first shows Ready and not TEST", async ({ page }) => {
    await page.goto("/admin/client");
    await expect(status(page)).toHaveText("Ready");
    await expect(status(page)).not.toContainText("TEST");
  });

  // case: SWHJ9-C-4291@v1
  test("[SWHJ9-C-4291] selecting the Orders menu item also selects the Orders toolbar button", async ({ page }) => {
    await openClient(page);
    await openSales(page);
    await expect(orders(page)).toHaveAttribute("aria-pressed", "false");
    await openOrders(page);
    await expect(orders(page)).toHaveAttribute("aria-pressed", "true");
  });

  // case: SWHJ9-C-4292@v1
  test("[SWHJ9-C-4292] choosing sales deselects the Orders menu item and toolbar button", async ({ page }) => {
    await openClient(page);
    await expect(orders(page)).toHaveAttribute("aria-pressed", "true");
    await openSales(page);
    await expect(orders(page)).toHaveAttribute("aria-pressed", "false");
    await page.getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("menuitem", { name: "Show Orders Information" })).not.toHaveAttribute("aria-checked", "true");
  });

  // case: SWHJ9-C-4293@v1
  test("[SWHJ9-C-4293] selecting the Sales menu item also selects the Sales toolbar button", async ({ page }) => {
    await openClient(page);
    await expect(sales(page)).toHaveAttribute("aria-pressed", "false");
    await openSales(page);
    await expect(sales(page)).toHaveAttribute("aria-pressed", "true");
  });

  // case: SWHJ9-C-4294@v1
  test("[SWHJ9-C-4294] choosing orders deselects the Sales menu item and toolbar button", async ({ page }) => {
    await openClient(page);
    await openSales(page);
    await openOrders(page);
    await expect(sales(page)).toHaveAttribute("aria-pressed", "false");
    await page.getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("menuitem", { name: "Show Sales Information" })).not.toHaveAttribute("aria-checked", "true");
  });

  // case: SWHJ9-C-4295@v1
  test("[SWHJ9-C-4295] the window stays responsive while a slow refresh runs", async ({ page }) => {
    await openClient(page);
    const release = await hold(page);
    await refresh(page).click();
    await page.getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("menuitem", { name: "Show Sales Information" })).toBeVisible();
    await page.getByRole("menuitem", { name: "Show Sales Information" }).click();
    await expect(tab(page, "Pie Chart")).toBeVisible();
    release();
  });

  // case: SWHJ9-C-4296@v1
  test("[SWHJ9-C-4296] a request that returns data shows that data on the screen", async ({ page, request }) => {
    await openClient(page);
    await seed(request, [o(3, "APPROVED"), o(12, "DENIED")]);
    await refresh(page).click();
    await expect(row(page, 12, "orders-view-table")).toBeVisible();
  });

  // case: SWHJ9-C-4297@v1
  test("[SWHJ9-C-4297] a failing request shows the error and does not replace the data on screen", async ({ page, request }) => {
    await openClient(page);
    await seed(request, [o(12, "DENIED")]);
    await page.route("**/api/admin/**", (route) => route.fulfill({ status: 500, body: "boom" }));
    await refresh(page).click();
    await expect(dialog(page)).toBeVisible();
    await expect(row(page, 12, "orders-view-table")).toHaveCount(0);
    await expect(row(page, 3, "orders-view-table")).toBeVisible();
  });

  // case: SWHJ9-C-4298@v1
  test("[SWHJ9-C-4298] the screen shows the list of orders a completed request returned", async ({ page, request }) => {
    await openClient(page);
    await seed(request, [o(21, "APPROVED"), o(22, "DENIED")]);
    await refresh(page).click();
    await expect(row(page, 21, "orders-view-table")).toBeVisible();
    await expect(row(page, 22, "orders-view-table")).toBeVisible();
  });

  // case: SWHJ9-C-4317@v1
  test("[SWHJ9-C-4317] an unreachable server on refresh shows an error dialog, keeps the window open and the data unchanged", async ({ page }) => {
    await openClient(page);
    await page.route("**/api/admin/**", (route) => route.abort());
    await refresh(page).click();
    await expect(dialog(page)).toBeVisible();
    // localized title: the dialog has a non-empty accessible name; then a message beyond the title
    const title = dialog(page).getByRole("heading").first();
    await expect(title).not.toHaveText(/^\s*$/);
    const titleText = ((await title.textContent()) ?? "").trim();
    const all = ((await dialog(page).textContent()) ?? "").trim();
    expect(all.replace(titleText, "").replace(/\s+/g, "").length).toBeGreaterThan(0);
    await expect(row(page, 3, "orders-view-table")).toBeVisible();
    await expect(tab(page, "View Non-Pending Orders")).toBeVisible();
    await dialog(page).getByRole("button").first().click();
    await expect(refresh(page)).toBeEnabled();
    await approveTab(page);
    for (const b of ["Approve", "Deny", "Commit"]) await expect(btn(page, b)).toBeEnabled();
  });

  // case: SWHJ9-C-4318@v1
  test("[SWHJ9-C-4318] after the error dialog is closed a new refresh sends the request again and the actions are enabled", async ({ page }) => {
    await openClient(page);
    await page.route("**/api/admin/**", (route) => route.abort());
    await refresh(page).click();
    await dialog(page).getByRole("button").first().click();
    await page.unroute("**/api/admin/**");
    const sent = adminCall(page, "");
    await refresh(page).click();
    await sent;
    await expect(refresh(page)).toBeEnabled();
  });

  // case: SWHJ9-C-4324@v1
  test("[SWHJ9-C-4324] arriving refresh data clears the status message, updates the views and enables the actions", async ({ page, request }) => {
    await openClient(page);
    await seed(request, [o(3, "APPROVED"), o(30, "DENIED")]);
    await seedSales(request, "BIRDS", "Parrot");
    await pie(page);
    const pieBefore = await page.getByTestId("pie-chart").innerHTML();
    await bar(page);
    const barBefore = await page.getByTestId("bar-chart").innerHTML();
    const release = await hold(page);
    await refresh(page).click();
    await expect(status(page)).toHaveText("Retrieving data from the server...");
    release();
    await expect(status(page)).toHaveText(/^\s*$/);
    await expect(refresh(page)).toBeEnabled();
    await expect.poll(() => page.getByTestId("bar-chart").innerHTML()).not.toBe(barBefore);
    await pie(page);
    await expect.poll(() => page.getByTestId("pie-chart").innerHTML()).not.toBe(pieBefore);
    await openOrders(page);
    await expect(row(page, 30, "orders-view-table")).toBeVisible();
  });

  // case: SWHJ9-C-4334@v1
  test("[SWHJ9-C-4334] Exit shows its localized name and tooltip", async ({ page }) => {
    await openClient(page);
    await page.getByRole("button", { name: "File" }).click();
    const exit = page.getByRole("menuitem", { name: "Exit Pet Store Admin" });
    await exit.hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
  });

  // case: SWHJ9-C-4335@v1
  test("[SWHJ9-C-4335] Orders shows its localized name, tooltip and icon", async ({ page }) => {
    await openClient(page);
    await page.getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("menuitem", { name: "Show Orders Information" })).toBeVisible();
    await page.keyboard.press("Escape");
    await orders(page).hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await expect(orders(page).locator("img, svg")).toBeVisible();
  });

  // case: SWHJ9-C-4336@v1
  test("[SWHJ9-C-4336] Sales shows its localized name, tooltip and icon", async ({ page }) => {
    await openClient(page);
    await page.getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("menuitem", { name: "Show Sales Information" })).toBeVisible();
    await page.keyboard.press("Escape");
    await sales(page).hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await expect(sales(page).locator("img, svg")).toBeVisible();
  });

  // case: SWHJ9-C-4337@v1
  test("[SWHJ9-C-4337] About shows its localized tooltip and icon", async ({ page }) => {
    await openClient(page);
    await page.getByTestId("toolbar-about").hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await expect(page.getByTestId("toolbar-about").locator("img, svg")).toBeVisible();
  });

  // case: SWHJ9-C-4342@v1
  test("[SWHJ9-C-4342] a refresh retrieves orders and sales data and the tables and charts show it", async ({ page, request }) => {
    await openClient(page);
    await pie(page);
    const before = await page.getByTestId("pie-chart").innerHTML();
    await seed(request, [o(3, "APPROVED"), o(40, "DENIED")]);
    await seedSales(request, "BIRDS", "Parrot");
    await refresh(page).click();
    await expect.poll(() => page.getByTestId("pie-chart").innerHTML()).not.toBe(before);
    await openOrders(page);
    await expect(row(page, 40, "orders-view-table")).toBeVisible();
  });

  // case: SWHJ9-C-4359@v1
  test("[SWHJ9-C-4359] the initial window has menu bar and toolbar on top, the orders tabs in the centre, the status bar at the bottom", async ({ page }) => {
    await openClient(page);
    const file = await box(page.getByRole("button", { name: "File" }));
    const tabs = await box(tab(page, "View Non-Pending Orders"));
    const tool = await box(orders(page));
    const bar = await box(status(page));
    expect(file.y).toBeLessThan(tool.y + 1);
    expect(tool.y).toBeLessThan(tabs.y);
    expect(tabs.y).toBeLessThan(bar.y);
    await expect(tab(page, "Process Pending Orders")).toBeVisible();
    await expect(tab(page, "Pie Chart")).toHaveCount(0);
  });

  // case: SWHJ9-C-4360@v1
  test("[SWHJ9-C-4360] after choosing Sales the tabs are titled Pie Chart and Bar Chart", async ({ page }) => {
    await openClient(page);
    await openSales(page);
    await expect(tab(page, "Pie Chart")).toBeVisible();
    await expect(tab(page, "Bar Chart")).toBeVisible();
  });

  // case: SWHJ9-C-4361@v1
  test("[SWHJ9-C-4361] the client window is titled Pet Store Administration, 640 by 480, and retrieves its data", async ({ page }) => {
    const sent = page.waitForRequest((r) => r.url().includes("/api/admin"));
    await page.goto("/admin/client");
    await sent;
    await expect(page).toHaveTitle("Pet Store Administration");
    const w = await box(page.getByTestId("client-window"));
    expect([Math.round(w.width), Math.round(w.height)]).toEqual([640, 480]);
  });

  // case: SWHJ9-C-4362@v1
  test("[SWHJ9-C-4362] closing the window ends the application", async ({ page, request }) => {
    await openClient(page);
    await page.getByTestId("client-window").getByRole("button", { name: "Close" }).click();
    await expect.poll(async () => (await op(request, "client-state")).result.running).toBe(false);
  });

  // case: SWHJ9-C-4377@v1
  test("[SWHJ9-C-4377] while a request runs Refresh, About and Exit cannot be used", async ({ page }) => {
    await openClient(page);
    const release = await hold(page);
    await refresh(page).click();
    await expect(refresh(page)).toBeDisabled();
    await expect(page.getByTestId("toolbar-about")).toBeDisabled();
    await page.getByRole("button", { name: "File" }).click();
    await expect(page.getByRole("menuitem", { name: "Exit Pet Store Admin" })).toBeDisabled();
    release();
  });

  // case: SWHJ9-C-4378@v1
  test("[SWHJ9-C-4378] when actions are enabled again Refresh, About and Exit can be used", async ({ page }) => {
    await openClient(page);
    const release = await hold(page);
    await refresh(page).click();
    await expect(refresh(page)).toBeDisabled();
    release();
    await expect(refresh(page)).toBeEnabled();
    await expect(page.getByTestId("toolbar-about")).toBeEnabled();
    await page.getByRole("button", { name: "File" }).click();
    await expect(page.getByRole("menuitem", { name: "Exit Pet Store Admin" })).toBeEnabled();
  });

  // case: SWHJ9-C-4379@v1
  test("[SWHJ9-C-4379] an unrelated change leaves Refresh, About and Exit as they are", async ({ page }) => {
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Bar Chart" }).click();
    await north(page).getByLabel("Start Date").fill("02/02/2001");
    await expect(refresh(page)).toBeEnabled();
    await expect(page.getByTestId("toolbar-about")).toBeEnabled();
    await page.getByRole("button", { name: "File" }).click();
    await expect(page.getByRole("menuitem", { name: "Exit Pet Store Admin" })).toBeEnabled();
  });

  // case: SWHJ9-C-4406@v1
  test("[SWHJ9-C-4406] the toolbar starts with Orders selected, Sales not, icons only and a separator after them", async ({ page }) => {
    await openClient(page);
    await expect(orders(page)).toHaveAttribute("aria-pressed", "true");
    await expect(sales(page)).toHaveAttribute("aria-pressed", "false");
    await expect(orders(page)).toHaveText("");
    await expect(sales(page)).toHaveText("");
    await expect(page.getByRole("toolbar").getByRole("separator")).toBeVisible();
  });

  // case: SWHJ9-C-4407@v1
  test("[SWHJ9-C-4407] selecting the Sales button deselects the Orders button", async ({ page }) => {
    await openClient(page);
    await sales(page).click();
    await expect(sales(page)).toHaveAttribute("aria-pressed", "true");
    await expect(orders(page)).toHaveAttribute("aria-pressed", "false");
  });

  // case: SWHJ9-C-4408@v1
  test("[SWHJ9-C-4408] resting on the Refresh button shows its short description as a tooltip", async ({ page }) => {
    await openClient(page);
    await refresh(page).hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await expect(page.getByRole("tooltip")).not.toHaveText("");
  });
});
