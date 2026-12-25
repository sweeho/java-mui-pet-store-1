import { expect, test } from "@playwright/test";
import { fails, insert, res, rows, run } from "./harness";

const ids = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
const itemId = () => ids("I").slice(0, 10);
const stockOf = async (request: any, id: string) =>
  (await rows(request, "inventory", { itemId: id })).map((r: any) => r.quantity);
const seed = (request: any, id: string, quantity: number) => res(request, "inventory/create", { itemId: id, quantity });

test.describe("supplier-fulfilment: stock and inventory", () => {
  // case: SWHJ9-C-4426@v1
  test("[SWHJ9-C-4426] stock is stored and read back", async ({ request }) => {
    const id = itemId();
    expect(await stockOf(request, id)).toEqual([]);
    expect((await insert(request, "inventory", { item_id: id, quantity: 10000 })).accepted).toBe(true);
    expect(await stockOf(request, id)).toEqual([10000]);
  });

  // case: SWHJ9-C-4427@v1
  test("[SWHJ9-C-4427] stock without quantity is refused and nothing is stored", async ({ request }) => {
    const id = itemId();
    expect((await insert(request, "inventory", { item_id: id })).accepted).toBe(false);
    expect(await stockOf(request, id)).toEqual([]);
  });

  // case: SWHJ9-C-4428@v1
  test("[SWHJ9-C-4428] an 11-character item id is refused and nothing is stored", async ({ request }) => {
    const id = "ABCDEFGHIJK";
    expect((await insert(request, "inventory", { item_id: id, quantity: 1 })).accepted).toBe(false);
    expect(await stockOf(request, id)).toEqual([]);
  });

  // case: SWHJ9-C-4441@v1
  test("[SWHJ9-C-4441] a caller with no role reads the inventory", async ({ request }) => {
    const r = await run(request, "inventory/find-all", { caller: { roles: [] } });
    expect(r.error).toBeUndefined();
    expect(Array.isArray(r.result)).toBe(true);
  });

  // case: SWHJ9-C-4442@v1
  test("[SWHJ9-C-4442] a caller with no role reduces stock within the quantity on hand", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 10);
    const r = await run(request, "inventory/reduce", { itemId: id, amount: 4, caller: { roles: [] } });
    expect(r.error).toBeUndefined();
    expect(await stockOf(request, id)).toEqual([6]);
  });

  // case: SWHJ9-C-4475@v1
  test("[SWHJ9-C-4475] retrieving inventory returns all three items", async ({ request }) => {
    await res(request, "reset");
    for (const q of [1, 2, 3]) await seed(request, itemId(), q);
    expect(await res(request, "inventory/find-all")).toHaveLength(3);
  });

  // case: SWHJ9-C-4476@v1
  test("[SWHJ9-C-4476] empty inventory gives an empty result and no error", async ({ request }) => {
    await res(request, "reset");
    const r = await run(request, "inventory/find-all");
    expect(r.error).toBeUndefined();
    expect(r.result).toEqual([]);
  });

  // case: SWHJ9-C-4477@v1
  test("[SWHJ9-C-4477] inventory retrieval failure reaches the caller and is logged", async ({ request }) => {
    const r = await run(request, "inventory/find-all", { fault: "store-unreachable" });
    expect(r.error).toBeTruthy();
    expect((r.stderr ?? []).length + (r.stdout ?? []).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4478@v1
  test("[SWHJ9-C-4478] creating new inventory stores the quantity", async ({ request }) => {
    const id = itemId();
    await res(request, "inventory/create", { itemId: id, quantity: 50 });
    expect(await stockOf(request, id)).toEqual([50]);
  });

  // case: SWHJ9-C-4479@v1
  test("[SWHJ9-C-4479] creating inventory replaces an existing entry", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 50);
    await res(request, "inventory/create", { itemId: id, quantity: 70 });
    expect(await stockOf(request, id)).toEqual([70]);
  });

  // case: SWHJ9-C-4480@v1
  test("[SWHJ9-C-4480] a refused creation reports 'Could not create: disk full'", async ({ request }) => {
    const msg = await fails(request, "inventory/create", { itemId: itemId(), quantity: 1, fault: { create: "disk full" } });
    expect(msg).toBe("Could not create: disk full");
  });

  // case: SWHJ9-C-4560@v1
  test("[SWHJ9-C-4560] a changed quantity is stored and other items are unchanged", async ({ request }) => {
    const a = itemId(), b = itemId();
    await seed(request, a, 10);
    await seed(request, b, 20);
    await res(request, "inventory/set-quantity", { itemId: a, quantity: 7 });
    expect(await stockOf(request, a)).toEqual([7]);
    expect(await stockOf(request, b)).toEqual([20]);
  });

  // case: SWHJ9-C-4561@v1
  test("[SWHJ9-C-4561] loading an item returns its stored quantity", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 10);
    expect((await res(request, "inventory/load", { itemId: id })).quantity).toBe(10);
  });

  // case: SWHJ9-C-4562@v1
  test("[SWHJ9-C-4562] removing an item leaves other items unchanged", async ({ request }) => {
    const a = itemId(), b = itemId();
    await seed(request, a, 1);
    await seed(request, b, 2);
    await res(request, "inventory/remove", { itemId: a });
    expect(await stockOf(request, a)).toEqual([]);
    expect(await stockOf(request, b)).toEqual([2]);
  });

  // case: SWHJ9-C-4563@v1
  test("[SWHJ9-C-4563] creating an item stores its id and quantity", async ({ request }) => {
    const id = "EST-30";
    await res(request, "inventory/remove", { itemId: id }).catch(() => undefined);
    await res(request, "inventory/create", { itemId: id, quantity: 50 });
    expect(await stockOf(request, id)).toEqual([50]);
  });

  // case: SWHJ9-C-4564@v1
  test("[SWHJ9-C-4564] an existing item is found by its item id", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 3);
    expect(await res(request, "inventory/find-by-primary-key", { itemId: id })).toMatchObject({ itemId: id });
  });

  // case: SWHJ9-C-4565@v1
  test("[SWHJ9-C-4565] a missing item is not returned and the caller is told it was not found", async ({ request }) => {
    const r = await run(request, "inventory/find-by-primary-key", { itemId: "EST-99-NONE" });
    expect(r.error).toBeTruthy();
    expect(r.result ?? null).toBeNull();
  });

  // case: SWHJ9-C-4571@v1
  test("[SWHJ9-C-4571] reducing stock 10 by 4 leaves 6", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 10);
    await res(request, "inventory/reduce", { itemId: id, amount: 4 });
    expect(await stockOf(request, id)).toEqual([6]);
  });

  // case: SWHJ9-C-4572@v1
  test("[SWHJ9-C-4572] reducing stock 10 by 10 leaves 0", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 10);
    await res(request, "inventory/reduce", { itemId: id, amount: 10 });
    expect(await stockOf(request, id)).toEqual([0]);
  });

  // case: SWHJ9-C-4573@v1
  test("[SWHJ9-C-4573] reducing stock 10 by 11 is refused and stock stays 10", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 10);
    await fails(request, "inventory/reduce", { itemId: id, amount: 11 });
    expect(await stockOf(request, id)).toEqual([10]);
  });

  // case: SWHJ9-C-4574@v1
  test("[SWHJ9-C-4574] the populated check is true when an item exists", async ({ request }) => {
    await seed(request, itemId(), 1);
    expect(await res(request, "inventory/is-populated")).toBe(true);
  });

  // case: SWHJ9-C-4575@v1
  test("[SWHJ9-C-4575] the populated check is false with no items", async ({ request }) => {
    await res(request, "reset");
    expect(await res(request, "inventory/is-populated")).toBe(false);
  });

  // case: SWHJ9-C-4576@v1
  test("[SWHJ9-C-4576] the populated check is false and reports no error when the inventory is unreadable", async ({ request }) => {
    const r = await run(request, "inventory/is-populated", { fault: "store-unreachable" });
    expect(r.error).toBeUndefined();
    expect(r.result).toBe(false);
  });

  // case: SWHJ9-C-4594@v1
  test("[SWHJ9-C-4594] a populate element with quantity 25 creates EST-1 with 25", async ({ request }) => {
    await res(request, "inventory/load-populate-xml", { xml: '<InventoryList><Inventory id="EST-1" quantity="25"/></InventoryList>' });
    expect(await stockOf(request, "EST-1")).toEqual([25]);
  });

  // case: SWHJ9-C-4595@v1
  test("[SWHJ9-C-4595] a populate element with no quantity creates EST-2 with 0", async ({ request }) => {
    await res(request, "inventory/load-populate-xml", { xml: '<InventoryList><Inventory id="EST-2"/></InventoryList>' });
    expect(await stockOf(request, "EST-2")).toEqual([0]);
  });

  // case: SWHJ9-C-4596@v1
  test("[SWHJ9-C-4596] a populate element with quantity abc fails naming EST-3", async ({ request }) => {
    const msg = await fails(request, "inventory/load-populate-xml", { xml: '<InventoryList><Inventory id="EST-3" quantity="abc"/></InventoryList>' });
    expect(msg).toContain("EST-3");
  });
});
