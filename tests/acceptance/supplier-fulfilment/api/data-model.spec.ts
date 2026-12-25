import { expect, test } from "@playwright/test";
import { desc, fails, insert, poXml, res, rows, run } from "./harness";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

const ids = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
async function mkOrder(request: any, poId: string, status = "PENDING") {
  const { contactId } = await res(request, "db/new-contact");
  return insert(request, "supplier_order", { po_id: poId, po_date: 1773537000000, po_status: status, contact_id: contactId });
}
const line = (poId: string, n: number, over: Record<string, unknown> = {}) => ({
  po_id: poId, line_number: n, category_id: "C", product_id: "P", item_id: "EST-1", quantity: 2, unit_price: 10, quantity_shipped: 0, ...over,
});

test.describe("supplier-fulfilment: data model and persistence", () => {

  // case: SWHJ9-C-0778@v1
  test("[SWHJ9-C-0778] quantity_shipped over quantity is refused, equal is accepted", async ({ request }) => {
    const po = ids("PO"); expect((await mkOrder(request, po)).accepted).toBe(true);
    expect((await insert(request, "po_line_item", line(po, 1, { quantity: 2, quantity_shipped: 3 }))).accepted).toBe(false);
    expect((await insert(request, "po_line_item", line(po, 2, { quantity: 2, quantity_shipped: 2 }))).accepted).toBe(true);
  });

  // case: SWHJ9-C-0779@v1
  test("[SWHJ9-C-0779] supplier_order status only PENDING or COMPLETED", async ({ request }) => {
    expect((await mkOrder(request, ids("PO"), "SHIPPED")).accepted).toBe(false);
    expect((await mkOrder(request, ids("PO"), "PENDING")).accepted).toBe(true);
    expect((await mkOrder(request, ids("PO"), "COMPLETED")).accepted).toBe(true);
  });










  // case: SWHJ9-C-0837@v1
  test("[SWHJ9-C-0837] the supplier inventory starts with 29 rows EST-1 to EST-29 of 10000", async ({ request }) => {
    const populated = await res(request, "inventory/populate-initial");
    expect(populated).toHaveLength(29);
    expect(populated[0]).toMatchObject({ id: "EST-1", quantity: 10000 });
    expect(populated.map((r: { id: string }) => r.id)).toEqual(Array.from({ length: 29 }, (_, i) => `EST-${i + 1}`));
    expect(populated.every((r: { quantity: number }) => r.quantity === 10000)).toBe(true);
  });



  // case: SWHJ9-C-0861@v1
  test("[SWHJ9-C-0861] the item id of an inventory is returned as stored", async ({ request }) => {    expect(await res(request, "inventory-bean/get-item-id", { itemId: "I-1", quantity: 3 })).toBe("I-1");
  });

  // case: SWHJ9-C-0862@v1
  test("[SWHJ9-C-0862] the quantity of an inventory is returned as stored", async ({ request }) => {    expect(await res(request, "inventory-bean/get-quantity", { itemId: "I-1", quantity: 3 })).toBe(3);
  });




  // case: SWHJ9-C-0866@v1
  test("[SWHJ9-C-0866] inventory is found by its primary key", async ({ request }) => {
    const id = ids("F").slice(0, 10);
    await res(request, "inventory/create", { itemId: id, quantity: 4 });
    expect(await res(request, "inventory/find-by-primary-key", { itemId: id })).toMatchObject({ itemId: id, quantity: 4 });
  });

  // case: SWHJ9-C-0867@v1
  test("[SWHJ9-C-0867] listing all inventory returns every item", async ({ request }) => {
    const id = ids("L").slice(0, 10);
    await res(request, "inventory/create", { itemId: id, quantity: 4 });
    const all = await res(request, "inventory/find-all");
    expect(all.some((i: { itemId: string }) => i.itemId === id)).toBe(true);
    expect(all.length).toBe((await rows(request, "inventory")).length);
  });







  // case: SWHJ9-C-0906@v1
  test("[SWHJ9-C-0906] a loaded supplier order holds local references to its contact info and line items", async ({ request }) => {
    const po = ids("PO");
    await res(request, "fulfilment/receive-po", { xml: poXml(po, [{ itemId: "EST-1", quantity: 1 }]) });
    const o = await res(request, "supplier-order/load", { poId: po });
    expect(o.contactInfo).toBeTruthy();
    expect(o.lineItems).toHaveLength(1);
  });





});
