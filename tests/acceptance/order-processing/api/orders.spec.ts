import { expect, test } from "@playwright/test";
import { as, createPo, desc, failure, insert, lineItemFor, refusals, refused, res, reset, rows, run, uid } from "./harness";

// Written from the approved cases of order-processing (changed cases); each test cites its case above it.

test.beforeEach(async ({ request }) => reset(request));

type Req = Parameters<typeof res>[0];
const poRow = (id: string, over: Record<string, unknown> = {}) => ({
  po_id: id, po_contact_info: "C1", po_credit_card: "K1", po_date: 1773537000000, po_email_id: "a@b.c",
  po_locale: "en_US", po_user_id: "u1", po_value: 100, ...over,
});
const created = async (r: Req, id: string, o: Record<string, unknown> = {}) => {
  const b = await createPo(r, id, o);
  expect(b.error, "purchase order is created").toBeUndefined();
};
const items = (r: Req, id: string) => res(r, "purchaseOrder.getAllItems", { orderId: id });

test.describe("order-processing: stored purchase orders", () => {
  // case: SWHJ9-C-3708@v1
  test("[SWHJ9-C-3708] saved changes to email id and total value are kept", async ({ request }) => {
    const id = uid("PO");
    await insert(request, "purchase_order", poRow(id));
    await res(request, "purchaseOrder.save", { poId: id, emailId: "new@b.c", value: 250 });
    const [row] = await rows(request, "purchase_order", { poId: id });
    expect(row.po_email_id).toBe("new@b.c");
    expect(row.po_value).toBe(250);
  });
  // case: SWHJ9-C-3709@v1
  test("[SWHJ9-C-3709] saving PO-1 leaves PO-2 unchanged", async ({ request }) => {
    const [a, b] = [uid("PO"), uid("PO")];
    await insert(request, "purchase_order", poRow(a));
    await insert(request, "purchase_order", poRow(b));
    await res(request, "purchaseOrder.save", { poId: a, locale: "ja_JP" });
    expect((await rows(request, "purchase_order", { poId: b }))[0].po_locale).toBe("en_US");
    expect((await rows(request, "purchase_order", { poId: a }))[0].po_locale).toBe("ja_JP");
  });
  // case: SWHJ9-C-3789@v1
  test("[SWHJ9-C-3789] loading a stored purchase order returns all its stored values", async ({ request }) => {
    const id = uid("P");
    await created(request, id, { userId: "u9", emailId: "x@y.z", locale: "ja_JP", totalPrice: 321, shippingInfo: { city: "S" }, billingInfo: { city: "B" } });
    const o = await res(request, "purchaseOrder.load", { orderId: id });
    expect(o).toMatchObject({ orderId: id, userId: "u9", emailId: "x@y.z", locale: "ja_JP", totalPrice: 321, shippingInfo: { city: "S" }, billingInfo: { city: "B" } });
    expect(o.creditCard).toBeTruthy();
  });
  // case: SWHJ9-C-3790@v1
  test("[SWHJ9-C-3790] removing P1 leaves P2 unchanged", async ({ request }) => {
    const [p1, p2] = [uid("P"), uid("P")];
    await insert(request, "purchase_order", poRow(p1));
    await insert(request, "purchase_order", poRow(p2));
    await res(request, "purchaseOrder.remove", { poId: p1 });
    expect(await rows(request, "purchase_order", { poId: p1 })).toEqual([]);
    expect(await rows(request, "purchase_order", { poId: p2 })).toHaveLength(1);
  });
  // case: SWHJ9-C-3791@v1
  test("[SWHJ9-C-3791] looking up an existing purchase order returns it", async ({ request }) => {
    const id = uid("P");
    await insert(request, "purchase_order", poRow(id));
    expect(await res(request, "purchaseOrder.findByPrimaryKey", { poId: id })).toMatchObject({ poId: id });
  });
  // case: SWHJ9-C-3792@v1
  test("[SWHJ9-C-3792] looking up an unknown purchase order returns none", async ({ request }) => {
    expect(await res(request, "purchaseOrder.findByPrimaryKey", { poId: uid("P9") })).toBeNull();
  });
});

test.describe("order-processing: creating a purchase order", () => {
  // case: SWHJ9-C-3760@v1
  test("[SWHJ9-C-3760] a created order reads back its user, email, date, locale and total", async ({ request }) => {
    const id = uid("PO");
    await created(request, id, { userId: "u7", emailId: "e@x.y", orderDate: "2026-03-15", locale: "en_US", totalPrice: 100 });
    expect(await res(request, "purchaseOrder.load", { orderId: id })).toMatchObject({ orderId: id, userId: "u7", emailId: "e@x.y", orderDate: "2026-03-15", locale: "en_US", totalPrice: 100 });
  });
  // case: SWHJ9-C-3761@v1
  test("[SWHJ9-C-3761] an order without a date fails and nothing is stored", async ({ request }) => {
    const id = uid("PO");
    const b = await createPo(request, id, { orderDate: null });
    expect(b.error ?? b.errorType).toBeTruthy();
    expect(await rows(request, "purchase_order", { poId: id })).toEqual([]);
  });
  // case: SWHJ9-C-3762@v1
  test("[SWHJ9-C-3762] an order without a locale fails and nothing is stored", async ({ request }) => {
    const id = uid("PO");
    const b = await createPo(request, id, { locale: null });
    expect(b.error ?? b.errorType).toBeTruthy();
    expect(await rows(request, "purchase_order", { poId: id })).toEqual([]);
  });
  // case: SWHJ9-C-3763@v1
  test("[SWHJ9-C-3763] each line item of the order is added with quantity shipped 0", async ({ request }) => {
    const id = uid("PO");
    await created(request, id, { lineItems: [lineItemFor(1), lineItemFor(2)] });
    const li: { quantityShipped: number }[] = await items(request, id);
    expect(li).toHaveLength(2);
    expect(li.map((l) => l.quantityShipped)).toEqual([0, 0]);
  });
  // case: SWHJ9-C-3764@v1
  test("[SWHJ9-C-3764] a line item service lookup failure fails creation with the ServiceLocator message and the cause message", async ({ request }) => {
    const b = await createPo(request, uid("PO"), { lineItems: [lineItemFor(1)] }, { inject: { fail: "lookup", target: "LineItem" } });
    expect(b.error).toBeTruthy();
    expect(b.cause?.message).toBeTruthy();
    expect(b.error!.startsWith("ServiceLocator Ex while persisting PO CMR :")).toBe(true);
    expect(b.error!.endsWith(b.cause!.message!)).toBe(true);
  });
  // case: SWHJ9-C-3765@v1
  test("[SWHJ9-C-3765] the order data holds billing info A and shipping info B", async ({ request }) => {
    const id = uid("PO");
    await created(request, id, { billingInfo: { city: "A" }, shippingInfo: { city: "B" } });
    const d = await res(request, "purchaseOrder.getData", { orderId: id });
    expect(d.billingInfo).toMatchObject({ city: "A" });
    expect(d.shippingInfo).toMatchObject({ city: "B" });
  });
  // case: SWHJ9-C-3766@v1
  test("[SWHJ9-C-3766] requesting the data of an order without a credit card fails with an error", async ({ request }) => {
    const id = uid("PO");
    await created(request, id);
    await failure(request, "purchaseOrder.getData", { orderId: id, inject: { missing: "creditCard" } });
  });
  // case: SWHJ9-C-3879@v1
  test("[SWHJ9-C-3879] billing info A and shipping info B are returned exactly as stored", async ({ request }) => {
    const id = uid("PO");
    await created(request, id, { billingInfo: { city: "A" }, shippingInfo: { city: "B" } });
    const o = await res(request, "purchaseOrder.load", { orderId: id });
    expect(o.billingInfo).toMatchObject({ city: "A" });
    expect(o.shippingInfo).toMatchObject({ city: "B" });
  });
  // case: SWHJ9-C-3880@v1
  test("[SWHJ9-C-3880] the credit card of the order is stored and returned", async ({ request }) => {
    const id = uid("PO");
    await created(request, id, { creditCard: { cardNumber: "4111", expiryDate: "01/30", cardType: "VISA" } });
    expect((await res(request, "purchaseOrder.load", { orderId: id })).creditCard).toMatchObject({ cardNumber: "4111", cardType: "VISA" });
  });
});

test.describe("order-processing: line items", () => {
  // case: SWHJ9-C-3758@v1
  test("[SWHJ9-C-3758] an order with no line items returns an empty list", async ({ request }) => {
    const id = uid("PO");
    await created(request, id);
    expect(await items(request, id)).toEqual([]);
  });
  // case: SWHJ9-C-3759@v1
  test("[SWHJ9-C-3759] an order with one added line item returns a list with it", async ({ request }) => {
    const id = uid("PO");
    await created(request, id);
    await res(request, "purchaseOrder.addLineItem", { orderId: id, lineItem: lineItemFor(1) });
    const li = await items(request, id);
    expect(li).toHaveLength(1);
    expect(li[0]).toMatchObject({ itemId: "EST-1" });
  });
  // case: SWHJ9-C-3850@v1
  test("[SWHJ9-C-3850] a line item added to a stored purchase order is among its line items", async ({ request }) => {
    const id = uid("PO");
    await created(request, id, { lineItems: [lineItemFor(1)] });
    await res(request, "purchaseOrder.addLineItem", { orderId: id, lineItem: lineItemFor(2) });
    expect((await items(request, id)).map((l: { itemId: string }) => l.itemId)).toContain("EST-2");
  });
  // case: SWHJ9-C-3851@v1
  test("[SWHJ9-C-3851] an order with three line items returns three line item data objects", async ({ request }) => {
    const id = uid("PO");
    await created(request, id, { lineItems: [lineItemFor(1), lineItemFor(2), lineItemFor(3)] });
    expect(await items(request, id)).toHaveLength(3);
  });
  // case: SWHJ9-C-3852@v1
  test("[SWHJ9-C-3852] an order without a line item collection returns no list", async ({ request }) => {
    const id = uid("PO");
    await created(request, id);
    expect(await res(request, "purchaseOrder.getAllItems", { orderId: id, inject: { missing: "lineItems" } })).toBeNull();
  });
  // case: SWHJ9-C-3873@v1
  test("[SWHJ9-C-3873] a line item stored with quantity 5 and shipped 3 returns shipped 3", async ({ request }) => {
    const id = uid("PO");
    await res(request, "lineItem.create", { orderId: id, ...lineItemFor(1, { quantity: 5 }), quantityShipped: 3 });
    expect((await res(request, "lineItem.getData", { orderId: id, lineNumber: 1 })).quantityShipped).toBe(3);
  });
  // case: SWHJ9-C-3874@v1
  test("[SWHJ9-C-3874] the line item data holds category, product, item, line number, quantity, unit price and quantity shipped", async ({ request }) => {
    const id = uid("PO");
    await res(request, "lineItem.create", { orderId: id, categoryId: "C1", productId: "P1", itemId: "I1", lineNumber: 2, quantity: 5, unitPrice: 9.5, quantityShipped: 1 });
    expect(await res(request, "lineItem.getData", { orderId: id, lineNumber: 2 })).toMatchObject({
      categoryId: "C1", productId: "P1", itemId: "I1", lineNumber: 2, quantity: 5, unitPrice: 9.5, quantityShipped: 1,
    });
  });

  const seeded = async (r: Req) => {
    const id = uid("PO");
    await created(r, id, { lineItems: [lineItemFor(1)] });
    return id;
  };
  // case: SWHJ9-C-3794@v1
  test("[SWHJ9-C-3794] an authenticated order staff user reads then changes a line item", async ({ request }) => {
    const id = await seeded(request);
    const read = await res(request, "lineItem.getData", { orderId: id, lineNumber: 1, ...as(["OrderStaff"]) });
    expect(read.quantityShipped).toBe(0);
    await res(request, "lineItem.setQuantityShipped", { orderId: id, lineNumber: 1, quantityShipped: 2, ...as(["OrderStaff"]) });
    expect((await res(request, "lineItem.getData", { orderId: id, lineNumber: 1 })).quantityShipped).toBe(2);
  });
  // case: SWHJ9-C-3795@v1
  test("[SWHJ9-C-3795] an unauthenticated caller reading a line item is refused with 401 and the attempt is recorded", async ({ request }) => {
    const id = await seeded(request);
    const before = await refusals(request);
    expect(await refused(request, "lineItem.getData", { orderId: id, lineNumber: 1, ...as(null) })).toBe(401);
    expect(await refusals(request)).toBe(before + 1);
  });
  // case: SWHJ9-C-3796@v1
  test("[SWHJ9-C-3796] an authenticated user without a role changing a line item is refused with 403, nothing changes and the attempt is recorded", async ({ request }) => {
    const id = await seeded(request);
    const before = await refusals(request);
    expect(await refused(request, "lineItem.setQuantityShipped", { orderId: id, lineNumber: 1, quantityShipped: 2, ...as([]) })).toBe(403);
    expect((await res(request, "lineItem.getData", { orderId: id, lineNumber: 1 })).quantityShipped).toBe(0);
    expect(await refusals(request)).toBe(before + 1);
  });
});

test.describe("order-processing: status operation access", () => {
  const order = async (r: Req) => {
    const id = uid("ORD");
    await res(r, "manager.create", { orderId: id, status: "PENDING" });
    return id;
  };
  // case: SWHJ9-C-3867@v1
  test("[SWHJ9-C-3867] an authenticated order administrator changes the status of an order", async ({ request }) => {
    const id = await order(request);
    await res(request, "processManager.updateStatus", { orderId: id, status: "APPROVED", ...as(["OrderAdministrator"]) });
    expect(await res(request, "processManager.getStatus", { orderId: id })).toBe("APPROVED");
  });
  // case: SWHJ9-C-3868@v1
  test("[SWHJ9-C-3868] an unauthenticated read of an order status is refused with 401 and logged", async ({ request }) => {
    const id = await order(request);
    const before = await refusals(request);
    expect(await refused(request, "processManager.getStatus", { orderId: id, ...as(null) })).toBe(401);
    expect(await refusals(request)).toBe(before + 1);
  });
  // case: SWHJ9-C-3869@v1
  test("[SWHJ9-C-3869] an authenticated caller without a role cannot remove an order; refused with 403 and logged", async ({ request }) => {
    const id = await order(request);
    const before = await refusals(request);
    expect(await refused(request, "manager.remove", { orderId: id, ...as([]) })).toBe(403);
    expect(await rows(request, "order_manager", { orderId: id })).toHaveLength(1);
    expect(await refusals(request)).toBe(before + 1);
  });

  const creds = `Basic ${Buffer.from(`${process.env.OPC_USER ?? "opc-service"}:${process.env.OPC_PASSWORD ?? "opc-service"}`).toString("base64")}`;
  // case: SWHJ9-C-3865@v1
  test("[SWHJ9-C-3865] a process status call without user name and password is refused with 401", async ({ request }) => {
    const r = await request.post("/api/order-processing/ops/processManager.getStatus", { data: { orderId: "X" }, headers: { authorization: "" } });
    expect(r.status()).toBe(401);
  });
  // case: SWHJ9-C-3866@v1
  test("[SWHJ9-C-3866] a process status call with valid credentials is performed", async ({ request }) => {
    const id = await order(request);
    const r = await request.post("/api/order-processing/ops/processManager.getStatus", { data: { orderId: id }, headers: { authorization: creds } });
    expect(r.status()).toBe(200);
    expect((await r.json()).result).toBe("PENDING");
  });
});

test.describe("order-processing: deployment", () => {
  // case: SWHJ9-C-3793@v1
  test("[SWHJ9-C-3793] the order processing web application responds under the path opc", async ({ request }) => {
    const r = await request.get("/opc");
    expect(r.ok()).toBe(true);
  });
  // case: SWHJ9-C-3782@v1
  test("[SWHJ9-C-3782] message consumers use their own credentials from the secret store and none are in the packaged files", async ({ request }) => {
    const c = await desc(request, "consumer-credentials");
    expect(c.consumers.length).toBeGreaterThan(0);
    for (const consumer of c.consumers) expect(consumer.source).toBe("secret-store");
    expect(c.packagedFilesWithCredentials).toEqual([]);
  });
});
