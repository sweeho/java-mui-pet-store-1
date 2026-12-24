import { expect, test } from "@playwright/test";
import { failure, res, run, type PageResult } from "./harness";
import { CAT_EN, CAT_JA, seedOnce } from "./seed";

// Written from the approved cases of catalog-browsing (catalog queries and paging through the
// catalog component). Operations: catalog.getCategory / getCategories / getProduct / getProducts /
// getItem / getItems / searchItems, each { locale, ... } -> the row, or a page
// { list, start, hasNext } (the empty page has an empty list, start 0 and hasNext false).
// A forced SQL failure ({ inject: { fail: "sql", message } }) answers error "SQLException: <message>"
// with errorType CatalogSystemException, and `resources` { connection, statement, resultSet } each
// "open" or "closed" after the call.

const ensure = seedOnce();
test.beforeEach(async ({ request }) => ensure(request));

const names = (p: PageResult) => p.list.map((x) => x.name);
const SQLFAIL = { fail: "sql", message: "boom" };

test.describe("catalog-browsing: queries", () => {
  // case: SWHJ9-C-1404@v1
  test("[SWHJ9-C-1404] an item for ja_JP and EST-6 has category, product, product name, image, description, attributes and prices", async ({ request }) => {
    const i = await res(request, "catalog.getItem", { locale: "ja_JP", itemId: "EST-6" });
    expect(i).toMatchObject({ catid: "DOGS", productid: "K9-BD-01", name: "ブルドッグ", image: "EST-6.gif", descn: "Item EST-6 ja_JP", attr1: "Attr EST-6", attr5: "a5" });
    expect(Number(i.listprice)).toBe(18.5);
    expect(Number(i.unitcost)).toBe(16.5);
  });

  // case: SWHJ9-C-1405@v1
  test("[SWHJ9-C-1405] the items of K9-BD-01 for en_US carry catid, name, itemid, image, descn, attr1-attr5, listprice, unitcost", async ({ request }) => {
    const p = (await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 10 })) as PageResult;
    expect(p.list.map((i) => i.itemid ?? i.itemId).sort()).toEqual(["EST-6", "EST-7", "EST-8"]);
    for (const i of p.list) {
      expect(i).toMatchObject({ catid: "DOGS", name: "Bulldog", attr2: "a2", attr3: "a3", attr4: "a4" });
      for (const f of ["image", "descn", "attr1", "attr5", "listprice", "unitcost"]) expect(i[f], f).toBeDefined();
    }
  });

  // case: SWHJ9-C-1496@v1
  test("[SWHJ9-C-1496] search matches each term case-insensitively against product name, catid and item description, terms combined with or", async ({ request }) => {
    const ids = async (q: string) =>
      ((await res(request, "catalog.searchItems", { locale: "en_US", query: q, start: 0, count: 50 })) as PageResult).list.map((i) => i.itemid ?? i.itemId).sort();
    expect(await ids("DOG")).toEqual(expect.arrayContaining(["EST-6", "EST-9"]));
    expect(await ids("bulldog")).toEqual(["EST-6", "EST-7", "EST-8"]);
    expect(await ids("BULLDOG")).toEqual(["EST-6", "EST-7", "EST-8"]);
    expect(await ids("hairy")).toEqual(["EST-14"]);
    expect(await ids("fish")).toContain("EST-1");
    expect(await ids("hairy angelfish")).toEqual(["EST-1", "EST-14"]);
  });

  // case: SWHJ9-C-1659@v1
  test("[SWHJ9-C-1659] a category query for ja_JP returns the name and description of that category", async ({ request }) => {
    const c = await res(request, "catalog.getCategory", { locale: "ja_JP", catid: "DOGS" });
    expect(c).toMatchObject({ name: "犬", descn: "DOGS description ja_JP" });
  });

  // case: SWHJ9-C-1660@v1
  test("[SWHJ9-C-1660] categories for a locale are listed with id, name and description ordered by name", async ({ request }) => {
    const p = (await res(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 10 })) as PageResult;
    expect(names(p)).toEqual(["Birds", "Cats", "Dogs", "Fish", "Reptiles"]);
    expect(p.list[0]).toMatchObject({ catid: "BIRDS", descn: "BIRDS description en_US" });
    const ja = (await res(request, "catalog.getCategories", { locale: "ja_JP", start: 0, count: 10 })) as PageResult;
    expect(names(ja)).toEqual(Object.values(CAT_JA).sort());
    expect(Object.values(CAT_EN)).toHaveLength(5);
  });

  // case: SWHJ9-C-1661@v1
  test("[SWHJ9-C-1661] a product query returns name and description from the locale details", async ({ request }) => {
    expect(await res(request, "catalog.getProduct", { locale: "en_US", productId: "K9-BD-01" })).toMatchObject({ name: "Bulldog", descn: "Friendly dog from England" });
    expect(await res(request, "catalog.getProduct", { locale: "ja_JP", productId: "K9-BD-01" })).toMatchObject({ name: "ブルドッグ" });
  });

  // case: SWHJ9-C-1662@v1
  test("[SWHJ9-C-1662] the products of a category are listed with id, name, description ordered by name", async ({ request }) => {
    const p = (await res(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 0, count: 10 })) as PageResult;
    expect(names(p)).toEqual(["Bulldog", "Dalmation", "Poodle", "Retriever"]);
    expect(p.list[0]).toMatchObject({ productid: "K9-BD-01", descn: "Friendly dog from England" });
  });

  // case: SWHJ9-C-1663@v1
  test("[SWHJ9-C-1663] an item query joins item, item details, product details and product by locale and item id", async ({ request }) => {
    const i = await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-7" });
    expect(i).toMatchObject({ catid: "DOGS", productid: "K9-BD-01", name: "Bulldog", image: "EST-7.gif", descn: "Item EST-7 en_US", attr1: "Attr EST-7" });
    expect(Number(i.listprice)).toBe(38.5);
    expect(Number(i.unitcost)).toBe(36.5);
    expect(await res(request, "catalog.getItem", { locale: "fr_FR", itemId: "EST-7" }), "no details for the locale").toBeNull();
  });

  // case: SWHJ9-C-1664@v1
  test("[SWHJ9-C-1664] the items of a product are listed by locale and product id with all item fields", async ({ request }) => {
    const p = (await res(request, "catalog.getItems", { locale: "ja_JP", productId: "K9-DL-01", start: 0, count: 10 })) as PageResult;
    expect(p.list).toHaveLength(1);
    expect(p.list[0]).toMatchObject({ catid: "DOGS", name: "ダルメシアン", descn: "Item EST-9 ja_JP", attr1: "Attr EST-9" });
    expect(Number(p.list[0].listprice)).toBe(18.5);
  });

  // case: SWHJ9-C-1665@v1
  test("[SWHJ9-C-1665] the search query filters by locale and matches name, category id or description with like", async ({ request }) => {
    const ja = (await res(request, "catalog.searchItems", { locale: "ja_JP", query: "ブルドッグ", start: 0, count: 10 })) as PageResult;
    expect(ja.list).toHaveLength(3);
    const en = (await res(request, "catalog.searchItems", { locale: "en_US", query: "dog", start: 0, count: 50 })) as PageResult;
    expect(en.list.length).toBeGreaterThanOrEqual(6);
    for (const i of en.list) expect(`${i.name}${i.catid}${i.descn}`.toLowerCase()).toContain("dog");
  });

  // case: SWHJ9-C-1666@v1
  test("[SWHJ9-C-1666] a failed data source lookup raises a catalog system error with the NamingException prefix", async ({ request }) => {
    const f = await failure(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS", inject: { fail: "naming", message: "no ctx" } });
    expect(f.errorType).toBe("CatalogSystemException");
    expect(f.error).toBe("NamingException while looking up DB context : no ctx");
  });

  // case: SWHJ9-C-1667@v1
  test("[SWHJ9-C-1667] getting a category returns id, name, description, null when missing, and a SQLException-prefixed error", async ({ request }) => {
    expect(await res(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS" })).toMatchObject({ catid: "DOGS", name: "Dogs", descn: "DOGS description en_US" });
    expect(await res(request, "catalog.getCategory", { locale: "en_US", catid: "NOPE" })).toBeNull();
    const f = await failure(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS", inject: SQLFAIL });
    expect(f.errorType).toBe("CatalogSystemException");
    expect(f.error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1668@v1
  test("[SWHJ9-C-1668] getting a product returns id, name, description, null when missing, and a SQLException-prefixed error", async ({ request }) => {
    expect(await res(request, "catalog.getProduct", { locale: "en_US", productId: "K9-PO-02" })).toMatchObject({ productid: "K9-PO-02", name: "Poodle", descn: "Cute dog from France" });
    expect(await res(request, "catalog.getProduct", { locale: "en_US", productId: "NOPE" })).toBeNull();
    expect((await failure(request, "catalog.getProduct", { locale: "en_US", productId: "K9-PO-02", inject: SQLFAIL })).error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1669@v1
  test("[SWHJ9-C-1669] a products page has trimmed fields for a valid start, is empty otherwise, and reports a next page", async ({ request }) => {
    const p = (await res(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 0, count: 2 })) as PageResult;
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(true);
    for (const x of p.list) {
      expect(x.productid).toBe((x.productid as string).trim());
      expect(x.name).toBe((x.name as string).trim());
    }
    for (const start of [-1, 4, 99]) {
      const e = (await res(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start, count: 2 })) as PageResult;
      expect(e).toMatchObject({ list: [], start: 0, hasNext: false });
    }
    expect((await failure(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 0, count: 2, inject: SQLFAIL })).error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1688@v1
  test("[SWHJ9-C-1688] categories for ja_JP carry catid, name and descn ordered by name", async ({ request }) => {
    const p = (await res(request, "catalog.getCategories", { locale: "ja_JP", start: 0, count: 10 })) as PageResult;
    for (const c of p.list) for (const f of ["catid", "name", "descn"]) expect(c[f], f).toBeDefined();
    expect(names(p)).toEqual([...names(p)].sort());
  });

  // case: SWHJ9-C-1689@v1
  test("[SWHJ9-C-1689] one category returns its name and descn for a locale and catid", async ({ request }) => {
    expect(await res(request, "catalog.getCategory", { locale: "en_US", catid: "CATS" })).toMatchObject({ name: "Cats", descn: "CATS description en_US" });
  });

  // case: SWHJ9-C-1690@v1
  test("[SWHJ9-C-1690] the products of a category carry productid, name and descn ordered by name", async ({ request }) => {
    const p = (await res(request, "catalog.getProducts", { locale: "ja_JP", catid: "DOGS", start: 0, count: 10 })) as PageResult;
    expect(p.list).toHaveLength(4);
    for (const x of p.list) for (const f of ["productid", "name", "descn"]) expect(x[f], f).toBeDefined();
    expect(names(p)).toEqual([...names(p)].sort());
  });

  // case: SWHJ9-C-1691@v1
  test("[SWHJ9-C-1691] one product returns its name and descn for a locale and productid", async ({ request }) => {
    expect(await res(request, "catalog.getProduct", { locale: "en_US", productId: "FI-SW-01" })).toMatchObject({ name: "Angelfish", descn: "Salt Water fish from Australia" });
  });

  // case: SWHJ9-C-1474@v1
  test("[SWHJ9-C-1474] a category page starts at start when row start+1 exists, always takes one row, flags a next row, and fails with SQLException", async ({ request }) => {
    const get = (start: number, count: number, inject?: unknown) =>
      run(request, "catalog.getCategories", { locale: "en_US", start, count, inject });
    const p = (await get(0, 2)).result as PageResult;
    expect(names(p)).toEqual(["Birds", "Cats"]);
    expect(p.hasNext).toBe(true);
    const last = (await get(3, 5)).result as PageResult;
    expect(names(last)).toEqual(["Fish", "Reptiles"]);
    expect(last.hasNext).toBe(false);
    expect(((await get(0, 0)).result as PageResult).list).toHaveLength(1);
    expect(((await get(0, -3)).result as PageResult).list).toHaveLength(1);
    for (const start of [-1, 5, 9]) expect((await get(start, 2)).result).toMatchObject({ list: [], start: 0, hasNext: false });
    const f = await get(0, 2, SQLFAIL);
    expect(f.error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1475@v1
  test("[SWHJ9-C-1475] an item row has trimmed category, product and image ids, an untrimmed name, the supplied item id and double prices", async ({ request }) => {
    const i = await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-6" });
    expect(i.catid).toBe("DOGS");
    expect(i.productid).toBe("K9-BD-01");
    expect(i.itemid ?? i.itemId).toBe("EST-6");
    expect(i.image).toBe("EST-6.gif");
    expect(i.image).toBe((i.image as string).trim());
    expect(i.name).toBe("Bulldog");
    expect(typeof i.listprice).toBe("number");
    expect(typeof i.unitcost).toBe("number");
    expect(await res(request, "catalog.getItem", { locale: "en_US", itemId: "NOPE" })).toBeNull();
    expect((await failure(request, "catalog.getItem", { locale: "en_US", itemId: "EST-6", inject: SQLFAIL })).error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1476@v1
  test("[SWHJ9-C-1476] an item page uses the supplied product id, trims ids, collects while a next row exists and fails with SQLException", async ({ request }) => {
    const p = (await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 2 })) as PageResult;
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(true);
    for (const i of p.list) expect(i.productid).toBe("K9-BD-01");
    const rest = (await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 2, count: 2 })) as PageResult;
    expect(rest.list).toHaveLength(1);
    expect(rest.hasNext).toBe(false);
    expect(await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 3, count: 2 })).toMatchObject({ list: [], start: 0, hasNext: false });
    expect((await failure(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 2, inject: SQLFAIL })).error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1488@v1
  test("[SWHJ9-C-1488] a search page has trimmed fields, start and hasNext, reads at least one row, is empty for an invalid start and leaves resources open on failure", async ({ request }) => {
    const s = (start: number, count: number, extra: Record<string, unknown> = {}) =>
      run(request, "catalog.searchItems", { locale: "en_US", query: "bulldog", start, count, ...extra });
    const p = (await s(0, 2)).result as PageResult;
    expect(p).toMatchObject({ start: 0, hasNext: true });
    expect(p.list).toHaveLength(2);
    for (const i of p.list) {
      for (const f of ["catid", "productid", "image", "name"]) expect(i[f], f).toBe((i[f] as string).trim());
      expect(i.name).toBe("Bulldog");
    }
    expect(((await s(0, 0)).result as PageResult).list).toHaveLength(1);
    expect(((await s(0, 3)).result as PageResult).hasNext, "count exhausted exactly at the final row").toBe(false);
    expect((await s(7, 2)).result).toMatchObject({ list: [], start: 0, hasNext: false });
    expect((await s(-1, 2)).result).toMatchObject({ list: [], hasNext: false });
    const ok = await s(0, 2);
    expect(ok.resources).toMatchObject({ connection: "closed", statement: "closed", resultSet: "closed" });
    const f = await s(0, 2, { inject: SQLFAIL });
    expect(f.resources).toMatchObject({ connection: "open", statement: "open", resultSet: "open" });
  });

  // case: SWHJ9-C-1489@v1
  test("[SWHJ9-C-1489] a SQL failure during search raises a catalog system exception with the SQLException prefix", async ({ request }) => {
    const f = await failure(request, "catalog.searchItems", { locale: "en_US", query: "dog", start: 0, count: 2, inject: { fail: "sql", message: "search broke" } });
    expect(f.errorType).toBe("CatalogSystemException");
    expect(f.error).toBe("SQLException: search broke");
    expect(f.resources).toMatchObject({ connection: "open", statement: "open", resultSet: "open" });
  });

  // case: SWHJ9-C-1490@v1
  test("[SWHJ9-C-1490] listing categories pages them, prints the statement when TRACE is on, prefixes SQL errors and always closes resources", async ({ request }) => {
    const p = (await res(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 2 })) as PageResult;
    expect(p.list[0]).toMatchObject({ catid: "BIRDS", name: "Birds" });
    expect(p.list).toHaveLength(2);
    expect(await res(request, "catalog.getCategories", { locale: "en_US", start: -1, count: 2 })).toMatchObject({ list: [] });
    const traced = await run(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 2, settings: { TRACE: true } });
    expect((traced.stdout ?? []).join("\n").toLowerCase()).toContain("select");
    const f = await run(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 2, inject: SQLFAIL });
    expect(f.error).toBe("SQLException: boom");
    expect(f.resources).toMatchObject({ connection: "closed", statement: "closed", resultSet: "closed" });
  });

  // case: SWHJ9-C-1491@v1
  test("[SWHJ9-C-1491] listing items of a product returns a page with hasNext, the supplied product id, an empty page for an invalid start, and SQL errors", async ({ request }) => {
    const p = (await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 1, count: 1 })) as PageResult;
    expect(p.list).toHaveLength(1);
    expect(p.hasNext).toBe(true);
    expect(p.list[0].productid).toBe("K9-BD-01");
    expect(await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: -2, count: 1 })).toMatchObject({ list: [] });
    expect((await failure(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 1, inject: SQLFAIL })).errorType).toBe("CatalogSystemException");
  });

  // case: SWHJ9-C-1493@v1
  test("[SWHJ9-C-1493] searching items pages matches, returns at least one row, stops after count, closes resources and prefixes SQL errors", async ({ request }) => {
    const get = (start: number, count: number, extra: Record<string, unknown> = {}) =>
      run(request, "catalog.searchItems", { locale: "en_US", query: "bulldog", start, count, ...extra });
    expect(((await get(0, 2)).result as PageResult).hasNext).toBe(true);
    expect(((await get(0, -1)).result as PageResult).list).toHaveLength(1);
    expect(((await get(0, 1)).result as PageResult).list).toHaveLength(1);
    expect((await get(50, 2)).result).toMatchObject({ list: [] });
    const traced = await get(0, 2, { settings: { TRACE: true } });
    expect((traced.stdout ?? []).join("\n").toLowerCase()).toContain("select");
    const f = await get(0, 2, { inject: SQLFAIL });
    expect(f.error).toBe("SQLException: boom");
    expect(f.resources).toMatchObject({ connection: "closed", statement: "closed", resultSet: "closed" });
  });

  // case: SWHJ9-C-1674@v1
  test("[SWHJ9-C-1674] a category comes from the first row with the given id, null when none, SQLException when SQL fails", async ({ request }) => {
    expect(await res(request, "catalog.getCategory", { locale: "ja_JP", catid: "FISH" })).toMatchObject({ catid: "FISH", name: "魚", descn: "FISH description ja_JP" });
    expect(await res(request, "catalog.getCategory", { locale: "ja_JP", catid: "NONE" })).toBeNull();
    const traced = await run(request, "catalog.getCategory", { locale: "ja_JP", catid: "FISH", settings: { TRACE: true } });
    expect((traced.stdout ?? []).join("\n").toLowerCase()).toContain("select");
    expect((await failure(request, "catalog.getCategory", { locale: "ja_JP", catid: "FISH", inject: SQLFAIL })).error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1675@v1
  test("[SWHJ9-C-1675] a product comes from the first row with the given id, null when none, SQLException when SQL fails", async ({ request }) => {
    expect(await res(request, "catalog.getProduct", { locale: "ja_JP", productId: "K9-RT-01" })).toMatchObject({ productid: "K9-RT-01", name: "レトリーバー" });
    expect(await res(request, "catalog.getProduct", { locale: "ja_JP", productId: "NONE" })).toBeNull();
    expect((await failure(request, "catalog.getProduct", { locale: "ja_JP", productId: "K9-RT-01", inject: SQLFAIL })).error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1676@v1
  test("[SWHJ9-C-1676] the products of a category are paged with trimmed ids, an empty page for an invalid start, and SQL errors", async ({ request }) => {
    const p = (await res(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 2, count: 2 })) as PageResult;
    expect(names(p)).toEqual(["Poodle", "Retriever"]);
    expect(p.hasNext).toBe(false);
    expect(p.list[0].productid).toBe("K9-PO-02");
    expect(await res(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 10, count: 2 })).toMatchObject({ list: [] });
    expect((await failure(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 0, count: 2, inject: SQLFAIL })).error).toBe("SQLException: boom");
  });

  // case: SWHJ9-C-1677@v1
  test("[SWHJ9-C-1677] an item comes from the first row with the supplied item id, null when none, SQLException when SQL fails", async ({ request }) => {
    const i = await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-10" });
    expect(i.itemid ?? i.itemId).toBe("EST-10");
    expect(i.name).toBe("Poodle");
    expect(await res(request, "catalog.getItem", { locale: "en_US", itemId: "NONE" })).toBeNull();
    expect((await failure(request, "catalog.getItem", { locale: "en_US", itemId: "EST-10", inject: SQLFAIL })).error).toBe("SQLException: boom");
  });
});
