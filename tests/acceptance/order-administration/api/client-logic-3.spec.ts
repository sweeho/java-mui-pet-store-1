import { expect, test } from "@playwright/test";
import { op } from "./harness";

const U = async (
  request: Parameters<typeof op>[0],
  name: string,
  args: Record<string, unknown> = {},
) => (await op(request, name, args)).result;

const ORDERS = [
  { id: "7", userId: "ann", date: "01/31/2002", amount: 12.5, status: "PENDING" },
  { id: "8", userId: "bob", date: "02/01/2002", amount: 5, status: "APPROVED" },
  { id: "9", userId: "cy", date: "02/02/2002", amount: 6, status: "DENIED" },
];

test.describe("order-administration: order and sales values", () => {
  // case: SWHJ9-C-0310@v1
  test("[SWHJ9-C-0310] a status that matches none of the constants by reference is accepted", async ({
    request,
  }) => {
    const r = await op(request, "order/check-status", { status: "ANYTHING" });
    expect(r.error ?? null).toBeNull();
    expect(r.result).toEqual({ accepted: true, actionTaken: false });
  });

  // case: SWHJ9-C-0311@v1
  test("[SWHJ9-C-0311] the sales text shows orders as a float, or revenue when orders is -1", async ({
    request,
  }) => {
    expect(await U(request, "sales/to-string", { category: "A", orders: 5 })).toContain(
      " orders=5.0",
    );
    const rev = await U(request, "sales/to-string", { category: "A", orders: -1, revenue: 2.5 });
    expect(rev).not.toContain(" orders=");
    expect(rev).toContain(" revenue=2.5");
  });

  // case: SWHJ9-C-0312@v1
  test("[SWHJ9-C-0312] the sales order count is read as a float", async ({ request }) => {
    expect(await U(request, "sales/get-orders", { orders: 7 })).toBe(7.0);
  });

  // case: SWHJ9-C-0320@v1
  test("[SWHJ9-C-0320] order details hold their fields exactly as given", async ({ request }) => {
    const d = { id: "7", userId: "ann", date: "01/31/2002", value: 12.5, status: "PENDING" };
    expect(await U(request, "orderdetails/create", d)).toEqual(d);
  });

  // case: SWHJ9-C-0321@v1
  test("[SWHJ9-C-0321] the orders transfer object is a read-only collection", async ({
    request,
  }) => {
    const r = await U(request, "orders-to/use", { orders: ORDERS });
    expect(r).toMatchObject({ size: 3, isEmpty: false, contains: true });
    expect(r.modificationRefused).toBe(true);
  });

  // case: SWHJ9-C-0399@v1
  test("[SWHJ9-C-0399] the order statuses are PENDING, DENIED, APPROVED and COMPLETED", async ({
    request,
  }) => {
    expect((await U(request, "order/statuses", {})).sort()).toEqual([
      "APPROVED",
      "COMPLETED",
      "DENIED",
      "PENDING",
    ]);
  });

  // case: SWHJ9-C-0400@v1
  test("[SWHJ9-C-0400] constructing an order checks the status then stores its fields", async ({
    request,
  }) => {
    const r = await U(request, "order/create", ORDERS[0]);
    expect(r.steps).toEqual(["check-status", "store"]);
    expect(r.order).toMatchObject({ id: "7", userId: "ann", amount: 12.5, status: "PENDING" });
  });

  // case: SWHJ9-C-0401@v1
  test("[SWHJ9-C-0401] sales built with a revenue has orders -1", async ({ request }) => {
    expect(await U(request, "sales/create", { category: "A", revenue: 9.5 })).toMatchObject({
      orders: -1,
      revenue: 9.5,
    });
  });

  // case: SWHJ9-C-0402@v1
  test("[SWHJ9-C-0402] sales built with an order count has revenue -1.0", async ({ request }) => {
    expect(await U(request, "sales/create", { category: "A", orders: 4 })).toMatchObject({
      orders: 4,
      revenue: -1.0,
    });
  });
});

test.describe("order-administration: orders table models", () => {
  // case: SWHJ9-C-0322@v1
  test("[SWHJ9-C-0322] the orders view model rows hold only orders whose status is in the view", async ({
    request,
  }) => {
    const r = await U(request, "ordersviewmodel/update", {
      orders: ORDERS,
      statuses: ["APPROVED", "DENIED"],
    });
    expect(r.rowMapping).toEqual([1, 2]);
    const dup = await U(request, "ordersviewmodel/update", {
      orders: ORDERS,
      statuses: ["APPROVED", "APPROVED"],
    });
    expect(dup.rowMapping).toEqual([1, 1]);
  });

  // case: SWHJ9-C-0323@v1
  test("[SWHJ9-C-0323] a status change replaces the order locally and fires a row-updated event", async ({
    request,
  }) => {
    const r = await U(request, "ordersapprovemodel/set-status", {
      orders: ORDERS,
      row: 0,
      value: "APPROVED",
    });
    expect(r.orders[0]).toMatchObject({
      id: "7",
      userId: "ann",
      date: "01/31/2002",
      amount: 12.5,
      status: "APPROVED",
    });
    expect(r.events).toEqual(["rowUpdated"]);
    expect(r.refreshedAll).toBe(false);
  });

  // case: SWHJ9-C-0385@v1
  test("[SWHJ9-C-0385] order dates are formatted as MM/dd/yyyy", async ({ request }) => {
    expect(await U(request, "ordersmodel/format-date", { iso: "2002-01-31" })).toBe("01/31/2002");
  });

  // case: SWHJ9-C-0386@v1
  test("[SWHJ9-C-0386] the orders model offers status choices APPROVED, COMPLETED, DENIED in order", async ({
    request,
  }) => {
    expect(await U(request, "ordersmodel/status-choices", {})).toEqual([
      "APPROVED",
      "COMPLETED",
      "DENIED",
    ]);
  });

  // case: SWHJ9-C-0387@v1
  test("[SWHJ9-C-0387] order table columns are typed Integer, String, Date, Float, String", async ({
    request,
  }) => {
    const classes = [];
    for (const c of [0, 1, 2, 3, 4])
      classes.push(await U(request, "ordersmodel/column-class", { column: c }));
    expect(classes).toEqual(["Integer", "String", "Date", "Float", "String"]);
  });

  // case: SWHJ9-C-0388@v1
  test("[SWHJ9-C-0388] the row count is the index mapping length, or 0 without a mapping", async ({
    request,
  }) => {
    expect(await U(request, "ordersmodel/row-count", { rowMapping: [0, 2, 1] })).toBe(3);
    expect(await U(request, "ordersmodel/row-count", { rowMapping: null })).toBe(0);
  });

  // case: SWHJ9-C-0389@v1
  test("[SWHJ9-C-0389] in view mode no cell is editable", async ({ request }) => {
    for (const c of [0, 1, 2, 3, 4]) {
      expect(await U(request, "ordersmodel/is-editable", { mode: "view", row: 0, column: c })).toBe(
        false,
      );
    }
  });

  // case: SWHJ9-C-0390@v1
  test("[SWHJ9-C-0390] in approve mode only column 4 is editable", async ({ request }) => {
    const flags = [];
    for (const c of [0, 1, 2, 3, 4])
      flags.push(
        await U(request, "ordersmodel/is-editable", { mode: "approve", row: 0, column: c }),
      );
    expect(flags).toEqual([false, false, false, false, true]);
  });

  // case: SWHJ9-C-0421@v1
  test("[SWHJ9-C-0421] the orders view model is created once and reused", async ({ request }) => {
    expect(await U(request, "datasource/orders-view-model-twice", {})).toEqual({
      sameInstance: true,
      created: 1,
    });
  });

  // case: SWHJ9-C-0422@v1
  test("[SWHJ9-C-0422] the approve model lists only PENDING orders", async ({ request }) => {
    const r = await U(request, "ordersapprovemodel/load", { orders: ORDERS });
    expect(r.rows.map((x: { id: string }) => x.id)).toEqual(["7"]);
  });

  // case: SWHJ9-C-0459@v1
  test("[SWHJ9-C-0459] the approve table model is created on first request and reused", async ({
    request,
  }) => {
    expect(await U(request, "datasource/approve-model-twice", {})).toEqual({
      sameInstance: true,
      created: 1,
    });
  });

  // case: SWHJ9-C-0460@v1
  test("[SWHJ9-C-0460] the pie chart model is created on first request and reused", async ({
    request,
  }) => {
    expect(await U(request, "datasource/pie-model-twice", {})).toEqual({
      sameInstance: true,
      created: 1,
    });
  });

  // case: SWHJ9-C-0461@v1
  test("[SWHJ9-C-0461] the bar chart model is created on first request and reused", async ({
    request,
  }) => {
    expect(await U(request, "datasource/bar-model-twice", {})).toEqual({
      sameInstance: true,
      created: 1,
    });
  });

  // case: SWHJ9-C-0457@v1
  test("[SWHJ9-C-0457] order data is retrieved for PENDING, APPROVED, DENIED, COMPLETED and concatenated", async ({
    request,
  }) => {
    const r = await U(request, "datasource/retrieve-orders", {});
    expect(r.fetchOrder).toEqual(["PENDING", "APPROVED", "DENIED", "COMPLETED"]);
    expect(r.concatenated).toBe(true);
  });

  // case: SWHJ9-C-0463@v1
  test("[SWHJ9-C-0463] data is uncommitted when any approve row's status is not PENDING", async ({
    request,
  }) => {
    expect(
      await U(request, "ordersapprovemodel/is-uncommitted", { statuses: ["PENDING", "PENDING"] }),
    ).toBe(false);
    expect(
      await U(request, "ordersapprovemodel/is-uncommitted", { statuses: ["PENDING", "APPROVED"] }),
    ).toBe(true);
  });

  // case: SWHJ9-C-0467@v1
  test("[SWHJ9-C-0467] updating a single order status performs the array update with that one order", async ({
    request,
  }) => {
    expect(await U(request, "datasource/update-one", { id: "7", status: "APPROVED" })).toEqual({
      arrayUpdate: [{ id: "7", status: "APPROVED" }],
    });
  });

  // case: SWHJ9-C-0469@v1
  test("[SWHJ9-C-0469] an order data change notifies the sorter and resets the status column's editor and renderer", async ({
    request,
  }) => {
    expect(await U(request, "approvepanel/data-changed", {})).toMatchObject({
      sorterNotified: true,
      statusColumn: "OrdersTable.status",
      editorReset: true,
      rendererReset: true,
    });
  });

  // case: SWHJ9-C-0471@v1
  test("[SWHJ9-C-0471] an order data change in the orders view panel notifies the sorter", async ({
    request,
  }) => {
    expect((await U(request, "viewpanel/data-changed", {})).sorterNotified).toBe(true);
  });

  // case: SWHJ9-C-0511@v1
  test("[SWHJ9-C-0511] a cell of a model with null orders is null", async ({ request }) => {
    for (const column of [0, 1, 2, 3, 4]) {
      expect(
        await U(request, "ordersviewmodel/get-value", { orders: null, row: 0, column }),
      ).toBeNull();
    }
    expect(
      await U(request, "ordersviewmodel/get-value", {
        orders: ORDERS,
        rowMapping: [0],
        row: 0,
        column: 0,
      }),
    ).toBe(7);
    expect(
      await U(request, "ordersviewmodel/get-value", {
        orders: [{ ...ORDERS[0], id: "x" }],
        rowMapping: [0],
        row: 0,
        column: 0,
      }),
    ).toBe(-1);
  });

  // case: SWHJ9-C-0520@v1
  test("[SWHJ9-C-0520] committing collects APPROVED rows as approved and DENIED rows as denied", async ({
    request,
  }) => {
    const r = await U(request, "ordersapprovemodel/commit", {
      statuses: ["APPROVED", "DENIED", "PENDING", "APPROVED"],
    });
    expect(r.approved).toHaveLength(2);
    expect(r.denied).toHaveLength(1);
  });
});

test.describe("order-administration: client actions, bundles and status bar", () => {
  // case: SWHJ9-C-0347@v1
  test("[SWHJ9-C-0347] the mnemonic is the first character of the localized string", async ({
    request,
  }) => {
    expect(await U(request, "resources/mnemonic", { key: "FileAction.name", value: "File" })).toBe(
      "F",
    );
  });

  // case: SWHJ9-C-0348@v1
  test("[SWHJ9-C-0348] an integer setting that throws or is not numeric gives -1 after printing the stack trace", async ({
    request,
  }) => {
    const r = await op(request, "resources/int", { value: "abc" });
    expect(r.result).toBe(-1);
    expect(r.stderr).toBeTruthy();
  });

  // case: SWHJ9-C-0395@v1
  test("[SWHJ9-C-0395] the resources.petstore bundle is loaded once and reused", async ({
    request,
  }) => {
    expect(await U(request, "resources/load-twice", {})).toEqual({
      bundle: "resources.petstore",
      loads: 1,
    });
  });

  // case: SWHJ9-C-0434@v1
  test("[SWHJ9-C-0434] the localized string for a key comes from the resource bundle", async ({
    request,
  }) => {
    const text = await U(request, "resources/get-string", { key: "PetStore.title" });
    expect(typeof text).toBe("string");
    expect((text as string).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-0360@v1
  test("[SWHJ9-C-0360] the admin client wires its listeners", async ({ request }) => {
    expect(await U(request, "client/listeners", {})).toMatchObject({
      client: ["ENABLE_ACTIONS", "DISABLE_ACTIONS"],
      ordersViewPanel: ["ORDER_DATA_CHANGED"],
      approvePanel: expect.arrayContaining([
        "ORDER_DATA_CHANGED",
        "ENABLE_ACTIONS",
        "DISABLE_ACTIONS",
      ]),
      pieChartPanel: expect.arrayContaining(["PIE_CHART_DATA_CHANGED"]),
      barChartPanel: expect.arrayContaining(["BAR_CHART_DATA_CHANGED"]),
    });
  });

  // case: SWHJ9-C-0407@v1
  test("[SWHJ9-C-0407] the status bar's initial text is TEST", async ({ request }) => {
    expect((await U(request, "statusbar/create", {})).text).toBe("TEST");
  });

  // case: SWHJ9-C-0408@v1
  test("[SWHJ9-C-0408] a null status message shows a single space, otherwise the message, and repaints", async ({
    request,
  }) => {
    expect(await U(request, "statusbar/set-message", { message: null })).toMatchObject({
      text: " ",
      repainted: true,
    });
    expect(await U(request, "statusbar/set-message", { message: "abc" })).toMatchObject({
      text: "abc",
      repainted: true,
    });
  });

  // case: SWHJ9-C-0435@v1
  test("[SWHJ9-C-0435] the orders item selection is true when SELECTED and false otherwise", async ({
    request,
  }) => {
    expect(await U(request, "client/orders-item-state", { state: "SELECTED" })).toMatchObject({
      selected: true,
      sharedUpdated: true,
    });
    expect((await U(request, "client/orders-item-state", { state: "DESELECTED" })).selected).toBe(
      false,
    );
  });

  // case: SWHJ9-C-0436@v1
  test("[SWHJ9-C-0436] the sales item selection is true when SELECTED and false otherwise", async ({
    request,
  }) => {
    expect(await U(request, "client/sales-item-state", { state: "SELECTED" })).toMatchObject({
      selected: true,
      sharedUpdated: true,
    });
    expect((await U(request, "client/sales-item-state", { state: "DESELECTED" })).selected).toBe(
      false,
    );
  });

  // case: SWHJ9-C-0462@v1
  test("[SWHJ9-C-0462] the refresh action has a localized name, tooltip, description and its icon", async ({
    request,
  }) => {
    expect(await U(request, "client/action", { action: "refresh" })).toMatchObject({
      name: expect.any(String),
      tooltip: expect.any(String),
      description: expect.any(String),
      icon: "/resources/Refresh24.gif",
    });
  });

  // case: SWHJ9-C-0472@v1
  test("[SWHJ9-C-0472] the exit action text comes from the ExitAction resources", async ({
    request,
  }) => {
    expect(await U(request, "client/action", { action: "exit" })).toMatchObject({
      keys: ["ExitAction.name", "ExitAction.tooltip", "ExitAction.description"],
    });
  });

  // case: SWHJ9-C-0473@v1
  test("[SWHJ9-C-0473] the orders action text comes from the OrdersAction resources with its icon", async ({
    request,
  }) => {
    expect(await U(request, "client/action", { action: "orders" })).toMatchObject({
      keys: ["OrdersAction.name", "OrdersAction.tooltip", "OrdersAction.description"],
      icon: "/resources/orders.gif",
    });
  });

  // case: SWHJ9-C-0474@v1
  test("[SWHJ9-C-0474] the sales action text comes from the SalesAction resources with its icon", async ({
    request,
  }) => {
    expect(await U(request, "client/action", { action: "sales" })).toMatchObject({
      keys: ["SalesAction.name", "SalesAction.tooltip", "SalesAction.description"],
      icon: "/resources/sales.gif",
    });
  });

  // case: SWHJ9-C-0475@v1
  test("[SWHJ9-C-0475] the about action text comes from the AboutAction resources with its icon", async ({
    request,
  }) => {
    expect(await U(request, "client/action", { action: "about" })).toMatchObject({
      keys: ["AboutAction.name", "AboutAction.tooltip", "AboutAction.description"],
      icon: "/resources/About24.gif",
    });
  });

  // case: SWHJ9-C-0508@v1
  test("[SWHJ9-C-0508] disable-actions disables refresh, about and exit; enable re-enables; others change nothing", async ({
    request,
  }) => {
    const off = await U(request, "client/property-change", { name: "DISABLE_ACTIONS" });
    expect(off).toEqual({ refresh: false, about: false, exit: false });
    const on = await U(request, "client/property-change", { name: "ENABLE_ACTIONS" });
    expect(on).toEqual({ refresh: true, about: true, exit: true });
    const other = await U(request, "client/property-change", {
      name: "SOMETHING_ELSE",
      before: { refresh: true, about: true, exit: true },
    });
    expect(other).toEqual({ refresh: true, about: true, exit: true });
  });

  // case: SWHJ9-C-0545@v1
  test("[SWHJ9-C-0545] starting the client with other than four arguments prints usage and exits with 1", async ({
    request,
  }) => {
    const r = await op(request, "client/start", { args: ["a", "b", "c"] });
    expect(r.stdout).toContain(
      "Usage: java PetStoreAdminClient <class name for petstore proxy> <hostname> <port> <session id>",
    );
    expect(r.exitCode).toBe(1);
  });
});
