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
  // case: SWHJ9-C-0777@v1
  test("[SWHJ9-C-0777] inventory keys are unique, at most 10 characters, stock per item_id", async ({ request }) => {
    const id = ids("K").slice(0, 10);
    expect((await insert(request, "inventory", { item_id: id, quantity: 5 })).accepted).toBe(true);
    expect((await insert(request, "inventory", { item_id: id, quantity: 6 })).accepted).toBe(false);
    expect((await insert(request, "inventory", { item_id: "ABCDEFGHIJK", quantity: 1 })).accepted).toBe(false);
    const stored = await rows(request, "inventory", { itemId: id });
    expect(stored.map((r) => r.quantity)).toEqual([5]);
  });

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

  // case: SWHJ9-C-0780@v1
  test("[SWHJ9-C-0780] a supplier line item is keyed by (po_id, line_number)", async ({ request }) => {
    const po = ids("PO"); await mkOrder(request, po);
    expect((await insert(request, "po_line_item", line(po, 1))).accepted).toBe(true);
    expect((await insert(request, "po_line_item", line(po, 1, { item_id: "EST-2" }))).accepted).toBe(false);
    expect((await insert(request, "po_line_item", line(po, 2))).accepted).toBe(true);
  });

  // case: SWHJ9-C-0781@v1
  test("[SWHJ9-C-0781] supplier_order po_id is unique and mandatory", async ({ request }) => {
    const po = ids("PO");
    expect((await mkOrder(request, po)).accepted).toBe(true);
    expect((await mkOrder(request, po)).accepted).toBe(false);
    const { contactId } = await res(request, "db/new-contact");
    expect((await insert(request, "supplier_order", { po_id: null, po_date: 1, po_status: "PENDING", contact_id: contactId })).accepted).toBe(false);
  });

  // case: SWHJ9-C-0782@v1
  test("[SWHJ9-C-0782] a received order with two lines stores two po_line_item rows", async ({ request }) => {
    const po = ids("PO");
    await res(request, "fulfilment/receive-po", { xml: poXml(po, [{ itemId: "EST-1", quantity: 1 }, { itemId: "EST-2", quantity: 2 }]) });
    const stored = await rows(request, "po_line_item", { poId: po });
    expect(stored).toHaveLength(2);
    expect(stored.map((r) => r.item_id).sort()).toEqual(["EST-1", "EST-2"]);
  });

  // case: SWHJ9-C-0797@v1
  test("[SWHJ9-C-0797] a supplier order is stored keyed by its order id", async ({ request }) => {
    const po = ids("PO");
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: po, poDate: 1773537000000, poStatus: "PENDING" } });
    const got = await res(request, "entity/get", { entity: "SupplierOrder", key: po });
    expect(got).toMatchObject({ poId: po, poDate: 1773537000000, poStatus: "PENDING" });
    expect(await res(request, "entity/get", { entity: "SupplierOrder", key: "no-such-order" })).toBeNull();
  });

  // case: SWHJ9-C-0798@v1
  test("[SWHJ9-C-0798] contact info stores telephone, family name, email and given name", async ({ request }) => {
    const f = { telephone: "555-0100", familyName: "Lee", email: "lee@example.com", givenName: "Ann" };
    const { key } = await res(request, "entity/create", { entity: "ContactInfo", fields: f });
    expect(await res(request, "entity/get", { entity: "ContactInfo", key })).toMatchObject(f);
  });

  // case: SWHJ9-C-0799@v1
  test("[SWHJ9-C-0799] contact info relates one-to-one to its address and removing it removes the address", async ({ request }) => {
    const a = await res(request, "entity/create", { entity: "Address", fields: { city: "Oslo" } });
    const c = await res(request, "entity/create", { entity: "ContactInfo", fields: { givenName: "A", address: a.key } });
    expect((await res(request, "entity/get", { entity: "ContactInfo", key: c.key })).address).toEqual(a.key);
    const rels = await desc(request, "relationships");
    expect(rels["ContactInfo.address"]).toMatchObject({ multiplicity: "one-to-one", cascadeDelete: true });
    await res(request, "entity/remove", { entity: "ContactInfo", key: c.key });
    expect(await res(request, "entity/get", { entity: "Address", key: a.key })).toBeNull();
  });

  // case: SWHJ9-C-0800@v1
  test("[SWHJ9-C-0800] an order relates to many line items one-way, through a relationship table", async ({ request }) => {
    const po = ids("PO");
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: po, poDate: 1, poStatus: "PENDING" } });
    for (const n of [1, 2, 3]) await res(request, "supplier-order/add-line-item", { poId: po, lineNumber: n, itemId: `EST-${n}`, quantity: 1 });
    expect(await res(request, "supplier-order/line-items", { poId: po })).toHaveLength(3);
    const rels = await desc(request, "relationships");
    expect(rels["SupplierOrder.lineItems"]).toMatchObject({ multiplicity: "one-to-many", direction: "unidirectional", cascadeDelete: true });
  });

  // case: SWHJ9-C-0801@v1
  test("[SWHJ9-C-0801] retrieving the data of a supplier order returns the order data", async ({ request }) => {
    const po = ids("PO");
    await res(request, "fulfilment/receive-po", { xml: poXml(po, [{ itemId: "EST-1", quantity: 1 }]) });
    const d = await res(request, "supplier-order/data", { poId: po });
    expect(d.poId).toBe(po);
    expect(d.lineItems).toHaveLength(1);
  });

  // case: SWHJ9-C-0826@v1
  test("[SWHJ9-C-0826] a supplier order data request returns a data object without the status", async ({ request }) => {
    const po = ids("PO");
    await res(request, "fulfilment/receive-po", { xml: poXml(po, [{ itemId: "EST-1", quantity: 1 }]) });
    const d = await res(request, "supplier-order/data", { poId: po });
    expect(d).toMatchObject({ poId: po });
    expect(d.poStatus).toBeUndefined();
    expect(d.shippingInfo ?? null).toBeNull();
  });

  // case: SWHJ9-C-0837@v1
  test("[SWHJ9-C-0837] the supplier inventory starts with 29 rows EST-1 to EST-29 of 10000", async ({ request }) => {
    const populated = await res(request, "inventory/populate-initial");
    expect(populated).toHaveLength(29);
    expect(populated[0]).toMatchObject({ id: "EST-1", quantity: 10000 });
    expect(populated.map((r: { id: string }) => r.id)).toEqual(Array.from({ length: 29 }, (_, i) => `EST-${i + 1}`));
    expect(populated.every((r: { quantity: number }) => r.quantity === 10000)).toBe(true);
  });

  // case: SWHJ9-C-0851@v1
  test("[SWHJ9-C-0851] the inventory quantity field is persisted", async ({ request }) => {
    const id = ids("Q").slice(0, 10);
    await res(request, "entity/create", { entity: "Inventory", fields: { itemId: id, quantity: 42 } });
    expect((await res(request, "entity/get", { entity: "Inventory", key: id })).quantity).toBe(42);
  });

  // case: SWHJ9-C-0852@v1
  test("[SWHJ9-C-0852] requesting all inventory items returns them all", async ({ request }) => {
    const a = ids("A").slice(0, 10), b = ids("B").slice(0, 10);
    await res(request, "inventory/create", { itemId: a, quantity: 1 });
    await res(request, "inventory/create", { itemId: b, quantity: 2 });
    const all = await res(request, "inventory/find-all");
    expect(all.map((i: { itemId: string }) => i.itemId)).toEqual(expect.arrayContaining([a, b]));
  });

  // case: SWHJ9-C-0861@v1
  test("[SWHJ9-C-0861] the item id of an inventory is returned as stored", async ({ request }) => {    expect(await res(request, "inventory-bean/get-item-id", { itemId: "I-1", quantity: 3 })).toBe("I-1");
  });

  // case: SWHJ9-C-0862@v1
  test("[SWHJ9-C-0862] the quantity of an inventory is returned as stored", async ({ request }) => {    expect(await res(request, "inventory-bean/get-quantity", { itemId: "I-1", quantity: 3 })).toBe(3);
  });

  // case: SWHJ9-C-0863@v1
  test("[SWHJ9-C-0863] setting the quantity to 7 makes it 7", async ({ request }) => {    expect(await res(request, "inventory-bean/set-quantity", { itemId: "I-1", quantity: 1, value: 7 })).toBe(7);
  });

  // case: SWHJ9-C-0864@v1
  test("[SWHJ9-C-0864] reducing 10 by 3 gives 7 and the reduction is not checked against stock", async ({ request }) => {
    expect(await res(request, "inventory-bean/reduce", { itemId: "I-1", quantity: 10, amount: 3 })).toBe(7);
    expect(await res(request, "inventory-bean/reduce", { itemId: "I-1", quantity: 2, amount: 5 })).toBe(-3);
  });

  // case: SWHJ9-C-0865@v1
  test("[SWHJ9-C-0865] inventory is created with an item id and quantity", async ({ request }) => {
    const id = ids("N").slice(0, 10);
    expect(await res(request, "inventory/create", { itemId: id, quantity: 9 })).toMatchObject({ itemId: id, quantity: 9 });
    expect((await rows(request, "inventory", { itemId: id }))[0].quantity).toBe(9);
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

  // case: SWHJ9-C-0890@v1
  test("[SWHJ9-C-0890] storing an inventory updates the quantity by item id", async ({ request }) => {
    const id = ids("S").slice(0, 10);
    await res(request, "inventory/create", { itemId: id, quantity: 1 });
    await res(request, "inventory/store", { itemId: id, quantity: 77 });
    expect((await rows(request, "inventory", { itemId: id }))[0].quantity).toBe(77);
  });

  // case: SWHJ9-C-0891@v1
  test("[SWHJ9-C-0891] loading an inventory selects the quantity by item id", async ({ request }) => {
    const id = ids("D").slice(0, 10);
    await insert(request, "inventory", { item_id: id, quantity: 31 });
    expect((await res(request, "inventory/load", { itemId: id })).quantity).toBe(31);
  });

  // case: SWHJ9-C-0892@v1
  test("[SWHJ9-C-0892] removing an inventory deletes its row by item id", async ({ request }) => {
    const id = ids("R").slice(0, 10);
    await res(request, "inventory/create", { itemId: id, quantity: 1 });
    await res(request, "inventory/remove", { itemId: id });
    expect(await rows(request, "inventory", { itemId: id })).toHaveLength(0);
  });

  // case: SWHJ9-C-0893@v1
  test("[SWHJ9-C-0893] creating an inventory inserts the item id and quantity", async ({ request }) => {
    const id = ids("C").slice(0, 10);
    await res(request, "inventory/create", { itemId: id, quantity: 12 });
    expect(await rows(request, "inventory", { itemId: id })).toEqual([expect.objectContaining({ quantity: 12 })]);
  });

  // case: SWHJ9-C-0894@v1
  test("[SWHJ9-C-0894] finding inventory by primary key selects the item", async ({ request }) => {
    const id = ids("P").slice(0, 10);
    await insert(request, "inventory", { item_id: id, quantity: 8 });
    expect((await res(request, "inventory/find-by-primary-key", { itemId: id })).itemId).toBe(id);
  });

  // case: SWHJ9-C-0895@v1
  test("[SWHJ9-C-0895] findAllInventoryItems selects every item id", async ({ request }) => {
    const id = ids("W").slice(0, 10);
    await insert(request, "inventory", { item_id: id, quantity: 8 });
    const all = await res(request, "inventory/find-all-item-ids");
    expect(all).toContain(id);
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

  // case: SWHJ9-C-0907@v1
  test("[SWHJ9-C-0907] supplier orders are found by status string, distinct", async ({ request }) => {
    const p = ids("PE"), c = ids("CO");
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: p, poDate: 1, poStatus: "PENDING" } });
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: c, poDate: 1, poStatus: "COMPLETED" } });
    const found = await res(request, "supplier-order/find-by-status", { status: "PENDING" });
    expect(found).toContain(p);
    expect(found).not.toContain(c);
    expect(new Set(found).size).toBe(found.length);
  });

  // case: SWHJ9-C-0908@v1
  test("[SWHJ9-C-0908] an address stores zip code, street names, state, city and country", async ({ request }) => {
    const f = { zipCode: "94000", streetName1: "1 Main", streetName2: "Apt 2", state: "CA", city: "Oslo", country: "US" };
    const { key } = await res(request, "entity/create", { entity: "Address", fields: f });
    expect(await res(request, "entity/get", { entity: "Address", key })).toMatchObject(f);
  });

  // case: SWHJ9-C-0909@v1
  test("[SWHJ9-C-0909] a line item stores category id, product id, item id, line number, quantity, unit price and quantity shipped", async ({ request }) => {
    const f = { categoryId: "C", productId: "P", itemId: "EST-1", lineNumber: 3, quantity: 4, unitPrice: 10.5, quantityShipped: 1 };
    const { key } = await res(request, "entity/create", { entity: "LineItem", fields: f });
    expect(await res(request, "entity/get", { entity: "LineItem", key })).toMatchObject(f);
  });

  // case: SWHJ9-C-0910@v1
  test("[SWHJ9-C-0910] an order relates one-to-one and one-way to its contact info", async ({ request }) => {
    const rels = await desc(request, "relationships");
    expect(rels["SupplierOrder.contactInfo"]).toMatchObject({ multiplicity: "one-to-one", direction: "unidirectional", cascadeDelete: true });
    const po = ids("PO");
    await res(request, "fulfilment/receive-po", { xml: poXml(po, [{ itemId: "EST-1", quantity: 1 }]) });
    expect((await res(request, "supplier-order/load", { poId: po })).contactInfo).toBeTruthy();
  });

});
