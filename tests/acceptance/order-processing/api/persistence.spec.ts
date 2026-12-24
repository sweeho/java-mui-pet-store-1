import { expect, test } from "@playwright/test";
import { insert, res, rows, uid } from "./harness";

// Written from the approved cases of order-processing; each test cites its case above it.

const po = (id: string, over: Record<string, unknown> = {}) => ({
  po_id: id, po_contact_info: "C1", po_credit_card: "K1", po_date: 1773537000000, po_email_id: "a@b.c",
  po_locale: "en_US", po_user_id: "u1", po_value: 100, ...over,
});

test.describe("order-processing: process manager records", () => {
  // case: SWHJ9-C-1253@v1
  test("[SWHJ9-C-1253] storing a process manager record updates its status by order id", async ({ request }) => {
    const id = uid("M");
    await res(request, "manager.create", { orderId: id, status: "PENDING" });
    await res(request, "manager.store", { orderId: id, status: "APPROVED" });
    expect((await rows(request, "order_manager", { orderId: id })).map((r) => r.status)).toEqual(["APPROVED"]);
  });

  // case: SWHJ9-C-1254@v1
  test("[SWHJ9-C-1254] loading a process manager record selects its status by order id", async ({ request }) => {
    const id = uid("M");
    expect((await insert(request, "order_manager", { order_id: id, status: "DENIED" })).accepted).toBe(true);
    expect((await res(request, "manager.load", { orderId: id })).status).toBe("DENIED");
  });

  // case: SWHJ9-C-1255@v1
  test("[SWHJ9-C-1255] removing a process manager record deletes the row by order id", async ({ request }) => {
    const id = uid("M");
    const other = uid("M");
    await insert(request, "order_manager", { order_id: id, status: "PENDING" });
    await insert(request, "order_manager", { order_id: other, status: "PENDING" });
    await res(request, "manager.remove", { orderId: id });
    expect(await rows(request, "order_manager", { orderId: id })).toEqual([]);
    expect(await rows(request, "order_manager", { orderId: other })).toHaveLength(1);
  });

  // case: SWHJ9-C-1256@v1
  test("[SWHJ9-C-1256] creating a process manager record inserts the order id and status", async ({ request }) => {
    const id = uid("M");
    await res(request, "manager.create", { orderId: id, status: "PENDING" });
    expect(await rows(request, "order_manager", { orderId: id })).toEqual([expect.objectContaining({ order_id: id, status: "PENDING" })]);
  });

  // case: SWHJ9-C-1257@v1
  test("[SWHJ9-C-1257] find by primary key selects the order id matching the key", async ({ request }) => {
    const id = uid("M");
    await insert(request, "order_manager", { order_id: id, status: "PENDING" });
    await insert(request, "order_manager", { order_id: uid("M"), status: "PENDING" });
    expect(await res(request, "manager.findByPrimaryKey", { orderId: id })).toBe(id);
  });

  // case: SWHJ9-C-1258@v1
  test("[SWHJ9-C-1258] finding orders by status returns distinct order ids", async ({ request }) => {
    const a = uid("M");
    const b = uid("M");
    await insert(request, "order_manager", { order_id: a, status: "PENDING" });
    await insert(request, "order_manager", { order_id: b, status: "PENDING" });
    await insert(request, "order_manager", { order_id: uid("M"), status: "DENIED" });
    // a second row for the same order id and status: order_id is unique, so the table must refuse it
    // and the finder sees exactly one row for that order id
    expect((await insert(request, "order_manager", { order_id: a, status: "PENDING" })).accepted).toBe(false);
    const ids: string[] = await res(request, "manager.findOrdersByStatus", { status: "PENDING" });
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter((i) => i === a)).toHaveLength(1);
    expect(ids).toEqual(expect.arrayContaining([a, b]));
    expect(await res(request, "manager.findOrdersByStatus", { status: "NO_SUCH" })).toEqual([]);
  });

  // case: SWHJ9-C-1290@v1
  test("[SWHJ9-C-1290] a Manager status is persisted", async ({ request }) => {
    const id = uid("M");
    await res(request, "manager.create", { orderId: id, status: "APPROVED" });
    expect((await res(request, "manager.load", { orderId: id })).status).toBe("APPROVED");
  });

  // case: SWHJ9-C-1291@v1
  test("[SWHJ9-C-1291] finding orders by status string returns the distinct Manager records with that status", async ({ request }) => {
    const a = uid("M");
    await insert(request, "order_manager", { order_id: a, status: "COMPLETED" });
    await insert(request, "order_manager", { order_id: uid("M"), status: "PENDING" });
    const found: { orderId: string; status: string }[] = await res(request, "processManager.getOrdersByStatus", { status: "COMPLETED" });
    expect(found.every((m) => m.status === "COMPLETED")).toBe(true);
    expect(found.map((m) => m.orderId)).toContain(a);
    expect(new Set(found.map((m) => m.orderId)).size).toBe(found.length);
  });

  // case: SWHJ9-C-1279@v1
  test("[SWHJ9-C-1279] SHIPPED_PART is a status constant but order_manager refuses it", async ({ request }) => {
    expect((await res(request, "status.constants")).SHIPPED_PART).toBe("SHIPPED_PART");
    expect((await insert(request, "order_manager", { order_id: uid("M"), status: "SHIPPED_PART" })).accepted).toBe(false);
  });
});

test.describe("order-processing: purchase order records", () => {
  // case: SWHJ9-C-1201@v1
  test("[SWHJ9-C-1201] storing a purchase order updates contact and card keys, date, email, locale, user and value by poId", async ({ request }) => {
    const id = uid("PO");
    expect((await insert(request, "purchase_order", po(id))).accepted).toBe(true);
    const other = uid("PO");
    await insert(request, "purchase_order", po(other));
    await res(request, "purchaseOrder.store", {
      poId: id, contactInfo: "C2", creditCard: "K2", poDate: 1773630000000, emailId: "z@y.x", locale: "ja_JP", userId: "u2", value: 250.5,
    });
    expect(await rows(request, "purchase_order", { poId: id })).toEqual([
      expect.objectContaining({ po_contact_info: "C2", po_credit_card: "K2", po_date: 1773630000000, po_email_id: "z@y.x", po_locale: "ja_JP", po_user_id: "u2", po_value: 250.5 }),
    ]);
    expect((await rows(request, "purchase_order", { poId: other }))[0].po_user_id).toBe("u1");
  });

  // case: SWHJ9-C-1259@v1
  test("[SWHJ9-C-1259] loading a purchase order selects its columns by poId", async ({ request }) => {
    const id = uid("PO");
    await insert(request, "purchase_order", po(id, { po_user_id: "loaded" }));
    await insert(request, "purchase_order", po(uid("PO")));
    const r = await res(request, "purchaseOrder.load", { poId: id });
    expect(r).toMatchObject({ poId: id, userId: "loaded", emailId: "a@b.c", locale: "en_US", value: 100 });
  });

  // case: SWHJ9-C-1260@v1
  test("[SWHJ9-C-1260] removing a purchase order deletes it by poId", async ({ request }) => {
    const id = uid("PO");
    const keep = uid("PO");
    await insert(request, "purchase_order", po(id));
    await insert(request, "purchase_order", po(keep));
    await res(request, "purchaseOrder.remove", { poId: id });
    expect(await rows(request, "purchase_order", { poId: id })).toEqual([]);
    expect(await rows(request, "purchase_order", { poId: keep })).toHaveLength(1);
  });

  // case: SWHJ9-C-1261@v1
  test("[SWHJ9-C-1261] creating a purchase order inserts 8 columns", async ({ request }) => {
    const id = uid("PO");
    await res(request, "purchaseOrder.create", {
      poId: id, contactInfo: "C1", creditCard: "K1", poDate: 1773537000000, emailId: "a@b.c", locale: "en_US", userId: "u1", value: 100,
    });
    const stored = await rows(request, "purchase_order", { poId: id });
    expect(stored).toHaveLength(1);
    expect(Object.keys(stored[0]).sort()).toEqual(
      ["po_contact_info", "po_credit_card", "po_date", "po_email_id", "po_id", "po_locale", "po_user_id", "po_value"],
    );
  });

  // case: SWHJ9-C-1262@v1
  test("[SWHJ9-C-1262] find by primary key selects the poId matching the key", async ({ request }) => {
    const id = uid("PO");
    await insert(request, "purchase_order", po(id));
    await insert(request, "purchase_order", po(uid("PO")));
    expect(await res(request, "purchaseOrder.findByPrimaryKey", { poId: id })).toBe(id);
  });

  // case: SWHJ9-C-1263@v1
  test("[SWHJ9-C-1263] finding between dates returns poIds with poDate from first to second, inclusive", async ({ request }) => {
    const base = 1800000000000;
    const [lo, mid, hi, before, after] = [uid("PO"), uid("PO"), uid("PO"), uid("PO"), uid("PO")];
    await insert(request, "purchase_order", po(lo, { po_date: base }));
    await insert(request, "purchase_order", po(mid, { po_date: base + 5 }));
    await insert(request, "purchase_order", po(hi, { po_date: base + 10 }));
    await insert(request, "purchase_order", po(before, { po_date: base - 1 }));
    await insert(request, "purchase_order", po(after, { po_date: base + 11 }));
    const found: string[] = await res(request, "purchaseOrder.findOrdersBetween", { from: base, to: base + 10 });
    expect([...found].sort()).toEqual([lo, mid, hi].sort());
  });
});
