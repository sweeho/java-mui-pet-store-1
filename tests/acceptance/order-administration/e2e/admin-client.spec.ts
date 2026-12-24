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

  // case: SWHJ9-C-0300@v1
  test("[SWHJ9-C-0300] the admin landing page has its title, heading and entry link", async ({
    page,
  }) => {
    await page.goto("/admin");
    await expect(page).toHaveTitle("Java Pet Store Admin Page");
    await expect(page.getByRole("heading", { name: "Java Pet Store Admin Page" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Click here to enter Admin" })).toHaveAttribute(
      "href",
      /\/admin\/AdminRequestProcessor$/,
    );
  });

  // case: SWHJ9-C-0317@v1
  test("[SWHJ9-C-0317] the admin page explains the Admin Client and Java Web Start", async ({
    page,
  }) => {
    await page.goto("/admin/AdminRequestProcessor");
    await expect(page).toHaveTitle("Java[tm] Pet Store Admin Page");
    await expect(page.getByRole("heading", { name: "Java Pet Store Admin Page" })).toBeVisible();
    await expect(page.getByText(/Admin Client/).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /web ?start/i })).toHaveAttribute(
      "href",
      "http://java.sun.com/products/javawebstart/",
    );
  });

  // case: SWHJ9-C-0415@v1
  test("[SWHJ9-C-0415] the Launch Rich Client button posts manageorders to the admin request processor", async ({
    page,
  }) => {
    await page.goto("/admin/AdminRequestProcessor");
    await expect(
      page.getByText("To launch the JAVA Web Start based Rich Client click here :"),
    ).toBeVisible();
    const post = page.waitForRequest(
      (r) => r.method() === "POST" && /AdminRequestProcessor|request-processor/.test(r.url()),
    );
    await page.getByRole("button", { name: "Launch Rich Client" }).click();
    expect((await post).postData()).toContain("currentScreen=manageorders");
  });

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

  // case: SWHJ9-C-0354@v1
  test("[SWHJ9-C-0354] the menu bar has a File menu containing the exit action", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await page.getByRole("button", { name: "File" }).click();
    await expect(page.getByRole("menuitem")).toHaveText([/Exit/]);
    await page.keyboard.press("Escape");
    // The File menu's mnemonic is the first character of its name: Alt+F opens it.
    await page.keyboard.press("Alt+f");
    await expect(page.getByRole("menuitem", { name: /Exit/ })).toBeVisible();
    // The exit action's mnemonic is the first character of its name: pressing it exits.
    await page.keyboard.press("e");
    await expect
      .poll(async () => (await op(request, "last-exit")).result)
      .toEqual(expect.any(Number));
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

  // case: SWHJ9-C-0456@v1
  test("[SWHJ9-C-0456] the orders table headers are ID, User ID, Date, Amount, Status", async ({
    page,
  }) => {
    await openClient(page);
    await expect(page.getByTestId("orders-view-table").getByRole("columnheader")).toHaveText([
      "ID",
      "User ID",
      "Date",
      "Amount",
      "Status",
    ]);
  });

  // case: SWHJ9-C-0345@v1
  test("[SWHJ9-C-0345] the orders view table sorts by header click and its cells are read-only", async ({
    page,
  }) => {
    await openClient(page);
    const table = page.getByTestId("orders-view-table");
    const head = table.getByRole("columnheader", { name: "ID" });
    await head.click();
    await expect(head).toHaveAttribute("aria-sort", "ascending");
    await head.click({ modifiers: ["Shift"] });
    await expect(head).toHaveAttribute("aria-sort", "descending");
    await expect(table.getByRole("textbox")).toHaveCount(0);
    for (const h of await table.getByRole("columnheader").all()) {
      await expect(h).toHaveAttribute("draggable", "false");
    }
    // Row selection is allowed.
    const first = table.getByRole("row").filter({ has: page.getByRole("cell") }).first();
    await first.click();
    await expect(first).toHaveAttribute("aria-selected", "true");
    // The table sits in a scroll pane with an etched border.
    const pane = page.getByTestId("orders-view-scroll-pane");
    await expect(pane).toBeVisible();
    await expect(pane.getByTestId("orders-view-table")).toBeVisible();
    await expect(pane).toHaveCSS("overflow-y", /auto|scroll/);
    await expect(pane).toHaveCSS("border-top-style", /groove|ridge/);
  });

  // case: SWHJ9-C-0338@v1
  test("[SWHJ9-C-0338] a header click sorts ascending and a shift-click sorts descending", async ({
    page,
  }) => {
    await openClient(page);
    const head = page.getByTestId("orders-view-table").getByRole("columnheader", { name: "ID" });
    await head.click();
    await expect(head).toHaveAttribute("aria-sort", "ascending");
    await head.click({ modifiers: ["Shift"] });
    await expect(head).toHaveAttribute("aria-sort", "descending");
  });

  // case: SWHJ9-C-0509@v1
  test("[SWHJ9-C-0509] the sorting column shows a down arrow when ascending and an up arrow when descending", async ({
    page,
  }) => {
    await openClient(page);
    const head = page.getByTestId("orders-view-table").getByRole("columnheader", { name: "ID" });
    await head.click();
    await expect(head.locator('img[src$="/resources/arrowDown.gif"]')).toBeVisible();
    await head.click({ modifiers: ["Shift"] });
    await expect(head.locator('img[src$="/resources/arrowUp.gif"]')).toBeVisible();
  });

  // case: SWHJ9-C-0470@v1
  test("[SWHJ9-C-0470] the orders view panel shows the table in its centre from the supplied model", async ({
    page,
  }) => {
    await openClient(page);
    const panel = page.getByTestId("orders-view-panel");
    const table = panel.getByTestId("orders-view-table");
    await expect(table).toBeVisible();
    await expect(table.getByRole("row")).toHaveCount(3); // header + APPROVED + DENIED
    // Lowered soft bevel border.
    await expect(panel).toHaveCSS("border-top-style", /inset|groove/);
    // Border layout: the table is in the centre of the panel.
    const p = (await panel.boundingBox())!;
    const t = (await table.boundingBox())!;
    expect(Math.abs(t.x + t.width / 2 - (p.x + p.width / 2))).toBeLessThan(p.width / 4);
    expect(Math.abs(t.y + t.height / 2 - (p.y + p.height / 2))).toBeLessThan(p.height / 2);
  });

  // case: SWHJ9-C-0356@v1
  test("[SWHJ9-C-0356] the approval panel shows Approve, Deny and Commit in that order", async ({
    page,
  }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await expect(page.getByTestId("approval-buttons").getByRole("button")).toHaveText([
      "Approve",
      "Deny",
      "Commit",
    ]);
  });

  // case: SWHJ9-C-0493@v1
  test("[SWHJ9-C-0493] the approve panel offers PENDING, APPROVED, DENIED with the table above the buttons", async ({
    page,
  }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 1).getByTestId("status-editor").click();
    await expect(page.getByRole("option")).toHaveText(["PENDING", "APPROVED", "DENIED"]);
    const t = await page.getByTestId("approve-table").boundingBox();
    const b = await page.getByTestId("approval-buttons").boundingBox();
    expect(t!.y).toBeLessThan(b!.y);
  });

  // case: SWHJ9-C-0357@v1
  test("[SWHJ9-C-0357] Approve sets the status of each selected row to APPROVED", async ({
    page,
  }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 1).click();
    await row(page, 2).click({ modifiers: ["Control"] });
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await expect(row(page, 1)).toContainText("APPROVED");
    await expect(row(page, 2)).toContainText("APPROVED");
  });

  // case: SWHJ9-C-0358@v1
  test("[SWHJ9-C-0358] Deny sets the status of each selected row to DENIED", async ({ page }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 1).click();
    await row(page, 2).click({ modifiers: ["Control"] });
    await page.getByRole("button", { name: "Deny", exact: true }).click();
    await expect(row(page, 1)).toContainText("DENIED");
    await expect(row(page, 2)).toContainText("DENIED");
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

  // case: SWHJ9-C-0518@v1
  test("[SWHJ9-C-0518] the approval table sorts by header and allows row selection", async ({
    page,
  }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    const table = page.getByTestId("approve-table");
    const head = table.getByRole("columnheader", { name: "Amount" });
    await head.click();
    await expect(head).toHaveAttribute("aria-sort", "ascending");
    for (const h of await table.getByRole("columnheader").all()) {
      await expect(h).toHaveAttribute("draggable", "false");
    }
    await row(page, 1).click();
    await expect(row(page, 1)).toHaveAttribute("aria-selected", "true");
    // Etched border, inside a scroll pane.
    const pane = page.getByTestId("approve-scroll-pane");
    await expect(pane).toBeVisible();
    await expect(pane.getByTestId("approve-table")).toBeVisible();
    await expect(pane).toHaveCSS("overflow-y", /auto|scroll/);
    await expect(pane).toHaveCSS("border-top-style", /groove|ridge/);
    // The status renderer colours the status cells.
    const bg = await row(page, 1)
      .getByTestId("status-cell")
      .evaluate((e) => getComputedStyle(e).backgroundColor);
    expect(bg).not.toBe("rgba(0, 0, 0, 0)");
  });

  // case: SWHJ9-C-0489@v1
  test("[SWHJ9-C-0489] Commit sends the decisions to the server", async ({ page, request }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 1).click();
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await page.getByRole("button", { name: "Commit", exact: true }).click();
    await expect
      .poll(async () => (await op(request, "last-approval")).result)
      .toEqual(
        expect.arrayContaining([expect.objectContaining({ orderId: "1", status: "APPROVED" })]),
      );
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

  // case: SWHJ9-C-0480@v1
  test("[SWHJ9-C-0480] Refresh retrieves all data and updates the tables", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await seed(request, [
      o(1, "PENDING"),
      o(2, "PENDING"),
      o(3, "APPROVED"),
      o(4, "DENIED"),
      o(5, "APPROVED"),
    ]);
    const newRow = page
      .getByTestId("orders-view-table")
      .getByRole("cell", { name: "5", exact: true });
    await expect(newRow).toHaveCount(0);
    await page.getByRole("button", { name: "Refresh Data" }).click();
    await expect(newRow).toHaveCount(1);
  });

  // case: SWHJ9-C-0464@v1
  test("[SWHJ9-C-0464] a refresh response clears the status message and enables the actions", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await seed(request, [
      o(1, "PENDING"),
      o(2, "PENDING"),
      o(3, "APPROVED"),
      o(4, "DENIED"),
      o(5, "APPROVED"),
    ]);
    await page.route("**/api/admin/appl-request**", async (route) => {
      await new Promise((r) => setTimeout(r, 400));
      await route.continue();
    });
    await page.getByRole("button", { name: "Refresh Data" }).click();
    await expect(status(page)).toHaveText("Retrieving data from the server...");
    await expect(page.getByRole("button", { name: "Refresh Data" })).toBeDisabled();
    // The response arrives: status cleared, data replaced, actions enabled.
    await expect(status(page)).toHaveText(/^\s*$/);
    await expect(
      page.getByTestId("orders-view-table").getByRole("cell", { name: "5", exact: true }),
    ).toHaveCount(1);
    await expect(page.getByRole("button", { name: "Refresh Data" })).toBeEnabled();
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await expect(row(page, 1)).toBeVisible();
    await expect(row(page, 2)).toBeVisible();
  });

  // case: SWHJ9-C-0465@v1
  test("[SWHJ9-C-0465] a chart refresh disables actions and shows the retrieving status", async ({
    page,
  }) => {
    await openClient(page);
    await openSales(page);
    let warned = false;
    page.on("dialog", async (d) => {
      warned = true;
      await d.dismiss();
    });
    await page.route("**/api/admin/appl-request**", async (route) => {
      await new Promise((r) => setTimeout(r, 400));
      await route.continue();
    });
    await page.getByRole("button", { name: "Get Data" }).first().click();
    await expect(status(page)).toHaveText("Retrieving data from the server...");
    await expect(page.getByRole("button", { name: "Refresh Data" })).toBeDisabled();
    // No warning appears before the request: it runs and completes.
    await expect(dialog(page)).toHaveCount(0);
    await expect(status(page)).toHaveText(/^\s*$/);
    await expect(page.getByRole("button", { name: "Refresh Data" })).toBeEnabled();
    expect(warned).toBe(false);
    await expect(dialog(page)).toHaveCount(0);
  });

  // case: SWHJ9-C-0481@v1
  test("[SWHJ9-C-0481] the update action disables actions and shows the updating status", async ({
    page,
  }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 1).click();
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await page.route("**/api/admin/appl-request**", async (route) => {
      await new Promise((r) => setTimeout(r, 400));
      await route.continue();
    });
    await page.getByRole("button", { name: "Commit", exact: true }).click();
    await expect(status(page)).toHaveText("Updating data on the server...");
    await expect(page.getByRole("button", { name: "Refresh Data" })).toBeDisabled();
  });

  // case: SWHJ9-C-0483@v1
  test("[SWHJ9-C-0483] an update response replaces the orders, clears the status bar and enables actions", async ({
    page,
  }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 1).click();
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await page.getByRole("button", { name: "Commit", exact: true }).click();
    await expect(page.getByTestId("approve-table")).not.toContainText("APPROVED");
    await page.getByRole("tab", { name: "View Non-Pending Orders" }).click();
    await expect(
      page
        .getByTestId("orders-view-table")
        .getByRole("row")
        .filter({ has: page.getByRole("cell", { name: "1", exact: true }) }),
    ).toContainText("APPROVED");
    await expect(status(page)).toHaveText(/^\s*$/);
    await expect(page.getByRole("button", { name: "Refresh Data" })).toBeEnabled();
  });

  // case: SWHJ9-C-0351@v1
  test("[SWHJ9-C-0351] a failed refresh reports a fatal server error", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await op(request, "inject", { serverFailure: "refresh", message: "server down" });
    await page.getByRole("button", { name: "Refresh Data" }).click();
    await expect(dialog(page)).toContainText("Fatal Error!");
    await expect(dialog(page)).toContainText("server down");
  });

  // case: SWHJ9-C-0352@v1
  test("[SWHJ9-C-0352] a failed update reports a fatal server error", async ({ page, request }) => {
    await openClient(page);
    await page.getByRole("tab", { name: "Process Pending Orders" }).click();
    await row(page, 1).click();
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await op(request, "inject", { serverFailure: "update", message: "update failed" });
    await page.getByRole("button", { name: "Commit", exact: true }).click();
    await expect(dialog(page)).toContainText("Fatal Error!");
    await expect(dialog(page)).toContainText("update failed");
  });

  // case: SWHJ9-C-0353@v1
  test("[SWHJ9-C-0353] a failed chart refresh reports a fatal server error", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await openSales(page);
    await op(request, "inject", { serverFailure: "chart", message: "chart failed" });
    await page.getByRole("button", { name: "Get Data" }).first().click();
    await expect(dialog(page)).toContainText("Fatal Error!");
    await expect(dialog(page)).toContainText("chart failed");
  });

  // case: SWHJ9-C-0458@v1
  test("[SWHJ9-C-0458] a server communication error shows the error dialog and then exits with code 1", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await op(request, "inject", { serverFailure: "refresh", message: "comm error" });
    await page.getByRole("button", { name: "Refresh Data" }).click();
    await expect(dialog(page)).toContainText("comm error");
    // The dialog is titled with ServerErrorDialog.title: its accessible name is that title.
    await expect(page.getByRole("dialog", { name: /\S/ })).toBeVisible();
    await dialog(page).getByRole("button").first().click();
    expect((await op(request, "last-exit")).result).toBe(1);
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

  // case: SWHJ9-C-0485@v1
  test("[SWHJ9-C-0485] the bar chart rejects an unparseable date and leaves its dates unchanged", async ({
    page,
  }) => {
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Bar Chart" }).click();
    const start = page.getByTestId("chart-north-panel").getByLabel("Start Date");
    const before = await start.inputValue();
    await start.fill("garbage");
    await page.getByTestId("chart-north-panel").getByRole("button", { name: "Get Data" }).click();
    await expect(dialog(page)).toContainText("Dates must be in the format of MM/dd/yyyy");
    await dialog(page).getByRole("button").first().click();
    await page.getByRole("tab", { name: "Bar Chart" }).click();
    expect(await page.getByTestId("chart-north-panel").getByLabel("Start Date").inputValue()).toBe(before);
  });

  // case: SWHJ9-C-0490@v1
  test("[SWHJ9-C-0490] the pie chart rejects an unparseable date and does not update the model", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Pie Chart" }).click();
    await page.getByTestId("chart-north-panel").getByLabel("End Date").fill("31/31/xx");
    await page.getByTestId("chart-north-panel").getByRole("button", { name: "Get Data" }).click();
    await expect(dialog(page)).toContainText("Dates must be in the format of MM/dd/yyyy");
    expect((await op(request, "last-chart-request")).result).toBeNull();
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

  // case: SWHJ9-C-0359@v1
  test("[SWHJ9-C-0359] the bar chart's north panel shows its description, from/to labels and date fields", async ({
    page,
  }) => {
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Bar Chart" }).click();
    const north = page.getByTestId("chart-north-panel");
    await expect(north).toContainText("Showing total # of sales per category");
    await expect(north).toContainText("from");
    await expect(north).toContainText(/\bto\b/);
    await expect(north.getByLabel("Start Date")).toHaveValue(/\S/);
    await expect(north.getByLabel("End Date")).toHaveValue(/\S/);
    await expect(north.getByRole("button", { name: "Get Data" })).toBeVisible();
  });

  // case: SWHJ9-C-0494@v1
  test("[SWHJ9-C-0494] the pie chart panel shows its description, from/to labels and date fields", async ({
    page,
  }) => {
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Pie Chart" }).click();
    const north = page.getByTestId("chart-north-panel");
    await expect(north).toContainText("Showing total % of sales per category");
    await expect(north).toContainText("from");
    await expect(north).toContainText(/\bto\b/);
    await expect(north.getByLabel("Start Date")).toHaveValue(/\S/);
    await expect(north.getByLabel("End Date")).toHaveValue(/\S/);
    await expect(north.getByRole("button", { name: "Get Data" })).toBeVisible();
  });

  // case: SWHJ9-C-0491@v1
  test("[SWHJ9-C-0491] bar chart submit updates the model dates from the fields", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Bar Chart" }).click();
    await page.getByTestId("chart-north-panel").getByLabel("Start Date").fill("02/01/2002");
    await page.getByTestId("chart-north-panel").getByLabel("End Date").fill("03/01/2002");
    await page.getByTestId("chart-north-panel").getByRole("button", { name: "Get Data" }).click();
    await expect
      .poll(async () => (await op(request, "last-chart-request")).result)
      .toMatchObject({ start: "02/01/2002", end: "03/01/2002" });
  });

  // case: SWHJ9-C-0495@v1
  test("[SWHJ9-C-0495] pie chart submit updates the model dates from the fields", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Pie Chart" }).click();
    await page.getByTestId("chart-north-panel").getByLabel("Start Date").fill("02/01/2002");
    await page.getByTestId("chart-north-panel").getByLabel("End Date").fill("03/01/2002");
    await page.getByTestId("chart-north-panel").getByRole("button", { name: "Get Data" }).click();
    await expect
      .poll(async () => (await op(request, "last-chart-request")).result)
      .toMatchObject({ start: "02/01/2002", end: "03/01/2002" });
  });

  // case: SWHJ9-C-0519@v1
  test("[SWHJ9-C-0519] a bar chart with no data draws nothing and shows no message", async ({
    page,
    request,
  }) => {
    await op(request, "reset");
    await openClient(page);
    await openSales(page);
    await page.getByRole("tab", { name: "Bar Chart" }).click();
    await expect(page.getByTestId("bar-chart").locator("rect")).toHaveCount(0);
    await expect(page.getByRole("alert")).toHaveCount(0);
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

  // case: SWHJ9-C-0346@v1
  test("[SWHJ9-C-0346] the About dialog is created once and shown", async ({ page }) => {
    await openClient(page);
    const about = page.getByRole("button", { name: "About Pet Store Admin" });
    const expectShownCentered = async () => {
      await expect(dialog(page)).toHaveCount(1);
      await expect(dialog(page)).toBeVisible();
      await expect(dialog(page)).toContainText("About the Pet Store Admin Client");
      await expect(dialog(page)).toContainText("Swing/J2EE Pet Store Administration");
      await expect(dialog(page)).toContainText("Client App Demo");
      const box = (await dialog(page).boundingBox())!;
      const view = page.viewportSize()!;
      expect(Math.abs(box.x + box.width / 2 - view.width / 2)).toBeLessThanOrEqual(2);
      expect(Math.abs(box.y + box.height / 2 - view.height / 2)).toBeLessThanOrEqual(2);
    };
    await about.click();
    await expectShownCentered();
    await dialog(page).getByRole("button").first().click();
    await expect(dialog(page)).toHaveCount(0);
    await about.click();
    await expectShownCentered();
    expect(await page.getByTestId("about-dialog").count()).toBe(1);
  });

  // case: SWHJ9-C-0371@v1
  test("[SWHJ9-C-0371] the About dialog is 320 by 150 and not resizable", async ({ page }) => {
    await openClient(page);
    await page.getByRole("button", { name: "About Pet Store Admin" }).click();
    await expect(dialog(page)).toBeVisible();
    const box = (await dialog(page).boundingBox())!;
    expect(Math.round(box.width)).toBe(320);
    expect(Math.round(box.height)).toBe(150);
    await expect(dialog(page)).toHaveAttribute("data-resizable", "false");
    // The display text label is at the north (top) of the content.
    const label = dialog(page).getByText("About the Pet Store Admin Client");
    await expect(label).toBeVisible();
    const lb = (await label.boundingBox())!;
    expect(lb.y + lb.height / 2).toBeLessThan(box.y + box.height / 2);
  });

  // case: SWHJ9-C-0396@v1
  test("[SWHJ9-C-0396] Exit ends the application with exit code 0", async ({ page, request }) => {
    await openClient(page);
    await menu(page, "File", "Exit Pet Store Admin");
    await expect.poll(async () => (await op(request, "last-exit")).result).toBe(0);
  });

  // case: SWHJ9-C-0397@v1
  test("[SWHJ9-C-0397] the orders action replaces the sales pane with the orders pane", async ({
    page,
  }) => {
    await openClient(page);
    await openSales(page);
    await expect(page.getByTestId("orders-tabs")).toHaveCount(0);
    await menu(page, "View", "Show Orders Information");
    await expect(page.getByTestId("orders-tabs")).toBeVisible();
    await expect(page.getByTestId("sales-tabs")).toHaveCount(0);
  });

  // case: SWHJ9-C-0398@v1
  test("[SWHJ9-C-0398] the sales action replaces the orders pane with the sales pane", async ({
    page,
  }) => {
    await openClient(page);
    await expect(page.getByTestId("orders-tabs")).toBeVisible();
    await openSales(page);
    await expect(page.getByTestId("sales-tabs")).toBeVisible();
    await expect(page.getByTestId("orders-tabs")).toHaveCount(0);
  });

  // case: SWHJ9-C-0497@v1
  test("[SWHJ9-C-0497] the client shows an Orders tabbed pane and a Sales tabbed pane with two tabs each", async ({
    page,
  }) => {
    await openClient(page);
    await expect(page.getByTestId("orders-tabs").getByRole("tab")).toHaveText([
      "View Non-Pending Orders",
      "Process Pending Orders",
    ]);
    await openSales(page);
    await expect(page.getByTestId("sales-tabs").getByRole("tab")).toHaveText([
      "Pie Chart",
      "Bar Chart",
    ]);
  });

  // case: SWHJ9-C-0501@v1
  test("[SWHJ9-C-0501] the client window is titled Pet Store Administration, 640 by 480, and exits on close", async ({
    page,
    request,
  }) => {
    await openClient(page);
    await expect(page).toHaveTitle("Pet Store Administration");
    const box = await page.getByTestId("client-window").boundingBox();
    expect([Math.round(box!.width), Math.round(box!.height)]).toEqual([640, 480]);
    await page.getByTestId("client-window").getByRole("button", { name: /close/i }).click();
    await expect.poll(async () => (await op(request, "last-exit")).result).toEqual(expect.any(Number));
  });

  // case: SWHJ9-C-0503@v1
  test("[SWHJ9-C-0503] the client is offered in English and German with statuses left unlocalised in German", async ({
    page,
  }) => {
    // English is the default.
    await openClient(page);
    const tabs = page.getByRole("tab");
    await expect(tabs.filter({ hasText: "Process Pending Orders" })).toHaveCount(1);
    const english = await tabs.allTextContents();
    // German is offered: the same window shows different text.
    await page.goto("/admin/client?lang=de");
    await expect(page.getByTestId("orders-view-table")).toBeVisible();
    await expect(tabs.filter({ hasText: "Process Pending Orders" })).toHaveCount(0);
    expect(await tabs.allTextContents()).not.toEqual(english);
    // The order statuses stay unlocalised in German.
    await expect(page.getByTestId("orders-view-table")).toContainText("APPROVED");
    await expect(page.getByTestId("orders-view-table")).not.toContainText("Angenommen");
    await expect(page.getByTestId("orders-view-table")).not.toContainText("Abgelehnt");
  });

  // case: SWHJ9-C-0521@v1
  test("[SWHJ9-C-0521] the toolbar has icon-only mutually exclusive orders and sales toggles with tooltips", async ({
    page,
  }) => {
    await openClient(page);
    const bar = page.getByRole("toolbar");
    const toggles = bar
      .getByRole("button", { pressed: true })
      .or(bar.getByRole("button", { pressed: false }));
    await expect(toggles).toHaveCount(2);
    await expect(toggles.first()).toHaveAttribute("aria-pressed", "true");
    await expect(toggles.first()).toHaveAttribute("title", /.+/);
    await expect(toggles.first()).toHaveText("");
    await expect(toggles.nth(1)).toHaveAttribute("aria-pressed", "false");
    await expect(toggles.nth(1)).toHaveAttribute("title", /.+/);
    await expect(toggles.nth(1)).toHaveText("");
    await toggles.nth(1).click();
    await expect(toggles.first()).toHaveAttribute("aria-pressed", "false");
    await expect(toggles.nth(1)).toHaveAttribute("aria-pressed", "true");
    await expect(bar.getByRole("separator")).toHaveCount(1);
  });
});
