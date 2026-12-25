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












});
