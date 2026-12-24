import { expect, test } from "@playwright/test";
import { run, res, failure, desc, insert, put, rows, get, del, columns, uid } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

type Col = Awaited<ReturnType<typeof columns>>[number];

function expectColumns(c: Col[], spec: Record<string, { type: string; length?: number; nullable?: boolean }>, keyName: string) {
  for (const [n, want] of Object.entries(spec)) {
    const col = c.find((x) => x.name === n);
    expect(col, `column ${n}`).toBeTruthy();
    expect(col!.type.toUpperCase(), `${n} type`).toBe(want.type);
    if (want.length !== undefined) expect(col!.length, `${n} length`).toBe(want.length);
    if (want.nullable !== undefined) expect(col!.nullable, `${n} nullable`).toBe(want.nullable);
  }
  expect(c.filter((x) => x.key).map((x) => x.name), "primary key").toEqual([keyName]);
}

const V = { type: "VARCHAR", length: 255 };

test.describe("data-model: persistence-tables", () => {
  // case: SWHJ9-C-1774@v1
  test("[SWHJ9-C-1774] ProfileEJBTable created with mandatory booleans", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "ProfileEJBTable");
  expectColumns(c, {
    __PMPrimaryKey: { type: "LONGINT" },
    __reverse_profile_userId: { ...V, nullable: true },
    bannerPreference: { type: "BOOLEAN", nullable: false },
    favoriteCategory: { ...V, nullable: true },
    myListPreference: { type: "BOOLEAN", nullable: false },
    preferredLanguage: { ...V, nullable: true },
  }, "__PMPrimaryKey");
  expect(c).toHaveLength(6);
  });

  // case: SWHJ9-C-1775@v1
  test("[SWHJ9-C-1775] Removing a user deletes its row by user name", async ({ request }) => {
  const name = uid("user");
  const { id } = await put(request, "user", { userName: name, password: "p" });
  expect(await del(request, "user", id)).toBe(true);
  expect(await rows(request, "user", { userName: name })).toEqual([]);
  });

  // case: SWHJ9-C-1776@v1
  test("[SWHJ9-C-1776] Undeploy drops UserEJBTable", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  expect((await desc(request, "tables")).names).toContain("UserEJBTable");
  await res(request, "deploy.cycle", { phase: "undeploy" });
  expect((await desc(request, "tables")).names).not.toContain("UserEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy" });
  });

  // case: SWHJ9-C-1777@v1
  test("[SWHJ9-C-1777] Find user by primary key looks up user name", async ({ request }) => {
  const name = uid("user");
  await put(request, "user", { userName: name, password: "p" });
  expect(await res(request, "user.findByPrimaryKey", { userName: name })).toMatchObject({ userName: name });
  });

  // case: SWHJ9-C-1778@v1
  test("[SWHJ9-C-1778] UserEJBTable created with password column and key", async ({ request }) => {
  const c = await columns(request, "UserEJBTable");
  expect(c.find((x) => x.name.toLowerCase() === "password")).toMatchObject({ type: expect.stringMatching(/varchar/i), length: 255 });
  expect(c.some((x) => x.key)).toBe(true);
  });

  // case: SWHJ9-C-1779@v1
  test("[SWHJ9-C-1779] List all users", async ({ request }) => {
  const names = [uid("u"), uid("u"), uid("u")];
  for (const n of names) await put(request, "user", { userName: n, password: "p" });
  const all = await res(request, "user.findAll", {});
  for (const n of names) expect(all).toContain(n);
  });

  // case: SWHJ9-C-1780@v1
  test("[SWHJ9-C-1780] Customer, profile, user and account tables follow deploy lifecycle", async ({ request }) => {
  const four = ["CustomerEJBTable", "ProfileEJBTable", "UserEJBTable", "AccountEJBTable"];
  await res(request, "deploy.cycle", { phase: "deploy" });
  for (const t of four) expect((await desc(request, "tables")).names, t).toContain(t);
  expect((await desc(request, "datasources")).petstore).toMatchObject({ user: "estoreuser" });
  await res(request, "deploy.cycle", { phase: "undeploy" });
  for (const t of four) expect((await desc(request, "tables")).names, t).not.toContain(t);
  await res(request, "deploy.cycle", { phase: "deploy" });
  });

  // case: SWHJ9-C-1781@v1
  test("[SWHJ9-C-1781] Counter table dropped on undeploy", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  expect((await desc(request, "tables")).names).toContain("CounterEJBTable");
  await res(request, "deploy.cycle", { phase: "undeploy" });
  expect((await desc(request, "tables")).names).not.toContain("CounterEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy" });
  });

  // case: SWHJ9-C-1782@v1
  test("[SWHJ9-C-1782] Parse errors and warnings are printed and parsing continues", async ({ request }) => {
  const b = await run(request, "xml.parse", { xml: "<a><b></a>", handler: "populate", reportOnly: true });
  expect(b.stderr?.some((l) => l.startsWith("[Error]: "))).toBe(true);
  const w = await run(request, "xml.parseWarning", { handler: "populate" });
  expect(w.stderr?.some((l) => l.startsWith("[Warning]: "))).toBe(true);
  expect((await res(request, "xml.parseWarning", { handler: "populate" })).continued).toBe(true);
  });

  // case: SWHJ9-C-1783@v1
  test("[SWHJ9-C-1783] Repeated names stored under indexed keys", async ({ request }) => {
  const r = await res(request, "handler.storeRepeated", { name: "n", values: ["a", "b"] });
  expect(r.target).toMatchObject({ n: "a", "n[0]": "a", "n[1]": "b" });
  });

  // case: SWHJ9-C-1784@v1
  test("[SWHJ9-C-1784] Lookup prefers parsed values then context", async ({ request }) => {
  expect(await res(request, "handler.lookup", { name: "n", parsed: "P", context: "C" })).toBe("P");
  expect(await res(request, "handler.lookup", { name: "n", context: "C" })).toBe("C");
  });

  // case: SWHJ9-C-1788@v1
  test("[SWHJ9-C-1788] LineItemEJBTable created on deploy, dropped on undeploy", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "LineItemEJBTable");
  const by = (n: string) => c.find((x) => x.name === n);
  for (const n of ["categoryId", "itemId", "lineNumber", "productId"]) {
    expect(by(n), n).toMatchObject({ type: "VARCHAR", length: 255, nullable: true });
  }
  expect(by("__PMPrimaryKey")).toMatchObject({ type: "LONGINT" });
  expect(by("quantity")).toMatchObject({ type: "INTEGER", nullable: false });
  expect(by("quantityShipped")).toMatchObject({ type: "INTEGER", nullable: false });
  expect(by("unitPrice")).toMatchObject({ type: "REAL", nullable: false });
  expect(c.find((x) => x.key)?.name, "primary key").toBe("__PMPrimaryKey");
  await res(request, "deploy.cycle", { phase: "undeploy" });
  expect((await desc(request, "tables")).names).not.toContain("LineItemEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy" });
  });

  // case: SWHJ9-C-1789@v1
  test("[SWHJ9-C-1789] SupplierOrderEJBTable created and dropped", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "SupplierOrderEJBTable");
  const by = (n: string) => c.find((x) => x.name === n);
  expect(by("_contactInfo___PMPrimaryKey")).toMatchObject({ type: "LONGINT", nullable: true });
  expect(by("poDate")).toMatchObject({ type: "LONGINT", nullable: false });
  expect(by("poId")).toMatchObject({ type: "VARCHAR", length: 255 });
  expect(by("poStatus")).toMatchObject({ type: "VARCHAR", length: 255, nullable: true });
  expect(c.find((x) => x.key)?.name, "primary key").toBe("poId");
  await res(request, "deploy.cycle", { phase: "undeploy" });
  expect((await desc(request, "tables")).names).not.toContain("SupplierOrderEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy" });
  });

  // case: SWHJ9-C-1790@v1
  test("[SWHJ9-C-1790] Orders, contacts, addresses related by key columns", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const order = await columns(request, "SupplierOrderEJBTable");
  expect(order.find((x) => x.name === "_contactInfo___PMPrimaryKey")).toMatchObject({ type: "LONGINT" });
  const contact = await columns(request, "ContactInfoEJBTable");
  expect(contact.find((x) => x.name === "__reverse_contactInfo_poId")).toMatchObject({ type: "VARCHAR" });
  expect(contact.find((x) => x.name === "_address___PMPrimaryKey")).toMatchObject({ type: "LONGINT" });
  const address = await columns(request, "AddressEJBTable");
  expect(address.find((x) => x.name === "__reverse_address___PMPrimaryKey")).toMatchObject({ type: "LONGINT" });
  const a = await put(request, "address", { city: "Oslo" });
  const c = await put(request, "contact_info", { familyName: "L", addressId: a.id });
  const o = await put(request, "purchase_order", { poId: uid("PO"), userId: "u1", contactInfoId: c.id });
  expect((await get(request, "purchase_order", o.id)).contactInfoId).toBe(c.id);
  expect((await get(request, "contact_info", c.id)).addressId).toBe(a.id);
  });

  // case: SWHJ9-C-1791@v1
  test("[SWHJ9-C-1791] Inventory table holds item id key and mandatory quantity", async ({ request }) => {
  const c = await columns(request, "InventoryEJBTable");
  expect(c.find((x) => x.name === "itemId")).toMatchObject({ type: "VARCHAR", length: 255, key: true });
  expect(c.filter((x) => x.key).map((x) => x.name), "itemId is the only key").toEqual(["itemId"]);
  expect(c.find((x) => x.name === "quantity")).toMatchObject({ type: "INTEGER", nullable: false });
  // The same column name accepts a real value, so the refusals below come from the missing quantity.
  expect(await insert(request, "InventoryEJBTable", { itemId: uid("EST"), quantity: 3 })).toMatchObject({ accepted: true });
  expect(await insert(request, "InventoryEJBTable", { itemId: uid("EST"), quantity: null })).toMatchObject({ accepted: false });
  // No default value: leaving quantity out is refused too.
  expect(await insert(request, "InventoryEJBTable", { itemId: uid("EST") })).toMatchObject({ accepted: false });
  });

  // case: SWHJ9-C-1792@v1
  test("[SWHJ9-C-1792] Supplier tables follow deploy lifecycle, user estoreuser", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy", app: "supplier" });
  expect((await desc(request, "tables")).names).toContain("SupplierOrderEJBTable");
  expect((await desc(request, "datasources")).supplier).toMatchObject({ user: "estoreuser" });
  await res(request, "deploy.cycle", { phase: "undeploy", app: "supplier" });
  expect((await desc(request, "tables")).names).not.toContain("SupplierOrderEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy", app: "supplier" });
  });

  // case: SWHJ9-C-1992@v1
  test("[SWHJ9-C-1992] Process manager table created keyed by order id", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "ManagerEJBTable");
  expectColumns(c, { orderId: { ...V }, status: { ...V } }, "orderId");
  });

  // case: SWHJ9-C-1993@v1
  test("[SWHJ9-C-1993] Contact info table created on deploy", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "ContactInfoEJBTable");
  expectColumns(c, {
    __PMPrimaryKey: { type: "LONGINT" },
    __reverse_contactInfo_poId: { ...V },
    _address___PMPrimaryKey: { type: "LONGINT" },
    email: { ...V },
    familyName: { ...V },
    givenName: { ...V },
    telephone: { ...V },
  }, "__PMPrimaryKey");
  });

  // case: SWHJ9-C-1994@v1
  test("[SWHJ9-C-1994] Address table created on deploy", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "AddressEJBTable");
  expectColumns(c, {
    __PMPrimaryKey: { type: "LONGINT" },
    __reverse_address___PMPrimaryKey: { type: "LONGINT" },
    city: { ...V },
    country: { ...V },
    state: { ...V },
    streetName1: { ...V },
    streetName2: { ...V },
    zipCode: { ...V },
  }, "__PMPrimaryKey");
  });

  // case: SWHJ9-C-1995@v1
  test("[SWHJ9-C-1995] Line item bean name and table lifecycle", async ({ request }) => {
  expect((await desc(request, "jndi-names"))["ejb/opc/po/LineItem"]).toBeTruthy();
  await res(request, "deploy.cycle", { phase: "deploy" });
  expect((await desc(request, "tables")).names).toContain("LineItemEJBTable");
  await res(request, "deploy.cycle", { phase: "undeploy" });
  expect((await desc(request, "tables")).names).not.toContain("LineItemEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy" });
  });

  // case: SWHJ9-C-1996@v1
  test("[SWHJ9-C-1996] Line item create inserts key and seven columns", async ({ request }) => {
  const li = { categoryId: "FISH", productId: "FI-SW-01", itemId: "EST-1", lineNum: 1, quantity: 2, unitPrice: 5, quantityShipped: 0 };
  const { id } = await put(request, "line_item", li);
  const r = await get(request, "line_item", id);
  expect(r).toMatchObject(li);
  expect(r.id).toBe(id);
  });

  // case: SWHJ9-C-1997@v1
  test("[SWHJ9-C-1997] Line item find by primary key", async ({ request }) => {
  const { id } = await put(request, "line_item", { itemId: "EST-1" });
  expect(await res(request, "lineItem.findByPrimaryKey", { id })).toMatchObject({ id });
  expect((await failure(request, "lineItem.findByPrimaryKey", { id: "999999999" })).errorType).toBe("ObjectNotFoundException");
  });

  // case: SWHJ9-C-1998@v1
  test("[SWHJ9-C-1998] LineItemEJBTable columns and key", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "LineItemEJBTable");
  expectColumns(c, {
    __PMPrimaryKey: { type: "LONGINT" },
    categoryId: { ...V },
    itemId: { ...V },
    lineNumber: { ...V },
    productId: { ...V },
    quantity: { type: "INTEGER", nullable: false },
    quantityShipped: { type: "INTEGER", nullable: false },
    unitPrice: { type: "REAL", nullable: false },
  }, "__PMPrimaryKey");
  });

  // case: SWHJ9-C-1999@v1
  test("[SWHJ9-C-1999] Order persistence datasource jdbc/opc/OPCDB", async ({ request }) => {
  const d = await desc(request, "datasources");
  expect(d.opc).toMatchObject({ name: "jdbc/opc/OPCDB" });
  expect(d.opc.user).toBeTruthy();
  expect(d.opcCount ?? 1).toBe(1);
  });

  // case: SWHJ9-C-2000@v1
  test("[SWHJ9-C-2000] Line item store updates all fields", async ({ request }) => {
  const { id } = await put(request, "line_item", { itemId: "EST-1", quantity: 1 });
  await res(request, "lineItem.store", { id, categoryId: "C2", productId: "P2", itemId: "EST-2", lineNum: 9, quantity: 8, unitPrice: 7, quantityShipped: 6 });
  expect(await get(request, "line_item", id)).toMatchObject({ categoryId: "C2", productId: "P2", itemId: "EST-2", lineNum: 9, quantity: 8, unitPrice: 7, quantityShipped: 6 });
  });

  // case: SWHJ9-C-2001@v1
  test("[SWHJ9-C-2001] Line item load reads seven fields by key", async ({ request }) => {
  const li = { categoryId: "C", productId: "P", itemId: "I", lineNum: 3, quantity: 2, unitPrice: 1.5, quantityShipped: 1 };
  const { id } = await put(request, "line_item", li);
  expect(await res(request, "lineItem.load", { id })).toMatchObject(li);
  });

  // case: SWHJ9-C-2002@v1
  test("[SWHJ9-C-2002] Line item remove deletes row", async ({ request }) => {
  const { id } = await put(request, "line_item", { itemId: "EST-1" });
  expect(await del(request, "line_item", id)).toBe(true);
  expect(await get(request, "line_item", id)).toBeUndefined();
  });

  // case: SWHJ9-C-2003@v1
  test("[SWHJ9-C-2003] Line item to order join store updates order id", async ({ request }) => {
  const { id } = await put(request, "line_item", { itemId: "EST-1" });
  await put(request, "line_item_order", { lineItemId: id, orderId: "PO-A" });
  await res(request, "lineItemOrder.store", { lineItemId: id, orderId: "PO-B" });
  expect((await rows(request, "line_item_order", { lineItemId: id }))[0].orderId).toBe("PO-B");
  });

  // case: SWHJ9-C-2004@v1
  test("[SWHJ9-C-2004] Find line items of an order", async ({ request }) => {
  const a = await put(request, "line_item", { itemId: "EST-1" });
  const b = await put(request, "line_item", { itemId: "EST-2" });
  const o1 = uid("PO"), o2 = uid("PO");
  await put(request, "line_item_order", { lineItemId: a.id, orderId: o1 });
  await put(request, "line_item_order", { lineItemId: b.id, orderId: o2 });
  expect(await res(request, "lineItemOrder.findByOrder", { orderId: o1 })).toEqual([a.id]);
  });

  // case: SWHJ9-C-2005@v1
  test("[SWHJ9-C-2005] Join row remove deletes by line item key", async ({ request }) => {
  const a = await put(request, "line_item", { itemId: "EST-1" });
  await put(request, "line_item_order", { lineItemId: a.id, orderId: "PO-X" });
  await res(request, "lineItemOrder.remove", { lineItemId: a.id });
  expect(await rows(request, "line_item_order", { lineItemId: a.id })).toEqual([]);
  });

  // case: SWHJ9-C-2006@v1
  test("[SWHJ9-C-2006] Join row load reads order id", async ({ request }) => {
  const a = await put(request, "line_item", { itemId: "EST-1" });
  await put(request, "line_item_order", { lineItemId: a.id, orderId: "PO-L" });
  expect(await res(request, "lineItemOrder.load", { lineItemId: a.id })).toMatchObject({ orderId: "PO-L" });
  });

  // case: SWHJ9-C-2007@v1
  test("[SWHJ9-C-2007] Join row create stores key and order id", async ({ request }) => {
  const a = await put(request, "line_item", { itemId: "EST-1" });
  await res(request, "lineItemOrder.create", { lineItemId: a.id, orderId: "PO-C" });
  expect((await rows(request, "line_item_order", { lineItemId: a.id }))[0]).toMatchObject({ lineItemId: a.id, orderId: "PO-C" });
  });

  // case: SWHJ9-C-2008@v1
  test("[SWHJ9-C-2008] Order to line item link table created on deploy", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  // the join table's own name is not stated: find it by its columns
  const names: string[] = (await desc(request, "tables")).names;
  let c: Col[] = [];
  for (const n of names) {
    const cols = await columns(request, n);
    if (cols.some((x) => x.name === "_LineItemEJB___PMPrimaryKey")) c = cols;
  }
  expect(c.length, "a table holds _LineItemEJB___PMPrimaryKey").toBeGreaterThan(0);
  expectColumns(c, { _LineItemEJB___PMPrimaryKey: { type: "LONGINT" }, _PurchaseOrderEJB_poId: { ...V } }, "_LineItemEJB___PMPrimaryKey");
  });

  // case: SWHJ9-C-2009@v1
  test("[SWHJ9-C-2009] Find order of a line item", async ({ request }) => {
  const a = await put(request, "line_item", { itemId: "EST-1" });
  await put(request, "line_item_order", { lineItemId: a.id, orderId: "PO-F" });
  expect(await res(request, "lineItemOrder.findOrder", { lineItemId: a.id })).toBe("PO-F");
  });
});
