import { expect, test, type Page } from "@playwright/test";
import { op, o, seed } from "../api/harness";

// The admin pages these specs are written against: /admin is the landing page and /admin/client
// the client window. The window has a menu bar (File, View buttons opening menus with menu items),
// a Refresh Data button, tabs (View Non-Pending Orders, Process Pending Orders, Pie Chart, Bar
// Chart), the tables testid orders-view-table and approve-table, buttons Approve, Deny and Commit,
// date fields labelled Start Date and End Date with a Get Data button, dialogs with role dialog,
// and a status bar with testid status-bar.
const openClient = async (page: Page) => {
  await page.goto("/admin/client");
  await expect(
    page
      .getByRole("heading", { name: /pet store administration/i })
      .or(page.getByText("Pet Store Administration").first()),
  ).toBeVisible();
};
const menu = async (page: Page, name: string, item: string) => {
  await page.getByRole("button", { name }).click();
  await page.getByRole("menuitem", { name: item }).click();
};
const status = (page: Page) => page.getByTestId("status-bar");
const dialog = (page: Page) => page.getByRole("dialog");
const openSales = async (page: Page) => {
  await menu(page, "View", "Show Sales Information");
};
const row = (page: Page, id: number) =>
  page
    .getByTestId("approve-table")
    .getByRole("row")
    .filter({ has: page.getByRole("cell", { name: String(id), exact: true }) });
const pendingSetup = async (request: Parameters<typeof op>[0]) => {
  await op(request, "reset");
  await seed(request, [o(1, "PENDING"), o(2, "PENDING"), o(3, "APPROVED"), o(4, "DENIED")]);
};

test.describe("order-administration: admin pages and client window", () => {
  test.beforeEach(async ({ request }) => pendingSetup(request));




  // case: SWHJ9-C-0301@v1
  test("[SWHJ9-C-0301] the client window has its title and its File and View menus", async ({
    page,
  }) => {
    await openClient(page);
    await expect(page).toHaveTitle("Pet Store Administration");
    await page.getByRole("button", { name: "File" }).click();
    await expect(page.getByRole("menuitem", { name: "Exit Pet Store Admin" })).toBeVisible();
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("menuitem", { name: "Show Orders Information" })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: "Show Sales Information" })).toBeVisible();
  });


  // case: SWHJ9-C-0302@v1
  test("[SWHJ9-C-0302] the orders tabs show decided and pending orders with their columns", async ({
    page,
  }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "View Non-Pending Orders" }).click();
    const view = page.getByTestId("orders-view-table");
    await expect(view.getByRole("columnheader")).toHaveText([
      "ID",
      "User ID",
      "Date",
      "Amount",
      "Status",
    ]);
    await expect(view).toContainText("APPROVED");
    await expect(view).not.toContainText("PENDING");
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await expect(page.getByTestId("approve-table")).toContainText("PENDING");
    for (const b of ["Approve", "Deny", "Commit"])
      await expect(page.getByRole("button", { name: b, exact: true })).toBeVisible();
  });










  // case: SWHJ9-C-0468@v1
  test("[SWHJ9-C-0468] status cells are coloured by status", async ({ page, request }) => {
    await seed(request, [o(1, "PENDING"), o(2, "PENDING"), o(3, "PENDING")]);
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    const cell = (id: number) => row(page, id).getByTestId("status-cell");
    const rgb = async (id: number) => {
      const c = await cell(id).evaluate((e) => getComputedStyle(e).backgroundColor);
      return (c.match(/\d+/g) ?? []).map(Number);
    };
    await row(page, 1).click();
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await row(page, 2).click();
    await page.getByRole("button", { name: "Deny", exact: true }).click();
    await expect(cell(1)).toHaveText("APPROVED");
    await expect(cell(2)).toHaveText("DENIED");
    await expect(cell(3)).toHaveText("PENDING");
    const [[ar, ag, ab], [dr, dg, db], [pr, pg, pb]] = [await rgb(1), await rgb(2), await rgb(3)];
    expect(ag).toBeGreaterThan(Math.max(ar, ab)); // green
    expect(dr).toBeGreaterThan(Math.max(dg, db)); // red
    expect(Math.min(pr, pg)).toBeGreaterThan(pb); // yellow: red and green high, blue low
  });



  // case: SWHJ9-C-0298@v1
  test("[SWHJ9-C-0298] Refresh with uncommitted decisions warns before refreshing", async ({
    page,
  }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 1).click();
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await page.getByRole("button", { name: "Refresh Data" }).click();
    await expect(dialog(page)).toContainText("Warning");
    await expect(dialog(page)).toContainText(
      "Data is not committed. Are you sure you want to refresh?",
    );
  });

  // case: SWHJ9-C-0299@v1
  test("[SWHJ9-C-0299] the refresh confirmation text is exact", async ({ page }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 2).click();
    await page.getByRole("button", { name: "Deny", exact: true }).click();
    await page.getByRole("button", { name: "Refresh Data" }).click();
    await expect(
      dialog(page).getByText("Data is not committed. Are you sure you want to refresh?", {
        exact: true,
      }),
    ).toBeVisible();
  });









});

test.describe("order-administration: sales charts", () => {
  test.beforeEach(async ({ request }) => pendingSetup(request));

  // case: SWHJ9-C-0297@v1
  test("[SWHJ9-C-0297] a sales date not in MM/dd/yyyy shows the Error dialog and the chart is unchanged", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await openSales(page);
    await page.getByTestId("chart-north-panel").getByLabel("Start Date").fill("2002-01-01");
    await page.getByTestId("chart-north-panel").getByRole("button", { name: "Get Data" }).click();
    await expect(dialog(page)).toContainText("Error");
    await expect(dialog(page)).toContainText("Dates must be in the format of MM/dd/yyyy");
    expect((await op(request, "last-chart-request")).result).toBeNull();
    await dialog(page).getByRole("button").first().click();
    await expect(page.getByTestId("chart-north-panel").getByLabel("End Date")).toHaveValue(
      "12/31/2002",
    );
  });



  // case: SWHJ9-C-0303@v1
  test("[SWHJ9-C-0303] the Sales tab offers pie and bar charts with their descriptions and date inputs", async ({
    page,
  }) => {
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Pie Chart" }).click();
    await expect(page.getByText("Showing total % of sales per category")).toBeVisible();
    await expect(page.getByTestId("chart-north-panel").getByLabel("Start Date")).toBeVisible();
    await expect(page.getByTestId("chart-north-panel").getByLabel("End Date")).toBeVisible();
    await expect(page.getByTestId("chart-north-panel").getByRole("button", { name: "Get Data" })).toBeVisible();
    await page.getByRole("tab", { name: "Bar Chart" }).click();
    await expect(page.getByText("Showing total # of sales per category")).toBeVisible();
  });





});

test.describe("order-administration: client behaviour", () => {
  test.beforeEach(async ({ request }) => pendingSetup(request));

  // case: SWHJ9-C-0332@v1
  test("[SWHJ9-C-0332] hovering a button shows its action's long description in the status bar", async ({
    page,
  }) => {
    await openClient(page);
    const refresh = page.getByRole("button", { name: "Refresh Data" });
    await refresh.hover();
    await expect(status(page)).not.toHaveText(/^\s*$/);
    await expect(status(page)).toHaveText(
      (await refresh.getAttribute("data-long-description")) ?? /.+/,
    );
  });

  // case: SWHJ9-C-0333@v1
  test("[SWHJ9-C-0333] leaving a component clears the status bar message", async ({ page }) => {
    await openClient(page);
    await page.getByRole("button", { name: "Refresh Data" }).hover();
    await page.getByRole("main").hover({ position: { x: 1, y: 1 } });
    await expect(status(page)).toHaveText(/^\s*$/);
  });









});
