import { expect, test } from "@playwright/test";
import { fails, insert, poXml, res, rows, run } from "./harness";

const ids = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
const DATE = 1773537000000;
async function mkOrder(request: any, poId: string, over: Record<string, unknown> = {}) {
  const { contactId } = await res(request, "db/new-contact");
  return insert(request, "supplier_order", { po_id: poId, po_date: DATE, po_status: "PENDING", contact_id: contactId, ...over });
}
const lineRow = (poId: string, n: number, over: Record<string, unknown> = {}) => ({
  po_id: poId, line_number: n, category_id: "C", product_id: "P", item_id: "EST-1", quantity: 2, unit_price: 10, quantity_shipped: 0, ...over,
});
const orderRows = (request: any, poId: string) => rows(request, "supplier_order", { poId });
const lineRows = (request: any, poId: string) => rows(request, "po_line_item", { poId });
const newOrder = async (request: any, lines = 1) => {
  const po = ids("PO");
  await res(request, "fulfilment/receive-po", { xml: poXml(po, Array.from({ length: lines }, (_, i) => ({ itemId: `EST-${i + 1}`, quantity: 1 }))) });
  return po;
};

test.describe("supplier-fulfilment: supplier orders, lines and contacts", () => {
  // case: SWHJ9-C-4429@v1
  test("[SWHJ9-C-4429] a complete line is stored and reads back", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po);
    expect((await insert(request, "po_line_item", lineRow(po, 1, { quantity: 5, unit_price: 12.5, quantity_shipped: 1 }))).accepted).toBe(true);
    expect((await lineRows(request, po))[0]).toMatchObject({ line_number: 1, category_id: "C", product_id: "P", item_id: "EST-1", quantity: 5, quantity_shipped: 1 });
  });

  // case: SWHJ9-C-4430@v1
  test("[SWHJ9-C-4430] a line for an unknown order is refused and nothing is stored", async ({ request }) => {
    const po = ids("PO9");
    expect((await insert(request, "po_line_item", lineRow(po, 1))).accepted).toBe(false);
    expect(await lineRows(request, po)).toEqual([]);
  });

  // case: SWHJ9-C-4431@v1
  test("[SWHJ9-C-4431] a line without unit price is refused", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po);
    const { unit_price, ...noPrice } = lineRow(po, 1);
    expect((await insert(request, "po_line_item", noPrice)).accepted).toBe(false);
  });

  // case: SWHJ9-C-4432@v1
  test("[SWHJ9-C-4432] a duplicate line number for an order is refused", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po);
    expect((await insert(request, "po_line_item", lineRow(po, 1))).accepted).toBe(true);
    expect((await insert(request, "po_line_item", lineRow(po, 1))).accepted).toBe(false);
  });

  // case: SWHJ9-C-4433@v1
  test("[SWHJ9-C-4433] a complete order is stored and reads back", async ({ request }) => {
    const po = ids("PO");
    expect((await mkOrder(request, po, { po_status: "COMPLETED" })).accepted).toBe(true);
    expect((await orderRows(request, po))[0]).toMatchObject({ po_id: po, po_date: DATE, po_status: "COMPLETED" });
  });

  // case: SWHJ9-C-4434@v1
  test("[SWHJ9-C-4434] a duplicate order id is refused", async ({ request }) => {
    const po = ids("PO");
    expect((await mkOrder(request, po)).accepted).toBe(true);
    expect((await mkOrder(request, po)).accepted).toBe(false);
  });

  // case: SWHJ9-C-4435@v1
  test("[SWHJ9-C-4435] an order with an unknown contact is refused", async ({ request }) => {
    const po = ids("PO");
    expect((await insert(request, "supplier_order", { po_id: po, po_date: DATE, po_status: "PENDING", contact_id: "no-such-contact" })).accepted).toBe(false);
    expect(await orderRows(request, po)).toEqual([]);
  });

  // case: SWHJ9-C-4436@v1
  test("[SWHJ9-C-4436] an order with a 21-character status is refused", async ({ request }) => {
    expect((await mkOrder(request, ids("PO"), { po_status: "S".repeat(21) })).accepted).toBe(false);
  });

  // case: SWHJ9-C-4437@v1
  test("[SWHJ9-C-4437] an order without a date is refused", async ({ request }) => {
    const po = ids("PO");
    expect((await mkOrder(request, po, { po_date: null })).accepted).toBe(false);
    expect(await orderRows(request, po)).toEqual([]);
  });

  // case: SWHJ9-C-4438@v1
  test("[SWHJ9-C-4438] a price of 10.10 keeps two decimals and three of them total exactly 30.30", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po);
    await insert(request, "po_line_item", lineRow(po, 1, { unit_price: "10.10", quantity: 3 }));
    const stored = (await lineRows(request, po))[0];
    expect(String(stored.unit_price)).toBe("10.10");
    expect(await res(request, "fulfilment/order-total", { poId: po })).toBe("30.30");
  });

  // case: SWHJ9-C-4439@v1
  test("[SWHJ9-C-4439] a priced line for an unknown order is refused", async ({ request }) => {
    expect((await insert(request, "po_line_item", lineRow(ids("PO9"), 1, { unit_price: "10.10" }))).accepted).toBe(false);
  });

  // case: SWHJ9-C-4440@v1
  test("[SWHJ9-C-4440] the unit price reads identically in every supported database", async ({ request }) => {
    const r = await res(request, "db/price-across-databases", { unitPrice: "10.10" });
    expect(r.length).toBeGreaterThan(0);
    expect(new Set(r.map((x: { unitPrice: string }) => String(x.unitPrice))).size).toBe(1);
  });

  // case: SWHJ9-C-4445@v1
  test("[SWHJ9-C-4445] a caller with an authorised role reads an order with contact, address and lines", async ({ request }) => {
    const po = await newOrder(request, 2);
    const o = await res(request, "supplier-order/load", { poId: po, caller: { roles: ["supplier-order-handler"] } });
    expect(o.poId).toBe(po);
    expect(o.contactInfo.address).toBeTruthy();
    expect(o.lineItems).toHaveLength(2);
  });

  // case: SWHJ9-C-4446@v1
  test("[SWHJ9-C-4446] a caller without an authorised role is refused and nothing changes", async ({ request }) => {
    const po = await newOrder(request);
    const read = await run(request, "supplier-order/load", { poId: po, caller: { roles: [] } });
    expect(read.error).toBeTruthy();
    expect(read.result ?? null).toBeNull();
    const del = await run(request, "supplier-order/delete", { poId: po, caller: { roles: [] } });
    expect(del.error).toBeTruthy();
    expect(await orderRows(request, po)).toHaveLength(1);
  });

  // case: SWHJ9-C-4459@v1
  test("[SWHJ9-C-4459] an order is stored with date and PENDING and read back", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po);
    expect((await orderRows(request, po))[0]).toMatchObject({ po_id: po, po_date: DATE, po_status: "PENDING" });
  });

  // case: SWHJ9-C-4460@v1
  test("[SWHJ9-C-4460] a supplier order is read with the identity of the caller", async ({ request }) => {
    const po = await newOrder(request);
    const r = await res(request, "supplier-order/load", { poId: po, caller: { identity: "alice", roles: ["supplier-order-handler"] } });
    expect(r.accessedAs).toBe("alice");
  });

  // case: SWHJ9-C-4461@v1
  test("[SWHJ9-C-4461] contact info with its address is stored and read back", async ({ request }) => {
    const c = await res(request, "contact-info/create", { telephone: "555", familyName: "Lee", email: "a@b.c", givenName: "Ann", address: { zipCode: "94000", streetName1: "1 Main", streetName2: "Apt 2", state: "CA", city: "Oslo", country: "US" } });
    const back = await res(request, "contact-info/load", { contactId: c.contactId });
    expect(back).toMatchObject({ telephone: "555", familyName: "Lee", email: "a@b.c", givenName: "Ann" });
    expect(back.address).toMatchObject({ zipCode: "94000", city: "Oslo" });
  });

  // case: SWHJ9-C-4462@v1
  test("[SWHJ9-C-4462] deleting a contact info deletes its address", async ({ request }) => {
    const c = await res(request, "contact-info/create", { telephone: "1", familyName: "L", email: "e", givenName: "G", address: { zipCode: "1", streetName1: "s", state: "S", city: "C", country: "US" } });
    const before = (await rows(request, "address")).length;
    await res(request, "contact-info/delete", { contactId: c.contactId });
    expect((await rows(request, "address")).length).toBe(before - 1);
  });

  // case: SWHJ9-C-4463@v1
  test("[SWHJ9-C-4463] a contact info reads its one address", async ({ request }) => {
    const c = await res(request, "contact-info/create", { telephone: "1", familyName: "L", email: "e", givenName: "G", address: { zipCode: "77", streetName1: "s", state: "S", city: "C", country: "US" } });
    expect((await res(request, "contact-info/get-address", { contactId: c.contactId })).zipCode).toBe("77");
  });

  // case: SWHJ9-C-4464@v1
  test("[SWHJ9-C-4464] deleting an order deletes its three line items", async ({ request }) => {
    const po = await newOrder(request, 3);
    expect(await lineRows(request, po)).toHaveLength(3);
    await res(request, "supplier-order/delete", { poId: po });
    expect(await lineRows(request, po)).toEqual([]);
  });

  // case: SWHJ9-C-4465@v1
  test("[SWHJ9-C-4465] an order lists its three line items", async ({ request }) => {
    const po = await newOrder(request, 3);
    expect(await res(request, "supplier-order/get-line-items", { poId: po })).toHaveLength(3);
  });

  // case: SWHJ9-C-4466@v1
  test("[SWHJ9-C-4466] an operation failing after its first change leaves none of its changes", async ({ request }) => {
    const po = await newOrder(request, 2);
    const before = await lineRows(request, po);
    await fails(request, "supplier-order/update-lines", { poId: po, status: "COMPLETED", fault: "after-first-record" });
    expect(await lineRows(request, po)).toEqual(before);
    expect((await orderRows(request, po))[0].po_status).toBe("PENDING");
  });

  // case: SWHJ9-C-4467@v1
  test("[SWHJ9-C-4467] an operation called inside a caller's unit of work is undone with it", async ({ request }) => {
    const po = await newOrder(request);
    await res(request, "unit-of-work/call-and-undo", { operation: "supplier-order/set-status", args: { poId: po, status: "COMPLETED" } });
    expect((await orderRows(request, po))[0].po_status).toBe("PENDING");
  });

  // case: SWHJ9-C-4468@v1
  test("[SWHJ9-C-4468] reading an order gives a consistent view with its contact info and lines", async ({ request }) => {
    const po = await newOrder(request, 2);
    const o = await res(request, "supplier-order/load", { poId: po });
    expect(o.poId).toBe(po);
    expect(o.contactInfo).toBeTruthy();
    expect(o.lineItems).toHaveLength(2);
  });

  // case: SWHJ9-C-4524@v1
  test("[SWHJ9-C-4524] supplier order data holds id, date, shipping info, status and both lines", async ({ request }) => {
    const po = await newOrder(request, 2);
    const d = await res(request, "supplier-order/get-data", { poId: po });
    expect(d.poId).toBe(po);
    expect(d.poDate).toBeTruthy();
    expect(d.shippingInfo.familyName).toBeTruthy();
    expect(d.status).toBe("PENDING");
    expect(d.lineItems).toHaveLength(2);
  });

  // case: SWHJ9-C-4525@v1
  test("[SWHJ9-C-4525] order data for an order without a line item collection has no lines and no unexpected error", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po);
    const r = await run(request, "supplier-order/get-data", { poId: po, withoutLineItemCollection: true });
    expect(r.error).toBeUndefined();
    expect(r.result.lineItems ?? []).toEqual([]);
  });

  // case: SWHJ9-C-4555@v1
  test("[SWHJ9-C-4555] looking up order ids for PENDING returns each matching id once", async ({ request }) => {
    await res(request, "reset");
    const [o1, o2, o3] = [ids("O1"), ids("O2"), ids("O3")];
    await mkOrder(request, o1); await mkOrder(request, o2); await mkOrder(request, o3, { po_status: "COMPLETED" });
    const found = await res(request, "supplier-order/find-ids-by-status", { status: "PENDING" });
    expect([...found].sort()).toEqual([o1, o2].sort());
  });

  // case: SWHJ9-C-4556@v1
  test("[SWHJ9-C-4556] looking up order ids for APPROVED with none returns an empty result", async ({ request }) => {
    await res(request, "reset");
    expect(await res(request, "supplier-order/find-ids-by-status", { status: "APPROVED" })).toEqual([]);
  });

  // case: SWHJ9-C-4566@v1
  test("[SWHJ9-C-4566] looking up orders for PENDING returns each matching order once", async ({ request }) => {
    await res(request, "reset");
    const [o1, o2, o3] = [ids("O1"), ids("O2"), ids("O3")];
    await mkOrder(request, o1); await mkOrder(request, o2); await mkOrder(request, o3, { po_status: "COMPLETED" });
    const found = await res(request, "supplier-order/find-by-status", { status: "PENDING" });
    expect(found.map((o: { poId: string }) => o.poId).sort()).toEqual([o1, o2].sort());
  });

  // case: SWHJ9-C-4567@v1
  test("[SWHJ9-C-4567] looking up orders for DENIED with none returns an empty result", async ({ request }) => {
    await res(request, "reset");
    expect(await res(request, "supplier-order/find-by-status", { status: "DENIED" })).toEqual([]);
  });

  // case: SWHJ9-C-4568@v1
  test("[SWHJ9-C-4568] an address is stored and loaded with all six values", async ({ request }) => {
    const a = { zipCode: "94000", streetName1: "1 Main", streetName2: "Apt 2", state: "CA", city: "Oslo", country: "US" };
    const made = await res(request, "address/create", a);
    expect(await res(request, "address/load", { addressId: made.addressId })).toMatchObject(a);
  });

  // case: SWHJ9-C-4569@v1
  test("[SWHJ9-C-4569] deleting an order deletes its contact info", async ({ request }) => {
    const po = await newOrder(request);
    const contactId = (await orderRows(request, po))[0].contact_id;
    await res(request, "supplier-order/delete", { poId: po });
    expect((await rows(request, "contact_info", { contactId }))).toEqual([]);
  });

  // case: SWHJ9-C-4570@v1
  test("[SWHJ9-C-4570] deleting one order leaves the other order's contact info stored", async ({ request }) => {
    const a = await newOrder(request), b = await newOrder(request);
    const contactB = (await orderRows(request, b))[0].contact_id;
    await res(request, "supplier-order/delete", { poId: a });
    expect(await rows(request, "contact_info", { contactId: contactB })).toHaveLength(1);
  });

  // case: SWHJ9-C-4585@v1
  test("[SWHJ9-C-4585] a status update sets APPROVED on an existing PENDING order", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po);
    await res(request, "order-status/update", { orderId: po, status: "APPROVED" });
    expect((await orderRows(request, po))[0].po_status).toBe("APPROVED");
  });

  // case: SWHJ9-C-4586@v1
  test("[SWHJ9-C-4586] a status update for an unknown order reports not found", async ({ request }) => {
    expect((await fails(request, "order-status/update", { orderId: ids("NONE"), status: "APPROVED" })).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4587@v1
  test("[SWHJ9-C-4587] the status of an APPROVED order is returned", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po, { po_status: "APPROVED" });
    expect(await res(request, "order-status/get", { orderId: po })).toBe("APPROVED");
  });

  // case: SWHJ9-C-4588@v1
  test("[SWHJ9-C-4588] the status of an unknown order reports not found", async ({ request }) => {
    expect((await fails(request, "order-status/get", { orderId: ids("NONE") })).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4616@v1
  test("[SWHJ9-C-4616] a line item added to an order with one line gives both", async ({ request }) => {
    const po = await newOrder(request, 1);
    await res(request, "supplier-order/add-line-item", { poId: po, lineItem: { categoryId: "C", productId: "P", itemId: "EST-9", lineNumber: 2, quantity: 1, unitPrice: 10 } });
    expect(await lineRows(request, po)).toHaveLength(2);
  });

  // case: SWHJ9-C-4617@v1
  test("[SWHJ9-C-4617] all line items of an order with three are returned as a list of their data", async ({ request }) => {
    const po = await newOrder(request, 3);
    const l = await res(request, "supplier-order/get-all-items", { poId: po });
    expect(l).toHaveLength(3);
    expect(l.every((x: { itemId: string }) => !!x.itemId)).toBe(true);
  });

  // case: SWHJ9-C-4618@v1
  test("[SWHJ9-C-4618] an order without a line item collection returns null for all line items", async ({ request }) => {
    const po = ids("PO");
    await mkOrder(request, po);
    const r = await run(request, "supplier-order/get-all-items", { poId: po, withoutLineItemCollection: true });
    expect(r.error).toBeUndefined();
    expect(r.result ?? null).toBeNull();
  });

  // case: SWHJ9-C-4660@v1
  test("[SWHJ9-C-4660] a request without an order date is rejected naming the order date and creates nothing", async ({ request }) => {
    const po = ids("PO");
    const msg = await fails(request, "supplier-order/create-from-data", { poId: po, poDate: null, shippingDate: DATE, lines: [] });
    expect(msg.toLowerCase()).toContain("order date");
    expect(await orderRows(request, po)).toEqual([]);
  });

  // case: SWHJ9-C-4661@v1
  test("[SWHJ9-C-4661] a request without a shipping date is rejected naming the shipping date and creates nothing", async ({ request }) => {
    const po = ids("PO");
    const msg = await fails(request, "supplier-order/create-from-data", { poId: po, poDate: DATE, shippingDate: null, lines: [] });
    expect(msg.toLowerCase()).toContain("shipping date");
    expect(await orderRows(request, po)).toEqual([]);
  });

  // case: SWHJ9-C-4662@v1
  test("[SWHJ9-C-4662] creating an order links a contact info and adds two lines with quantity shipped 0", async ({ request }) => {
    const po = ids("PO");
    const o = await res(request, "supplier-order/create-from-data", { poId: po, poDate: DATE, shippingDate: DATE, shippingInfo: { givenName: "A", familyName: "B" }, lines: [{ itemId: "EST-1", quantity: 1 }, { itemId: "EST-2", quantity: 2 }] });
    expect(o.contactInfo).toBeTruthy();
    expect((await lineRows(request, po)).map((l: { quantity_shipped: number }) => l.quantity_shipped)).toEqual([0, 0]);
  });

  // case: SWHJ9-C-4663@v1
  test("[SWHJ9-C-4663] creating an order without lines gives an order with no lines and no unexpected error", async ({ request }) => {
    for (const lines of [undefined, []]) {
      const po = ids("PO");
      const r = await run(request, "supplier-order/create-from-data", { poId: po, poDate: DATE, shippingDate: DATE, lines });
      expect(r.error).toBeUndefined();
      expect(await lineRows(request, po)).toEqual([]);
      expect(await orderRows(request, po)).toHaveLength(1);
    }
  });

  // case: SWHJ9-C-4664@v1
  test("[SWHJ9-C-4664] an unreachable service fails creation with the ServiceLocator message and the cause", async ({ request }) => {
    const msg = await fails(request, "supplier-order/create-from-data", { poId: ids("PO"), poDate: DATE, shippingDate: DATE, lines: [], fault: { serviceUnreachable: "no route" } });
    expect(msg.startsWith("ServiceLocator Ex while persisting PO CMR : ")).toBe(true);
    expect(msg).toContain("no route");
  });

  // case: SWHJ9-C-4665@v1
  test("[SWHJ9-C-4665] a failing line item creation is reported unchanged", async ({ request }) => {
    const msg = await fails(request, "supplier-order/create-from-data", { poId: ids("PO"), poDate: DATE, shippingDate: DATE, lines: [{ itemId: "EST-1", quantity: 1 }], fault: { lineItemCreate: "line broke" } });
    expect(msg).toBe("line broke");
  });
});
