import { expect, test } from "@playwright/test";
import { insert, res, rows, uid } from "./harness";

// Written from the approved cases of order-processing; each test cites its case above it.

const po = (id: string, over: Record<string, unknown> = {}) => ({
  po_id: id, po_contact_info: "C1", po_credit_card: "K1", po_date: 1773537000000, po_email_id: "a@b.c",
  po_locale: "en_US", po_user_id: "u1", po_value: 100, ...over,
});

test.describe("order-processing: process manager records", () => {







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
