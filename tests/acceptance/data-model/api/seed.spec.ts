import { expect, test } from "@playwright/test";
import { res, desc, rows, konst, expectOp } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: seed", () => {
  // case: SWHJ9-C-1761@v1
  test("[SWHJ9-C-1761] Web key constants defined, client controller key ends with space", async ({ request }) => {
  const k = await res(request, "webkeys.constants");
  expect(Object.keys(k).length).toBeGreaterThan(0);
  expect(String(k.clientController)).toMatch(/ $/);
  });

  // case: SWHJ9-C-1763@v1
  test("[SWHJ9-C-1763] Event processing is transactional and local-only", async ({ request }) => {
  const r = await res(request, "event.process", { event: "e" });
  expect(r).toBeDefined();
  const d = await desc(request, "beans");
  expect(d.EventProcessor).toMatchObject({ transaction: expect.stringMatching(/Required|RequiresNew|Mandatory/), localOnly: true });
  });

  // case: SWHJ9-C-1764@v1
  test("[SWHJ9-C-1764] Account XML tag is Account", async ({ request }) => {
  await konst(request, "xml.accountTag", "Account");
  });

  // case: SWHJ9-C-1765@v1
  test("[SWHJ9-C-1765] CategoryDetails element names and locale from language attribute", async ({ request }) => {
  const r = await res(request, "seed.parseCategoryDetails", { xml: '<Category id="FISH"><CategoryDetails xml:lang="en-US"><Name>Fish</Name><Image>f.gif</Image><Description>d</Description></CategoryDetails></Category>' });
  expect(r).toMatchObject({ id: "FISH", locale: "en_US", name: "Fish", image: "f.gif", description: "d" });
  });

  // case: SWHJ9-C-1766@v1
  test("[SWHJ9-C-1766] Category details insert parameter order", async ({ request }) => {
  await expectOp(request, "populate.recordInsert", {"populator":"categoryDetails","values":{"id":"C","name":"N","image":"I","description":"D","locale":"en_US"}}, {"parameters":["C","N","I","D","en_US"]});
  });

  // case: SWHJ9-C-1767@v1
  test("[SWHJ9-C-1767] Category insert takes only the id", async ({ request }) => {
  await expectOp(request, "populate.recordInsert", {"populator":"category","values":{"id":"C"}}, {"parameters":["C"]});
  });

  // case: SWHJ9-C-1768@v1
  test("[SWHJ9-C-1768] Item details insert parameter order", async ({ request }) => {
  const p = (await res(request, "populate.recordInsert", { populator: "itemDetails", values: { id: "I", locale: "en_US", listPrice: 1, unitCost: 2, attr1: "a", attr2: "b", attr3: "c", attr4: "d", attr5: "e", image: "im", description: "de" } })).parameters;
  expect(p).toHaveLength(11);
  expect(p[0]).toBe("I");
  expect(p).toEqual(expect.arrayContaining(["en_US", 1, 2, "a", "b", "c", "d", "e", "im", "de"]));
  const q = (await res(request, "populate.recordInsert", { populator: "itemDetails", values: { id: "I", locale: "en_US", listPrice: 1, unitCost: 2, attr1: "a", attr2: "b", attr3: "c", attr4: "d", attr5: "e", image: "im", description: "de" } })).parameters;
  expect(q).toEqual(p);
  });

  // case: SWHJ9-C-1769@v1
  test("[SWHJ9-C-1769] Statement key is table.operation unchecked", async ({ request }) => {
  expect(await res(request, "sql.statementKey", { table: "item", operation: "insert" })).toBe("item.insert");
  expect(await res(request, "sql.statementKey", { table: "", operation: "" })).toBe(".");
  });

  // case: SWHJ9-C-1770@v1
  test("[SWHJ9-C-1770] Product details insert uses xml:lang locale", async ({ request }) => {
  const r = await res(request, "seed.parseProductDetails", { xml: '<Product id="P" category="C"><ProductDetails xml:lang="ja-JP"><Name>n</Name><Image>i</Image><Description>d</Description></ProductDetails></Product>' });
  expect(r.locale).toBe("ja_JP");
  expect(r.parameters).toHaveLength(5);
  expect(r.parameters[0]).toBe("P");
  });

  // case: SWHJ9-C-1771@v1
  test("[SWHJ9-C-1771] Starting a document keeps context entries", async ({ request }) => {
  const r = await res(request, "handler.startDocumentTwice", { contextKey: "k", contextValue: "v" });
  expect(r).toMatchObject({ state: "OFF", values: {}, buffer: "", context: { k: "v" } });
  });

  // case: SWHJ9-C-1772@v1
  test("[SWHJ9-C-1772] Text handling follows state", async ({ request }) => {
  for (const [state, expected] of [["bufferOnly", { buffered: "abc", forwarded: "" }], ["bufferAndForward", { buffered: "abc", forwarded: "abc" }], ["forwardOnly", { buffered: "", forwarded: "abc" }]] as const) {
    expect(await res(request, "handler.characters", { state, text: "abc" }), state).toMatchObject(expected);
  }
  });

  // case: SWHJ9-C-1773@v1
  test("[SWHJ9-C-1773] Repeated values stored with indexed keys", async ({ request }) => {
  const r = await res(request, "handler.storeRepeated", { name: "Attribute", values: ["a", "b"] });
  expect(Object.keys(r.target).length).toBe(2);
  expect(Object.values(r.target)).toEqual(["a", "b"]);
  expect(r.target).toHaveProperty("Attribute[0]");
  expect(r.target).toHaveProperty("Attribute[1]");
  expect(r.exists).toBe(true);
  });

  // case: SWHJ9-C-1902@v1
  test("[SWHJ9-C-1902] Seed catalog counts", async ({ request }) => {
  expect((await rows(request, "category")).length).toBe(5);
  expect((await rows(request, "category")).map((c: { catid: string }) => c.catid).sort()).toEqual(["BIRDS", "CATS", "DOGS", "FISH", "REPTILES"]);
  expect((await rows(request, "product")).length).toBe(16);
  expect((await rows(request, "item")).length).toBe(28);
  for (const t of ["category_details", "product_details", "item_details"]) {
    const r = await rows(request, t);
    for (const l of ["en-US", "ja-JP", "zh-CN"]) expect(r.some((x: { locale: string }) => x.locale === l), `${t} ${l}`).toBe(true);
  }
  const ja = (await rows(request, "item_details")).filter((x: { itemid: string; locale: string }) => x.itemid === "EST-15" && x.locale === "ja-JP");
  expect(ja).toHaveLength(0);
  });

  // case: SWHJ9-C-1903@v1
  test("[SWHJ9-C-1903] Seed sign-on users", async ({ request }) => {
  const users = await rows(request, "user");
  for (const id of ["j2ee", "j2ee-ja", "shopper", "j2ee-zh"]) {
    const u = users.find((x: { userName: string }) => x.userName === id);
    expect(u, id).toBeTruthy();
    expect(u.password, id).toBeTruthy();
    expect((await rows(request, "customer", { userId: id })).length, `customer ${id}`).toBe(1);
  }
  });

  // case: SWHJ9-C-1904@v1
  test("[SWHJ9-C-1904] Seed customer profile PreferredLanguage en_US", async ({ request }) => {
  for (const id of ["shopper", "j2ee"]) expect((await rows(request, "profile", { userId: id }))[0], id).toMatchObject({ language: "en_US" });
  });

  // case: SWHJ9-C-1905@v1
  test("[SWHJ9-C-1905] Six catalog tables check, drop, create", async ({ request }) => {
  for (const t of ["category", "category_details", "product", "product_details", "item", "item_details"]) {
    for (const dialect of ["cloudscape", "oracle"]) {
      const s = await res(request, "sql.statements", { table: t, dialect });
      expect(s.check, t).toBe(`select * from ${t}`);
      expect(s.create, t).toBeTruthy();
      expect(s.insert, t).toContain("?");
      expect(s.drop, t).toBeTruthy();
    }
    expect(await res(request, "sql.cycle", { table: t })).toMatchObject({ dropped: true, created: true, checked: true });
  }
  });

  // case: SWHJ9-C-1906@v1
  test("[SWHJ9-C-1906] Catalog read statements for two databases give same results", async ({ request }) => {
  const a = await res(request, "catalog.read", { dialect: "cloudscape" });
  const b = await res(request, "catalog.read", { dialect: "oracle" });
  expect(a.rows.length).toBeGreaterThan(0);
  expect(b).toEqual(a);
  });

  // case: SWHJ9-C-1907@v1
  test("[SWHJ9-C-1907] Sample catalog has five categories in three languages", async ({ request }) => {
  const d = await rows(request, "category_details");
  for (const l of ["en-US", "ja-JP", "zh-CN"]) expect(d.filter((x: { locale: string }) => x.locale === l)).toHaveLength(5);
  });

  // case: SWHJ9-C-1908@v1
  test("[SWHJ9-C-1908] Installer creates three XA datasources", async ({ request }) => {
  const ds = await desc(request, "datasources");
  for (const n of ["jdbc/petstore/PetStoreDB", "jdbc/supplier/SupplierDB", "jdbc/opc/OPCDB"]) expect(ds.names, n).toContain(n);
  expect(new Set(ds.databases).size).toBe(3);
  for (const k of ["petstore", "supplier", "opc"]) expect(ds[k]?.xa, `${k} is an XA datasource`).toBe(true);
  });

  // case: SWHJ9-C-1909@v1
  test("[SWHJ9-C-1909] Install generates tables for four applications", async ({ request }) => {
  const s = await desc(request, "setup");
  expect(s.applications).toEqual(expect.arrayContaining(["petstore.ear", "opc.ear", "supplier.ear"]));
  expect(s.applications).toHaveLength(4);
  for (const a of s.applications) expect(s.tablesGenerated[a], a).toBe(true);
  });

  // case: SWHJ9-C-1910@v1
  test("[SWHJ9-C-1910] Schema namespaces resolve to document formats", async ({ request }) => {
  for (const ns of ["http://blueprints.j2ee.sun.com/TPALineItem", "http://blueprints.j2ee.sun.com/TPAInvoice"]) {
    const r = await res(request, "xml.resolveNamespace", { ns });
    expect(r.local, ns).toBe(true);
    expect(r.schema, ns).toMatch(/\.xsd$/);
  }
  });
});
