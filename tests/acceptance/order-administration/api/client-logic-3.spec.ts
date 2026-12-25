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



});

test.describe("order-administration: orders table models", () => {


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


  // case: SWHJ9-C-0422@v1
  test("[SWHJ9-C-0422] the approve model lists only PENDING orders", async ({ request }) => {
    const r = await U(request, "ordersapprovemodel/load", { orders: ORDERS });
    expect(r.rows.map((x: { id: string }) => x.id)).toEqual(["7"]);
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
