import { expect, test } from "@playwright/test";
import { desc, fails, insert, poXml, res, rows, run } from "./harness";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

const ids = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
const mkRel = (request: any, poId: string, lineKey: string) => res(request, "relationship/create", { poId, lineKey });

test.describe("supplier-fulfilment: line item XML and relationship table", () => {
  // case: SWHJ9-C-0874@v1
  test("[SWHJ9-C-0874] orders are found by a status string", async ({ request }) => {
    const p = ids("PE"), c = ids("CO");
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: p, poDate: 1, poStatus: "PENDING" } });
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: c, poDate: 1, poStatus: "COMPLETED" } });
    const found = await res(request, "supplier-order/find-by-status", { status: "COMPLETED" });
    expect(found).toContain(c);
    expect(found).not.toContain(p);
  });

  // case: SWHJ9-C-0875@v1
  test("[SWHJ9-C-0875] storing a relationship row updates it", async ({ request }) => {
    const po = ids("PO"), k = ids("LK");
    await mkRel(request, po, k);
    const other = ids("PO2");
    await res(request, "relationship/store", { lineKey: k, poId: other });
    expect((await res(request, "relationship/load", { lineKey: k })).poId).toBe(other);
  });

  // case: SWHJ9-C-0876@v1
  test("[SWHJ9-C-0876] line items are found by order", async ({ request }) => {
    const a = ids("PA"), b = ids("PB");
    await mkRel(request, a, ids("L1")); await mkRel(request, a, ids("L2")); await mkRel(request, b, ids("L3"));
    expect(await res(request, "relationship/find-by-order", { poId: a })).toHaveLength(2);
    expect(await res(request, "relationship/find-by-order", { poId: b })).toHaveLength(1);
  });

  // case: SWHJ9-C-0877@v1
  test("[SWHJ9-C-0877] deleting a relationship row deletes the join row", async ({ request }) => {
    const po = ids("PO"), k = ids("LK");
    await mkRel(request, po, k);
    await res(request, "relationship/delete", { lineKey: k });
    expect(await res(request, "relationship/find-by-order", { poId: po })).toHaveLength(0);
  });

  // case: SWHJ9-C-0878@v1
  test("[SWHJ9-C-0878] loading a relationship row selects the order id", async ({ request }) => {
    const po = ids("PO"), k = ids("LK");
    await mkRel(request, po, k);
    expect((await res(request, "relationship/load", { lineKey: k })).poId).toBe(po);
  });

  // case: SWHJ9-C-0879@v1
  test("[SWHJ9-C-0879] a join row is found by its primary key", async ({ request }) => {
    const po = ids("PO"), k = ids("LK");
    await mkRel(request, po, k);
    expect(await res(request, "relationship/find-by-primary-key", { lineKey: k, poId: po })).toMatchObject({ lineKey: k, poId: po });
    await fails(request, "relationship/find-by-primary-key", { lineKey: k, poId: "other-" + po });
  });

  // case: SWHJ9-C-0880@v1
  test("[SWHJ9-C-0880] creating a relationship row inserts the line item reference", async ({ request }) => {
    const po = ids("PO"), k = ids("LK");
    await mkRel(request, po, k);
    expect(await res(request, "relationship/find-by-order", { poId: po })).toEqual([expect.objectContaining({ lineKey: k })]);
  });

  // case: SWHJ9-C-0881@v1
  test("[SWHJ9-C-0881] finding by the sink key selects the order id", async ({ request }) => {
    const po = ids("PO"), k = ids("LK");
    await mkRel(request, po, k);
    expect(await res(request, "relationship/find-by-sink", { lineKey: k })).toBe(po);
  });

  // case: SWHJ9-C-0963@v1
  test("[SWHJ9-C-0963] the line item XML namespace", async ({ request }) => {    expect((await res(request, "line-item-xml/constants")).namespace).toBe("http://blueprints.j2ee.sun.com/TPALineItem");
  });

  // case: SWHJ9-C-0964@v1
  test("[SWHJ9-C-0964] the line item prefix is tpali", async ({ request }) => {    expect((await res(request, "line-item-xml/constants")).prefix).toBe("tpali");
  });

  // case: SWHJ9-C-0965@v1
  test("[SWHJ9-C-0965] the line item element name is the prefix, a colon and LineItem", async ({ request }) => {
    const r = await res(request, "line-item-xml/build", { categoryId: "C", productId: "P", itemId: "I", lineNo: 1, quantity: 2, unitPrice: 10 });
    expect(r.elementName).toBe("tpali:LineItem");
  });

  // case: SWHJ9-C-0966@v1
  test("[SWHJ9-C-0966] line item attributes are categoryId, productId, itemId, lineNo, quantity and unitPrice", async ({ request }) => {
    const r = await res(request, "line-item-xml/build", { categoryId: "C", productId: "P", itemId: "I", lineNo: 1, quantity: 2, unitPrice: 10 });
    expect(r.attributes).toEqual(["categoryId", "productId", "itemId", "lineNo", "quantity", "unitPrice"]);
  });

  // case: SWHJ9-C-0967@v1
  test("[SWHJ9-C-0967] the line item utility cannot be instantiated", async ({ request }) => {
    expect((await fails(request, "line-item-xml/instantiate")).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-1048@v1
  test("[SWHJ9-C-1048] adding a line item creates a tpali:LineItem element with six attributes", async ({ request }) => {
    const r = await res(request, "line-item-xml/build", { categoryId: "C", productId: "P", itemId: "I", lineNo: 1, quantity: 2, unitPrice: 10 });
    expect(r.xml).toMatch(/<tpali:LineItem[^>]*xmlns:tpali="http:\/\/blueprints\.j2ee\.sun\.com\/TPALineItem"/);
    expect(r.xml).toContain('quantity="2"');
    expect(r.xml).toContain('unitPrice="10.0"');
    expect(r.xml).toContain('categoryId="C"');
    expect(r.xml).toContain('productId="P"');
    expect(r.xml).toContain('itemId="I"');
    expect(r.xml).toContain('lineNo="1"');
  });

});
