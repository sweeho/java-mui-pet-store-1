import { expect, test } from "@playwright/test";
import { as, desc, failure, insert, res, reset, rows, uid } from "./harness";

// Written from the approved cases of order-processing (changed cases); each test cites its case above it.

test.beforeEach(async ({ request }) => reset(request));

const create = (r: Parameters<typeof res>[0], orderId: string, status: string) => res(r, "manager.create", { orderId, status });
const status = (r: Parameters<typeof res>[0], orderId: string) => res(r, "processManager.getStatus", { orderId });

test.describe("order-processing: processing status per order", () => {
  // case: SWHJ9-C-3702@v1
  test("[SWHJ9-C-3702] a second status for the same order is refused and the first is unchanged", async ({ request }) => {
    const id = uid("ORD");
    expect((await insert(request, "order_manager", { order_id: id, status: "PENDING" })).accepted).toBe(true);
    expect((await insert(request, "order_manager", { order_id: id, status: "APPROVED" })).accepted).toBe(false);
    const found = await rows(request, "order_manager", { orderId: id });
    expect(found).toHaveLength(1);
    expect(found[0].status).toBe("PENDING");
  });

  // case: SWHJ9-C-3703@v1
  test("[SWHJ9-C-3703] a status record without a status is refused and nothing is stored", async ({ request }) => {
    const id = uid("ORD");
    expect((await insert(request, "order_manager", { order_id: id })).accepted).toBe(false);
    expect(await rows(request, "order_manager", { orderId: id })).toEqual([]);
  });

  // case: SWHJ9-C-3704@v1
  test("[SWHJ9-C-3704] a 41-character order id is refused", async ({ request }) => {
    const id = "O".repeat(41);
    expect((await insert(request, "order_manager", { order_id: id, status: "PENDING" })).accepted).toBe(false);
    expect((await insert(request, "order_manager", { order_id: "O".repeat(40), status: "PENDING" })).accepted).toBe(true);
  });

  // case: SWHJ9-C-3705@v1
  test("[SWHJ9-C-3705] a 21-character status is refused", async ({ request }) => {
    expect((await insert(request, "order_manager", { order_id: uid("ORD"), status: "S".repeat(21) })).accepted).toBe(false);
  });
});

test.describe("order-processing: process status operations", () => {
  // case: SWHJ9-C-3722@v1
  test("[SWHJ9-C-3722] a caller without a role updates an order status", async ({ request }) => {
    const id = uid("ORD");
    await create(request, id, "PENDING");
    await res(request, "processManager.updateStatus", { orderId: id, status: "APPROVED", ...as([]) });
    expect(await status(request, id)).toBe("APPROVED");
  });

  // case: SWHJ9-C-3723@v1
  test("[SWHJ9-C-3723] a caller without a role lists the PENDING orders", async ({ request }) => {
    const id = uid("ORD");
    await create(request, id, "PENDING");
    const found: { orderId: string }[] = await res(request, "processManager.getOrdersByStatus", { status: "PENDING", ...as([]) });
    expect(found.map((m) => m.orderId)).toContain(id);
  });

  // case: SWHJ9-C-3783@v1
  test("[SWHJ9-C-3783] storing the status of order A changes no other order", async ({ request }) => {
    const [a, b] = [uid("A"), uid("B")];
    await create(request, a, "PENDING");
    await create(request, b, "PENDING");
    await res(request, "processManager.updateStatus", { orderId: a, status: "APPROVED" });
    expect(await status(request, a)).toBe("APPROVED");
    expect(await status(request, b)).toBe("PENDING");
  });

  // case: SWHJ9-C-3784@v1
  test("[SWHJ9-C-3784] loading the record of order A returns its status", async ({ request }) => {
    const a = uid("A");
    await create(request, a, "APPROVED");
    expect(await status(request, a)).toBe("APPROVED");
  });

  // case: SWHJ9-C-3785@v1
  test("[SWHJ9-C-3785] removing the record of order A leaves the record of B", async ({ request }) => {
    const [a, b] = [uid("A"), uid("B")];
    await create(request, a, "PENDING");
    await create(request, b, "APPROVED");
    await res(request, "manager.remove", { orderId: a });
    expect(await rows(request, "order_manager", { orderId: a })).toEqual([]);
    const kept = await rows(request, "order_manager", { orderId: b });
    expect(kept).toHaveLength(1);
    expect(kept[0].status).toBe("APPROVED");
  });

  // case: SWHJ9-C-3786@v1
  test("[SWHJ9-C-3786] a created record stores the order id and status", async ({ request }) => {
    const a = uid("A");
    expect(await rows(request, "order_manager", { orderId: a })).toEqual([]);
    await create(request, a, "PENDING");
    expect(await status(request, a)).toBe("PENDING");
  });

  // case: SWHJ9-C-3787@v1
  test("[SWHJ9-C-3787] looking up an existing order returns its record", async ({ request }) => {
    const a = uid("A");
    await create(request, a, "PENDING");
    const found = await res(request, "manager.findByPrimaryKey", { orderId: a });
    expect(found).toMatchObject({ orderId: a });
  });

  // case: SWHJ9-C-3788@v1
  test("[SWHJ9-C-3788] looking up an unknown order returns no record", async ({ request }) => {
    expect(await res(request, "manager.findByPrimaryKey", { orderId: uid("Z") })).toBeNull();
  });

  // case: SWHJ9-C-3797@v1
  test("[SWHJ9-C-3797] a status change that fails part-way stores none of its changes", async ({ request }) => {
    const a = uid("A");
    await create(request, a, "PENDING");
    await failure(request, "processManager.updateStatus", { orderId: a, status: "APPROVED", inject: { fail: "midway" } });
    expect(await status(request, a)).toBe("PENDING");
    const id = uid("PO");
    await res(request, "purchaseOrder.create", { order: { orderId: id, userId: "u", emailId: "e", orderDate: "2026-03-15", locale: "en_US", totalPrice: 1, lineItems: [{ categoryId: "C", productId: "P", itemId: "I", lineNumber: 1, quantity: 2, unitPrice: 1 }] } });
    await failure(request, "lineItem.setQuantityShipped", { orderId: id, lineNumber: 1, quantityShipped: 2, inject: { fail: "midway" } });
    expect((await res(request, "lineItem.getData", { orderId: id, lineNumber: 1 })).quantityShipped).toBe(0);
  });

  // case: SWHJ9-C-3798@v1
  test("[SWHJ9-C-3798] a read and a change join the caller's unit of work and are not stored when it is cancelled", async ({ request }) => {
    const a = uid("A");
    await create(request, a, "PENDING");
    await res(request, "unitOfWork.run", {
      operations: [
        { op: "processManager.getStatus", args: { orderId: a } },
        { op: "processManager.updateStatus", args: { orderId: a, status: "APPROVED" } },
      ],
      cancel: true,
    });
    expect(await status(request, a)).toBe("PENDING");
  });

  // case: SWHJ9-C-3799@v1
  test("[SWHJ9-C-3799] a read with no unit of work open returns the stored value", async ({ request }) => {
    const a = uid("A");
    await create(request, a, "DENIED");
    expect(await status(request, a)).toBe("DENIED");
  });
});

test.describe("order-processing: settings", () => {
  // case: SWHJ9-C-3862@v1
  test("[SWHJ9-C-3862] purchase order XML validation can be switched on or off but has no XSD setting", async ({ request }) => {
    const keys = Object.keys(await desc(request, "settings"));
    expect(keys.some((k) => /PurchaseOrder/i.test(k) && /validation/i.test(k) && !/xsd/i.test(k))).toBe(true);
    expect(keys.filter((k) => /PurchaseOrder/i.test(k) && /xsd/i.test(k))).toEqual([]);
  });
});
